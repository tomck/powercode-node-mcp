// Optional local SQLite copy of tickets, ticket logs and customers (POWERCODE_CACHE_DB=/path/to/file.db).
// The live API is slow to page through, has no get-ticket-by-ID, and splits fields across endpoints;
// syncing once and querying with SQL avoids re-sweeping for every question.
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

type Row = Record<string, unknown>;
type FetchAll = (path: string, query: Record<string, string>, maxRows: number, refresh: boolean) => Promise<{ rows: Row[]; truncated: boolean }>;
// Typed loosely so the package still compiles against older @types/node.
type Db = { exec(sql: string): void; prepare(sql: string): { run(...a: unknown[]): unknown; all(...a: unknown[]): Row[]; get(...a: unknown[]): Row | undefined }; close(): void };

const SCHEMA = `
CREATE TABLE IF NOT EXISTS tickets (
  TicketID INTEGER PRIMARY KEY, CustomerID INTEGER, CompanyName TEXT, Type TEXT,
  Status TEXT, StatusID INTEGER, Category TEXT, Priority INTEGER, Urgent INTEGER,
  Summary TEXT, Description TEXT, ResponsibleUser TEXT, Agent TEXT, GroupID INTEGER, GroupName TEXT,
  TicketType TEXT, Created TEXT, LastActivity TEXT, FollowUp TEXT, TicketUID TEXT, SyncedAt TEXT
);
CREATE TABLE IF NOT EXISTS ticket_logs (
  LogID INTEGER PRIMARY KEY, TicketID INTEGER, Created TEXT, Type TEXT, Subject TEXT,
  Status TEXT, WebUser TEXT, Text TEXT, DeletedAt TEXT
);
CREATE TABLE IF NOT EXISTS customers (
  CustomerID INTEGER PRIMARY KEY, Name TEXT, Status TEXT, Address TEXT, City TEXT, State TEXT, Zip TEXT
);
CREATE TABLE IF NOT EXISTS customer_contacts (
  CustomerID INTEGER, Email TEXT, Phone TEXT, PhoneDigits TEXT, UNIQUE (CustomerID, Email, Phone)
);
CREATE TABLE IF NOT EXISTS sync_log (
  id INTEGER PRIMARY KEY, kind TEXT, mode TEXT, started TEXT, finished TEXT, rows INTEGER, since TEXT
);
CREATE INDEX IF NOT EXISTS tickets_customer ON tickets (CustomerID);
CREATE INDEX IF NOT EXISTS tickets_category ON tickets (Category);
CREATE INDEX IF NOT EXISTS tickets_status ON tickets (Status);
CREATE INDEX IF NOT EXISTS tickets_activity ON tickets (LastActivity);
CREATE INDEX IF NOT EXISTS logs_ticket ON ticket_logs (TicketID);
CREATE INDEX IF NOT EXISTS contacts_phone ON customer_contacts (PhoneDigits);
CREATE INDEX IF NOT EXISTS contacts_email ON customer_contacts (Email);
`;

const SCHEMA_HELP =
  "Tables: tickets (TicketID, CustomerID, CompanyName, Status, Category, Priority, Summary, Description as plain text, " +
  "ResponsibleUser, Agent, GroupName, Created, LastActivity, FollowUp), ticket_logs (LogID, TicketID, Created, Type, Subject, " +
  "WebUser, Text as plain text), customers (CustomerID, Name, Status, Address, City, State, Zip), customer_contacts " +
  "(CustomerID, Email, Phone, PhoneDigits = last 10 digits), sync_log (kind, mode, started, finished, rows, since). " +
  "Dates are 'YYYY-MM-DD HH:MM:SS' text in the server's time zone.";

const num = (v: unknown) => (v === null || v === undefined || v === "" ? null : Number.isFinite(Number(v)) ? Number(v) : null);
// Empty strings become NULL (tickets without a customer carry CompanyName ""), so IS NULL checks work.
const str = (v: unknown) => (v === null || v === undefined || v === "" ? null : typeof v === "object" ? JSON.stringify(v) : String(v));
const digits = (v: unknown) => { const d = String(v ?? "").replace(/\D/g, "").slice(-10); return d.length === 10 ? d : null; };
const now = () => new Date().toISOString().replace("T", " ").slice(0, 19);
const textResult = (o: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(o, null, 2) }] });
const errResult = (e: unknown) => ({ isError: true, content: [{ type: "text" as const, text: `Cache error: ${(e as Error).message}` }] });

export function registerCacheTools(server: McpServer, dbPath: string, fetchAll: FetchAll, stripHtml: (s: unknown) => unknown) {
  let sqlite: { DatabaseSync: new (path: string, opts?: Record<string, unknown>) => Db } | undefined;
  const load = async () => {
    if (!sqlite) {
      try {
        sqlite = (await import("node:sqlite" as string)) as typeof sqlite;
      } catch {
        throw new Error(`POWERCODE_CACHE_DB needs Node 22.13 or newer (node:sqlite); this is Node ${process.versions.node}`);
      }
    }
    return sqlite!;
  };
  const openWrite = async () => {
    const { DatabaseSync } = await load();
    const fs = await import("node:fs");
    const path = await import("node:path");
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const db = new DatabaseSync(dbPath);
    fs.chmodSync(dbPath, 0o600); // holds customer data
    db.exec(SCHEMA);
    return db;
  };
  const openRead = async () => {
    const { DatabaseSync } = await load();
    const fs = await import("node:fs");
    if (!fs.existsSync(dbPath)) throw new Error(`${dbPath} doesn't exist yet; run sync_cache first`);
    return new DatabaseSync(dbPath, { readOnly: true });
  };
  // { tickets: "2026-11-30 21:28:52 UTC", ... }: when each table was last synced.
  const lastSyncs = (db: Db) =>
    Object.fromEntries(db.prepare("SELECT kind, max(finished) f FROM sync_log WHERE finished IS NOT NULL GROUP BY kind").all().map((r) => [r.kind, `${r.f} UTC`]));
  const tx = (db: Db, fn: () => void) => {
    db.exec("BEGIN");
    try { fn(); db.exec("COMMIT"); } catch (e) { db.exec("ROLLBACK"); throw e; }
  };

  server.registerTool("sync_cache", {
    description:
      `Copy Powercode data into the local SQLite cache at ${dbPath}, for querying with query_cache. ` +
      "Customers are copied in full every time. Tickets are incremental (tickets updated since the last ticket sync, " +
      "with a day of overlap) unless full is true or the cache is empty. logs: true also copies every ticket log; the API " +
      "can only fetch logs by date range, so this re-reads every ticket and is slow. A full sync is the only way to drop " +
      "tickets deleted in Powercode.",
    inputSchema: {
      full: z.boolean().optional().describe("Re-copy every ticket instead of only updated ones"),
      logs: z.boolean().optional().describe("Also copy all ticket logs (slow: re-reads every ticket)"),
      customers: z.boolean().optional().describe("Copy customers (default true)"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  }, async ({ full, logs, customers = true }) => {
    let db: Db | undefined;
    try {
      db = await openWrite();
      const d = db;
      const result: Row = { db: dbPath };
      const begin = (kind: string, mode: string, since: string | null) => {
        const r = d.prepare("INSERT INTO sync_log (kind, mode, started, since) VALUES (?, ?, ?, ?) RETURNING id").get(kind, mode, now(), since);
        return Number(r!.id);
      };
      const end = (id: number, rows: number) => d.prepare("UPDATE sync_log SET finished = ?, rows = ? WHERE id = ?").run(now(), rows, id);

      if (customers) {
        const id = begin("customers", "full", null);
        // /customer/customers returns one row per contact, so a customer can appear more than once.
        const { rows } = await fetchAll("/customer/customers", {}, 1_000_000, true);
        tx(d, () => {
          d.exec("DELETE FROM customers; DELETE FROM customer_contacts;");
          const c = d.prepare("INSERT OR REPLACE INTO customers VALUES (?, ?, ?, ?, ?, ?, ?)");
          const k = d.prepare("INSERT OR IGNORE INTO customer_contacts VALUES (?, ?, ?, ?)");
          for (const r of rows) {
            const cid = num(r.id ?? r.CustomerID);
            if (cid === null) continue;
            c.run(cid, str(r.name)?.trim() ?? null, str(r.status), str(r.address)?.trim() ?? null, str(r.city), str(r.state), str(r.zip));
            const email = str(r.email)?.trim().toLowerCase() || null;
            if (email || r.phone) k.run(cid, email, str(r.phone), digits(r.phone));
          }
        });
        const n = Number(d.prepare("SELECT count(*) n FROM customers").get()!.n);
        end(id, n);
        result.customers = { rows: n, contactRows: rows.length };
      }

      const prev = d.prepare("SELECT started FROM sync_log WHERE kind = 'tickets' AND finished IS NOT NULL ORDER BY id DESC LIMIT 1").get();
      const haveTickets = Number(d.prepare("SELECT count(*) n FROM tickets").get()!.n) > 0;
      const incremental = !full && prev && haveTickets;
      // updatedSince takes a date only, so step back a day to cover time zones and same-day changes.
      const since = incremental ? new Date(Date.parse(String(prev!.started).replace(" ", "T") + "Z") - 86400000).toISOString().slice(0, 10) : null;
      const tid = begin("tickets", incremental ? "incremental" : "full", since);
      const { rows: tickets, truncated } = await fetchAll("/tickets/tickets", since ? { updatedSince: since } : {}, 1_000_000, true);
      const syncedAt = now();
      tx(d, () => {
        if (!incremental) d.exec("DELETE FROM tickets");
        const t = d.prepare("INSERT OR REPLACE INTO tickets VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        for (const r of tickets) {
          t.run(num(r.TicketID), num(r.CustomerID), str(r.CompanyName), str(r.Type), str(r.Status), num(r.StatusID), str(r.Category),
            num(r.Priority), num(r.Urgent), str(r.Summary)?.trim() ?? null, str(stripHtml(r.Description)), str(r.ResponsibleUser), str(r.Agent),
            num(r.ResponsibleGroupID), str(r.GroupName), str(r.TicketType), str(r.Created), str(r.LastActivity), str(r.FollowUp),
            str(r.TicketUID), syncedAt);
        }
      });
      end(tid, tickets.length);
      result.tickets = { mode: incremental ? "incremental" : "full", updatedSince: since, fetched: tickets.length, hitCap: truncated, total: Number(d.prepare("SELECT count(*) n FROM tickets").get()!.n) };

      if (logs) {
        const lid = begin("ticket_logs", "full", null);
        const today = new Date().toISOString().slice(0, 10);
        const { rows: dated } = await fetchAll("/tickets/ticketsByDate", { startDay: "2000-01-01", endDay: today }, 1_000_000, true);
        let n = 0;
        tx(d, () => {
          d.exec("DELETE FROM ticket_logs");
          const l = d.prepare("INSERT OR REPLACE INTO ticket_logs VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
          for (const r of dated) {
            for (const g of (Array.isArray(r.TicketLogs) ? r.TicketLogs : []) as Row[]) {
              l.run(num(g.LogID), num(g.TicketID ?? r.TicketID), str(g.Created), str(g.Type), str(g.Subject), str(g.Status), str(g.WebUser), str(stripHtml(g.Text)), str(g.DeletedAt));
              n++;
            }
          }
        });
        end(lid, n);
        result.ticket_logs = { tickets: dated.length, logs: n };
      }
      return textResult(result);
    } catch (e) {
      return errResult(e);
    } finally {
      db?.close();
    }
  });

  server.registerTool("query_cache", {
    description:
      "Run one read-only SQL query (SQLite) against the local cache filled by sync_cache. " + SCHEMA_HELP +
      " Returns up to `limit` rows with long text cut to `maxChars`; pass `path` (.csv or .json) to save every row to a file instead. " +
      "Use `sql: \"SELECT * FROM sync_log\"` to see how fresh the data is.",
    inputSchema: {
      sql: z.string().describe("One SELECT (or WITH ... SELECT) statement. Use ? placeholders with params."),
      params: z.array(z.union([z.string(), z.number(), z.null()])).optional(),
      limit: z.number().int().min(1).max(2000).optional().describe("Rows to return (default 200); ignored with path"),
      maxChars: z.number().int().min(20).max(20000).optional().describe("Cut text cells to this length (default 1000); ignored with path"),
      path: z.string().optional().describe("Absolute .csv or .json path to save all rows to; refuses to overwrite unless overwrite is true"),
      overwrite: z.boolean().optional(),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  }, async ({ sql, params = [], limit = 200, maxChars = 1000, path, overwrite }) => {
    let db: Db | undefined;
    try {
      db = await openRead(); // read-only connection: writes fail in SQLite itself
      const rows = db.prepare(sql).all(...params);
      const freshness = lastSyncs(db);
      if (path) {
        const fs = await import("node:fs/promises");
        const nodePath = await import("node:path");
        if (!nodePath.isAbsolute(path) || !/\.(json|csv)$/i.test(path)) throw new Error("path must be absolute and end in .json or .csv");
        if (!overwrite && (await fs.stat(path).then(() => true, () => false))) throw new Error(`${path} already exists; pass overwrite: true`);
        let out: string;
        if (/\.csv$/i.test(path)) {
          const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
          const cell = (v: unknown) => { const s = v === null || v === undefined ? "" : String(v); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
          out = [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n");
        } else out = JSON.stringify(rows, null, 2);
        await fs.mkdir(nodePath.dirname(path), { recursive: true });
        await fs.writeFile(path, out, { encoding: "utf8", mode: 0o600 });
        return textResult({ saved: path, rows: rows.length, columns: rows[0] ? Object.keys(rows[0]) : [], lastSync: freshness });
      }
      const cut = (v: unknown) => (typeof v === "string" && v.length > maxChars ? v.slice(0, maxChars) + "…" : typeof v === "bigint" ? Number(v) : v);
      const slice = rows.slice(0, limit).map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, cut(v)])));
      return textResult({ rows: rows.length, returned: slice.length, lastSync: freshness, data: slice });
    } catch (e) {
      return errResult(e);
    } finally {
      db?.close();
    }
  });
}

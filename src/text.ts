// Turns Powercode's HTML ticket bodies into plain text.

const ENTITIES: Record<string, string> = {
  nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", bull: "•", middot: "·", hellip: "…",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", larr: "←", rarr: "→",
  deg: "°", times: "×", copy: "©", reg: "®", trade: "™",
};

const decodeEntities = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, name: string) => {
    if (name[0] !== "#") return ENTITIES[name.toLowerCase()] ?? match;
    const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    if (code === 160) return " ";
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });

// A tag name has to be followed by space, "/" or ">", so "<user@example.com>" is not taken for a tag.
const TAG = /<\/?[a-zA-Z][a-zA-Z0-9:-]*(?=[\s\/>])[^<>]*>|<![^<>]*>/g;
const HIDDEN = /<!--[\s\S]*?-->|<(style|script|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;
const BREAK = /<br\b[^>]*>|<\/(p|div|li|tr|h[1-6]|ul|ol|table|blockquote)\s*>/gi;

function removeTags(s: string): string {
  // In HTML, newlines in the source are only spacing. In plain text they are the line breaks.
  const source = /<(br|p|div|li|tr)\b/i.test(s) ? s.replace(/[\r\n]+/g, " ") : s;
  return source.replace(HIDDEN, " ").replace(BREAK, "\n").replace(/<li\b[^>]*>/gi, "- ").replace(TAG, " ");
}

export function stripHtml(value: unknown): unknown {
  if (typeof value !== "string") return value;
  // Some bodies were escaped once more (&lt;br&gt;), so strip again after decoding.
  return decodeEntities(removeTags(decodeEntities(removeTags(value))))
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

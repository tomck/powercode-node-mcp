// Generated from the server's /docs/openapi.json (Powercode UAPI V26.12.18). GET endpoints only.
// Entries with `restricted` are callable through call_api only with POWERCODE_YOLO=YOLO.
export interface EndpointParam { name: string; type: "string" | "number" | "boolean" | "array"; required: boolean; description: string }
export interface Endpoint { path: string; summary: string; params: EndpointParam[]; restricted?: string }
export const specVersion = "V26.12.18";
export const endpoints: Endpoint[] = [
  {
    "path": "/configure/allWebHookDestinations",
    "summary": "Get all WebHook Destinations",
    "params": []
  },
  {
    "path": "/configure/allWebHookEventOptionClasses",
    "summary": "Get all WebHook Event Option Classes",
    "params": []
  },
  {
    "path": "/configure/allWebHookEvents",
    "summary": "Get all WebHook Events",
    "params": []
  },
  {
    "path": "/configure/cdrBatch",
    "summary": "Get Cdr Batches",
    "params": []
  },
  {
    "path": "/configure/customDataField",
    "summary": "Get a custom Data Field by ID",
    "params": [
      {
        "name": "customDataFieldId",
        "type": "number",
        "required": true,
        "description": "ID of custom Data Field"
      }
    ]
  },
  {
    "path": "/configure/customDataFieldOption",
    "summary": "Get a custom Data Field Option by ID",
    "params": [
      {
        "name": "customDataFieldOptionId",
        "type": "number",
        "required": true,
        "description": "ID of custom Data Field Option"
      }
    ]
  },
  {
    "path": "/configure/customInfoOptions",
    "summary": "Get custom info options for a template",
    "params": [
      {
        "name": "customInfoTemplateId",
        "type": "number",
        "required": true,
        "description": "ID of the custom info template"
      }
    ]
  },
  {
    "path": "/configure/customInfoTemplateHeader",
    "summary": "Get headers for organizing custom fields by page",
    "params": [
      {
        "name": "page",
        "type": "string",
        "required": true,
        "description": "Page type"
      },
      {
        "name": "accountTypeId",
        "type": "number",
        "required": false,
        "description": "Account Type ID (optional, defaults to all)"
      }
    ]
  },
  {
    "path": "/configure/customInfoTemplates",
    "summary": "Get all custom info templates for a specific page type",
    "params": [
      {
        "name": "page",
        "type": "string",
        "required": false,
        "description": "Page type to filter by"
      },
      {
        "name": "accountTypeId",
        "type": "number",
        "required": false,
        "description": "Account Type ID"
      },
      {
        "name": "headerId",
        "type": "number",
        "required": false,
        "description": "Header ID to filter by specific section (0 = fields without a section, NULL = all fields)"
      }
    ]
  },
  {
    "path": "/configure/emailSendEvent",
    "summary": "Get email send events",
    "params": []
  },
  {
    "path": "/configure/holidayCutoff",
    "summary": "Get holiday cutoffs",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "ID of the holiday to get (omit to get all)"
      }
    ]
  },
  {
    "path": "/configure/nextWelcomeWizardStep",
    "summary": "Get the next uncompleted wizard step with the highest step number",
    "params": [],
    "restricted": "setup wizard state"
  },
  {
    "path": "/configure/notificationTemplate",
    "summary": "Get a Notification Template by ID or list all",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "ID of the Notification Template to get"
      }
    ]
  },
  {
    "path": "/configure/supportEmailBlacklist",
    "summary": "Get a Support Email Blacklist entry by ID, or list all entries",
    "params": [
      {
        "name": "blacklistID",
        "type": "number",
        "required": false,
        "description": "ID of the Blacklist Entry to get (omit to list all)"
      }
    ]
  },
  {
    "path": "/configure/validateSaml",
    "summary": "Validate SAML Metadata Provider.",
    "params": [
      {
        "name": "idp",
        "type": "number",
        "required": true,
        "description": "Provider idp"
      }
    ],
    "restricted": "SAML metadata validation"
  },
  {
    "path": "/configure/webHookEventOptions",
    "summary": "Get WebHook event options by option class",
    "params": [
      {
        "name": "optionClass",
        "type": "string",
        "required": true,
        "description": "Option class to filter by"
      }
    ]
  },
  {
    "path": "/configure/webHooks",
    "summary": "Get a WebHook Destination by ID, or list all destinations",
    "params": [
      {
        "name": "destinationID",
        "type": "number",
        "required": false,
        "description": "ID of the WebHook Destination to get (omit to list all)"
      }
    ]
  },
  {
    "path": "/configure/welcomeWizardStepCompleted",
    "summary": "Check if a wizard step is already completed",
    "params": [
      {
        "name": "wizardStep",
        "type": "number",
        "required": true,
        "description": "Wizard step number to check"
      }
    ],
    "restricted": "setup wizard state"
  },
  {
    "path": "/customer/billing/credit",
    "summary": "Get customer credits",
    "params": [
      {
        "name": "creditId",
        "type": "number",
        "required": false,
        "description": "ID of the Credit"
      },
      {
        "name": "customerId",
        "type": "number",
        "required": false,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/billing/debit",
    "summary": "Get customer debits",
    "params": [
      {
        "name": "debitId",
        "type": "number",
        "required": false,
        "description": "ID of the Debit"
      },
      {
        "name": "customerId",
        "type": "number",
        "required": false,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/billing/invoicePreference",
    "summary": "Get invoice preference for a customer",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the customer"
      }
    ]
  },
  {
    "path": "/customer/byStatus",
    "summary": "List customers by status",
    "params": [
      {
        "name": "status",
        "type": "string",
        "required": true,
        "description": "Status ID or Name"
      }
    ]
  },
  {
    "path": "/customer/callLogs/callLogs",
    "summary": "Get call logs",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": false,
        "description": "ID of the Customer"
      },
      {
        "name": "logId",
        "type": "number",
        "required": false,
        "description": "ID of the Call Log"
      },
      {
        "name": "contactId",
        "type": "number",
        "required": false,
        "description": "ID of the Contact"
      },
      {
        "name": "webUser",
        "type": "string",
        "required": false,
        "description": "Username of the web user"
      },
      {
        "name": "notes",
        "type": "string",
        "required": false,
        "description": "Notes for the call log"
      },
      {
        "name": "time",
        "type": "string",
        "required": false,
        "description": "Time of the call"
      },
      {
        "name": "created",
        "type": "string",
        "required": false,
        "description": "Creation timestamp"
      },
      {
        "name": "subject",
        "type": "string",
        "required": false,
        "description": "Subject of the call log"
      },
      {
        "name": "hasBeenEscalated",
        "type": "number",
        "required": false,
        "description": "Escalation status"
      }
    ]
  },
  {
    "path": "/customer/callRecordsEmbedded",
    "summary": "Get embedded call records for a customer",
    "params": [
      {
        "name": "customerID",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/contact/contact",
    "summary": "Get customer contacts",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      },
      {
        "name": "contactId",
        "type": "number",
        "required": false,
        "description": "ID of the Contact"
      }
    ]
  },
  {
    "path": "/customer/contract/contract",
    "summary": "Get contracts for a customer",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      },
      {
        "name": "pending",
        "type": "number",
        "required": false,
        "description": "Filter by pending status (0 for signed, 1 for pending)"
      }
    ]
  },
  {
    "path": "/customer/customer",
    "summary": "Get a single customer by ID",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of customer"
      }
    ]
  },
  {
    "path": "/customer/customerPortalNotice",
    "summary": "Get customer portal notices (DataTable endpoint)",
    "params": []
  },
  {
    "path": "/customer/customers",
    "summary": "Get customers with optional filters for site, equipment, IP range, and status.",
    "params": [
      {
        "name": "site_id",
        "type": "number",
        "required": false,
        "description": "Filter by network site ID"
      },
      {
        "name": "equipment_id",
        "type": "number",
        "required": false,
        "description": "Filter by equipment ID (includes children via ParentChild)"
      },
      {
        "name": "ip_range",
        "type": "string",
        "required": false,
        "description": "Filter by CIDR (e.g. \"172.31.8.0/24\")"
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Filter by customer status (e.g. \"Active\")"
      }
    ]
  },
  {
    "path": "/customer/equipment/equipment",
    "summary": "Get equipment for a specific customer",
    "params": [
      {
        "name": "customerID",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      },
      {
        "name": "equipmentID",
        "type": "number",
        "required": false,
        "description": "ID of the Equipment"
      }
    ]
  },
  {
    "path": "/customer/eventLogs/eventLogs",
    "summary": "Get event logs",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      },
      {
        "name": "id",
        "type": "number",
        "required": false,
        "description": "ID of the Event Log"
      },
      {
        "name": "username",
        "type": "string",
        "required": false,
        "description": "Username of the web user"
      },
      {
        "name": "text",
        "type": "string",
        "required": false,
        "description": "Text message"
      },
      {
        "name": "time",
        "type": "string",
        "required": false,
        "description": "Time of the log"
      },
      {
        "name": "subject",
        "type": "string",
        "required": false,
        "description": "Subject of the event log"
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Type of the event log. One of: {'Billing','Note','Activation','Status Change','Disconnect','Old Style','Services','Installation','Equipment Change','Customer Ch"
      },
      {
        "name": "_page",
        "type": "number",
        "required": false,
        "description": "Page number"
      },
      {
        "name": "_pageSize",
        "type": "number",
        "required": false,
        "description": "Count of the Event Log on page"
      }
    ]
  },
  {
    "path": "/customer/find",
    "summary": "Search for customers by name or phone number",
    "params": [
      {
        "name": "query",
        "type": "string",
        "required": true,
        "description": "Search query (name or phone number)"
      }
    ]
  },
  {
    "path": "/customer/salesPerson/salesPerson",
    "summary": "Get sales person for a customer",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/scheduledEvent/scheduledEvent",
    "summary": "Get a scheduled event",
    "params": [
      {
        "name": "eventId",
        "type": "number",
        "required": true,
        "description": "ID of the Scheduled Event"
      }
    ]
  },
  {
    "path": "/customer/service/service",
    "summary": "Get customer services",
    "params": [
      {
        "name": "serviceId",
        "type": "number",
        "required": true,
        "description": "ID of the Service"
      },
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/smsLogs",
    "summary": "Get SMS logs for a customer",
    "params": [
      {
        "name": "customerID",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/tags/customer",
    "summary": "List tags for a customer",
    "params": [
      {
        "name": "customerID",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/customer/tags/tags",
    "summary": "Get tags",
    "params": [
      {
        "name": "tagID",
        "type": "number",
        "required": false,
        "description": "ID of the Tag"
      }
    ]
  },
  {
    "path": "/customer/transaction",
    "summary": "Get transactions for a customer",
    "params": [
      {
        "name": "customerid",
        "type": "number",
        "required": true,
        "description": "ID of the Customer"
      }
    ]
  },
  {
    "path": "/equipment/deviceType/deviceType",
    "summary": "List device types, or get one",
    "params": [
      {
        "name": "deviceTypeId",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "deviceCategoryId",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "monitoringToolId",
        "type": "number",
        "required": false,
        "description": ""
      }
    ]
  },
  {
    "path": "/equipment/dhcpLogs",
    "summary": "Get DHCP logs by IP address and RMU ID",
    "params": [
      {
        "name": "ipAddress",
        "type": "string",
        "required": true,
        "description": "IP address"
      },
      {
        "name": "rmuId",
        "type": "number",
        "required": true,
        "description": "RMU ID"
      }
    ]
  },
  {
    "path": "/equipment/equipment",
    "summary": "Get equipment by ID",
    "params": [
      {
        "name": "equipmentId",
        "type": "number",
        "required": true,
        "description": "Equipment ID"
      }
    ]
  },
  {
    "path": "/equipment/equipments",
    "summary": "Get equipment with site, type, SNMP, and parent info",
    "params": [
      {
        "name": "site_id",
        "type": "number",
        "required": false,
        "description": "Filter by network site ID"
      }
    ]
  },
  {
    "path": "/equipment/equipmentWithDeviceConfigurationFile",
    "summary": "Get equipment with device configuration file",
    "params": [],
    "restricted": "device configuration files often hold credentials"
  },
  {
    "path": "/equipment/interface",
    "summary": "Get equipment interface data",
    "params": []
  },
  {
    "path": "/equipment/snmpInterfacesCsv",
    "summary": "Export every SNMP interface of a fiber hub switch / stack to CSV",
    "params": [
      {
        "name": "equipmentID",
        "type": "number",
        "required": true,
        "description": "Equipment ID of the polled switch / stack"
      },
      {
        "name": "includeLogical",
        "type": "number",
        "required": false,
        "description": "1 to also export logical units (e.g. ge-0/0/1.0)"
      }
    ]
  },
  {
    "path": "/equipment/trangoAction",
    "summary": "Restart a Trango device or check its restart or firmware status",
    "params": [
      {
        "name": "action",
        "type": "string",
        "required": true,
        "description": "restart starts a restart. restart_status and firmware_status return the progress; firmware_status also saves the returned message as the device firmware status "
      },
      {
        "name": "deviceId",
        "type": "number",
        "required": true,
        "description": "Equipment ID of the Trango device. The device must have a Trango NID."
      }
    ],
    "restricted": "Trango endpoints; trangoAction mutates through GET"
  },
  {
    "path": "/equipment/trangoEquipment",
    "summary": "Get Trango equipment data",
    "params": [],
    "restricted": "Trango endpoints; trangoAction mutates through GET"
  },
  {
    "path": "/files/files",
    "summary": "List files uploaded",
    "params": [
      {
        "name": "view",
        "type": "string",
        "required": true,
        "description": "Entity type: accounts, equipment, or sites"
      },
      {
        "name": "oid",
        "type": "number",
        "required": true,
        "description": "Object identifier: CustomerID, EquipmentID, or NetworkLocationID"
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Limit to 'files' or 'images'; omit to list both"
      }
    ]
  },
  {
    "path": "/install/dashboardData",
    "summary": "Get install dashboard data with job stats and user metrics",
    "params": [
      {
        "name": "month",
        "type": "number",
        "required": false,
        "description": "Month number (1-12)"
      }
    ]
  },
  {
    "path": "/inventory/conditions",
    "summary": "Get inventory conditions",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Condition unique ID"
      }
    ]
  },
  {
    "path": "/inventory/consumables",
    "summary": "Get consumables from inventory",
    "params": [
      {
        "name": "consumableID",
        "type": "number",
        "required": false,
        "description": "Consumable unique ID"
      }
    ]
  },
  {
    "path": "/inventory/items",
    "summary": "Get items (physical stock units) from inventory",
    "params": [
      {
        "name": "itemID",
        "type": "number",
        "required": false,
        "description": "Item unique ID"
      },
      {
        "name": "deleted",
        "type": "number",
        "required": false,
        "description": "1 lists deleted items instead of current ones; with itemID, it lets a deleted item be found too. Defaults to 0."
      }
    ]
  },
  {
    "path": "/inventory/manufacturers",
    "summary": "Get inventory manufacturers",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Manufacturer unique ID"
      }
    ]
  },
  {
    "path": "/inventory/products",
    "summary": "Get products from inventory",
    "params": [
      {
        "name": "productID",
        "type": "number",
        "required": false,
        "description": "Product unique ID"
      }
    ]
  },
  {
    "path": "/inventory/types",
    "summary": "Get inventory types",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Type unique ID"
      }
    ]
  },
  {
    "path": "/inventory/vendors",
    "summary": "Get inventory vendors",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Vendor unique ID"
      }
    ]
  },
  {
    "path": "/items/checkIfDeviceTypeNameIsUnique",
    "summary": "Check if a device type name is unique",
    "params": [
      {
        "name": "name",
        "type": "string",
        "required": true,
        "description": "Device type name to check"
      },
      {
        "name": "selectedDeviceType",
        "type": "number",
        "required": false,
        "description": "Device type ID to exclude from check"
      }
    ],
    "restricted": "validation helper, not data"
  },
  {
    "path": "/items/contractTemplate",
    "summary": "Get contract templates",
    "params": [
      {
        "name": "contractTemplateID",
        "type": "number",
        "required": false,
        "description": "Contract template ID"
      }
    ]
  },
  {
    "path": "/items/customerGroups",
    "summary": "Get one customer group, or all of them",
    "params": [
      {
        "name": "groupID",
        "type": "number",
        "required": false,
        "description": "Customer group ID"
      }
    ]
  },
  {
    "path": "/items/deviceConfigurationFiles",
    "summary": "Get device configuration files",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Device configuration file ID"
      }
    ],
    "restricted": "device configuration files often hold credentials"
  },
  {
    "path": "/items/deviceTypeDevices",
    "summary": "Get the equipment of one device type",
    "params": [
      {
        "name": "deviceTypeId",
        "type": "number",
        "required": true,
        "description": "ID of the Device Type"
      }
    ]
  },
  {
    "path": "/items/serviceArea",
    "summary": "Get service areas",
    "params": [
      {
        "name": "ID",
        "type": "number",
        "required": false,
        "description": "Service area ID"
      }
    ]
  },
  {
    "path": "/items/trangoSoftware",
    "summary": "Get Trango device software information",
    "params": [
      {
        "name": "deviceId",
        "type": "number",
        "required": true,
        "description": "Device ID"
      }
    ],
    "restricted": "Trango device software"
  },
  {
    "path": "/network/addressRange/addressRange",
    "summary": "List a BMU's IP address ranges, or get one range",
    "params": [
      {
        "name": "addressRangeId",
        "type": "number",
        "required": false,
        "description": ""
      },
      {
        "name": "bmuId",
        "type": "number",
        "required": false,
        "description": ""
      }
    ]
  },
  {
    "path": "/network/inventory",
    "summary": "Get network associated inventory",
    "params": [
      {
        "name": "networkId",
        "type": "number",
        "required": true,
        "description": "Network location ID"
      }
    ]
  },
  {
    "path": "/network/sites",
    "summary": "Get all network sites with address and status information",
    "params": []
  },
  {
    "path": "/ping",
    "summary": "Returns the current time to verify UAPI connectivity",
    "params": []
  },
  {
    "path": "/powercode/configValue",
    "summary": "Get an allowlisted internal UI configuration value",
    "params": [
      {
        "name": "name",
        "type": "string",
        "required": true,
        "description": "Allowlisted configuration name"
      },
      {
        "name": "group",
        "type": "string",
        "required": false,
        "description": "Required only for User SAML keys"
      },
      {
        "name": "default",
        "type": "string",
        "required": false,
        "description": "Fallback value if not found. SAML reads return this value without storage changes."
      }
    ],
    "restricted": "system configuration values and license"
  },
  {
    "path": "/powercode/license",
    "summary": "Get a Powercode license",
    "params": [],
    "restricted": "system configuration values and license"
  },
  {
    "path": "/report/customerDataDump",
    "summary": "Get customer data dump report",
    "params": [
      {
        "name": "export",
        "type": "string",
        "required": false,
        "description": "Export format"
      }
    ],
    "restricted": "whole-customer data dump"
  },
  {
    "path": "/report/revenueByTower",
    "summary": "Get Revenue By Tower report",
    "params": [
      {
        "name": "startDate",
        "type": "string",
        "required": true,
        "description": "Start Date in format Y-m-d"
      },
      {
        "name": "endDate",
        "type": "string",
        "required": true,
        "description": "End Date in format Y-m-d"
      },
      {
        "name": "export",
        "type": "string",
        "required": false,
        "description": "Export format"
      }
    ]
  },
  {
    "path": "/schedule/allJobNotesOnCustomer",
    "summary": "Get all job notes on a customer",
    "params": [
      {
        "name": "customerID",
        "type": "number",
        "required": true,
        "description": "Customer ID"
      }
    ]
  },
  {
    "path": "/schedule/completedJobFields",
    "summary": "Completed a job",
    "params": [
      {
        "name": "jobId",
        "type": "number",
        "required": true,
        "description": "ID of the job"
      }
    ],
    "restricted": "summary says it completes a job"
  },
  {
    "path": "/schedule/job",
    "summary": "Get scheduled jobs with optional filters",
    "params": [
      {
        "name": "WebUserID",
        "type": "number",
        "required": false,
        "description": "Filter by web user ID"
      },
      {
        "name": "ScheduledJobID",
        "type": "number",
        "required": false,
        "description": "Filter by scheduled job ID"
      },
      {
        "name": "CustomerID",
        "type": "number",
        "required": false,
        "description": "Filter by customer ID"
      },
      {
        "name": "NetworkSiteID",
        "type": "number",
        "required": false,
        "description": "Filter by network site ID"
      },
      {
        "name": "limit",
        "type": "number",
        "required": false,
        "description": "Maximum number of results to return"
      },
      {
        "name": "page",
        "type": "number",
        "required": false,
        "description": "Page number for pagination"
      },
      {
        "name": "pageSize",
        "type": "number",
        "required": false,
        "description": "Number of results per page"
      }
    ]
  },
  {
    "path": "/schedule/scheduledJob",
    "summary": "Get a scheduled job by ID",
    "params": [
      {
        "name": "jobId",
        "type": "number",
        "required": true,
        "description": "ID of the job"
      }
    ]
  },
  {
    "path": "/schedule/scheduledJobs",
    "summary": "Get a scheduled job list",
    "params": [
      {
        "name": "startDay",
        "type": "string",
        "required": false,
        "description": "Start day (Y-m-d format, defaults to today)"
      },
      {
        "name": "endDay",
        "type": "string",
        "required": false,
        "description": "End day (Y-m-d format)"
      },
      {
        "name": "_page",
        "type": "number",
        "required": false,
        "description": "Page number (starts at 1)"
      },
      {
        "name": "_pageSize",
        "type": "number",
        "required": false,
        "description": "Results per page (max 100)"
      }
    ]
  },
  {
    "path": "/schedule/scheduledJobsOnCustomer",
    "summary": "Get a scheduled job list for a customer",
    "params": [
      {
        "name": "customerId",
        "type": "number",
        "required": true,
        "description": "Customer ID"
      }
    ]
  },
  {
    "path": "/servers/canopyRadiusServer",
    "summary": "Get canopy RADIUS server(s)",
    "params": [
      {
        "name": "canopyRadiusID",
        "type": "number",
        "required": false,
        "description": "Canopy RADIUS server ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/domainsServerAssociated",
    "summary": "Get domains associated with a server",
    "params": [
      {
        "name": "emailServerId",
        "type": "number",
        "required": true,
        "description": "Email server ID"
      },
      {
        "name": "domainID",
        "type": "number",
        "required": false,
        "description": "Domain ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/emailServer",
    "summary": "Get email server(s)",
    "params": [
      {
        "name": "emailServerID",
        "type": "number",
        "required": false,
        "description": "Email server ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/radiusAttribute",
    "summary": "Get RADIUS attribute(s)",
    "params": [
      {
        "name": "radiusAttributeID",
        "type": "number",
        "required": false,
        "description": "RADIUS attribute ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/radiusEventLog",
    "summary": "Get RADIUS event log",
    "params": [
      {
        "name": "radiusServerID",
        "type": "number",
        "required": true,
        "description": "RADIUS server ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/radiusServer",
    "summary": "Get RADIUS server(s)",
    "params": [
      {
        "name": "radiusServerID",
        "type": "number",
        "required": false,
        "description": "RADIUS server ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/radiusServerStatus",
    "summary": "Get RADIUS server status",
    "params": [],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/servers/radiusUserGroup",
    "summary": "Get RADIUS user group(s)",
    "params": [
      {
        "name": "radiusUserGroupID",
        "type": "number",
        "required": false,
        "description": "RADIUS user group ID"
      },
      {
        "name": "radiusServerID",
        "type": "number",
        "required": false,
        "description": "RADIUS server ID"
      }
    ],
    "restricted": "server definitions can carry shared secrets"
  },
  {
    "path": "/services/service",
    "summary": "Get a single service by ID, or list all services (paginated)",
    "params": [
      {
        "name": "serviceId",
        "type": "number",
        "required": false,
        "description": "ID of the service to retrieve. If omitted, returns a paginated list of all services."
      },
      {
        "name": "_page",
        "type": "number",
        "required": false,
        "description": "Page number for paginated results"
      },
      {
        "name": "_pageSize",
        "type": "number",
        "required": false,
        "description": "Number of results per page"
      }
    ]
  },
  {
    "path": "/sp",
    "summary": "SAML Service Provider endpoint for SSO metadata, assertion consumer, and logout",
    "params": [
      {
        "name": "metadata",
        "type": "string",
        "required": false,
        "description": "If set, returns SAML metadata"
      },
      {
        "name": "idp",
        "type": "string",
        "required": false,
        "description": "Identity provider ID (default: 1)"
      },
      {
        "name": "acs",
        "type": "string",
        "required": false,
        "description": "If set, triggers assertion consumer service"
      },
      {
        "name": "sls",
        "type": "string",
        "required": false,
        "description": "If set, triggers single logout service"
      }
    ],
    "restricted": "SAML service provider endpoint"
  },
  {
    "path": "/subscriber/appointments/appointments",
    "summary": "Gets a list of appointments for the user",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/branding/branding",
    "summary": "Gets branding information for the app such as logos, color schemes, company information, etc.",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/contracts/pendingContracts",
    "summary": "Gets a list of pending contracts for the customer",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/invoices/invoicePDF",
    "summary": "Gets a PDF invoice for the invoice specified by ID",
    "params": [
      {
        "name": "id",
        "type": "number",
        "required": true,
        "description": "Billing document ID of the invoice to retrieve as PDF"
      },
      {
        "name": "invoiceID",
        "type": "number",
        "required": false,
        "description": "Invoice ID used in the downloaded filename (cosmetic only)"
      }
    ],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/invoices/invoices",
    "summary": "Gets a list of invoices for the current customer",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/payments/paymentMethods",
    "summary": "Gets payment methods for subscribers",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/services/services",
    "summary": "Gets a list of services the current user has",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/seven/usageSummary",
    "summary": "Get data usage summary",
    "params": [
      {
        "name": "usageRange",
        "type": "string",
        "required": true,
        "description": "Time frame for the usage data"
      },
      {
        "name": "granularity",
        "type": "string",
        "required": true,
        "description": "Grouping of the request (daily or monthly)"
      },
      {
        "name": "units",
        "type": "string",
        "required": false,
        "description": "Units for the response values (default: B)"
      },
      {
        "name": "rounding",
        "type": "number",
        "required": false,
        "description": "Number of decimal digits to round values to (default: 0)"
      }
    ],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/tickets/tickets",
    "summary": "Gets a list of tickets for the user",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/transactions/transactions",
    "summary": "Gets a list of transactions for the user",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/subscriber/user/user",
    "summary": "Gets information about the current customer",
    "params": [],
    "restricted": "customer-portal endpoint acting as a subscriber; some mutate through GET"
  },
  {
    "path": "/system/diskUsage",
    "summary": "Returns disk usage and storage statistics",
    "params": []
  },
  {
    "path": "/system/serviceAreas",
    "summary": "Get service areas by type (country or state)",
    "params": [
      {
        "name": "type",
        "type": "string",
        "required": true,
        "description": "Type of service area to retrieve ('country' or 'state')"
      },
      {
        "name": "country",
        "type": "string",
        "required": false,
        "description": "Country code (required when type=state with default=true)"
      },
      {
        "name": "default",
        "type": "string",
        "required": false,
        "description": "Return default states for the given country"
      }
    ]
  },
  {
    "path": "/system/systemHealth",
    "summary": "Returns system health data including CPU, memory, swap, and disk usage",
    "params": []
  },
  {
    "path": "/tickets/ticket",
    "summary": "Get one ticket by ID, with its log",
    "params": [
      {
        "name": "ticketID",
        "type": "number",
        "required": true,
        "description": "Ticket ID"
      }
    ]
  },
  {
    "path": "/tickets/tickets",
    "summary": "Get tickets with optional filters for status, responsible user, and date ranges",
    "params": [
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Comma-separated status descriptions (e.g. 'Active,Waiting,Resolved')"
      },
      {
        "name": "responsibleUser",
        "type": "string",
        "required": false,
        "description": "Filter by assigned username"
      },
      {
        "name": "updatedSince",
        "type": "string",
        "required": false,
        "description": "Tickets with log activity at or after this time. YYYY-MM-DD HH:MM:SS or YYYY-MM-DD, server time zone."
      },
      {
        "name": "createdSince",
        "type": "string",
        "required": false,
        "description": "Tickets created at or after this time. YYYY-MM-DD HH:MM:SS or YYYY-MM-DD, server time zone."
      },
      {
        "name": "_orderBy",
        "type": "string",
        "required": false,
        "description": "Column and direction, for example 'TicketID DESC'. Columns: TicketID, Summary, Status, Agent, Priority, Timestamp, IdleTime."
      },
      {
        "name": "_page",
        "type": "number",
        "required": false,
        "description": "Page number (starts at 1)"
      },
      {
        "name": "_pageSize",
        "type": "number",
        "required": false,
        "description": "Results per page, 1 to 100. Larger values are reduced to 100."
      }
    ]
  },
  {
    "path": "/tickets/ticketsByDate",
    "summary": "Get all tickets within a date range, with pagination and order by",
    "params": [
      {
        "name": "startDay",
        "type": "string",
        "required": false,
        "description": "First day, YYYY-MM-DD. Defaults to today."
      },
      {
        "name": "endDay",
        "type": "string",
        "required": false,
        "description": "Last day, included, YYYY-MM-DD. Defaults to today."
      },
      {
        "name": "_orderBy",
        "type": "string",
        "required": false,
        "description": "Column and direction (e.g. 'TicketID DESC')"
      },
      {
        "name": "_page",
        "type": "number",
        "required": false,
        "description": "Page number (starts at 1)"
      },
      {
        "name": "_pageSize",
        "type": "number",
        "required": false,
        "description": "Results per page, 1 to 100. Larger values are reduced to 100."
      }
    ]
  },
  {
    "path": "/tickets/ticketsByUser",
    "summary": "Get per-user ticket statistics for wallboard display",
    "params": []
  },
  {
    "path": "/tickets/ticketStats",
    "summary": "Get aggregate ticket statistics: counts by status and today's activity",
    "params": []
  },
  {
    "path": "/tickets/ticketStatsByGroup",
    "summary": "Get ticket statistics broken down by handler group for wallboard display",
    "params": []
  },
  {
    "path": "/user/user",
    "summary": "Get information about web users",
    "params": [
      {
        "name": "webUserId",
        "type": "number",
        "required": false,
        "description": "WebUser ID to retrieve (API auth only; omit to get all users)"
      }
    ],
    "restricted": "single-user detail carries Google2faSecret, SquareToken, MapToken, CalendarKey"
  },
  {
    "path": "/user/users",
    "summary": "Get all web users with status and permission group info",
    "params": [
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Filter by status (e.g. 'Active', 'Not Active')"
      }
    ]
  },
  {
    "path": "/widget/throughput",
    "summary": "Get widget/throughput",
    "params": []
  }
];

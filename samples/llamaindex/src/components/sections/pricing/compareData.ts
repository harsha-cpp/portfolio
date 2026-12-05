export type CellValue = "yes" | "no" | "unlimited" | string;
export interface CompareRow { label: string; sub?: string; cells: [CellValue, CellValue, CellValue, CellValue]; }
export interface CompareGroup { name: string; rows: CompareRow[]; }

/** Compare-plans table, transcribed from the live page (columns: Free, Starter, Pro, Enterprise). */
export const COMPARE_GROUPS: CompareGroup[] = [
  {
    name: "Credits & Billing",
    rows: [
      { label: "Included credits", cells: ["10K", "40K", "400K", "Custom"] },
      { label: "Pay-as-you-go", cells: ["no", "up to $500/mo", "up to $5,000/mo", "Custom"] },
    ],
  },
  {
    name: "Parse",
    rows: [
      { label: "Concurrent parse jobs", cells: ["5", "5", "20", "100"] },
      { label: "Multiple parse tiers", sub: "(Cost Effective, Agentic, Agentic Plus)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Auto Mode — smart tier routing per page (saves up to 80%)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Saved parse configs & model versioning", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Parsing Capabilities",
    rows: [
      { label: "Advanced table extraction", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Advanced chart & graph extraction", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Advanced image understanding & in-line images in markdown", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Layout detection with precise bounding boxes", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Structured JSON output", sub: "(parse to custom schema)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "80+ languages supported", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Output Formats",
    rows: [
      { label: "Markdown, Plain Text, JSON (per-page), XLSX, HTML Tables, Annotated PDF", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "File Types",
    rows: [
      { label: "130+ formats", sub: "PDF, Office (DOCX, DOC, PPTX, PPT…), Spreadsheets (XLSX, CSV…), Images (PNG, JPG…) and more", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Extract",
    rows: [
      { label: "Extraction agents", cells: ["unlimited", "unlimited", "unlimited", "unlimited"] },
      { label: "Concurrent extract jobs", cells: ["5", "5", "20", "100"] },
      { label: "Extract tiers (Cost Effective & Agentic)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Extraction targets", sub: "(per document, per page, per table row)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Citations & confidence scores", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Classify & Split",
    rows: [
      { label: "Classification & splitting", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Concurrent classify jobs", cells: ["5", "5", "20", "100"] },
      { label: "Concurrent split jobs", cells: ["5", "5", "20", "100"] },
    ],
  },
  {
    name: "Sheets",
    rows: [
      { label: "Precise spreadsheet data extraction", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Export agent-ready parquet data output", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Concurrent sheets jobs", cells: ["1", "1", "4", "20"] },
    ],
  },
  {
    name: "Agents",
    rows: [
      { label: "Builder", sub: "Natural language to code workflows builder", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Starter templates", sub: "(SEC Insights, Invoice Matching, etc.)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Single-click deploy of agentic workflows from GitHub repos", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Index & RAG",
    rows: [
      { label: "Indexes", cells: ["5", "50", "100", "unlimited"] },
      { label: "Files per index", cells: ["50", "500", "2,000", "unlimited"] },
      { label: "Concurrent index jobs", cells: ["5", "5", "20", "100"] },
      { label: "External data sources", cells: ["File upload only", "50", "100", "unlimited"] },
    ],
  },
  {
    name: "Platform",
    rows: [
      { label: "Users", cells: ["100", "100", "100", "unlimited"] },
      { label: "Projects", cells: ["1", "1", "5", "unlimited"] },
      { label: "Webhooks & API callbacks", cells: ["yes", "yes", "yes", "yes"] },
      { label: "Smart result caching", sub: "(re-parse = 0 credits)", cells: ["yes", "yes", "yes", "yes"] },
      { label: "99.9% uptime", cells: ["yes", "yes", "yes", "yes"] },
    ],
  },
  {
    name: "Security & compliance",
    rows: [
      { label: "SaaS", cells: ["yes", "yes", "yes", "yes"] },
      { label: "SOC2, HIPAA, and GDPR compliance", cells: ["yes", "yes", "yes", "yes"] },
      { label: "VPC", cells: ["no", "no", "no", "yes"] },
      { label: "SSO & MFA", cells: ["no", "no", "no", "yes"] },
      { label: "Custom BAAs", cells: ["no", "no", "no", "yes"] },
    ],
  },
  {
    name: "Support",
    rows: [
      { label: "Support level", cells: ["Community", "Basic (email support)", "Priority (Slack Connect)", "Dedicated"] },
    ],
  },
];

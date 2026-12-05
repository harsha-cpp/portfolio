import { brand } from "./brand";

export interface NavLink {
  label: string;
  desc?: string;
  icon?: string;
}

export interface NavGroup {
  header: string;
  links: NavLink[];
}

export interface NavAd {
  eyebrow: string;
  title: string;
  tone: "lime" | "ube" | "pomegranate" | "blueberry";
}

export interface NavSection {
  label: string;
  groups: NavGroup[];
  ad: NavAd;
}

export const navSections: NavSection[] = [
  {
    label: "Product",
    groups: [
      {
        header: "Data infrastructure",
        links: [
          { label: "Audiences", desc: "Combine your own data with outside sources in one table", icon: "audiences" },
          { label: "Provider network", desc: "Access 150+ data providers on a single plan", icon: "market" },
          { label: "Signals and intent", desc: "Follow hiring, funding, and other buying triggers", icon: "signal" },
          { label: "Waterfall", desc: "Try providers in order until a field is filled", icon: "waterfall" },
        ],
      },
      {
        header: "Agents",
        links: [
          { label: "Agents", desc: "Research any company or person with AI", icon: "agent" },
          { label: "Account watch", desc: "Get alerted when an account is ready to talk", icon: "account" },
          { label: "Toolkit CLI/API", desc: "Build from your coding agent", icon: "cli" },
          { label: "MCP for reps", desc: "Bring your data into the AI tools reps use", icon: "mcp" },
        ],
      },
      {
        header: "Orchestration",
        links: [
          { label: "Workflows", desc: "Connect steps across all of your tools", icon: "workflow" },
          { label: "Functions", desc: "Define logic once, use it in every table", icon: "function" },
          { label: "AI formatting", desc: "Clean up any column with a prompt", icon: "format" },
        ],
      },
      {
        header: "Execution",
        links: [
          { label: "Ads", desc: "Send audiences to LinkedIn, Meta, and Google", icon: "ads" },
          { label: "Sequences", desc: "Send directly or trigger your own sequencer", icon: "sequence" },
          { label: "MCP server", desc: "Prospect data in every place reps already work", icon: "mcp" },
        ],
      },
    ],
    ad: { eyebrow: "Community", title: "In Accra, she turned a side project into a full-time career", tone: "ube" },
  },
  {
    label: "Solutions",
    groups: [
      {
        header: "Department",
        links: [
          { label: "Revenue Ops", icon: "ops" },
          { label: "Marketing", icon: "marketing" },
          { label: "Sales", icon: "sales" },
          { label: "Enterprise", icon: "enterprise" },
          { label: "Startup", icon: "startup" },
        ],
      },
      {
        header: "By customers",
        links: [
          { label: "Customers", icon: "customers" },
          { label: "Joinery", icon: "logo" },
          { label: "Cadence", icon: "logo" },
          { label: "Refill", icon: "logo" },
          { label: "Fifth Street", icon: "logo" },
          { label: "Fieldhall", icon: "logo" },
        ],
      },
      {
        header: "Use cases",
        links: [
          { label: "CRM enrichment", icon: "crm" },
          { label: "Market mapping", icon: "tam" },
          { label: "Territory planning", icon: "territory" },
          { label: "Inbound routing", icon: "inbound" },
          { label: "Outbound", icon: "outbound" },
          { label: "ABM", icon: "abm" },
        ],
      },
    ],
    ad: { eyebrow: "Relay", title: "Grew sourced pipeline by 125% in two quarters", tone: "blueberry" },
  },
  {
    label: "Resources",
    groups: [
      {
        header: "Learn to build",
        links: [
          { label: "Academy", icon: "university" },
          { label: "Guides", icon: "guides" },
          { label: "Livestreams", icon: "live" },
          { label: "Cohort live classes", icon: "cohort" },
        ],
      },
      {
        header: "Meet revenue engineers",
        links: [
          { label: "Community", icon: "community" },
          { label: "Slack", icon: "slack" },
          { label: "Live events", icon: "events" },
          { label: "Startup program", icon: "startup" },
          { label: "Campus ambassadors", icon: "campus" },
        ],
      },
      {
        header: "Hire revenue engineers",
        links: [
          { label: "Find experts", icon: "experts" },
          { label: "Revenue engineer job board", icon: "jobs" },
        ],
      },
      {
        header: "Partner with us",
        links: [
          { label: "Become a partner", icon: "partner" },
          { label: "Solution partners", icon: "solution" },
          { label: "Integration partners", icon: "integration" },
          { label: "Private equity", icon: "pe" },
        ],
      },
    ],
    ad: { eyebrow: "CRM hygiene", title: "Keep every CRM record complete and current", tone: "lime" },
  },
  {
    label: "Company",
    groups: [
      {
        header: "Our company",
        links: [
          { label: "About", icon: "about" },
          { label: "Careers", icon: "careers" },
          { label: "Open roles", icon: "roles" },
          { label: "Blog", icon: "blog" },
        ],
      },
      {
        header: "Get in touch",
        links: [
          { label: "Contact", icon: "contact" },
          { label: "Press", icon: "press" },
        ],
      },
      {
        header: "Socials",
        links: [
          { label: "LinkedIn", icon: "linkedin" },
          { label: "YouTube", icon: "youtube" },
        ],
      },
    ],
    ad: { eyebrow: "Article – The Ledger", title: "Why every employee owns a piece of the company", tone: "pomegranate" },
  },
];

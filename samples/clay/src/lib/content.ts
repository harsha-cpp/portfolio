import { brand } from "./brand";

export type ThemeName =
  | "slushie"
  | "lime"
  | "ube"
  | "tangerine"
  | "blueberry"
  | "pomegranate"
  | "dragonfruit"
  | "oat";

export const hero = {
  title: "Turn every signal into pipeline",
  text: "One workspace to pull any data, run research agents, and launch revenue plays.",
  primary: "Try it free",
  secondary: "Book a walkthrough",
  cli: {
    label: "or set it up from your terminal",
    title: "Paste into your coding agent",
    command: "Install the toolkit by following the guide at",
    link: brand.pluginRepo,
  },
};

export type LogoVariant =
  | "only-logo"
  | "quote"
  | "horizontal-quote"
  | "horizontal-stat"
  | "vertical-stat";

export interface LogoCard {
  name: string;
  variant: LogoVariant;
  stat?: { value: string; label: string };
  quote?: { text: string; person: string; role: string };
}

export const logoIntro = {
  before: "Used by 300,000+ revenue teams, from two-person startups to the enterprise. Shaped by our ",
  link1: "community",
  middle: ". Built with ",
  link2: "care",
  after: ".",
};

export const logoCards: LogoCard[] = [
  { name: "Norrland", variant: "only-logo" },
  {
    name: "Oberon",
    variant: "quote",
    quote: {
      text: "The first AI tool that actually changed how our team prospects, not just how fast it types.",
      person: "Maya Iyer",
      role: "Revenue Systems Lead",
    },
  },
  { name: "Glimmer", variant: "only-logo" },
  {
    name: "Pixelry",
    variant: "horizontal-quote",
    quote: {
      text: "Our CRM stores the facts. This decides what to do with them, and does it.",
      person: "Rohan Mehta",
      role: "RevOps",
    },
  },
  { name: "Caret", variant: "only-logo" },
  {
    name: "Relay",
    variant: "horizontal-stat",
    stat: { value: "+125%", label: "sourced\npipeline" },
  },
  { name: "Haul", variant: "only-logo" },
  { name: "Hearth", variant: "only-logo" },
  {
    name: "Sentra",
    variant: "vertical-stat",
    stat: { value: "92%", label: "contact\ncoverage" },
  },
  { name: "Easel", variant: "only-logo" },
  { name: "Querent", variant: "only-logo" },
  {
    name: "Meridian",
    variant: "quote",
    stat: { value: "Every lead", label: "researched and routed automatically" },
    quote: {
      text: "Coverage went up threefold, and the plays we kept postponing now run every morning on their own.",
      person: "Priya Raman",
      role: "Director of Revenue Operations",
    },
  },
  { name: "Folio", variant: "only-logo" },
  {
    name: "Quanta",
    variant: "horizontal-quote",
    quote: {
      text: "In a single sprint we joined data from four regions into agent workflows the whole team could run.",
      person: "Growth Team",
      role: "Quanta",
    },
  },
  {
    name: "Cadence",
    variant: "horizontal-stat",
    stat: { value: "2.4x", label: "meetings from\noutbound" },
  },
  { name: "Orbi", variant: "only-logo" },
  {
    name: "Sentinel",
    variant: "horizontal-stat",
    stat: { value: "4x", label: "positive\nreplies" },
  },
  { name: "Shiftly", variant: "only-logo" },
  { name: "Voyage", variant: "only-logo" },
  {
    name: "Echoform",
    variant: "horizontal-stat",
    stat: { value: "+45%", label: "SQLs" },
  },
  { name: "Bazr", variant: "only-logo" },
  {
    name: "Lift",
    variant: "quote",
    quote: {
      text: "It bends to every system we run instead of the other way round. It sits at the center of our stack.",
      person: "Daniel Osei",
      role: "Sales Systems",
    },
  },
  { name: "Kestrel", variant: "only-logo" },
];

export interface FlowTab {
  label: string;
  theme: ThemeName;
  text: string;
  table: {
    name: string;
    columns: string[];
    rows: string[][];
    popover: { title: string; query: string; summary: string[] };
  };
}

export const flow = {
  title: "Revenue engineers build here",
  text: "Find every buyer and every reason to talk to them, in one place.",
  tabs: [
    {
      label: "Market Mapping",
      theme: "slushie",
      text: "Map your entire addressable market in a single table.",
      table: {
        name: "Market · Climate tech · EU",
        columns: ["Company", "Domain", "Employees", "Funding", "ICP fit", "Owner"],
        rows: [
          ["Solvane", "solvane.eu", "860", "Series B", "93", "HT"],
          ["Gridwell", "gridwell.io", "240", "Series A", "87", "NV"],
          ["Carbonhaus", "carbonhaus.de", "1,900", "Public", "71", "SK"],
          ["Tidal Loop", "tidalloop.co", "95", "Seed", "90", "HT"],
          ["Voltaic Group", "voltaic.com", "4,300", "Public", "64", "RB"],
          ["Fernway", "fernway.nl", "520", "Series C", "82", "NV"],
        ],
        popover: {
          title: "Find companies",
          query: "Climate tech companies in the EU with 50–5,000 employees that raised in the last two years",
          summary: ["Industry: Climate tech", "HQ: European Union", "Headcount: 50–5,000", "Last raise: < 24 months"],
        },
      },
    },
    {
      label: "Inbound Routing",
      theme: "lime",
      text: "Research, score, and hand every new lead to the right owner in minutes.",
      table: {
        name: "Inbound · Trial signups",
        columns: ["Lead", "Company", "Title", "Score", "Route", "Status"],
        rows: [
          ["K. Mensah", "Brightpath", "Head of Sales", "96", "Enterprise", "Booked"],
          ["Y. Tanaka", "Lattice Co", "Ops Manager", "84", "Mid-market", "Sequenced"],
          ["F. Romero", "Ostra", "Founder", "71", "Startup", "Sequenced"],
          ["P. Singh", "Mosaic", "Analyst", "28", "Nurture", "Skipped"],
          ["E. Larsen", "Northpeak", "CRO", "98", "Enterprise", "Booked"],
          ["N. Haddad", "Quill", "Growth Lead", "66", "Mid-market", "Queued"],
        ],
        popover: {
          title: "Score lead",
          query: "Score by role seniority, company fit, and product activity from the past two weeks",
          summary: ["Seniority: Director+", "ICP match: 89%", "Opened docs 4×", "Route: Enterprise AE"],
        },
      },
    },
    {
      label: "Account Scoring",
      theme: "ube",
      text: "Rank accounts by who is most likely to buy, using live intent and usage signals.",
      table: {
        name: "Scoring · H2 pipeline",
        columns: ["Account", "Intent", "Engagement", "Fit", "Total", "Tier"],
        rows: [
          ["Halcyon Labs", "High", "11 events", "A", "95", "1"],
          ["Marrow Health", "Med", "6 events", "A", "83", "2"],
          ["Juniper Ridge", "High", "8 events", "B", "77", "2"],
          ["Ashby & Lane", "Low", "2 events", "C", "36", "4"],
          ["Tessellate", "High", "15 events", "A", "97", "1"],
          ["Copperleaf", "Med", "4 events", "B", "58", "3"],
        ],
        popover: {
          title: "Rank accounts",
          query: "Blend site intent, product usage, and firmographic fit into one weighted score",
          summary: ["Intent weight: 45%", "Engagement: 30%", "Fit: 25%", "Refresh: every 2h"],
        },
      },
    },
    {
      label: "Outbound Plays",
      theme: "tangerine",
      text: "Write outreach around what just changed at each account, and send it while it still matters.",
      table: {
        name: "Outbound · Series A fintech",
        columns: ["Contact", "Signal", "Angle", "Email", "Step", "Replied"],
        rows: [
          ["A. Moreau", "New VP Sales", "Onboarding", "Sent", "2/4", "Yes"],
          ["G. Bauer", "Hiring AEs", "Ramp time", "Sent", "1/4", "—"],
          ["L. Ahmed", "Raised $25M", "Growth", "Draft", "0/4", "—"],
          ["C. Duarte", "Viewed pricing", "Pilot", "Sent", "3/4", "Yes"],
          ["M. Park", "New region", "Expansion", "Sent", "1/4", "—"],
          ["O. Adeyemi", "Stack switch", "Migration", "Draft", "0/4", "—"],
        ],
        popover: {
          title: "Draft opener",
          query: "Open with the latest signal and connect it to one concrete result we can deliver",
          summary: ["Signal: New VP Sales", "Tone: friendly", "Length: 2 sentences", "CTA: 20-min call"],
        },
      },
    },
    {
      label: "CRM Hygiene",
      theme: "blueberry",
      text: "Keep every CRM record complete, correct, and refreshed without manual cleanup.",
      table: {
        name: "CRM sync · Accounts",
        columns: ["Account", "Industry", "Revenue", "Tech stack", "Changed", "Synced"],
        rows: [
          ["Kinetic Arc", "Robotics", "$52M", "Salesforce", "Revenue", "Yes"],
          ["Palisade Retail", "Retail", "$140M", "HubSpot", "—", "Yes"],
          ["Studio Nine", "Media", "$12M", "Pipedrive", "Industry", "Yes"],
          ["Verdant Bio", "Biotech", "$27M", "Salesforce", "Stack", "Pending"],
          ["Ionic Power", "Energy", "$190M", "Salesforce", "—", "Yes"],
          ["Harbor Freight Co", "Logistics", "$68M", "HubSpot", "Revenue", "Yes"],
        ],
        popover: {
          title: "Refresh record",
          query: "Fill empty fields from the best provider available and flag every value that changed",
          summary: ["Providers: 5 tried", "Coverage: 97%", "Fields updated: 3", "Next refresh: 5d"],
        },
      },
    },
    {
      label: "Paid Audiences",
      theme: "pomegranate",
      text: "Turn your best-fit accounts into targeted ad audiences on LinkedIn, Meta, and Google.",
      table: {
        name: "Audience · Tier 1 accounts",
        columns: ["Account", "Contacts", "Platform", "Budget", "CTR", "Live"],
        rows: [
          ["Halcyon Labs", "44", "LinkedIn", "$2,200", "2.1%", "Yes"],
          ["Tessellate", "39", "LinkedIn", "$1,900", "2.4%", "Yes"],
          ["Marrow Health", "25", "Meta", "$1,000", "1.3%", "Yes"],
          ["Juniper Ridge", "15", "Google", "$650", "3.1%", "Paused"],
          ["Ionic Power", "58", "LinkedIn", "$2,900", "1.7%", "Yes"],
          ["Kinetic Arc", "31", "Meta", "$1,350", "1.0%", "Yes"],
        ],
        popover: {
          title: "Sync audience",
          query: "Send every buying-committee contact at Tier 1 accounts to a matched LinkedIn audience",
          summary: ["Matched: 198 / 212", "Platforms: 3", "Refresh: daily", "Exclusions: open deals"],
        },
      },
    },
    {
      label: "Rep Assist",
      theme: "dragonfruit",
      text: "Hand off research, call prep, and follow-ups so reps can focus on the conversation.",
      table: {
        name: "Today · S. Kapoor",
        columns: ["Meeting", "Account", "Prep", "Notes", "Follow-up", "Done"],
        rows: [
          ["9:00", "Halcyon Labs", "Ready", "Pilot scope", "Drafted", "Yes"],
          ["10:30", "Harbor Freight Co", "Ready", "Renewal", "Drafted", "—"],
          ["1:00", "Studio Nine", "Ready", "Upsell", "—", "—"],
          ["2:30", "Mosaic", "Building", "Intro call", "—", "—"],
          ["4:00", "Quill", "Ready", "Pricing", "Drafted", "—"],
          ["5:30", "Northpeak", "Ready", "Legal review", "—", "—"],
        ],
        popover: {
          title: "Prep call",
          query: "Brief me on recent news, open roles, and the last three threads before the 9:00 call",
          summary: ["News: 3 items", "Hiring: 6 open roles", "Last touch: 2 days ago", "Talking points: 4"],
        },
      },
    },
  ] as FlowTab[],
};

export const promptBox = {
  title: "What should we find for you?",
  prompts: [
    "Find emails for heads of finance at EU or Indian companies with 200–2,000 employees",
    "Find companies with 20+ account executives, $5M+ in revenue, and a self-serve signup on their site",
    "Find companies hiring for 4+ roles that mention launching in a new market in the job post",
  ],
  chips: ["Find people", "Find companies", "Find job posts"],
};

export interface Callout {
  company: string;
  text: string;
}

export interface Feature {
  tag: string;
  theme: ThemeName;
  title: string;
  span: string;
  text: string;
  callouts: Callout[];
  primary: string;
  secondary: string;
  scene: "data" | "agents" | "orchestration" | "execution";
}

export const featureTags = ["Data", "Agents", "Orchestration", "Execution"];

export const features: Feature[] = [
  {
    tag: "Data",
    theme: "blueberry",
    title: "Pull from the widest",
    span: "network of data providers",
    text: `A single plan unlocks 150+ data and AI providers in one workspace. Turn any public page into a buying signal. Merge what you already know with outside sources in one table.`,
    callouts: [
      { company: "Meridian", text: "tripled contact coverage with the provider network." },
      {
        company: "Relay",
        text: "grew sourced pipeline 125% by tracking target accounts for hiring spikes, tech changes, and site visits.",
      },
      { company: "Sirocco", text: "shrank market mapping and account scoring from six weeks to eight days." },
    ],
    primary: "Try it free",
    secondary: "Browse data providers",
    scene: "data",
  },
  {
    tag: "Agents",
    theme: "tangerine",
    title: "Build agents that",
    span: "work like your top reps",
    text: "Send agents across the web to research and qualify accounts against your own rules. Watch every account for a timely reason to reach out. Give reps the context to make each message personal.",
    callouts: [
      {
        company: "Oberon",
        text: "automated call prep with agents that gather prospect bios, annual reports, and recent company news.",
      },
      { company: "Easel", text: "freed up three hours per rep every week by letting agents source contacts for outbound." },
      {
        company: "Sentra",
        text: "turned follow-ups around in hours instead of days with agents that write from security and audit signals.",
      },
    ],
    primary: "Try it free",
    secondary: "See how agents work",
    scene: "agents",
  },
  {
    tag: "Orchestration",
    theme: "lime",
    title: "Coordinate workflows",
    span: "across every tool, live",
    text: "Plug every sales and AI tool into one shared data layer. Update millions of rows across your CRM and warehouse. Define your logic once and reuse it in every play.",
    callouts: [
      { company: "Echoform", text: "raised SQLs 45% by responding to new leads in under four minutes." },
      {
        company: "Sentinel",
        text: "quadrupled positive replies by sorting responses automatically and sending each to the right follow-up path.",
      },
      {
        company: "Kindred",
        text: "booked 40% more qualified meetings per rep by matching prospects to the rep with the best context.",
      },
    ],
    primary: "Try it free",
    secondary: "Explore the shared data layer",
    scene: "orchestration",
  },
  {
    tag: "Execution",
    theme: "dragonfruit",
    title: "Ship new plays as quickly",
    span: "as you can think of them",
    text: "Send emails, launch ads, and more through the sales tools you already use. Generate personal messaging for every prospect at scale. Run a new experiment in days instead of months.",
    callouts: [
      {
        company: "Cadence",
        text: "more than doubled outbound meetings by matching every email to persona and account context.",
      },
      {
        company: "Statute",
        text: "grew qualified leads 55% with research agents that kick off tailored campaigns for their ICP.",
      },
      { company: "Pixelry", text: "ships a fresh outbound experiment every week using one shared data layer." },
    ],
    primary: "Try it free",
    secondary: "Learn how plays are built",
    scene: "execution",
  },
];

export const reps = {
  eyebrow: "Revenue infrastructure",
  title: "Build systems that help",
  span: "every rep sell better",
  link: "Try it free",
  text: "Reps pull the prospect data they need on their own. They ask questions in plain language and get full account context. Ops builds shared workflows anyone on the team can run.",
  callouts: [
    { company: "Tempo", text: "reps reached 180% of quota with agents covering research, personal messaging, and call prep." },
    { company: "Prism", text: "lifted close rates 45% by reaching qualified leads on the same day they showed intent." },
    {
      company: "Fieldhall",
      text: `earns 17% more revenue per rep and cut acquisition cost 80% using AI agents to find and qualify leads.`,
    },
  ],
};

export const customers = {
  title: "See how teams grow",
  slides: [
    {
      kind: "case" as const,
      company: "Prism",
      title: "How Prism raised its inbound win rate 45%",
      link: "Read the story",
      theme: "pomegranate" as ThemeName,
    },
    {
      kind: "video" as const,
      company: brand.name,
      title: "How Prism raised its inbound win rate 45%",
      link: "Try it free",
      theme: "oat" as ThemeName,
    },
    {
      kind: "case" as const,
      company: "Sentinel",
      title: "How Sentinel's sales team launched in 22 new markets",
      link: "Read the story",
      theme: "blueberry" as ThemeName,
    },
  ],
};

export const updates = {
  title: "Keep learning revenue engineering",
  sculpt: {
    eyebrow: "Conference",
    title: "Signal Summit: the revenue conference is back in 2027",
    link: "Get tickets",
  },
  university: {
    title: "Start building",
    text: `Guides and lessons that help you sharpen your revenue skills and build with confidence.`,
    link: "Go to Academy",
  },
  livestream: {
    eyebrow: "Livestream",
    title: "How we run our own playbook: account plays that land Tier 1 meetings",
    link: "Watch",
  },
  sandra: {
    eyebrow: "Community story",
    title: "Ama started a revenue community in Accra",
    link: "Read story",
  },
  careers: {
    title: "Build with us",
    link: "See open roles",
  },
  javeria: {
    eyebrow: "Community story",
    title: "She taught herself revenue ops at night and now leads a team of twelve",
    link: "Read story",
  },
};

export const footer = {
  title: "Put your next growth idea to work today",
  text: "Get started free. No card needed.",
  primary: "Try it free",
  secondary: "Book a walkthrough",
  columns: [
    {
      header: "Use cases",
      links: [
        "Inbound routing",
        "Account research",
        "Account-based plays",
        "Product-led sales",
        "Rep assist",
        "Reverse ETL",
        "Outbound",
        "CRM hygiene",
        "Market mapping",
      ],
    },
    {
      header: "Customers",
      links: ["Oberon", "Sentra", "Sentinel", "Giftwell", "Meridian", "Benefy", "Cadence", "Sirocco", "Customer stories"],
    },
    {
      header: "Product",
      links: [
        "Agents",
        "Account Watch",
        "Composer",
        "Ads",
        "Sequences",
        "Provider waterfall",
        "Audiences",
        "Signals",
        "Workflows",
        "Functions",
        "Integrations",
        "Pricing",
        "Changelog",
      ],
    },
    {
      header: "Blog",
      links: [
        "What a revenue engineer actually does",
        "Finding an unfair advantage in data",
        "Inside our first million users",
        "Why the next sales team is built, not hired",
      ],
      extra: {
        header: "Resources",
        links: ["First lesson", "Academy", "Play templates", "Partner program", "Community", "FAQ"],
      },
    },
    {
      header: "Company",
      links: ["Contact", "About", "Careers", "Open roles", "Build with us", "Status"],
      extra: {
        header: "Legal",
        links: ["Privacy policy", "Terms of service", "Do not sell my data"],
      },
    },
  ],
  credit: brand.legal,
  born: brand.origin,
};

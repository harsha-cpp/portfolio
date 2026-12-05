import type { UseCaseListItem } from "@/components/sections";
import { PRODUCT_CTA_BUTTONS, type ProductPageData } from "./ProductPage";

const USE_CASE_BG = { file: "737fb816258502acaf66fde5b53fa10400f9d3b3-964x964.png", w: 964, h: 964 };
const uc = (label: string, title: string, file: string, w = 186, text?: string): UseCaseListItem => ({
  label,
  title,
  text,
  background: USE_CASE_BG,
  illustration: { file, w, h: 210 },
});

const CARLYLE = { file: "0d162ecdbc4abb37f554ca75c4a32db66f7a9dad-138x18.svg", w: 300, h: 18 };
const DELPHI = { file: "aed4a7d399eff732c9b6ce86813e702d6703cae9-480x137.svg", w: 300, h: 137 };
const PURSUIT = { file: "51da910161aa4e611ca9593ba0b612122e7220a6-106x18.svg", w: 300, h: 18 };
const RAKUTEN = { file: "c313bb76fc3d65cac3e8de64bb31b66cf4926534-94x28.svg", w: 300, h: 28 };

const T = {
  satwik: {
    logo: { file: "43937de1abd39c12a515c98dd144ebbb2a24261c-74x24.svg", w: 300, h: 24 },
    quote:
      "Parse’s support of a wide variety of filetypes and its accuracy of parsing made it the best tool we tested in our evaluations. The team was very responsive and we were off to the races within a day.",
    name: "Satwik Singh",
    jobTitle: "Lead Engineer at 11x",
    avatar: { file: "e790a565ae71ffeea5dcb0d8126f0a243cf64cd8-100x67.png", w: 100, h: 67 },
  },
  brandon: {
    logo: PURSUIT,
    quote:
      "Parse has been a game-changer for us. With its ability to accurately parse millions of pages and extract key data points, our clients can now easily identify valuable public sector opportunities that would have otherwise been buried in documents. It’s a powerful tool that has enabled us to deliver unmatched insights and grow revenue for our clients in the B2G space.",
    name: "Brandon Max",
    jobTitle: "Co-founder & CTO at Pursuit",
    avatar: { file: "9712f739624b94c9b17002b07c2e5a8a3a3d88b0-100x100.webp", w: 100, h: 100 },
  },
  bernard: {
    logo: { file: "60191e0ac9edb08091b4a4bc395c2ca4c64ef08b-215x50.svg", w: 300, h: 50 },
    quote: "Customers tell us our document parsing is ‘really, really good’—and that’s in large part thanks to Parse.",
    name: "Bernard Aceituno",
    jobTitle: "Co-founder at Stack AI",
    avatar: { file: "15288266286e406bfb147d5744a2f94601cb2c46-100x100.png", w: 100, h: 100 },
  },
  alvin: {
    logo: DELPHI,
    quote:
      "We benchmarked Parse against everything else we could find. It had the most reliable output and cleanest formatting—especially for our most difficult content.",
    name: "Alvin Alaphat",
    jobTitle: "Founding engineer at Delphi",
    avatar: { file: "d492ff653f77d101e48222735eeda5c5853b10b6-100x100.png", w: 100, h: 100 },
  },
  daniel: {
    logo: { file: "af3bca72b15268e246140b0853c36aee19848a70-118x32.svg", w: 300, h: 32 },
    quote:
      "Cemex, a global construction materials company, has successfully applied AI across its operations since 2018. Parse has significantly boosted our development process; from taking weeks to develop to delivering value in a few hours.",
    name: "Daniel García Zapata",
    jobTitle: "Senior Data Scientist at Cemex",
    avatar: { file: "614aede8780cb0a2d11521a15d1b4c9b96a9e723-96x96.png", w: 100, h: 96 },
  },
  dean: {
    logo: CARLYLE,
    quote:
      "As an Applied AI Data Scientist who holds one of the first ML patents in the U.S. and leads AI development at one of the world's largest Private Equity Funds, I can attest that the platform's Parse stands out as the premier solution for parsing complex documents in Enterprise RAG pipelines. Its exceptional handling of nested tables, complex spatial layouts, and image extraction is crucial for maintaining data integrity in advanced RAG and agent-based model development.",
    name: "Dean Barr",
    jobTitle: "Applied AI Lead and Data Scientist at Carlyle",
    avatar: { file: "9d21d49fa73581f0fa400cb86de8313ce61d83fb-800x800.jpg", w: 100, h: 800 },
  },
  jeanMarc: {
    logo: { file: "6933e1d877c93fc06f6d62882fe0938b82766947-90x30.svg", w: 300, h: 30 },
    quote:
      "Leading our organization's internal RAG assistant development, the platform’s rich ecosystem of connectors and thoughtful abstractions has enabled us to rapidly iterate on complex data pipelines and LLM-powered solutions. What truly sets the platform apart is their team's ability to rapidly integrate cutting-edge research and embrace community contributions, enabling us to continuously experiment with state-of-the-art approaches. Their recent focus on Workflows demonstrates their forward-thinking approach, helping us stay at the forefront of generative AI innovation.",
    name: "Jean-Marc Saad",
    jobTitle: "Automation Engineer at Ayden",
    avatar: { file: "b9cfa61b9a6479efb6ad367b3969bd7b58162bef-800x800.jpg", w: 100, h: 800 },
  },
  swami: {
    logo: { file: "ddbce528db0a6c206bc49ff1f8b14a846d5fea30-81x32.svg", w: 300, h: 32 },
    quote:
      "Parse's capabilities have played a significant role in helping standardize the development of enterprise knowledge assistants at KPMG. The platform's intuitive interface for configuring RAG pipelines allows us to leverage cutting-edge techniques while maintaining consistency. Its ability to handle multi-modal data embedded within documents during both ingestion and retrieval has been valuable in unlocking insights from our diverse enterprise corpora. Parse is a foundational capability in our AI & Data Center of Excellence, supporting our efforts to drive systematic AI adoption in a trusted manner.",
    name: "Swami Chandrasekaran",
    jobTitle: "Head of AI & Data Labs at KPMG",
    avatar: { file: "4691b6e510a66df359602cd4c48d312b53de0a17-800x800.jpg", w: 100, h: 800 },
  },
  yusuke: {
    logo: RAKUTEN,
    quote:
      "Parse’s ability to efficiently parse and index our complex enterprise data has significantly bolstered RAG performance. Prior to Parse, multiple engineers needed to work on maintenance of data pipelines, but now our engineers can focus on the development and adoption of LLM applications.",
    name: "Yusuke Kaji",
    jobTitle: "GM, AI for Business Dept. at Rakuten",
    avatar: { file: "7e606ad20f505e10c56895988cfd64066dd3de78-96x96.png", w: 100, h: 96 },
  },
};

export const PARSE: ProductPageData = {
  hero: {
    title: "Parse transforms messy documents into AI-ready data at scale",
    text: "Turn even the most complex layouts, tables, charts, handwriting, checkboxes, and images into clean markdown",
    buttons: [
      { label: "Contact sales", href: "/contact", variant: "secondary" },
      { label: "Try for free", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
    ],
    image: { file: "3b4249b820278aa1ced249000e784aff04afe219-2992x916.png", w: 2992, h: 916 },
  },
  features: {
    label: "Why Parse",
    title: "Best-in-class accuracy with support for 90+ formats",
    items: [
      { title: "Layout-aware", text: "Understand complex structures like headers, footers, and split sections", icon: { file: "5238bb3a3036860de5f5c50215013d4c0533c3cf-56x56.svg" } },
      { title: "Multimodal parsing", text: "Go beyond text to process context from charts, tables, and images", icon: { file: "07ab041ade8d003876ac34da20a55f38848cc3f1-57x56.svg", w: 57 } },
      { title: "Granular control", text: "Different parsing modes to optimize for the right balance of cost and accuracy", icon: { file: "080f9fb6ed570db509065976acc70cfb998b7c98-57x56.svg", w: 57 } },
      { title: "Scalable", text: "Process millions of pages to meet the needs of enterprise-grade workflows", icon: { file: "aff43fb0019ba7326064494335be038139af607c-56x56.svg" } },
      { title: "Multilingual support", text: "Out-of-the-box compatibility for over 100+ languages, across continents", icon: { file: "69bfb366003ac91cacd1202c4aed738fc5570114-57x56.svg", w: 57 } },
      { title: "Enterprise-ready", text: "Support for local cloud deployment, more users, higher concurrency, and dedicated customer success", icon: { file: "9568c1903fdc75a935b8058375667fcbb97b9774-57x56.svg", w: 57 } },
    ],
  },
  useCases: {
    label: "Supported formats",
    title: "Works with any document. Solves for every workflow.",
    buttons: PRODUCT_CTA_BUTTONS,
    items: [
      uc("01", "Technical documentation", "3c0c399468b4f4bfd735cee7246c60b36a95032a-186x210.svg"),
      uc("02", "Scientific papers", "5a57bc7441a552e14156bb1a9dbecd1a588d8a37-186x210.svg"),
      uc("03", "Invoices", "245e0e6da5e447166194f120c226829e20ccb5fa-186x210.svg"),
      uc("04", "Insurance claims", "17bd788b4b460ae4f438f6e893f773c9f09f062c-186x210.svg"),
      uc("05", "Healthcare forms", "210409095b700b4bc674fc27e6d92f5c6bea743a-186x210.svg"),
      uc("06", "Multi-page scanned PDFs", "5daff5e810d4ab1896af5198fdc829734ff3e798-185x210.svg", 185),
    ],
  },
  testimonials: [T.satwik, T.brandon, T.bernard, T.alvin],
  preFooter: {
    title: "Start parsing smarter, today.",
    text: "Try Parse to unlock structured insights from your most complex documents.",
  },
};

export const EXTRACT: ProductPageData = {
  hero: {
    title: "Extract structured data from documents using custom schemas",
    text: "Gain targeted insights from complex documents, with granular citations and confidence scores",
    buttons: PRODUCT_CTA_BUTTONS,
    image: { file: "60f4356845305ee687bf63855cff6666ea954f75-2992x916.png", w: 2992, h: 916 },
  },
  features: {
    label: "Why Extract",
    title: "Extract the right data — with visibility into how and why",
    items: [
      { title: "Field-level confidence scores", text: "Quantify extraction certainty by individual columns", icon: { file: "46566bc41e8daabfde8f3822aa1102c35f9f35e5-56x56.svg" }, textSize: "blog" },
      { title: "Citations & traceability", text: "Trace data to the source with explanations", icon: { file: "f03e63449b72cd589248c72982bd99b1c93b8da0-57x56.svg", w: 57 }, textSize: "blog" },
      { title: "Multi-field extraction", text: "Capture names, dates, numbers, decisions, and more", icon: { file: "204d0d65400e0e51e14676bf33aeabaeba47d890-57x56.svg", w: 57 } },
      { title: "Layout + context-aware", text: "Uses reasoning for superior accuracy extraction", icon: { file: "dec9d1ace1607f4ace0403fb1b7dd0dade4ac69e-56x56.svg" } },
      { title: "Iterative schema development", text: "Define your own schema or auto detect fields from your source document", icon: { file: "b149d8928dfce9f2bfc7fb96bd2e0aa7c47eff65-57x56.svg", w: 57 } },
      { title: "Granular control", text: "Different parsing modes to optimize for the right balance of cost and accuracy", icon: { file: "080f9fb6ed570db509065976acc70cfb998b7c98-57x56.svg", w: 57 } },
    ],
  },
  useCases: {
    label: "Use cases",
    title: "Works with any document. Solves for every workflow.",
    buttons: PRODUCT_CTA_BUTTONS,
    items: [
      uc("01", "Insurance claims", "17bd788b4b460ae4f438f6e893f773c9f09f062c-186x210.svg", 186, "Extract policy ID, claim reason, outcome"),
      uc("02", "Invoices", "245e0e6da5e447166194f120c226829e20ccb5fa-186x210.svg", 186, "Extract total, due date, vendor"),
      uc("03", "Contracts", "7d05a684a532cf1b62407ba7f08868e1c81861a2-185x210.svg", 185, "Extract parties, dates, obligations"),
      uc("04", "Research", "e2e2149a9a8be4e01a783527cf85402895ba8b52-185x210.svg", 185, "Extract key findings, conclusions, authors"),
      uc("05", "Call transcripts", "8899c2048b721f808ada491eaa61996e042ed44f-185x210.svg", 185, "Extract sentiment, speaker quotes, decisions"),
    ],
  },
  testimonials: [T.daniel, T.dean, T.brandon, T.alvin],
  preFooter: {
    title: "Extract with confidence. Build with clarity.",
    text: "Start using Extract to transform your documents into precise, actionable data.",
  },
};

export const INDEX: ProductPageData = {
  hero: {
    title: "Index powers agents with searchable knowledge bases",
    text: "Make your data ready for retrieval with intelligent chunking and embedding to ensure accuracy at scale",
    textSize: "blog",
    buttons: [
      { label: "Contact sales", href: "/contact", variant: "secondary" },
      { label: "Try for free", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
    ],
    image: { file: "0c0bfc199f4c22822a438562db2d3e673a9442a2-2992x916.png", w: 2992, h: 916 },
  },
  features: {
    label: "Why Index",
    title: "Ensure data is ready for high-quality retrieval",
    items: [
      { title: "Durable data pipelines", text: "Leverage connectors to popular data sources and destinations with incremental syncs to keep data fresh", icon: { file: "046d8b9132e8caf13d5c532a337fcc921ac2db12-56x56.svg" } },
      { title: "Embedding model choice", text: "Flexibly define your favorite embedding model or use our recommended settings", icon: { file: "9dbe89ac5d345790e37f68567920fd169179a5fe-57x56.svg", w: 57 } },
      { title: "Advanced retrieval", text: "Ensure high-accuracy and context relevance for an efficient and accurate knowledge system", icon: { file: "f4fa584bbec8786c1dea771a62a7f08fa71afb39-57x56.svg", w: 57 } },
      { title: "Multimodal indexing", text: "Index text and images for high accuracy retrieval across modalities", icon: { file: "97fede3653ba8a2d4ba25cca7a83422343fbd175-56x56.svg" } },
      { title: "Test and evaluate", text: "Test and evaluate you index with OTEL and other integrations", icon: { file: "1c61d9e5e74cd8c448be54a34b2e2bd33144b02a-57x56.svg", w: 57 } },
      { title: "Context-aware agents", text: "Use indexed data for downstream workflow automation with AI agents", icon: { file: "901e8d77e29a42d6f3cca1e46e10f8a3eccbd7c4-57x56.svg", w: 57 } },
    ],
  },
  testimonials: [T.jeanMarc, T.swami, T.yusuke],
  preFooter: {
    title: "Start indexing your first knowledge base today.",
    text: "Whether you need enterprise-grade extraction or a flexible agent framework, the platform gets you from raw data to real automation — fast.",
  },
};

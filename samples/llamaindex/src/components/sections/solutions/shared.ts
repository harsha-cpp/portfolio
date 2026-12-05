import type { FeatureItem } from "../FeaturesGrid";
import type { CarouselTestimonial } from "../TestimonialsCarousel";
import type { CtaButton } from "../CallToActionIntro";

export const SOLUTIONS_BUTTONS: CtaButton[] = [
  { label: "Contact sales", href: "/contact", variant: "secondary" },
  { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
];

export const SOLUTIONS_FEATURES: FeatureItem[] = [
  {
    title: "Unmatched accuracy",
    text: "Parse is purpose-built for complex documents with charts and tables.",
    icon: { file: "cae721364cbe0264bab758b383a1423901aba3d9-56x56.svg", w: 56, h: 56 },
  },
  {
    title: "Explainability",
    text: "Citations, traceability, and confidence scores on every field",
    icon: { file: "0fc7ae3028247fa7502f35c49dcd664cb465b6ef-57x56.svg", w: 57, h: 56 },
  },
  {
    title: "Developer-ready",
    text: "Python and Typescript SDKs, APIs, and fine-tuned control.",
    icon: { file: "b253043a09395a5ffd59dcca8af34fce90c2efd9-57x56.svg", w: 57, h: 56 },
  },
  {
    title: "Enterprise-scale",
    text: "Handle thousands of reports with parallel pipelines",
    icon: { file: "81dca5482999356c947f75a8ae94b2327e6372c5-56x56.svg", w: 56, h: 56 },
  },
  {
    title: "Compliant & auditable",
    text: "For use in high-governance environments",
    icon: { file: "416dd91aeb57bbd88768d7abf55ff5433bf3441c-57x56.svg", w: 57, h: 56 },
  },
  {
    title: "Complete solution",
    text: "Bring together document intelligence and agent workflows for end-to-end automation",
    icon: { file: "e50b0bf148d02e1326560e7bde5da20f916fc815-57x56.svg", w: 57, h: 56 },
  },
];

export const PROCESS_CARDS = [
  { illustration: "a96809f8005da5dc2e61a0a7de613a776e81af04-349x349.svg", text: "Upload documents (invoices, forms, contracts)" },
  { illustration: "3e0b890bba9ac0b8865870db6070730650ea5175-349x349.svg", text: "Parse and extract key information" },
  { illustration: "1c6362390032c3cb1ca378b643f5d2620bcd1982-349x349.svg", text: "Agents take action — route, validate, log, notify" },
  { illustration: "7cb1c67cf21b3d3e55f1da709cab18aec029ef51-349x349.svg", text: "Review or monitor via dashboards, API, or integrations" },
];

export const SOLUTIONS_TESTIMONIALS: CarouselTestimonial[] = [
  {
    logo: { file: "0d162ecdbc4abb37f554ca75c4a32db66f7a9dad-138x18.svg", w: 300, h: 18 },
    quote:
      "As an Applied AI Data Scientist at one of the world's largest Private Equity Funds, I can attest that the platform's Parse stands out as the premier solution for parsing complex documents in Enterprise RAG pipelines. Its exceptional handling of nested tables, complex spatial layouts, and image extraction is crucial for maintaining data integrity in advanced RAG and agent-based model development.",
    name: "Dean Barr",
    jobTitle: "Applied AI Lead and Data Scientist at Carlyle",
    avatar: { file: "9d21d49fa73581f0fa400cb86de8313ce61d83fb-800x800.jpg", w: 100, h: 800 },
  },
  {
    logo: { file: "836c46b5617c6c75b7599e24c7eed6ffe9e8c03a-58x40.svg", w: 300, h: 40 },
    quote:
      "The platform’s framework gave us the flexibility we needed to quickly prototype and deploy production-ready RAG applications. The state of the art document parsing capabilities of Parse have been particularly valuable – it handles our complex documents, including tables and hierarchical structures, with remarkable accuracy. The active community support and responsiveness of the the platform team meant we could quickly troubleshoot and optimize our implementations. What really stands out is how seamlessly we could customize the retrieval pipeline for our specific use cases while maintaining enterprise-grade performance. Salesforce Agentforce team has been leveraging the platform heavily.",
    name: "Phil Mui",
    jobTitle: "SVP of Technology, Head of Product & Engineering at Salesforce",
    avatar: { file: "000e9537921f590a67fbd90b0369e256f7692f07-200x200.jpg", w: 100, h: 200 },
  },
  {
    logo: { file: "c313bb76fc3d65cac3e8de64bb31b66cf4926534-94x28.svg", w: 300, h: 28 },
    quote:
      "Parse’s ability to efficiently parse and index our complex enterprise data has significantly bolstered RAG performance. Prior to Parse, multiple engineers needed to work on maintenance of data pipelines, but now our engineers can focus on the development and adoption of LLM applications.",
    name: "Yusuke Kaji",
    jobTitle: "GM, AI for Business Dept. at Rakuten",
    avatar: { file: "7e606ad20f505e10c56895988cfd64066dd3de78-96x96.png", w: 100, h: 96 },
  },
];

import type { SolutionsPageData } from "../types";

export const administrativeOperations: SolutionsPageData = {
  slug: "administrative-operations",
  title: "Administrative Operations Automation Document Agents | Harsha",
  description:
    "Streamline administrative operations with intelligent automation. Eliminate manual processes and unlock 80% more time for higher order tasks. Discover how.",
  accent: { color: "#96e7f9", text: "#000000" },
  tag: { label: "[ Administrative Operations ]", icon: "66d34518eac24141dced588c84b368a912e5d381-24x24.svg" },
  heroTitle: "From manual review to intelligent automation — in minutes.",
  impact: {
    title: "Eliminate manual processes and unlock 80% more time for higher order tasks.",
    image: "5a919f528b849e3f63f024fc724ec7db2d796b40-1616x1588.png",
  },
  challenge: {
    title: "Your operations team is drowning in unstructured documents",
    bullets: [
      "Time-intensive invoice matching and routing",
      "Human error in repetitive form data entry",
      "Missed deadlines due to slow approvals",
      "Friction between tools and document sources",
    ],
  },
  solution: {
    title: "Intelligent automation for every document-based task",
    bullets: [
      "Parse invoices and match to vendors",
      "Route HR onboarding forms to the right approvers",
      "Extract dates and obligations from contracts",
      "Monitor policy updates and regulatory documents",
      "Flag incomplete or inconsistent form submissions",
    ],
  },
  useCases: {
    title: "Agents tailored to your admin workflows",
    background: "55d84eebfe80c115d6c55b4e894e75105ef2ac8b-964x964.png",
    items: [
      { title: "Invoice evaluator", text: "Extracts amount, due date, vendor ID; routes for approval", illustration: { file: "bcf63d2371003a9336753b04d776e6bd1e18a82e-186x210.svg", w: 186, h: 210 } },
      { title: "Contract data agent", text: "Flags renewal dates, payment terms, and redlines", illustration: { file: "b5c7986dda182bae7ac93151ab011e64f9446659-186x210.svg", w: 186, h: 210 } },
      { title: "Form processor", text: "Extracts fields from scanned PDFs and verifies completeness", illustration: { file: "b8b73d5dff62ff54bd3abf357004eac58aff2028-185x210.svg", w: 185, h: 210 } },
      { title: "Policy document agent", text: "Compare updates and highlights deltas", illustration: { file: "3f2da6862c39cfda5bfa7a31b25b1239d2c8efc5-186x210.svg", w: 186, h: 210 } },
      { title: "Employee onboarding assistant", text: "Tracks doc submission and sends reminders", illustration: { file: "97dc985f16b7952cda7a6fbd70663781bd1b9063-186x210.svg", w: 186, h: 210 } },
      { title: "Compliance Reporter", text: "Streamline report generation to enhance adherence to compliance standards", illustration: { file: "07d2b526cc2790acbb7c4b73a3dc33e2f05a887d-185x210.svg", w: 185, h: 210 } },
    ],
  },
  featuresTitle: "Built for teams who need accuracy, visibility, and speed",
  gradientCta: {
    title: "Trusted by high-performing operations teams",
    text: "Join thousands of developers using the platform to unlock operational efficiencies across teams.",
    textSize: "blog",
  },
  preFooter: {
    title: "Let agents handle the admin — so your team can focus on what matters.",
    text: "Start automating today with the platform’s agentic infrastructure for operations.",
  },
};

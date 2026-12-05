import type { SolutionsPageData } from "../types";

export const engineering: SolutionsPageData = {
  slug: "engineering",
  title: "Engineering & R&D Document Agents | Harsha",
  description:
    "Build Engineering & R&D AI agents to parse complex technical docs and diagrams. Accelerate product timelines by 80% with the platform. Discover how.",
  accent: { color: "#3e18f9", text: "#FFFFFF" },
  tag: { label: "[ Engineering & R&D ]", icon: "8f561c1a1fe34d8be09f1855ea260940c4b9a639-24x24.svg" },
  heroTitle: "Build internal agents that understand your docs — and your engineering logic.",
  impact: {
    title: "Accelerate product timelines by 80% with faster R&D and technical understanding",
    image: "1d96104542982ea23b6dd9863c7feaeb3d913f09-1616x1588.png",
  },
  challenge: {
    title: "Your technical docs are the key to your competitive edge. And they’re underused.",
    bullets: [
      "Difficult to understand complex multi-modal text and diagrams",
      "Difficulty onboarding new engineers quickly",
      "Long lead times to find past designs, diagrams, research",
    ],
  },
  solution: {
    title: "Find, understand, and reason over your internal technical content",
    bullets: [
      "Create search agents over internal tech specs, SOPs, PRDs",
      "Build agents that summarize or compare architecture docs",
      "Summarize earnings call transcripts",
      "Answer engineering questions from internal knowledge",
      "Extract components, formulas, metadata from unstructured files",
    ],
  },
  useCases: {
    title: "Agents for every technical use case",
    background: "58a9e322c1785c064d15ef5d7c021cd5176add53-964x964.png",
    items: [
      { title: "R&D assistant", text: "Summarizes prior research and experimental results", illustration: { file: "a4dd1d39e28be90fc1bc1009079a46b77e6b2108-186x210.svg", w: 186, h: 210 } },
      { title: "System design navigator", text: "Answers architecture questions across teams", illustration: { file: "12bf428c6156236c00562361c1293b4c85533837-186x210.svg", w: 186, h: 210 } },
      { title: "Technical spec comparator", text: "Diffs spec versions with clear changes", illustration: { file: "6709266574415cc7b2d3f82178eef7dc61555df0-185x210.svg", w: 185, h: 210 } },
      { title: "Engineering knowledge base searcher", text: "Searches internal Confluence/Notion docs with precision", illustration: { file: "77168cb0b6bc999afb934a4f0cf698a6ec45a52b-185x211.svg", w: 185, h: 211 } },
      { title: "QA doc reader", text: "protocols, regulatory specs, and lab notes", illustration: { file: "38fa3477df6ed99a6946e1277c7f999ff42b1f5d-185x211.svg", w: 185, h: 211 } },
      { title: "Patent mining assistant", text: "Extracts claims and summaries from technical patents", illustration: { file: "d4106dededcca481d39a8747c0d8c370a5a49195-184x211.svg", w: 184, h: 211 } },
    ],
  },
  featuresTitle: "Built for engineers. Trusted by enterprises.",
  gradientCta: {
    title: "Trusted by high-performing R&D teams",
    text: "Join thousands of engineers using the platform to accelerate research and development cycles.",
    textSize: 2,
  },
  preFooter: {
    title: "Your internal knowledge is valuable. Make it usable.",
    text: "Start building document agents over your R&D and engineering content — and unlock insight across teams.",
  },
};

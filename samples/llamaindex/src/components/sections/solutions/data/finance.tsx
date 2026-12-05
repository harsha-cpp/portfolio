import type { SolutionsPageData } from "../types";

export const finance: SolutionsPageData = {
  slug: "finance",
  title: "Financial Analyst Research Document Agents | Harsha",
  description:
    "Meet your first AI financial analyst. Automate KPI extraction from earnings reports in 80% less research time to stay ahead of the market. Discover how.",
  accent: { color: "#37d7fa", text: "#000000" },
  tag: { label: "[ Financial Analyst ]", icon: "c6edda70a7fa9df44f46c83b0c8d9eaa13c00e39-24x24.svg" },
  heroTitle: "From earnings calls to annual reports — meet your first financial research agent.",
  impact: {
    title: "Stay ahead of the market—make faster strategic decisions with 80% less research time.",
    image: "c5d9aa4133ec99bd35ccb0da1bb177627c24f7e4-1616x1588.png",
  },
  challenge: {
    title: "Analysts face more data than ever — and less time to act on it.",
    bullets: [
      "Analyzing individual earnings reports and investor decks",
      "Slow comparisons across companies and timeframes",
      "Risk of missing signals in dense financial documents",
      "Inconsistent extraction of KPIs, targets, and trends",
    ],
  },
  solution: {
    title: "Extract insights. Answer questions. Act faster.",
    bullets: [
      "Parse financial PDFs with high accuracy",
      "Extract structured metrics and KPIs (e.g. revenue, FCF, guidance)",
      "Summarize earnings call transcripts",
      "Compare historical performance",
      "Build custom agents for coverage, reporting, and anomaly detection",
    ],
  },
  useCases: {
    title: "Agents built for analyst workflows",
    background: "8e45d89db0630e6765fb9328d0d4a5a404ade7bc-964x964.png",
    items: [
      { title: "Due diligence research", text: "Review public filings and information at scale to identify potential risk factors", illustration: { file: "d08afe8efef3ac3638d9e515e69465b1fca1a9a1-186x210.svg", w: 186, h: 210 } },
      { title: "Investor deck analysis", text: "Pulls valuation multiples, metrics, and strategy points", illustration: { file: "4fcb0b8105878deb42b0f164b5468537b6346e2e-186x210.svg", w: 186, h: 210 } },
      { title: "10-K/10-Q summarizer", text: "Effortlessly analyze complex reports at record speeds", illustration: { file: "7a5c02928bdc2fde9297e0b13e47cdaa1a15d8c1-185x210.svg", w: 185, h: 210 } },
      { title: "Extract key metrics", text: "Automatically pull key metrics like revenue, margins, and growth rates from complex reports", illustration: { file: "8c0c5070a1a4eb660ef27c82c276561b19a8d5a0-186x210.svg", w: 186, h: 210 } },
      { title: "SEC filing digester", text: "Flags risk factors, legal language, and revisions", illustration: { file: "cfd910e20719c558c9cfe89fdf63fb0b764b41eb-186x210.svg", w: 186, h: 210 } },
      { title: "Trend analysis", text: "Extract financial data to model trends, perform peer comparisons, and create forecasts", illustration: { file: "7eaf065097d98d83b670ac6fc2fbc3bb12a44e1d-185x210.svg", w: 185, h: 210 } },
    ],
  },
  featuresTitle: "Trusted automation for high-stakes financial data",
  gradientCta: {
    title: "Trusted by finance teams",
    // The source markup opens the paragraph with a <br>, which adds an empty first line.
    text: (
      <>
        <br />
        Join thousands who automate financial analysis with AI agents.
      </>
    ),
    textSize: "blog",
  },
  preFooter: {
    title: "Your data. Your tools. Your agent.",
    text: "Whether you’re automating invoices or building an enterprise assistant, the platform lets you move from prototype to production with full control.",
  },
};

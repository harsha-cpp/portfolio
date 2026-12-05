export interface FeaturedCaseStudy {
  href: string;
  label: string;
  quote: string;
  logo: { file: string; w: number; h: number };
}

export const FEATURED: FeaturedCaseStudy[] = [
  {
    href: "/customers/jeppesen-a-boeing-company-saves-2-000-engineering-hours-with-unified-chat-framework",
    label: "Read Jeppessen (a Boeing company) case study",
    quote:
      "“We explored more rigid graph-based frameworks. But it was the platform’s event-driven workflows and full control over state transitions that won us over.”",
    logo: { file: "015af66149d1d03ec953cf2e6757a8a273bcb121-343x68.svg", w: 343, h: 68 },
  },
  {
    href: "/customers/clean-inputs-smarter-minds-how-delphi-uses-platform-to-power-better-data-ingestion-pipelines",
    label: "Read Delphi case study",
    quote:
      "“We rebuilt our entire architecture to move beyond simple RAG. Parse gives us confidence that every file a creator uploads becomes usable, trusted training data.”",
    logo: { file: "aed4a7d399eff732c9b6ce86813e702d6703cae9-480x137.svg", w: 480, h: 137 },
  },
  {
    href: "/customers/stackai-uses-platform-to-power-high-accuracy-retrieval-for-its-enterprise-document-agents",
    label: "Read Stack AI case study",
    quote: "“Customers tell us our document parsing is ‘really, really good’—and that’s in large part thanks to Parse.”",
    logo: { file: "60191e0ac9edb08091b4a4bc395c2ca4c64ef08b-215x50.svg", w: 215, h: 50 },
  },
];

export type CaseStudyType = "text" | "video";

export interface CaseStudy {
  type: CaseStudyType;
  href: string;
  title: string;
  text: string;
  image: { file: string; w: number; h: number };
  vertical?: boolean;
}

const cs = (type: CaseStudyType, slug: string, title: string, text: string, file: string, w: number, h: number, vertical = false): CaseStudy => ({
  type,
  href: `/customers/${slug}`,
  title,
  text,
  image: { file, w, h },
  vertical,
});

export const CASE_STUDIES: CaseStudy[] = [
  cs(
    "text",
    "pathwork-automates-information-extraction-from-medical-records-and-underwriting-guidelines-with",
    "Pathwork Automates Information Extraction from Medical Records and Underwriting Guidelines",
    "Pathwork is transforming life insurance with AI automation that streamlines underwriting, documentation, and carrier operations. By integrating the platform, it scaled document processing 8×—boosting accuracy, reliability, and speed across 40,000 pages weekly.",
    "e211f5fde6a1a89d6698666eab20b1e3c4e6c535-1200x676.png",
    1200,
    676,
  ),
  cs(
    "video",
    "how-ntt-data-transforms-enterprise-document-parsing-with-platform",
    "How NTT DATA Transforms Enterprise Document Parsing",
    "NTT DATA uses the platform to power enterprise document parsing and Retrieval-Augmented Generation (RAG) applications, improving accuracy and accelerating AI development.In this testimonial, Manuel, Director of NTT DATA’s Global AI Office shares how the platform simplifies document indexing, enhances retrieval, and helps teams deploy production AI faster.",
    "bb64a436c2b34014adacee7a05dfe7196c358889-3456x1942.png",
    3456,
    1942,
  ),
  cs(
    "video",
    "how-experian-built-ai-customer-support-agents-that-boosted-nps",
    "How Experian Built AI Customer Support Agents that Boosted NPS",
    "James Lin, Head of AI/ML Innovation at Experian shares how his team builds customer service agents with the platform. Choosing the platform enabled the team to accelerate time to production, improve retrieval accuracy, and reduce the time to-first-token from 8 to 1 seconds.",
    "0c4a59de1c5160be9d26652097bded08a9df7820-3456x1871.png",
    3456,
    1871,
  ),
  cs(
    "text",
    "how-the-general-intelligence-company-turns-business-documents-into-agent-ready-context-with",
    "How the General Intelligence Company Turns Business Documents into Agent-Ready Context",
    "Cofounder is an AI chief of staff designed to help founders run a business through autonomous agents. Reliable memory is critical, requiring continuous ingestion and parsing across emails, documents, tickets, and attachments. Parse enables Cofounder to turn messy, real-world files into structured context agents can reason over.",
    "bf666bee2875e02678bbfa438a690e7698cabe37-1200x676.png",
    1200,
    676,
  ),
  cs(
    "text",
    "maven-bio-turns-the-unstructured-world-of-complex-scientific-visuals-into-intelligence-with",
    "MavenBio Turns the Unstructured World of Complex Scientific Visuals into Intelligence",
    "MavenBio uses AI to turn complex scientific and regulatory data into fast, actionable biopharma intelligence. By adding Parse, they now extract critical insights from visual-heavy scientific PDFs that python-based PDF parsers could not process. The result is faster, more accurate insights for their users and more time to innovate or engineering teams.",
    "a5977e1df0c98c491f4927fc3def7e238bb18ae7-1200x676.png",
    1200,
    676,
  ),
  cs(
    "video",
    "how-carlyle-builds-and-ships-ai-products-for-investment-research-teams",
    "How Carlyle builds and ships AI products for investment research teams",
    "Carlyle explores the future of AI agents in finance and how intelligent systems are reshaping investment analysis. As part of its commitment to innovation, Carlyle is developing AI-powered tools designed to support financial professionals with scalable, transparent, and trustworthy insights.",
    "10cbe3ca039231c772f4f9cf9b7cb65d242e1299-1048x1860.png",
    1048,
    1860,
    true,
  ),
  cs(
    "video",
    "how-cemex-builds-with-platform-to-transform-operations-supply-chain-and-customer-experience",
    "How Cemex Builds AI to Transform Operations, Supply Chain, and Customer Experience",
    "Cemex is revolutionizing its operations and supply chain management by leveraging the platform, which enhances data accessibility and decision-making. This innovative approach not only streamlines processes but also significantly improves customer experience.",
    "0178e9be69191e129bc3cb263409fbb4b3bb2459-1560x876.png",
    1560,
    876,
  ),
  cs(
    "video",
    "how-kpmg-uses-platform-to-power-ai-with-the-right-context",
    "How KPMG Powers AI with the Right Context",
    "KPMG leverages the platform to enhance its AI capabilities by providing vital context for data processing and analysis. This innovative approach enables the firm to deliver more accurate insights and streamline decision-making for its clients.",
    "78ccf35438c862b37e2c194ebf5d94f3e8e05698-1560x876.png",
    1560,
    876,
  ),
  cs(
    "text",
    "jeppesen-a-boeing-company-saves-2-000-engineering-hours-with-unified-chat-framework",
    "Jeppesen (a Boeing Company) Saves ~2,000 Engineering Hours with Unified Chat Framework",
    "Jeppesen has significantly streamlined its operations by implementing a unified chat framework, resulting in the savings of approximately 2,000 engineering hours. This innovative approach enhances collaboration and efficiency within the team, showcasing the benefits of modern communication tools in engineering environments.",
    "f85b7ae99d433a0ea8cca7c387b35d578adc372a-1078x560.png",
    1078,
    560,
  ),
  cs(
    "text",
    "stackai-uses-platform-to-power-high-accuracy-retrieval-for-its-enterprise-document-agents",
    "StackAI Uses Parse to Power High-Accuracy Retrieval for its Enterprise Document Agents",
    "StackAI leverages Parse to enhance the accuracy of its enterprise document agents, ensuring efficient and reliable information retrieval. This innovative partnership is set to transform how businesses manage and access their critical documents.",
    "285c592af970bdf5121f3575f33d2d286ef262a7-1078x560.png",
    1078,
    560,
  ),
  cs(
    "text",
    "how-skysql-enables-smarter-text-to-sql-agents-with-platform",
    "How SkySQL Enables Smarter Text-to-SQL Agents",
    "SkySQL enhances the capabilities of text-to-SQL agents by integrating with the platform, allowing for more efficient data retrieval and processing. This collaboration empowers developers to create smarter applications that can seamlessly convert natural language queries into SQL commands.",
    "e9ea179c53d32fbc7674ca9f7b3dd03318b32993-1078x560.jpg",
    1078,
    560,
  ),
  cs(
    "text",
    "clean-inputs-smarter-minds-how-delphi-uses-platform-to-power-better-data-ingestion-pipelines",
    "Clean Inputs, Smarter Minds: How Delphi Uses Parse to Power Better Data Ingestion Pipelines",
    "Delphi leverages Parse to enhance its data ingestion pipelines, ensuring cleaner inputs that lead to smarter decision-making. This innovative approach not only streamlines data processing but also improves overall efficiency and accuracy in data-driven insights.",
    "83207b89dc7d59da40201ca679da5072dd818ac5-1078x560.png",
    1078,
    560,
  ),
  cs(
    "text",
    "building-smarter-ai-sdrs-with-platform-how-11x-ai-shrinks-ramp-time-to-days",
    "Building Smarter AI SDRs with Parse: How 11x.ai Shrinks Ramp Time to Days",
    "Building smarter AI Sales Development Representatives (SDRs) with Parse has revolutionized the ramp-up process for sales teams, reducing the time it takes to get new SDRs fully operational from weeks to just days. This innovative approach not only enhances productivity but also empowers teams to focus on closing deals faster.",
    "4a409674a61d9a68e30ac3807af430d1a5448ead-1078x560.jpg",
    1078,
    560,
  ),
  cs(
    "text",
    "how-condoscan-is-simplifying-condo-purchases-with-platform-and-platform",
    "How CondoScan is simplifying Condo Purchases",
    "CondoScan is revolutionizing the way potential buyers navigate the condo market by integrating Parse. This innovative approach streamlines the purchasing process, making it easier than ever to find and evaluate condos that fit individual needs.",
    "ad7b4605146585340d50ef16905961ba9af0db74-1078x560.jpg",
    1078,
    560,
  ),
  cs(
    "text",
    "how-caidera-ai-accelerates-life-sciences-marketing-with-platform",
    "How Caidera.ai Accelerates Life Sciences Marketing",
    "Caidera.ai revolutionizes life sciences marketing by leveraging the platform to streamline data insights and enhance decision-making. This innovative approach enables companies to effectively engage their target audiences and drive impactful results.",
    "382f35e25b46aab84803ada17477f1931396cd1f-539x280.jpg",
    539,
    280,
  ),
  cs(
    "text",
    "tender-rfp-agent-for-construction-sector-with-softiq",
    "Tender RFP agent for Construction Sector with SoftIQ",
    "Discover how SoftIQ’s Tender RFP agent revolutionizes the construction sector by streamlining the bidding process and enhancing project management efficiency. This innovative tool empowers companies to secure contracts more effectively, ensuring they stay competitive in a dynamic industry.",
    "cb0b1da735fa8c4aa3a03003bf518a6415f2b6a3-1078x560.jpg",
    1078,
    560,
  ),
  cs(
    "text",
    "revolutionizing-medical-insurance-analysis-with-agentic-claim-estimation",
    "Revolutionizing Medical Insurance Analysis with Agentic claim estimation",
    "Agentic claim estimation is transforming the landscape of medical insurance analysis by providing more accurate and efficient assessments of claims. This innovative approach not only enhances decision-making for insurers but also improves the overall experience for policyholders.",
    "3bda6f2bddfca1e421cd7d173bf48431c39fc1d8-1078x560.jpg",
    1078,
    560,
  ),
  cs(
    "text",
    "streamlined-research-paper-analysis-with-platform-at-arcee-ai",
    "Streamlined Research Paper Analysis with Parse at Arcee AI",
    "Parse at Arcee AI revolutionizes the way researchers analyze papers by providing an intuitive platform that simplifies data extraction and synthesis. This innovative tool enhances efficiency, allowing users to focus on insights rather than getting lost in complex data.",
    "7582425d96adf2e0ef1a8451486aeaaaac14ee0e-539x280.svg",
    539,
    280,
  ),
  cs(
    "text",
    "pursuit-transforms-public-sector-insights-with-platform",
    "Pursuit Transforms Public Sector Insights",
    "Pursuit is revolutionizing the way public sector insights are accessed and utilized through its innovative tool, Parse. This powerful solution enhances data interpretation, enabling government agencies to make more informed decisions and drive effective outcomes.",
    "9e5bd2ce6f1bb100cdfe58792a1fc25d44f98d5c-539x280.svg",
    539,
    280,
  ),
  cs(
    "text",
    "developer-project-spotlight-building-an-ai-sales-assistant-with-platform-and-nvidia-nim",
    "Developer Project Spotlight: Building an AI Sales Assistant with NVIDIA NIM",
    "In this post, we explore the development of an innovative AI sales assistant using NVIDIA NIM. Discover how these powerful tools combine to enhance customer interactions and streamline sales processes.",
    "5422cc5f3630552ac94b130deeb1727a993a127c-539x280.svg",
    539,
    280,
  ),
  cs(
    "text",
    "netchex-more-efficient-hr-operations-with-platform-powered-askhr-netchex-ai",
    "Netchex: More Efficient HR Operations with AI-Powered AskHR + Netchex AI",
    "Netchex enhances HR operations by integrating AI-powered AskHR, offering businesses an efficient way to manage employee inquiries and streamline processes. This innovative solution empowers HR teams to respond quickly and effectively, ultimately improving the overall employee experience.",
    "667d978b10997f2b2a6a6dfb373630f1466deb61-539x280.svg",
    539,
    280,
  ),
  cs(
    "text",
    "gymnation-revolutionizes-fitness-with-ai-agents-powering-member-experiences",
    "GymNation Revolutionizes Fitness with AI Agents Powering Member Experiences",
    "GymNation is transforming the fitness landscape by integrating AI agents to enhance member experiences. This innovative approach personalizes workouts and offers tailored support, making fitness more accessible and engaging for everyone.",
    "f1af8be5d9c9107478e81ef753505cb9a1134cfa-539x280.svg",
    539,
    280,
  ),
  cs(
    "text",
    "how-scaleport-ai-accelerated-development-and-improved-sales-with-platform",
    "How Scaleport.ai Accelerated Development and Improved Sales",
    "Scaleport.ai leveraged Parse to streamline its development processes and enhance sales performance. This innovative partnership not only boosted efficiency but also drove significant growth in their market reach.",
    "6f89761661ac42f1b2ca249a37b90a580fa80019-1078x560.png",
    1078,
    560,
  ),
  cs(
    "text",
    "lyzr-taking-autonomous-ai-agents-to-usd1m-arr-with-platform",
    "Lyzr: Taking autonomous AI agents to $1M+ ARR",
    "Lyzr is revolutionizing the landscape of autonomous AI agents by leveraging the platform, propelling its annual recurring revenue to over $1 million. This innovative approach not only enhances efficiency but also demonstrates the potential for significant growth in the AI sector.",
    "3c497674b2ef6a67669fd2d43a61129d1c8702cd-539x280.svg",
    539,
    280,
  ),
];

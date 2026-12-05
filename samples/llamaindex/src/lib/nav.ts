import type { ComponentType, SVGProps } from "react";
import {
  IconAbout,
  IconAdminOps,
  IconBrand,
  IconCareers,
  IconCustomerStories,
  IconCustomerSupport,
  IconDueDiligence,
  IconEngineering,
  IconFinance,
  IconFinancialAnalysts,
  IconHealthcare,
  IconInsurance,
  IconInvoice,
  IconManufacturing,
  IconTechDocSearch,
  ProductIconLlamaParse,
  ProductIconOpenSource,
} from "@/components/svg";

export type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavLink {
  title: string;
  description: string;
  href: string;
  icon: Icon;
}

export interface ProductPanel {
  title: string;
  description: string;
  href: string;
  icon: Icon;
  links: { label: string; href: string }[];
}

export const productPanels: ProductPanel[] = [
  {
    title: "Platform",
    description: "Industry-leading document processing",
    href: "/parse",
    icon: ProductIconLlamaParse,
    links: [
      { label: "Parse", href: "/parse" },
      { label: "Extract", href: "/extract" },
      { label: "Index", href: "/cloud-index" },
    ],
  },
  {
    title: "Open Source",
    description: "OSS repos trusted by millions of developers",
    href: "/parse",
    icon: ProductIconOpenSource,
    links: [
      { label: "LiteParse", href: "/liteparse" },
      { label: "Workflows", href: "/workflows" },
      { label: "Framework", href: "/" },
    ],
  },
];

export const solutionsPanels: { label: string; links: NavLink[] }[] = [
  {
    label: "Persona",
    links: [
      { title: "Engineering & R&D", description: "Accelerate product development", href: "/solutions/engineering", icon: IconEngineering },
      { title: "Administrative Operations", description: "Streamline business processes", href: "/solutions/administrative-operations", icon: IconAdminOps },
      { title: "Financial Analysts", description: "Build AI-powered financial models", href: "/solutions/finance", icon: IconFinancialAnalysts },
    ],
  },
  {
    label: "Industry",
    links: [
      { title: "Insurance", description: "Automate claims and underwriting", href: "/industry/insurance", icon: IconInsurance },
      { title: "Finance", description: "Power financial research", href: "/industry/finance", icon: IconFinance },
      { title: "Manufacturing", description: "Optimize system uptime", href: "/industry/manufacturing", icon: IconManufacturing },
      { title: "Healthcare & Pharma", description: "Accelerate clinical research", href: "/industry/healthcare-pharma", icon: IconHealthcare },
    ],
  },
  {
    label: "Use cases",
    links: [
      { title: "Financial Due Diligence", description: "Speed up compliance reviews", href: "/use-cases/financial-due-diligence", icon: IconDueDiligence },
      { title: "Invoice Processing", description: "Automate manual review", href: "/use-cases/invoice-processing", icon: IconInvoice },
      { title: "Technical Document Search", description: "Find answers in complex docs", href: "/use-cases/technical-document-search", icon: IconTechDocSearch },
      { title: "Customer Support", description: "Instant, accurate responses", href: "/use-cases/customer-support", icon: IconCustomerSupport },
    ],
  },
];

export const resourcesLinks: NavLink[] = [
  { title: "Customer stories", description: "See real-world success stories", href: "/customers", icon: IconCustomerStories },
];

export const resourcesAd = {
  href: "/customers/jeppesen-a-boeing-company-saves-2-000-engineering-hours-with-unified-chat-framework",
  title: "Jeppesen (a Boeing Company) Saves ~2,000 Engineering Hours with Unified Chat Framework",
};

export const companyLinks: NavLink[] = [
  { title: "About us", description: "Our mission and story", href: "/about", icon: IconAbout },
  { title: "Careers", description: "Join our growing team", href: "/careers", icon: IconCareers },
  { title: "Brand", description: "Logos and brand guidelines", href: "/brand", icon: IconBrand },
];

export const companyAd = { href: "/careers", title: "View open roles" };

export const footerColumns = {
  solutions: [
    { label: "Engineering & R&D", href: "/solutions/engineering" },
    { label: "Administrative Operations", href: "/solutions/administrative-operations" },
    { label: "Financial Analysts", href: "/solutions/finance" },
    { label: "Developers", href: "/" },
    { label: "Insurance", href: "/industry/insurance" },
    { label: "Finance", href: "/industry/finance" },
    { label: "Manufacturing", href: "/industry/manufacturing" },
    { label: "Healthcare & Pharma", href: "/industry/healthcare-pharma" },
    { label: "Finance Due Diligence", href: "/use-cases/financial-due-diligence" },
    { label: "Invoice Processing", href: "/use-cases/invoice-processing" },
    { label: "Technical Document Search", href: "/use-cases/technical-document-search" },
    { label: "Customer Support", href: "/use-cases/customer-support" },
  ],
  resources: [
    { label: "Customer Stories", href: "/customers" },
    { label: "Glossary", href: "/glossary" },
    { label: "Applications", href: "/services" },
    { label: "Insights", href: "/insights" },
  ],
  company: [
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "About us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Brand", href: "/brand" },
    { label: "Trust center", href: "https://harsha16x.dev/#interfaces" },
  ],
};

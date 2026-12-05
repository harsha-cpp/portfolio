import type { CaseStudyPost } from "./home";

/** Listing-row logo box (px) — mirrors the intrinsic sizes the site renders each mark at. */
export const LIST_LOGO_SIZE: Record<string, { width: number; height: number }> = {
  propertyguru: { width: 124, height: 29 },
  lucid: { width: 121, height: 30 },
  "note-com": { width: 108, height: 24 },
  layerx: { width: 123, height: 29 },
  payermax: { width: 123, height: 29 },
  cvte: { width: 96, height: 27 },
  salla: { width: 94, height: 38 },
  longbridge: { width: 133, height: 28 },
};

export const CUSTOMERS: CaseStudyPost[] = [
  {
    title: "How PropertyGuru Runs Database Governance as Code",
    company: "PropertyGuru",
    logo: "/content/customers/propertyguru/propertyguru-logo.svg",
    industry: "Technology",
    description:
      "How PropertyGuru automates database changes and access by managing projects, permissions, and policies as code.",
    solutions: ["Database Change Management", "Database Access Control", "Database Compliance"],
    stat_label: "Developers self-serve access & changes",
    stat_value: "80+",
    theme: "grape",
    featured: true,
    slug: "propertyguru",
    logo_aspect: 4.28125,
  },
  {
    title: "How Lucid Gives Engineers Safe, Self-Service Access to Production Databases",
    company: "Lucid Software",
    logo: "/content/customers/lucid/lucid-logo.svg",
    industry: "Technology",
    description:
      "How Lucid Software replaced an ops-gated, manual query-request process with safe self-service production database access.",
    solutions: ["Database Access Control", "Database Compliance"],
    stat_label: "Query turnaround, down from 5–20 minutes",
    stat_value: "<1 min",
    theme: "slate-40",
    featured: true,
    slug: "lucid",
    logo_aspect: 4.0344827586206895,
  },
  {
    title: "How note.com Implements Just-in-Time (JIT) Database Access Control",
    company: "note",
    logo: "/content/customers/note-com/note-com-logo.svg",
    logo_scale: 0.85,
    industry: "Technology",
    description:
      "How note.com implemented JIT database access control, reviewing thousands of changes while maintaining compliance.",
    solutions: ["Database Access Control", "Database Compliance"],
    stat_label: "User data protected",
    stat_value: "10M+",
    theme: "night",
    featured: true,
    slug: "note-com",
    logo_aspect: 4.5,
  },
  {
    title: 'How LayerX Achieves "Painless" Governance and Security in the Cloud',
    company: "LayerX",
    logo: "/content/customers/layerx/layerx-logo.svg",
    logo_symbol: "/content/customers/layerx/layerx-logo-symbol.svg",
    industry: "Technology",
    description:
      "How LayerX gives engineers governed, bastion-free access to cloud databases without slowing delivery.",
    solutions: ["Database Change Management", "Database Compliance"],
    stat_label: "Bastion-free DB access",
    stat_value: "100%",
    theme: "cobalt",
    featured: true,
    slug: "layerx",
    logo_aspect: 4.25,
  },
  {
    title: "How PayerMax Integrates Security and Compliance into its Database Development Workflow",
    company: "PayerMax",
    logo: "/content/customers/payermax/payermax-logo.svg",
    logo_symbol: "/content/customers/payermax/payermax-logo-symbol.svg",
    industry: "Financial Services",
    description:
      "How PayerMax brought security and compliance controls into everyday database development.",
    solutions: ["Database Change Management", "Database Access Control", "Database Compliance"],
    stat_label: "Databases under governance",
    stat_value: "240+",
    theme: "cobalt",
    slug: "payermax",
    logo_aspect: 4.230769230769231,
  },
  {
    title: "How CVTE Manages Factory Databases at Scale",
    company: "CVTE",
    logo: "/content/customers/cvte/cvte-logo.svg",
    logo_scale: 0.85,
    industry: "Manufacturing",
    description: "How CVTE standardized releases across factory databases.",
    solutions: ["Database Change Management", "Database Access Control"],
    stat_label: "Factory DB release",
    stat_value: "1-click",
    theme: "apple",
    featured: true,
    slug: "cvte",
    logo_aspect: 3.5555555555555554,
  },
  {
    title: "How Salla Builds the Shopify for the Arab World",
    company: "Salla",
    logo: "/content/customers/salla/salla-logo.svg",
    industry: "Technology",
    description: "How Salla runs database access control, SQL review, and collaboration in a single workflow.",
    solutions: ["Database Change Management", "Database Access Control", "Database Compliance"],
    theme: "apple",
    slug: "salla",
    logo_aspect: 2.46875,
  },
  {
    title: "How Longbridge Whale Manages a Database per Tenant Architecture",
    company: "Longbridge",
    logo: "/content/customers/longbridge/longbridge-logo.svg",
    logo_symbol: "/content/customers/longbridge/longbridge-logo-symbol.svg",
    industry: "Financial Services",
    description: "How financial service SaaS provider Longbridge Whale solved schema changes in tenant mode.",
    solutions: ["Database Change Management"],
    stat_label: "Tenant databases unified",
    stat_value: "100+",
    theme: "grape",
    featured: true,
    slug: "longbridge",
    logo_aspect: 4.733333333333333,
  },
];

export const CUSTOMERS_COPY = {
  label: "Case studies",
  heading: "Real-world database governance in action",
  listingHeading: "Real-world database governance in action",
  all: "All",
  noResults: "No customer stories found for this industry.",
  readMore: "Read more",
};

export const INDUSTRIES = ["Financial Services", "Technology", "Manufacturing"] as const;

/** Posts surfaced in the product pages' case-study carousel. */
export const PRODUCT_CASE_STUDIES: CaseStudyPost[] = [CUSTOMERS[0], CUSTOMERS[1], CUSTOMERS[2]];

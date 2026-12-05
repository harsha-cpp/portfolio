import { EXTERNAL, ROUTES } from "@/lib/routes";

export type PlanId = "community" | "pro" | "enterprise";

export interface Plan {
  id: PlanId;
  title: string;
  description: string;
  icon: string;
  price?: { amount: string; period: string };
  cta: { label: string; href: string; color: "night" | "slate-80-outline" };
  features: string[];
}

export const PRICING_COPY = {
  heading: "Database governance that scales — for every team and agent",
  content:
    "Whether you're getting started or operating at scale, the platform gives teams and AI agents a consistent way to govern database change and access.",
  featuresLabel: "Features",
  faqHeading: "Frequently asked questions",
};

export const PLANS: Plan[] = [
  {
    id: "community",
    title: "Community",
    description: "Get started with governed database workflows for individuals and small teams.",
    icon: "/media/icon-community.svg",
    price: { amount: "Free", period: "/ forever" },
    cta: { label: "Get Started Free", href: EXTERNAL.DOCS_GET_STARTED, color: "slate-80-outline" },
    features: ["Community support", "Up to 20 users", "10 database instances", "Database change management"],
  },
  {
    id: "pro",
    title: "Pro",
    description: "Standardize workflows as your team grows with shared policies, approvals, and integrations.",
    icon: "/media/icon-pro.svg",
    price: { amount: "$20", period: "/ user per month" },
    cta: { label: "Start on Cloud", href: EXTERNAL.CLOUD, color: "slate-80-outline" },
    features: ["Email support", "Custom users", "10 database instances", "Google, GitHub SSO", "Groups"],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description: "Operate databases with advanced controls, auditability, and dedicated support.",
    icon: "/media/icon-enterprise.svg",
    cta: { label: "Contact Us", href: ROUTES.CONTACTS, color: "night" },
    features: [
      "SLA support",
      "Custom users",
      "Custom database instances",
      "Custom approval, dynamic data masking",
      "OIDC, LDAP SSO, SCIM, 2FA, audit log",
    ],
  },
];

export type PlanValue = boolean | string;

export interface FeatureRow {
  id: string;
  name: string;
  plans: Record<PlanId, PlanValue>;
}
export interface FeatureSection {
  id: string;
  name: string;
  features: FeatureRow[];
}

const all = { community: true, pro: true, enterprise: true } as const;
const proUp = { community: false, pro: true, enterprise: true } as const;
const entOnly = { community: false, pro: false, enterprise: true } as const;
const addOn = { community: false, pro: false, enterprise: "Add-on" } as const;

export const FEATURE_TABLE: FeatureSection[] = [
  {
    id: "database-change-management",
    name: "Database Change Management",
    features: [
      { id: "dcm-1", name: "Git-based Schema Version Control", plans: all },
      { id: "dcm-2", name: "Declarative Schema Migration", plans: all },
      { id: "dcm-3", name: "Compare and Sync Schema", plans: all },
      { id: "dcm-4", name: "Online Schema Migration", plans: all },
      { id: "dcm-5", name: "Pre-deployment SQL Review (200+ Rules)", plans: all },
      { id: "dcm-6", name: "Automatic Backup & One-click Rollback", plans: all },
      { id: "dcm-7", name: "Multi-database Batch Changes", plans: all },
      { id: "dcm-8", name: "Rollout Policy (progressive, scheduled)", plans: all },
      { id: "dcm-9", name: "Database Changelog", plans: all },
    ],
  },
  {
    id: "database-access-control",
    name: "Database Access Control",
    features: [
      { id: "sql-1", name: "Web-based SQL Editor", plans: all },
      { id: "sql-2", name: "SQL Editor Admin Mode", plans: all },
      { id: "sql-3", name: "AI Assistance", plans: all },
      { id: "sql-4", name: "Data Export", plans: all },
      { id: "sql-5", name: "Query History & Saved Scripts", plans: all },
      { id: "sql-6", name: "Batch Query", plans: proUp },
      { id: "sql-7", name: "Auto-route Read-only Queries", plans: proUp },
      { id: "sql-8", name: "Restrict Data Copying", plans: entOnly },
      { id: "sec-8", name: "Just-in-Time Access", plans: entOnly },
      { id: "sec-9", name: "Dynamic Data Masking", plans: entOnly },
    ],
  },
  {
    id: "database-compliance",
    name: "Database Compliance",
    features: [
      { id: "sec-1", name: "IAM (built-in users, roles, permissions)", plans: all },
      { id: "admin-4", name: "Terraform Provider (Policy as Code)", plans: all },
      { id: "sec-4", name: "SSO", plans: { community: false, pro: "Google, GitHub", enterprise: "OAuth2, OIDC, LDAP" } },
      { id: "sec-5", name: "Audit Log", plans: { community: false, pro: "7-day retention", enterprise: "Unlimited retention" } },
      { id: "sec-10", name: "Auth Policies (2FA, password, sign-in)", plans: entOnly },
      { id: "sec-11", name: "User Provisioning (SCIM, Entra/AD/Okta sync)", plans: entOnly },
      { id: "sec-12", name: "Custom Roles", plans: entOnly },
      { id: "sec-13", name: "External Secret Manager", plans: entOnly },
      { id: "sec-7", name: "Approval Workflow", plans: entOnly },
      { id: "sec-6", name: "Risk Assessment", plans: entOnly },
      { id: "sec-14", name: "Data Classification", plans: entOnly },
    ],
  },
  {
    id: "administration-support",
    name: "Administration & Support",
    features: [
      { id: "admin-1", name: "Project Management", plans: all },
      { id: "admin-2", name: "Environment Management", plans: all },
      { id: "sec-2", name: "Secure Connection (SSL/TLS, SSH Tunnel, Cloud IAM Auth)", plans: all },
      { id: "admin-3", name: "IM Notifications", plans: all },
      { id: "admin-12", name: "MCP Server", plans: all },
      { id: "admin-5", name: "Database Groups", plans: proUp },
      { id: "sec-3", name: "User Groups", plans: proUp },
      { id: "admin-6", name: "Environment Tiers", plans: entOnly },
      { id: "admin-8", name: "Custom Branding", plans: entOnly },
      { id: "admin-7", name: "High Availability", plans: addOn },
      { id: "admin-9", name: "Enterprise Onboarding", plans: addOn },
      { id: "admin-10", name: "Custom MSA", plans: addOn },
      { id: "admin-13", name: "HIPAA BAA", plans: addOn },
      { id: "admin-11", name: "Support", plans: { community: "Community", pro: "Email", enterprise: "SLA" } },
    ],
  },
];

export const ADD_ONS = {
  heading: "À la carte",
  content: "Add-ons available with the Enterprise plan.",
  items: [
    {
      id: "ha",
      name: "High Availability",
      description:
        "Run multiple replicas behind the same endpoint, coordinating safely through the shared metadata database.",
    },
    {
      id: "onboarding",
      name: "Enterprise Onboarding",
      description: "A dedicated onboarding program with our team to plan, configure, and roll out your deployment.",
    },
    {
      id: "premium-sla",
      name: "Premium SLA",
      description: "Stricter response-time commitments than the %link%.",
      link: { label: "standard SLA", href: ROUTES.SLA },
    },
    { id: "msa", name: "Custom MSA", description: "A Master Service Agreement tailored to your procurement and legal requirements." },
    { id: "baa", name: "HIPAA BAA", description: "A Business Associate Agreement covering HIPAA-regulated workloads." },
  ],
};

export const FAQ = [
  {
    question: "Can self-host version operate in air-gapped environment?",
    answer: "Yes, you can deploy it in your own data center or private cloud without any external connectivity.",
  },
  { question: "Which certifications do you have?", answer: "We have complied with SOC 2 Type 2 and HIPAA." },
  { question: "Is there a free trial?", answer: "Yes, for the Enterprise plan, you can try it for free for 14 days." },
  {
    question: "Which payment methods do you accept?",
    answer:
      "For the Pro plan, we accept credit card. For the Enterprise plan, we accept credit card, wire transfers, AWS Marketplace, and GCP Marketplace.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "For the Pro plan, you can cancel your subscription at any time. For the Enterprise plan, it is yearly subscription. You can not cancel in the middle of the year.",
  },
];

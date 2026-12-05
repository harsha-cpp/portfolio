import { ROUTES } from "@/lib/routes";
import type { AssetSpec } from "@/components/ui/Asset";
import type { LabelTheme } from "@/components/ui/Label";

export type Stage = "blue" | "green" | "purple";

export const STAGE_THEME: Record<Stage, { label: LabelTheme; active: string; hover: string }> = {
  blue: { label: "cobalt", active: "bg-cobalt", hover: "group-hover:bg-cobalt" },
  green: { label: "apple", active: "bg-apple", hover: "group-hover:bg-apple" },
  purple: { label: "grape", active: "bg-grape", hover: "group-hover:bg-grape" },
};

export interface FeatureItem {
  id: string;
  label: string;
  icon: { src: string; alt: string };
  asset: AssetSpec;
}

export interface FeatureTab {
  id: string;
  label: string;
  menuIcon: { src: string; alt: string };
  content: {
    category: string;
    heading: string;
    content: string;
    link: { label: string; href: string };
    stage: Stage;
    backgroundAsset: AssetSpec;
    features: FeatureItem[];
  };
}

const rive = (src: string): AssetSpec => ({
  type: "rive",
  rive: { src, maxWidth: 684, aspectRatio: "684 / 596" },
});

export const HOME = {
  masthead: {
    heading: "One control plane |for every |database",
    content: "A single workspace for governing how teams and AI agents access, change, and audit any database.",
  },
  newsBanner: {
    badge: "Whitepaper",
    content: "The Field Guide to Just-in-Time Data Access",
    href: ROUTES.WHITEPAPER_JIT,
  },
  featureTabsHeading:
    "One safe path for teams and AI agents to change, access, and audit data — across every major engine and environment.",
  learnMore: "Learn more",
  beforeAfter: { before: "Before", after: "After" },
  integrations: {
    label: "Integrations",
    heading: "Works with every major database — and the tools around them",
    content: "From OLTP to OLAP, plus the IdP, GitOps, ITSM, chatops, and SIEM tools your team already runs.",
    cta: "See all integrations",
  },
  caseStudies: {
    label: "Case Studies",
    heading: "How teams run database change and access with production-grade controls",
    readCaseStudy: "Read case study",
  },
};

export const FEATURE_TABS: FeatureTab[] = [
  {
    id: "change-management",
    label: "Database Change Management",
    menuIcon: { src: "/media/tab-menu-change.svg", alt: "Change Management" },
    content: {
      category: "Database Change Management",
      heading: "One workflow. ||Every change.",
      content:
        "Plan, review, approve, and deploy database changes with built-in controls that replace ad-hoc scripts and manual handoffs.",
      link: { label: "Learn more", href: ROUTES.DATABASE_CHANGE_MANAGEMENT },
      stage: "blue",
      backgroundAsset: {
        type: "image",
        image: { src: "/media/blue-animated-684x596.svg", alt: "Database Change Management Background", width: 684, height: 596 },
        priority: true,
      },
      features: [
        { id: "change", label: "Change", icon: { src: "/media/database-change.svg", alt: "Change" }, asset: rive("/rives/homepage/dcm-change-684x596.riv") },
        { id: "review", label: "Review", icon: { src: "/media/database-review.svg", alt: "Review" }, asset: rive("/rives/homepage/dcm-review-684x596.riv") },
        { id: "merge", label: "Merge", icon: { src: "/media/database-merge.svg", alt: "Merge" }, asset: rive("/rives/homepage/dcm-deploy-684x596.riv") },
      ],
    },
  },
  {
    id: "access-control",
    label: "Database Access Control",
    menuIcon: { src: "/media/tab-menu-access.svg", alt: "Access Control" },
    content: {
      category: "Database Access Control",
      heading: "The same rules. Across every database.",
      content:
        "Define what people and AI agents can access, where, and when. Enforce those policies consistently across environments and teams.",
      link: { label: "Learn more", href: ROUTES.DATABASE_ACCESS_CONTROL },
      stage: "green",
      backgroundAsset: {
        type: "image",
        image: { src: "/media/green-animated-684x596.svg", alt: "Access Control Background", width: 684, height: 596 },
      },
      features: [
        { id: "approve", label: "Dynamic Data Masking", icon: { src: "/media/access-data-masking.svg", alt: "Dynamic Data Masking" }, asset: rive("/rives/homepage/data-masking-684x596.riv") },
        { id: "jit", label: "Just-in-Time Access", icon: { src: "/media/access-jit.svg", alt: "Just-in-Time Access" }, asset: rive("/rives/homepage/jit-exemption-684x596.riv") },
        { id: "request", label: "IAM", icon: { src: "/media/access-iam.svg", alt: "IAM" }, asset: rive("/rives/homepage/iam-684x596.riv") },
      ],
    },
  },
  {
    id: "database-compliance",
    label: "Database Compliance",
    menuIcon: { src: "/media/tab-menu-compliance.svg", alt: "Database Compliance" },
    content: {
      category: "Database Compliance",
      heading: "Complete visibility. Built in.",
      content:
        "Track every change and access event with immutable audit logs — so compliance, security, and engineering teams see the same source of truth.",
      link: { label: "Learn more", href: ROUTES.DATABASE_COMPLIANCE },
      stage: "purple",
      backgroundAsset: {
        type: "image",
        image: { src: "/media/purple-animated-684x596.svg", alt: "Database Compliance Background", width: 684, height: 596 },
      },
      features: [
        { id: "policies", label: "Policy Enforcement", icon: { src: "/media/security-policy.svg", alt: "Policy Enforcement" }, asset: rive("/rives/homepage/policy-enforcement-684x596.riv") },
        { id: "masking", label: "Approval Flow", icon: { src: "/media/security-approval.svg", alt: "Approval Flow" }, asset: rive("/rives/shared/approval-flow-684x596.riv") },
        { id: "logs", label: "Audit Log", icon: { src: "/media/security-audit.svg", alt: "Audit Log" }, asset: rive("/rives/homepage/audit-log-684x596.riv") },
      ],
    },
  },
];

export type CaseStudyTheme = "apple" | "cobalt" | "grape" | "night" | "slate-40";

export interface CaseStudyPost {
  title: string;
  company: string;
  logo: string;
  logo_symbol?: string;
  industry: string;
  description: string;
  solutions: string[];
  stat_label?: string;
  stat_value?: string;
  theme?: CaseStudyTheme;
  slug: string;
  logo_aspect: number;
  logo_scale?: number;
  featured?: boolean;
}

export const CASE_STUDY_POSTS: CaseStudyPost[] = [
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

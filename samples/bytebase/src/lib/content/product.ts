import { EXTERNAL, ROUTES } from "@/lib/routes";
import type { AssetSpec } from "@/components/ui/Asset";
import type { LabelTheme } from "@/components/ui/Label";

export type ProductStage = "blue" | "green";

/** Stage → colour classes for the workflow accordion rail and label carets. */
export const PRODUCT_STAGE: Record<
  ProductStage,
  { label: LabelTheme; railOpen: string; media: string; icon: "change" | "access" }
> = {
  blue: { label: "cobalt", railOpen: "text-sky bg-cobalt", media: "bg-cobalt", icon: "change" },
  green: { label: "apple", railOpen: "text-lime bg-forest", media: "bg-apple", icon: "access" },
};

export interface HoverTab {
  title: string;
  description: string;
  badge?: string;
}

export interface WorkflowItem {
  id: string;
  label: string;
  heading: string;
  content: string;
  link: { label: string; href: string };
  hoverTabs?: HoverTab[];
  asset: AssetSpec;
  stage: ProductStage;
}

export interface RoleCard {
  heading: string;
  content: string;
}
export interface RoleTab {
  id: string;
  label: string;
  cards: RoleCard[];
}

export interface ProductPage {
  badge: { label: string; icon: { src: string; alt: string } };
  masthead: { heading: string; content: string };
  mastheadAsset: AssetSpec;
  mastheadBackground: AssetSpec;
  sectionHeading: string;
  sectionHeadingMaxWidth: number;
  workflow: WorkflowItem[];
  workflowBackground: AssetSpec;
  rolesHeading: string;
  roles: RoleTab[];
  caseStudiesHeading?: string;
}

const LEARN_MORE = "Learn more";

const rive = (src: string, aspectRatio = "684 / 652"): AssetSpec => ({
  type: "rive",
  rive: { src, maxWidth: 684, aspectRatio },
});

const ROLES_HEADING = "Clear roles, shared controls, and predictable workflows";

export const DCM: ProductPage = {
  badge: { label: "Database Change Management", icon: { src: "/media/change-light-on-dark.svg", alt: "Change" } },
  masthead: {
    heading: "Every database change, under control",
    content:
      "Automate database change workflows with built-in review, rollback, and optional GitOps integration so teams work from the same process.",
  },
  mastheadAsset: {
    type: "rive",
    rive: { src: "/rives/database-change-management/masthead-684x596.riv", maxWidth: 522, aspectRatio: "684 / 596" },
  },
  mastheadBackground: {
    type: "image",
    image: { src: "/media/blue-animated-522x522.svg", alt: "Database Change Management Masthead Background", width: 522, height: 522 },
  },
  sectionHeading: "Database CI/CD, governed end to end",
  sectionHeadingMaxWidth: 513,
  workflowBackground: {
    type: "image",
    image: { src: "/media/blue-animated-684x652.svg", alt: "Database Change Management Background", width: 684, height: 596 },
  },
  workflow: [
    {
      id: "plan",
      label: "Plan",
      heading: "Create schema and data updates with automated pre-checks",
      content: "Define schema or data updates for one or more databases, then submit them for review.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "Automated SQL lint", description: "Validate SQL against 100+ rules before execution" },
        { title: "GitOps integration", description: "Manage database changes as code through pull requests" },
        { title: "Batch changes", description: "Change a collection of databases in a single workflow" },
        { title: "Schema sync & online migration", description: "Keep schemas consistent and migrate tables with minimal downtime" },
      ],
      asset: rive("/rives/database-change-management/plan-684x652.riv"),
      stage: "blue",
    },
    {
      id: "review",
      label: "Review & Approve",
      heading: "Enforce policy and approvals before updates are executed",
      content:
        "Every database change is automatically reviewed against configured policies so issues are surfaced before execution.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "Review results", description: "See errors, warnings, and passed checks clearly" },
        { title: "Configurable review policies", description: "Define rules that match your team's requirements" },
        { title: "Custom approvals", description: "Route changes to the right approvers automatically" },
      ],
      asset: rive("/rives/database-change-management/review-684x652.riv"),
      stage: "blue",
    },
    {
      id: "deploy",
      label: "Deploy",
      heading: "Deploy approved updates under controlled rollout conditions",
      content: "Control who can deploy database changes, when deployments can occur, and which conditions must be met.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      asset: rive("/rives/database-change-management/deploy-684x652.riv"),
      stage: "blue",
    },
    {
      id: "rollback",
      label: "Rollback",
      heading: "Recover safely from updates with built-in rollback mechanisms",
      content:
        "Built-in rollback mechanisms let teams respond quickly when a change needs to be reversed, without manual intervention.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "Data & schema rollback", description: "Revert data changes with one click" },
        { title: "Change history", description: "Every change captured in the changelog" },
      ],
      asset: rive("/rives/database-change-management/rollback-684x652.riv"),
      stage: "blue",
    },
  ],
  rolesHeading: ROLES_HEADING,
  roles: [
    {
      id: "developers",
      label: "Developers",
      cards: [
        { heading: "Ship schema changes confidently", content: "Automated SQL linting and pre-checks catch risky operations early." },
        { heading: "Move faster from dev to prod", content: "GitOps workflows and automated rollouts remove manual handoffs and ticket queues." },
        { heading: "Make delivery predictable", content: "Every change follows the same review and deployment path." },
      ],
    },
    {
      id: "security-engineers",
      label: "Security Engineers",
      cards: [
        { heading: "Enforce guardrails by default", content: "Policy enforcement reduces the risk of unsafe or non-compliant database changes." },
        { heading: "Configure custom approval flows", content: "Custom, risk-based approvals ensure consistent oversight." },
        { heading: "Maintain full auditability", content: "Every change is tracked, reviewed, and attributable." },
      ],
    },
    {
      id: "database-administrators",
      label: "Database Administrators",
      cards: [
        { heading: "Reduce operational risk", content: "Replace scripts with controlled rollouts, online migrations, and rollback-ready execution." },
        { heading: "Prevent production fire drills", content: "Pre-validated changes reduce production surprises and after-hours emergencies." },
        { heading: "Centralize governance", content: "Manage database change processes, approvals, and visibility in one system." },
      ],
    },
  ],
};

export const DAC: ProductPage = {
  badge: { label: "Database Access Control", icon: { src: "/media/access-light-on-dark.svg", alt: "Access" } },
  masthead: {
    heading: "Govern privileged database access",
    content:
      "Grant least-privilege, just-in-time access through approval workflows, with dynamic data masking and a full audit trail. A zero-trust path to production data — no standing credentials, every query accountable.",
  },
  mastheadAsset: {
    type: "rive",
    rive: { src: "/rives/data-access-control/masthead-684x596.riv", maxWidth: 522, aspectRatio: "684 / 596" },
  },
  mastheadBackground: {
    type: "image",
    image: { src: "/media/green-animated-522x522.svg", alt: "Access Control Background", width: 522, height: 522 },
  },
  sectionHeading: "How database access is requested, approved, and enforced",
  sectionHeadingMaxWidth: 876,
  workflowBackground: {
    type: "image",
    image: { src: "/media/green-animated-684x596.svg", alt: "Access Control Background", width: 684, height: 596 },
  },
  workflow: [
    {
      id: "request",
      label: "Request, Review & Approve",
      heading: "Request access with least privilege and time-bound controls",
      content: "Developers request database access directly in the workspace—defining what they need, where, and for how long.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "Just-in-Time (JIT) access", description: "Grant time-bound access that expires automatically" },
        { title: "Granular permissions", description: "Control access by role, environment, project, and database" },
        { title: "Workspace & project-level access", description: "Assign custom roles across workspaces and projects" },
      ],
      asset: rive("/rives/data-access-control/query-and-access-684x652.riv"),
      stage: "green",
    },
    {
      id: "review",
      label: "Data Masking",
      heading: "Approve through policy-driven workflows",
      content: "Ensure the right access is approved by the right people—before any data is exposed.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "Review results", description: "See errors, warnings, and passed checks clearly" },
        { title: "Configurable review policies", description: "Define rules that match your team's requirements" },
        { title: "Custom approvals", description: "Route changes to the right approvers automatically" },
      ],
      asset: rive("/rives/data-access-control/data-masking-684x652.riv"),
      stage: "green",
    },
    {
      id: "query-access",
      label: "Query & Access",
      heading: "Query data safely through a governed interface",
      content: "Users access databases through one gateway with built-in safeguards for sensitive data.",
      link: { label: LEARN_MORE, href: EXTERNAL.DOCS },
      hoverTabs: [
        { title: "SQL editor", description: "Query databases from a secure, centralized editor" },
        { title: "Dynamic data masking", description: "Mask sensitive columns based on access policy" },
        { title: "Export", description: "Export query results only when explicitly permitted" },
        { title: "AI assistant", description: "Write correct, efficient SQL faster with built-in assistance", badge: "NEW" },
      ],
      asset: rive("/rives/data-access-control/review-and-approve-684x596.riv", "684 / 596"),
      stage: "green",
    },
  ],
  rolesHeading: ROLES_HEADING,
  roles: [
    {
      id: "developers",
      label: "Developers",
      cards: [
        { heading: "Get access without waiting", content: "Request self-service access without chasing credentials." },
        { heading: "Debug safely in production", content: "Query real data without exposing sensitive fields." },
        { heading: "Work from one interface", content: "Access multiple databases through a single, secure editor." },
      ],
    },
    {
      id: "security-engineers",
      label: "Security Engineers",
      cards: [
        { heading: "Enforce least privilege by default", content: "Access is scoped, time-bound, and policy-driven." },
        { heading: "Protect sensitive data automatically", content: "Dynamic masking prevents exposure of PII and PHI." },
        { heading: "Maintain full auditability", content: "Every access request and query is logged and attributable." },
      ],
    },
    {
      id: "database-administrators",
      label: "Database Administrators",
      cards: [
        { heading: "Eliminate shared credentials", content: "Remove passwords, admin accounts, and shadow access." },
        { heading: "Centralize access management", content: "Define and manage permissions across all databases." },
        { heading: "Reduce operational risk", content: "Control access without becoming a manual gatekeeper." },
      ],
    },
  ],
  caseStudiesHeading: "How teams run database change and access with production-grade controls",
};

export const DAC_WHITEPAPER = {
  heading: "Just-in-Time Database Access: Best Practices for Enterprises",
  cta: "Get the whitepaper",
  href: ROUTES.WHITEPAPER_JIT,
  image: { src: "/media/just-in-time.svg", alt: "Just-in-Time Database Access whitepaper", width: 403, height: 342 },
};

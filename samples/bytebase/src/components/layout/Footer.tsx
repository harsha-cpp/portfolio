import Link from "next/link";
import { EXTERNAL, ROUTES, compareRoute } from "@/lib/routes";
import { cn, isExternal } from "@/lib/utils";
import { ExternalArrow, HipaaBadge, Soc2Badge } from "@/components/svg";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface FooterLink {
  href: string;
  label: string;
}
interface FooterGroup {
  heading: string;
  links: FooterLink[];
}

const COLUMNS: FooterGroup[][] = [
  [
    {
      heading: "Solutions & Platform",
      links: [
        { href: ROUTES.DATABASE_CHANGE_MANAGEMENT, label: "Database Change Management" },
        { href: ROUTES.DATABASE_ACCESS_CONTROL, label: "Database Access Control" },
        { href: ROUTES.DATABASE_COMPLIANCE, label: "Database Compliance" },
        { href: ROUTES.DATABASE_DEVSECOPS, label: "Database DevSecOps" },
        { href: ROUTES.INTEGRATIONS, label: "Integrations" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { href: EXTERNAL.DOCS, label: "Documentation" },
        { href: ROUTES.CUSTOMERS, label: "Case Studies" },
        { href: ROUTES.BLOG, label: "Blog" },
        { href: ROUTES.REFERENCE, label: "References" },
      ],
    },
  ],
  [
    {
      heading: "Change Management",
      links: [
        { href: ROUTES.AUTOMATE_DATABASE_CHANGE, label: "Database Change Automation" },
        { href: ROUTES.ONLINE_SCHEMA_MIGRATION, label: "Online Schema Migration" },
        { href: ROUTES.SQL_REVIEW, label: "SQL Review" },
      ],
    },
    {
      heading: "Access & Security",
      links: [
        { href: ROUTES.SQL_EDITOR, label: "SQL Editor" },
        { href: ROUTES.JIT_DATABASE_ACCESS, label: "Just-in-Time Database Access" },
        { href: ROUTES.DYNAMIC_DATA_MASKING, label: "Dynamic Data Masking" },
        { href: ROUTES.DATABASE_AUDIT_LOGGING, label: "Database Audit Logging" },
      ],
    },
    {
      heading: "AI & Agents",
      links: [
        { href: ROUTES.DATABASE_MCP_SERVER, label: "Database MCP Server" },
        { href: ROUTES.AI_ASSISTANT, label: "AI Assistant" },
      ],
    },
  ],
  [
    {
      heading: "Comparisons",
      links: [
        "Liquibase",
        "Flyway",
        "DataGrip",
        "DBeaver",
        "CloudBeaver",
        "Navicat",
        "StrongDM",
        "CyberArk",
        "Delphix",
        "Metabase",
        "SchemaHero",
        "Jira",
      ].map((name) => ({ href: compareRoute(name.toLowerCase()), label: `vs. ${name}` })),
    },
  ],
  [
    {
      heading: "Company",
      links: [
        { href: ROUTES.ABOUT, label: "About" },
        { href: ROUTES.PARTNER, label: "Partners" },
        { href: ROUTES.SECURITY, label: "Security" },
        { href: ROUTES.BRAND, label: "Brand Guideline" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { href: ROUTES.TERMS, label: "Terms of Service" },
        { href: ROUTES.PRIVACY, label: "Privacy Policy" },
        { href: ROUTES.SLA, label: "SLA" },
      ],
    },
  ],
];

const COLUMN_CLASS = [
  "col-span-2 w-full shrink-0 sm:col-span-1 sm:pt-10 md:px-5 md:py-8 lg:w-fit lg:max-w-[340px] xl:py-16 xl:pl-[54px]",
  "w-full space-y-10 sm:pt-10 md:space-y-[50px] md:px-5 md:py-8 xl:py-16 col-span-2 sm:col-span-1 xl:max-w-[360px] xl:pl-11",
  "w-full space-y-10 sm:pt-10 md:space-y-[50px] md:px-5 md:py-8 xl:py-16 xl:max-w-[300px] xl:pl-11",
  "w-full space-y-10 sm:pt-10 md:space-y-[50px] md:px-5 md:py-8 xl:py-16 xl:max-w-[360px] xl:pl-11",
];

const SOCIAL = [
  { href: EXTERNAL.GITHUB, label: "GitHub", icon: "icon-github" as const, viewBox: "0 0 20 20" },
  { href: EXTERNAL.X, label: "X", icon: "icon-x" as const, viewBox: "0 0 15 15" },
  { href: EXTERNAL.LINKEDIN, label: "LinkedIn", icon: "icon-linkedin" as const, viewBox: "0 0 17 16" },
  { href: EXTERNAL.YOUTUBE, label: "Youtube", icon: "icon-youtube" as const, viewBox: "0 0 16 11" },
];

function FooterItem({ link }: { link: FooterLink }) {
  const ext = isExternal(link.href);
  const inner = (
    <>
      <div className="bg-cobalt size-[0.4475rem] scale-50 opacity-0 transition-[scale,opacity] duration-250 group-hover:scale-100 group-hover:opacity-100" />
      <span className="text-body-16 inline-flex -translate-x-5 items-center gap-x-1 transition-[opacity,translate] duration-200 group-hover:translate-x-0">
        {link.label}
        {ext && <ExternalArrow />}
      </span>
    </>
  );
  const cls = "text-night-75 hover:text-night flex items-center gap-3 transition-colors duration-200";
  return (
    <li className="group">
      {ext ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={link.href} className={cls}>
          {inner}
        </Link>
      )}
    </li>
  );
}

function FooterGroupBlock({ group }: { group: FooterGroup }) {
  return (
    <div>
      <h3 className="text-mono text-night-25/70 mb-4 md:mb-[22px]">{group.heading}</h3>
      {group.heading === "Company" && (
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <Soc2Badge />
            <HipaaBadge />
          </div>
        </div>
      )}
      <ul className="space-y-2.5">
        {group.links.map((l) => (
          <FooterItem key={l.href} link={l} />
        ))}
      </ul>
    </div>
  );
}

function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-4 lg:flex-col", className)}>
      {SOCIAL.map((s) => (
        <a
          key={s.href}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="ease-motion transition-colors duration-200 hover:text-black"
        >
          <Icon name={s.icon} viewBox={s.viewBox} className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="container">
      <div className="md:border-slate-80 bg-white md:border-x md:border-t">
        <div className="flex max-lg:flex-col-reverse">
          {/* Left rail: symbol + socials */}
          <div className="md:border-slate-80 flex w-full shrink-0 flex-col pb-2 max-md:gap-y-10 sm:pt-10 md:pt-0 lg:w-16 lg:border-r lg:pb-12">
            <Link
              href={ROUTES.HOME}
              aria-label="Harsha Homepage"
              className="border-slate-80 flex size-16 items-center justify-center border-b max-lg:hidden"
            >
              <Icon name="logo-symbol" width={35} height={35} />
            </Link>
            <div className="text-night/50 md:border-slate-80 mt-auto flex md:border-t md:p-5 lg:justify-center lg:border-t-0 lg:px-0 lg:pb-0">
              <SocialLinks />
            </div>
            <div className="border-slate-80 flex items-center justify-between gap-4 border-t px-5 py-4 max-md:-mx-5 max-md:w-[calc(100%+2.5rem)] lg:hidden">
              <div className="flex items-center gap-4">
                <p className="text-body-14 text-night-25 tracking-[0.01em]!">© 2026 Harsha. A design sample by Harsha Tummalapalli.</p>
                <div className="text-body-14 text-night-25 flex items-center gap-2" aria-label="Language">
                  <Link href={ROUTES.HOME} className="text-night font-medium">
                    EN
                  </Link>
                  <span>·</span>
                  <Link href="/jp/" className="hover:text-night transition-colors">
                    日本語
                  </Link>
                </div>
              </div>
              <Button label="Contact us" href={ROUTES.CONTACTS} size="sm" className="shrink-0 whitespace-nowrap" />
            </div>
          </div>

          {/* Link columns */}
          <div className="flex flex-1 flex-col">
            <div className="lg:divide-slate-80 grid grid-cols-2 gap-x-4 gap-y-10 max-sm:py-10 sm:gap-y-6 md:gap-y-10 lg:flex lg:flex-row lg:gap-x-0 lg:divide-x">
              {COLUMNS.map((groups, i) => (
                <div key={i} className={COLUMN_CLASS[i]}>
                  {i === 0 ? (
                    <div className="space-y-10 md:space-y-[50px]">
                      {groups.map((g) => (
                        <FooterGroupBlock key={g.heading} group={g} />
                      ))}
                    </div>
                  ) : (
                    groups.map((g) => <FooterGroupBlock key={g.heading} group={g} />)
                  )}
                </div>
              ))}
            </div>
            <div className="border-slate-80 flex items-center justify-between gap-4 border-t px-5 py-4 max-lg:hidden xl:px-[54px]">
              <div className="flex items-center gap-6">
                <p className="text-body-14 text-night-25 tracking-[0.01em]!">© 2026 Harsha. A design sample by Harsha Tummalapalli.</p>
                <div className="text-body-14 text-night-25 flex items-center gap-2" aria-label="Language">
                  <Link href={ROUTES.HOME} className="text-night font-medium">
                    EN
                  </Link>
                  <span>·</span>
                  <Link href="/jp/" className="hover:text-night transition-colors">
                    日本語
                  </Link>
                </div>
              </div>
              <Button label="Contact us" href={ROUTES.CONTACTS} size="sm" className="shrink-0 whitespace-nowrap" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

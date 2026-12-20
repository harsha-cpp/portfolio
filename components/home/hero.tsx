import type { CSSProperties } from "react"
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react"
import { FEATURES, NAV_ITEMS } from "@/lib/data"
import { cn } from "@/lib/utils"
import DeskScene from "@/components/home/desk-scene"
import SectionLink from "@/components/shell/section-link"

const step = (order: number) => ({
  "data-shown": true,
  style: { animationDelay: `${order * 0.07}s` } as CSSProperties,
})

const FACTS = [
  { value: "10k+", label: "users served by a Go API without downtime" },
  { value: "70+", label: "schema migrations shipped to production" },
  { value: "~50%", label: "faster chip verification with an agent pipeline" },
]

const JUMPS = [
  { section: "/#work", href: "/#work", caption: "4 systems" },
  { section: "/#activity", href: "/#github", caption: "GitHub graph" },
  { section: "/#stack", href: "/#stack", caption: "tools I use" },
].map((jump) => {
  const index = NAV_ITEMS.findIndex((item) => item.href === jump.section)
  return { ...jump, name: NAV_ITEMS[index].name, number: String(index + 1).padStart(2, "0") }
})

function SiteLink({ site }: { site: string }) {
  return (
    <a
      href={`https://${site}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group/site inline-flex items-center gap-1 bg-primary/10 px-2 py-0.5 font-mono text-[0.8em] leading-normal text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {site}
      <ArrowUpRight className="h-[0.9em] w-[0.9em] transition-transform group-hover/site:-translate-y-px group-hover/site:translate-x-px" />
    </a>
  )
}

export default function Hero() {
  return (
    <header id="home" className="container-page pb-20 pt-14 sm:pt-20">
      <h1 {...step(0)} className="step-reveal font-pixel text-[clamp(2.5rem,8vw,4rem)] font-semibold leading-[0.95] tracking-[-0.01em]">
        harsha
      </h1>

      <p {...step(1)} className="step-reveal mt-6 text-xl font-medium tracking-[-0.01em] sm:text-2xl">
        Backend engineer. <span className="text-primary">Systems that stay up.</span>
      </p>

      <ul {...step(2)} className="step-reveal mt-6 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-muted-foreground">
        <li>
          Built a high-traffic LLM model router across AWS and Azure, serving 20M+ tokens per minute at{" "}
          <SiteLink site="topolabs.ai" />
        </li>
        <li>
          Founding engineer at <SiteLink site="memolane.in" />, leading dev sprints from first commit to production.
        </li>
        <li>
          Building <SiteLink site="operset.com" />: database change governance and clone replay, so production never
          pays for a bad migration.
        </li>
      </ul>

      <dl {...step(3)} className="step-reveal mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-[13px] leading-snug text-muted-foreground text-pretty">{fact.label}</dt>
            <dd className="text-[30px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div {...step(4)} className="step-reveal mt-10 flex flex-wrap items-end gap-x-4 gap-y-10">
        {FEATURES.resume && (
          <a href="/resume.pdf" download className="btn-primary">
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        )}
        <nav
          aria-label="Jump to"
          className="grid w-full grid-cols-3 rounded-[4px] border border-foreground bg-card shadow-[3px_3px_0_0_hsl(var(--foreground))] sm:w-auto"
        >
          {JUMPS.map((jump, i) => (
            <SectionLink
              key={jump.href}
              href={jump.href}
              className={cn(
                "group/jump flex flex-col gap-3 px-4 py-3 transition-colors sm:min-w-[150px]",
                i > 0 && "border-l border-foreground",
                i === 0 ? "bg-primary text-primary-foreground" : "hover:bg-primary hover:text-primary-foreground",
              )}
            >
              <span className="flex items-center justify-between font-mono text-[11px] tabular-nums opacity-70">
                {jump.number}
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover/jump:translate-x-0.5 group-hover/jump:translate-y-0.5" />
              </span>
              <span>
                <span className="block font-pixel text-[19px] leading-none">{jump.name}</span>
                <span className="mt-1.5 block font-mono text-[11px] opacity-70">{jump.caption}</span>
              </span>
            </SectionLink>
          ))}
        </nav>
        <DeskScene className="ml-auto lg:hidden" />
      </div>
    </header>
  )
}

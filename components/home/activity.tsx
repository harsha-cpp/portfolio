/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"
import GithubActivity from "@/components/home/github-activity"

function FacebookLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M36 18C36 8.059 27.941 0 18 0S0 8.059 0 18c0 8.983 6.584 16.42 15.188 17.78V23.203h-4.57V18h4.57v-3.965c0-4.512 2.687-7.004 6.8-7.004 1.97 0 4.031.351 4.031.351v4.43h-2.27c-2.237 0-2.934 1.388-2.934 2.812V18h4.993l-.798 5.203h-4.195V35.78C29.416 34.42 36 26.983 36 18Z"
        fill="#0866FF"
      />
      <path
        d="M24.99 23.203 25.788 18H20.82v-3.376c0-1.424.694-2.812 2.93-2.812h2.27v-4.43s-2.06-.351-4.03-.351c-4.114 0-6.801 2.492-6.801 7.004V18h-4.57v5.203h4.57V35.78a18.14 18.14 0 0 0 5.625 0V23.203h4.195Z"
        fill="#fff"
      />
    </svg>
  )
}

const CONTRIBUTIONS: { pr: string; url: string; org: string; desc: string; logo: ReactNode }[] = [
  {
    pr: "#10568",
    url: "https://github.com/biomejs/biome/pull/10568",
    org: "Biome",
    desc: "Linter / Formatter toolchain",
    logo: <img src="https://biomejs.dev/img/favicon.svg" alt="" className="h-5 w-5 object-contain" draggable={false} />,
  },
  {
    pr: "#2471",
    url: "https://github.com/encoredev/encore/pull/2471",
    org: "Encore",
    desc: "Backend framework",
    logo: (
      <img
        src="https://user-images.githubusercontent.com/78424526/214602214-52e0483a-b5fc-4d4c-b03e-0b7b23e012df.svg"
        alt=""
        className="h-5 w-5 object-contain"
        draggable={false}
      />
    ),
  },
  {
    pr: "#1969",
    url: "https://github.com/facebook/yoga/pull/1969",
    org: "Meta",
    desc: "Layout engine (React Native)",
    logo: <FacebookLogo className="h-5 w-5" />,
  },
]

export default function Activity() {
  return (
    <section id="activity" aria-labelledby="activity-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="activity-title"
        eyebrow="Activity"
        variant="numeral"
        title={
          <>
            Building <span className="text-primary">in public.</span>
          </>
        }
        aside="A year of commits on GitHub, and pull requests merged into tools other developers depend on every day."
      />
      <Reveal>
        <div id="github" className="scroll-mt-10">
          <GithubActivity />
        </div>
      </Reveal>
      <Reveal className="mt-12">
        <p className="eyebrow mb-4">Merged upstream</p>
        <ul className="rows-stitch">
          {CONTRIBUTIONS.map((c) => (
            <li key={c.pr}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-muted/50 sm:px-2"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-card">
                    {c.logo}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium leading-tight">{c.org}</span>
                    <span className="mt-1 block truncate text-[13px] leading-tight text-muted-foreground">{c.desc}</span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[13px] tabular-nums text-muted-foreground transition-colors group-hover:text-foreground">
                  {c.pr}
                  <ArrowUpRight className="h-4 w-4 transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

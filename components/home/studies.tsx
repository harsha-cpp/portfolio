"use client"

import { ArrowUpRight } from "lucide-react"
import { STUDIES } from "@/lib/portfolio"
import Reveal from "@/components/home/reveal"
import { TvPreview, useTvPreview } from "@/components/home/tv-preview"

export default function Interfaces() {
  const preview = useTvPreview(3)

  return (
    <section id="interfaces" aria-labelledby="interfaces-title" className="container-page pb-16 sm:pb-20">
      <Reveal>
        <p className="eyebrow">Side quest</p>
        <h3 id="interfaces-title" className="mt-3 font-pixel text-2xl font-medium">
          Interfaces, <span className="text-primary">rebuilt by hand.</span>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Three SaaS marketing sites rebuilt from a blank Next.js repo to practice the other end of the stack. Each one opens
          as a running app.
        </p>
      </Reveal>

      <Reveal className="mt-6">
        <ul className="rows-stitch">
          {STUDIES.map((study, i) => (
            <li key={study.index}>
              <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                {...preview.bind(i)}
                className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors hover:bg-muted/40 sm:px-3"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 font-medium">
                    {study.name}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-muted-foreground/80">{study.stack.join("  ·  ")}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {study.pages} {study.pages === 1 ? "page" : "pages"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <TvPreview state={preview} images={STUDIES.map((study) => study.poster)} />
    </section>
  )
}

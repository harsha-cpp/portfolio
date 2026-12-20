"use client"

import { useState } from "react"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { projects, type Project } from "@/lib/data"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"
import Operset from "@/components/home/operset"

const WORK_ORDER = ["openlinear", "blade", "carmen-anpr", "entity"]

const featured = projects
  .filter((project) => project.featured)
  .sort((a, b) => {
    const ia = WORK_ORDER.indexOf(a.slug)
    const ib = WORK_ORDER.indexOf(b.slug)
    return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib)
  })

function Flow({ flow }: { flow: string }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-2">
      {flow.split(" → ").map((step, i) => (
        <li key={step} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="flex w-5 items-center">
              <span className="h-px flex-1 bg-primary" />
              <span className="h-1.5 w-1.5 bg-primary" />
            </span>
          )}
          <span className="border border-border bg-background px-2 py-1 font-mono text-[11px] leading-none text-foreground/85">{step}</span>
        </li>
      ))}
    </ol>
  )
}

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6">
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:pt-1">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function ProjectRow({ project, index, open, onToggle }: { project: Project; index: number; open: boolean; onToggle: () => void }) {
  const stack = project.technologies ?? project.tags

  return (
    <Reveal delay={index * 0.07}>
      <div className={`group transition-colors hover:bg-muted/40 ${open ? "bg-muted/40" : ""}`}>
        <button type="button" onClick={onToggle} aria-expanded={open} className="block w-full py-5 text-left sm:px-3">
          <h3 className="flex items-center font-pixel text-2xl font-medium">
            <span
              aria-hidden="true"
              className={`h-2 shrink-0 bg-primary transition-[width,margin] duration-200 group-hover:mr-3 group-hover:w-2 ${open ? "mr-3 w-2" : "w-0"}`}
            />
            <span className="mr-2">{project.title}</span>
            <span
              aria-hidden="true"
              className={`font-mono text-base transition-colors group-hover:text-primary ${open ? "text-primary" : "text-muted-foreground"}`}
            >
              {open ? "[-]" : "[+]"}
            </span>
          </h3>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-dashed border-border pb-6 pt-5 sm:mx-3">
                <p className="text-[15px] font-medium">{project.brief ?? project.tagline}</p>

                <dl className="mt-5 space-y-5">
                  {project.flow && (
                    <Spec label="Flow">
                      <Flow flow={project.flow} />
                    </Spec>
                  )}
                  {project.signal && (
                    <Spec label="Result">
                      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-pixel text-[26px] leading-none text-primary">{project.signal.value}</span>
                        <span className="text-[13px] text-muted-foreground">{project.signal.label}</span>
                      </p>
                    </Spec>
                  )}
                  <Spec label="Stack">
                    <ul className="flex flex-wrap gap-1.5">
                      {stack.map((tech) => (
                        <li key={tech} className="bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </Spec>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-primary group/live">
                      See it live
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
                    </a>
                  ) : (
                    project.codeLink && (
                      <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="btn-primary group/live">
                        <Github className="h-3.5 w-3.5" />
                        Source code
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
                      </a>
                    )
                  )}
                  <Link href={`/projects/${project.slug}`} className="btn-secondary group/link">
                    Read the case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  return (
    <section id="work" aria-labelledby="work-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="work-title"
        eyebrow="Work"
        variant="numeral"
        title={
          <>
            Systems I&apos;ve <span className="serif-accent font-normal">built.</span>
          </>
        }
        aside="Backends, data pipelines and the infrastructure around them. Open one for the stack, or go straight to its case study."
      />

      <Reveal className="mb-10">
        <Operset />
      </Reveal>

      <div className="space-y-1">
        {featured.map((project, i) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={i}
            open={openSlug === project.slug}
            onToggle={() => setOpenSlug((slug) => (slug === project.slug ? null : project.slug))}
          />
        ))}
      </div>

      <div className="mt-10">
        <Link href="/projects" className="btn-secondary group">
          View all projects
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}

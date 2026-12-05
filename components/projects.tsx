"use client"

import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { projects } from "@/lib/data"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"

const featured = projects.filter((project) => project.featured)

function ProjectRow({ project }: { project: (typeof featured)[number] }) {
  return (
    <div className="group relative py-5 transition-colors hover:bg-muted/40 sm:px-3">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="flex items-center font-pixel text-2xl font-medium">
          <span aria-hidden="true" className="h-2 w-0 shrink-0 bg-primary transition-[width,margin] duration-200 group-hover:mr-3 group-hover:w-2" />
          <Link href={`/projects/${project.slug}`} className="mr-2 after:absolute after:inset-0">
            {project.title}
          </Link>
          <ArrowRight
            aria-hidden="true"
            className="h-5 w-5 text-muted-foreground transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-primary"
          />
        </h3>
        {project.liveLink ? (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site`}
            className="relative z-10 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
          >
            live
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">case study</span>
        )}
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{project.tagline}</p>
      <p className="mt-3 font-mono text-[11px] text-muted-foreground/80">{project.tags.slice(0, 5).join("  ·  ")}</p>
    </div>
  )
}

export default function Projects() {
  return (
    <div className="w-full">
      <section id="work" aria-labelledby="work-title" className="relative w-full py-16 sm:py-20">
        <div className="container-page relative z-10">
          <div className="space-y-12">

            <SectionHeading
              id="work-title"
              eyebrow="Work"
              variant="tab"
              title={
                <>
                  Things I&apos;ve <span className="serif-accent font-normal">built.</span>
                </>
              }
              aside="Products, developer tools and experiments, each with a full case study."
            />

            <div className="space-y-1">
              {featured.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.07}>
                  <ProjectRow project={project} />
                </Reveal>
              ))}
            </div>

            <div className="flex justify-start">
              <Link
                href="/projects"
                className="btn-secondary group"
              >
                View all projects
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

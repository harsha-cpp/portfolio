"use client"

import { ExternalLink, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { projects } from "@/lib/data"
import SectionHeading from "@/components/home/section-heading"

const featured = projects.filter((project) => project.featured)

function ProjectCard({ project }: { project: typeof featured[number] }) {
  const router = useRouter()

  return (
    <div
      className="group relative flex min-h-[76px] cursor-pointer items-center overflow-hidden rounded-xl border border-border bg-background px-6 py-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[var(--shadow-card)]"
      onClick={() => router.push(`/projects/${project.slug}`)}
    >
      {/* left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-primary via-primary/40 to-transparent" />

      {/* project name — left */}
      <div className="flex-1 min-w-0 pr-4">
        <span className="block truncate font-pixel text-lg font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
          {project.title}
        </span>

      </div>

      {/* right side: primary stack badge + live link + arrow */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* primary stack pill */}
        <span className="hidden rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
          {project.tags[0]}
        </span>

        {/* live link — real <a>, stops propagation to prevent double-nav */}
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 text-muted-foreground/50 hover:text-primary transition-colors duration-200"
            aria-label={`Open ${project.title} live site`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        {/* arrow */}
        <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200" />
      </div>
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
              title={
                <>
                  Things I&apos;ve <span className="serif-accent font-normal">built.</span>
                </>
              }
              aside="Products, developer tools and experiments, each with a full case study."
            />

            <div className="flex flex-col gap-3">
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} />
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

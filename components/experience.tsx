"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { experiences, type Experience as ExperienceEntry } from "@/lib/data"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"

function ExperienceRow({ experience, index }: { experience: ExperienceEntry; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal delay={index * 0.07}>
      <div className={`group transition-colors hover:bg-muted/40 ${open ? "bg-muted/40" : ""}`}>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="block w-full py-5 text-left sm:px-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="flex items-center font-pixel text-2xl font-medium">
              <span
                aria-hidden="true"
                className={`h-2 shrink-0 bg-primary transition-[width,margin] duration-200 group-hover:mr-3 group-hover:w-2 ${open ? "mr-3 w-2" : "w-0"}`}
              />
              <span className="mr-2">{experience.title}</span>
              <span
                aria-hidden="true"
                className={`font-mono text-base transition-colors group-hover:text-primary ${open ? "text-primary" : "text-muted-foreground"}`}
              >
                {open ? "[-]" : "[+]"}
              </span>
            </h3>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">{experience.period}</span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            {experience.company}, {experience.location}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{experience.impact}</p>
          <p className="mt-3 font-mono text-[11px] text-muted-foreground/80">{experience.tags.join("  ·  ")}</p>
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
              <div className="pb-6 sm:px-3">
                <ul className="space-y-3 border-t border-dashed border-border pt-5">
                  {experience.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-primary" />
                      <span className="text-[14px] leading-relaxed text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>

                {experience.link && (
                  <a
                    href={experience.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-5 inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
                  >
                    {experience.link.replace(/^https?:\/\//, "")}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

const current = experiences.filter((experience) => !experience.earlier)
const earlier = experiences.filter((experience) => experience.earlier)

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-20">
      <div className="container-page">
        <div>
          <SectionHeading
            id="experience-title"
            eyebrow="Experience"
            variant="tab"
            title={
              <>
                Where I&apos;ve <span className="serif-accent font-normal">worked.</span>
              </>
            }
            aside="What changed because I was there. Tap a role for the details."
          />

          <div className="space-y-1">
            {current.map((experience, index) => (
              <ExperienceRow key={experience.company} experience={experience} index={index} />
            ))}
          </div>

          {earlier.length > 0 && (
            <Reveal>
              <div className="mt-8 flex flex-col gap-2 border-t border-dashed border-border pt-5 sm:flex-row sm:items-baseline sm:gap-6 sm:px-3">
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Earlier</span>
                <ul className="space-y-1.5">
                  {earlier.map((experience) => (
                    <li key={experience.company} className="text-[14px] leading-relaxed text-muted-foreground">
                      <span className="text-foreground">{experience.title}</span>
                      {", "}
                      {experience.link ? (
                        <a href={experience.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 transition-colors hover:text-primary hover:underline">
                          {experience.company}
                        </a>
                      ) : (
                        experience.company
                      )}
                      <span className="ml-2 font-mono text-[11px] tabular-nums">{experience.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

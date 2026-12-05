"use client"

import { motion } from "framer-motion"
import { ArrowDown, Download } from "lucide-react"
import { FEATURES } from "@/lib/data"
import SectionLink from "@/components/shell/section-link"

const ease = [0.22, 1, 0.36, 1] as const

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
})

const linkClass =
  "font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-primary"

export default function Hero() {
  return (
    <header id="home" className="container-page pb-20 pt-14 sm:pt-20">
      <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping bg-primary opacity-60 motion-reduce:hidden" />
          <span className="relative h-2 w-2 bg-primary" />
        </span>
        Available for interface work
      </motion.p>

      <motion.h1
        {...rise(0.08)}
        className="mt-8 font-pixel text-[clamp(2.5rem,8vw,4rem)] font-semibold leading-[0.95] tracking-[-0.01em]"
      >
        Harsha
        <br />
        Tummalapalli
      </motion.h1>

      <motion.p {...rise(0.16)} className="mt-6 text-xl font-medium tracking-[-0.01em] sm:text-2xl">
        Software engineer. <span className="text-primary">Interfaces at heart.</span>
      </motion.p>

      <motion.p {...rise(0.24)} className="mt-6 text-[17px] leading-[1.7] text-muted-foreground">
        I build production web apps in React, Next.js and TypeScript, with motion and 3D where they earn their place.
        Currently an AI Engineer at{" "}
        <a href="https://topolabs.ai" target="_blank" rel="noopener noreferrer" className={linkClass}>
          topolabs.ai
        </a>
        , previously Founding Engineer at{" "}
        <a href="https://memolane.in" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Memolane
        </a>
        .
      </motion.p>

      <motion.div {...rise(0.32)} className="mt-10 flex flex-wrap items-center gap-4">
        {FEATURES.resume && (
          <a href="/resume.pdf" download className="btn-primary">
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        )}
        <SectionLink href="/#interfaces" className={FEATURES.resume ? "btn-secondary" : "btn-primary"}>
          View Work
          <ArrowDown className="h-4 w-4" />
        </SectionLink>
      </motion.div>
    </header>
  )
}

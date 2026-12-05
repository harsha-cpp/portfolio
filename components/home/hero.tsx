import type { CSSProperties } from "react"
import { ArrowDown, Download } from "lucide-react"
import { FEATURES } from "@/lib/data"
import DeskScene from "@/components/home/desk-scene"
import SectionLink from "@/components/shell/section-link"

const step = (order: number) => ({
  "data-shown": true,
  style: { animationDelay: `${order * 0.07}s` } as CSSProperties,
})

const linkClass =
  "font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-primary"

export default function Hero() {
  return (
    <header id="home" className="container-page pb-20 pt-14 sm:pt-20">
      <h1 {...step(0)} className="step-reveal font-pixel text-[clamp(2.5rem,8vw,4rem)] font-semibold leading-[0.95] tracking-[-0.01em]">
        Harsha
        <br />
        Tummalapalli
      </h1>

      <p {...step(1)} className="step-reveal mt-6 text-xl font-medium tracking-[-0.01em] sm:text-2xl">
        Software engineer. <span className="text-primary">Interfaces at heart.</span>
      </p>

      <p {...step(2)} className="step-reveal mt-6 text-[17px] leading-[1.7] text-muted-foreground">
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
      </p>

      <div {...step(3)} className="step-reveal mt-10 flex flex-wrap items-end gap-x-4 gap-y-10">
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
        <DeskScene className="ml-auto" />
      </div>
    </header>
  )
}

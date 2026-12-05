"use client"

/* eslint-disable @next/next/no-img-element */
import { useState, type PointerEvent } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { STUDIES } from "@/lib/portfolio"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"

const UNIT = 3
const TV_W = 80
const TV_H = 64
const PREVIEW_W = TV_W * UNIT
const PREVIEW_H = TV_H * UNIT
const OFFSET = 22

const SCREEN = { x: 6, y: 18, w: 52, h: 34 }
const pct = (v: number, of: number) => `${(v / of) * 100}%`
const STEPPED = (() => {
  const cx = pct(1, SCREEN.w)
  const cy = pct(1, SCREEN.h)
  return `polygon(${cx} 0, calc(100% - ${cx}) 0, calc(100% - ${cx}) ${cy}, 100% ${cy}, 100% calc(100% - ${cy}), calc(100% - ${cx}) calc(100% - ${cy}), calc(100% - ${cx}) 100%, ${cx} 100%, ${cx} calc(100% - ${cy}), 0 calc(100% - ${cy}), 0 ${cy}, ${cx} ${cy})`
})()

const INK = "#161412"
const BODY = "#e6dcc6"
const SHINE = "#f6f0e2"
const ROD = "hsl(var(--foreground))"
const ACCENT = "hsl(var(--primary))"

function Knob({ y }: { y: number }) {
  return (
    <g>
      <rect x={67} y={y} width={4} height={6} fill={INK} />
      <rect x={66} y={y + 1} width={6} height={4} fill={INK} />
      <rect x={67} y={y + 1} width={4} height={4} fill={ACCENT} />
      <rect x={69} y={y + 1} width={1} height={2} fill={INK} />
    </g>
  )
}

function TvFrame() {
  return (
    <svg
      viewBox={`0 0 ${TV_W} ${TV_H}`}
      width={PREVIEW_W}
      height={PREVIEW_H}
      shapeRendering="crispEdges"
      className="absolute inset-0"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={39 - i} y={10 - i} width={1} height={1} fill={ROD} />
          <rect x={40 + i} y={10 - i} width={1} height={1} fill={ROD} />
        </g>
      ))}
      <rect x={28} y={0} width={2} height={2} fill={ACCENT} />
      <rect x={50} y={0} width={2} height={2} fill={ACCENT} />
      <rect x={37} y={9} width={6} height={1} fill={ROD} />
      <rect x={36} y={10} width={8} height={2} fill={ROD} />

      <path d="M2 12H78V13H79V14H80V56H79V57H78V58H2V57H1V56H0V14H1V13H2Z" fill={INK} />
      <path d="M3 13H77V14H78V15H79V55H78V56H77V57H3V56H2V55H1V15H2V14H3Z" fill={BODY} />
      <rect x={3} y={14} width={74} height={1} fill={SHINE} opacity={0.7} />

      <rect x={5} y={16} width={54} height={38} fill={INK} />
      <rect x={4} y={17} width={56} height={36} fill={INK} />

      <rect x={62} y={16} width={14} height={38} fill={INK} opacity={0.08} />
      <Knob y={19} />
      <Knob y={28} />
      {[38, 40, 42, 44, 46].map((gy) => (
        <rect key={gy} x={64} y={gy} width={10} height={1} fill={INK} opacity={0.55} />
      ))}
      <rect x={68} y={50} width={2} height={2} fill={ACCENT} className="animate-pulse" />

      <rect x={10} y={58} width={6} height={4} fill={ROD} />
      <rect x={64} y={58} width={6} height={4} fill={ROD} />
      <rect x={8} y={62} width={10} height={2} fill={ROD} />
      <rect x={62} y={62} width={10} height={2} fill={ROD} />
    </svg>
  )
}

export default function Studies() {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const rotate = useTransform(useVelocity(sx), [-2000, 2000], [-7, 7], { clamp: true })

  const place = (e: PointerEvent, jump = false) => {
    const nx = Math.min(e.clientX + OFFSET, window.innerWidth - PREVIEW_W - 12)
    const below = e.clientY + OFFSET + PREVIEW_H <= window.innerHeight - 12
    const ny = below ? e.clientY + OFFSET : e.clientY - OFFSET - PREVIEW_H
    x.set(nx)
    y.set(ny)
    if (jump) {
      sx.jump(nx)
      sy.jump(ny)
    }
  }

  return (
    <section id="interfaces" aria-labelledby="interfaces-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="interfaces-title"
        eyebrow="Interfaces"
        variant="numeral"
        title={
          <>
            Three product sites, <span className="text-primary">rebuilt by hand.</span>
          </>
        }
        aside="Best-in-class SaaS marketing sites rebuilt from a blank repo in Next.js: layout, motion, 3D and Rive at full fidelity. Each one opens as a real, running app."
      />

      <Reveal>
        <ul className="space-y-1">
          {STUDIES.map((study, i) => (
            <li key={study.index}>
              <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return
                  place(e, active === null)
                  setActive(i)
                }}
                onPointerMove={(e) => e.pointerType === "mouse" && place(e)}
                onPointerLeave={() => setActive(null)}
                className="group block py-5 transition-colors hover:bg-muted/40 sm:px-3"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="flex items-center font-pixel text-2xl font-medium">
                    <span aria-hidden="true" className="h-2 w-0 shrink-0 bg-primary transition-[width,margin] duration-200 group-hover:mr-3 group-hover:w-2" />
                    <span className="mr-2">{study.name}</span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </h3>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                    {study.pages} {study.pages === 1 ? "page" : "pages"}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{study.tagline}</p>
                <p className="mt-3 font-mono text-[11px] text-muted-foreground/80">{study.stack.join("  ·  ")}</p>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy, rotate, width: PREVIEW_W, height: PREVIEW_H }}
        initial={false}
        animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden origin-top-left drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)] md:block"
      >
        <TvFrame />
        <div
          className="absolute overflow-hidden bg-[#0b0b0b]"
          style={{
            left: SCREEN.x * UNIT,
            top: SCREEN.y * UNIT,
            width: SCREEN.w * UNIT,
            height: SCREEN.h * UNIT,
            clipPath: STEPPED,
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {active !== null && (
              <motion.img
                key={active}
                src={STUDIES[active].poster}
                alt=""
                initial={{ scaleY: 0.02, scaleX: 0.6, filter: "brightness(3)" }}
                animate={{ scaleY: 1, scaleX: 1, filter: "brightness(1)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_3px)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.5)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),transparent_38%)]" />
        </div>
        {STUDIES.map((study) => (
          <img key={study.index} src={study.poster} alt="" className="hidden" />
        ))}
      </motion.div>
    </section>
  )
}

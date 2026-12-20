"use client"

/* eslint-disable @next/next/no-img-element */
import { useState, type PointerEvent } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity, type MotionValue } from "framer-motion"
import { cn } from "@/lib/utils"

const TV_W = 80
const TV_H = 64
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

function TvFrame({ width, height }: { width: number; height: number }) {
  return (
    <svg viewBox={`0 0 ${TV_W} ${TV_H}`} width={width} height={height} shapeRendering="crispEdges" className="absolute inset-0">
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

export interface TvPreviewState {
  active: number | null
  unit: number
  sx: MotionValue<number>
  sy: MotionValue<number>
  rotate: MotionValue<number>
  bind: (index: number) => {
    onPointerEnter: (e: PointerEvent) => void
    onPointerMove: (e: PointerEvent) => void
    onPointerLeave: () => void
  }
}

export function useTvPreview(unit = 3): TvPreviewState {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const rotate = useTransform(useVelocity(sx), [-2000, 2000], [-7, 7], { clamp: true })
  const width = TV_W * unit
  const height = TV_H * unit

  const place = (e: PointerEvent, jump = false) => {
    const nx = Math.min(e.clientX + OFFSET, window.innerWidth - width - 12)
    const below = e.clientY + OFFSET + height <= window.innerHeight - 12
    const ny = below ? e.clientY + OFFSET : e.clientY - OFFSET - height
    x.set(nx)
    y.set(ny)
    if (jump) {
      sx.jump(nx)
      sy.jump(ny)
    }
  }

  const bind = (index: number) => ({
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      place(e, active === null)
      setActive(index)
    },
    onPointerMove: (e: PointerEvent) => {
      if (e.pointerType === "mouse") place(e)
    },
    onPointerLeave: () => setActive(null),
  })

  return { active, unit, sx, sy, rotate, bind }
}

export function TvPreview({
  state,
  images,
  fit = "cover",
  screenClassName,
}: {
  state: TvPreviewState
  images: (string | undefined)[]
  fit?: "cover" | "contain"
  screenClassName?: string
}) {
  const { active, unit, sx, sy, rotate } = state
  const width = TV_W * unit
  const height = TV_H * unit
  const src = active === null ? undefined : images[active]

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, rotate, width, height }}
      initial={false}
      animate={{ opacity: src ? 1 : 0, scale: src ? 1 : 0.85 }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden origin-top-left drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)] md:block"
    >
      <TvFrame width={width} height={height} />
      <div
        className={cn("absolute overflow-hidden bg-[#0b0b0b]", screenClassName)}
        style={{ left: SCREEN.x * unit, top: SCREEN.y * unit, width: SCREEN.w * unit, height: SCREEN.h * unit, clipPath: STEPPED }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {src && (
            <motion.img
              key={src}
              src={src}
              alt=""
              initial={{ scaleY: 0.02, scaleX: 0.6, filter: "brightness(3)" }}
              animate={{ scaleY: 1, scaleX: 1, filter: "brightness(1)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={cn("absolute inset-0 h-full w-full", fit === "cover" ? "object-cover object-top" : "object-contain p-1")}
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_3px)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),transparent_38%)]" />
      </div>
      {images.map((image) => image && <img key={image} src={image} alt="" className="hidden" />)}
    </motion.div>
  )
}

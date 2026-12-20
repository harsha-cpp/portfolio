"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const W = 72
const H = 24
const FILL_MIN = 98
const FILL_UNIT = 3

const INK = "#161412"
const BODY = "#e6dcc6"
const SCREEN = "#0b0b0b"
const ROD = "hsl(var(--foreground))"
const ACCENT = "hsl(var(--primary))"

const MUTED = "#8a8478"
const OK = "#8fbf6a"

const LOGS = [
  { post: false, path: 7, error: false },
  { post: true, path: 9, error: false },
  { post: false, path: 5, error: false },
  { post: false, path: 8, error: false },
  { post: true, path: 6, error: true },
  { post: false, path: 9, error: false },
  { post: true, path: 7, error: false },
  { post: false, path: 6, error: false },
  { post: false, path: 8, error: false },
  { post: true, path: 5, error: false },
]
const LOG_ROWS = [6, 8, 10, 12, 14]
const LINE_TICKS = 6

const LEAVES = [
  [4, 17], [3, 16], [2, 15], [2, 14],
  [5, 17], [5, 16], [5, 15], [5, 14], [5, 13], [5, 12],
  [6, 17], [7, 16], [8, 15], [8, 14],
]

const LIGHT = Array.from({ length: 10 }, (_, row) => {
  const y = 9 + row
  const half = 1 + Math.floor(row / 2)
  return Array.from({ length: half * 2 + 1 }, (_, i) => 64 - half + i)
    .filter((x) => x < W && (x + y) % 2 === 0)
    .map((x) => [x, y])
}).flat()

export const DESK_TYPING_EVENT = "desk:typing"
export const DESK_SPOTS = { keyboard: 55.5, monitor: 34, surface: 22, lamp: 62 }

export default function DeskScene({ fill = false, className }: { fill?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const [cols, setCols] = useState(fill ? FILL_MIN : W)
  const lamp = fill ? cols - W - 2 : 0

  useEffect(() => {
    const svg = svgRef.current
    if (!fill || !svg) return
    const observer = new ResizeObserver(([entry]) => {
      setCols(Math.max(FILL_MIN, Math.round(entry.contentRect.width / FILL_UNIT)))
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [fill])
  const [tick, setTick] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const onTyping = (e: Event) => setTyping(Boolean((e as CustomEvent<boolean>).detail))
    window.addEventListener(DESK_TYPING_EVENT, onTyping)
    return () => window.removeEventListener(DESK_TYPING_EVENT, onTyping)
  }, [])

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(
      () => {
        if (!document.hidden) setTick((t) => t + 1)
      },
      typing ? 38 : 110,
    )
    return () => window.clearInterval(id)
  }, [reduce, typing])

  const steam = Math.floor(tick / 4)
  const offset = Math.floor(tick / LINE_TICKS)
  const phase = reduce ? LINE_TICKS - 1 : tick % LINE_TICKS

  const lines = LOG_ROWS.map((y, i) => {
    const log = LOGS[(offset + i) % LOGS.length]
    const newest = i === LOG_ROWS.length - 1
    const path = newest ? Math.min(log.path, Math.ceil(((phase + 1) / (LINE_TICKS - 2)) * log.path)) : log.path
    return { y, log, path, status: !newest || phase >= LINE_TICKS - 2 }
  })
  const last = lines[lines.length - 1]

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${cols} ${H}`}
      data-cols={cols}
      data-lamp={lamp}
      shapeRendering="crispEdges"
      className={cn("block h-auto", fill ? "w-full" : "w-[216px] sm:w-[288px]", className)}
    >
      {LIGHT.map(([x, y]) => (
        <rect key={`l${x}-${y}`} x={x + lamp} y={y} width={1} height={1} fill={ACCENT} opacity={0.2} />
      ))}

      {LEAVES.map(([x, y]) => (
        <rect key={`p${x}-${y}`} x={x} y={y} width={1} height={1} fill={ROD} />
      ))}
      <rect x={2} y={18} width={6} height={1} fill={ACCENT} />
      <rect x={3} y={19} width={4} height={3} fill={ACCENT} />
      <rect x={3} y={19} width={4} height={1} fill={INK} opacity={0.25} />

      {!reduce &&
        [0, 1, 2].map((i) => {
          const rise = (steam + i * 2) % 5
          return <rect key={`s${i}`} x={13 + i + (rise % 2)} y={15 - rise} width={1} height={1} fill={ROD} opacity={0.55 - rise * 0.1} />
        })}
      <rect x={11} y={17} width={7} height={5} fill={INK} />
      <rect x={12} y={18} width={5} height={4} fill={BODY} />
      <rect x={12} y={19} width={5} height={1} fill={ACCENT} />
      <rect x={18} y={18} width={2} height={1} fill={ROD} />
      <rect x={19} y={19} width={1} height={1} fill={ROD} />
      <rect x={18} y={20} width={2} height={1} fill={ROD} />

      <rect x={21} y={2} width={26} height={17} fill={INK} />
      <rect x={22} y={3} width={24} height={15} fill={BODY} />
      <rect x={23} y={4} width={22} height={12} fill={INK} />
      <rect x={24} y={5} width={20} height={10} fill={SCREEN} />
      {lines.map(({ y, log, path, status }) => (
        <g key={y}>
          <rect x={25} y={y} width={3} height={1} fill={log.post ? ACCENT : MUTED} />
          <rect x={29} y={y} width={path} height={1} fill={BODY} opacity={0.85} />
          {status && <rect x={41} y={y} width={2} height={1} fill={log.error ? ACCENT : OK} />}
        </g>
      ))}
      {!last.status && tick % 2 === 0 && <rect x={29 + last.path} y={last.y} width={1} height={1} fill={ACCENT} />}
      <rect x={43} y={16} width={1} height={1} fill={ACCENT} className="animate-pulse" />
      <rect x={32} y={19} width={4} height={2} fill={ROD} />
      <rect x={28} y={21} width={12} height={1} fill={ROD} />

      <rect x={48} y={19} width={15} height={3} fill={INK} />
      <rect x={49} y={20} width={13} height={2} fill={BODY} />
      {[50, 52, 54, 56, 58, 60].map((x) => (
        <rect key={x} x={x} y={20} width={1} height={1} fill={INK} opacity={!reduce && !last.status && (tick + x) % 6 === 0 ? 1 : 0.45} />
      ))}

      <g transform={`translate(${lamp} 0)`}>
        <rect x={64} y={20} width={3} height={2} fill={ROD} />
        <rect x={65} y={20} width={1} height={1} fill={ACCENT} />
        <rect x={62} y={7} width={5} height={2} fill={ACCENT} />
        <rect x={63} y={6} width={3} height={1} fill={ACCENT} />
        <rect x={67} y={9} width={1} height={1} fill={ROD} />
        <rect x={68} y={10} width={1} height={1} fill={ROD} />
        <rect x={69} y={11} width={1} height={10} fill={ROD} />
        <rect x={67} y={21} width={5} height={1} fill={ROD} />
      </g>

      <rect x={0} y={22} width={cols} height={1} fill={ROD} />
      {Array.from({ length: Math.ceil(cols / 2) }, (_, i) => (
        <rect key={`d${i}`} x={i * 2} y={23} width={1} height={1} fill={ROD} opacity={0.3} />
      ))}
    </svg>
  )
}

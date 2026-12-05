"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const W = 72
const H = 24

const INK = "#161412"
const BODY = "#e6dcc6"
const SCREEN = "#0b0b0b"
const ROD = "hsl(var(--foreground))"
const ACCENT = "hsl(var(--primary))"

const CODE = [
  { x: 25, y: 6, w: 9, fill: ACCENT },
  { x: 27, y: 8, w: 13, fill: BODY },
  { x: 27, y: 10, w: 7, fill: "#8a8478" },
  { x: 25, y: 12, w: 11, fill: BODY },
]
const TYPED = CODE.reduce((sum, line) => sum + line.w, 0)
const HOLD = 16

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

export default function DeskScene({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      if (!document.hidden) setTick((t) => t + 1)
    }, 110)
    return () => window.clearInterval(id)
  }, [reduce])

  const typed = reduce ? TYPED : Math.min(TYPED, tick % (TYPED + HOLD))
  const steam = Math.floor(tick / 4)

  let left = typed
  let cursor = { x: CODE[0].x, y: CODE[0].y }
  const lines = CODE.map((line) => {
    const w = Math.max(0, Math.min(line.w, left))
    if (left > 0) cursor = { x: line.x + w, y: line.y }
    left -= line.w
    return { ...line, w }
  })

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      className={cn("block h-auto w-[216px] sm:w-[288px]", className)}
    >
      {LIGHT.map(([x, y]) => (
        <rect key={`l${x}-${y}`} x={x} y={y} width={1} height={1} fill={ACCENT} opacity={0.2} />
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
      {lines.map((line) => line.w > 0 && <rect key={line.y} x={line.x} y={line.y} width={line.w} height={1} fill={line.fill} />)}
      {(reduce || tick % 6 < 4) && <rect x={Math.min(cursor.x, 42)} y={cursor.y} width={1} height={1} fill={ACCENT} />}
      <rect x={43} y={16} width={1} height={1} fill={ACCENT} className="animate-pulse" />
      <rect x={32} y={19} width={4} height={2} fill={ROD} />
      <rect x={28} y={21} width={12} height={1} fill={ROD} />

      <rect x={48} y={19} width={15} height={3} fill={INK} />
      <rect x={49} y={20} width={13} height={2} fill={BODY} />
      {[50, 52, 54, 56, 58, 60].map((x) => (
        <rect key={x} x={x} y={20} width={1} height={1} fill={INK} opacity={!reduce && typed < TYPED && (tick + x) % 6 === 0 ? 1 : 0.45} />
      ))}

      <rect x={64} y={20} width={3} height={2} fill={ROD} />
      <rect x={65} y={20} width={1} height={1} fill={ACCENT} />

      <rect x={62} y={7} width={5} height={2} fill={ACCENT} />
      <rect x={63} y={6} width={3} height={1} fill={ACCENT} />
      <rect x={67} y={9} width={1} height={1} fill={ROD} />
      <rect x={68} y={10} width={1} height={1} fill={ROD} />
      <rect x={69} y={11} width={1} height={10} fill={ROD} />
      <rect x={67} y={21} width={5} height={1} fill={ROD} />

      <rect x={0} y={22} width={W} height={1} fill={ROD} />
      {Array.from({ length: W / 2 }, (_, i) => (
        <rect key={`d${i}`} x={i * 2} y={23} width={1} height={1} fill={ROD} opacity={0.3} />
      ))}
    </svg>
  )
}

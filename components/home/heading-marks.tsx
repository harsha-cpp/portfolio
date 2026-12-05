"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
}

const PIXEL = 6
const GAP = 1

export function PixelNumeral({ value, label, total }: { value: string; label: string; total: number }) {
  const reduce = useReducedMotion()
  const [scattered, setScattered] = useState(false)

  const pixels = useMemo(() => {
    let seed = Number(value) * 977 + 13
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    return value.split("").flatMap((ch, d) =>
      (GLYPHS[ch] ?? GLYPHS["0"]).flatMap((row, y) =>
        row.split("").flatMap((bit, x) =>
          bit === "1"
            ? [{ key: `${d}-${x}-${y}`, left: d * (5 * (PIXEL + GAP) + 8) + x * (PIXEL + GAP), top: y * (PIXEL + GAP), dx: (rand() - 0.5) * 70, dy: (rand() - 0.5) * 50, alt: rand() < 0.3 }]
            : [],
        ),
      ),
    )
  }, [value])

  const width = value.length * 5 * (PIXEL + GAP) + (value.length - 1) * 8
  const height = 7 * (PIXEL + GAP)

  return (
    <div className="flex items-end gap-4">
      <div
        aria-hidden="true"
        className="relative cursor-crosshair"
        style={{ width, height }}
        onPointerEnter={() => !reduce && setScattered(true)}
        onPointerLeave={() => setScattered(false)}
      >
        {pixels.map((p) => (
          <motion.span
            key={p.key}
            className={cn("absolute", scattered && p.alt ? "bg-foreground" : "bg-primary")}
            style={{ left: p.left, top: p.top, width: PIXEL, height: PIXEL }}
            animate={scattered ? { x: p.dx, y: p.dy } : { x: 0, y: 0 }}
            transition={{ type: "spring", stiffness: scattered ? 260 : 180, damping: scattered ? 14 : 18 }}
          />
        ))}
      </div>
      <div className="pb-0.5">
        <p className="eyebrow text-foreground">{label}</p>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
          section {value} of {String(total).padStart(2, "0")}
        </p>
      </div>
    </div>
  )
}

const TRACK_CELLS = 48

export function ProgressTrack({ index, label, sectionId }: { index: string; label: string; sectionId: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = document.getElementById(sectionId)
    if (!section) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const p = atPageEnd && rect.top < window.innerHeight ? 1 : (window.innerHeight * 0.6 - rect.top) / rect.height
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [sectionId])

  const filled = Math.round(progress * TRACK_CELLS)

  return (
    <div className="flex items-center gap-3">
      <p className="eyebrow shrink-0">
        <span className="text-primary">{index}</span>
        <span className="ml-3">{label}</span>
      </p>
      <div aria-hidden="true" className="flex flex-1 gap-[2px]">
        {Array.from({ length: TRACK_CELLS }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 transition-colors duration-150", i < filled ? "bg-primary" : "bg-foreground/10")} />
        ))}
      </div>
      <span aria-hidden="true" className="w-9 shrink-0 text-right font-mono text-[11px] tabular-nums text-muted-foreground">
        {Math.round(progress * 100)}%
      </span>
    </div>
  )
}

function DitherBand({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const BAYER = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ]
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.scale(dpr, dpr)
      ctx.fillStyle = getComputedStyle(canvas).color
      const step = 3
      for (let y = 0; y < height; y += step)
        for (let x = 0; x < width; x += step) {
          const density = (1 - x / width) * 16 * (0.35 + (y / height) * 0.65)
          if (density > BAYER[(y / step) % 4][(x / step) % 4]) ctx.fillRect(x, y, 2, 2)
        }
    }
    draw()
    const resize = new ResizeObserver(draw)
    resize.observe(canvas)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={cn("text-foreground", className)} />
}

export function WindowTab({ index, label }: { index: string; label: string }) {
  return (
    <div>
      <div className="flex items-end">
        <p className="eyebrow bg-foreground px-4 pb-[7px] pt-2 text-background [clip-path:polygon(4px_0,calc(100%-4px)_0,calc(100%-4px)_4px,100%_4px,100%_100%,0_100%,0_4px,4px_4px)]">
          <span className="text-primary brightness-125">{index}</span>
          <span className="ml-3">{label}</span>
        </p>
        <DitherBand className="h-6 min-w-0 flex-1" />
      </div>
      <div aria-hidden="true" className="h-[3px] bg-foreground" />
    </div>
  )
}

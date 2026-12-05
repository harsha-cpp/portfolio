"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type Mode = "life" | "rain" | "sign"

const CELL = 8
const GAP = 1

const GLYPHS: Record<string, string[]> = {
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
}
const SIGN = "HARSHA"

type Particle = { hx: number; hy: number; x: number; y: number; vx: number; vy: number }

function readColor(probe: HTMLElement, value: string) {
  probe.style.color = value
  const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g)
  return m ? m.slice(0, 3).join(",") : "0,0,0"
}

export default function PixelField({ mode, className }: { mode: Mode; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const probe = document.createElement("span")
    probe.style.display = "none"
    document.body.appendChild(probe)

    let ink = "0,0,0"
    let accent = "220,70,40"
    const readTheme = () => {
      ink = readColor(probe, "hsl(var(--foreground))")
      accent = readColor(probe, "hsl(var(--primary))")
    }
    readTheme()

    let cols = 0
    let rows = 0
    let grid = new Uint8Array(0)
    let age = new Uint16Array(0)
    let drops: { y: number; speed: number; len: number }[] = []
    let particles: Particle[] = []
    let sparkles: { x: number; y: number; t: number }[] = []
    let pointer = { x: -999, y: -999 }

    const buildSign = () => {
      const glyphW = SIGN.length * 6 - 1
      const scale = Math.max(1, Math.min(Math.floor((cols * 0.82) / glyphW), Math.floor((rows * 0.5) / 7)))
      const ox = Math.floor((cols - glyphW * scale) / 2)
      const oy = Math.min(rows - 7 * scale - 2, Math.floor(rows * 0.62 - (7 * scale) / 2))
      particles = []
      SIGN.split("").forEach((ch, i) => {
        GLYPHS[ch].forEach((line, gy) => {
          for (let gx = 0; gx < 5; gx++) {
            if (line[gx] !== "1") continue
            for (let sy = 0; sy < scale; sy++) {
              for (let sx = 0; sx < scale; sx++) {
                const hx = ox + (i * 6 + gx) * scale + sx
                const hy = oy + gy * scale + sy
                particles.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 })
              }
            }
          }
        })
      })
      sparkles = []
    }

    const seedLife = (density = 0.16) => {
      for (let i = 0; i < grid.length; i++) {
        grid[i] = Math.random() < density ? 1 : 0
        age[i] = grid[i] ? 1 : 0
      }
    }

    const newDrop = (top = false) => ({
      y: top ? -Math.random() * rows : Math.random() * rows,
      speed: 0.18 + Math.random() * 0.5,
      len: 3 + Math.floor(Math.random() * 9),
    })

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.max(1, Math.floor(width / CELL))
      rows = Math.max(1, Math.floor(height / CELL))
      grid = new Uint8Array(cols * rows)
      age = new Uint16Array(cols * rows)
      if (mode === "life") seedLife()
      if (mode === "sign") buildSign()
      drops = Array.from({ length: cols }, () => newDrop())
      draw()
    }

    const cell = (x: number, y: number, rgb: string, a: number) => {
      ctx.fillStyle = `rgba(${rgb},${a})`
      ctx.fillRect(x * CELL, y * CELL, CELL - GAP, CELL - GAP)
    }

    const stepLife = () => {
      const next = new Uint8Array(grid.length)
      let alive = 0
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let n = 0
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dy) continue
              const xx = (x + dx + cols) % cols
              const yy = (y + dy + rows) % rows
              n += grid[yy * cols + xx]
            }
          }
          const i = y * cols + x
          const on = grid[i] ? n === 2 || n === 3 : n === 3
          next[i] = on ? 1 : 0
          age[i] = on ? Math.min(age[i] + 1, 999) : 0
          alive += next[i]
        }
      }
      grid = next
      if (alive < grid.length * 0.035) seedLife(0.12)
    }

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) cell(x, y, ink, 0.035)
      }
      if (mode === "life") {
        for (let i = 0; i < grid.length; i++) {
          if (!grid[i]) continue
          const x = i % cols
          const y = (i / cols) | 0
          if (age[i] <= 1) cell(x, y, accent, 0.85)
          else cell(x, y, ink, Math.max(0.14, 0.42 - age[i] * 0.02))
        }
      } else if (mode === "sign") {
        sparkles.forEach((sp) => cell(sp.x, sp.y, sp.t > 0.7 ? accent : ink, Math.sin(sp.t * Math.PI) * 0.5))
        particles.forEach((pt) => {
          const off = Math.abs(pt.x - pt.hx) + Math.abs(pt.y - pt.hy)
          cell(Math.round(pt.x), Math.round(pt.y), off > 0.6 ? accent : ink, off > 0.6 ? 0.9 : 0.78)
        })
      } else {
        drops.forEach((d, x) => {
          const head = Math.floor(d.y)
          for (let k = 0; k < d.len; k++) {
            const y = head - k
            if (y < 0 || y >= rows) continue
            if (k === 0) cell(x, y, accent, 0.9)
            else cell(x, y, ink, 0.32 * (1 - k / d.len))
          }
        })
      }
    }

    const stepRain = () => {
      drops.forEach((d, x) => {
        d.y += d.speed
        if (d.y - d.len > rows) drops[x] = newDrop(true)
      })
    }

    const stepSign = () => {
      const R = 7
      for (const pt of particles) {
        let fx = (pt.hx - pt.x) * 0.09
        let fy = (pt.hy - pt.y) * 0.09
        const dx = pt.x - pointer.x
        const dy = pt.y - pointer.y
        const d = Math.hypot(dx, dy)
        if (d < R && d > 0.001) {
          const push = ((R - d) / R) * 1.6
          fx += (dx / d) * push
          fy += (dy / d) * push
        }
        pt.vx = (pt.vx + fx) * 0.8
        pt.vy = (pt.vy + fy) * 0.8
        pt.x += pt.vx
        pt.y += pt.vy
      }
      sparkles = sparkles.filter((sp) => (sp.t += 0.04) < 1)
      if (sparkles.length < cols / 3 && Math.random() < 0.5) {
        sparkles.push({ x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows), t: 0 })
      }
    }

    let raf = 0
    let last = 0
    const interval = mode === "life" ? 150 : mode === "sign" ? 33 : 50
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (document.hidden || t - last < interval) return
      last = t
      if (mode === "life") stepLife()
      else if (mode === "sign") stepSign()
      else stepRain()
      draw()
    }

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      if (mode === "sign") {
        pointer = { x: (e.clientX - r.left) / CELL, y: (e.clientY - r.top) / CELL }
        return
      }
      if (mode !== "life") return
      const cx = Math.floor((e.clientX - r.left) / CELL)
      const cy = Math.floor((e.clientY - r.top) / CELL)
      for (const [dx, dy] of [[0, -1], [1, 0], [-1, 1], [0, 1], [1, 1]]) {
        const x = cx + dx
        const y = cy + dy
        if (x >= 0 && y >= 0 && x < cols && y < rows) {
          grid[y * cols + x] = 1
          age[y * cols + x] = 1
        }
      }
      if (reduce) draw()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const mo = new MutationObserver(() => {
      readTheme()
      draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    const onLeave = () => {
      pointer = { x: -999, y: -999 }
    }
    canvas.addEventListener("pointermove", onPointer)
    canvas.addEventListener("pointerleave", onLeave)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      canvas.removeEventListener("pointermove", onPointer)
      canvas.removeEventListener("pointerleave", onLeave)
      probe.remove()
    }
  }, [mode])

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block h-full w-full", className)} />
}

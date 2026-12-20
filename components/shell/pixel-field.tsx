"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type Mode = "life" | "rain" | "sign"

const CELL = 8
const GAP = 1
const LIFE_STEP = 170
const SIGN_STEP = 33
const FADE_MS = 110

const GLYPHS: Record<string, string[]> = {
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
}
const SIGN = "HARSHA"

type Particle = { hx: number; hy: number; x: number; y: number; px: number; py: number; vx: number; vy: number }

function readColor(probe: HTMLElement, value: string) {
  probe.style.color = value
  const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g)
  return m ? `rgb(${m.slice(0, 3).join(",")})` : "rgb(0,0,0)"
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

    let ink = "rgb(0,0,0)"
    let accent = "rgb(220,70,40)"
    const readTheme = () => {
      ink = readColor(probe, "hsl(var(--foreground))")
      accent = readColor(probe, "hsl(var(--primary))")
    }
    readTheme()

    const backdrop = document.createElement("canvas")
    let width = 0
    let height = 0
    let dpr = 1
    let cols = 0
    let rows = 0
    let grid = new Uint8Array(0)
    let age = new Uint16Array(0)
    let inkAlpha = new Float32Array(0)
    let accentAlpha = new Float32Array(0)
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
                particles.push({ hx, hy, x: hx, y: hy, px: hx, py: hy, vx: 0, vy: 0 })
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
      speed: (0.18 + Math.random() * 0.5) / 50,
      len: 3 + Math.floor(Math.random() * 9),
    })

    const paintBackdrop = () => {
      backdrop.width = canvas.width
      backdrop.height = canvas.height
      const b = backdrop.getContext("2d")
      if (!b) return
      b.setTransform(dpr, 0, 0, dpr, 0, 0)
      b.fillStyle = ink
      b.globalAlpha = 0.035
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) b.fillRect(x * CELL, y * CELL, CELL - GAP, CELL - GAP)
      }
    }

    const lifeTargets = (i: number) => {
      if (!grid[i]) return [0, 0]
      return age[i] <= 1 ? [0, 0.85] : [Math.max(0.14, 0.42 - age[i] * 0.02), 0]
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.max(1, Math.floor(width / CELL))
      rows = Math.max(1, Math.floor(height / CELL))
      grid = new Uint8Array(cols * rows)
      age = new Uint16Array(cols * rows)
      inkAlpha = new Float32Array(cols * rows)
      accentAlpha = new Float32Array(cols * rows)
      if (mode === "life") {
        seedLife()
        for (let i = 0; i < grid.length; i++) [inkAlpha[i], accentAlpha[i]] = lifeTargets(i)
      }
      if (mode === "sign") buildSign()
      drops = Array.from({ length: cols }, () => newDrop())
      paintBackdrop()
      draw(1)
    }

    const cell = (x: number, y: number, a: number) => {
      if (a <= 0.004) return
      ctx.globalAlpha = a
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

    const fadeLife = (dt: number) => {
      const k = 1 - Math.exp(-dt / FADE_MS)
      for (let i = 0; i < grid.length; i++) {
        const fresh = grid[i] && age[i] <= 1
        const ti = grid[i] && !fresh ? Math.max(0.14, 0.42 - age[i] * 0.02) : 0
        const ta = fresh ? 0.85 : 0
        inkAlpha[i] += (ti - inkAlpha[i]) * k
        accentAlpha[i] += (ta - accentAlpha[i]) * k
      }
    }

    const stepRain = (dt: number) => {
      drops.forEach((d, x) => {
        d.y += d.speed * dt
        if (d.y - d.len > rows) drops[x] = newDrop(true)
      })
    }

    const stepSign = () => {
      const R = 7
      for (const pt of particles) {
        pt.px = pt.x
        pt.py = pt.y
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

    const draw = (blend: number) => {
      if (!backdrop.width || !backdrop.height) return
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, width, height)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(backdrop, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (mode === "life") {
        ctx.fillStyle = ink
        for (let i = 0; i < grid.length; i++) cell(i % cols, (i / cols) | 0, inkAlpha[i])
        ctx.fillStyle = accent
        for (let i = 0; i < grid.length; i++) cell(i % cols, (i / cols) | 0, accentAlpha[i])
      } else if (mode === "sign") {
        for (const sp of sparkles) {
          ctx.fillStyle = sp.t > 0.7 ? accent : ink
          cell(sp.x, sp.y, Math.sin(sp.t * Math.PI) * 0.5)
        }
        for (const pt of particles) {
          const x = pt.px + (pt.x - pt.px) * blend
          const y = pt.py + (pt.y - pt.py) * blend
          const off = Math.abs(x - pt.hx) + Math.abs(y - pt.hy)
          ctx.fillStyle = off > 0.6 ? accent : ink
          if (off < 0.05) cell(pt.hx, pt.hy, 0.78)
          else cell(x, y, off > 0.6 ? 0.9 : 0.78)
        }
      } else {
        drops.forEach((d, x) => {
          const top = Math.max(0, Math.ceil(d.y - d.len))
          const bottom = Math.min(rows - 1, Math.floor(d.y) + 1)
          for (let y = top; y <= bottom; y++) {
            const dist = d.y - y
            if (dist > 0) {
              ctx.fillStyle = ink
              cell(x, y, 0.32 * Math.max(0, 1 - dist / d.len) * Math.min(1, dist))
            }
            ctx.fillStyle = accent
            cell(x, y, 0.9 * Math.max(0, 1 - Math.abs(dist)))
          }
        })
      }
      ctx.globalAlpha = 1
    }

    let raf = 0
    let last = 0
    let acc = 0
    let visible = true
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      const dt = last ? Math.min(t - last, 100) : 16
      last = t
      if (document.hidden || !visible) return
      if (mode === "life") {
        acc += dt
        if (acc >= LIFE_STEP) {
          acc %= LIFE_STEP
          stepLife()
        }
        fadeLife(dt)
        draw(1)
      } else if (mode === "sign") {
        acc += dt
        while (acc >= SIGN_STEP) {
          acc -= SIGN_STEP
          stepSign()
        }
        draw(acc / SIGN_STEP)
      } else {
        stepRain(dt)
        draw(1)
      }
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
      if (reduce) {
        for (let i = 0; i < grid.length; i++) [inkAlpha[i], accentAlpha[i]] = lifeTargets(i)
        draw(1)
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)
    const mo = new MutationObserver(() => {
      readTheme()
      paintBackdrop()
      draw(1)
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
      io.disconnect()
      mo.disconnect()
      canvas.removeEventListener("pointermove", onPointer)
      canvas.removeEventListener("pointerleave", onLeave)
      probe.remove()
    }
  }, [mode])

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block h-full w-full", className)} />
}

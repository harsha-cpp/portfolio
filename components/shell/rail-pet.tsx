"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, animate, motion, useAnimationControls, useMotionValue, useReducedMotion } from "framer-motion"
import { DESK_SPOTS, DESK_TYPING_EVENT } from "@/components/home/desk-scene"
import useActiveSection from "@/components/shell/use-active-section"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"
import { RADIO_EVENT } from "@/components/shell/site-radio"
import { cn } from "@/lib/utils"

import {
  BUMP_LINES,
  CATCH_LINES,
  DESIGN_LINES,
  DESIGN_TEASE_LINES,
  DESIGN_WAKE_LINES,
  DESK_LINES,
  DIALOGUES,
  FRIEND_LINES,
  FRIENDSHIP_LEVELS,
  GO_LINES,
  GO_TEASE_LINES,
  GO_WAKE_LINES,
  GOPHER,
  LEVEL_UP,
  TOFU,
  type Persona,
  type PetId,
} from "@/components/shell/rail-pet-lines"

const BODY = [
  "..#......#..",
  ".###....###.",
  ".##########.",
  "############",
  "############",
  "############",
  "############",
  "############",
  ".##########.",
  "..##.##.##..",
]

const GOPHER_PALETTE: Record<string, string> = {
  B: "#5fc9e2",
  D: "#3aa6c2",
  M: "#f2d3a8",
  K: "#121110",
  T: "#fffdf7",
}

const GOPHER_BODY = [
  ".BB......BB.",
  ".BDBBBBBBDB.",
  ".BBBBBBBBBB.",
  "BBBBBBBBBBBB",
  "BBBBBBBBBBBB",
  "BBBBBMMBBBBB",
  "BBBBMKKMBBBB",
  "DBBBMMMMBBBD",
  "MBBBBTTBBBBM",
  "BBBBBBBBBBBB",
  ".BBBBBBBBBB.",
  ".DBBBBBBBBD.",
  "..MM....MM..",
]

type Hat = "santa" | "party" | "witch"

const HATS: Record<Hat, { rows: string[]; palette: Record<string, string> }> = {
  santa: {
    rows: [".......WW", "......RWW", "....RRRR.", "..RRRRRR.", ".WWWWWWWW"],
    palette: { R: "#d62f2f", W: "#fffdf7" },
  },
  party: {
    rows: ["..Y..", "..P..", ".PYP.", ".YPY.", "PYPYP", "YPYPY"],
    palette: { Y: "#f2c230", P: "#7b5cd6" },
  },
  witch: {
    rows: ["....KK...", "...KKK...", "...KKKK..", "..PPPPP..", "KKKKKKKKK"],
    palette: { K: "#1d1a17", P: "#7b5cd6" },
  },
}

const HAT_SPOT: Record<PetId, Record<Hat, { x: number; y: number }>> = {
  tofu: { santa: { x: 1.5, y: -2 }, party: { x: 3.5, y: -3 }, witch: { x: 1.5, y: -2 } },
  gopher: { santa: { x: 1.5, y: -3 }, party: { x: 3.5, y: -4 }, witch: { x: 1.5, y: -3 } },
}

function seasonHat(now = new Date()): Hat | null {
  const month = now.getMonth()
  const day = now.getDate()
  if (month === 11) return "santa"
  if (month === 0 && day <= 3) return "party"
  if (month === 9 && day >= 25) return "witch"
  return null
}

function HatSprite({ id, hat, size }: { id: PetId; hat: Hat; size: number }) {
  const { rows, palette } = HATS[hat]
  const spot = HAT_SPOT[id][hat]
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      width={rows[0].length * size}
      height={rows.length * size}
      shapeRendering="crispEdges"
      className="pointer-events-none absolute"
      style={{ left: spot.x * size, top: spot.y * size }}
    >
      {rows.flatMap((row, y) =>
        row.split("").map((key, x) => (palette[key] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette[key]} /> : null)),
      )}
    </svg>
  )
}

const FOODS = [
  { name: "cookie", fill: 1, rows: [".###.", "#####", "##.##", "#####", ".###."] },
  { name: "berry", fill: 1, rows: ["...#.", "..#..", ".###.", "#####", ".###."] },
  { name: "cake", fill: 2, rows: ["..#..", ".###.", "#####", ".....", "#####"] },
]

const EYE_WHITE = "hsl(42 30% 96%)"
const EYE_INK = "#121110"

const MAX_STAT = 5
const DECAY_MS = 15 * 60 * 1000
const IDLE_SLEEP_MS = 120_000
const SPEAK_EVENT = "rail-pet:speak"

type Saved = {
  name: string
  fullness: number
  joy: number
  at: number
  hushed: boolean
  x: number
  y: number
  fed: number
  pets: number
  visits: number
}

const freshSaved = (name: string): Saved => ({ name, fullness: 2, joy: 3, at: 0, hushed: false, x: 0, y: 0, fed: 0, pets: 0, visits: 0 })

function readSaved(persona: Persona): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(persona.storeKey) ?? "null") as Partial<Saved> | null
    if (raw && typeof raw === "object") {
      const num = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback)
      return {
        name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 12) : persona.defaultName,
        fullness: Math.min(MAX_STAT, Math.max(0, num(raw.fullness, 2))),
        joy: Math.min(MAX_STAT, Math.max(0, num(raw.joy, 3))),
        at: num(raw.at, Date.now()),
        hushed: Boolean(raw.hushed),
        x: num(raw.x, 0),
        y: num(raw.y, 0),
        fed: num(raw.fed, 0),
        pets: num(raw.pets, 0),
        visits: num(raw.visits, 0),
      }
    }
  } catch {}
  return { ...freshSaved(persona.defaultName), at: Date.now() }
}

function writeSaved(persona: Persona, saved: Saved) {
  try {
    localStorage.setItem(persona.storeKey, JSON.stringify(saved))
  } catch {}
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

const told: Record<string, { quip: number; fact: number }> = {}

function PixelGrid({ rows, size, className }: { rows: string[]; size: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      width={rows[0].length * size}
      height={rows.length * size}
      shapeRendering="crispEdges"
      className={className}
    >
      {rows.flatMap((row, y) =>
        row.split("").map((bit, x) => (bit === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
      )}
    </svg>
  )
}

type Eyes = "open" | "closed" | "droopy"
type SpriteProps = { look: { x: number; y: number }; eyes: Eyes; mouthOpen: boolean; size?: number }

function TofuSprite({ look, eyes, mouthOpen, size = 4 }: SpriteProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 10" width={12 * size} height={10 * size} shapeRendering="crispEdges" className="block text-primary">
      {BODY.flatMap((row, y) =>
        row.split("").map((bit, x) => (bit === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
      )}
      {[2, 8].map((ex) =>
        eyes === "closed" ? (
          <rect key={ex} x={ex} y={5} width={2} height={1} fill={EYE_INK} />
        ) : (
          <g key={ex}>
            <rect x={ex} y={eyes === "droopy" ? 5 : 4} width={2} height={eyes === "droopy" ? 1 : 2} fill={EYE_WHITE} />
            <rect x={ex + look.x} y={eyes === "droopy" ? 5 : 4 + look.y} width={1} height={1} fill={EYE_INK} />
          </g>
        ),
      )}
      <rect x={1} y={6} width={1} height={1} fill={EYE_WHITE} opacity={0.35} />
      <rect x={10} y={6} width={1} height={1} fill={EYE_WHITE} opacity={0.35} />
      <rect x={5} y={7} width={2} height={mouthOpen ? 2 : 1} fill={EYE_INK} />
    </svg>
  )
}

function GopherSprite({ look, eyes, mouthOpen, size = 4 }: SpriteProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 13" width={12 * size} height={13 * size} shapeRendering="crispEdges" className="block">
      {GOPHER_BODY.flatMap((row, y) =>
        row.split("").map((key, x) =>
          GOPHER_PALETTE[key] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={GOPHER_PALETTE[key]} /> : null,
        ),
      )}
      {[1, 8].map((ex) =>
        eyes === "closed" ? (
          <rect key={ex} x={ex} y={4} width={3} height={1} fill={EYE_INK} />
        ) : (
          <g key={ex}>
            <rect x={ex} y={eyes === "droopy" ? 4 : 3} width={3} height={eyes === "droopy" ? 2 : 3} fill={EYE_WHITE} />
            <rect x={ex + 1 + look.x} y={eyes === "droopy" ? 5 : 4 + look.y} width={1} height={1} fill={EYE_INK} />
          </g>
        ),
      )}
      {mouthOpen && <rect x={5} y={7} width={2} height={1} fill={EYE_INK} />}
    </svg>
  )
}

function PetSprite({ id, ...props }: SpriteProps & { id: PetId }) {
  return id === "gopher" ? <GopherSprite {...props} /> : <TofuSprite {...props} />
}

type Trick = "jump" | "double" | "spin" | "wiggle" | "flip"
const TRICKS: Trick[] = ["jump", "double", "spin", "wiggle", "flip"]

type PetEvent =
  | { type: "petted" | "tickled" | "fed" | "grab" | "drop" | "nap" | "wake" | "idle" | "home" }
  | { type: "trick"; kind: Trick }
  | { type: "handoff"; key: string; delay: number }
  | { type: "global"; kind: string }

type PetLink = {
  onEvent: (id: PetId, event: PetEvent) => boolean
  friendName: () => string
}

function useRailPet(section: string | null, pathname: string, persona: Persona, link?: PetLink) {
  const reduce = useReducedMotion()
  const hop = useAnimationControls()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spriteRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<number[]>([])
  const savedRef = useRef<Saved>(freshSaved(persona.defaultName))
  const asleepRef = useRef<false | "auto" | "manual">(false)
  const lastActive = useRef(0)
  const talking = useRef(false)
  const moves = useRef<number[]>([])
  const petTimes = useRef<number[]>([])
  const dragged = useRef(false)
  const linkRef = useRef(link)
  linkRef.current = link
  const L = persona.lines

  const [saved, setSaved] = useState<Saved>(() => freshSaved(persona.defaultName))
  const [ready, setReady] = useState(false)
  const [line, setLine] = useState("")
  const [typed, setTyped] = useState(0)
  const [dismissed, setDismissed] = useState(false)
  const [place, setPlace] = useState({ below: true, right: true })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuOpenRef = useRef(false)
  menuOpenRef.current = menuOpen
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [happy, setHappy] = useState(false)
  const [asleep, setAsleep] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [chewing, setChewing] = useState(false)
  const [chewFrame, setChewFrame] = useState(false)
  const [food, setFood] = useState<number | null>(null)
  const [hearts, setHearts] = useState<number[]>([])

  const scripts = persona.scripts
  const key = pathname === "/" ? (section ?? "home") : (Object.keys(scripts).find((k) => k.startsWith("/") && pathname.startsWith(k)) ?? "elsewhere")
  const keyRef = useRef(key)
  keyRef.current = key

  const emit = useCallback((event: PetEvent) => linkRef.current?.onEvent(persona.id, event) ?? false, [persona.id])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
    return id
  }, [])

  const update = useCallback(
    (patch: Partial<Saved>) => {
      savedRef.current = { ...savedRef.current, ...patch }
      writeSaved(persona, savedRef.current)
      setSaved(savedRef.current)
    },
    [persona],
  )

  const measure = useCallback(() => {
    const rect = spriteRef.current?.getBoundingClientRect()
    if (!rect) return
    const bounds = spriteRef.current?.closest("aside")?.getBoundingClientRect() ?? { top: 0, bottom: window.innerHeight, left: 0, width: window.innerWidth }
    setPlace({
      below: rect.top - 130 < bounds.top || (!menuOpenRef.current && rect.bottom + 130 < bounds.bottom - 64),
      right: rect.left + rect.width / 2 > bounds.left + bounds.width / 2,
    })
  }, [])

  const say = useCallback(
    (text: string) => {
      measure()
      setLine(text.replace("{name}", savedRef.current.name).replace("{friend}", linkRef.current?.friendName() ?? "a friend"))
      setTyped(0)
      setDismissed(false)
      window.dispatchEvent(new CustomEvent(SPEAK_EVENT, { detail: persona.id }))
    },
    [measure, persona.id],
  )

  const nextFact = useCallback(
    (k: string) => {
      const script = scripts[k] ?? scripts.elsewhere
      const seen = (told[`${persona.id}:${k}`] ??= { quip: 0, fact: 0 })
      if (seen.fact >= script.facts.length) return null
      return script.facts[seen.fact++]
    },
    [persona.id, scripts],
  )

  const trick = useCallback(
    (kind: Trick = pick(TRICKS)) => {
      if (reduce) return
      const reset = () => hop.set({ rotate: 0, y: 0, scaleX: 1 })
      if (kind === "jump") hop.start({ y: [0, -18, 0], transition: { duration: 0.4, ease: "easeOut" } }).then(reset)
      if (kind === "double") hop.start({ y: [0, -16, 0, -9, 0], transition: { duration: 0.6, ease: "easeOut" } }).then(reset)
      if (kind === "spin") hop.start({ y: [0, -14, 0], rotate: [0, 360], transition: { duration: 0.55, ease: "easeInOut" } }).then(reset)
      if (kind === "wiggle") hop.start({ rotate: [0, -14, 14, -9, 9, 0], transition: { duration: 0.5 } }).then(reset)
      if (kind === "flip") hop.start({ y: [0, -20, 0], scaleX: [1, -1, 1], transition: { duration: 0.5, ease: "easeOut" } }).then(reset)
    },
    [hop, reduce],
  )

  const cheer = useCallback(() => {
    setHappy(true)
    setHearts((h) => [...h, Date.now() + Math.random()])
    later(() => setHappy(false), 1100)
  }, [later])

  const sleep = useCallback(
    (kind: "auto" | "manual") => {
      asleepRef.current = kind
      setAsleep(true)
      emit({ type: "nap" })
    },
    [emit],
  )

  const wake = useCallback(
    (quiet = false) => {
      if (!asleepRef.current) return false
      asleepRef.current = false
      setAsleep(false)
      lastActive.current = Date.now()
      if (!quiet) {
        say(pick(L.wake))
        emit({ type: "wake" })
      }
      return true
    },
    [say, emit, L],
  )

  useEffect(() => {
    const onSpeak = (e: Event) => {
      if ((e as CustomEvent<PetId>).detail !== persona.id) setDismissed(true)
    }
    window.addEventListener(SPEAK_EVENT, onSpeak)
    return () => window.removeEventListener(SPEAK_EVENT, onSpeak)
  }, [persona.id])

  useEffect(() => {
    const stored = readSaved(persona)
    const steps = Math.floor((Date.now() - stored.at) / DECAY_MS)
    let firstOfSession = false
    try {
      firstOfSession = !sessionStorage.getItem(persona.sessionKey)
      sessionStorage.setItem(persona.sessionKey, "1")
    } catch {}
    savedRef.current = {
      ...stored,
      fullness: Math.max(0, stored.fullness - steps),
      joy: Math.max(0, stored.joy - steps),
      at: steps > 0 ? Date.now() : stored.at,
      visits: stored.visits + (firstOfSession ? 1 : 0),
    }
    writeSaved(persona, savedRef.current)
    setSaved(savedRef.current)
    x.set(stored.x)
    y.set(stored.y)
    lastActive.current = Date.now()
    setReady(true)

    const frame = requestAnimationFrame(() => {
      const rect = spriteRef.current?.getBoundingClientRect()
      const bounds = spriteRef.current?.closest("aside")?.getBoundingClientRect()
      if (!rect || !bounds) return
      const slack = 32
      const inside =
        rect.left >= bounds.left - slack && rect.right <= bounds.right + slack && rect.top >= bounds.top - slack && rect.bottom <= bounds.bottom + slack
      if (!inside) {
        x.set(0)
        y.set(0)
        update({ x: 0, y: 0 })
      }
    })

    const tick = window.setInterval(() => {
      const current = savedRef.current
      if (Date.now() - current.at < DECAY_MS) return
      const fullness = Math.max(0, current.fullness - 1)
      update({ fullness, joy: Math.max(0, current.joy - 1), at: Date.now() })
      if (fullness === 0 && current.fullness > 0 && !asleepRef.current) say(pick(L.hungry))
    }, 60_000)

    const idle = window.setInterval(() => {
      if (document.hidden || asleepRef.current) return
      if (Date.now() - lastActive.current > IDLE_SLEEP_MS) return sleep("auto")
      if (talking.current || Math.random() > persona.chattiness) return
      if (emit({ type: "idle" })) return
      const fact = Math.random() < 0.4 ? nextFact(keyRef.current) : null
      if (fact) return say(fact)
      const hour = new Date().getHours()
      const timely =
        hour < 5 ? "It's very late. Shouldn't one of us be asleep?" : hour < 11 ? "Good morning. Have you eaten? Have I?" : hour >= 22 ? "Late night browsing. I approve." : null
      say(timely && Math.random() < 0.3 ? timely : pick(L.musings))
    }, 40_000)

    const pending = timers.current
    return () => {
      cancelAnimationFrame(frame)
      window.clearInterval(tick)
      window.clearInterval(idle)
      pending.forEach((id) => window.clearTimeout(id))
    }
  }, [say, sleep, update, emit, nextFact, x, y, persona, L])

  useEffect(() => {
    if (!ready || !persona.narrates) return
    const now = Date.now()
    moves.current = [...moves.current.filter((t) => now - t < 2500), now]
    const script = scripts[key] ?? scripts.elsewhere
    let factTimer = 0
    const quipTimer = window.setTimeout(() => {
      if (asleepRef.current) return
      if (moves.current.length >= 3) {
        moves.current = []
        return say(pick(L.fast))
      }
      const seen = (told[`${persona.id}:${key}`] ??= { quip: 0, fact: 0 })
      const returning = key === "home" && seen.quip === 0 && savedRef.current.visits > 1
      const quip = returning ? "You came back! We kept your spot warm." : script.quips[seen.quip % script.quips.length]
      seen.quip++
      say(quip)
      const delay = 2800 + quip.length * 55
      if (emit({ type: "handoff", key, delay })) return
      factTimer = window.setTimeout(() => {
        if (asleepRef.current) return
        const fact = nextFact(key)
        if (fact) say(fact)
      }, delay)
    }, 350)
    return () => {
      window.clearTimeout(quipTimer)
      window.clearTimeout(factTimer)
    }
  }, [key, ready, say, nextFact, emit, persona.id, persona.narrates, scripts, L])

  useEffect(() => {
    if (typed >= line.length) {
      if (!line) return
      const hide = window.setTimeout(() => setDismissed(true), 3500 + line.length * 45)
      return () => window.clearTimeout(hide)
    }
    if (reduce) return setTyped(line.length)
    const id = window.setTimeout(() => setTyped((t) => t + 1), 16)
    return () => window.clearTimeout(id)
  }, [typed, line, reduce])

  useEffect(() => {
    let id = 0
    const schedule = () => {
      id = window.setTimeout(
        () => {
          setBlink(true)
          id = window.setTimeout(() => {
            setBlink(false)
            schedule()
          }, 130)
        },
        2400 + Math.random() * 2600,
      )
    }
    schedule()
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const active = () => {
      lastActive.current = Date.now()
      if (asleepRef.current === "auto") wake()
    }
    const onMove = (e: PointerEvent) => {
      active()
      const rect = spriteRef.current?.getBoundingClientRect()
      if (!rect) return
      const lx = e.clientX > rect.left + rect.width / 2 ? 1 : 0
      const ly = e.clientY > rect.top + rect.height / 2 ? 1 : 0
      setLook((prev) => (prev.x === lx && prev.y === ly ? prev : { x: lx, y: ly }))
    }
    const onPalette = () => {
      if (asleepRef.current || emit({ type: "global", kind: "palette" })) return
      say(pick(L.palette))
    }
    const onMusic = () => {
      if (asleepRef.current) return
      trick("wiggle")
      if (emit({ type: "global", kind: "music" })) return
      say(pick(L.music))
    }
    const theme = new MutationObserver(() => {
      if (asleepRef.current || emit({ type: "global", kind: "theme" })) return
      say(pick(document.documentElement.classList.contains("dark") ? L.dark : L.light))
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("keydown", active)
    window.addEventListener("scroll", active, { passive: true })
    window.addEventListener("resize", measure)
    window.addEventListener(OPEN_PALETTE_EVENT, onPalette)
    window.addEventListener(RADIO_EVENT, onMusic)
    return () => {
      theme.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("keydown", active)
      window.removeEventListener("scroll", active)
      window.removeEventListener("resize", measure)
      window.removeEventListener(OPEN_PALETTE_EVENT, onPalette)
      window.removeEventListener(RADIO_EVENT, onMusic)
    }
  }, [measure, say, trick, wake, emit, L])

  useEffect(() => {
    if (!chewing) return setChewFrame(false)
    const id = window.setInterval(() => setChewFrame((f) => !f), 150)
    return () => window.clearInterval(id)
  }, [chewing])

  const pet = () => {
    if (dragged.current) return
    if (wake()) return trick("jump")
    const now = Date.now()
    petTimes.current = [...petTimes.current.filter((t) => now - t < 3000), now]
    const pets = savedRef.current.pets + 1
    cheer()
    update({ pets, joy: Math.min(MAX_STAT, savedRef.current.joy + (pets % 3 === 0 ? 1 : 0)) })
    if (petTimes.current.length >= 5) {
      petTimes.current = []
      trick("wiggle")
      say(pick(L.tickle))
      return emit({ type: "tickled" })
    }
    trick()
    say(pick(L.pet))
    emit({ type: "petted" })
  }

  const swallow = (index: number) => {
    setFood(null)
    setChewing(true)
    later(() => {
      setChewing(false)
      update({ fullness: Math.min(MAX_STAT, savedRef.current.fullness + FOODS[index].fill), fed: savedRef.current.fed + 1, at: Date.now() })
      cheer()
      trick("jump")
      say(pick(L.fed))
      emit({ type: "fed" })
    }, 900)
  }

  const feed = (index: number) => {
    if (food !== null || chewing) return
    wake(true)
    if (savedRef.current.fullness >= MAX_STAT) return say(pick(L.full))
    setFood(index)
  }

  const play = () => {
    wake(true)
    if (savedRef.current.fullness === 0) return say(pick(L.tooHungry))
    const kind = pick<Trick>(["spin", "flip", "double"])
    trick(kind)
    cheer()
    update({ joy: Math.min(MAX_STAT, savedRef.current.joy + 1) })
    say(pick(L.play))
    emit({ type: "trick", kind })
  }

  const tell = () => {
    wake(true)
    say(nextFact(key) ?? pick(L.nothingNew))
  }

  const sayFact = useCallback(
    (k: string) => {
      if (asleepRef.current) return false
      const fact = nextFact(k)
      if (fact) say(fact)
      return Boolean(fact)
    },
    [nextFact, say],
  )

  const toggleNap = () => {
    if (asleepRef.current) return void wake()
    say(pick(L.nap))
    later(() => sleep("manual"), 1800)
  }

  const goHome = () => {
    emit({ type: "home" })
    x.set(0)
    y.set(0)
    update({ x: 0, y: 0 })
    wake(true)
    trick("jump")
    say(pick(L.home))
  }

  const moveTo = useCallback(
    (left: number, top: number, duration = 1.2) => {
      const rect = spriteRef.current?.getBoundingClientRect()
      if (!rect) return Promise.resolve()
      if (!reduce) hop.start({ y: [0, -5, 0, -5, 0, -5, 0], transition: { duration } })
      const time = reduce ? 0 : duration
      return Promise.all([
        animate(x, x.get() + left - rect.left, { duration: time, ease: "easeInOut" }),
        animate(y, y.get() + top - rect.top, { duration: time, ease: "easeInOut" }),
      ]).then(() => measure())
    },
    [hop, measure, reduce, x, y],
  )

  const returnHome = useCallback(
    (duration = 1.2) => {
      const time = reduce ? 0 : duration
      if (!reduce) hop.start({ y: [0, -5, 0, -5, 0, -5, 0], transition: { duration } })
      Promise.all([
        animate(x, savedRef.current.x, { duration: time, ease: "easeInOut" }),
        animate(y, savedRef.current.y, { duration: time, ease: "easeInOut" }),
      ]).then(() => measure())
    },
    [hop, measure, reduce, x, y],
  )

  const nudge = useCallback(
    (dx: number) => {
      if (!dx) return Promise.resolve()
      setLook({ x: dx > 0 ? 1 : 0, y: 1 })
      if (reduce) {
        x.set(x.get() + dx)
        return Promise.resolve()
      }
      const steps = Math.max(1, Math.round(Math.abs(dx) / 4))
      const duration = 0.12 + steps * 0.16
      hop.start({ y: [0, ...Array.from({ length: steps }, () => [-3, 0]).flat()], transition: { duration } })
      return animate(x, x.get() + dx, { duration, ease: "linear" }).then(() => measure())
    },
    [hop, measure, reduce, x],
  )

  const rename = (value: string) => {
    const name = value.trim().slice(0, 12) || persona.defaultName
    if (name === savedRef.current.name) return
    update({ name })
    say(pick(L.rename))
  }

  const onDragStart = () => {
    dragged.current = true
    setDragging(true)
    wake(true)
    say(pick(L.grab))
    emit({ type: "grab" })
  }

  const onDragEnd = () => {
    setDragging(false)
    update({ x: x.get(), y: y.get() })
    later(() => {
      dragged.current = false
      say(pick(L.drop))
      emit({ type: "drop" })
    }, 60)
  }

  const eyes: Eyes = asleep || blink || happy ? "closed" : saved.fullness === 0 && !chewing ? "droopy" : "open"
  const showBubble = ready && !saved.hushed && !dismissed && line.length > 0
  talking.current = showBubble

  const mood = asleep ? "asleep" : saved.fullness === 0 ? "hungry" : saved.joy === 0 ? "bored" : saved.joy >= 4 && saved.fullness >= 3 ? "happy" : "content"

  return {
    id: persona.id,
    saved,
    ready,
    line,
    typed,
    place,
    look,
    eyes,
    asleep,
    dragging,
    chewFrame,
    food,
    hearts,
    showBubble,
    mood,
    menuOpen,
    setMenuOpen,
    hop,
    x,
    y,
    spriteRef,
    reduce,
    setHearts,
    say,
    trick,
    cheer,
    sayFact,
    moveTo,
    returnHome,
    nudge,
    settle: () => update({ x: x.get(), y: y.get() }),
    offset: () => x.get() - savedRef.current.x,
    canWander: () => ready && !asleepRef.current && !talking.current && !dragged.current && !menuOpenRef.current,
    wakeUp: () => wake(true),
    addJoy: (n: number) => update({ joy: Math.min(MAX_STAT, savedRef.current.joy + n) }),
    isAsleep: () => Boolean(asleepRef.current),
    isTalking: () => talking.current,
    name: () => savedRef.current.name,
    pet,
    feed,
    swallow,
    play,
    tell,
    toggleNap,
    goHome,
    rename,
    onDragStart,
    onDragEnd,
    toggleHush: () => update({ hushed: !savedRef.current.hushed }),
  }
}

type Pet = ReturnType<typeof useRailPet>

const FRIENDSHIP_KEY = "rail-pets-friendship"

type Point = { x: number; y: number }
type Ball = { key: number; from: Point; to: Point; drop: boolean }

const levelOf = (points: number) => FRIENDSHIP_LEVELS.reduce((level, entry, i) => (points >= entry.at ? i : level), 0)

function pageStats() {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  const load = nav ? nav.loadEventEnd || nav.domContentLoadedEventEnd : 0
  if (!nav || !load) return null
  const server = nav.responseStart - nav.requestStart
  const fmt = (ms: number) => (ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`)
  return server > 0 ? `This page loaded in ${fmt(load)}. The server answered in ${fmt(server)}.` : `This page loaded in ${fmt(load)}.`
}

function usePetPair(section: string | null, pathname: string) {
  const pets = useRef<Partial<Record<PetId, Pet>>>({})
  const timers = useRef<number[]>([])
  const handoff = useRef(0)
  const chatting = useRef(false)
  const catching = useRef(false)
  const apart = useRef(false)
  const trip = useRef<{ cancel: () => void } | null>(null)
  const points = useRef(0)
  const lastGlobal = useRef<{ kind: string; at: number; speaker: PetId }>({ kind: "", at: 0, speaker: "tofu" })
  const [friendship, setFriendship] = useState(0)
  const [ball, setBall] = useState<Ball | null>(null)

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }, [])

  const fill = useCallback((text: string, who: PetId) => {
    const other = pets.current[who === "tofu" ? "gopher" : "tofu"]
    return text
      .replace("{friend}", other?.name() ?? "")
      .replace("{stats}", pageStats() ?? "")
      .replace("{level}", FRIENDSHIP_LEVELS[levelOf(points.current)].name)
  }, [])

  const runScript = useCallback(
    (lines: [PetId, string][]) => {
      chatting.current = true
      let at = 0
      lines.forEach(([who, text]) => {
        later(() => {
          const speaker = pets.current[who]
          if (speaker && !speaker.isAsleep()) speaker.say(fill(text, who))
        }, at)
        at += 1600 + text.length * 55
      })
      later(() => (chatting.current = false), at)
    },
    [fill, later],
  )

  const bond = useCallback(
    (n: number) => {
      const before = levelOf(points.current)
      points.current += n
      setFriendship(points.current)
      try {
        localStorage.setItem(FRIENDSHIP_KEY, String(points.current))
      } catch {}
      if (levelOf(points.current) > before) later(() => runScript(LEVEL_UP), 2600)
    },
    [later, runScript],
  )

  const goToDesk = useCallback(() => {
    const { tofu, gopher } = pets.current
    const svg = document.querySelector<SVGSVGElement>("aside [data-desk] svg")
    const desk = svg?.getBoundingClientRect()
    const g = gopher?.spriteRef.current?.getBoundingClientRect()
    const t = tofu?.spriteRef.current?.getBoundingClientRect()
    if (!tofu || !gopher || !desk?.width || !g || !t || trip.current || catching.current) return false
    if (tofu.isAsleep() || gopher.isAsleep()) return false
    const unit = desk.width / Number(svg?.dataset.cols ?? 72)
    const gopherRight = DESK_SPOTS.keyboard + g.width / unit / 2
    const lampLeft = DESK_SPOTS.lamp + Number(svg?.dataset.lamp ?? 0)
    const tofuWidth = t.width / unit
    const tofuSpot =
      gopherRight + tofuWidth + 1 <= lampLeft
        ? { x: Math.min(gopherRight + 1 + tofuWidth / 2, (gopherRight + lampLeft) / 2), y: DESK_SPOTS.surface, sink: 0 }
        : { x: DESK_SPOTS.monitor, y: 2, sink: 2 }
    let cancelled = false
    const typing = (on: boolean) => window.dispatchEvent(new CustomEvent(DESK_TYPING_EVENT, { detail: on }))
    trip.current = {
      cancel: () => {
        cancelled = true
        typing(false)
        trip.current = null
      },
    }
    runScript(DESK_LINES.start)
    Promise.all([
      gopher.moveTo(desk.left + DESK_SPOTS.keyboard * unit - g.width / 2, desk.top + DESK_SPOTS.surface * unit - g.height, 1.4),
      tofu.moveTo(desk.left + tofuSpot.x * unit - t.width / 2, desk.top + tofuSpot.y * unit - t.height + tofuSpot.sink, 1.4),
    ]).then(() => {
      if (cancelled) return
      typing(true)
      later(() => {
        if (cancelled) return
        typing(false)
        trip.current = null
        pets.current.gopher?.say(pick(DESK_LINES.done))
        bond(3)
        later(() => {
          pets.current.gopher?.returnHome()
          pets.current.tofu?.returnHome()
        }, 1600)
      }, 9000)
    })
    return true
  }, [bond, later, runScript])

  const playCatch = useCallback(
    (starterId: PetId) => {
      const starter = pets.current[starterId]
      const other = pets.current[starterId === "tofu" ? "gopher" : "tofu"]
      if (!starter || !other || catching.current) return
      starter.wakeUp()
      if (trip.current) return starter.say(pick(DESK_LINES.busy))
      if (other.isAsleep()) return starter.say(pick(CATCH_LINES.asleep).replace("{friend}", other.name()))
      catching.current = true
      starter.say(pick(CATCH_LINES.start).replace("{friend}", other.name()))
      const center = (pet: Pet): Point => {
        const r = pet.spriteRef.current?.getBoundingClientRect()
        return r ? { x: r.left + r.width / 2, y: r.top + r.height * 0.35 } : { x: 0, y: 0 }
      }
      const throws = 6
      const dropped = Math.random() < 0.15
      for (let i = 0; i < throws; i++) {
        later(() => {
          const from = i % 2 === 0 ? starter : other
          const to = i % 2 === 0 ? other : starter
          const drop = dropped && i === throws - 1
          setBall({ key: Date.now() + i, from: center(from), to: center(to), drop })
          later(() => (drop ? to.say(pick(CATCH_LINES.drop)) : to.trick("jump")), 560)
        }, 700 + i * 850)
      }
      later(() => {
        setBall(null)
        catching.current = false
        starter.cheer()
        other.cheer()
        starter.addJoy(1)
        other.addJoy(1)
        bond(5)
        later(() => other.say(pick(CATCH_LINES.end).replace("{friend}", starter.name())), dropped ? 1400 : 200)
      }, 700 + throws * 850)
    },
    [bond, later],
  )

  const lastBump = useRef(0)
  const spoken = useRef(0)

  useEffect(() => {
    const count = () => spoken.current++
    window.addEventListener(SPEAK_EVENT, count)
    return () => window.removeEventListener(SPEAK_EVENT, count)
  }, [])

  const bump = useCallback(
    (self: Pet, friend: Pet, side: number) => {
      const px = (self.spriteRef.current?.getBoundingClientRect().width ?? 48) / 12
      lastBump.current = Date.now()
      friend.trick("wiggle")
      const recoil = self.nudge(-side * px * 2)
      if (friend.isAsleep() || chatting.current) return recoil
      const [first, reply] = pick(BUMP_LINES[self.id])
      runScript([
        [self.id, first],
        [friend.id, reply],
      ])
      bond(1)
      return recoil
    },
    [bond, runScript],
  )

  const onEvent = useCallback(
    (id: PetId, event: PetEvent) => {
      const friendId: PetId = id === "tofu" ? "gopher" : "tofu"
      const self = pets.current[id]
      const friend = pets.current[friendId]
      if (!self || !friend) return false
      const awake = () => !friend.isAsleep()
      const distance = () => {
        const a = self.spriteRef.current?.getBoundingClientRect()
        const b = friend.spriteRef.current?.getBoundingClientRect()
        if (!a || !b) return 0
        return Math.hypot(a.left + a.width / 2 - (b.left + b.width / 2), a.top + a.height / 2 - (b.top + b.height / 2))
      }
      const friendSays = (kind: keyof (typeof FRIEND_LINES)["tofu"], ms: number, chance = 1) => {
        if (Math.random() > chance) return
        later(() => {
          if (awake()) friend.say(pick(FRIEND_LINES[friendId][kind]).replace("{friend}", self.name()))
        }, ms)
      }

      switch (event.type) {
        case "handoff": {
          if (!awake()) return false
          window.clearTimeout(handoff.current)
          const after = spoken.current
          handoff.current = window.setTimeout(() => {
            if (spoken.current !== after || chatting.current || catching.current || trip.current) return
            friend.sayFact(event.key)
          }, event.delay)
          return true
        }
        case "global": {
          const now = Date.now()
          const g = lastGlobal.current
          if (g.kind !== event.kind || now - g.at > 400) {
            lastGlobal.current = { kind: event.kind, at: now, speaker: awake() && Math.random() < 0.5 ? friendId : id }
          }
          return lastGlobal.current.speaker !== id
        }
        case "idle": {
          if (chatting.current || catching.current || trip.current || !awake() || friend.isTalking()) return false
          const roll = Math.random()
          if (roll < 0.2 && goToDesk()) return true
          if (roll > 0.65) return false
          const stats = pageStats()
          const level = levelOf(points.current)
          const options = DIALOGUES.filter((d) => d.level <= level && (stats || !d.lines.some(([, text]) => text.includes("{stats}"))))
          runScript(pick(options).lines)
          later(() => bond(2), 4000)
          return true
        }
        case "petted":
          friendSays("jealous", 1500, 0.22)
          return false
        case "tickled":
          later(() => awake() && friend.trick("wiggle"), 300)
          return false
        case "fed":
          friendSays("fedOther", 1700, 0.35)
          return false
        case "trick":
          if (Math.random() < 0.6) {
            later(() => awake() && friend.trick(event.kind), 450)
            friendSays("copy", 1300, 0.5)
            bond(1)
          }
          return false
        case "grab":
          if (trip.current) {
            trip.current.cancel()
            friend.returnHome()
          }
          apart.current = distance() > 120
          friendSays("grabbedOther", 1300, 0.4)
          return false
        case "home":
          if (trip.current) {
            trip.current.cancel()
            friend.returnHome()
          }
          return false
        case "drop": {
          const a = self.spriteRef.current?.getBoundingClientRect()
          const b = friend.spriteRef.current?.getBoundingClientRect()
          if (a && b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) {
            const px = a.width / 12
            const side = a.left + a.width / 2 < b.left + b.width / 2 ? -1 : 1
            self.nudge(side > 0 ? b.right + px - a.left : b.left - px - a.right).then(() => bump(self, friend, -side).then(() => self.settle()))
            return true
          }
          const gap = distance()
          if (gap < 90 && apart.current) {
            bond(4)
            later(() => {
              if (!awake()) return
              self.cheer()
              friend.cheer()
              friend.trick("jump")
              friend.say(pick(FRIEND_LINES[friendId].reunited).replace("{friend}", self.name()))
            }, 900)
          } else if (gap > 160) {
            friendSays("far", 1600, 0.5)
          }
          return false
        }
        case "nap":
          friendSays("napOther", 2200, 0.5)
          return false
        case "wake":
          friendSays("wakeOther", 1500, 0.35)
          return false
      }
      return false
    },
    [bond, bump, goToDesk, later, runScript],
  )

  const tofu = useRailPet(section, pathname, TOFU, { onEvent, friendName: () => pets.current.gopher?.name() ?? GOPHER.defaultName })
  const gopher = useRailPet(section, pathname, GOPHER, { onEvent, friendName: () => pets.current.tofu?.name() ?? TOFU.defaultName })
  pets.current = { tofu, gopher }

  useEffect(() => {
    try {
      points.current = Number(localStorage.getItem(FRIENDSHIP_KEY)) || 0
      setFriendship(points.current)
    } catch {}
    const stats = window.setTimeout(() => {
      const { tofu: t, gopher: g } = pets.current
      const text = pageStats()
      if (!text || !g || !t || g.isAsleep() || g.isTalking() || t.isTalking()) return
      g.say(text)
    }, 16_000)
    const pending = timers.current
    return () => {
      window.clearTimeout(stats)
      window.clearTimeout(handoff.current)
      pending.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  useEffect(() => {
    const seen = new WeakSet<Element>()
    const lastAt: Record<PetId, number> = { tofu: 0, gopher: 0 }
    const watchers = [
      { id: "gopher" as const, test: (text: string) => /\b(Go|Golang)\b/.test(text), lines: GO_LINES, wake: GO_WAKE_LINES, tease: GO_TEASE_LINES, trick: "double" as Trick },
      {
        id: "tofu" as const,
        test: (text: string, el: Element) => /\b(Figma|Framer|Tailwind|CSS|Pixelify|Interfaces?|design(ed|er|s)?)\b/i.test(text) || Boolean(el.closest("#interfaces a")),
        lines: DESIGN_LINES,
        wake: DESIGN_WAKE_LINES,
        tease: DESIGN_TEASE_LINES,
        trick: "spin" as Trick,
      },
    ]
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || catching.current || trip.current) return
      let el = e.target instanceof Element ? e.target : null
      if (!el || el.closest("aside[aria-label='Site navigation'], [data-pets]")) return
      for (let i = 0; el && i < 3; i++, el = el.parentElement) {
        const text = el.textContent?.trim() ?? ""
        if (text.length > 60) break
        const watcher = watchers.find((w) => Date.now() - lastAt[w.id] > 15_000 && w.test(text, el!))
        if (!watcher || seen.has(el)) continue
        const pet = pets.current[watcher.id]
        const other = pets.current[watcher.id === "tofu" ? "gopher" : "tofu"]
        if (!pet) return
        seen.add(el)
        lastAt[watcher.id] = Date.now()
        if (pet.isAsleep()) {
          pet.wakeUp()
          pet.say(pick(watcher.wake))
        } else pet.say(pick(watcher.lines))
        pet.trick(watcher.trick)
        pet.cheer()
        if (other && !other.isAsleep() && Math.random() < 0.35) later(() => other.say(pick(watcher.tease).replace("{friend}", pet.name())), 2400)
        return
      }
    }
    document.addEventListener("pointerover", onOver, { passive: true })
    return () => document.removeEventListener("pointerover", onOver)
  }, [later])

  useEffect(() => {
    let id = 0
    const wander = () => {
      if (document.hidden || chatting.current || catching.current || trip.current) return
      const order: PetId[] = Math.random() < 0.5 ? ["tofu", "gopher"] : ["gopher", "tofu"]
      const self = pets.current[order[0]]
      const friend = pets.current[order[1]]
      const a = self?.spriteRef.current?.getBoundingClientRect()
      const b = friend?.spriteRef.current?.getBoundingClientRect()
      if (!self || !friend || !a || !b || !self.canWander() || !self.spriteRef.current?.closest("aside")) return
      const px = a.width / 12
      const sameRow = a.bottom > b.top && a.top < b.bottom
      const side = b.left + b.width / 2 > a.left + a.width / 2 ? 1 : -1
      const gap = side > 0 ? b.left - a.right : a.left - b.right
      const visit = sameRow && gap > 0 && gap <= px * 8 && friend.canWander() && Date.now() - lastBump.current > 60_000 && Math.random() < 0.15
      if (visit) return void self.nudge(side * gap).then(() => bump(self, friend, side))
      let dx = (Math.random() < 0.5 ? -1 : 1) * px * (1 + Math.floor(Math.random() * 4))
      if (Math.abs(self.offset() + dx) > px * 4) dx = -dx
      if (sameRow && Math.sign(dx) === side) dx = side * Math.min(Math.abs(dx), Math.max(0, gap - px))
      const rail = self.spriteRef.current.closest("aside")!.getBoundingClientRect()
      dx = Math.min(Math.max(dx, rail.left + 2 - a.left), rail.right - 2 - a.right)
      if (Math.abs(dx) >= 1) self.nudge(dx)
    }
    const schedule = () => {
      id = window.setTimeout(
        () => {
          wander()
          schedule()
        },
        4000 + Math.random() * 6000,
      )
    }
    schedule()
    return () => window.clearTimeout(id)
  }, [bump])

  const level = levelOf(friendship)
  return {
    tofu,
    gopher,
    ball,
    playCatch,
    goToDesk,
    friendship: { points: friendship, level, name: FRIENDSHIP_LEVELS[level].name, max: FRIENDSHIP_LEVELS.length },
  }
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState<boolean | null>(null)
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)")
    const sync = () => setDesktop(query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])
  return desktop
}

type PetsValue = ReturnType<typeof usePetPair> & { active: string | null; desktop: boolean | null }

const PetsContext = createContext<PetsValue | null>(null)

export function PetsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const active = useActiveSection(pathname === "/")
  const pair = usePetPair(active, pathname)
  const desktop = useIsDesktop()
  return <PetsContext.Provider value={{ ...pair, active, desktop }}>{children}</PetsContext.Provider>
}

export function usePets() {
  const value = useContext(PetsContext)
  if (!value) throw new Error("usePets must be used inside PetsProvider")
  return value
}

export function CatchBall({ ball }: { ball: Ball | null }) {
  return (
    <AnimatePresence>
      {ball && (
        <motion.span
          key={ball.key}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[60] text-foreground"
          initial={{ x: ball.from.x - 4, y: ball.from.y - 4, opacity: 1 }}
          animate={{
            x: [ball.from.x - 4, (ball.from.x + ball.to.x) / 2 - 4, ball.to.x - 4 + (ball.drop ? 14 : 0)],
            y: [ball.from.y - 4, Math.min(ball.from.y, ball.to.y) - 56, ball.to.y - 4 + (ball.drop ? 70 : 0)],
          }}
          exit={{ opacity: 0 }}
          transition={{
            x: { duration: 0.6, ease: "linear" },
            y: { duration: 0.6, times: [0, 0.5, 1], ease: ["easeOut", "easeIn"] },
          }}
        >
          <PixelGrid rows={[".#.", "###", ".#."]} size={3} />
        </motion.span>
      )}
    </AnimatePresence>
  )
}

export function MobilePets() {
  const { tofu, gopher, ball, desktop } = usePets()
  if (desktop !== false) return null
  return (
    <div data-pets className="fixed bottom-4 right-4 z-40 flex items-end gap-1 lg:hidden">
      <RailPet pet={gopher} mobile />
      <RailPet pet={tofu} mobile />
      <CatchBall ball={ball} />
    </div>
  )
}

export function RailPet({
  pet,
  boundsRef,
  mobile = false,
  className,
}: {
  pet: Pet
  boundsRef?: RefObject<HTMLElement | null>
  mobile?: boolean
  className?: string
}) {
  const { saved, place, reduce } = pet
  const [hat, setHat] = useState<Hat | null>(null)
  useEffect(() => setHat(seasonHat()), [])
  const size = mobile ? 3 : 4

  return (
    <motion.div
      drag={!mobile}
      dragConstraints={boundsRef}
      dragElastic={0.08}
      dragMomentum={false}
      onDragStart={pet.onDragStart}
      onDragEnd={pet.onDragEnd}
      style={mobile ? undefined : { x: pet.x, y: pet.y }}
      className={cn(mobile ? "relative" : "touch-none", "transition-opacity", pet.ready ? "opacity-100" : "opacity-0", className, (pet.showBubble || pet.dragging) && "z-50")}
    >
      <p role="status" className="sr-only">
        {pet.showBubble ? `${saved.name} says: ${pet.line}` : ""}
      </p>

      <AnimatePresence>
        {pet.showBubble && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "pointer-events-none absolute w-[190px] border border-foreground bg-card px-3 py-2 text-[12.5px] leading-snug text-foreground shadow-[2px_2px_0_0_hsl(var(--foreground))]",
              place.below ? "top-full mt-2.5" : "bottom-full mb-2.5",
              place.right ? "right-0" : "left-0",
            )}
          >
            <span>{pet.line.slice(0, pet.typed)}</span>
            <span className="opacity-0">{pet.line.slice(pet.typed)}</span>
            <span
              className={cn(
                "absolute h-2 w-2 rotate-45 border-foreground bg-card",
                place.below ? "-top-[5px] border-l border-t" : "-bottom-[5px] border-b border-r",
                place.right ? "right-5" : "left-5",
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pet.food !== null && (
          <motion.span
            key="food"
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -ml-[7px] text-foreground"
            initial={{ y: -46, opacity: 0 }}
            animate={{ y: 18, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: "easeIn" }}
            onAnimationComplete={(def) => {
              if (pet.food !== null && typeof def === "object" && "y" in def && def.y === 18) pet.swallow(pet.food)
            }}
          >
            <PixelGrid rows={FOODS[pet.food].rows} size={3} />
          </motion.span>
        )}
      </AnimatePresence>

      {pet.hearts.map((id) => (
        <motion.span
          key={id}
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 left-1/2 font-pixel text-[13px] leading-none text-primary"
          initial={{ y: 0, x: -4, opacity: 1 }}
          animate={{ y: -26, x: 6, opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          onAnimationComplete={() => pet.setHearts((h) => h.filter((v) => v !== id))}
        >
          ♥
        </motion.span>
      ))}

      {pet.asleep &&
        [0, 1].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-0 font-pixel text-[12px] leading-none text-muted-foreground"
            animate={reduce ? { opacity: 1 } : { y: [0, -18], x: [0, 8], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 1.1, ease: "easeOut" }}
          >
            z
          </motion.span>
        ))}

      <motion.div animate={pet.hop}>
        <motion.button
          ref={pet.spriteRef}
          type="button"
          onClick={pet.pet}
          aria-label={`Pet ${saved.name}`}
          title={mobile ? saved.name : `${saved.name}: click to pet, drag to move`}
          className={cn("relative block", mobile ? "cursor-pointer" : pet.dragging ? "cursor-grabbing" : "cursor-grab")}
          animate={reduce || pet.dragging ? { y: 0 } : { y: [0, -2, 0] }}
          transition={{ duration: pet.asleep ? 3.2 : pet.id === "gopher" ? 2.1 : 1.8, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scaleY: 0.86, scaleX: 1.08 }}
          style={{ transformOrigin: "50% 100%" }}
        >
          <PetSprite
            id={pet.id}
            size={size}
            look={pet.dragging ? { x: 0, y: 0 } : pet.look}
            eyes={pet.eyes}
            mouthOpen={pet.food !== null || pet.chewFrame || pet.dragging}
          />
          {hat && <HatSprite id={pet.id} hat={hat} size={size} />}
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{label}</span>
      <span role="img" aria-label={`${label} ${value} of ${MAX_STAT}`} className="flex gap-[2px]">
        {Array.from({ length: MAX_STAT }, (_, i) => (
          <span key={i} className={cn("h-1.5 w-2.5", i < value ? "bg-primary" : "bg-foreground/15")} />
        ))}
      </span>
    </div>
  )
}

const itemClass =
  "block w-full px-3 py-1.5 text-left text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none"

export function PetMenu({
  pet,
  side = "up",
  align = "right",
  showName = false,
  onAction,
  className,
}: {
  pet: Pet
  side?: "up" | "down"
  align?: "left" | "right"
  showName?: boolean
  onAction?: () => void
  className?: string
}) {
  const { saved } = pet
  const { friendship, playCatch, goToDesk, desktop } = usePets()
  const { menuOpen: open, setMenuOpen: setOpen } = pet
  const [draft, setDraft] = useState(saved.name)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => setDraft(saved.name), [saved.name])

  const act = (run: () => void) => () => {
    run()
    onAction?.()
  }

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [open, setOpen])

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`${saved.name}: pet menu`}
        title={saved.name}
        className={cn(
          "flex h-7 items-center gap-1.5 rounded border px-1.5 font-mono text-[11px] transition-colors",
          open ? "border-foreground text-foreground" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
        )}
      >
        <PetSprite id={pet.id} look={{ x: 0, y: 0 }} eyes={pet.asleep ? "closed" : "open"} mouthOpen={false} size={1.5} />
        {showName && saved.name}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.12 }}
            className={cn(
              "absolute z-30 w-[212px] border border-foreground bg-card font-mono text-[11px] shadow-[3px_3px_0_0_hsl(var(--foreground))]",
              side === "up" ? "bottom-full mb-3" : "top-full mt-3",
              align === "right" ? "right-0" : "left-0",
            )}
          >
            <div className="space-y-2 border-b border-border px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <input
                  value={draft}
                  maxLength={12}
                  aria-label="Pet name"
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={() => pet.rename(draft)}
                  onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                  className="w-24 border-b border-dashed border-border bg-transparent font-pixel text-[15px] leading-tight text-foreground outline-none focus:border-foreground"
                />
                <span className="text-muted-foreground">{pet.mood}</span>
              </div>
              <div className="space-y-1 text-muted-foreground">
                <Meter label="food" value={saved.fullness} />
                <Meter label="joy" value={saved.joy} />
              </div>
              <div className="flex items-center justify-between gap-3 text-muted-foreground">
                <span>{friendship.name}</span>
                <span role="img" aria-label={`friendship level ${friendship.level + 1} of ${friendship.max}`} className="font-pixel text-[12px] leading-none tracking-[0.12em]">
                  {Array.from({ length: friendship.max }, (_, i) => (
                    <span key={i} className={i <= friendship.level ? "text-primary" : "text-foreground/20"}>
                      ♥
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="border-b border-border px-3 py-2.5">
              <p className="mb-1.5 uppercase tracking-[0.14em] text-muted-foreground">feed</p>
              <div className="flex gap-1.5">
                {FOODS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={act(() => pet.feed(i))}
                    className="flex flex-1 flex-col items-center gap-1 border border-border py-1.5 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <PixelGrid rows={item.rows} size={3} className="text-foreground" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 py-1">
              <button type="button" className={itemClass} onClick={act(pet.play)}>
                do a trick
              </button>
              <button type="button" className={itemClass} onClick={act(pet.tell)}>
                tell me more
              </button>
              <button
                type="button"
                className={itemClass}
                onClick={act(() => {
                  setOpen(false)
                  playCatch(pet.id)
                })}
              >
                play catch
              </button>
              {desktop && (
                <button
                  type="button"
                  className={itemClass}
                  onClick={() => {
                    setOpen(false)
                    if (!goToDesk()) pet.say("Can't get to the desk right now.")
                  }}
                >
                  go to desk
                </button>
              )}
              <button type="button" className={itemClass} onClick={act(pet.toggleNap)}>
                {pet.asleep ? "wake up" : "take a nap"}
              </button>
              <button type="button" className={itemClass} onClick={pet.toggleHush} aria-pressed={saved.hushed}>
                {saved.hushed ? "talk again" : "hush"}
              </button>
              {desktop && (
                <button type="button" className={itemClass} onClick={pet.goHome}>
                  come home
                </button>
              )}
              <span className={cn("whitespace-nowrap px-3 py-1.5 text-[10px] leading-[16.5px] text-muted-foreground/70", !desktop && "col-span-2")}>
                fed {saved.fed} · pets {saved.pets}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

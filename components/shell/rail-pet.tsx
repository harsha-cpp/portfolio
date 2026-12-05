"use client"

import { useCallback, useEffect, useRef, useState, type RefObject } from "react"
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useReducedMotion } from "framer-motion"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"
import { RADIO_EVENT } from "@/components/shell/site-radio"
import { cn } from "@/lib/utils"

const DEFAULT_NAME = "Tofu"

type Script = { quips: string[]; facts: string[] }

const SCRIPTS: Record<string, Script> = {
  home: {
    quips: [
      "Hi, I'm {name}. I live in this sidebar. Scroll and I'll tell you what you're looking at.",
      "Back at the top. Good view from up here.",
      "The top again. I like the big pixel name.",
      "Hello again from the top of the page.",
    ],
    facts: [
      "Click me and I jump. Drag me and I go wherever you drop me. The pet button down in the corner has snacks.",
      "That big name is set in a pixel font: every letter is drawn on a tiny grid, like I am.",
      "Press Cmd+K (or Ctrl+K) to search the whole site from anywhere.",
    ],
  },
  interfaces: {
    quips: [
      "Three real sites, rebuilt from nothing. Each card opens a running app.",
      "The rebuilds. Go on, open one.",
      "These are not screenshots. They run.",
      "Rebuilt by hand. Mine are paws, technically.",
    ],
    facts: [
      "New word: Rive. It's a tool for interactive vector animation. The animation is a state machine, so it can react to your cursor.",
      "\"Full fidelity\" means matching the original down to spacing, easing and timing, not just the rough layout.",
      "\"Blank repo\" means starting from an empty project: no template, no copied code.",
      "3D on the web usually runs on WebGL, which lets the browser draw with your graphics card.",
    ],
  },
  experience: {
    quips: [
      "Where Harsha has worked. Tap a role and it opens up.",
      "The job history. Newest first.",
      "Every role here opens. Try one.",
      "Work history. I was not consulted on any of it.",
    ],
    facts: [
      "A founding engineer is the first engineer at a startup: they build the product before there is a team.",
      "\"Shipped\" means it went live for real users, not just that the code was written.",
      "A backend is the part of an app you never see: servers, databases and the rules between them.",
    ],
  },
  activity: {
    quips: [
      "A whole year of commits. I counted the squares for you.",
      "Proof of work, one square at a time.",
      "Hover a square. Each one remembers its day.",
      "So many squares. I'd like to sit on one.",
    ],
    facts: [
      "Each square is one day. A stronger colour means more contributions that day.",
      "A pull request is a change proposed to someone else's code. \"Merged\" means the maintainers accepted it.",
      "Biome lints and formats code. Yoga is the layout engine inside React Native.",
      "A streak is a run of days in a row with at least one contribution.",
      "\"Upstream\" is the original project. Merging upstream means the fix reaches everyone who uses it.",
    ],
  },
  work: {
    quips: [
      "The things Harsha built. Every one has a full write-up.",
      "Projects! Pick one, they all open.",
      "Products, tools and experiments. I like the experiments.",
      "Each of these has a story behind it.",
    ],
    facts: [
      "A case study is the story behind a project: why it exists, how it works, and what was learned.",
      "A monorepo is one repository holding several apps that share code.",
      "The small tags on a project are its main technologies.",
    ],
  },
  stack: {
    quips: [
      "The toolbox. Lots of logos down here.",
      "Interfaces first, then everything behind them.",
      "So many tools. I only know how to eat.",
      "The stack, from what you see down to where it runs.",
    ],
    facts: [
      "Hono and Elysia are small, fast frameworks for building APIs in TypeScript.",
      "Redis keeps data in memory, so it's used for caches and queues where speed matters.",
      "CI/CD is automation that tests and deploys the code every time it changes.",
      "TypeScript is JavaScript with types: it catches many mistakes before the code ever runs.",
      "Docker packs an app with everything it needs, so it runs the same on any machine.",
      "PostgreSQL is a relational database: data lives in tables that can reference each other.",
    ],
  },
  contact: {
    quips: [
      "End of the page. Say hi to Harsha before you go.",
      "This is where you get in touch.",
      "You made it to the bottom. I'm proud of you.",
      "Last stop. Leave a message?",
    ],
    facts: [
      "Cal.com is a scheduling tool: pick a free slot and it lands straight in Harsha's calendar.",
      "There are more pages in the sidebar next to me: Workspace, Now, Colophon and Changelog.",
    ],
  },
  "/projects": {
    quips: ["Every project, all in one list.", "The full project shelf."],
    facts: ["Each project page is a case study: the why, the how and the lessons."],
  },
  "/uses": {
    quips: ["Harsha's desk and tools. Nice setup.", "The workspace page."],
    facts: ["A /uses page lists the hardware and software someone works with every day."],
  },
  "/now": {
    quips: ["What Harsha is up to right now.", "The now page. Very current."],
    facts: ["A /now page says what someone is focused on at this point in their life, not their whole history."],
  },
  "/colophon": {
    quips: ["How this site was made.", "The behind-the-scenes page."],
    facts: ["\"Colophon\" comes from book printing: a note at the end about how the book was produced."],
  },
  "/changelog": {
    quips: ["Everything that changed on this site.", "The site's diary."],
    facts: ["A changelog is a dated list of what changed, newest first."],
  },
  "/guestbook": {
    quips: ["The guestbook! Sign it. I read every entry.", "Leave a note for Harsha."],
    facts: ["A guestbook is an old web tradition: visitors leave a short public note."],
  },
  elsewhere: {
    quips: ["A different page. I followed you here.", "Still me. I come along to every page."],
    facts: [],
  },
}

const PET_LINES = [
  "Hehe.",
  "That's the spot.",
  "Again, again!",
  "I like you.",
  "Purr. Wait, I'm not a cat.",
  "Boing!",
  "Wheee.",
  "One more?",
  "You have a very good cursor.",
  "I felt that in every one of my pixels.",
]
const TICKLE_LINES = ["Okay okay, that tickles!", "Hahaha stop, stop!", "So many pets! I'm dizzy."]
const FED_LINES = ["Nom. Thank you!", "Crunchy.", "That was a good one.", "More? I won't say no.", "Delicious. Ten out of ten pixels.", "Mmm."]
const FULL_LINES = ["I'm stuffed. Maybe later.", "No room left. Really.", "If I eat more I'll become a rectangle."]
const HUNGRY_LINES = ["My tummy is empty. A snack would be nice.", "Getting hungry over here.", "Is it snack time? It feels like snack time."]
const PLAY_LINES = ["Ta-da!", "Did you see that?", "I practised that one.", "Again? I have more tricks.", "Nailed it."]
const TOO_HUNGRY_LINES = ["Too hungry for tricks. Snack first?", "No fuel, no tricks."]
const GRAB_LINES = ["Whoa, I'm flying!", "Careful, I'm small!", "Up we go.", "Where are we going?"]
const DROP_LINES = ["I'll live here now.", "Nice spot. Good choice.", "Oof. Soft landing.", "New view. I like it."]
const HOME_LINES = ["Home sweet home.", "Back in my spot."]
const NAP_LINES = ["Just resting my eyes.", "Nap time. Wake me for snacks."]
const WAKE_LINES = ["Mmh? I'm up, I'm up.", "Oh! You're back.", "Good nap. What did I miss?"]
const DARK_LINES = ["Who turned off the lights?", "Ooh, night mode. Cozy."]
const LIGHT_LINES = ["Bright! My eyes!", "Good morning, apparently."]
const PALETTE_LINES = ["Ooh, the secret search.", "Cmd+K. You know the shortcuts."]
const MUSIC_LINES = ["Ooh, music. I can work to this.", "Good tune. Watch me bop."]
const FAST_LINES = ["Whoa, slow down! I'm still reading.", "You scroll fast. I have short legs."]
const RENAME_LINES = ["{name}. I like it.", "I'm {name} now. Nice to meet you again."]
const NOTHING_NEW_LINES = ["That's everything I know about this part.", "I'm out of facts here. Try another section."]
const MUSINGS = [
  "I wonder what's past the edge of the sidebar.",
  "Do the squares at the bottom ever get tired?",
  "I counted my pixels again. Still all here.",
  "You can drag me, you know. I don't mind.",
  "It's quiet. I like quiet.",
  "Sometimes I chase the cursor with my eyes. It never notices.",
  "Hum de hum.",
  "I think the orange suits me.",
]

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
const STORE_KEY = "rail-pet-v2"
const SESSION_KEY = "rail-pet-session"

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

const FRESH: Saved = { name: DEFAULT_NAME, fullness: 2, joy: 3, at: 0, hushed: false, x: 0, y: 0, fed: 0, pets: 0, visits: 0 }

function readSaved(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null") as Partial<Saved> | null
    if (raw && typeof raw === "object") {
      const num = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) ? v : fallback)
      return {
        name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 12) : DEFAULT_NAME,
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
  return { ...FRESH, at: Date.now() }
}

function writeSaved(saved: Saved) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(saved))
  } catch {}
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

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

function Sprite({ look, eyes, mouthOpen, size = 4 }: { look: { x: number; y: number }; eyes: Eyes; mouthOpen: boolean; size?: number }) {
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

type Trick = "jump" | "double" | "spin" | "wiggle" | "flip"
const TRICKS: Trick[] = ["jump", "double", "spin", "wiggle", "flip"]

export function useRailPet(section: string | null, pathname: string) {
  const reduce = useReducedMotion()
  const hop = useAnimationControls()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spriteRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<number[]>([])
  const told = useRef<Record<string, { quip: number; fact: number }>>({})
  const savedRef = useRef<Saved>({ ...FRESH })
  const asleepRef = useRef<false | "auto" | "manual">(false)
  const lastActive = useRef(0)
  const talking = useRef(false)
  const moves = useRef<number[]>([])
  const petTimes = useRef<number[]>([])
  const dragged = useRef(false)

  const [saved, setSaved] = useState<Saved>({ ...FRESH })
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

  const key = pathname === "/" ? (section ?? "home") : (Object.keys(SCRIPTS).find((k) => k.startsWith("/") && pathname.startsWith(k)) ?? "elsewhere")

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
    return id
  }, [])

  const update = useCallback((patch: Partial<Saved>) => {
    savedRef.current = { ...savedRef.current, ...patch }
    writeSaved(savedRef.current)
    setSaved(savedRef.current)
  }, [])

  const measure = useCallback(() => {
    const rect = spriteRef.current?.getBoundingClientRect()
    const bounds = spriteRef.current?.closest("aside")?.getBoundingClientRect()
    if (!rect || !bounds) return
    setPlace({
      below: rect.top - 130 < bounds.top || (!menuOpenRef.current && rect.bottom + 130 < bounds.bottom - 64),
      right: rect.left + rect.width / 2 > bounds.left + bounds.width / 2,
    })
  }, [])

  const say = useCallback(
    (text: string) => {
      measure()
      setLine(text.replace("{name}", savedRef.current.name))
      setTyped(0)
      setDismissed(false)
    },
    [measure],
  )

  const nextFact = useCallback((k: string) => {
    const script = SCRIPTS[k] ?? SCRIPTS.elsewhere
    const seen = (told.current[k] ??= { quip: 0, fact: 0 })
    if (seen.fact >= script.facts.length) return null
    return script.facts[seen.fact++]
  }, [])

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

  const sleep = useCallback((kind: "auto" | "manual") => {
    asleepRef.current = kind
    setAsleep(true)
  }, [])

  const wake = useCallback(
    (quiet = false) => {
      if (!asleepRef.current) return false
      asleepRef.current = false
      setAsleep(false)
      lastActive.current = Date.now()
      if (!quiet) say(pick(WAKE_LINES))
      return true
    },
    [say],
  )

  useEffect(() => {
    const stored = readSaved()
    const steps = Math.floor((Date.now() - stored.at) / DECAY_MS)
    let firstOfSession = false
    try {
      firstOfSession = !sessionStorage.getItem(SESSION_KEY)
      sessionStorage.setItem(SESSION_KEY, "1")
    } catch {}
    savedRef.current = {
      ...stored,
      fullness: Math.max(0, stored.fullness - steps),
      joy: Math.max(0, stored.joy - steps),
      at: steps > 0 ? Date.now() : stored.at,
      visits: stored.visits + (firstOfSession ? 1 : 0),
    }
    writeSaved(savedRef.current)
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
      if (fullness === 0 && current.fullness > 0 && !asleepRef.current) say(pick(HUNGRY_LINES))
    }, 60_000)

    const idle = window.setInterval(() => {
      if (document.hidden || asleepRef.current) return
      if (Date.now() - lastActive.current > IDLE_SLEEP_MS) return sleep("auto")
      if (talking.current || Math.random() > 0.3) return
      const hour = new Date().getHours()
      const timely =
        hour < 5 ? "It's very late. Shouldn't one of us be asleep?" : hour < 11 ? "Good morning. Have you eaten? Have I?" : hour >= 22 ? "Late night browsing. I approve." : null
      say(timely && Math.random() < 0.3 ? timely : pick(MUSINGS))
    }, 40_000)

    const pending = timers.current
    return () => {
      cancelAnimationFrame(frame)
      window.clearInterval(tick)
      window.clearInterval(idle)
      pending.forEach((id) => window.clearTimeout(id))
    }
  }, [say, sleep, update, x, y])

  useEffect(() => {
    if (!ready) return
    const now = Date.now()
    moves.current = [...moves.current.filter((t) => now - t < 2500), now]
    const script = SCRIPTS[key] ?? SCRIPTS.elsewhere
    let factTimer = 0
    const quipTimer = window.setTimeout(() => {
      if (asleepRef.current) return
      if (moves.current.length >= 3) {
        moves.current = []
        return say(pick(FAST_LINES))
      }
      const seen = (told.current[key] ??= { quip: 0, fact: 0 })
      const returning = key === "home" && seen.quip === 0 && savedRef.current.visits > 1
      const quip = returning ? "You came back! I kept your spot warm." : script.quips[seen.quip % script.quips.length]
      seen.quip++
      say(quip)
      factTimer = window.setTimeout(
        () => {
          if (asleepRef.current) return
          const fact = nextFact(key)
          if (fact) say(fact)
        },
        2800 + quip.length * 55,
      )
    }, 350)
    return () => {
      window.clearTimeout(quipTimer)
      window.clearTimeout(factTimer)
    }
  }, [key, ready, say, nextFact])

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
      if (!asleepRef.current) say(pick(PALETTE_LINES))
    }
    const onMusic = () => {
      if (asleepRef.current) return
      trick("wiggle")
      say(pick(MUSIC_LINES))
    }
    const theme = new MutationObserver(() => {
      if (asleepRef.current) return
      say(pick(document.documentElement.classList.contains("dark") ? DARK_LINES : LIGHT_LINES))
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
  }, [measure, say, trick, wake])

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
      return say(pick(TICKLE_LINES))
    }
    trick()
    say(pick(PET_LINES))
  }

  const swallow = (index: number) => {
    setFood(null)
    setChewing(true)
    later(() => {
      setChewing(false)
      update({ fullness: Math.min(MAX_STAT, savedRef.current.fullness + FOODS[index].fill), fed: savedRef.current.fed + 1, at: Date.now() })
      cheer()
      trick("jump")
      say(pick(FED_LINES))
    }, 900)
  }

  const feed = (index: number) => {
    if (food !== null || chewing) return
    wake(true)
    if (savedRef.current.fullness >= MAX_STAT) return say(pick(FULL_LINES))
    setFood(index)
  }

  const play = () => {
    wake(true)
    if (savedRef.current.fullness === 0) return say(pick(TOO_HUNGRY_LINES))
    trick(pick<Trick>(["spin", "flip", "double"]))
    cheer()
    update({ joy: Math.min(MAX_STAT, savedRef.current.joy + 1) })
    say(pick(PLAY_LINES))
  }

  const tell = () => {
    wake(true)
    say(nextFact(key) ?? pick(NOTHING_NEW_LINES))
  }

  const toggleNap = () => {
    if (asleepRef.current) return void wake()
    say(pick(NAP_LINES))
    later(() => sleep("manual"), 1800)
  }

  const goHome = () => {
    x.set(0)
    y.set(0)
    update({ x: 0, y: 0 })
    wake(true)
    trick("jump")
    say(pick(HOME_LINES))
  }

  const rename = (value: string) => {
    const name = value.trim().slice(0, 12) || DEFAULT_NAME
    if (name === savedRef.current.name) return
    update({ name })
    say(pick(RENAME_LINES))
  }

  const onDragStart = () => {
    dragged.current = true
    setDragging(true)
    wake(true)
    say(pick(GRAB_LINES))
  }

  const onDragEnd = () => {
    setDragging(false)
    update({ x: x.get(), y: y.get() })
    later(() => {
      dragged.current = false
      say(pick(DROP_LINES))
    }, 60)
  }

  const eyes: Eyes = asleep || blink || happy ? "closed" : saved.fullness === 0 && !chewing ? "droopy" : "open"
  const showBubble = ready && !saved.hushed && !dismissed && line.length > 0
  talking.current = showBubble

  const mood = asleep ? "asleep" : saved.fullness === 0 ? "hungry" : saved.joy === 0 ? "bored" : saved.joy >= 4 && saved.fullness >= 3 ? "happy" : "content"

  return {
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

export function RailPet({ pet, boundsRef, className }: { pet: Pet; boundsRef: RefObject<HTMLElement | null>; className?: string }) {
  const { saved, place, reduce } = pet

  return (
    <motion.div
      drag
      dragConstraints={boundsRef}
      dragElastic={0.08}
      dragMomentum={false}
      onDragStart={pet.onDragStart}
      onDragEnd={pet.onDragEnd}
      style={{ x: pet.x, y: pet.y }}
      className={cn("touch-none transition-opacity", pet.ready ? "opacity-100" : "opacity-0", className)}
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
          title={`${saved.name}: click to pet, drag to move`}
          className={cn("block", pet.dragging ? "cursor-grabbing" : "cursor-grab")}
          animate={reduce || pet.dragging ? { y: 0 } : { y: [0, -2, 0] }}
          transition={{ duration: pet.asleep ? 3.2 : 1.8, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scaleY: 0.86, scaleX: 1.08 }}
          style={{ transformOrigin: "50% 100%" }}
        >
          <Sprite look={pet.dragging ? { x: 0, y: 0 } : pet.look} eyes={pet.eyes} mouthOpen={pet.food !== null || pet.chewFrame || pet.dragging} />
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

export function PetMenu({ pet, className }: { pet: Pet; className?: string }) {
  const { saved } = pet
  const { menuOpen: open, setMenuOpen: setOpen } = pet
  const [draft, setDraft] = useState(saved.name)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => setDraft(saved.name), [saved.name])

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
        className={cn(
          "flex items-center gap-1.5 rounded border px-1.5 py-1 font-mono text-[11px] transition-colors",
          open ? "border-foreground text-foreground" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
        )}
      >
        <Sprite look={{ x: 0, y: 0 }} eyes={pet.asleep ? "closed" : "open"} mouthOpen={false} size={1.5} />
        pet
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.12 }}
            className="absolute bottom-full right-0 z-30 mb-3 w-[212px] border border-foreground bg-card font-mono text-[11px] shadow-[3px_3px_0_0_hsl(var(--foreground))]"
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
            </div>

            <div className="border-b border-border px-3 py-2.5">
              <p className="mb-1.5 uppercase tracking-[0.14em] text-muted-foreground">feed</p>
              <div className="flex gap-1.5">
                {FOODS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => pet.feed(i)}
                    className="flex flex-1 flex-col items-center gap-1 border border-border py-1.5 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <PixelGrid rows={item.rows} size={3} className="text-foreground" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 py-1">
              <button type="button" className={itemClass} onClick={pet.play}>
                do a trick
              </button>
              <button type="button" className={itemClass} onClick={pet.tell}>
                tell me more
              </button>
              <button type="button" className={itemClass} onClick={pet.toggleNap}>
                {pet.asleep ? "wake up" : "take a nap"}
              </button>
              <button type="button" className={itemClass} onClick={pet.toggleHush} aria-pressed={saved.hushed}>
                {saved.hushed ? "talk again" : "hush"}
              </button>
              <button type="button" className={itemClass} onClick={pet.goHome}>
                come home
              </button>
              <span className="whitespace-nowrap px-3 py-1.5 text-[10px] leading-[16.5px] text-muted-foreground/70">
                fed {saved.fed} · pets {saved.pets}
              </span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

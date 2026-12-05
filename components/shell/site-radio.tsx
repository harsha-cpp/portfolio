"use client"

import { useSyncExternalStore } from "react"
import { cn } from "@/lib/utils"

const VIDEO_ID = "72YoraTjNI0"
const LOOP_START = 20
const LOOP_END = 60
const VOLUME = 40
const CREDIT = { title: "music that will get you to flowstate.", by: "Pure Grit Studio" }

export const RADIO_EVENT = "site-radio"

type RadioState = "off" | "loading" | "on"
type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  setVolume: (volume: number) => void
  getCurrentTime: () => number
}
type YTApi = { Player: new (el: HTMLElement, options: Record<string, unknown>) => YTPlayer }

declare global {
  interface Window {
    YT?: YTApi
    onYouTubeIframeAPIReady?: () => void
  }
}

let state: RadioState = "off"
let player: YTPlayer | null = null
let loop = 0
const listeners = new Set<() => void>()

function set(next: RadioState) {
  if (state === next) return
  state = next
  window.clearInterval(loop)
  if (next === "on") {
    loop = window.setInterval(() => {
      const t = player?.getCurrentTime() ?? 0
      if (t >= LOOP_END || t < LOOP_START - 1) player?.seekTo(LOOP_START, true)
    }, 250)
    window.dispatchEvent(new Event(RADIO_EVENT))
  }
  listeners.forEach((fn) => fn())
}

function loadApi() {
  return new Promise<YTApi>((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT)
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      if (window.YT) resolve(window.YT)
    }
    const script = document.createElement("script")
    script.src = "https://www.youtube.com/iframe_api"
    script.onerror = () => reject(new Error("YouTube player failed to load"))
    document.head.appendChild(script)
  })
}

async function start() {
  set("loading")
  try {
    const YT = await loadApi()
    const host = document.createElement("div")
    const mount = document.createElement("div")
    host.setAttribute("aria-hidden", "true")
    host.style.cssText = "position:fixed;left:-9999px;top:0;width:200px;height:200px;pointer-events:none"
    host.appendChild(mount)
    document.body.appendChild(host)
    player = new YT.Player(mount, {
      width: 200,
      height: 200,
      videoId: VIDEO_ID,
      host: "https://www.youtube-nocookie.com",
      playerVars: { start: LOOP_START, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          player?.setVolume(VOLUME)
          player?.playVideo()
        },
        onStateChange: (e: { data: number }) => {
          if (e.data === 1) set("on")
          if (e.data === 2) set("off")
          if (e.data === 0) {
            player?.seekTo(LOOP_START, true)
            player?.playVideo()
          }
        },
        onError: () => set("off"),
      },
    })
  } catch {
    set("off")
  }
}

function toggle() {
  if (state === "loading") return
  if (!player) return void start()
  if (state === "on") return player.pauseVideo()
  player.seekTo(LOOP_START, true)
  player.playVideo()
}

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

export default function SiteRadio({ className }: { className?: string }) {
  const current = useSyncExternalStore<RadioState>(
    subscribe,
    () => state,
    () => "off",
  )
  const on = current === "on"

  return (
    <div className={className}>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        title={`${CREDIT.title} by ${CREDIT.by}, via YouTube`}
        className={cn(
          "inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[12px] transition-colors",
          on ? "border-primary text-foreground" : "border-border hover:border-foreground",
        )}
      >
        <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn("w-[3px] origin-bottom bg-primary", on ? "animate-radio-bar h-3" : "h-[3px]")}
              style={on ? { animationDelay: `${i * -0.23}s` } : undefined}
            />
          ))}
        </span>
        {current === "loading" ? "Tuning in..." : on ? "Music on" : "Play music"}
      </button>
      {on && (
        <a
          href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 block truncate font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
        >
          {CREDIT.by} ↗
        </a>
      )}
    </div>
  )
}

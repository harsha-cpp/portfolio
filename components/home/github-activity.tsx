"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { SITE } from "@/lib/data"

type Day = { date: string; count: number; level: number }

const CACHE_KEY = "gh-contributions-v1"
const CACHE_MS = 6 * 60 * 60 * 1000
const LEVEL_CLASS = [
  "bg-foreground/[0.07]",
  "bg-primary/30",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
]

function withLevels(days: Day[]): Day[] {
  const counts = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b)
  if (!counts.length) return days
  const q = (p: number) => counts[Math.floor(counts.length * p)]
  const [p25, p50, p75] = [q(0.25), q(0.5), q(0.75)]
  return days.map((d) => ({
    ...d,
    level: d.count === 0 ? 0 : d.count <= p25 ? 1 : d.count <= p50 ? 2 : d.count <= p75 ? 3 : 4,
  }))
}

function useContributions() {
  const [days, setDays] = useState<Day[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null")
      if (cached && Date.now() - cached.at < CACHE_MS) return setDays(cached.days)
    } catch {}
    fetch("https://github-contributions-api.jogruber.de/v4/harsha-cpp?y=last")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        const list = (data.contributions as Day[]).map(({ date, count }) => ({ date, count, level: 0 }))
        setDays(list)
        localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), days: list }))
      })
      .catch(() => setFailed(true))
  }, [])

  return { days: useMemo(() => (days ? withLevels(days) : null), [days]), failed }
}

const fmt = (date: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", opts)

function stats(days: Day[]) {
  let total = 0
  let active = 0
  let best = days[0]
  let longest = 0
  let run = 0
  for (const d of days) {
    total += d.count
    if (d.count > 0) {
      active++
      run++
      longest = Math.max(longest, run)
    } else run = 0
    if (d.count > best.count) best = d
  }
  let current = 0
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++
    else if (i === days.length - 1) continue
    else break
  }
  return { total, active, best, longest, current }
}

export default function GithubActivity() {
  const { days, failed } = useContributions()
  const [hover, setHover] = useState<Day | null>(null)

  const { weeks, months } = useMemo(() => {
    if (!days?.length) return { weeks: [] as (Day | null)[][], months: [] as { col: number; label: string }[] }
    const pad = new Date(`${days[0].date}T00:00:00`).getDay()
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days]
    const weeks: (Day | null)[][] = []
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
    const months: { col: number; label: string }[] = []
    weeks.forEach((week, col) => {
      const first = week.find((d) => d && d.date.endsWith("-01")) ?? (col === 0 ? week.find(Boolean) : null)
      if (first) months.push({ col, label: fmt(first.date, { month: "short" }) })
    })
    if (months.length > 1 && months[1].col < 3) months.shift()
    return { weeks, months }
  }, [days])

  const s = days?.length ? stats(days) : null
  const cols = weeks.length || 53

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="eyebrow">GitHub activity</p>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-4 w-4" strokeWidth={1.75} />
            @harsha-cpp
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        <div className="text-right">
          <p className="font-pixel text-4xl leading-none tabular-nums">{s ? s.total.toLocaleString("en-US") : "----"}</p>
          <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">contributions in the last year</p>
        </div>
      </div>

      <div className="px-5 sm:px-6">
        {failed ? (
          <p className="py-10 text-center text-[14px] text-muted-foreground">
            GitHub is rate-limiting right now.{" "}
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
              See the graph on GitHub
            </a>
            .
          </p>
        ) : (
          <>
            <div className="relative mb-1.5 h-4 font-mono text-[10px] text-muted-foreground">
              {months.map((m) => (
                <span key={`${m.col}-${m.label}`} className="absolute" style={{ left: `${(m.col / cols) * 100}%` }}>
                  {m.label}
                </span>
              ))}
            </div>
            <div
              className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
              onPointerLeave={() => setHover(null)}
            >
              {(weeks.length ? weeks.flat() : Array.from({ length: 53 * 7 }, () => null)).map((d, i) =>
                d ? (
                  <span
                    key={d.date}
                    onPointerEnter={() => setHover(d)}
                    className={`aspect-square rounded-[2px] transition-transform hover:scale-125 hover:ring-1 hover:ring-foreground ${LEVEL_CLASS[d.level]}`}
                  />
                ) : (
                  <span
                    key={`pad-${i}`}
                    className={`aspect-square rounded-[2px] ${weeks.length ? "" : "animate-pulse bg-foreground/[0.05]"}`}
                  />
                ),
              )}
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 py-4 font-mono text-[11px] text-muted-foreground">
          <p aria-live="polite" className="tabular-nums">
            {hover ? (
              <>
                <span className="text-foreground">{hover.count === 0 ? "No" : hover.count} contributions</span> on{" "}
                {fmt(hover.date, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
              </>
            ) : (
              "Hover a day to see its count"
            )}
          </p>
          <div className="flex items-center gap-1.5">
            Less
            {LEVEL_CLASS.map((c) => (
              <span key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />
            ))}
            More
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 border-t border-border sm:grid-cols-4 [&>div:nth-child(odd)]:border-r sm:[&>div]:border-r sm:[&>div:last-child]:border-r-0 [&>div:nth-child(-n+2)]:border-b sm:[&>div]:border-b-0 [&>div]:border-border">
        {[
          { label: "Best day", value: s ? `${s.best.count}` : "--", note: s ? fmt(s.best.date) : "" },
          { label: "Longest streak", value: s ? `${s.longest}d` : "--", note: "consecutive days" },
          { label: "Current streak", value: s ? `${s.current}d` : "--", note: "and counting" },
          { label: "Active days", value: s ? `${s.active}` : "--", note: s ? `of ${days!.length}` : "" },
        ].map((item) => (
          <div key={item.label} className="px-5 py-4 sm:px-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{item.label}</dt>
            <dd className="mt-1.5 font-pixel text-2xl leading-none tabular-nums text-primary">{item.value}</dd>
            <dd className="mt-1 font-mono text-[11px] text-muted-foreground">{item.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

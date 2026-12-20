"use client"

import { useState } from "react"
import { ArrowUpRight, Check, ListChecks, Lock, Plug, ScanSearch, Target, X } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const TOPICS = [
  { id: "how", label: "How it works", icon: ScanSearch },
  { id: "rules", label: "119 rules", icon: ListChecks },
  { id: "replay", label: "Zero misses", icon: Target },
  { id: "safe", label: "Read-only", icon: Lock },
  { id: "fit", label: "Fits your stack", icon: Plug },
] as const

type TopicId = (typeof TOPICS)[number]["id"]

const FRAMEWORKS = ["Raw SQL", "Rails", "Django", "Prisma", "Flyway", "Liquibase", "Alembic", "+3 more"]
const TOOLING = ["GitHub Actions", "GitLab CI", "SARIF", "MCP"]

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(10rem,auto)_minmax(0,1fr)] sm:items-end sm:gap-8">
      <div>
        <p className="font-pixel text-[44px] leading-none text-primary tabular-nums">{value}</p>
        <p className="mt-2 text-[13px] text-muted-foreground">{label}</p>
      </div>
      <p className="text-[15px] leading-relaxed text-foreground/85">{note}</p>
    </div>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="bg-muted px-2 py-1 font-mono text-[11px] leading-none text-foreground/85">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Panel({ id }: { id: TopicId }) {
  if (id === "how")
    return (
      <div className="border border-border bg-background font-mono text-[12px] leading-relaxed">
        <p className="flex items-center justify-between border-b border-border px-3 py-2 text-[11px] text-muted-foreground">
          migration.sql <span>example check</span>
        </p>
        <div className="space-y-3 p-3 sm:p-4">
          <p className="text-foreground">CREATE INDEX idx_orders_user ON orders (user_id);</p>
          <p className="flex gap-2 text-foreground/85">
            <X className="mt-[3px] h-3.5 w-3.5 shrink-0 text-primary" />
            Blocks every write to orders until the index finishes building.
          </p>
          <p className="flex gap-2 text-foreground/85">
            <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#8fbf6a]" />
            <span>
              Safe version: <span className="text-foreground">CREATE INDEX CONCURRENTLY idx_orders_user ON orders (user_id);</span>
            </span>
          </p>
        </div>
      </div>
    )
  if (id === "rules")
    return (
      <Stat
        value="119"
        label="safety rules, 113 verified"
        note="Every rule covers PostgreSQL 14 to 18, and each one was traced on live servers against tables of 200k+ rows."
      />
    )
  if (id === "replay")
    return (
      <Stat
        value="1,575/1,575"
        label="risky statements flagged"
        note="In a replay on real PostgreSQL, it caught every statement that locks or rewrites a table. Zero misses."
      />
    )
  if (id === "safe")
    return (
      <div className="grid gap-5 sm:grid-cols-[minmax(10rem,auto)_minmax(0,1fr)] sm:gap-8">
        <div>
          <p className="font-pixel text-[44px] leading-none text-primary tabular-nums">100ms</p>
          <p className="mt-2 text-[13px] text-muted-foreground">longest lock wait</p>
        </div>
        <ul className="space-y-2 text-[15px] leading-relaxed text-foreground/85">
          {["Sends only SELECT and SHOW. It never writes to your database.", "Gives up any lock wait after 100 ms.", "Credentials and row data never reach output or logs."].map(
            (line) => (
              <li key={line} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-primary" />
                {line}
              </li>
            ),
          )}
        </ul>
      </div>
    )
  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
        <p className="text-[13px] text-muted-foreground sm:pt-0.5">9 frameworks</p>
        <Chips items={FRAMEWORKS} />
      </div>
      <div className="grid gap-2 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
        <p className="text-[13px] text-muted-foreground sm:pt-0.5">Plugs into</p>
        <Chips items={TOOLING} />
      </div>
      <p className="text-[15px] leading-relaxed text-foreground/85">Paid tiers rehearse changes on production clones, then run them with guardrails.</p>
    </div>
  )
}

export default function Operset() {
  const [topic, setTopic] = useState<TopicId>("how")

  return (
    <article
      aria-labelledby="operset-title"
      className="relative border border-foreground bg-card p-5 shadow-[4px_4px_0_0_hsl(var(--primary))] sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] font-medium text-primary">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Now building
        </p>
        <a
          href="https://operset.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group/site inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[13px] font-medium text-foreground/90 transition-colors hover:border-primary hover:text-primary"
        >
          operset.com
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/site:-translate-y-0.5 group-hover/site:translate-x-0.5" />
        </a>
      </div>

      <h3 id="operset-title" className="mt-5 font-pixel text-[34px] font-medium leading-none">
        Operset
      </h3>
      <p className="mt-3 text-lg font-medium leading-snug">PostgreSQL migration safety, before production.</p>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        It checks every schema change before it ships, explains in plain English what it would lock and for how long, and writes the safe version.
      </p>

      <div className="scrollbar-none -mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="About Operset" className="inline-flex gap-1 rounded-lg border border-border bg-background p-1 sm:flex sm:w-full">
          {TOPICS.map((t) => {
            const active = topic === t.id
            const Icon = t.icon
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`operset-tab-${t.id}`}
                aria-selected={active}
                aria-controls={`operset-panel-${t.id}`}
                onClick={() => setTopic(t.id)}
                className={cn(
                  "relative flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-[13.5px] font-medium tracking-[-0.01em] transition-colors sm:flex-1 sm:px-2",
                  active ? "text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="operset-tab"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-primary"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <Icon className="relative h-3.5 w-3.5 shrink-0" />
                <span className="relative">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-5 grid border-t border-dashed border-border pt-5">
        {TOPICS.map((t) => (
          <div
            key={t.id}
            id={`operset-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`operset-tab-${t.id}`}
            className={cn(
              "[grid-area:1/1] transition-[opacity,transform] duration-200 motion-reduce:transition-none",
              topic === t.id ? "opacity-100" : "invisible translate-y-1 opacity-0",
            )}
          >
            <Panel id={t.id} />
          </div>
        ))}
      </div>
    </article>
  )
}

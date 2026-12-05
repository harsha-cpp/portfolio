"use client";

import { motion } from "motion/react";
import type { FlowTab, ThemeName } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Check, Sparkle, CaretDown, Search } from "@/components/ui/Icons";

const colIcons = ["#395afa", "#ff7714", "#cbd810", "#a17bf9", "#3bd3fd", "#ff70d2"];

const pill: Record<string, string> = {
  Booked: "bg-[#dbffe0] text-[#02693e]",
  Sequenced: "bg-[#d7ebfe] text-[#0053b5]",
  Queued: "bg-[#fff8d2] text-[#9d6a09]",
  Skipped: "bg-oat-200 text-oat-400",
  Yes: "bg-[#dbffe0] text-[#02693e]",
  Pending: "bg-[#fff8d2] text-[#9d6a09]",
  Paused: "bg-oat-200 text-oat-400",
  Ready: "bg-[#dbffe0] text-[#02693e]",
  Building: "bg-[#fff8d2] text-[#9d6a09]",
  Sent: "bg-[#d7ebfe] text-[#0053b5]",
  Draft: "bg-oat-200 text-oat-800",
  High: "bg-[#ffe5f7] text-[#8b045c]",
  Med: "bg-[#fff8d2] text-[#9d6a09]",
  Low: "bg-oat-200 text-oat-400",
};

function Cell({ v, i }: { v: string; i: number }) {
  if (pill[v]) {
    return (
      <span className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-[.1rem] text-[.62rem] font-medium", pill[v])}>
        {v === "Yes" && <Check className="text-[.6rem]" />}
        {v}
      </span>
    );
  }
  if (/^\d{2,3}$/.test(v) && i >= 3) {
    const n = Number(v);
    return (
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-10 overflow-hidden rounded-full bg-oat-200">
          <span className="block h-full rounded-full bg-[var(--fg)]" style={{ width: `${n}%` }} />
        </span>
        <span className="tabular-nums">{v}</span>
      </span>
    );
  }
  return <span className={cn(i === 0 && "font-medium text-ink")}>{v}</span>;
}

export function SpreadsheetUI({ table, theme }: { table: FlowTab["table"]; theme: ThemeName }) {
  return (
    <div className="relative h-full w-full">
      {/* window */}
      <div className="absolute inset-x-0 top-0 flex h-[130%] flex-col overflow-hidden rounded-t-[1rem] bg-white shadow-[0_-4px_40px_-12px_rgba(0,0,0,.12)]">
        {/* title bar */}
        <div className="flex h-9 items-center gap-3 border-b border-oat-200 px-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-oat-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-oat-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-oat-300" />
          </span>
          <span className="flex items-center gap-1 rounded-md bg-oat-200 px-2 py-[.2rem] text-[.65rem] font-medium">
            <span className="h-2 w-2 rounded-sm bg-[var(--fg)]" />
            {table.name}
            <CaretDown className="text-[.55rem] text-oat-400" />
          </span>
          <span className="ml-auto hidden items-center gap-2 text-[.62rem] text-oat-400 md:flex">
            <span className="flex items-center gap-1 rounded-md border border-oat-200 px-2 py-[.2rem]">
              <Search className="text-[.6rem]" /> Search
            </span>
            <span className="rounded-md bg-ink px-2 py-[.2rem] font-medium text-white">Run</span>
          </span>
        </div>
        {/* toolbar */}
        <div className="flex h-8 items-center gap-1.5 border-b border-oat-200 px-3 text-[.62rem] text-oat-800">
          {["Filter", "Sort", "Group", "Hide fields"].map((t) => (
            <span key={t} className="rounded-md px-1.5 py-[.15rem] hover:bg-oat-200">
              {t}
            </span>
          ))}
          <span className="ml-1 flex items-center gap-1 rounded-md bg-[var(--bg-1)] px-1.5 py-[.15rem] font-medium text-[var(--fg)]">
            <Sparkle className="text-[.65rem]" /> Enrich
          </span>
          <span className="ml-auto">{table.rows.length} rows</span>
        </div>
        {/* table */}
        <div className="flex-1 overflow-hidden">
          <div
            className="grid border-b border-oat-200 bg-oat-100 text-[.62rem] font-medium text-oat-800"
            style={{ gridTemplateColumns: `2rem 1.4fr repeat(${table.columns.length - 1}, 1fr)` }}
          >
            <span className="flex items-center justify-center border-r border-oat-200 py-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-oat-300" />
            </span>
            {table.columns.map((c, i) => (
              <span key={c} className="flex items-center gap-1.5 border-r border-oat-200 px-2 py-1.5 last:border-r-0">
                <span className="h-2.5 w-2.5 flex-none rounded-[3px]" style={{ background: colIcons[i % colIcons.length] }} />
                <span className="truncate">{c}</span>
                <CaretDown className="ml-auto text-[.5rem] text-oat-400" />
              </span>
            ))}
          </div>
          {table.rows.map((r, ri) => (
            <motion.div
              key={r[0]}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + ri * 0.05, duration: 0.35, ease: "easeOut" }}
              className="grid border-b border-oat-200 text-[.66rem] text-oat-800"
              style={{ gridTemplateColumns: `2rem 1.4fr repeat(${table.columns.length - 1}, 1fr)` }}
            >
              <span className="flex items-center justify-center border-r border-oat-200 py-[.42rem] text-[.55rem] text-oat-400">
                {ri + 1}
              </span>
              {r.map((v, ci) => (
                <span key={ci} className="flex items-center gap-1.5 truncate border-r border-oat-200 px-2 py-[.42rem] last:border-r-0">
                  {ci === 0 && (
                    <span
                      className="h-3.5 w-3.5 flex-none rounded-[4px] text-[.5rem] font-semibold leading-[.9rem] text-white"
                      style={{ background: colIcons[(ri + 2) % colIcons.length] }}
                    >
                      <span className="flex h-full items-center justify-center">{v[0]}</span>
                    </span>
                  )}
                  <Cell v={v} i={ci} />
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* floating popover */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
        className={cn(
          "absolute left-1/2 top-[14%] z-10 w-[min(30rem,86%)] -translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,.35),0_0_0_1px_rgba(0,0,0,.05)]",
          `theme-${theme}`,
        )}
      >
        <div className="flex items-center justify-between border-b border-oat-200 px-4 py-2.5">
          <span className="flex items-center gap-2 text-[.75rem] font-medium">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--bg-3)] text-[var(--fg)]">
              <Sparkle className="text-[.7rem]" />
            </span>
            {table.popover.title}
          </span>
          <span className="flex gap-1.5 text-[.62rem]">
            <span className="rounded-md bg-oat-200 px-2 py-[.2rem]">Clear</span>
            <span className="rounded-md bg-ink px-2 py-[.2rem] font-medium text-white">Generate</span>
          </span>
        </div>
        <div className="grid grid-cols-[1.35fr_1fr] gap-4 p-4 max-sm:grid-cols-1">
          <div className="flex flex-col gap-2">
            <span className="text-[.6rem] font-medium uppercase tracking-[.08em] text-oat-400">Looking for</span>
            <p className="text-[.78rem] leading-[1.35] text-ink">
              {table.popover.query.split(" ").map((w, i) =>
                /\d/.test(w) || w.length > 8 ? (
                  <span key={i} className="rounded-[4px] bg-[var(--bg-1)] px-1 py-[.05rem] text-[var(--fg)]">
                    {w}{" "}
                  </span>
                ) : (
                  <span key={i}>{w} </span>
                ),
              )}
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[.6rem] font-medium uppercase tracking-[.08em] text-oat-400">Summary</span>
            {table.popover.summary.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.12 }}
                className="flex items-center gap-1.5 text-[.68rem] text-oat-800"
              >
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#dbffe0] text-[#02693e]">
                  <Check className="text-[.55rem]" />
                </span>
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

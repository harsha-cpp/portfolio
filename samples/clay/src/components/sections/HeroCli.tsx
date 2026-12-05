"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { hero } from "@/lib/content";
import { Copy, Check, CaretDown, Terminal } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

const ASCII = String.raw`
 ██████╗ ██╗      █████╗ ██╗   ██╗
██╔════╝ ██║     ██╔══██╗╚██╗ ██╔╝
██║      ██║     ███████║ ╚████╔╝
██║      ██║     ██╔══██║  ╚██╔╝
╚██████╗ ███████╗██║  ██║   ██║
 ╚═════╝ ╚══════╝╚═╝  ╚═╝   ╚═╝
`.trim();

const DIAGRAM = String.raw`
      ╭───────────────╮
      │  ○  ●  ○  ●   │   data in (200+ providers)
       ╲   ●  ○  ●   ╱
        ╲   ○  ●    ╱
         ╲_________╱
             │ │
            (●)═══▶ enrich ═══▶ score ═══▶ route ═══▶ ◉ CRM
`.trim();

function useTyped(text: string, active: boolean, cps = 900) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 6;
      setN(i);
      if (i >= text.length) window.clearInterval(id);
    }, 1000 / (cps / 6));
    return () => {
      window.clearInterval(id);
      setN(0);
    };
  }, [active, text, cps]);
  return active ? text.slice(0, n) : "";
}

const agents: { name: string; glyph: string }[] = [
  { name: "Claude Code", glyph: "✳" },
  { name: "Cursor", glyph: "▣" },
  { name: "Codex", glyph: "◎" },
];

export function HeroCli() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const art = useTyped(ASCII + "\n\n" + DIAGRAM, open);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${hero.cli.command} https://${hero.cli.link}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="relative z-[5] flex w-full flex-col">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-2 flex h-10 w-full items-center gap-3 rounded-[.75rem] text-left transition-colors"
        aria-expanded={open}
      >
        <span className="para-sm text-oat-100/80">{hero.cli.label}</span>
        <span className="flex items-center gap-1">
          {agents.map((a) => (
            <span
              key={a.name}
              title={a.name}
              className="flex h-[1.6rem] w-[1.6rem] items-center justify-center rounded-[.625rem] bg-white/10 text-[.8rem] leading-none text-oat-100 ring-1 ring-white/10"
            >
              {a.glyph}
            </span>
          ))}
        </span>
        <CaretDown className={cn("text-[.8rem] text-oat-100/70 transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="absolute inset-x-0 bottom-full z-10 mb-2 flex min-w-[21rem] flex-col rounded-2xl bg-oat-100 text-ink shadow-[0_12px_36px_-8px_rgba(21,21,24,.25)]"
          >
            <div className="flex items-center justify-between gap-8 py-[.6rem] pl-6 pr-[.6rem]">
              <div className="flex items-center gap-3">
                <Terminal className="text-[1rem] text-oat-400" />
                <span className="para-rg font-medium">{hero.cli.title}</span>
              </div>
              <button
                type="button"
                onClick={copy}
                className="flex items-center gap-[.4em] rounded-[.75rem] bg-ink px-[.775rem] py-[.45rem] text-[.8rem] font-medium text-white transition-transform active:scale-95"
              >
                {copied ? <Check className="text-[.9rem]" /> : <Copy className="text-[.9rem]" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex flex-col gap-2 px-2 pb-2">
              <pre className="no-scrollbar overflow-x-auto rounded-[.5rem] bg-ink px-4 py-3 font-mono text-[.62rem] leading-[1.15] text-lime-300">
                {art}
                <span className="inline-block h-[1em] w-[.55em] translate-y-[.15em] bg-lime-300 animate-caret" />
              </pre>
              <div className="rounded-[.5rem] bg-oat-200 px-4 py-[.7rem] font-mono text-[.78rem] leading-[1.5]">
                <span className="text-oat-400">$ </span>
                {hero.cli.command}{" "}
                <span className="text-blueberry-400 underline decoration-blueberry-400/40 underline-offset-2">
                  https://{hero.cli.link}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

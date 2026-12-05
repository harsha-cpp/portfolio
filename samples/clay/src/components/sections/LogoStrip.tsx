"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { logoCards, logoIntro, type LogoCard } from "@/lib/content";
import { Wordmark } from "@/components/ui/Wordmark";
import { cn } from "@/lib/cn";

const base =
  "relative flex rounded-[1.125rem] border-b border-t border-b-[#7b797426] border-t-white bg-oat-100 px-5 py-4 transition-colors";

function Stat({ value, label, vertical = false }: { value: string; label: string; vertical?: boolean }) {
  return (
    <div className={cn("flex font-medium", vertical ? "flex-col items-start justify-center" : "items-center gap-2")}>
      <span className="text-[1.45rem] leading-none tracking-[-0.02em]">{value}</span>
      <span className="whitespace-pre font-mono text-[.6rem] uppercase leading-[1.15] tracking-[.02em] text-oat-800">
        {label}
      </span>
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2);
  return (
    <span className="flex h-[3.2rem] w-[3.2rem] flex-none items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#a17bf9,#3bd3fd)] text-[.9rem] font-semibold text-white">
      {initials}
    </span>
  );
}

function QuoteCard({ card }: { card: LogoCard }) {
  const [hover, setHover] = useState(false);
  const q = card.quote!;
  if (card.stat) {
    return (
      <div className={cn(base, "row-span-2 w-[13.5rem] flex-col items-start justify-between")}>
        <Wordmark name={card.name} />
        <div className="flex flex-col gap-[.35rem]">
          <span className="text-[1.45rem] font-medium leading-none tracking-[-0.02em]">{card.stat.value}</span>
          <span className="para-sm text-oat-800">{card.stat.label}</span>
        </div>
        <p className="text-[.72rem] leading-[1.35] text-oat-800">“{q.text}”</p>
      </div>
    );
  }
  return (
    <div
      className={cn(base, "h-20 w-[19rem] cursor-default flex-row items-center justify-between gap-4 hover:bg-white")}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Wordmark name={card.name} />
      <p className="max-w-[11.5rem] text-[.72rem] leading-[1.3] text-oat-800">“{q.text}”</p>
      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="pointer-events-none absolute -top-[3.9rem] left-3 z-20 flex items-center gap-[.8rem] overflow-hidden rounded-2xl bg-oat-200 pr-[1.1rem] shadow-[0_4px_8px_rgba(0,0,0,.15)]"
          >
            <Avatar name={q.person} />
            <span className="flex flex-col justify-center">
              <span className="para-sm font-medium">{q.person}</span>
              <span className="para-sm text-oat-400">{q.role}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Card({ card }: { card: LogoCard }) {
  switch (card.variant) {
    case "only-logo":
      return (
        <div className={cn(base, "h-20 min-w-[8.5rem] items-center justify-center")}>
          <Wordmark name={card.name} />
        </div>
      );
    case "horizontal-quote":
      return (
        <div className={cn(base, "h-20 w-[21rem] flex-row items-center justify-between gap-4")}>
          <Wordmark name={card.name} />
          <p className="max-w-[12.5rem] text-[.72rem] leading-[1.3] text-oat-800">“{card.quote!.text}”</p>
        </div>
      );
    case "horizontal-stat":
      return (
        <div className={cn(base, "h-20 min-w-[15rem] flex-row items-center justify-between gap-5")}>
          <Wordmark name={card.name} />
          <Stat value={card.stat!.value} label={card.stat!.label} />
        </div>
      );
    case "vertical-stat":
      return (
        <div className={cn(base, "row-span-2 min-w-[8.5rem] flex-col items-start justify-between")}>
          <Wordmark name={card.name} />
          <Stat vertical value={card.stat!.value} label={card.stat!.label} />
        </div>
      );
    case "quote":
      return <QuoteCard card={card} />;
  }
}

function Grid() {
  return (
    <div className="grid auto-cols-max grid-flow-col-dense grid-rows-[5rem_5rem_5rem] gap-3 pl-3">
      {logoCards.map((c) => (
        <Card key={c.name} card={c} />
      ))}
    </div>
  );
}

export function LogoStrip() {
  return (
    <section className="relative pb-[var(--section-y)]">
      <div className="container-rg">
        <div className="relative z-[2] -mt-[calc(20vh+3rem)] flex min-h-[20rem] flex-col justify-between gap-8 overflow-hidden rounded-[var(--radius-lg)] bg-oat-200 py-[var(--card-lg)] max-lg:-mt-12 max-md:-mt-[10vh] max-sm:-mt-12">
          <p className="para-md mx-auto max-w-[45rem] px-6 text-center text-balance">
            {logoIntro.before}
            <Link href="#" className="font-bold underline-offset-4 hover:underline">
              {logoIntro.link1}
            </Link>
            {logoIntro.middle}
            <Link href="#" className="font-bold underline-offset-4 hover:underline">
              {logoIntro.link2}
            </Link>
            {logoIntro.after}
          </p>

          <div className="relative w-full overflow-hidden">
            <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
              <Grid />
              <Grid />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-[20%] bg-gradient-to-r from-oat-200 to-oat-200/0" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[20%] bg-gradient-to-l from-oat-200 to-oat-200/0" />
          </div>
        </div>
      </div>
    </section>
  );
}

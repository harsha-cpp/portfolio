"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { updates } from "@/lib/content";
import { cn } from "@/lib/cn";
import { LineLink } from "@/components/ui/LineLink";
import { ArtTile } from "@/components/ui/ArtTile";

const card = "group/card relative flex overflow-hidden rounded-[var(--radius-rg)] transition-colors";

function Reveal({ children, delay = 0, className, style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function Updates() {
  return (
    <section className="relative bg-[linear-gradient(#fff0_35%,#fff)] pb-[var(--section-y-md)] pt-[var(--section-y)]">
      <div className="frame-line" />
      <div className="frame-fade" />
      <div className="frame-fade is-right" />
      <div className="container-rg stack-lg">
        <div className="mx-auto flex max-w-[40rem] flex-col items-center gap-[.3rem] text-center">
          <h3 className="h3 text-balance">{updates.title}</h3>
        </div>

        <div className="grid w-full grid-cols-9 grid-rows-[1fr_auto_1fr] gap-4 max-lg:grid-cols-2 max-lg:grid-rows-none max-md:grid-cols-1">
          {/* Sculpt */}
          <Reveal className="row-span-2 col-span-3 max-lg:col-span-1 max-lg:row-span-1">
            <Link href="#" className={cn(card, "theme-ube h-full flex-col bg-[var(--bg-1)]")}>
              <div className="relative overflow-hidden rounded-[var(--radius-rg)]">
                <div className="pt-[80%]" />
                <ArtTile variant="sculpt" />
              </div>
              <div className="flex flex-1 flex-col items-start justify-between gap-[.875rem] p-[var(--card-rg)]">
                <div>
                  <div className="mb-[.2rem] font-mono text-[.75rem] font-semibold uppercase tracking-[.09em] text-ube-400">
                    {updates.sculpt.eyebrow}
                  </div>
                  <div className="para-lg font-medium text-balance">{updates.sculpt.title}</div>
                </div>
                <LineLink nested tone="oat">{updates.sculpt.link}</LineLink>
              </div>
            </Link>
          </Reveal>

          {/* University */}
          <Reveal delay={0.06} className="col-span-6 max-lg:col-span-2 max-md:col-span-1">
            <Link href="#" className={cn(card, "theme-oat-card h-full bg-oat-200 p-[var(--card-rg)]")}>
              <div className="grid min-h-full w-full grid-cols-[2fr_1fr] gap-4 max-md:grid-cols-1">
                <div className="flex max-w-[25rem] flex-col items-start justify-center gap-6">
                  <div className="para-lg font-medium">{updates.university.title}</div>
                  <p className="para-rg max-w-[20rem] text-oat-800">{updates.university.text}</p>
                  <LineLink nested tone="oat">{updates.university.link}</LineLink>
                </div>
                <div className="relative overflow-hidden rounded-[var(--radius-sm)]">
                  <div className="pt-[65%]" />
                  <ArtTile variant="university" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Livestream */}
          <Reveal delay={0.1} className="col-span-3 max-lg:col-span-1">
            <Link href="#" className={cn(card, "theme-pomegranate h-full bg-pomegranate-200 text-white")}>
              <div className="relative w-full">
                <div className="pt-[67%]" />
                <ArtTile variant="livestream" />
                <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-[linear-gradient(#1b1a1800_25%,#1b1a1880)] p-6 pt-24">
                  <div className="font-mono text-[.75rem] font-semibold uppercase tracking-[.09em]">{updates.livestream.eyebrow}</div>
                  <div className="para-lg font-medium text-balance">{updates.livestream.title}</div>
                  <LineLink nested tone="light">{updates.livestream.link}</LineLink>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Javeria (tall, right) */}
          <Reveal delay={0.14} className="col-span-3 row-span-2 max-lg:col-span-1 max-lg:row-span-1">
            <Link href="#" className={cn(card, "theme-blueberry h-full bg-blueberry-100 text-white")}>
              <div className="relative flex w-full flex-1">
                <div className="min-h-full w-full pt-[67%] max-lg:pt-[80%]" />
                <ArtTile variant="javeria" />
                <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-[linear-gradient(#1b1a1800_25%,#1b1a1880)] p-6">
                  <div className="font-mono text-[.75rem] font-semibold uppercase tracking-[.09em]">{updates.javeria.eyebrow}</div>
                  <div className="para-lg font-medium text-balance">{updates.javeria.title}</div>
                  <LineLink nested tone="light">{updates.javeria.link}</LineLink>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Sandra */}
          <Reveal delay={0.18} className="col-span-4 max-lg:col-span-1">
            <Link href="#" className={cn(card, "theme-oat-card h-full bg-oat-200 p-[var(--card-rg)]")}>
              <div className="grid min-h-full w-full grid-cols-[1fr_2fr] gap-6 max-md:grid-cols-1">
                <div className="relative overflow-hidden rounded-[var(--radius-sm)]">
                  <div className="pt-[110%] max-md:pt-[60%]" />
                  <ArtTile variant="sandra" />
                </div>
                <div className="flex max-w-[25rem] flex-col items-start justify-center gap-4">
                  <div className="font-mono text-[.75rem] font-semibold uppercase tracking-[.09em] text-oat-400">{updates.sandra.eyebrow}</div>
                  <div className="para-lg font-medium text-balance">{updates.sandra.title}</div>
                  <LineLink nested tone="oat">{updates.sandra.link}</LineLink>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Careers */}
          <Reveal delay={0.22} className="col-span-2 max-lg:col-span-1">
            <Link href="#" className={cn(card, "theme-oat-card h-full bg-oat-200 text-oat-100")}>
              <div className="relative grid min-h-full w-full">
                <div className="pt-[65%] max-lg:pt-[80%]" />
                <ArtTile variant="careers" />
                <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 bg-[linear-gradient(#1b1a1800_25%,#1b1a1880)] p-6">
                  <div className="para-lg font-medium">{updates.careers.title}</div>
                  <LineLink nested tone="light">{updates.careers.link}</LineLink>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

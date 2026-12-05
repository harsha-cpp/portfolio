"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { customers } from "@/lib/content";
import { cn } from "@/lib/cn";
import { LineLink } from "@/components/ui/LineLink";
import { Play, Pause, SpeakerHigh, Expand, ArrowRight } from "@/components/ui/Icons";

type Slide = (typeof customers.slides)[number];

function extrude(steps: number, color: string) {
  const parts: string[] = [];
  for (let i = 1; i <= steps; i++) parts.push(`${i * 0.9}px ${i * 1.1}px 0 ${color}`);
  return parts.join(",");
}

function PrismArt() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#f7d0d6_0%,#efb7c0_55%,#e5a2ad_100%)]">
      <div className="noise absolute inset-0 opacity-[.12] mix-blend-multiply" />
      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 [perspective:900px]">
        <div
          className="extrude select-none text-[clamp(5rem,18vw,13rem)] font-black leading-none tracking-[-0.06em] [transform:rotateX(18deg)_rotateY(-16deg)_rotateZ(-10deg)]"
          style={{ ["--extrude" as string]: extrude(22, "#111") }}
        >
          <span className="text-[#3a3733]">PRISM</span>
        </div>
      </div>
    </div>
  );
}

function SentinelArt() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(170deg,#9ccfff_0%,#6db1ff_50%,#4b95f5_100%)]">
      <div className="noise absolute inset-0 opacity-[.1] mix-blend-multiply" />
      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 [perspective:1000px]">
        <div className="relative h-[clamp(9rem,26vw,18rem)] w-[clamp(9rem,26vw,18rem)] [transform:rotateX(55deg)_rotateZ(-28deg)] [transform-style:preserve-3d]">
          <span className="absolute left-[8%] top-[6%] h-[70%] w-[38%] rounded-[1.4rem] bg-[#222] shadow-[24px_30px_0_#0e0e0e] [transform:translateZ(40px)]" />
          <span className="absolute right-[4%] top-[28%] h-[70%] w-[38%] rounded-[1.4rem] bg-[#2a2a2a] shadow-[24px_30px_0_#0e0e0e] [transform:translateZ(10px)]" />
        </div>
      </div>
    </div>
  );
}

function VideoSlide({ slide, active }: { slide: Slide; active: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const total = 96;
  useEffect(() => {
    if (!playing || !active) return;
    const id = window.setInterval(() => setT((v) => (v + 1) % total), 1000);
    return () => window.clearInterval(id);
  }, [playing, active]);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const btn =
    "flex h-[2.625rem] w-[2.625rem] flex-none items-center justify-center rounded-[.75rem] bg-[#d0d0d01f] shadow-[inset_0_0_0_1px_#ffffff0d] backdrop-blur-[50px] transition-colors hover:bg-[#d0d0d03a]";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#141312] text-oat-100">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#3b3833_0%,#1a1918_55%,#0d0c0b_100%)]" />
      <div className="noise absolute inset-0 opacity-[.12]" />
      <motion.div
        className="absolute inset-x-[10%] top-[18%] h-[52%] rounded-2xl bg-[linear-gradient(135deg,#2a2826,#1c1b19)] shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]"
        animate={playing ? { rotate: [0, 1.2, 0, -1.2, 0] } : { rotate: 0 }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      >
        <div className="absolute inset-4 rounded-xl border border-white/5" />
        <div className="absolute left-6 top-6 h-2 w-24 rounded bg-white/10" />
        <div className="absolute left-6 top-11 h-2 w-40 rounded bg-white/5" />
        <div className="absolute right-6 top-6 h-8 w-8 rounded-lg bg-lime-300/80" />
      </motion.div>

      {!playing && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute left-1/2 top-1/2 z-[3] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.25rem] bg-white/15 shadow-[inset_0_0_0_1px_#ffffff1a] backdrop-blur-[50px] transition-transform hover:scale-105"
          aria-label="Play"
        >
          <Play className="text-[1.6rem]" />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 z-[4] flex flex-col gap-3 p-5 max-md:p-3">
        <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: `${(t / total) * 100}%` }} />
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause className="text-[1rem]" /> : <Play className="text-[1rem]" />}
          </button>
          <span className={cn(btn, "w-auto gap-[.15rem] px-[.9rem] font-mono text-[.8rem] font-medium tabular-nums")}>
            {fmt(t)}
            <span className="text-oat-300">/</span>
            {fmt(total)}
          </span>
          <span className="flex-1" />
          <button type="button" className={cn(btn, "max-md:hidden")} aria-label="Mute">
            <SpeakerHigh className="text-[1rem]" />
          </button>
          <button type="button" className={btn} aria-label="Fullscreen">
            <Expand className="text-[1rem]" />
          </button>
          <a
            href="#"
            className="ml-1 flex h-[2.625rem] items-center gap-2 rounded-[.75rem] bg-oat-100 px-[.9rem] text-[.9rem] font-medium text-ink transition-colors hover:bg-white"
          >
            {slide.link}
            <ArrowRight className="text-[.9rem]" />
          </a>
        </div>
      </div>
    </div>
  );
}

function CaseSlide({ slide }: { slide: Slide }) {
  return (
    <div className="absolute inset-0">
      {slide.company === "Prism" ? <PrismArt /> : <SentinelArt />}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-transparent to-black/40" />
      <div className="absolute inset-0 flex items-end justify-center p-10 max-md:p-5">
        <div className="relative z-10 flex max-w-[25rem] flex-col items-center gap-2 text-center font-medium text-oat-100">
          <p className="para-lg text-balance">{slide.title}</p>
          <LineLink tone="light">{slide.link}</LineLink>
        </div>
      </div>
    </div>
  );
}

export function Customers() {
  const [index, setIndex] = useState(0);
  const baseRef = useRef<HTMLDivElement>(null);
  const [baseW, setBaseW] = useState(0);
  const n = customers.slides.length;

  useEffect(() => {
    const el = baseRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBaseW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const gap = 16;
  const slideW = useMemo(() => baseW * 0.8, [baseW]);
  const step = slideW + gap;
  const x = -(index * step);

  return (
    <section className="relative py-[var(--section-y)]">
      <div className="frame-line" />
      <div className="frame-fade" />
      <div className="frame-fade is-right" />
      <div className="container-rg stack-lg">
        <h3 className="h3 mx-auto max-w-[35rem] text-center text-balance">{customers.title}</h3>
        <div className="flex w-full flex-col px-[var(--card-lg)] max-md:px-0">
          <div ref={baseRef} className="relative z-[3] flex flex-col overflow-hidden">
            <motion.div
              className="flex cursor-grab items-center active:cursor-grabbing"
              style={{ gap, paddingLeft: "10%" }}
              animate={{ x }}
              drag="x"
              dragConstraints={{ left: -(n - 1) * step, right: 0 }}
              dragElastic={0.06}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                const dir =
                  info.offset.x < -70 || info.velocity.x < -350
                    ? 1
                    : info.offset.x > 70 || info.velocity.x > 350
                      ? -1
                      : 0;
                setIndex((i) => Math.min(n - 1, Math.max(0, i + dir)));
              }}
              transition={{ type: "spring", stiffness: 210, damping: 30, mass: 0.9 }}
            >
              {customers.slides.map((s, i) => (
                <div
                  key={i}
                  onClick={() => i !== index && setIndex(i)}
                  className={cn(
                    "relative w-[80%] flex-none overflow-hidden rounded-[var(--radius-md)] transition-opacity duration-500",
                    i === index ? "opacity-100" : "opacity-70",
                  )}
                  style={{ width: slideW || undefined }}
                >
                  <div className="pt-[56.25%]" />
                  {s.kind === "video" ? <VideoSlide slide={s} active={i === index} /> : <CaseSlide slide={s} />}
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="flex h-10 w-10 items-center justify-center rounded-[.75rem] border border-[#efede6] bg-white text-ink transition-colors hover:bg-oat-200 disabled:opacity-40"
              aria-label="Previous"
            >
              <ArrowRight className="rotate-180 text-[.95rem]" />
            </button>
            <div className="mx-2 flex items-center gap-1.5">
              {customers.slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-ink" : "w-1.5 bg-oat-300 hover:bg-oat-400",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(n - 1, i + 1))}
              disabled={index === n - 1}
              className="flex h-10 w-10 items-center justify-center rounded-[.75rem] border border-[#372201] bg-[#fdbe11] text-[#372201] transition-colors hover:bg-[#fbd04a] disabled:opacity-40"
              aria-label="Next"
            >
              <ArrowRight className="text-[.95rem]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

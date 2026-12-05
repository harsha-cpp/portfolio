"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";
import {
  LinearLogo,
  LucidLogo,
  MercedesLogo,
  MihoyoLogo,
  NoteLogo,
  SallaLogo,
  TelkomLogo,
  VpbankLogo,
} from "@/components/svg";

type Slot = { first: React.ReactNode; second: React.ReactNode; phase: number } | React.ReactNode;

const LOGOS: Slot[] = [
  <LinearLogo key="linear" />,
  <MercedesLogo key="mercedes" />,
  <LucidLogo key="lucid" />,
  <MihoyoLogo key="mihoyo" />,
  { first: <NoteLogo />, second: <VpbankLogo />, phase: 0 },
  { first: <TelkomLogo />, second: <SallaLogo />, phase: 0.25 },
];

function isCrossfade(s: Slot): s is { first: React.ReactNode; second: React.ReactNode; phase: number } {
  return typeof s === "object" && s !== null && "first" in (s as object);
}

function Track({ active, duplicate }: { active: boolean; duplicate?: boolean }) {
  return (
    <>
      {LOGOS.map((slot, i) => (
        <div
          key={i}
          className={cn(
            "logo-marquee-item px-8 whitespace-nowrap md:px-12",
            active && "logo-marquee-item--active",
            i === 0 && "logo-marquee-item--first",
            i === LOGOS.length - 1 && "logo-marquee-item--last",
            duplicate && "logo-marquee-duplicate",
          )}
          style={{ animationDelay: `${i * 0.08}s` }}
          aria-hidden={duplicate || undefined}
        >
          {isCrossfade(slot) ? (
            <span className="logo-crossfade" style={{ "--crossfade-phase": slot.phase } as React.CSSProperties}>
              <span className="logo-crossfade-slot logo-crossfade-slot--first">{slot.first}</span>
              <span className="logo-crossfade-slot logo-crossfade-slot--second">{slot.second}</span>
            </span>
          ) : (
            slot
          )}
        </div>
      ))}
    </>
  );
}

/**
 * Customer logos. Static row on desktop (space-between, no mask); on
 * smaller screens the track duplicates itself and scrolls continuously.
 * Two slots cross-fade between a pair of logos every 7s.
 */
export function LogoMarquee({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div
      ref={ref}
      className={cn(
        "relative mx-auto flex h-20 items-center overflow-hidden px-6 mask-[linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] logo-marquee--static-desktop",
        className,
      )}
    >
      <div className={cn("logo-marquee-track text-night", active && "logo-marquee-track--active")}>
        <Track active={active} />
        <Track active={active} duplicate />
        <Track active={active} duplicate />
        <Track active={active} duplicate />
      </div>
    </div>
  );
}

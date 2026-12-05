"use client";

import { Fragment, useMemo, useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.45, 0, 0.55, 1] as const;

function decoys(exclude: number, count = 3, radix = 10) {
  const out = new Set<number>();
  while (out.size < count) {
    const n = Math.floor(Math.random() * radix);
    if (n !== exclude) out.add(n);
  }
  return Array.from(out);
}

function RollingNumber({
  number,
  index,
  startCount,
  startDelayOffset = 0,
}: {
  number: string;
  index: number;
  startCount: boolean;
  startDelayOffset?: number;
}) {
  const direction = index % 2 === 0 ? "down" : "up";
  const fillers = useMemo(() => decoys(Number(number)), [number]);
  const travel = 100 * fillers.length;
  const initial = { transform: `translateY(${direction === "down" ? "-100%" : "100%"})` };
  const animate = startCount
    ? { transform: `translateY(${direction === "down" ? `${travel}%` : `-${travel}%`})` }
    : initial;
  return (
    <span className="rolling-number relative inline-flex items-center overflow-y-clip">
      <motion.div className="absolute inset-0 flex items-center">
        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 1, ease: "circInOut", delay: startDelayOffset + 0.1 * index }}
          className={cn("absolute inset-0 flex flex-col will-change-transform", direction === "down" && "flex-col-reverse")}
        >
          {fillers.map((n, i) => (
            <span key={i} suppressHydrationWarning>
              {n}
            </span>
          ))}
          <span>{number}</span>
        </motion.div>
      </motion.div>
      <span className="opacity-0">{number}</span>
    </span>
  );
}

function OtherChar({
  char,
  index,
  startCount,
  startDelayOffset = 0,
  className,
}: {
  char: string;
  index: number;
  startCount: boolean;
  startDelayOffset?: number;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: startCount ? 1 : 0 }}
      transition={{ duration: 0.4, ease: EASE, delay: startDelayOffset + 0.1 * index }}
      className={cn("-mb-3 inline-flex items-center overflow-y-clip pb-3", className)}
    >
      {char}
    </motion.span>
  );
}

/**
 * "<1 min" / "80+" style headline stat: every digit spins through three
 * decoy numbers before settling, alternating direction per digit.
 */
export function RollingStat({
  stat,
  className,
  otherCharClassName = "",
  startCount,
  startInView,
  startDelayOffset,
  resetKey,
}: {
  stat: string;
  className?: string;
  otherCharClassName?: string;
  startCount?: boolean;
  startInView?: boolean;
  startDelayOffset?: number;
  resetKey?: string | number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 1, once: true });
  const value = stat || "0";
  const shouldStart = typeof startCount === "boolean" ? startCount : !!startInView && inView;

  const digitIndex: number[] = [];
  let d = 0;
  for (const ch of value) {
    if (/\d/.test(ch)) {
      digitIndex.push(d);
      d += 1;
    } else digitIndex.push(-1);
  }

  return (
    <div ref={ref} className={cn("rolling-stat whitespace-nowrap", className)}>
      {value.split("").map((ch, i) => {
        if (ch === " ") {
          return (
            <Fragment key={`space-${i}`}>
              <span /> {" "}
            </Fragment>
          );
        }
        if (/\d/.test(ch)) {
          return (
            <RollingNumber
              key={`number-${ch}-${i}-${resetKey ?? ""}`}
              index={digitIndex[i]}
              number={ch}
              startCount={shouldStart}
              startDelayOffset={startDelayOffset}
            />
          );
        }
        return (
          <OtherChar
            key={`other-${ch}-${i}-${resetKey ?? ""}`}
            char={ch}
            index={i}
            startCount={shouldStart}
            startDelayOffset={startDelayOffset}
            className={otherCharClassName}
          />
        );
      })}
    </div>
  );
}

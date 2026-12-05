"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import styles from "./GradientBars.module.css";

interface Props {
  gradient: string;
  background?: string;
  className?: string;
  /** Scroll-trigger start/end (GSAP syntax). */
  start?: string;
  end?: string;
}

const BAR = 80;

/**
 * The signature "staircase" gradient: 80px columns whose vertical offset grows with distance from
 * the center column, scrubbed by scroll position. Faithful port of the site's GSAP implementation.
 */
export function GradientBars({ gradient, background, className, start = "top 70%", end = "bottom 100%" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let ctx: gsap.Context | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const build = () => {
      ctx?.revert();
      ctx = gsap.context(() => {
        root.innerHTML = "";
        let count = Math.ceil(window.innerWidth / BAR);
        if (count % 2 === 0) count += 1;
        const trackWidth = count * BAR;
        const center = Math.floor(count / 2);
        const shift = center * BAR + BAR / 2;

        const track = document.createElement("div");
        track.className = "barTrack";
        Object.assign(track.style, {
          width: `${trackWidth}px`,
          position: "absolute",
          left: "50%",
          top: "0",
          transform: `translateX(-${shift}px)`,
          display: "flex",
          alignItems: "stretch",
          height: "100%",
        });
        root.appendChild(track);
        for (let i = 0; i < count; i++) {
          const bar = document.createElement("div");
          bar.className = "bar";
          bar.style.width = `${BAR}px`;
          bar.style.boxSizing = "border-box";
          track.appendChild(bar);
        }
        gsap.utils.toArray<HTMLElement>(".bar", track).forEach((bar, i) => {
          const y = Math.abs(i - center) * BAR;
          gsap.to(bar, {
            y,
            ease: "none",
            scrollTrigger: { trigger: root, start, end, scrub: true },
            modifiers: { y: (v: string) => `${Math.round(parseFloat(v))}px` },
          });
        });
      }, root);
    };

    build();
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(build, 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
      ctx?.revert();
      root.innerHTML = "";
    };
  }, [start, end]);

  const style = { "--gradient": gradient, "--background": background } as CSSProperties;
  return <div ref={ref} className={cn(styles.Gradient, className)} style={style} aria-hidden="true" />;
}

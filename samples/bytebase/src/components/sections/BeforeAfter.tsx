"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";
import { Rive } from "@/components/ui/Rive";

const FULL = 1392; // artboard width — the number property is the divider's x position

type Mode = "initial" | "before" | "after";

const BUTTONS: { value: Exclude<Mode, "initial">; position: string; theme: string }[] = [
  { value: "before", position: "left-4", theme: "border-night-25 bg-night-50 text-white" },
  { value: "after", position: "right-4", theme: "text-night border-white bg-white" },
];

/**
 * "Before / After" comparison. Desktop: a single Rive scene whose
 * divider is driven by the `numberProperty` view-model input — it slides in
 * on first view (3s), the buttons animate it to either end (600ms) and the
 * scene itself reports cursor hints (`arrows` → ew-resize) via Rive events.
 * Mobile: a draggable wide artboard with a native select to switch scenes.
 */
export function BeforeAfter({
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: {
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}) {
  const labels = { before: beforeLabel, after: afterLabel };
  const selectId = useId();
  const [mode, setMode] = useState<Mode>("initial");
  const [swapping, setSwapping] = useState(false);
  const [committed, setCommitted] = useState<Mode>("initial");
  const [dragX, setDragX] = useState(0);
  const [divider, setDivider] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });
  const startedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const currentRef = useRef(0);
  const getterRef = useRef<(() => number) | null>(null);
  const bindGetter = useCallback((get: () => number) => {
    getterRef.current = get;
  }, []);

  const animateTo = useCallback((target: number, duration = 600) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const from = getterRef.current?.() ?? currentRef.current;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const v = from + (target - from) * (1 - (1 - p) ** 3);
      currentRef.current = v;
      setDivider(v);
      rafRef.current = p < 1 ? requestAnimationFrame(step) : null;
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (inView && !startedRef.current) {
      startedRef.current = true;
      animateTo(FULL, 3000);
    }
  }, [inView, animateTo]);

  const select = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    setSwapping(true);
    setDragX(0);
    animateTo(next === "before" ? FULL : 0);
    setTimeout(() => {
      setCommitted(next);
      requestAnimationFrame(() => setSwapping(false));
    }, 200);
  };

  // Mobile drag
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startOffset = useRef(0);
  const maxDrag = useRef(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    startX.current = e.clientX;
    startOffset.current = dragX;
    const vw = viewportRef.current?.offsetWidth ?? 0;
    maxDrag.current = Math.max(0, (contentRef.current?.offsetWidth ?? 0) - vw);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - startX.current;
    setDragX(Math.min(Math.max(startOffset.current - dx, 0), maxDrag.current));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const isAfter = mode === "after";
  const mobileSrc =
    committed === "after"
      ? "/rives/homepage/before-after-mobile-after-390x700.riv"
      : "/rives/homepage/before-after-mobile-before-390x700.riv";

  return (
    <div ref={sectionRef} className={cn("w-full", className)}>
      {/* Mobile */}
      <div
        className={cn(
          "relative w-full cursor-grab overflow-hidden rounded-xl active:cursor-grabbing md:hidden",
          isAfter ? "bg-night-75" : "bg-slate-40",
        )}
        style={{ touchAction: "pan-y" }}
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <label
          htmlFor={selectId}
          aria-label="View"
          className={cn(
            "absolute top-3 left-3 z-20 flex cursor-pointer items-center gap-2 rounded-md border px-[14px] py-2.5",
            isAfter ? "bg-night-50 border-night-25" : "bg-slate-60 border-slate-100",
          )}
        >
          <span className={cn("text-btn-link pointer-events-none", isAfter ? "text-white" : "text-night-75")}>
            {isAfter ? afterLabel : beforeLabel}
          </span>
          <svg className={cn("pointer-events-none size-2.5 -rotate-90", isAfter ? "text-white" : "text-night-75")}>
            <use href="#icon-caret" />
          </svg>
          <select
            id={selectId}
            value={mode === "initial" ? "before" : mode}
            onChange={(e) => select(e.target.value as Mode)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            <option value="before">{beforeLabel}</option>
            <option value="after">{afterLabel}</option>
          </select>
        </label>
        <div style={{ transform: `translateX(-${dragX}px)` }}>
          <div
            ref={contentRef}
            className={cn("w-full transition-opacity duration-200", swapping ? "opacity-0" : "opacity-100")}
          >
            <Rive key={mobileSrc} src={mobileSrc} maxWidth={390} aspectRatio="390 / 700" className="w-full" />
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="relative max-md:hidden">
        <Rive
          src="/rives/homepage/before-after-desktop-1392x700.riv"
          maxWidth={FULL}
          aspectRatio="1392 / 700"
          events={["cursor", "arrows"]}
          autoBind
          viewModelNumberInput={{ path: "numberProperty", value: divider, onBind: bindGetter }}
        />
        {BUTTONS.map((b) => (
          <button
            key={b.value}
            type="button"
            aria-pressed={mode === b.value}
            onClick={() => select(b.value)}
            className={cn(
              "text-btn-link absolute top-4 z-20 cursor-pointer rounded-md border px-[14px] py-2.5 transition-colors duration-200",
              b.position,
              b.theme,
            )}
          >
            {labels[b.value]}
          </button>
        ))}
      </div>
    </div>
  );
}

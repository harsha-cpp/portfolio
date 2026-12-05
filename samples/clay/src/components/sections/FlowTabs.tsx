"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { flow } from "@/lib/content";
import { cn } from "@/lib/cn";
import { SpreadsheetUI } from "./SpreadsheetUI";

const DURATION = 5200;

export function FlowTabs() {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [overflowing, setOverflowing] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const check = () => setOverflowing(el.scrollWidth > el.clientWidth + 2);
    const ro = new ResizeObserver(check);
    ro.observe(el);
    check();
    return () => ro.disconnect();
  }, []);
  const inView = useInView(ref, { amount: 0.35 });
  const n = flow.tabs.length;

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), DURATION);
    return () => window.clearTimeout(id);
  }, [active, cycle, inView, n]);

  const tab = flow.tabs[active];

  return (
    <section ref={ref} className="relative z-[2] py-[var(--section-y)]">
      <div className="container-rg stack-md">
        <div className="mx-auto flex max-w-[40rem] flex-col items-center gap-[.3rem] text-center">
          <h2 className="h2 text-balance">{flow.title}</h2>
        </div>

        <div className={cn("grid w-full place-items-center gap-8", `theme-${tab.theme}`)}>
          <div className="relative flex min-h-[3.3rem] max-w-[37rem] flex-col items-center text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                className="para-md text-balance"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                {tab.text}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative flex w-[calc(100%-var(--card-lg)*2-2px)] items-center justify-center overflow-hidden max-md:w-full">
            <div
              ref={railRef}
              className={cn(
                "no-scrollbar flex min-h-8 flex-1 items-center gap-2 overflow-x-auto px-6 pr-2",
                overflowing ? "justify-start" : "justify-center",
              )}
            >
              {flow.tabs.map((t, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => {
                      setActive(i);
                      setCycle((c) => c + 1);
                    }}
                    className={cn(
                      `theme-${t.theme}`,
                      "relative flex-none overflow-hidden whitespace-nowrap rounded-[.75rem] bg-oat-200 px-4 py-2 text-[.875rem] font-medium text-ink transition-colors duration-300 hover:bg-oat-300/60",
                      isActive && "bg-[var(--btn-dark)] hover:bg-[var(--btn-dark)]",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        key={`${cycle}-${active}`}
                        className="absolute inset-y-0 left-0 z-0 bg-[var(--bg-2)] opacity-40"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: inView ? DURATION / 1000 : 0, ease: "linear" }}
                      />
                    )}
                    <span className="relative z-[1]">{t.label}</span>
                  </button>
                );
              })}
            </div>
            {overflowing && (
              <>
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-white/0" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-white/0" />
              </>
            )}
          </div>

          <div className="relative flex w-full flex-col items-center justify-end">
            <div className="relative w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--bg-2)] transition-colors duration-700 ease-clay">
              <div className="pt-[32.25%] max-md:pt-[78%]" />
              <div className="noise pointer-events-none absolute inset-0 opacity-[.07] mix-blend-multiply" />
              <div className="absolute inset-x-[2.25rem] bottom-0 top-[2.5rem] max-md:inset-x-3 max-md:top-6">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    className="absolute inset-0"
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                  >
                    <SpreadsheetUI table={tab.table} theme={tab.theme} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[45%] overflow-hidden rounded-b-[calc(var(--radius-lg)-2px)]">
                <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-[var(--bg-2)] opacity-30" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="frame-line is-bottom" />
      <div className="frame-fade" />
      <div className="frame-fade is-right" />
    </section>
  );
}

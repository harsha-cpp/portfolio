"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navSections, type NavSection } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Search, ArrowUpRight } from "@/components/ui/Icons";

const adTone: Record<string, string> = {
  lime: "from-[#cbd810] via-[#7f7f00] to-[#102b03]",
  ube: "from-[#c8bbfb] via-[#6d4cd6] to-[#160038]",
  pomegranate: "from-[#fcbabe] via-[#c22e3d] to-[#3a0308]",
  blueberry: "from-[#83c4ff] via-[#395afa] to-[#001433]",
};

function LinkIcon({ label }: { label: string }) {
  // Deterministic little glyph per link so every row reads as an icon tile.
  const code = label.charCodeAt(0) + label.length;
  const shapes = [
    <circle key="c" cx="10" cy="10" r="4.2" fill="currentColor" />,
    <rect key="r" x="5.5" y="5.5" width="9" height="9" rx="2.2" fill="currentColor" />,
    <path key="t" d="M10 5l5 9H5z" fill="currentColor" />,
    <path key="d" d="M10 4.5l5.5 5.5-5.5 5.5L4.5 10z" fill="currentColor" />,
    <path key="p" d="M6 6h8v2.5H6zM6 11.5h8V14H6z" fill="currentColor" />,
    <path key="w" d="M4 12c2-4 4-4 6 0s4 4 6 0" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />,
  ];
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 text-ink" aria-hidden>
      {shapes[code % shapes.length]}
    </svg>
  );
}

function Dropdown({ section }: { section: NavSection }) {
  return (
    <div className="flex gap-8 px-[clamp(.706rem,.454rem+1.092vw,1.5rem)] pb-6 pt-20">
      <div
        className="grid min-w-0 flex-1 gap-8"
        style={{ gridTemplateColumns: `repeat(${section.groups.length}, minmax(0, 1fr))` }}
      >
        {section.groups.map((g) => (
          <div key={g.header} className="flex flex-col gap-3">
            <div className="text-[.625rem] font-semibold uppercase leading-[1.2] tracking-[.08em] text-[#79756d]">
              {g.header}
            </div>
            <ul className="flex flex-col">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href="#"
                    className="group/nl flex items-start gap-2 py-[.31rem] transition-colors hover:text-oat-400"
                  >
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[.5rem] bg-oat-200 transition-colors group-hover/nl:bg-oat-300/60">
                      <LinkIcon label={l.label} />
                    </span>
                    <span className="flex w-full flex-col gap-[.15rem] pt-[.35rem]">
                      <span className="text-[.87rem] font-[550] leading-[1.4] text-ink group-hover/nl:text-oat-400">
                        {l.label}
                      </span>
                      {l.desc && (
                        <span className="max-w-[19ch] text-[.8rem] leading-[1.4] text-oat-400">{l.desc}</span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="min-w-[clamp(16rem,12rem+8vw,21.88rem)]">
        <Link
          href="#"
          className={cn(
            "relative block h-full min-h-[14rem] w-full overflow-clip rounded-2xl bg-gradient-to-br text-white",
            adTone[section.ad.tone],
          )}
        >
          <div className="absolute inset-0 opacity-[.35] [background-image:radial-gradient(circle_at_30%_20%,white,transparent_45%),radial-gradient(circle_at_80%_70%,white,transparent_35%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
          <div className="absolute inset-0 z-[2] flex flex-col justify-end gap-1 p-4">
            <div className="font-mono text-[.7rem] font-semibold uppercase tracking-[.09em]">{section.ad.eyebrow}</div>
            <div className="max-w-[24ch] text-[1.1rem] font-semibold leading-[1.25] [text-shadow:0_1px_12px_rgba(0,0,0,.35)]">
              {section.ad.title}
            </div>
          </div>
          <ArrowUpRight className="absolute right-4 top-4 z-[2] text-[1.2rem]" />
        </Link>
      </div>
    </div>
  );
}

export function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const open = useCallback((label: string) => {
    if (timer.current) clearTimeout(timer.current);
    setActive(label);
  }, []);
  const scheduleClose = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 120);
  }, []);

  useEffect(() => {
    if (!active) return;
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    setHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const section = navSections.find((s) => s.label === active) ?? null;

  return (
    <header className="sticky top-0 z-[100]" onMouseLeave={scheduleClose}>
      <div className="relative mx-auto w-[95%] max-w-[125rem]">
        {/* dropdown */}
        <AnimatePresence>
          {section && (
            <motion.div
              key="dropdown"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height, opacity: 1 }}
              exit={{ height: 0, opacity: 0, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
              transition={{ height: { duration: 0.42, ease: [0.19, 1, 0.22, 1] }, opacity: { duration: 0.2 } }}
              className="absolute inset-x-0 top-0 z-0 overflow-hidden rounded-b-[1.5rem] border border-oat-300/50 bg-white shadow-[0_24px_60px_-30px_rgba(27,26,24,.25)]"
              onMouseEnter={() => open(section.label)}
            >
              <div ref={contentRef}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={section.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    <Dropdown section={section} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* bar */}
        <div className="relative z-10 flex items-center justify-between rounded-b-[1.5rem] border-[.5px] border-t-0 border-oat-300/50 bg-white px-6 pb-[.53rem] pt-[.47rem]">
          <div className="flex items-center">
            <Link href="/" className="mr-3 flex w-[clamp(3rem,2.143rem+4.29vw,7rem)] items-center">
              <BrandLogo className="text-[1.1rem]" />
            </Link>
            <ul className="hidden items-center lg:flex">
              {navSections.map((s) => (
                <li key={s.label} className="px-[.13rem]">
                  <button
                    type="button"
                    onMouseEnter={() => open(s.label)}
                    onFocus={() => open(s.label)}
                    className={cn(
                      "group/nav relative inline-flex max-h-[2.625rem] items-center justify-center px-2 py-[.65rem] text-[.875rem] font-medium leading-[1.5] transition-colors",
                      active === s.label ? "text-oat-400" : "text-ink hover:text-oat-400",
                    )}
                  >
                    <span className="relative block overflow-clip">
                      <span className="block transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/nav:-translate-y-full">
                        {s.label}
                      </span>
                      <span className="absolute inset-0 block translate-y-full transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/nav:translate-y-0">
                        {s.label}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
              <li className="px-[.13rem]">
                <Link
                  href="#"
                  onMouseEnter={scheduleClose}
                  className="group/nav relative inline-flex max-h-[2.625rem] items-center justify-center px-2 py-[.65rem] text-[.875rem] font-medium leading-[1.5] text-ink transition-colors hover:text-oat-400"
                >
                  <span className="relative block overflow-clip">
                    <span className="block transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/nav:-translate-y-full">
                      Pricing
                    </span>
                    <span className="absolute inset-0 block translate-y-full transition-transform duration-[350ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/nav:translate-y-0">
                      Pricing
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="ml-auto flex items-center gap-[.5em] text-[.8rem]" onMouseEnter={scheduleClose}>
            <button
              type="button"
              className="hidden items-center gap-[.35em] rounded-[.5em] p-[.5em] text-ink transition-colors hover:bg-oat-200 md:flex"
              aria-label="Search"
            >
              <Search className="text-[1rem]" />
              <span className="flex items-center gap-[.15em] text-[.75rem] font-medium text-oat-400">
                <kbd className="font-sans">⌘</kbd>
                <kbd className="font-sans">K</kbd>
              </span>
            </button>
            <span className="mx-1 hidden h-5 w-px bg-[#bfc4cd] md:block" />
            <Link
              href="#"
              className="hidden whitespace-nowrap rounded-[.5rem] px-[1em] py-[.5em] font-medium text-ink transition-colors hover:text-oat-400 md:block"
            >
              Log in
            </Link>
            <Button variant="oat" size="sm" className="hidden md:inline-flex">
              Book a walkthrough
            </Button>
            <Button variant="dark" size="sm">
              Try it free
            </Button>
            <button
              type="button"
              className="ml-1 flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-[.5rem] lg:hidden"
              aria-label="Menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span
                className={cn(
                  "h-[1.5px] w-5 bg-ink transition-transform",
                  mobileOpen && "translate-y-[6.5px] rotate-45",
                )}
              />
              <span className={cn("h-[1.5px] w-5 bg-ink transition-opacity", mobileOpen && "opacity-0")} />
              <span
                className={cn(
                  "h-[1.5px] w-5 bg-ink transition-transform",
                  mobileOpen && "-translate-y-[6.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute inset-x-0 top-full mt-2 max-h-[calc(100vh-5rem)] overflow-auto rounded-[1.5rem] border border-oat-300/50 bg-white p-5 shadow-xl lg:hidden"
            >
              {navSections.map((s) => (
                <details key={s.label} className="group border-b border-oat-200 py-3 last:border-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium">
                    {s.label}
                    <span className="text-oat-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="grid grid-cols-2 gap-4 pt-3">
                    {s.groups.map((g) => (
                      <div key={g.header}>
                        <div className="mb-2 text-[.625rem] font-semibold uppercase tracking-[.08em] text-[#79756d]">
                          {g.header}
                        </div>
                        <ul className="flex flex-col gap-2">
                          {g.links.map((l) => (
                            <li key={l.label} className="text-[.9rem] font-medium">
                              {l.label}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="oat" size="sm" className="w-full max-w-none">
                  Book a walkthrough
                </Button>
                <Button variant="dark" size="sm" className="w-full max-w-none" arrow>
                  Try it free
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

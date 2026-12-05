"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { RoleCard, RoleTab } from "@/lib/content/product";
import { cn } from "@/lib/utils";

const EASE = [0.45, 0, 0.55, 1] as const;
const CARD_SLIDE = [
  { x: "20px", y: "0px", delay: "0.08s" },
  { x: "0px", y: "20px", delay: "0s" },
  { x: "-20px", y: "0px", delay: "0.08s" },
];

function Card({ card, index }: { card: RoleCard; index: number }) {
  const slide = CARD_SLIDE[index] ?? { x: "0px", y: "0px", delay: "0s" };
  return (
    <div
      className="role-card border-night-25 bg-night-75 md-large:p-9 flex flex-col justify-between border p-6 gap-4"
      style={{ "--card-x": slide.x, "--card-y": slide.y, "--card-delay": slide.delay } as React.CSSProperties}
    >
      <div>
        <h3 className="text-heading-6 text-white" dangerouslySetInnerHTML={{ __html: card.heading }} />
        <p
          className="text-body-18 mt-4 text-pretty text-white/75 md:max-w-[364px]"
          dangerouslySetInnerHTML={{ __html: card.content }}
        />
      </div>
    </div>
  );
}

/** Dark "who it's for" section: pill tabs with a sliding white indicator and three cards that glide in. */
export function RoleTabs({ heading, tabs }: { heading: string; tabs: RoleTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  if (!tab) return null;
  return (
    <div>
      <h2
        className="text-heading-4 mx-auto mb-12 max-w-md text-center text-white"
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <div className="space-80">
        <div className="relative md:hidden">
          <label htmlFor="role-tabs-select" className="sr-only">
            Select role
          </label>
          <select
            id="role-tabs-select"
            value={active}
            onChange={(e) => setActive(Number(e.target.value))}
            className="text-btn-link border-night-25 bg-night-50 block w-full appearance-none rounded-md border py-2.5 pr-9 pl-[14px] text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {tabs.map((t, i) => (
              <option key={t.id} value={i}>
                {t.label}
              </option>
            ))}
          </select>
          <svg className="pointer-events-none absolute top-1/2 right-[14px] size-2.5 -translate-y-1/2 -rotate-90 text-white" aria-hidden="true">
            <use href="#icon-caret" />
          </svg>
        </div>
        <div className="hidden justify-center md:flex">
          <div
            role="tablist"
            aria-label="Role tabs"
            className="border-night-25 bg-night-50 relative inline-flex w-fit items-center gap-0.5 rounded-md border p-1.5"
          >
            {tabs.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id}
                  id={`role-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`role-panel-${t.id}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "ease-motion text-btn-link relative z-10 cursor-pointer rounded px-3.5 py-2.5 transition-colors duration-300",
                    "focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none",
                    isActive ? "text-night" : "text-white/75 hover:text-white",
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="role-tab-pill"
                      className="absolute inset-0 rounded bg-white"
                      transition={{ duration: 0.35, ease: EASE }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div
          key={tab.id}
          id={`role-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`role-tab-${tab.id}`}
          className="md-large:grid-cols-3 md-large:[--slide:1] grid w-full grid-cols-1 gap-6 [--slide:0]"
        >
          {tab.cards.map((c, i) => (
            <Card key={c.heading} card={c} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

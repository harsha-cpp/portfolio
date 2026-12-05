"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FeatureSection, Plan, PlanValue } from "@/lib/content/pricing";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/svg/extra";

function Cell({ value, feature, plan }: { value: PlanValue; feature: string; plan: string }) {
  if (value === true) {
    return (
      <span aria-label={`${feature} is included in ${plan}`}>
        <CheckIcon />
      </span>
    );
  }
  if (value === false) {
    return (
      <span aria-label={`${feature} is not included in ${plan}`}>
        <span className="text-slate-100">—</span>
      </span>
    );
  }
  return <span className="text-body-16">{value}</span>;
}

/** Plan comparison matrix. The plan header row pins beneath the site header while the table scrolls. */
export function PricingTable({ plans, sections }: { plans: Plan[]; sections: FeatureSection[] }) {
  const tableRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = tableRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 76;
      setPinned(r.top < headerH && r.bottom > headerH + 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={tableRef} className="border-slate-80 relative overflow-clip border border-b-0" aria-label="Feature comparison table">
      <div
        className={cn("ease-motion z-50 bg-white transition-[top] duration-300", pinned ? "sticky top-[var(--header-height)]" : "relative")}
        aria-label="Column headers"
      >
        <div className="border-slate-80 max-sm:divide-slate-80 grid grid-cols-3 border-b max-sm:divide-x md:grid-cols-4">
          <div className="h-16 bg-white max-md:hidden" />
          {plans.map((p) => (
            <div key={p.id} className="flex items-center gap-6 bg-white max-md:justify-center sm:pr-2">
              <div
                className={cn(
                  "sm:border-slate-80 sm:bg-slate-20 ease-motion flex w-14 shrink-0 items-center justify-center self-stretch transition-[width] duration-300 sm:border-r",
                  pinned ? "md:w-14" : "md:w-16",
                )}
              >
                <Image
                  src={p.icon}
                  alt={p.title}
                  width={48}
                  height={48}
                  unoptimized
                  className={cn("opacity-100 ease-motion size-10 transition-[width,height] duration-300", !pinned && "md:size-12")}
                />
              </div>
              <p className="text-[1.125rem] leading-none tracking-[-0.03em] max-sm:hidden">{p.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-12" aria-label="Table body">
        {sections.map((section) => (
          <div key={section.id}>
            <div className="border-slate-80 ease-motion sticky z-40 border-b bg-white px-4 py-4 transition-[top] duration-300 md:static md:px-8 top-[56px]">
              <p className="text-[1.125rem] leading-[1.2] font-semibold tracking-[0.01em]">{section.name}</p>
            </div>
            {section.features.map((f) => (
              <div key={f.id}>
                <div className="hidden md:grid md:grid-cols-4">
                  <div className="border-slate-80 text-body-16 text-night-25 border-b px-8 py-4">{f.name}</div>
                  {plans.map((p) => (
                    <div key={p.id} className="border-slate-80 flex items-center border-b px-6 py-4 md:px-8">
                      <Cell value={f.plans[p.id]} feature={f.name} plan={p.title} />
                    </div>
                  ))}
                </div>
                <div className="border-slate-80 border-b md:hidden">
                  <div className="text-body-20 text-night-25 p-4">{f.name}</div>
                  <div className="grid grid-cols-3 gap-2 pb-4 md:px-4">
                    {plans.map((p) => (
                      <div key={p.id} className="flex flex-col items-center gap-y-1.5">
                        <Cell value={f.plans[p.id]} feature={f.name} plan={p.title} />
                        <span className="text-night-50 text-[0.875rem] leading-tight">{p.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

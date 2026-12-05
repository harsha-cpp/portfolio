"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { DoubleArrow } from "@/components/ui/Icon";

export interface FaqItem {
  question: string;
  answer: string;
}

/** Bordered accordion; the first answer is open by default. */
export function Faq({ heading, items }: { heading: string; items: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
      <h2 className="text-heading-4 shrink-0 md:pl-[54px] lg:w-[380px]">{heading}</h2>
      <div className="border-slate-80 divide-slate-80 w-full divide-y border lg:max-w-[826px]">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <button
              key={item.question}
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-content-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="focus-visible:ring-cobalt flex w-full cursor-pointer items-start text-left focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
            >
              <div className="flex flex-1 flex-col overflow-hidden p-6">
                <p className="text-intro leading-[1.15] tracking-[-0.03em]">{item.question}</p>
                <motion.div
                  id={`faq-content-${i}`}
                  className="overflow-hidden"
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.45, 0, 0.55, 1] }}
                >
                  <p className="text-body-18 text-night-25 pt-4">{item.answer}</p>
                </motion.div>
              </div>
              <div className="border-slate-80 flex w-12 shrink-0 items-start justify-center self-stretch border-l pt-[30px] md:w-[73px]">
                <div className={cn("transition-transform duration-300", isOpen && "rotate-180")}>
                  <DoubleArrow className="h-[15px] w-[15px]" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

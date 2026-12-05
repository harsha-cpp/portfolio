"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { reps } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LineLink } from "@/components/ui/LineLink";
import { Callouts } from "@/components/ui/Callouts";

const RepsScene = dynamic(() => import("@/components/three/RepsScene").then((m) => m.RepsScene), { ssr: false });

export function Reps() {
  return (
    <section className="pb-[var(--section-y)] pt-0">
      <div className="container-rg">
        <div className="theme-oat flex flex-col gap-8 rounded-[var(--radius-lg)] bg-oat-200 p-[var(--card-lg)] text-ink">
          <div className="grid grid-cols-2 items-start justify-between gap-x-8 gap-y-4 pb-4 max-lg:grid-cols-1 max-lg:pb-0">
            <motion.div
              className="flex max-w-[35rem] flex-col items-start gap-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            >
              <Eyebrow className="text-slushie-400">{reps.eyebrow}</Eyebrow>
              <h3 className="h3 text-balance">
                {reps.title} <span className="text-slushie-400">{reps.span}</span>
              </h3>
              <LineLink tone="slushie">{reps.link}</LineLink>
            </motion.div>
            <motion.div
              className="flex w-full max-w-[31rem] flex-col items-start gap-5 pt-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
            >
              <p className="para-md text-balance">{reps.text}</p>
              <Callouts items={reps.callouts} row />
            </motion.div>
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-rg)] bg-oat-100">
            <div className="pt-[45%] max-md:pt-[70%]" />
            <RepsScene />
          </div>
        </div>
      </div>
    </section>
  );
}

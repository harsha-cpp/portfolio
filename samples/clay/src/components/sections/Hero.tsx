"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { hero } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { HeroCli } from "./HeroCli";

const HeroScene = dynamic(() => import("@/components/three/HeroScene").then((m) => m.HeroScene), {
  ssr: false,
});

const ease = [0.19, 1, 0.22, 1] as const;

export function Hero() {
  const words = hero.title.split(" ");
  return (
    <section className="relative flex h-[120vh] max-h-[67rem] min-h-[52rem] flex-col items-center justify-end overflow-hidden bg-green-hero max-lg:h-[46rem] max-lg:max-h-[57rem] max-lg:min-h-0 max-md:h-[44rem] max-sm:h-[40rem] max-sm:max-h-none">
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <div className="container-rg relative z-10 mb-[calc(20vh+3rem)] flex items-end justify-between gap-6 px-[var(--card-lg)] pb-[4.5rem] text-oat-100 max-lg:mb-12 max-lg:flex-col max-lg:items-start max-lg:pb-8 max-md:mb-[10vh] max-sm:mb-12 max-sm:gap-4">
        <div className="flex max-w-[45rem] flex-col items-start gap-[.875rem] max-lg:max-w-[35rem] max-md:max-w-[25rem] max-sm:max-w-[20rem]">
          <h1 className="h1 text-balance">
            {words.map((w, i) => (
              <span key={i}>
                <span className="-mb-[.12em] inline-block overflow-hidden pb-[.12em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.15, ease, delay: 0.12 + i * 0.07 }}
                  >
                    {w}
                  </motion.span>
                </span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          className="stack-md relative max-w-[24rem] max-lg:w-full"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.55 }}
        >
          <p className="para-lg max-w-[20rem] text-balance max-lg:max-w-[24rem] max-sm:max-w-[18rem]">{hero.text}</p>
          <div className="relative z-[3] flex w-full flex-wrap items-center gap-[.625rem]">
            <Button variant="light" size="lg" arrow>
              {hero.primary}
            </Button>
            <Button variant="lime" size="lg">
              {hero.secondary}
            </Button>
          </div>
          <HeroCli />
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[20vh] bg-gradient-to-b from-white/0 to-white max-lg:h-12 max-md:h-[10vh] max-sm:h-12" />
    </section>
  );
}

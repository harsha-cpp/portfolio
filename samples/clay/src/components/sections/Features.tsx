"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { features, featureTags, type Feature } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Callouts } from "@/components/ui/Callouts";

const scenes = {
  data: dynamic(() => import("@/components/three/FeatureScenes").then((m) => m.DataScene), { ssr: false }),
  agents: dynamic(() => import("@/components/three/FeatureScenes").then((m) => m.AgentsScene), { ssr: false }),
  orchestration: dynamic(() => import("@/components/three/FeatureScenes").then((m) => m.OrchestrationScene), {
    ssr: false,
  }),
  execution: dynamic(() => import("@/components/three/FeatureScenes").then((m) => m.ExecutionScene), {
    ssr: false,
  }),
};

function PillDeck({ active }: { active: number }) {
  return (
    <div className="mr-auto grid auto-cols-auto grid-flow-col">
      {featureTags.map((t, i) => {
        const isActive = i === active;
        return (
          <motion.span
            key={t}
            layout
            className={cn(
              "relative -mr-[3.3rem] flex h-8 items-center justify-center rounded-full border border-[var(--bg-1)] px-3 font-mono text-[.75rem] font-semibold uppercase tracking-[.25em]",
              isActive
                ? "z-10 w-auto bg-[var(--fg)] text-[var(--btn-light)]"
                : "z-[2] w-[4.25rem] bg-[var(--bg-3)] text-transparent",
            )}
            style={{ zIndex: isActive ? 10 : 4 - i }}
            initial={false}
            whileInView={isActive ? { scale: [0.96, 1] } : undefined}
            viewport={{ once: true, amount: 0.8 }}
          >
            {t}
          </motion.span>
        );
      })}
    </div>
  );
}

function FeatureCard({ f, i }: { f: Feature; i: number }) {
  const Scene = scenes[f.scene];
  const last = i === features.length - 1;
  return (
    <div
      className={cn(
        `theme-${f.theme}`,
        i === 0 && "rounded-t-[3rem]",
        last && "overflow-hidden rounded-b-[var(--radius-lg)]",
      )}
    >
      <div
        className={cn(
          "relative z-[1] grid grid-cols-2 rounded-t-[var(--radius-lg)] bg-[var(--bg-1)] text-[var(--text-1)] max-lg:grid-cols-1",
          !last && "-mb-12 pb-12",
        )}
        style={{ zIndex: i + 1 }}
      >
        <div
          className={cn(
            "flex flex-col justify-between gap-8 pl-[var(--card-lg)] pr-0 pt-[var(--card-lg)] max-lg:gap-16 max-lg:pr-[var(--card-lg)]",
            last ? "pb-[var(--card-lg)] max-lg:gap-12" : "pb-[calc(var(--card-lg)+1rem)]",
          )}
        >
          <motion.div
            className="stack-sm"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            <PillDeck active={i} />
            <div className="stack-rg">
              <h3 className={cn("h3 text-balance", i === 0 ? "max-w-none" : i === 2 ? "max-w-[34rem]" : "max-w-[30rem]")}>
                {f.title} <span className="text-[var(--text-2)]">{f.span}</span>
              </h3>
              <p className={cn("para-rg text-balance", i === 1 ? "max-w-[30rem]" : "max-w-[28rem]")}>{f.text}</p>
            </div>
          </motion.div>
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.12 }}
          >
            <Callouts items={f.callouts} className="max-w-[25rem]" />
            <div className="flex flex-wrap items-center gap-[.625rem]">
              <Button variant="card-dark" arrow>
                {f.primary}
              </Button>
              <Button variant="card-light">{f.secondary}</Button>
            </div>
          </motion.div>
        </div>
        <div className="p-[var(--card-rg)] max-lg:pt-0">
          <div className="relative min-h-full overflow-hidden rounded-[var(--radius-rg)] bg-[var(--btn-light)]">
            <div className="h-[75vh] max-h-[45rem] max-lg:h-auto">
              <div className="hidden pt-[90%] max-lg:block" />
            </div>
            <Scene />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="pb-[var(--section-y-sm)] pt-[var(--section-y)]">
      <div className="container-rg">
        <div className="overflow-clip rounded-[var(--radius-lg)]">
          {features.map((f, i) => (
            <FeatureCard key={f.tag} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

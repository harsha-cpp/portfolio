"use client";

import { useState } from "react";
import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CallToActionIntro } from "../CallToActionIntro";
import styles from "./Benchmarks.module.css";

const GRAPHS = [
  {
    label: "Overall performance",
    desktop: "6ffb2f8c7df7972c1b895bfad2dc8ee2707d2382-926x549.svg",
    mobile: "a36cece1c4527e9b76ffc73e9f2326bca710d142-580x549.svg",
  },
  {
    label: "Charts",
    desktop: "bfe4ada268805e31dea48854dacacc82a0586580-927x549.svg",
    mobile: "fa88392d34158ef16b9560b43542839144d14db1-580x549.svg",
  },
  {
    label: "Tables",
    desktop: "fa66ec23f8c86cb45c3be498315a445deafb747c-933x549.svg",
    mobile: "e904d4209119bd6137d8b7f43b00fcc3c313d707-580x549.svg",
  },
];

const LEGENDS = [
  { label: "Parse", cls: styles.BenchmarksSquareLlamaParse },
  { label: "VLM - Proprietary", cls: "" },
  { label: "Commercial - IDP", cls: styles.BenchmarksSquareCommercial },
  { label: "Open Source OCR", cls: styles.BenchmarksSquareOSS },
];

export function Benchmarks() {
  const [active, setActive] = useState(0);
  return (
    <Section className={styles.Benchmarks}>
      <div className={styles.Grid}>
        <CallToActionIntro title="Unrivaled performance across complex documents" />
        <div className={styles.BenchmarksContainer}>
          <div className={styles.BenchmarksGrid}>
            <div className={styles.BenchmarksContent}>
              <Text size={1}>Benchmark</Text>
              <ul className={styles.BenchmarksLegends}>
                {LEGENDS.map((l) => (
                  <li key={l.label}>
                    <Text variant="label" className={styles.BenchmarksLegend}>
                      <span className={cn(styles.BenchmarksSquare, l.cls)} />
                      {l.label}
                    </Text>
                  </li>
                ))}
              </ul>
              <div className={styles.BenchmarksTriggers}>
                {GRAPHS.map((g, i) => (
                  <button
                    key={g.label}
                    type="button"
                    className={cn(styles.BenchmarksTrigger, i === active && styles.Active)}
                    onClick={() => setActive(i)}
                  >
                    <Text as="span" size={2}>
                      {g.label}
                    </Text>
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.BenchmarksGraphs}>
              {GRAPHS.map((g, i) => (
                <picture key={g.label} className={cn(styles.BenchmarksGraph, i === active && styles.Active)}>
                  <source srcSet={asset(g.mobile)} media="(max-width: 600px)" />
                  <img src={asset(g.desktop)} alt="" />
                </picture>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

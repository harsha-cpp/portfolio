"use client";

import { useEffect, useRef } from "react";
import { Button, Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { CallToActionIntro } from "../CallToActionIntro";
import { PROCESS_CARDS, SOLUTIONS_BUTTONS } from "./shared";
import styles from "./Process.module.css";

/** "From document chaos to agent intelligence" — accent panel that scales to full bleed on scroll. */
export function Process() {
  const bg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bg.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        scale: 1.5,
        scrollTrigger: { trigger: el, start: "top+=400 bottom", toggleActions: "play none none reverse" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <Section className={cn("Process", styles.Process)}>
      <div ref={bg} id="ProcessBackground" className={styles.Background} />
      <div className={styles.Grid}>
        <CallToActionIntro variant="white" label="How it works" title="From document chaos to agent intelligence" className={cn("Intro", styles.Intro, "SectionVariantAccent")} />
        <div className={styles.Cards}>
          {PROCESS_CARDS.map((c, i) => (
            <div key={c.text} className={styles.Card}>
              <img className={`Image ${styles.CardIllustration}`} src={asset(c.illustration)} width={349} height={349} alt="" />
              <div className={styles.CardContent}>
                <Text variant="label" leftSquare className={styles.CardLabel}>
                  {String(i + 1).padStart(2, "0")}
                </Text>
                <Text size={1}>{c.text}</Text>
              </div>
            </div>
          ))}
        </div>
        <ul className={styles.CardButtons}>
          {SOLUTIONS_BUTTONS.map((b) => (
            <li key={b.label}>
              <Button href={b.href} variant={b.variant}>
                {b.label}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

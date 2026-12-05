"use client";

import { Fragment, useEffect, useRef } from "react";
import { Section, Text } from "@/components/ui";
import { gsap } from "@/lib/gsap";
import styles from "./Mission.module.css";

type Segment = { kind: "text"; value: string } | { kind: "blue" | "purple"; value: string };
const t = (value: string): Segment => ({ kind: "text", value });
const blue = (value: string): Segment => ({ kind: "blue", value });
const purple = (value: string): Segment => ({ kind: "purple", value });

const MISSION: Segment[][] = [
  [t("Our mission is to automate knowledge work, beginning with the hardest frontier:"), blue("documents"), t(".")],
  [
    t("We’re building the world’s best"),
    purple("agentic document OCR"),
    t(": turning messy, multi-modal documents into structured, reliable data that powers intelligent, production-ready agents."),
  ],
  [t("Through Agents, we enable developers and enterprises to build reliable workflows around documents — from ingestion and extraction to reasoning and automation.")],
  [
    t("While we ship quickly, we pride ourselves on delivering"),
    purple("thoughtful"),
    t(","),
    purple("reliable"),
    t(", and"),
    purple("scalable"),
    t("products that are built for production."),
  ],
  [t("Our team might be small in numbers but drives far reaching impact.")],
];

/** Splits a text run into word spans, preserving whitespace as text nodes (mirrors the site's RevealText script). */
function Words({ value }: { value: string }) {
  return (
    <>
      {value.split(/(\s+)/).map((part, i) =>
        part.trim() === "" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <span key={i} data-reveal="word">
            {part}
          </span>
        ),
      )}
    </>
  );
}

/** Mission statement whose words fade in as the reader scrolls (GSAP ScrollTrigger scrub). */
export function Mission() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } });
      el.querySelectorAll("p").forEach((p) => {
        Array.from(p.childNodes).forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          const e = node as HTMLElement;
          const kind = e.dataset.reveal;
          if (kind === "word") {
            gsap.set(e, { opacity: 0.2 });
            tl.to(e, { opacity: 1, duration: 0.3 }, ">-0.1");
          } else if (kind === "highlight") {
            gsap.set(e, { opacity: 0.2, filter: "grayscale(1)" });
            tl.to(e, { opacity: 1, filter: "grayscale(0)", duration: 0.3 }, ">-0.1");
          }
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Section className="Intro">
      <div className={styles.IntroGrid}>
        <Text variant="label" leftSquare className={styles.IntroLabel}>
          Mission
        </Text>
        <div ref={ref} className={styles.RevealTextContainer}>
          {MISSION.map((segments, pi) => (
            <Text key={pi} variant="heading" size={4}>
              {segments.map((seg, si) => (
                <Fragment key={si}>
                  {si > 0 && " "}
                  {seg.kind === "text" ? (
                    <Words value={seg.value} />
                  ) : (
                    <span data-reveal="highlight" className={seg.kind === "blue" ? styles.RevealTextHighlightBlue : styles.RevealTextHighlightPurple}>
                      {seg.value}
                    </span>
                  )}
                </Fragment>
              ))}
            </Text>
          ))}
        </div>
      </div>
    </Section>
  );
}

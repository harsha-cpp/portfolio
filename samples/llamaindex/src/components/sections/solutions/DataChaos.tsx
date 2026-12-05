"use client";

import { useEffect, useRef } from "react";
import { Button, Section, Text } from "@/components/ui";
import { DataChaosBackground, DataChaosParallax, DataClarityBackground, DataClarityBackgroundMobile } from "@/components/svg";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { SOLUTIONS_BUTTONS } from "./shared";
import styles from "./DataChaos.module.css";

interface CardData {
  title: string;
  bullets: string[];
}

function CardBody({ label, data, wrapInText = true }: { label: string; data: CardData; wrapInText?: boolean }) {
  const list = (
    <ul className="List">
      {data.bullets.map((b) => (
        <li key={b} className="Text TextVariantParagraph TextVariantParagraphSizeBlog">
          <Text size={2}>{b}</Text>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.Content}>
      <Text variant="label" leftSquare className={styles.Label}>
        {label}
      </Text>
      <Text as="h3" variant="heading" size={4} className={styles.Header}>
        {data.title}
      </Text>
      {wrapInText ? (
        <div className="Text">
          <div>{list}</div>
        </div>
      ) : (
        <div className={styles.SolutionList}>{list}</div>
      )}
      <ul className={styles.Buttons}>
        {SOLUTIONS_BUTTONS.map((b) => (
          <li key={b.label}>
            <Button href={b.href} variant={b.variant}>
              {b.label}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * "Data Chaos → Data Clarity": pinned, scroll-scrubbed GSAP timeline (≥1200px).
 * The chaos card slides left over the challenge card, revealing the solution card.
 */
export function DataChaos({ challenge, solution }: { challenge: CardData; solution: CardData }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1200px)", () => {
      const q = gsap.utils.selector(el);
      const chaosCard = q("#CardDataChaos");
      const bg = q(`.${styles.DataChaosBackground}`);
      const parallax = q(`.${styles.DataChaosParallax}`);
      const chaosWord = q(`.${styles.ContentChaosFlipChaos}`);
      const clarityWord = q(`.${styles.ContentChaosFlipClarity}`);
      const challengeContent = q(`.${styles.CardChallenge} .${styles.Content}`);
      const solutionContent = q(`.${styles.CardSolution} .${styles.Content}`);
      const clarityBg = q(`.${styles.DataClarityBackground}`);

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 10%", end: "bottom top", pin: true, scrub: true },
      });
      tl.addLabel("split");
      tl.to(chaosCard, { x: "-50%", duration: 4 });
      tl.to(bg, { opacity: 0, duration: 2 }, "split+=2");
      tl.to(parallax, { opacity: 0, duration: 2 }, "split+=2");
      tl.to(clarityWord, { opacity: 0.5, y: -25, x: 0, duration: 2 }, "split+=2");
      tl.to(chaosWord, { opacity: 0.5, y: -25, x: 0, duration: 2 }, "split+=2");
      tl.to(challengeContent, { opacity: 0.5, y: 50, x: 0, duration: 2 }, "split+=2");
      tl.to(solutionContent, { opacity: 0.5, y: 50, x: 0, duration: 2 }, "split+=2");
      tl.addLabel("final");
      tl.to(chaosCard, { xPercent: -100, x: -20, duration: 5 }, "final");
      tl.to(solutionContent, { opacity: 1, y: 0, x: 0, duration: 2 }, "final+=1");
      tl.to(chaosWord, { opacity: 0, y: -75, x: 0, duration: 2 }, "final+=1");
      tl.to(clarityWord, { opacity: 1, y: -87, x: 0, duration: 2 }, "final+=1");
      tl.to(clarityBg, { opacity: 1, duration: 3 }, "final+=2");
    });
    return () => mm.revert();
  }, []);

  return (
    <Section ref={root} className={cn("DataChaosContainer", styles.DataChaosContainer)}>
      <div className={styles.Grid}>
        <div className={cn(styles.Card, styles.CardChallenge)}>
          <CardBody label="Challenge" data={challenge} />
        </div>
        <div className={cn(styles.Card, styles.CardDataClarity)}>
          <div className={styles.ContentChaos}>
            <div className={styles.ContentChaosType}>
              <Text variant="heading" size="special">
                Data
              </Text>
              <div className={styles.ContentChaosFlip}>
                <Text variant="heading" size="special">
                  Clarity
                </Text>
              </div>
            </div>
            <DataClarityBackgroundMobile className={styles.DataClarityBackgroundMobile} />
          </div>
        </div>
        <div className={cn(styles.Card, styles.CardSolution)}>
          <CardBody label="Solution" data={solution} wrapInText={false} />
        </div>
        <div id="CardDataChaos" className={cn(styles.Card, styles.CardDataChaos)}>
          <div className={styles.ContentChaos}>
            <div className={styles.ContentChaosType}>
              <Text variant="heading" size="special">
                Data
              </Text>
              <div className={styles.ContentChaosFlip}>
                <Text variant="heading" size="special" className={styles.ContentChaosFlipChaos}>
                  Chaos
                </Text>
                <Text variant="heading" size="special" className={styles.ContentChaosFlipClarity}>
                  Clarity
                </Text>
              </div>
            </div>
            <DataChaosBackground className={styles.DataChaosBackground} />
            <DataChaosParallax className={styles.DataChaosParallax} />
            <DataClarityBackground className={styles.DataClarityBackground} />
          </div>
        </div>
      </div>
    </Section>
  );
}

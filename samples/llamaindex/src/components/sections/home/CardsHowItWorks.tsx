"use client";

import { useEffect, useRef } from "react";
import { Section, Text } from "@/components/ui";
import { OcrEngine } from "@/components/svg";
import { asset } from "@/lib/assets";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { CallToActionIntro } from "../CallToActionIntro";
import styles from "./CardsHowItWorks.module.css";
import "../ocr-engine.css";

const STEPS = [
  {
    title: "Agentic Understanding",
    icon: "8608f49fa5c74ec43580f7f359916ee3e54bbc12-49x55.svg",
    text: "Complex layouts turned into clean, LLM-ready outputs through semantic understanding.",
  },
  {
    title: "Specialized experts",
    icon: "825aba89a383736debd43d88dfcdb2905d225d43-49x55.svg",
    text: "Task-specific agents break down content such as text, charts, tables, and more, routing it to the right expert.",
  },
  {
    title: "Auto-Correction Loops",
    icon: "af05c7a831f9332f7d1991cf8a0db14f0120646d-49x55.svg",
    text: "Recursive checks that detect and fix errors automatically, delivering high pass-through rates even on messy scans and multi-modal documents.",
  },
];

const CARDS = [
  {
    title: "Handwritten Text",
    text: "Parse messy handwriting, extract structure, and make it usable for AI workflows.",
    bg: "d55739951ca12d9d4113d4acee7533ebafe71fa9-918x1186.png",
    img: { file: "0774c57a85060a17ae186ff8bed3e5b10521fc83-418x449.svg", w: 418, h: 449 },
  },
  {
    title: "Tables",
    text: "Extract rows, columns, and relationships — even from dense or irregular layouts.",
    bg: "389d923989f638fbdc7c85855eb4d74338890634-920x1186.png",
    img: { file: "6561b96d96798e2479d65c65a65389daf347fae0-401x431.svg", w: 401, h: 431 },
  },
  {
    title: "Charts",
    text: "Turn charts and graphs into structured data your pipelines can use.",
    bg: "389d923989f638fbdc7c85855eb4d74338890634-920x1186.png",
    img: { file: "f873b2e464950e3f1c13d0219b23e16961ecc783-436x449.svg", w: 436, h: 449 },
  },
];

export function CardsHowItWorks() {
  const root = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const q = (sel: string) => el.querySelector<SVGElement>(sel);
      const s1 = q("#ocr-engine-step1");
      const s2 = q("#ocr-engine-step2");
      const s3 = q("#ocr-engine-step3");
      const m1 = q("#ocr-engine-step1-main");
      const m2 = q("#ocr-engine-step2-main");
      const m3 = q("#ocr-engine-step3-main");
      const cards = el.querySelectorAll<HTMLElement>(`.${styles.CardsCarouselCard}`);
      const buttons = el.querySelectorAll<HTMLElement>(`.${styles.CardsCarouselButton}`);
      if (!s1 || !s2 || !s3 || !m1 || !m2 || !m3) return;

      const activate = (i: number) => {
        [s1, s2, s3].forEach((s, j) => s.classList.toggle("active", j === i));
        cards.forEach((c, j) => c.classList.toggle("active", j === i));
        buttons.forEach((b, j) => b.classList.toggle("active", j === i));
      };

      const tl = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 0,
        defaults: { ease: "elastic.out(1, 0.55)", duration: 0.35 },
      });
      tl.addLabel("step1")
        .to(s1, { y: -55, x: -23, scale: 1.1 }, "step1")
        .to(m1, { y: -20 }, "step1")
        .to(s2, { x: 0, y: 65 }, "step1")
        .to(s3, { x: 0, y: 130 }, "step1")
        .call(() => activate(0), undefined, "step1")
        .to({}, { duration: 3 })
        .addLabel("step2")
        .to(s1, { y: -80, x: 20, scale: 0.9 }, "step2")
        .to(m1, { y: 0 }, "step2")
        .to(s2, { y: 40, x: -23, scale: 1.1 }, "step2")
        .to(m2, { y: -20 }, "step2")
        .to(s3, { x: 0, y: 130 }, "step2")
        .call(() => activate(1), undefined, "step2")
        .to({}, { duration: 3 })
        .addLabel("step3")
        .to(s1, { y: -80, x: 20, scale: 0.9 }, "step3")
        .to(m1, { y: 0 }, "step3")
        .to(s2, { y: -20, x: 20, scale: 0.9 }, "step3")
        .to(m2, { y: 0 }, "step3")
        .to(s3, { y: 110, x: -23, scale: 1.1 }, "step3")
        .to(m3, { y: -20 }, "step3")
        .call(() => activate(2), undefined, "step3")
        .to({}, { duration: 3 });
      tlRef.current = tl;

      ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => tl.play("step1") });
    }, el);
    return () => ctx.revert();
  }, []);

  const jump = (i: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.pause();
    tl.play(`step${i + 1}`);
  };

  return (
    <Section ref={root} className="CardsHowItWorks">
      <CallToActionIntro label="How it works" title="We parse your most complex docs" className={styles.Intro} />
      <div className={styles.Grid}>
        <div className={styles.CardsCarousel}>
          <img
            className={`Image ${styles.CardsCarouselBackground}`}
            src={asset("4d7dfd644a1254697abc6f8d01cbec8ad76174e5-1616x1616.png")}
            width={1616}
            height={1616}
            alt=""
          />
          <div className={styles.CardsCarouselButtons}>
            {STEPS.map((_, i) => (
              <span key={i} style={{ display: "contents" }}>
                {i > 0 && (
                  <Text as="span" variant="label" className={styles.CardsCarouselSep}>
                    /
                  </Text>
                )}
                <button type="button" className={styles.CardsCarouselButton} onClick={() => jump(i)} aria-label={`Show step ${i + 1}`}>
                  <Text as="span" variant="label">
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                </button>
              </span>
            ))}
          </div>
          <OcrEngine className={styles.OcrEngine} />
          {STEPS.map((step) => (
            <div key={step.title} className={styles.CardsCarouselCard}>
              <Text variant="heading" size={3} className={styles.CardsCarouselCardTitle}>
                {step.title}
              </Text>
              <div className={styles.CardsCarouselCardContent}>
                <img className={`Image ${styles.CardsCarouselCardIcon}`} src={asset(step.icon)} width={49} height={55} alt="" />
                <div>
                  <Text size={1}>{step.text}</Text>
                </div>
              </div>
            </div>
          ))}
        </div>
        {CARDS.map((card) => (
          <div key={card.title} className={styles.Card}>
            <img className={`Image ${styles.CardBackground}`} src={asset(card.bg)} width={920} height={1186} alt="" />
            <div className={styles.CardContent}>
              <Text variant="heading" size={5}>
                {card.title}
              </Text>
              <div className={styles.CardText}>
                <Text size={3}>{card.text}</Text>
              </div>
              <img className={`Image ${styles.CardImage}`} src={asset(card.img.file)} width={card.img.w} height={card.img.h} alt="" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

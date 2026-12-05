"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Section, Text } from "@/components/ui";
import { EmblaChevronNext, EmblaChevronPrev } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./ArticlesCarousel.module.css";

export interface Article {
  date: string;
  title: string;
  href: string;
  image: { file: string; w: number; h: number };
}

export const ABOUT_ARTICLES: Article[] = [
  {
    date: "Sept 16, 2025",
    title: "Parse One Year Later: The Complete Document Automation Platform",
    href: "/blog/one-year-later-the-complete-document-automation-platform",
    image: { file: "60c619c8a81669847add32c158fa9fae147147c6-1200x676.png", w: 640, h: 676 },
  },
  {
    date: "Jan 9, 2025",
    title: "Introducing Agentic Document Workflows",
    href: "/blog/introducing-agentic-document-workflows",
    image: { file: "831d2c33d5305e136a48921209cea977e7f32663-1953x1013.png", w: 640, h: 1013 },
  },
  {
    date: "Aug 7, 2025",
    title: "Automate Workflows with Document Agents: A Complete Tutorial to Building Context-Aware AI",
    href: "/blog/automate-workflows-with-document-agents-a-complete-tutorial-to-building-context-aware-AI",
    image: { file: "3f6651859e10fb62dfd221dd6f1c05f38933b6a9-2366x1576.png", w: 640, h: 1576 },
  },
  {
    date: "Sept 5, 2025",
    title: "SemTools: Are Coding Agents all you Need?",
    href: "/blog/semtools-are-coding-agents-all-you-need",
    image: { file: "f111cf99dbc548126e35593c5a74d518c70d7a55-1080x1080.png", w: 640, h: 1080 },
  },
  {
    date: "Aug 25, 2025",
    title: "The Future of Vibe-Coding Agents",
    href: "/blog/the-future-of-vibe-coding-agents",
    image: { file: "05d3e5565c5fce27be20d703e39afb6dd95d8ef4-734x379.png", w: 640, h: 379 },
  },
];

/** "Resources" — Embla slider of blog article cards with the blurred control column. */
export function ArticlesCarousel({ label = "Resources", articles = ABOUT_ARTICLES }: { label?: string; articles?: Article[] }) {
  const [viewportRef, embla] = useEmblaCarousel({ containScroll: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    const viewport = embla.rootNode();
    if (window.matchMedia("(max-width: 900px)").matches) {
      const slide = embla.slideNodes()[embla.selectedScrollSnap()];
      if (slide) viewport.style.height = `${slide.offsetHeight}px`;
    } else {
      viewport.style.height = "";
    }
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    const raf = requestAnimationFrame(sync);
    embla.on("init", sync).on("select", sync).on("reInit", sync).on("scroll", sync);
    const mq = window.matchMedia("(max-width: 900px)");
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      embla.off("init", sync).off("select", sync).off("reInit", sync).off("scroll", sync);
      mq.removeEventListener("change", sync);
    };
  }, [embla, sync]);

  return (
    <Section className="Carousel">
      <div className={styles.Grid}>
        <div className={styles.Controls}>
          <Text variant="label" leftSquare className={styles.Label}>
            {label}
          </Text>
          <div className={styles.EmblaControls}>
            <div className={styles.EmblaButtons}>
              <button type="button" className={cn(styles.EmblaButton, styles.EmblaButtonPrev)} onClick={() => embla?.scrollPrev()} disabled={!canPrev} aria-label="Previous">
                <EmblaChevronPrev className={cn(styles.EmblaChevron, styles.EmblaChevronPrev)} />
              </button>
              <button type="button" className={cn(styles.EmblaButton, styles.EmblaButtonNext)} onClick={() => embla?.scrollNext()} disabled={!canNext} aria-label="Next">
                <EmblaChevronNext className={cn(styles.EmblaChevron, styles.EmblaChevronNext)} />
              </button>
            </div>
          </div>
        </div>
        <section className={styles.Embla}>
          <div className={styles.EmblaViewport} ref={viewportRef}>
            <div className={styles.EmblaContainer}>
              {articles.map((a) => (
                <div key={a.href} className={styles.EmblaSlide}>
                  <article className={styles.Article}>
                    <img className={cn("Image", styles.ArticleThumbnail)} src={asset(a.image.file)} width={a.image.w} height={a.image.h} alt="" loading="lazy" />
                    <Text variant="label" className={styles.ArticleLabel}>
                      {a.date}
                    </Text>
                    <Link className={styles.ArticleLink} href={a.href}>
                      <Text as="span" size={2}>
                        {a.title}
                      </Text>
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Section>
  );
}

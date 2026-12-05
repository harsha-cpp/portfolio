"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Section, Text } from "@/components/ui";
import { EmblaChevronNext, EmblaChevronPrev, QuoteIcon } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./TestimonialsCarousel.module.css";

export interface CarouselTestimonial {
  logo: { file: string; w: number; h: number };
  quote: string;
  name: string;
  jobTitle: string;
  avatar: { file: string; w: number; h: number };
}

interface Props {
  label?: string;
  items: CarouselTestimonial[];
  variant?: "white" | "light";
  className?: string;
}

/** Embla-powered testimonial slider with the blurred control column (product + solution pages). */
export function TestimonialsCarousel({ label = "Testimonials", items, variant = "white", className }: Props) {
  const [viewportRef, embla] = useEmblaCarousel({ containScroll: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    // Match the site: below 900px the viewport height follows the selected slide.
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
    // Initial sync happens on the next frame (Embla may already have emitted "init").
    const frame = requestAnimationFrame(sync);
    embla.on("init", sync).on("select", sync).on("reInit", sync).on("scroll", sync);
    const mq = window.matchMedia("(max-width: 900px)");
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      embla.off("init", sync).off("select", sync).off("reInit", sync).off("scroll", sync);
      mq.removeEventListener("change", sync);
    };
  }, [embla, sync]);

  return (
    <Section variant={variant} className={cn("Carousel", className)}>
      <div className={styles.Grid}>
        <div className={styles.Controls}>
          <Text variant="label" leftSquare className={styles.Label}>
            {label}
          </Text>
          <div className={styles.EmblaControls}>
            <div className={styles.EmblaButtons}>
              <button
                type="button"
                className={cn(styles.EmblaButton, styles.EmblaButtonPrev)}
                onClick={() => embla?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous testimonial"
              >
                <EmblaChevronPrev className={cn(styles.EmblaChevron, styles.EmblaChevronPrev)} />
              </button>
              <button
                type="button"
                className={cn(styles.EmblaButton, styles.EmblaButtonNext)}
                onClick={() => embla?.scrollNext()}
                disabled={!canNext}
                aria-label="Next testimonial"
              >
                <EmblaChevronNext className={cn(styles.EmblaChevron, styles.EmblaChevronNext)} />
              </button>
            </div>
          </div>
        </div>
        <section className={styles.Embla}>
          <div className={styles.EmblaViewport} ref={viewportRef}>
            <div className={styles.EmblaContainer}>
              {items.map((t) => (
                <div key={t.name} className={cn(styles.EmblaSlide, styles.EmblaSlideTestimonial)}>
                  <div className={styles.SanityTestimonialLogoContainer}>
                    <img className={cn("Image", styles.SanityTestimonialLogo)} src={asset(t.logo.file)} width={t.logo.w} height={t.logo.h} alt="" />
                  </div>
                  <blockquote className={styles.Testimonial}>
                    <QuoteIcon className={styles.QuoteIcon} />
                    <div className={styles.TestimonialContent}>
                      <Text variant="heading" size={6}>
                        {t.quote}
                      </Text>
                      <footer className={styles.TestimonialFooter}>
                        <img className={cn("Image", styles.TestimonialImage)} src={asset(t.avatar.file)} width={t.avatar.w} height={t.avatar.h} alt="" />
                        <div className={styles.TestimonialFooterContent}>
                          <Text size={3} className={styles.TestimonialName}>
                            {t.name}
                          </Text>
                          <Text variant="label" className={styles.TestimonialJobTitle}>
                            {t.jobTitle}
                          </Text>
                        </div>
                      </footer>
                    </div>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Section>
  );
}

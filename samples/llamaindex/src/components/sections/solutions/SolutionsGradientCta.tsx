import type { ReactNode } from "react";
import { Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { GradientBars } from "../GradientBars";
import { ACCENT_STAIRCASE_GRADIENT } from "../GradientCallToAction";
import styles from "../GradientCallToAction.module.css";

/** Accent-colored staircase CTA; local variant so the copy can use the Blog paragraph size. */
export function SolutionsGradientCta({ title, text, textSize }: { title: ReactNode; text: ReactNode; textSize: 2 | "blog" }) {
  return (
    <Section className={cn(styles.GradientCallToAction, styles.GradientCallToActionAccentColor)}>
      <div className={styles.GradientCallToActionGrid}>
        <GradientBars gradient={ACCENT_STAIRCASE_GRADIENT} background="var(--page-accent-color)" />
        <div className={styles.GradientCallToActionContent}>
          <div className={cn("PortableTextTitle PortableTextTitleSize1", styles.GradientCallToActionHeader)}>
            <Text as="h2" variant="heading" size={1}>
              {title}
            </Text>
          </div>
          <div className={styles.GradientCallToActionText}>
            <Text size={textSize}>{text}</Text>
          </div>
        </div>
      </div>
    </Section>
  );
}

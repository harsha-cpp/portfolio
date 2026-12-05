import type { ReactNode } from "react";
import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CallToActionIntro, type CtaButton } from "./CallToActionIntro";
import styles from "./FeaturesGrid.module.css";

export interface FeatureItem {
  title: string;
  text: ReactNode;
  /** Sanity asset filename for the 56×56 line icon. */
  icon?: { file: string; w?: number; h?: number };
}

interface Props {
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  buttons?: CtaButton[];
  features: FeatureItem[];
  columns?: 2 | 3;
  className?: string;
}

/** "Why Parse / Built for engineers" — 3×2 grid of icon + title + description cells. */
export function FeaturesGrid({ label, title, text, buttons, features, columns = 3, className }: Props) {
  return (
    <Section className={cn("Features", className)}>
      <CallToActionIntro label={label} title={title} text={text} buttons={buttons} />
      <div className={cn(styles.Grid, columns === 2 && styles.GridTwoColumns)}>
        {features.map((f) => (
          <div key={f.title} className={cn(styles.Feature, !f.icon && styles.FeatureNoIcon)}>
            <div className={styles.FeatureContent}>
              {f.icon && <img className="Image" src={asset(f.icon.file)} width={f.icon.w ?? 56} height={f.icon.h ?? 56} alt="" />}
              <div className={styles.FeatureContentGrid}>
                <div className={styles.FeatureContentText}>
                  <Text as="h3" size={1} className={styles.FeatureContentTextTitle}>
                    {f.title}
                  </Text>
                  <div className={styles.FeatureText}>
                    <Text size={3}>{f.text}</Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

import type { ReactNode } from "react";
import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CallToActionIntro } from "../CallToActionIntro";
import styles from "../FeaturesGrid.module.css";

export interface ProductFeature {
  title: string;
  text: ReactNode;
  icon: { file: string; w?: number; h?: number };
  /** Extract uses the 1.125rem/1.5 "blog" size on a couple of cells. */
  textSize?: 3 | "blog";
}

interface Props {
  label: string;
  title: ReactNode;
  features: ProductFeature[];
}

/** Local variant of FeaturesGrid that supports the per-cell text size the product pages use. */
export function ProductFeaturesGrid({ label, title, features }: Props) {
  return (
    <Section className="Features">
      <CallToActionIntro label={label} title={title} />
      <div className={styles.Grid}>
        {features.map((f) => (
          <div key={f.title} className={cn(styles.Feature)}>
            <div className={styles.FeatureContent}>
              <img className="Image" src={asset(f.icon.file)} width={f.icon.w ?? 56} height={f.icon.h ?? 56} alt="" />
              <div className={styles.FeatureContentGrid}>
                <div className={styles.FeatureContentText}>
                  <Text as="h3" size={1} className={styles.FeatureContentTextTitle}>
                    {f.title}
                  </Text>
                  <div className={styles.FeatureText}>
                    <Text size={f.textSize ?? 3}>{f.text}</Text>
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

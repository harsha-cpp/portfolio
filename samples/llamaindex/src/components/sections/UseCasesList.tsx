import type { ComponentType, CSSProperties, ReactNode, SVGProps } from "react";
import { Button, Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CallToActionIntro, type CtaButton } from "./CallToActionIntro";
import styles from "./UseCasesList.module.css";

export interface UseCaseListItem {
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  /** Blurred gradient background (PNG) */
  background: { file: string; w: number; h: number };
  /** Either a Sanity SVG file or an inline SVG component. */
  illustration?: { file: string; w: number; h: number } | { Svg: ComponentType<SVGProps<SVGSVGElement>> };
  button?: CtaButton;
}

interface Props {
  label?: string;
  title?: ReactNode;
  text?: ReactNode;
  buttons?: CtaButton[];
  items: UseCaseListItem[];
  /** Percentage flex-basis per item at ≥800px, e.g. "33%" or "50%". */
  basis?: string;
  large?: boolean;
  /** Use the heading size-5 title (large cards) instead of paragraph size-1. */
  className?: string;
}

/** Bordered use-case cells with a floating illustration (product + solution pages). */
export function UseCasesList({ label, title, text, buttons, items, basis = "33%", large = false, className }: Props) {
  return (
    <Section className={cn(large ? styles.UseCasesListLarge : styles.UseCasesList, className)}>
      {title && <CallToActionIntro label={label} title={title} text={text} buttons={buttons} />}
      <div className={styles.Grid} style={{ "--grid-columns-basis": basis } as CSSProperties}>
        {items.map((item, i) => (
          <div key={i} className={styles.UseCaseItemContainer}>
            <div className={styles.UseCaseItem}>
              <img
                className={cn("Image", styles.UseCaseItemBackground)}
                src={asset(item.background.file)}
                width={item.background.w}
                height={item.background.h}
                alt=""
              />
              <div className={styles.UseCaseContent}>
                {item.label && (
                  <Text variant="label" leftSquare className={styles.UseCaseLabel}>
                    {item.label}
                  </Text>
                )}
                {large ? (
                  <Text variant="heading" size={5} className={styles.UseCaseTitle}>
                    {item.title}
                  </Text>
                ) : (
                  <Text size={1} className={styles.UseCaseTitle}>
                    {item.title}
                  </Text>
                )}
                {item.text && (
                  <Text size={3} className={styles.UseCaseText}>
                    {item.text}
                  </Text>
                )}
                {item.button && (
                  <Button href={item.button.href} variant={item.button.variant ?? "primary"} className={styles.UseCaseButton}>
                    {item.button.label}
                  </Button>
                )}
              </div>
              {item.illustration &&
                ("Svg" in item.illustration ? (
                  <item.illustration.Svg className={styles.UseCaseIllustration} />
                ) : (
                  <img
                    className={cn("Image", styles.UseCaseIllustration)}
                    src={asset(item.illustration.file)}
                    width={item.illustration.w}
                    height={item.illustration.h}
                    alt=""
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

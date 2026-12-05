import type { ReactNode } from "react";
import { Button, Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { CtaButton } from "./CallToActionIntro";
import { GradientBars } from "./GradientBars";
import styles from "./GradientCallToAction.module.css";

interface Props {
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  buttons?: CtaButton[];
  gradient?: string;
  background?: string;
  /** Solution pages: bars fade from the page accent color (var(--page-accent-color)) and the top hairline is removed. */
  accent?: boolean;
  className?: string;
}

export const DEFAULT_STAIRCASE_GRADIENT = "linear-gradient(359.8deg, #F5F5F5 3.29%, #92AEFF 39.66%, #96E7F9 94.22%)";

export const ACCENT_STAIRCASE_GRADIENT = "linear-gradient(180deg, var(--page-accent-color) 0%, #F5F5F5 100%)";

export function GradientCallToAction({ label, title, text, buttons, gradient, background, accent = false, className }: Props) {
  const resolvedGradient = gradient ?? (accent ? ACCENT_STAIRCASE_GRADIENT : DEFAULT_STAIRCASE_GRADIENT);
  const resolvedBackground = background ?? (accent ? "var(--page-accent-color)" : undefined);
  return (
    <Section className={cn(styles.GradientCallToAction, accent && styles.GradientCallToActionAccentColor, className)}>
      <div className={styles.GradientCallToActionGrid}>
        <GradientBars gradient={resolvedGradient} background={resolvedBackground} />
        <div className={styles.GradientCallToActionContent}>
          {label && (
            <Text variant="label" leftSquare rightSquare className={styles.GradientCallToActionLabel}>
              {label}
            </Text>
          )}
          <div className={cn("PortableTextTitle PortableTextTitleSize1", styles.GradientCallToActionHeader)}>
            <Text as="h2" variant="heading" size={1}>
              {title}
            </Text>
          </div>
          {text ? (
            <Text size={2} className={styles.GradientCallToActionText}>
              {text}
            </Text>
          ) : null}
          {buttons && (
            <ul className={styles.GradientCallToActionButtons}>
              {buttons.map((b) => (
                <li key={b.label}>
                  <Button href={b.href} variant={b.variant ?? "primary"}>
                    {b.label}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

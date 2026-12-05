import type { ReactNode } from "react";
import { Button, Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { CtaButton } from "./CallToActionIntro";
import { LottiePlayer } from "./LottiePlayer";
import styles from "./PreFooter.module.css";

interface Props {
  title: ReactNode;
  text?: ReactNode;
  buttons?: CtaButton[];
}

export const PREFOOTER_DEFAULT_BUTTONS: CtaButton[] = [
  { label: "Contact sales", href: "/contact", variant: "secondary" },
  { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
];

/** Final section on every page: heading + copy + the looping Lottie stack of translucent planes. */
export function PreFooter({ title, text, buttons = PREFOOTER_DEFAULT_BUTTONS }: Props) {
  return (
    <Section variant="light" className={styles.PreFooter}>
      <div className={styles.Grid}>
        <div className={styles.GridContent}>
          <Text as="h2" variant="heading" size={1} className={styles.PreFooterHeader}>
            {title}
          </Text>
          <div className={styles.PreFooterContent}>
            {text ? (
              <div className={styles.PreFooterText}>
                <Text size={1}>{text}</Text>
              </div>
            ) : null}
            <ul className={styles.PreFooterButtons}>
              {buttons.map((b) => (
                <li key={b.label}>
                  <Button href={b.href} variant={b.variant ?? "primary"} className={cn(styles.PreFooterButton)}>
                    {b.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <LottiePlayer id="cta-animation" path="/animations/cta_anim-optimized.json" className={styles.Lottie} />
      </div>
    </Section>
  );
}

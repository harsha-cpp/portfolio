import type { ReactNode } from "react";
import { Section, Text } from "@/components/ui";
import styles from "./Breakout.module.css";

/** Two-column "Trusted by leading AI builders and enterprise teams" strip. */
export function Breakout({ title, text }: { title: ReactNode; text: ReactNode }) {
  return (
    <Section className={styles.Breakout}>
      <div className={styles.Grid}>
        <Text as="h2" variant="heading" size={2} className={styles.BreakoutHeader}>
          {title}
        </Text>
        <div className={styles.BreakoutContent}>
          <Text size={2}>{text}</Text>
        </div>
      </div>
    </Section>
  );
}

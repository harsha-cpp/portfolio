import type { ReactNode } from "react";
import { Section, Text } from "@/components/ui";
import { FaqChevron } from "@/components/svg";
import styles from "./Faq.module.css";

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

interface Props {
  title?: string;
  /** Two columns of items (rendered left / right on desktop). */
  columns: [FaqItem[], FaqItem[]];
}

export function Faq({ title = "FAQ", columns }: Props) {
  return (
    <Section variant="light" className="FAQ">
      <div className={styles.Grid}>
        <Text as="h2" variant="heading" size={2} className={styles.Header}>
          {title}
        </Text>
        {columns.map((items, col) => (
          <div key={col} className="List">
            {items.map((item, idx) => {
              const offset = columns.slice(0, col).reduce((sum, c) => sum + c.length, 0);
              const label = String(offset + idx + 1).padStart(2, "0");
              return (
                <details key={item.question} className={styles.Details}>
                  <summary>
                    <div className={styles.Title}>
                      <Text variant="label" leftSquare className={styles.Label}>
                        {label}
                      </Text>
                      <Text as={col === 0 ? "h3" : "p"} variant="heading" size={6}>
                        {item.question}
                      </Text>
                    </div>
                    <div className={styles.Icon}>
                      <FaqChevron className={styles.Chevron} />
                    </div>
                  </summary>
                  <div className={styles.Answer}>{item.answer}</div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </Section>
  );
}

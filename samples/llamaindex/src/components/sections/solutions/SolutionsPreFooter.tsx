import { Button, Section, Text } from "@/components/ui";
import { LottiePlayer } from "../LottiePlayer";
import { SOLUTIONS_BUTTONS } from "./shared";
import styles from "../PreFooter.module.css";

/** PreFooter variant: solution pages set the copy in the Blog paragraph size. */
export function SolutionsPreFooter({ title, text }: { title: string; text: string }) {
  return (
    <Section variant="light" className={styles.PreFooter}>
      <div className={styles.Grid}>
        <div className={styles.GridContent}>
          <Text as="h2" variant="heading" size={1} className={styles.PreFooterHeader}>
            {title}
          </Text>
          <div className={styles.PreFooterContent}>
            <div className={styles.PreFooterText}>
              <Text size="blog">{text}</Text>
            </div>
            <ul className={styles.PreFooterButtons}>
              {SOLUTIONS_BUTTONS.map((b) => (
                <li key={b.label}>
                  <Button href={b.href} variant={b.variant} className={styles.PreFooterButton}>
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

import { Section, Text } from "@/components/ui";
import { AboutCardsIllustration } from "@/components/svg";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <>
      <Section className="Hero">
        <div className={styles.HeroGrid}>
          <Text as="h1" variant="heading" size={1} className={styles.HeroTitle}>
            We help developers automate document processing.
          </Text>
          <div className={styles.HeroText}>
            <Text size={1}>We are the platform enterprises choose to leverage AI Agents for document OCR + AI workflows.</Text>
          </div>
        </div>
      </Section>
      <div className={styles.CardsIllustrationContainer}>
        <AboutCardsIllustration className={styles.CardsIllustration} />
      </div>
    </>
  );
}

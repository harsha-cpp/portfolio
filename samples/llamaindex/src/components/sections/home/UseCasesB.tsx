import { Button, Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { CallToActionIntro } from "../CallToActionIntro";
import styles from "./UseCasesB.module.css";

const USE_CASES = [
  {
    title: "Context for AI Agents",
    bg: "f38d5b6e26ca370a10c9c761a99a2304f73bd39e-463x571.svg",
    illustration: { file: "258bf0afc4d258eaf9c53b159322f9e2d892b14c-650x154.svg", w: 650, h: 154 },
    text: "Enable LLMs to read complex documents with human-level precision.",
  },
  {
    title: "Replace legacy IDP",
    bg: "7ea589bff643662b20017a9548815fbb077f122c-463x571.svg",
    illustration: { file: "8418a06fcab2121f2a2dcab4f566a58959155cd2-346x300.svg", w: 346, h: 300 },
    text: "Modernize document processing without custom templates.",
  },
  {
    title: "Multi-step document agents",
    bg: "0d3da305f01a1dc82f06fd178d76fa89b658fac0-463x571.svg",
    illustration: { file: "1443b1d5ea33aec333d3f3fa81423bc00d5d823b-908x300.svg", w: 908, h: 300 },
    text: "Build durable agents that automate knowledge work.",
  },
];

export function UseCasesB() {
  return (
    <Section className={styles.UseCasesB}>
      <CallToActionIntro label="Use cases" title="How leading teams use document intelligence" className={styles.Intro} />
      <div className={styles.GridWrapper}>
        <div className={styles.Grid}>
          {USE_CASES.map((u) => (
            <div key={u.title} className={styles.UseCaseItem}>
              <img className={`Image ${styles.UseCaseItemBackground}`} src={asset(u.bg)} width={463} height={571} alt="" />
              <div className={styles.UseCaseContent}>
                <Text size={2} className={styles.UseCaseTitle}>
                  {u.title}
                </Text>
                <div className={styles.UseCaseIllustrationContainer}>
                  <img
                    className={`Image ${styles.UseCaseIllustration}`}
                    src={asset(u.illustration.file)}
                    width={u.illustration.w}
                    height={u.illustration.h}
                    alt=""
                  />
                </div>
                <Text variant="heading" size={5} className={styles.UseCaseText}>
                  {u.text}
                </Text>
                <Button href="/contact" className={styles.UseCaseButton}>
                  Book a demo
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

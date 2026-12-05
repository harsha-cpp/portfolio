import { Button, ButtonDropdown, REGION_ITEMS_SIGNUP, Section, Text } from "@/components/ui";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { HeroAnimationBg } from "@/components/svg";
import { anim, EXTERNAL } from "@/lib/assets";
import { LogosGrid } from "../LogosGrid";
import styles from "./Hero.module.css";

const FREE_PLAN = [
  "10,000 free credits per month (~1000 pages)",
  "Agentic OCR for layout-aware document parsing",
  "Structured extraction of defined schemas",
  "Build and deploy end-to-end document agents",
];

export function HomeHero() {
  return (
    <Section className={styles.Hero}>
      <div className={styles.Grid}>
        <div className={styles.HeroContent}>
          <Text as="h1" variant="heading" size={2} className={styles.HeroHeader}>
            Turn Any Document Into AI-Ready Context
          </Text>
          <div className={styles.HeroText}>
            <Text size={2}>
              Parse and Extract your complex documents at the Pareto frontier of cost and accuracy: 4x cheaper than frontier labs, 5x
              more accurate than other APIs
            </Text>
          </div>
          <ul className={styles.HeroButtons}>
            <li>
              <ButtonDropdown label="Try for Free" items={REGION_ITEMS_SIGNUP} />
            </li>
            <li>
              <Button href="https://harsha16x.dev/#interfaces" variant="secondary">
                Book a Demo
              </Button>
            </li>
          </ul>
        </div>

        <div className={styles.HeroAnimation}>
          <HeroAnimationBg className={styles.HeroAnimationBG} />
          <AutoplayVideo
            className={styles.Video}
            width={460}
            sources={[
              { src: anim("home-agenticstack.mp4"), type: 'video/mp4; codecs="hvc1"' },
              { src: anim("home-agenticstack.webm"), type: "video/webm" },
            ]}
          />
        </div>

        <div className={styles.Logos}>
          <LogosGrid />
        </div>

        <div className={styles.CTAWrapper}>
          <div className={styles.CTAContentWrapper}>
            <div className={styles.CTAContent}>
              <Text as="h2" variant="heading" size={2} className={styles.CTATitle}>
                Get started with Parse for free
              </Text>
              <div className={styles.CTAText}>
                <Text size={2}>
                  <strong>Our free plan includes:</strong>
                </Text>
                <ul className="List">
                  {FREE_PLAN.map((item) => (
                    <li key={item} className="Text TextVariantParagraph TextVariantParagraphSizeBlog">
                      <Text size={2}>{item}</Text>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className={styles.CTAButtons}>
                <li>
                  <Button href={EXTERNAL.cloud}>Try Parse</Button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

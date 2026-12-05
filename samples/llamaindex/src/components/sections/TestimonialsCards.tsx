import { Section, Text } from "@/components/ui";
import { TestimonialBackground } from "@/components/svg";
import { asset } from "@/lib/assets";
import { CallToActionIntro } from "./CallToActionIntro";
import styles from "./TestimonialsCards.module.css";

export interface TestimonialCard {
  name: string;
  jobTitle: string;
  avatar: { file: string; w: number; h: number };
  quote: string;
  logo: { file: string; w: number; h: number };
}

export const HOME_TESTIMONIALS: TestimonialCard[] = [
  {
    name: "Manuel De Juan",
    jobTitle: "Director, Global AI office at NttData",
    avatar: { file: "3deedc5f6f3c8b7921a66e6ee8ee405a273db3aa-800x800.jpg", w: 100, h: 800 },
    quote: "“Parse simplifies parsing complex documents which is crucial for end-to-end AI development.”",
    logo: { file: "201b07e5df967d62350bcf40e4a7a626dce8aaf8-129x32.svg", w: 300, h: 32 },
  },
  {
    name: "Alvin Alaphat",
    jobTitle: "Founding engineer at Delphi",
    avatar: { file: "d492ff653f77d101e48222735eeda5c5853b10b6-100x100.png", w: 100, h: 100 },
    quote:
      "“We benchmarked Parse against everything else we could find. It had the most reliable output and cleanest formatting—especially for our most difficult content.”",
    logo: { file: "aed4a7d399eff732c9b6ce86813e702d6703cae9-480x137.svg", w: 300, h: 137 },
  },
  {
    name: "Dean Barr",
    jobTitle: "Applied AI Lead and Data Scientist at Carlyle",
    avatar: { file: "9d21d49fa73581f0fa400cb86de8313ce61d83fb-800x800.jpg", w: 100, h: 800 },
    quote: "“Parse stands out as the premier solution for parsing complex documents in enterprise agent pipelines.”",
    logo: { file: "0d162ecdbc4abb37f554ca75c4a32db66f7a9dad-138x18.svg", w: 300, h: 18 },
  },
];

interface Props {
  label?: string;
  title: string;
  text?: string;
  testimonials?: TestimonialCard[];
}

export function TestimonialsCards({ label = "testimonials", title, text, testimonials = HOME_TESTIMONIALS }: Props) {
  return (
    <Section variant="light" className={styles.TestimonialsCards}>
      <CallToActionIntro variant="light" label={label} title={title} text={text} />
      <div className={styles.GridWrapper}>
        <div className={styles.Grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.Testimonial}>
              <TestimonialBackground className={styles.TestimonialBackground} preserveAspectRatio="none" />
              <footer className={styles.TestimonialFooter}>
                <img className={`Image ${styles.TestimonialImage}`} src={asset(t.avatar.file)} width={t.avatar.w} height={t.avatar.h} alt="" />
                <div className={styles.TestimonialFooterContent}>
                  <Text size={3} className={styles.TestimonialName}>
                    {t.name}
                  </Text>
                  <Text variant="label" className={styles.TestimonialJobTitle}>
                    {t.jobTitle}
                  </Text>
                </div>
              </footer>
              <Text variant="heading" size={6} className={styles.TestimonialTitle}>
                {t.quote}
              </Text>
              <div className={styles.TestimonialLogoContainer}>
                <img className={`Image ${styles.TestimonialLogo}`} src={asset(t.logo.file)} width={t.logo.w} height={t.logo.h} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

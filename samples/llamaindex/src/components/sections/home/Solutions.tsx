import { Button, Section, Text } from "@/components/ui";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import { anim, asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./Solutions.module.css";

const SOLUTIONS = [
  {
    title: "Finance",
    icon: { file: "9cb540b75c3d860aa80d9c45a39f5cfa8b32c4b6-24x26.svg", h: 26 },
    text: "From financial research and due diligence to automated invoice processing, leading banks, hedge funds, and fintechs are transforming workflows with AI.",
    cta: "Explore finance",
    href: "/industry/finance",
    video: "26cc76e7cd087be7a65dfec8b07c19cb312e8a4c.mp4",
  },
  {
    title: "Insurance",
    icon: { file: "ae447737318e62a3669bc3a4a859afaba8e5f417-24x25.svg", h: 25 },
    text: "Risk and protection leaders are turning unstructured data into action—streamlining underwriting, audits, and claim proccessing.",
    cta: "Explore insurance",
    href: "/industry/insurance",
    video: "bf0f301feca7c5c38e94b775f41e31e5e5b400a3.mp4",
  },
  {
    title: "Manufacturing",
    icon: { file: "f6d957f88cab6b964a6ffbe631198837b8772149-24x25.svg", h: 25 },
    text: "Leading manufacturers are using AI to extract insights from specs, manuals, and inspection reports—faster and more accurately.",
    cta: "Explore Manufacturing",
    href: "/industry/manufacturing",
    video: "2f769ae9695fe9731f8cfb04c97b512c13eb85eb.mp4",
  },
  {
    title: "Healthcare",
    icon: { file: "7da8dc2cdf35391d70b0adf493c4ef0dbf953d9f-24x25.svg", h: 25 },
    text: "From medical records and handwritten doctor notes to insurance claims, healthcare providers are using AI to streamline clinical and administrative workflows.",
    cta: "Explore Healthcare",
    href: "/industry/healthcare-pharma",
    video: "a9a08fa4ab5d3d0908d92b2fea85927d066cf95a.mp4",
  },
];

export function Solutions() {
  return (
    <Section variant="light">
      <div className={styles.Grid}>
        {SOLUTIONS.map((s) => (
          <div key={s.title} className={cn(styles.Solution, styles.SolutionTextPositionright)}>
            <div className={styles.SolutionWrapper}>
              <div className={styles.SolutionContentWrapper}>
                <div className={styles.SolutionTitle}>
                  <div className={styles.SolutionIcon}>
                    <img className="Image" src={asset(s.icon.file)} width={24} height={s.icon.h} alt="" />
                  </div>
                  <Text size={1}>{s.title}</Text>
                </div>
                <div className={styles.SolutionContent}>
                  <Text size={3} className={styles.SolutionText}>
                    {s.text}
                  </Text>
                  <Button href={s.href} variant="secondary" className={styles.SolutionButton}>
                    {s.cta}
                  </Button>
                </div>
              </div>
              <div className={styles.SolutionVideo}>
                <AutoplayVideo className={styles.Video} sources={[{ src: anim(s.video), type: "video/mp4" }]} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

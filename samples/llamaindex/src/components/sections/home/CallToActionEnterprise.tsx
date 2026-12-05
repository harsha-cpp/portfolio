import { Button, Section, Text } from "@/components/ui";
import { EnterpriseBottomTriangle, EnterpriseTopTriangle } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./CallToActionEnterprise.module.css";

const FEATURES = [
  {
    title: "99.9% uptime",
    icon: { file: "62a5fe07f2d81f1d54c19cc2392809553c6c3f23-24x24.svg", w: 24, h: 24 },
    text: "Infrastructure designed for always-on document processing — stable under real production load.",
  },
  {
    title: "Enterprise-Grade Security",
    icon: { file: "7021761d24b895ea038d6573570b90172d913138-24x24.svg", w: 24, h: 24 },
    text: "Granular access controls, enhanced data encryption, and HIPAA, GDPR, and SOC2 compliant out-of-the-box.",
  },
  {
    title: "Dedicated Support & SLAs",
    icon: { file: "de19cdc07a23df5843d9f16f43181af3eee8084c-26x29.svg", w: 26, h: 29 },
    text: "Dedicated support, fast response times, and SLAs tailored to mission-critical AI workloads.",
  },
  {
    title: "Flexible Deployment",
    icon: { file: "cb7dbb57b3cceb20c974dff6d0791f4d60f60911-24x24.svg", w: 24, h: 24 },
    text: "Run in our secure cloud or deploy fully in your VPC, ensuring data residence requirements.",
  },
];

export function CallToActionEnterprise() {
  return (
    <Section variant="light" className={styles.CallToActionEnterprise}>
      <div className={styles.CallToActionEnterpriseGrid}>
        <EnterpriseTopTriangle className={styles.CallToActionEnterpriseTopTriangle} />
        {FEATURES.map((f, i) => (
          <div key={f.title} className={cn(styles.CallToActionFeature, styles[`CallToActionFeature${i + 1}` as keyof typeof styles])}>
            <img className={`Image ${styles.CallToActionFeatureIcon}`} src={asset(f.icon.file)} width={f.icon.w} height={f.icon.h} alt="" />
            <Text variant="heading" size={6}>
              {f.title}
            </Text>
            <div className={styles.CallToActionText}>
              <Text size={3}>{f.text}</Text>
            </div>
          </div>
        ))}
        <div className={styles.CallToActionContent}>
          <div className={cn("PortableTextTitle PortableTextTitleSize1", styles.CallToActionHeader)}>
            <Text as="h2" variant="heading" size={1}>
              <span className="text-gradient">Enterprise Ready</span>
            </Text>
          </div>
          <div className={styles.CallToActionText}>
            <Text size={2}>Built for teams running production-grade AI with reliability, security, and control at scale.</Text>
          </div>
          <ul className={styles.CallToActionButtons}>
            <li>
              <Button href="/contact">Book a demo</Button>
            </li>
          </ul>
        </div>
        <EnterpriseBottomTriangle className={styles.CallToActionEnterpriseBottomTriangle} />
      </div>
      <div className={styles.CallToActionEnterpriseFeaturesMobile}>
        {FEATURES.map((f) => (
          <div key={f.title}>
            <img className={`Image ${styles.CallToActionFeatureIcon}`} src={asset(f.icon.file)} width={f.icon.w} height={f.icon.h} alt="" />
            <Text variant="heading" size={7}>
              {f.title}
            </Text>
            <div className={styles.CallToActionMobileText}>
              <Text size={3}>{f.text}</Text>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

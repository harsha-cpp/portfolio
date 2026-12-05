import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import styles from "./Impact.module.css";

export function Impact({ title, image }: { title: string; image: string }) {
  return (
    <Section className="Impact">
      <div className={styles.Grid}>
        <Text as="h2" variant="heading" size={1} className={styles.TagTitle}>
          {title}
        </Text>
        <img className={`Image ${styles.ImpactImage}`} src={asset(image)} width={1616} height={1588} alt="" />
      </div>
    </Section>
  );
}

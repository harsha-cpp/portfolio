import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { MARQUEE_LOGOS } from "../LogosMarquee";
import marquee from "../LogosMarquee.module.css";
import styles from "./PricingLogos.module.css";

/** Logo marquee with the mono label title used on the pricing page ("Select Your plan…"). */
export function PricingLogos({ title }: { title: string }) {
  const group = (key: string) => (
    <div key={key} className={marquee.LogosGroup} aria-hidden={key === "b"}>
      {MARQUEE_LOGOS.map((l) => (
        <img key={l.file} className={cn("Image", marquee.Logo)} src={asset(l.file)} width={l.w} height={l.h} alt="" loading="lazy" />
      ))}
    </div>
  );
  return (
    <Section variant="transparent" className={styles.LogosSection}>
      <Text variant="label" leftSquare className={styles.Title}>
        {title}
      </Text>
      <div className={styles.Grid}>
        <div className={marquee.Logos}>
          <div className={marquee.LogosWrapper}>
            {group("a")}
            {group("b")}
          </div>
        </div>
      </div>
    </Section>
  );
}

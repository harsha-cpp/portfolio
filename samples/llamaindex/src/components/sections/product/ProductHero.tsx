import type { ReactNode } from "react";
import { Button, Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import type { CtaButton } from "../CallToActionIntro";
import styles from "./ProductHero.module.css";

export interface ProductHeroData {
  title: ReactNode;
  text: ReactNode;
  /** The site uses paragraph size 1 on Parse/Extract and the "blog" size on Index. */
  textSize?: 1 | "blog";
  buttons: CtaButton[];
  image: { file: string; w: number; h: number };
}

/** Product page hero: two-column heading + copy, full-width illustration below. */
export function ProductHero({ title, text, textSize = 1, buttons, image }: ProductHeroData) {
  return (
    <Section className={styles.Hero}>
      <div className={styles.Grid}>
        <Text as="h1" variant="heading" size={1} className={styles.HeroHeader}>
          {title}
        </Text>
        <div className={styles.HeroContent}>
          <div>
            <Text size={textSize}>{text}</Text>
          </div>
          <ul className={styles.HeroButtons}>
            {buttons.map((b) => (
              <li key={b.label}>
                <Button href={b.href} variant={b.variant ?? "primary"}>
                  {b.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <img className={`Image ${styles.Image}`} src={asset(image.file)} width={image.w} height={image.h} alt="" />
      </div>
    </Section>
  );
}

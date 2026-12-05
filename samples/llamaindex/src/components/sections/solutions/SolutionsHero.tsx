import type { CSSProperties } from "react";
import { Button, Section, Text } from "@/components/ui";
import { SolutionsHeroIllustration } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { SOLUTIONS_BUTTONS } from "./shared";
import styles from "./SolutionsHero.module.css";

interface Props {
  tag: { label: string; icon: string };
  title: string;
  accent: { color: string; text: string };
}

export function SolutionsHero({ tag, title, accent }: Props) {
  const style = { "--page-accent-color": accent.color, "--page-accent-text-color": accent.text } as CSSProperties;
  return (
    <Section className={cn("Hero", styles.Hero)} style={style}>
      <div className={styles.Grid}>
        <div className={styles.HeroContent}>
          <div className={cn(styles.Tag, styles.TagVariantAccent)}>
            <Text variant="label" className={styles.Label}>
              {tag.label}
            </Text>
            <div className={styles.IconWrapper}>
              <img className="Image" src={asset(tag.icon)} width={24} height={24} alt="" />
            </div>
          </div>
          <Text as="h1" variant="heading" size={1} className={styles.HeroHeader}>
            {title}
          </Text>
          <ul className={styles.HeroButtons}>
            {SOLUTIONS_BUTTONS.map((b) => (
              <li key={b.label}>
                <Button href={b.href} variant={b.variant}>
                  {b.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SolutionsHeroIllustration className={styles.Illustration} />
    </Section>
  );
}

import { Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import styles from "./Stats.module.css";

export interface Stat {
  value: string;
  label: string;
}

export const DEFAULT_STATS: Stat[] = [
  { value: "1B+", label: "Documents processed" },
  { value: "25M+", label: "package downloads a month" },
  { value: "300k+", label: "Parse users" },
];

export function Stats({ stats = DEFAULT_STATS, className }: { stats?: Stat[]; className?: string }) {
  return (
    <Section className={cn(styles.StatsSection, className)}>
      <div className={styles.StatsContent}>
        <ul className={styles.StatsList}>
          {stats.map((s) => (
            <li key={s.label}>
              <Text variant="heading" size="special" className="text-gradient">
                {s.value}
              </Text>
              <Text variant="label" leftSquare className={styles.StatsLabel}>
                {s.label}
              </Text>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

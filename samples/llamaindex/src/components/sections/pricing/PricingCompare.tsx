import { Section } from "@/components/ui";
import { PricingIconA, PricingIconB, PricingIconC } from "@/components/svg";
import { cn } from "@/lib/cn";
import { CallToActionIntro } from "../CallToActionIntro";
import { COMPARE_GROUPS, type CellValue } from "./compareData";
import styles from "./PricingCompare.module.css";

const COLUMNS = ["Free", "Starter", "Pro", "Enterprise"];

function Cell({ value }: { value: CellValue }) {
  if (value === "yes") return <PricingIconB aria-label="Included" />;
  if (value === "no") return <PricingIconA aria-label="Not included" />;
  if (value === "unlimited") return <PricingIconC aria-label="Unlimited" />;
  return <>{value}</>;
}

const FOOT_CTAS = [
  { label: "Start for free", href: "https://harsha16x.dev/#interfaces" },
  { label: "Start growing today", href: "https://harsha16x.dev/#interfaces" },
  { label: "Join the pros", href: "https://harsha16x.dev/#interfaces" },
  { label: "Contact sales", href: "/contact" },
];

export function PricingCompare() {
  return (
    <Section className="PricingCompare">
      <div className={styles.PricingCompareGrid}>
        <CallToActionIntro label="Pricing" title="Compare plans" />
        <table className={styles.Table}>
          <thead>
            <tr>
              <th className={cn(styles.TableHeader, styles.TableHeaderPlan)}>
                <span className={cn("Text TextVariantLabel TextVariantLabelSize1", styles.TableHeaderLabel)}>Plan</span>
              </th>
              {COLUMNS.map((c) => (
                <th key={c} className={styles.TableHeader}>
                  <span className={cn("Text TextVariantLabel TextVariantLabelSize1", styles.TableHeaderLabel)}>{c}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_GROUPS.map((group) => (
              <GroupRows key={group.name} name={group.name} rows={group.rows} />
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className={styles.ComparePlanEmptyCta} height={64} />
              {FOOT_CTAS.map((c) => (
                <td key={c.label} height={64}>
                  <a className="Button ButtonVariantPrimary ButtonSizeFull" href={c.href}>
                    <p className="Text TextVariantLabel TextVariantLabelSize1">{c.label}</p>
                  </a>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </Section>
  );
}

function GroupRows({ name, rows }: { name: string; rows: (typeof COMPARE_GROUPS)[number]["rows"] }) {
  return (
    <>
      <tr>
        <th className={styles.TableBodyHeader} colSpan={5}>
          <span className={cn("Text TextVariantLabel TextVariantLabelSize1", styles.TableBodyHeaderLabel)}>{name}</span>
        </th>
      </tr>
      {rows.map((row) => (
        <tr key={row.label}>
          <td className={cn("Text TextVariantParagraph TextVariantParagraphSize3", styles.TableLabel)}>
            {row.label}
            {row.sub && <span>{row.sub}</span>}
          </td>
          {row.cells.map((cell, i) => (
            <td key={i} className="Text TextVariantParagraph TextVariantParagraphSize4">
              <Cell value={cell} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

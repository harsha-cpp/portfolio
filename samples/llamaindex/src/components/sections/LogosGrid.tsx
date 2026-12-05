import Link from "next/link";
import { Text } from "@/components/ui";
import { ArrowUpRight } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./LogosGrid.module.css";

export interface LogoEntry {
  file: string;
  alt: string;
  width: number;
  height: number;
  href?: string;
}

export const HOME_LOGOS: LogoEntry[] = [
  { file: "21b57e300c357bc179137aa4a1585916fffb7680-911x155.svg", alt: "Lovable", width: 911, height: 155 },
  { file: "d1733bd1292a8153ac1de12decdaf114de4b77ef-62x32.svg", alt: "&AI", width: 62, height: 32 },
  { file: "27043c0e7e53d53148de7565f10c5c88313ce46d-65x27.svg", alt: "Tabs", width: 65, height: 27 },
  { file: "3250e76b5a0b897b5e80427d8cb20e8bfba385fe-145x40.svg", alt: "Thesis", width: 145, height: 40 },
  { file: "52695ea59680f2ff42988e9ccd4141a8faeed747-183x32.svg", alt: "Vantager", width: 183, height: 32 },
  {
    file: "96a8c92e521524f2cc732e9e1bea91b31d5d11c3-143x32.svg",
    alt: "Delphi",
    width: 143,
    height: 32,
    href: "/customers/clean-inputs-smarter-minds-how-delphi-uses-platform-to-power-better-data-ingestion-pipelines",
  },
  {
    file: "9b179e7ab0cec5d3876ef86fad41369d1e680230-87x12.svg",
    alt: "Carlyle",
    width: 87,
    height: 12,
    href: "/customers/how-carlyle-builds-and-ships-ai-products-for-investment-research-teams",
  },
  {
    file: "dcb7596f3a088b4070ccace3fcfb1949434ba85e-81x32.svg",
    alt: "KPMG",
    width: 81,
    height: 32,
    href: "/customers/how-kpmg-uses-platform-to-power-ai-with-the-right-context",
  },
  { file: "2a99aec84630e426cd7b0965236e15c94ed754d0-132x44.svg", alt: "Pepsico", width: 132, height: 44 },
  { file: "4429b994162da9f43483796f7766f98f870e0ae8-171x32.svg", alt: "Lazard", width: 171, height: 32 },
  { file: "a3dd5f0bf170d19ead2dafa244fcdc2f211ef6f6-125x32.svg", alt: "Guidehouse", width: 125, height: 32 },
  {
    file: "9d843705de39274a49f938d1b5b1dad2104f321e-117x32.svg",
    alt: "Cemex",
    width: 117,
    height: 32,
    href: "/customers/how-cemex-builds-with-platform-to-transform-operations-supply-chain-and-customer-experience",
  },
];

export function LogosGrid({ logos = HOME_LOGOS, className }: { logos?: LogoEntry[]; className?: string }) {
  return (
    <ul className={cn(styles.LogosGrid, className)} aria-label="Customer success stories">
      {logos.map((logo) => {
        const img = (
          <img className={cn("Image", styles.Logo)} src={asset(logo.file)} alt={logo.alt} width={logo.width} height={logo.height} loading="lazy" />
        );
        return (
          <li key={logo.file} className={cn(styles.LogoItem, logo.href && styles.LogoItemLinked)}>
            {logo.href ? (
              <Link className={styles.LogoContent} href={logo.href} aria-label={`Read the ${logo.alt} success story`}>
                {img}
                <span className={styles.LogoOverlay}>
                  <Text as="span" variant="label" className={styles.LogoLabel}>
                    Success story
                    <ArrowUpRight />
                  </Text>
                </span>
              </Link>
            ) : (
              <div className={styles.LogoContent}>{img}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

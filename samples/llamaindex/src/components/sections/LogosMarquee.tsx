import { Section, Text } from "@/components/ui";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./LogosMarquee.module.css";

export interface MarqueeLogo {
  file: string;
  w: number;
  h: number;
}

export const MARQUEE_LOGOS: MarqueeLogo[] = [
  { file: "43937de1abd39c12a515c98dd144ebbb2a24261c-74x24.svg", w: 74, h: 24 },
  { file: "0d162ecdbc4abb37f554ca75c4a32db66f7a9dad-138x18.svg", w: 138, h: 18 },
  { file: "fd218004ad70b462bca8e359cf2630190b52ebad-124x40.svg", w: 124, h: 40 },
  { file: "af3bca72b15268e246140b0853c36aee19848a70-118x32.svg", w: 118, h: 32 },
  { file: "aed4a7d399eff732c9b6ce86813e702d6703cae9-480x137.svg", w: 480, h: 137 },
  { file: "798885f4364c0a922c650196ba481ee2be951472-41x40.svg", w: 41, h: 40 },
  { file: "ddbce528db0a6c206bc49ff1f8b14a846d5fea30-81x32.svg", w: 81, h: 32 },
  { file: "3ab6369a2810d27565990bdd5de5524205322876-82x32.svg", w: 82, h: 32 },
  { file: "1025f4fd0d887a6fe876c62e045b69831561d9f5-144x32.svg", w: 144, h: 32 },
  { file: "582f7992c1c12a2ed69f9db09a1099916b7ea3c7-118x32.svg", w: 118, h: 32 },
  { file: "2f21edd6e3e4641ddd059e46598d4cfae6773870-170x32.svg", w: 170, h: 32 },
  { file: "c23e17911b7fd8e598d087195a8e1052c26a5119-177x33.svg", w: 177, h: 33 },
  { file: "2e3bb1cf3ac8eaa4cc018662fce22402422569cd-103x32.svg", w: 103, h: 32 },
  { file: "797530169005e3d797620f0dfaf54c410ace131f-68x40.svg", w: 68, h: 40 },
  { file: "fec9d537d31963bea4629673ef6bf8d700b324d2-220x40.svg", w: 220, h: 40 },
  { file: "4bb9f4619f522f514268c9fbee74bbf793cb53ea-911x155.svg", w: 911, h: 155 },
  { file: "27043c0e7e53d53148de7565f10c5c88313ce46d-65x27.svg", w: 65, h: 27 },
  { file: "d41e9af7a126bfb52b5bd364527a7123b3937d6c-260x89.svg", w: 260, h: 89 },
  { file: "3d01bfc85bbaa11429d11e4fd06b571086a2bb6b-121x70.svg", w: 121, h: 70 },
  { file: "354fe2bcfa8f6a904278929d30a6223967d014f9-171x37.svg", w: 171, h: 37 },
];

interface Props {
  logos?: MarqueeLogo[];
  title?: string;
  variant?: "white" | "light" | "transparent";
  className?: string;
}

/** Infinite CSS marquee of customer logos (two identical groups for a seamless loop). */
export function LogosMarquee({ logos = MARQUEE_LOGOS, title, variant = "light", className }: Props) {
  const group = (key: string) => (
    <div key={key} className={styles.LogosGroup} aria-hidden={key === "b"}>
      {logos.map((l) => (
        <img key={l.file} className={cn("Image", styles.Logo)} src={asset(l.file)} width={l.w} height={l.h} alt="" loading="lazy" />
      ))}
    </div>
  );
  return (
    <Section variant={variant} className={cn(styles.LogosSection, className)}>
      {title && (
        <Text as="h2" size={1} className={styles.Title}>
          {title}
        </Text>
      )}
      <div className={styles.Grid}>
        <div className={styles.Logos}>
          <div className={styles.LogosWrapper}>
            {group("a")}
            {group("b")}
          </div>
        </div>
      </div>
    </Section>
  );
}

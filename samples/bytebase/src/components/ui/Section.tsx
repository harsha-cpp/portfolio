import Image from "next/image";
import { cn } from "@/lib/utils";

export type SectionBg = "white" | "night" | "night-75" | "slate-20" | "slate-40";
export type SectionPad = 0 | 72 | 80 | 96 | 107 | 117 | 128 | 144 | 164 | 176 | 196;

const BG: Record<SectionBg, string> = {
  white: "bg-white text-night",
  night: "bg-night text-white",
  "night-75": "bg-night-75 text-white",
  "slate-20": "bg-slate-20 text-night",
  "slate-40": "bg-slate-40 text-night",
};

/* Literal class names so Tailwind can see them. */
const PT: Record<SectionPad, string> = {
  0: "",
  72: "padding-t-72",
  80: "padding-t-80",
  96: "padding-t-96",
  107: "padding-t-107",
  117: "padding-t-117",
  128: "padding-t-128",
  144: "padding-t-144",
  164: "padding-t-164",
  176: "padding-t-176",
  196: "padding-t-196",
};
const PB: Record<SectionPad, string> = {
  0: "",
  72: "padding-b-72",
  80: "padding-b-80",
  96: "padding-b-96",
  107: "padding-b-107",
  117: "padding-b-117",
  128: "padding-b-128",
  144: "padding-b-144",
  164: "padding-b-164",
  176: "padding-b-176",
  196: "padding-b-196",
};

export function Section({
  bgColor = "white",
  paddingTop = 144,
  paddingBottom = 144,
  className,
  containerClassName,
  id,
  backgroundImage,
  children,
}: {
  bgColor?: SectionBg;
  paddingTop?: SectionPad;
  paddingBottom?: SectionPad;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Decorative full-bleed artwork behind the section (bottom-anchored on phones). */
  backgroundImage?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative isolate overflow-clip", BG[bgColor], PT[paddingTop], PB[paddingBottom], className)}
    >
      <div className={cn("container", containerClassName)}>
        {backgroundImage && (
          <Image
            src={backgroundImage}
            alt=""
            width={1440}
            height={877}
            unoptimized
            className="absolute inset-0 -z-10 max-md:inset-auto max-md:top-auto max-md:right-0 max-md:bottom-0 max-md:left-0"
          />
        )}
        {children}
      </div>
    </section>
  );
}

import { cn } from "@/lib/utils";

export type LabelTheme = "cobalt" | "apple" | "grape" | "amber" | "blackcurrant" | "night" | "white" | "night-25";

const THEME: Record<LabelTheme, string> = {
  cobalt: "text-cobalt",
  apple: "text-apple",
  grape: "text-grape",
  amber: "text-amber",
  blackcurrant: "text-blackcurrant",
  night: "text-night",
  white: "text-white",
  "night-25": "text-night-25",
};

/** `‹ LABEL ›` mono eyebrow with coloured carets. */
export function Label({
  label,
  theme = "amber",
  fontSize = "14",
  xSpacing = "default",
  className,
}: {
  label: string;
  theme?: LabelTheme;
  fontSize?: "14" | "16";
  xSpacing?: "default" | "large";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", xSpacing === "large" && "md:gap-5", className)}>
      <svg className={cn("aspect-5-9 h-[9px] w-[5px] shrink-0", THEME[theme])}>
        <use href="#icon-caret" />
      </svg>
      <span
        className={cn(fontSize === "14" && "text-label-14", fontSize === "16" && "text-label-16")}
        dangerouslySetInnerHTML={{ __html: label }}
      />
      <svg className={cn("aspect-5-9 h-[9px] w-[5px] shrink-0 rotate-180", THEME[theme])}>
        <use href="#icon-caret" />
      </svg>
    </div>
  );
}

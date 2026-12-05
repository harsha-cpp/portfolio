import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export type IconName =
  | "icon-caret"
  | "icon-double-arrow"
  | "icon-chevron-down"
  | "icon-arrow-thin"
  | "icon-tick"
  | "icon-cross"
  | "logo-symbol"
  | "icon-github"
  | "icon-x"
  | "icon-linkedin"
  | "icon-youtube"
  | "icon-star"
  | "icon-error";

/** Sprite-backed icon, identical to the production `<svg><use href="#…"/></svg>` pattern. */
export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg {...props}>
      <use href={`#${name}`} />
    </svg>
  );
}

/** Two stacked chevrons that "pass through" on hover (see .arrow-stagger-* keyframes). */
export function DoubleArrow({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 15 14" fill="none" className={cn("overflow-hidden", className)} aria-hidden="true" {...props}>
      <use href="#icon-chevron-down" className="arrow-stagger-1" width="15" height="7" />
      <use href="#icon-chevron-down" className="arrow-stagger-2" width="15" height="7" y="6" />
    </svg>
  );
}

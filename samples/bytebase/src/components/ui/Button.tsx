import Link from "next/link";
import { cn, isExternal } from "@/lib/utils";

export type ButtonColor =
  | "night"
  | "slate-80-outline"
  | "white"
  | "cobalt"
  | "night-25-outline"
  | "slate-20";

export type ButtonSize = "sm" | "md" | "lg";

const COLOR: Record<ButtonColor, string> = {
  night: "bg-night ring-night text-white",
  "slate-80-outline": "ring-slate-80 text-night bg-white",
  white: "bg-white ring-white text-night",
  cobalt: "bg-cobalt ring-cobalt text-white",
  "night-25-outline": "ring-night-25 text-white bg-transparent",
  "slate-20": "bg-slate-20 ring-slate-20 text-night",
};

const SIZE: Record<ButtonSize, string> = {
  sm: "h-9",
  md: "h-10",
  lg: "h-12",
};

export interface ButtonProps {
  label: string;
  href: string;
  color?: ButtonColor;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
  fullWidth?: boolean;
}

/**
 * Production button: the fill sweeps in from the left via `clip-path` on hover
 * (`.btn::before`) while a second copy of the label (`.btn-text-hover`) is
 * revealed with the same clip so the text colour swaps mid-sweep.
 */
export function Button({
  label,
  href,
  color = "night",
  size = "md",
  className,
  ariaLabel,
  external,
  fullWidth,
}: ButtonProps) {
  const ext = external ?? isExternal(href);
  const inner = (
    <div
      data-color={color}
      className={cn(
        "group btn text-btn-link flex items-center justify-center rounded-sm px-4 ring-1 ring-inset hover:cursor-pointer",
        SIZE[size],
        COLOR[color],
        fullWidth && "w-full",
      )}
    >
      <div>{label}</div>
      <div className="btn-text-hover" aria-hidden="true">
        {label}
      </div>
    </div>
  );
  const cls = cn("group flex items-center", fullWidth && "w-full", className);
  if (ext) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel ?? label}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel ?? label}>
      {inner}
    </Link>
  );
}

/** Horizontal group of CTAs, wraps on small screens. */
export function ButtonGroup({
  children,
  xSpacing = 16,
  className,
}: {
  children: React.ReactNode;
  xSpacing?: 12 | 16 | 32;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-x-4 gap-y-3 flex-wrap",
        xSpacing === 12 && "md:gap-x-3",
        xSpacing === 16 && "md:gap-x-4",
        xSpacing === 32 && "md:gap-x-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

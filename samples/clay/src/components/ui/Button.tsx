import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icons";

export type ButtonVariant =
  | "dark"
  | "light"
  | "lime"
  | "oat"
  | "secondary"
  | "card-dark"
  | "card-light"
  | "ghost";

const variants: Record<ButtonVariant, string> = {
  dark: "bg-ink text-white hover:bg-[#282c35]",
  light: "bg-white text-ink hover:bg-oat-200",
  lime: "bg-lime-300 text-ink hover:bg-[#bfcc0c]",
  oat: "bg-oat-200 text-ink border-white hover:bg-oat-400/60",
  secondary: "bg-white text-ink border-ink hover:bg-oat-100",
  "card-dark": "bg-[var(--fg)] text-white hover:brightness-95",
  "card-light": "bg-[var(--btn-light)] text-[var(--text-1)] hover:bg-white/80",
  ghost: "bg-transparent text-inherit border-transparent pl-0",
};

const sizes = {
  sm: "px-4 py-2 text-[.87rem] font-semibold",
  md: "px-[1em] py-[.5em] text-base",
  lg: "px-[1em] py-[.5em] text-[1.125rem]",
};

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  href = "#",
  variant = "dark",
  size = "md",
  arrow = false,
  className,
  children,
  onClick,
  type,
}: ButtonProps) {
  const cls = cn(
    "group/btn relative inline-flex max-w-fit cursor-pointer items-center justify-center gap-[.5em] whitespace-nowrap rounded-[.75rem] border border-transparent font-medium tracking-[-0.01em] transition-[background-color,filter] duration-300 [transition-timing-function:cubic-bezier(.075,.82,.165,1)]",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="relative flex w-4 flex-none flex-col items-center justify-center overflow-hidden">
          <ArrowRight className="btn-arrow text-[1em]" />
          <ArrowRight className="btn-arrow absolute inset-x-0 top-full h-full text-[1em]" />
        </span>
      )}
    </>
  );
  if (onClick || type) {
    return (
      <button type={type ?? "button"} onClick={onClick} className={cls}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

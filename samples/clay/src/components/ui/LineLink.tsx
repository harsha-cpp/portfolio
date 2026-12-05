import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icons";

type Tone = "theme" | "oat" | "slushie" | "light";

const lineTone: Record<Tone, string> = {
  theme: "bg-oat-300",
  oat: "bg-oat-300",
  slushie: "bg-oat-300",
  light: "bg-[#d1cdc780]",
};

const fillTone: Record<Tone, string> = {
  theme: "bg-[var(--bg-2)]",
  oat: "bg-ink",
  slushie: "bg-slushie-400",
  light: "bg-white",
};

interface Props {
  href?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  /** Render as a span (for use inside a card that is already a link). */
  nested?: boolean;
}

export function LineLink({ href = "#", tone = "oat", className, children, nested = false }: Props) {
  const Tag: "span" | typeof Link = nested ? "span" : Link;
  return (
    <Tag
      href={href}
      className={cn("group/ll inline-flex items-center gap-1 text-base font-medium", className)}
    >
      <span className="relative flex flex-col items-start justify-center">
        <span>{children}</span>
        <span
          className={cn(
            "absolute inset-x-0 bottom-0 -mb-[.1rem] h-[.125rem] overflow-hidden rounded-full",
            lineTone[tone],
          )}
        >
          <span
            className={cn(
              "absolute inset-0 origin-left scale-x-0 transition-transform duration-[600ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/ll:scale-x-100 group-hover/card:scale-x-100",
              fillTone[tone],
            )}
          />
        </span>
      </span>
      <span className="relative -mb-[.15rem] flex h-[1.1em] w-[1.1em] items-center justify-center overflow-hidden">
        <ArrowRight className="text-[1.05em] transition-transform duration-[450ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/ll:translate-x-[150%] group-hover/card:translate-x-[150%]" />
        <ArrowRight className="absolute text-[1.05em] -translate-x-[150%] transition-transform duration-[450ms] [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover/ll:translate-x-0 group-hover/card:translate-x-0" />
      </span>
    </Tag>
  );
}

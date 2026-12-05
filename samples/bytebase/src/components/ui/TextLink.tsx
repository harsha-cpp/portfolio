import Link from "next/link";
import { cn, isExternal } from "@/lib/utils";
import { DoubleArrow } from "./Icon";

export interface TextLinkProps {
  label: string;
  href: string;
  color?: "night" | "white";
  className?: string;
  ariaLabel?: string;
  children?: React.ReactNode;
}

/** Underlined link with the black square "pass-through" arrow. */
export function TextLink({ label, href, color = "night", className, ariaLabel, children }: TextLinkProps) {
  const ext = isExternal(href);
  const body = (
    <>
      <div className="arrow-hover-trigger group flex w-fit gap-2">
        <span
          className={cn(
            "border-b text-btn-link pb-[3px]",
            color === "night" ? "text-night border-night/20" : "text-white border-white/20",
          )}
        >
          {label}
        </span>
        <div
          className={cn(
            "flex size-5 items-center justify-center",
            color === "night" ? "bg-night text-white" : "bg-white text-night",
          )}
        >
          <DoubleArrow className="h-2.5 w-[14px] -rotate-90" />
        </div>
      </div>
      {children}
    </>
  );
  const cls = cn("group flex items-center", className);
  if (ext) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel ?? label}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel ?? label}>
      {body}
    </Link>
  );
}

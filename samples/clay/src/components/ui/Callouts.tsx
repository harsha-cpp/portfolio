import type { Callout } from "@/lib/content";
import { cn } from "@/lib/cn";
import { CompanyMark } from "./Wordmark";

export function Callouts({
  items,
  row = false,
  className,
}: {
  items: Callout[];
  row?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex", row ? "flex-row items-center gap-6" : "flex-col gap-3", className)}>
      <div className="-ml-[2px] flex flex-none">
        {items.map((c) => (
          <span
            key={c.company}
            className="relative -mr-[.7rem] flex h-[2.7rem] w-[2.7rem] flex-none items-center justify-center overflow-hidden rounded-[.875rem] bg-[var(--btn-light)] shadow-[inset_0_0_0_2px_var(--bg-1)]"
          >
            <CompanyMark name={c.company} />
          </span>
        ))}
      </div>
      <div className={cn("flex flex-col gap-4", row && "justify-center")}>
        {items.map((c) => (
          <p key={c.company} className="para-sm text-balance">
            <span className="font-semibold">{c.company}</span> {c.text}
          </p>
        ))}
      </div>
    </div>
  );
}

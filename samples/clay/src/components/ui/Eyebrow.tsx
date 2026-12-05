import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("font-mono text-[.75rem] font-semibold uppercase tracking-[.25em]", className)}>
      {children}
    </div>
  );
}

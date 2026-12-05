import { cn } from "@/lib/cn";
import { brand } from "@/lib/brand";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[.35em] leading-none text-ink", className)} aria-label={brand.name}>
      <svg viewBox="0 0 20 20" className="h-[1em] w-[1em]" aria-hidden>
        <rect width="20" height="20" rx="5.5" fill="currentColor" />
        <path
          d="M7 5v10M7 11.4c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9V15"
          fill="none"
          stroke="#fefdfb"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.28em] font-semibold tracking-[-0.045em]">{brand.wordmark}</span>
    </span>
  );
}

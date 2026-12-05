import { cn } from "@/lib/utils";

/** Centred section title (e.g. "Database CI/CD, governed end to end"). */
export function SectionHeading({
  heading,
  maxWidth,
  size = "heading-2-sm",
  className,
}: {
  heading: string;
  maxWidth?: number;
  size?: "heading-2-sm" | "heading-2" | "heading-3";
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3
        className={cn(
          "w-full md:mx-auto md:text-center",
          size === "heading-2-sm" && "text-heading-2-sm",
          size === "heading-2" && "text-heading-2",
          size === "heading-3" && "text-heading-3",
        )}
        style={maxWidth ? { maxWidth: `${maxWidth}px`, width: "100%" } : undefined}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export const SOLUTIONS = [
  {
    id: "change",
    href: ROUTES.DATABASE_CHANGE_MANAGEMENT,
    label: "Database Change Management",
    icon: { src: "/media/change-light-on-dark.svg", alt: "Change icon" },
  },
  {
    id: "access",
    href: ROUTES.DATABASE_ACCESS_CONTROL,
    label: "Database Access Control",
    icon: { src: "/media/access-light-on-dark.svg", alt: "Access icon" },
  },
  {
    id: "security",
    href: ROUTES.DATABASE_COMPLIANCE,
    label: "Database Compliance",
    icon: { src: "/media/compliance-light-on-dark.svg", alt: "Security icon" },
  },
] as const;

/** Solution pill: icon + name, links to the solution page. */
export function Tag({
  label,
  theme = "cloud",
  className,
  iconOnly = false,
}: {
  label: string;
  theme?: "cloud" | "night" | "white";
  className?: string;
  iconOnly?: boolean;
}) {
  const solution = SOLUTIONS.find((s) => s.label === label);
  const cls = cn(
    "flex w-fit items-center rounded",
    iconOnly ? "p-1" : "gap-3 py-1 pr-2.5 pl-1",
    theme === "cloud" && "bg-slate-20",
    theme === "night" && "bg-night-50",
    theme === "white" && "border border-slate-80 bg-white",
    className,
  );
  const body = (
    <>
      {solution && (
        <Image
          src={solution.icon.src}
          alt={iconOnly ? label : solution.icon.alt}
          width={28}
          height={28}
          unoptimized
          className="size-7"
        />
      )}
      {!iconOnly && (
        <span
          className={cn(
            "tracking-[-0.01em]!",
            (theme === "cloud" || theme === "white") && "text-night",
            theme === "night" && "text-white",
            (theme === "cloud" || theme === "night") && "text-body-16",
            theme === "white" && "text-body-14",
          )}
          dangerouslySetInnerHTML={{ __html: label }}
        />
      )}
    </>
  );
  if (solution) {
    return (
      <Link href={solution.href} className={cls}>
        {body}
      </Link>
    );
  }
  return <div className={cls}>{body}</div>;
}

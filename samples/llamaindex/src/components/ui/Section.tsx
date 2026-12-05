import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type Variant = "white" | "light" | "dark" | "transparent" | "accent";

const variantClass: Record<Variant, string> = {
  white: "SectionVariantWhite",
  light: "SectionVariantLight",
  dark: "SectionVariantDark",
  transparent: "SectionVariantTransparent",
  accent: "SectionVariantAccent",
};

type SectionProps<T extends ElementType = "section"> = {
  as?: T;
  variant?: Variant;
  className?: string;
} & Omit<ComponentPropsWithRef<T>, "as" | "className">;

export function Section<T extends ElementType = "section">({
  as,
  variant = "white",
  className,
  ...rest
}: SectionProps<T>) {
  const Tag = (as ?? "section") as ElementType;
  return <Tag className={cn("Section", variantClass[variant], className)} {...rest} />;
}

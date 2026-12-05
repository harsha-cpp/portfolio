import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type HeadingSize = "special" | 1 | 2 | 3 | 4 | 5 | 6 | 7;
type ParagraphSize = 1 | 2 | 3 | 4 | "blog";

type Base = { className?: string; leftSquare?: boolean; rightSquare?: boolean };

type HeadingProps = Base & { variant: "heading"; size: HeadingSize };
type ParagraphProps = Base & { variant?: "paragraph"; size?: ParagraphSize };
type LabelProps = Base & { variant: "label"; size?: 1 };

type TextProps<T extends ElementType> = { as?: T } & (HeadingProps | ParagraphProps | LabelProps) &
  Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

const sizeToken = (s: HeadingSize | ParagraphSize | undefined) =>
  s === "special" ? "Special" : s === "blog" ? "Blog" : s === undefined ? "" : String(s);

/**
 * Typography primitive mirroring the site's `.Text.TextVariant*Size*` classes so the
 * exact clamp() type scale in globals.css applies.
 */
export function Text<T extends ElementType = "p">(props: TextProps<T>) {
  const { as, className, leftSquare, rightSquare, variant = "paragraph", size, ...rest } = props as TextProps<"p"> & {
    variant?: string;
    size?: HeadingSize | ParagraphSize;
  };
  const Tag = (as ?? "p") as ElementType;
  const v = variant === "heading" ? "Heading" : variant === "label" ? "Label" : "Paragraph";
  const s = sizeToken(size ?? (variant === "label" ? 1 : undefined));
  return (
    <Tag
      className={cn(
        "Text",
        `TextVariant${v}`,
        s && `TextVariant${v}Size${s}`,
        leftSquare && "TextLeftSquare",
        rightSquare && "TextRightSquare",
        className,
      )}
      {...rest}
    />
  );
}

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "gradient";
type Size = "normal" | "small" | "xlarge" | "full";

const variantClass: Record<Variant, string> = {
  primary: "ButtonVariantPrimary",
  secondary: "ButtonVariantSecondary",
  gradient: "ButtonVariantGradient",
};
const sizeClass: Record<Size, string> = {
  normal: "ButtonSizeNormal",
  small: "ButtonSizeSmall",
  xlarge: "ButtonSizeXLarge",
  full: "ButtonSizeFull",
};

export const buttonClass = (variant: Variant = "primary", size: Size = "normal", className?: string) =>
  cn("Button", variantClass[variant], sizeClass[size], className);

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "normal", className, children } = props;
  const cls = buttonClass(variant, size, className);
  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as AsLink;
    const external = /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("#");
    if (external) {
      return (
        <a href={href} className={cls} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as AsButton;
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

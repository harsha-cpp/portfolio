"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ButtonChevron, IconEu, IconGlobal } from "@/components/svg";
import { buttonClass } from "./Button";
import { cn } from "@/lib/cn";

interface Item {
  label: string;
  href: string;
  icon?: "global" | "eu";
}

interface Props {
  label: ReactNode;
  items: Item[];
  variant?: "primary" | "secondary";
  size?: "normal" | "small" | "full";
  align?: "left" | "right";
  className?: string;
}

/** `<details>`-based region picker (Global / EU) exactly like the site's sign-in + try-for-free menus. */
export function ButtonDropdown({ label, items, variant = "primary", size = "normal", align = "left", className }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = ref.current;
      if (el?.open && !el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current) ref.current.open = false;
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className={cn("ButtonDropdown", align === "right" ? "ButtonDropdownAlignRight" : "ButtonDropdownAlignLeft", className)}>
      <summary className={buttonClass(variant, size, "ButtonDropdownTrigger")}>
        {label}
        <ButtonChevron className="ButtonDropdownChevron" />
      </summary>
      <ul className="ButtonDropdownMenu">
        {items.map((item) => (
          <li key={item.href}>
            <a className="ButtonDropdownItem" href={item.href}>
              {item.icon === "eu" ? <IconEu className="ButtonDropdownItemIcon" /> : <IconGlobal className="ButtonDropdownItemIcon" />}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export const REGION_ITEMS_SIGNIN: Item[] = [
  { label: "Global", href: "https://harsha16x.dev/#interfaces", icon: "global" },
  { label: "EU", href: "https://harsha16x.dev/#interfaces", icon: "eu" },
];
export const REGION_ITEMS_SIGNUP: Item[] = [
  { label: "Global", href: "https://harsha16x.dev/#interfaces", icon: "global" },
  { label: "EU", href: "https://harsha16x.dev/#interfaces", icon: "eu" },
];

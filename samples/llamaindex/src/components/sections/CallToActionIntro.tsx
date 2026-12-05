import type { ReactNode } from "react";
import { Button, Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface CtaButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface Props {
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  buttons?: CtaButton[];
  variant?: "white" | "light";
  titleSize?: 1 | 2;
  className?: string;
}

/** The recurring centered "label / heading / text / buttons" intro block (`.CallToAction`). */
export function CallToActionIntro({ label, title, text, buttons, variant = "white", titleSize = 1, className }: Props) {
  return (
    <Section variant={variant} className={cn("CallToAction", className)}>
      <div className="CallToActionGrid">
        <div className="CallToActionContent">
          {label && (
            <Text variant="label" leftSquare rightSquare className="CallToActionLabel">
              {label}
            </Text>
          )}
          <div className={cn("PortableTextTitle", `PortableTextTitleSize${titleSize}`, "CallToActionHeader")}>
            <Text as="h2" variant="heading" size={titleSize}>
              {title}
            </Text>
          </div>
          {text ? (
            <Text size={2} className="CallToActionText">
              {text}
            </Text>
          ) : null}
          {buttons && buttons.length > 0 && (
            <ul className="CallToActionButtons">
              {buttons.map((b) => (
                <li key={b.label}>
                  <Button href={b.href} variant={b.variant ?? "primary"}>
                    {b.label}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

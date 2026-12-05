import type { ReactNode } from "react"
import Reveal from "@/components/home/reveal"
import { PixelNumeral, ProgressTrack, WindowTab } from "@/components/home/heading-marks"
import { NAV_ITEMS } from "@/lib/data"

type HeadingVariant = "rule" | "numeral" | "progress" | "tab"

export default function SectionHeading({
  id,
  eyebrow,
  title,
  aside,
  variant = "rule",
}: {
  id: string
  eyebrow: string
  title: ReactNode
  aside?: ReactNode
  variant?: HeadingVariant
}) {
  const sectionId = id.replace(/-title$/, "")
  const position = NAV_ITEMS.findIndex((item) => item.href.endsWith(`#${sectionId}`))
  const index = position >= 0 ? String(position + 1).padStart(2, "0") : ""

  return (
    <Reveal className="mb-10">
      {variant === "numeral" && <PixelNumeral value={index} label={eyebrow} total={NAV_ITEMS.length} />}
      {variant === "progress" && <ProgressTrack index={index} label={eyebrow} sectionId={sectionId} />}
      {variant === "tab" && <WindowTab index={index} label={eyebrow} />}
      {variant === "rule" && (
        <p className="eyebrow flex items-center gap-3">
          {index && <span className="text-primary">{index}</span>}
          <span>{eyebrow}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </p>
      )}
      <h2 id={id} className="mt-5 font-pixel text-[clamp(1.75rem,4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.01em]">
        {title}
      </h2>
      {aside && <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{aside}</p>}
    </Reveal>
  )
}

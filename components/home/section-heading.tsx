import type { ReactNode } from "react"
import Reveal from "@/components/home/reveal"
import { NAV_ITEMS } from "@/lib/data"

export default function SectionHeading({
  id,
  eyebrow,
  title,
  aside,
}: {
  id: string
  eyebrow: string
  title: ReactNode
  aside?: ReactNode
}) {
  const index = NAV_ITEMS.findIndex((item) => item.href.endsWith(`#${id.replace(/-title$/, "")}`))

  return (
    <Reveal className="mb-10">
      <p className="eyebrow flex items-center gap-3">
        {index >= 0 && <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>}
        <span>{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </p>
      <h2 id={id} className="mt-5 font-pixel text-[clamp(1.75rem,4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.01em]">
        {title}
      </h2>
      {aside && <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{aside}</p>}
    </Reveal>
  )
}

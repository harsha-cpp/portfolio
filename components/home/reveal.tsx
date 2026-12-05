"use client"

import { useRef, type ReactNode } from "react"
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"

export default function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useInView(ref, { once: true, margin: "0px 0px -12% 0px" })

  return (
    <div ref={ref} data-shown={shown} className={cn("dither-reveal", className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  )
}

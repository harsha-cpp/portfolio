"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

export default function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname()

  return (
    <Link
      href="/#home"
      className={className}
      onClick={(e) => {
        if (pathname !== "/") return
        e.preventDefault()
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
        history.replaceState(null, "", "/")
      }}
    >
      {children}
    </Link>
  )
}

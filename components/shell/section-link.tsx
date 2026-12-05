"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps } from "react"

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string }

export default function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e)
        const id = href.split("#")[1]
        const target = id && pathname === "/" ? document.getElementById(id) : null
        if (!target) return
        e.preventDefault()
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
        history.replaceState(null, "", `/#${id}`)
      }}
      {...props}
    />
  )
}

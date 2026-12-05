"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { NAV_ITEMS, SPECIAL_PAGES } from "@/lib/data"
import { cn } from "@/lib/utils"
import HomeLink from "@/components/shell/home-link"
import SectionLink from "@/components/shell/section-link"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"
import PixelField from "@/components/shell/pixel-field"
import { PetMenu, RailPet, useRailPet } from "@/components/shell/rail-pet"
import ThemeToggle from "@/components/theme-toggle"

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.split("#")[1])

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return setActive(null)
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const onScroll = () => {
      const line = window.innerHeight * 0.35
      let current: string | null = null
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [enabled])

  return active
}

export function RailLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{children}</p>
}

export default function LeftRail() {
  const pathname = usePathname()
  const onHome = pathname === "/"
  const active = useActiveSection(onHome)
  const railRef = useRef<HTMLElement>(null)
  const pet = useRailPet(active, pathname)

  return (
    <aside ref={railRef} className="sticky top-0 hidden h-screen flex-col overflow-hidden lg:flex" aria-label="Site navigation">
      <div className="flex min-h-0 flex-1 flex-col gap-8 px-8 pt-10 xl:px-10 [@media(max-height:800px)]:gap-5 [@media(max-height:800px)]:pt-6">
        <HomeLink className="group block">
          <span className="block font-pixel text-[22px] leading-none">Harsha</span>
          <span className="mt-1 block font-pixel text-[22px] leading-none text-muted-foreground transition-colors group-hover:text-foreground">
            Tummalapalli
          </span>
        </HomeLink>

        <nav aria-label="Sections">
          <RailLabel>On this page</RailLabel>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => {
              const id = SECTION_IDS[i]
              const isActive = active === id
              return (
                <li key={item.href}>
                  <SectionLink
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group flex items-center gap-2 py-[3px] text-[14px] transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-mono text-[11px] tabular-nums transition-colors",
                        isActive ? "text-primary" : "text-muted-foreground/60",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item.name}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 bg-primary transition-opacity",
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40",
                      )}
                    />
                  </SectionLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative">
          <RailPet pet={pet} boundsRef={railRef} className="absolute right-1 top-9 z-40" />
          <nav aria-label="Pages">
          <RailLabel>Pages</RailLabel>
          <ul className="space-y-1">
            {[{ name: "All projects", href: "/projects" }, ...SPECIAL_PAGES].map((page) => {
              const isActive = pathname.startsWith(page.href)
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "block py-[3px] text-[14px] transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {page.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        </div>
      </div>

      <div className="relative h-[var(--rail-art)] shrink-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]">
        <PixelField mode="life" />
      </div>

      <div className="flex h-[var(--rail-bar)] shrink-0 items-center gap-3 border-t border-border px-8 xl:px-10">
        <div className="shrink-0">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
          className="group flex items-center gap-2 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <kbd className="rounded border border-border px-1.5 py-0.5 transition-colors group-hover:border-foreground">⌘K</kbd>
          <span className="hidden whitespace-nowrap min-[1400px]:inline">to search</span>
        </button>
        <PetMenu pet={pet} className="ml-auto" />
      </div>
    </aside>
  )
}

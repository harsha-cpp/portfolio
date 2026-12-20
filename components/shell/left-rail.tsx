"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRef } from "react"
import { NAV_ITEMS, SPECIAL_PAGES } from "@/lib/data"
import { cn } from "@/lib/utils"
import HomeLink from "@/components/shell/home-link"
import SectionLink from "@/components/shell/section-link"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"
import PixelField from "@/components/shell/pixel-field"
import DeskScene from "@/components/home/desk-scene"
import { CatchBall, PetMenu, RailPet, usePets } from "@/components/shell/rail-pet"
import ThemeToggle from "@/components/theme-toggle"

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.split("#")[1])

export function RailLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{children}</p>
}

export default function LeftRail() {
  const pathname = usePathname()
  const railRef = useRef<HTMLElement>(null)
  const { tofu, gopher, ball, active, desktop } = usePets()

  return (
    <aside ref={railRef} className="sticky top-0 hidden h-screen flex-col overflow-hidden lg:flex" aria-label="Site navigation">
      <div className="flex min-h-0 flex-1 flex-col gap-8 px-8 pt-10 xl:px-10 [@media(max-height:800px)]:gap-5 [@media(max-height:800px)]:pt-6">
        <HomeLink className="group block">
          <span className="block font-pixel text-[22px] leading-none">harsha</span>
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
          {desktop && (
            <>
              <RailPet pet={gopher} boundsRef={railRef} className="absolute right-[58px] top-6 z-40" />
              <RailPet pet={tofu} boundsRef={railRef} className="absolute right-1 top-9 z-40" />
              <CatchBall ball={ball} />
            </>
          )}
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

      <div className="relative flex h-[var(--rail-art)] shrink-0 flex-col">
        <div data-desk className="shrink-0">
          <DeskScene fill />
        </div>
        <div className="relative min-h-0 flex-1 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]">
          <PixelField mode="life" />
        </div>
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
        <div className="ml-auto flex items-center gap-1.5">
          <PetMenu pet={gopher} />
          <PetMenu pet={tofu} />
        </div>
      </div>
    </aside>
  )
}

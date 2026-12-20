"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, Search, X } from "lucide-react"
import { NAV_ITEMS, SOCIALS, SPECIAL_PAGES } from "@/lib/data"
import ThemeToggle from "@/components/theme-toggle"
import HomeLink from "@/components/shell/home-link"
import SectionLink from "@/components/shell/section-link"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"
import PixelField from "@/components/shell/pixel-field"
import SocialIcon from "@/components/shell/social-icon"
import { RailLabel } from "@/components/shell/left-rail"
import { PetMenu, usePets } from "@/components/shell/rail-pet"

export default function MobileBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { tofu, gopher } = usePets()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md lg:hidden">
      <div className="flex h-14 items-center justify-between px-5 sm:px-8">
        <HomeLink className="font-pixel text-[18px] leading-none">
          harsha
        </HomeLink>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
            }}
            aria-label="Search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border"
          >
            <Search className="h-4 w-4" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex h-[calc(100dvh-3.5rem)] flex-col overflow-y-auto border-t border-border bg-background px-5 pt-6 sm:px-8"
          >
            <div className="grid grid-cols-2 gap-8">
              <nav aria-label="Sections">
                <RailLabel>On this page</RailLabel>
                <ul className="space-y-2">
                  {NAV_ITEMS.map((item, i) => (
                    <li key={item.href}>
                      <SectionLink href={item.href} onClick={() => setOpen(false)} className="flex gap-2 text-[15px]">
                        <span className="font-mono text-[11px] leading-6 text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item.name}
                      </SectionLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Pages">
                <RailLabel>Pages</RailLabel>
                <ul className="space-y-2">
                  {[{ name: "All projects", href: "/projects" }, ...SPECIAL_PAGES].map((page) => (
                    <li key={page.href}>
                      <Link href={page.href} className="text-[15px]">
                        {page.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="mt-10">
              <RailLabel>Socials</RailLabel>
              <ul className="grid grid-cols-2 gap-3">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="flex items-center gap-3"
                    >
                      <SocialIcon name={s.name} className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <span className="min-w-0">
                        <span className="block text-[15px] leading-tight">{s.name}</span>
                        <span className="block truncate font-mono text-[11px] text-muted-foreground">{s.handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10">
              <RailLabel>Pets</RailLabel>
              <div className="flex gap-2">
                <PetMenu pet={gopher} align="left" showName onAction={() => setOpen(false)} />
                <PetMenu pet={tofu} align="left" showName onAction={() => setOpen(false)} />
              </div>
            </div>
            <div className="relative -mx-5 mt-8 min-h-[160px] flex-1 [mask-image:linear-gradient(to_bottom,transparent,black_40%)] sm:-mx-8">
              <PixelField mode="life" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

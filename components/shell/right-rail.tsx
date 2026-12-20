"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { FEATURES, SITE, SOCIALS } from "@/lib/data"
import PixelField from "@/components/shell/pixel-field"
import { RailLabel } from "@/components/shell/left-rail"
import SiteRadio from "@/components/shell/site-radio"
import SocialIcon from "@/components/shell/social-icon"

export function useIstClock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function RightRail() {
  const time = useIstClock()

  return (
    <aside className="sticky top-0 hidden h-screen flex-col overflow-hidden [container-type:inline-size] lg:flex" aria-label="Socials">
      <div className="flex min-h-0 flex-1 flex-col gap-8 px-8 pt-10 xl:px-10">
        <div>
          <RailLabel>Socials</RailLabel>
          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-3"
                >
                  <SocialIcon name={s.name} className="h-[18px] w-[18px] shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-[14px] leading-tight text-foreground">
                      {s.name}
                      <ArrowUpRight className="h-3 w-3 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </span>
                    <span className="block truncate font-mono text-[11px] text-muted-foreground">{s.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <RailLabel>Local time</RailLabel>
          <p className="font-pixel text-2xl tabular-nums leading-none">{time || "--:--:--"}</p>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">IST · {SITE.location}</p>
        </div>

        <div className="flex flex-col items-start gap-2">
          {FEATURES.resume && (
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 border border-foreground bg-foreground px-3 py-1.5 font-mono text-[12px] text-background transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Resume.pdf ↓
            </a>
          )}
          <a
            href={`https://cal.com/${SITE.cal}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border px-3 py-1.5 font-mono text-[12px] transition-colors hover:border-foreground"
          >
            Book a call ↗
          </a>
          <SiteRadio />
        </div>
      </div>

      <div className="relative h-[calc(var(--rail-art)_-_min(72px,24.49cqw))] shrink-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]">
        <PixelField mode="rain" />
      </div>

      <p className="flex h-[var(--rail-bar)] shrink-0 items-center border-t border-border px-8 font-mono text-[11px] text-muted-foreground xl:px-10">
        17.38°N 78.48°E · Hyderabad
      </p>
    </aside>
  )
}

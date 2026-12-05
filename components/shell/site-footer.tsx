import { SOCIALS } from "@/lib/data"
import PixelField from "@/components/shell/pixel-field"
import SocialIcon from "@/components/shell/social-icon"

export default function SiteFooter() {
  return (
    <footer>
      <div className="container-page border-t border-border pb-6 pt-12">
        <p className="font-pixel text-2xl">Thanks for reading.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          Built with Next.js, Tailwind CSS and a little canvas. Play with the pixels below.
        </p>
        <ul className="-ml-2.5 mt-6 flex flex-wrap gap-1 lg:hidden">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <SocialIcon name={s.name} className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative h-48 [mask-image:linear-gradient(to_bottom,transparent,black_35%)] lg:h-[var(--rail-art)]">
        <PixelField mode="sign" />
      </div>

      <div className="flex h-[var(--rail-bar)] items-center justify-between gap-4 border-t border-border px-6 font-mono text-[11px] text-muted-foreground sm:px-10">
        <p>© {new Date().getFullYear()} Harsha Tummalapalli</p>
        <a href="#" className="transition-colors hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

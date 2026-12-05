import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import MessageMe from "@/components/MessageMe"
import { FEATURES, SITE, SPECIAL_PAGES } from "@/lib/data"
import SectionHeading from "@/components/home/section-heading"
import Reveal from "@/components/home/reveal"

const linkClass =
  "text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-primary"

export default function Contact() {
  const explorePages = SPECIAL_PAGES.filter((p) => p.href === "/uses" || p.href === "/now")

  const rows = [
    {
      label: "Email",
      value: (
        <a href={`https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${SITE.email}`} className={`${linkClass} break-all`}>
          {SITE.email}
        </a>
      ),
    },
    {
      label: "Location",
      value: (
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(SITE.location)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {SITE.location}
        </a>
      ),
    },
    {
      label: "Phone",
      value: (
        <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className={linkClass}>
          {SITE.phone}
        </a>
      ),
    },
    {
      label: "Book a call",
      value: (
        <a href={`https://cal.com/${SITE.cal}`} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-1 ${linkClass}`}>
          Schedule a call
          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
        </a>
      ),
    },
    {
      label: "Explore",
      value: (
        <span className="flex flex-col gap-1">
          {explorePages.map((page) => (
            <span key={page.href}>
              <Link href={page.href} className={linkClass}>
                {page.name}
              </Link>
              <span className="text-muted-foreground"> - {page.description.toLowerCase()}</span>
            </span>
          ))}
        </span>
      ),
    },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="serif-accent font-normal">connect.</span>
          </>
        }
        aside="Have a project in mind or want to discuss opportunities? I'd love to hear from you!"
      />

      <Reveal>
        <dl className="divide-y divide-border border-y border-border">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 py-3.5 text-[15px] sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-6">
              <dt className="eyebrow sm:pt-1">{row.label}</dt>
              <dd className="min-w-0">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {FEATURES.messages && (
        <Reveal className="mt-12">
          <MessageMe />
        </Reveal>
      )}
    </section>
  )
}

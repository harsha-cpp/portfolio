import Link from "next/link"
import Reveal from "@/components/home/reveal"
import SectionHeading from "@/components/home/section-heading"

const PRINCIPLES: { title: string; body: string; proof: { label: string; href: string }[] }[] = [
  {
    title: "Keep slow work off the request path",
    body: "OCR, previews and attachment scans run in workers behind a queue, so the API answers quickly and failed jobs retry on their own.",
    proof: [
      { label: "Blade · Celery", href: "/projects/blade" },
      { label: "Verin · Asynq", href: "/projects/verin" },
    ],
  },
  {
    title: "Make every retry safe",
    body: "A local outbox, stable event IDs and idempotent ingestion let a device resend anything without creating a second record.",
    proof: [{ label: "Vahaan Watch", href: "/projects/carmen-anpr" }],
  },
  {
    title: "Keep working when the network doesn't",
    body: "Field devices match against a local SQLite copy of the watchlist and sync when they can. The browser checks typed text locally with the same rules as the server.",
    proof: [
      { label: "Vahaan Watch", href: "/projects/carmen-anpr" },
      { label: "Blade", href: "/projects/blade" },
    ],
  },
  {
    title: "Leave a trail you can audit",
    body: "Hash-chained audit logs, role-scoped access and recorded verdicts, so any decision the system made can be traced back.",
    proof: [
      { label: "Blade", href: "/projects/blade" },
      { label: "Verin", href: "/projects/verin" },
    ],
  },
  {
    title: "Observe it before you scale it",
    body: "Structured logging, health checks and alerting went in alongside the features, which cut the time it took to triage incidents.",
    proof: [{ label: "Digital Fortress", href: "/#experience" }],
  },
  {
    title: "Treat infrastructure as code",
    body: "Azure Bicep, Container Apps and automated CI/CD from the first deploy, with 34 schema migrations shipped to production.",
    proof: [{ label: "Memolane", href: "/#experience" }],
  },
]

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="approach-title"
        eyebrow="How I build"
        variant="progress"
        title={
          <>
            Defaults I <span className="text-primary">don&apos;t skip.</span>
          </>
        }
        aside="The habits that show up in every system I ship, and where each one came from."
      />

      <Reveal>
        <ol className="rows-stitch">
          {PRINCIPLES.map((principle, i) => (
            <li key={principle.title} className="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
              <span className="font-mono text-[11px] tabular-nums text-primary sm:pt-1">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-medium">{principle.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{principle.body}</p>
                <p className="mt-3 flex flex-wrap gap-2">
                  {principle.proof.map((proof) => (
                    <Link
                      key={proof.label}
                      href={proof.href}
                      className="border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    >
                      {proof.label}
                    </Link>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}

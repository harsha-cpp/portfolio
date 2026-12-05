import type { Metadata } from "next"
import { notFound } from "next/navigation"
import GuestbookForm from "@/components/guestbook-form"
import { FEATURES } from "@/lib/data"

export const metadata: Metadata = {
  title: "Guestbook - Harsha Tummalapalli",
  description:
    "Leave a message. A small, public corner of the internet where you can say hello, share a thought, or simply mark your visit.",
  openGraph: {
    title: "Guestbook - Harsha Tummalapalli",
    description:
      "Leave a message. A small, public corner of the internet where you can say hello.",
    type: "article",
  },
}

export default function GuestbookPage() {
  if (!FEATURES.guestbook) notFound()
  return (
    <div className="min-h-[calc(100vh-4rem)] py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <header className="mb-12 md:mb-16">
            <h1 className="font-pixel text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4">
              Guestbook
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              A little corner of the internet for{" "}
              <span className="cursive-text">saying hello</span>. Leave a message,
              share a thought, or mark that you stopped by. No accounts, no
              tracking - just your name and a few words.
            </p>
          </header>

          <GuestbookForm />
        </div>
      </div>
    </div>
  )
}

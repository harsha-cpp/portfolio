"use client"

import { useId, useState } from "react"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX = 500

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-foreground focus:outline-none"

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string
  error?: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 font-mono text-[11px] text-red-500">{error}</p>}
    </div>
  )
}

export default function MessageMe() {
  const id = useId()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const validate = () => {
    const next: { name?: string; email?: string } = {}
    if (!name.trim()) next.name = "Name is required"
    if (!email.trim() || !EMAIL_RE.test(email.trim())) next.email = "Valid email is required"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return
    if (!validate()) return

    setStatus("sending")

    try {
      const res = await fetch("/api/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, email, name }),
      })

      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.error || "Failed")

      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  const reset = () => {
    setName("")
    setEmail("")
    setMessage("")
    setErrors({})
    setStatus("idle")
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
        <p className="eyebrow">Send a message</p>
        <p className="font-mono text-[11px] text-muted-foreground">Goes straight to my inbox.</p>
      </div>

      {status === "sent" ? (
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center bg-primary text-primary-foreground">
            <Check className="h-6 w-6" strokeWidth={2.5} />
          </span>
          <p className="mt-5 font-pixel text-2xl">Message sent.</p>
          <p className="mt-2 text-[15px] text-muted-foreground">I&apos;ll get back to you soon.</p>
          <button type="button" onClick={reset} className="btn-secondary mt-8">
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4 px-5 py-5 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" htmlFor={`${id}-name`} error={errors.name}>
                <input
                  id={`${id}-name`}
                  placeholder="Your name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                  }}
                  aria-invalid={!!errors.name}
                  className={cn(fieldClass, errors.name && "border-red-500/70")}
                />
              </Field>
              <Field label="Email" htmlFor={`${id}-email`} error={errors.email}>
                <input
                  id={`${id}-email`}
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                  }}
                  aria-invalid={!!errors.email}
                  className={cn(fieldClass, errors.email && "border-red-500/70")}
                />
              </Field>
            </div>
            <Field label="Message" htmlFor={`${id}-message`}>
              <textarea
                id={`${id}-message`}
                placeholder="What are you building?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={MAX}
                rows={6}
                className={cn(fieldClass, "min-h-[150px] resize-none leading-relaxed")}
              />
            </Field>
            {status === "error" && (
              <p className="font-mono text-[11px] text-red-500">Failed to send. Try again or email me directly.</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 sm:px-6">
            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {message.length}/{MAX}
            </span>
            <button
              type="submit"
              disabled={!message.trim() || status === "sending"}
              className="btn-primary disabled:pointer-events-none disabled:opacity-50"
            >
              {status === "sending" ? "Sending" : "Send message"}
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

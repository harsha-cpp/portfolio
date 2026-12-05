"use client"

import * as React from "react"
import { useRouter, usePathname } from "next/navigation"
import { Command } from "cmdk"
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog"
import {
  BookOpen,
  Briefcase,
  Clock,
  Copy,
  Download,
  FileText,
  FolderOpen,
  Github,
  Home,
  Mail,
  Monitor,
  NotebookPen,
  Palette,
  Search,
  Terminal,
} from "lucide-react"
import { FEATURES, NAV_ITEMS, SITE, SOCIALS, SPECIAL_PAGES, projects } from "@/lib/data"
import SocialIcon from "@/components/shell/social-icon"

export const OPEN_PALETTE_EVENT = "open-command-palette"

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Interfaces: Monitor,
  Experience: Briefcase,
  Activity: Github,
  Work: FolderOpen,
  Stack: Terminal,
  Contact: Mail,
}

const PAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Workspace: Terminal,
  Now: Clock,
  Guestbook: NotebookPen,
  Colophon: Palette,
  Changelog: BookOpen,
}

const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-muted-foreground"

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 select-none items-center justify-center rounded border border-border bg-background px-1 font-mono text-[10px] text-muted-foreground">
      {children}
    </kbd>
  )
}

export default function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const pathname = usePathname()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const show = () => setOpen(true)
    document.addEventListener("keydown", down)
    window.addEventListener(OPEN_PALETTE_EVENT, show)
    return () => {
      document.removeEventListener("keydown", down)
      window.removeEventListener(OPEN_PALETTE_EVENT, show)
    }
  }, [])

  const runCommand = React.useCallback((fn: () => void) => {
    setOpen(false)
    setTimeout(fn, 50)
  }, [])

  const navigateAnchor = React.useCallback(
    (href: string) => {
      const id = href.split("#")[1]
      if (pathname === "/" && id) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
        history.replaceState(null, "", `/#${id}`)
      } else {
        router.push(href)
      }
    },
    [pathname, router],
  )

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      loop
      className="flex flex-col"
      overlayClassName="fixed inset-0 z-[100] bg-background/70 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[14vh] z-[101] w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 overflow-hidden rounded-xl border border-foreground bg-card shadow-[5px_5px_0_0_hsl(var(--foreground))] focus:outline-none"
    >
      <DialogTitle className="sr-only">Command palette</DialogTitle>
      <DialogDescription className="sr-only">Search sections, pages, projects and links.</DialogDescription>

      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <Command.Input
          autoFocus
          placeholder="Search sections, pages, projects…"
          className="h-12 w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
        />
        <Kbd>esc</Kbd>
      </div>

      <Command.List className="scrollbar-thin max-h-[min(420px,60vh)] overflow-y-auto overflow-x-hidden p-1.5">
        <Command.Empty className="py-10 text-center font-mono text-[12px] text-muted-foreground">No results.</Command.Empty>

        <Command.Group heading="On this page" className={groupClass}>
          {NAV_ITEMS.map((item, i) => {
            const Icon = NAV_ICONS[item.name] ?? Home
            return (
              <CommandItem key={item.href} value={`section ${item.name}`} onSelect={() => runCommand(() => navigateAnchor(item.href))}>
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
                <span className="ml-auto font-mono text-[10px] text-muted-foreground/70">{String(i + 1).padStart(2, "0")}</span>
              </CommandItem>
            )
          })}
        </Command.Group>

        <Command.Group heading="Pages" className={groupClass}>
          <CommandItem value="page all projects" onSelect={() => runCommand(() => router.push("/projects"))}>
            <FolderOpen className="h-4 w-4" />
            <span>All projects</span>
          </CommandItem>
          {SPECIAL_PAGES.map((page) => {
            const Icon = PAGE_ICONS[page.name] ?? FileText
            return (
              <CommandItem
                key={page.href}
                value={`page ${page.name} ${page.description}`}
                onSelect={() => runCommand(() => router.push(page.href))}
              >
                <Icon className="h-4 w-4" />
                <span>{page.name}</span>
                <span className="ml-auto truncate pl-4 text-[12px] text-muted-foreground/70">{page.description}</span>
              </CommandItem>
            )
          })}
        </Command.Group>

        <Command.Group heading="Projects" className={groupClass}>
          {projects.map((project) => (
            <CommandItem
              key={project.slug}
              value={`project ${project.title} ${project.tagline} ${project.tags.join(" ")}`}
              onSelect={() => runCommand(() => router.push(`/projects/${project.slug}`))}
            >
              <FolderOpen className="h-4 w-4" />
              <span className="shrink-0">{project.title}</span>
              <span className="ml-auto truncate pl-4 text-[12px] text-muted-foreground/70">{project.tagline}</span>
            </CommandItem>
          ))}
        </Command.Group>

        <Command.Group heading="Socials" className={groupClass}>
          {SOCIALS.map((s) => (
            <CommandItem key={s.name} value={`social ${s.name} ${s.handle}`} onSelect={() => runCommand(() => window.open(s.href, "_blank"))}>
              <SocialIcon name={s.name} className="h-4 w-4" />
              <span>{s.name}</span>
              <span className="ml-auto truncate pl-4 font-mono text-[11px] text-muted-foreground/70">{s.handle}</span>
            </CommandItem>
          ))}
        </Command.Group>

        <Command.Group heading="Actions" className={groupClass}>
          <CommandItem value="action copy email" onSelect={() => runCommand(() => navigator.clipboard.writeText(SITE.email))}>
            <Copy className="h-4 w-4" />
            <span>Copy email</span>
          </CommandItem>
          {FEATURES.resume && (
            <CommandItem value="action download resume cv" onSelect={() => runCommand(() => window.open("/resume.pdf", "_blank"))}>
              <Download className="h-4 w-4" />
              <span>Download resume</span>
            </CommandItem>
          )}
        </Command.Group>
      </Command.List>

      <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            navigate
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>↵</Kbd>
            open
          </span>
        </div>
        <span>harsha16x.dev</span>
      </div>
    </Command.Dialog>
  )
}

function CommandItem({ children, value, onSelect }: { children: React.ReactNode; value: string; onSelect: () => void }) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-[14px] text-muted-foreground outline-none before:absolute before:left-0 before:top-1/2 before:h-4 before:w-[3px] before:-translate-y-1/2 before:bg-primary before:opacity-0 aria-selected:bg-muted aria-selected:text-foreground aria-selected:before:opacity-100 [&>svg:first-child]:shrink-0 aria-selected:[&>svg:first-child]:text-primary"
    >
      {children}
    </Command.Item>
  )
}

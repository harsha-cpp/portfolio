"use client"

/* eslint-disable @next/next/no-img-element */
import { projects } from "@/lib/data"
import SectionHeading from "@/components/home/section-heading"

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"

type Tech = {
  name: string
  icon?: string
  iconLabel?: string
  invert?: boolean
  aliases?: string[]
}

type Category = {
  label: string
  items: Tech[]
}

const categories: Category[] = [
  {
    label: "Client",
    items: [
      { name: "React", icon: `${CDN}/react/react-original.svg`, aliases: ["React Native", "Next.js", "Expo"] },
      { name: "Next.js", icon: `${CDN}/nextjs/nextjs-original.svg`, invert: true, aliases: ["NextJS", "Next"] },
      { name: "TypeScript", icon: `${CDN}/typescript/typescript-original.svg`, aliases: ["TS"] },
      { name: "JavaScript", icon: `${CDN}/javascript/javascript-original.svg`, aliases: ["JS"] },
      { name: "Tailwind", icon: `${CDN}/tailwindcss/tailwindcss-original.svg`, aliases: ["TailwindCSS", "Tailwind CSS"] },
      { name: "Framer Motion", icon: `${CDN}/motion/motion-original.svg`, invert: true },
    ],
  },
  {
    label: "API & Server",
    items: [
      { name: "Python", icon: `${CDN}/python/python-original.svg` },
      { name: "FastAPI", icon: `${CDN}/fastapi/fastapi-original.svg` },
      { name: "Hono", iconLabel: "hn" },
      { name: "Celery", iconLabel: "q" },
      { name: "Go", icon: `${CDN}/go/go-original-wordmark.svg`, aliases: ["Gin", "Golang"] },
      { name: "Node.js", icon: `${CDN}/nodejs/nodejs-original.svg`, aliases: ["Node", "NodeJS"] },
      { name: "Express", icon: `${CDN}/express/express-original.svg`, invert: true, aliases: ["Express.js", "ExpressJS"] },
      { name: "Elysia", icon: `${CDN}/bun/bun-original.svg` },
      { name: "Swift", icon: `${CDN}/swift/swift-original.svg` },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", icon: `${CDN}/postgresql/postgresql-original.svg`, aliases: ["Postgres"] },
      { name: "MySQL", icon: `${CDN}/mysql/mysql-original.svg` },
      { name: "Redis", icon: `${CDN}/redis/redis-original.svg` },
      { name: "MongoDB", icon: `${CDN}/mongodb/mongodb-original.svg`, aliases: ["Mongo"] },
      { name: "DynamoDB", icon: `${CDN}/dynamodb/dynamodb-original.svg` },
      { name: "Prisma", icon: `${CDN}/prisma/prisma-original.svg`, invert: true },
      { name: "SQLite", icon: `${CDN}/sqlite/sqlite-original.svg` },
      { name: "Neo4j", iconLabel: "n4j" },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { name: "Docker", icon: `${CDN}/docker/docker-original.svg` },
      { name: "AWS", icon: `${CDN}/amazonwebservices/amazonwebservices-original.svg`, invert: true, aliases: ["Amazon Web Services", "S3"] },
      { name: "Azure", icon: `${CDN}/azure/azure-original.svg`, aliases: ["Microsoft Azure"] },
      { name: "Vercel", icon: `${CDN}/vercel/vercel-original.svg`, invert: true },
      { name: "Cloudflare", icon: `${CDN}/cloudflare/cloudflare-original.svg` },
      { name: "CI/CD", icon: `${CDN}/githubactions/githubactions-original.svg`, invert: true },
    ],
  },
  {
    label: "AI & ML",
    items: [
      { name: "PyTorch", icon: `${CDN}/pytorch/pytorch-original.svg` },
      { name: "LightGBM", iconLabel: "gbm" },
      { name: "MiniLM", iconLabel: "lm" },
      { name: "spaCy", iconLabel: "nlp" },
      { name: "Tesseract", iconLabel: "ocr" },
      { name: "OpenCode SDK", iconLabel: "oc" },
    ],
  },
  {
    label: "Craft",
    items: [
      { name: "Figma", icon: `${CDN}/figma/figma-original.svg` },
      { name: "HTML5", icon: `${CDN}/html5/html5-original.svg`, aliases: ["HTML"] },
      { name: "CSS3", icon: `${CDN}/css3/css3-original.svg`, aliases: ["CSS"] },
      { name: "Git", icon: `${CDN}/git/git-original.svg` },
    ],
  },
]

function countProjects(tech: Tech) {
  const names = new Set([tech.name, ...(tech.aliases ?? [])].map((name) => name.toLowerCase()))
  return projects.filter((project) => {
    const recorded = [...project.tags, ...(project.caseStudy?.stack ?? []), ...(project.technologies ?? [])]
    if (project.liveLink && new URL(project.liveLink).hostname.endsWith(".vercel.app")) recorded.push("Vercel")
    if (project.prototypeLink && new URL(project.prototypeLink).hostname.endsWith("figma.com")) recorded.push("Figma")
    if (project.codeLink && new URL(project.codeLink).hostname === "github.com") recorded.push("Git")
    return recorded.some((name) => names.has(name.toLowerCase()))
  }).length
}

function TechChip({ tech }: { tech: Tech }) {
  const count = countProjects(tech)
  return (
    <li
      title={count > 0 ? `Used in ${count} project${count > 1 ? "s" : ""}` : undefined}
      className="inline-flex items-center gap-1.5 text-[14px] leading-6 text-foreground/90"
    >
      {tech.icon ? (
        <img
          src={tech.icon}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`h-4 w-4 shrink-0 object-contain ${tech.invert ? "icon-invert opacity-80" : ""}`}
        />
      ) : (
        <span aria-hidden="true" className="flex h-4 min-w-4 items-center justify-center font-mono text-[9px] text-primary">
          {tech.iconLabel}
        </span>
      )}
      {tech.name}
    </li>
  )
}

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="container-page py-16 sm:py-20">
      <SectionHeading
        id="stack-title"
        eyebrow="Stack"
        title={
          <>
            Tools I <span className="serif-accent font-normal">ship with.</span>
          </>
        }
        aside="Interfaces first, with the backend, data and infrastructure to take a product all the way to production."
      />

      <dl className="divide-y divide-border border-y border-border">
        {categories.map((cat) => (
          <div key={cat.label} className="grid gap-2 py-4 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-6">
            <dt className="eyebrow sm:pt-1">{cat.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {cat.items.map((tech) => (
                  <TechChip key={tech.name} tech={tech} />
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

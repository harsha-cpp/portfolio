const sampleUrl = (env: string | undefined, fallback: string) => (env && env.length > 0 ? env : fallback)

export interface Study {
  index: string
  name: string
  url: string
  tagline: string
  poster: string
  stack: string[]
  pages: number
}

export const STUDIES: Study[] = [
  {
    index: "01",
    name: "Interactive 3D",
    url: sampleUrl(process.env.NEXT_PUBLIC_SAMPLE_REVENUE_URL, "https://revenue.harsha16x.dev"),
    tagline: "A procedural 3D hero drawn entirely in code, with scroll-built storytelling and smooth-scroll reveals.",
    poster: "/samples/revenue-desktop.webp",
    stack: ["React Three Fiber", "drei", "Lenis", "Motion"],
    pages: 1,
  },
  {
    index: "02",
    name: "Interactive 2D",
    url: sampleUrl(process.env.NEXT_PUBLIC_SAMPLE_DATABASE_URL, "https://database.harsha16x.dev"),
    tagline: "Rive state machines wired to React UI: autoplaying tabs and a draggable before/after scene.",
    poster: "/samples/database-desktop.webp",
    stack: ["Rive", "Motion", "SVG sprite", "Tailwind v4"],
    pages: 6,
  },
  {
    index: "03",
    name: "Scroll-driven motion",
    url: sampleUrl(process.env.NEXT_PUBLIC_SAMPLE_DOCS_URL, "https://docs.harsha16x.dev"),
    tagline: "Pinned, scroll-scrubbed product story with Lottie, alpha-channel video and carousels.",
    poster: "/samples/docs-desktop.webp",
    stack: ["GSAP", "ScrollTrigger", "Lottie", "Embla"],
    pages: 11,
  },
]

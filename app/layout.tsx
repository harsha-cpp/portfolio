import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Pixelify_Sans } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import Providers from "@/components/providers"
import LeftRail from "@/components/shell/left-rail"
import RightRail from "@/components/shell/right-rail"
import { MobilePets, PetsProvider } from "@/components/shell/rail-pet"
import MobileBar from "@/components/shell/mobile-bar"
import SiteFooter from "@/components/shell/site-footer"
import CommandPalette from "@/components/command-palette"
import ConsoleEasterEgg from "@/components/console-easter-egg"

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" })

const description =
  "harsha is a backend engineer who designs and runs production systems in Go, Python and PostgreSQL: APIs, job queues, data pipelines and the infrastructure underneath them."

const socialCover = {
  url: "/social/cover.png",
  width: 2400,
  height: 1260,
  alt: "harsha, backend engineer: systems that stay up. Go, Python, PostgreSQL, Redis and AWS, beside a pixel-art desk with two pixel pets, an orange blob and a blue Go gopher.",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://harsha16x.dev"),
  title: {
    default: "harsha: Backend Engineer (Go, Python, PostgreSQL)",
    template: "%s · harsha",
  },
  description,
  keywords: [
    "Harsha Tummalapalli",
    "harsha16x",
    "Backend engineer",
    "Software engineer",
    "Go",
    "Python",
    "PostgreSQL",
    "Redis",
    "Distributed systems",
    "APIs",
    "Data pipelines",
  ],
  authors: [{ name: "Harsha Tummalapalli" }],
  creator: "Harsha Tummalapalli",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harsha16x.dev",
    title: "harsha: Backend Engineer",
    description,
    siteName: "harsha",
    images: [socialCover],
  },
  twitter: {
    card: "summary_large_image",
    title: "harsha: Backend Engineer",
    description,
    creator: "@harsha16x",
    images: [socialCover],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased lg:bg-rail", sans.variable, mono.variable, pixel.variable)}>
        <Providers>
          <PetsProvider>
            <MobileBar />
            <div className="grid min-h-screen lg:grid-cols-[minmax(240px,1fr)_minmax(0,760px)_minmax(240px,1fr)]">
              <LeftRail />
              <div className="flex min-w-0 flex-col overflow-x-clip border-border bg-background lg:border-x">
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </div>
              <RightRail />
            </div>
            <MobilePets />
          </PetsProvider>
          <CommandPalette />
          <ConsoleEasterEgg />
        </Providers>
      </body>
    </html>
  )
}

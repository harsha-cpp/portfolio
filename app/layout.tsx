import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Pixelify_Sans } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import Providers from "@/components/providers"
import LeftRail from "@/components/shell/left-rail"
import RightRail from "@/components/shell/right-rail"
import MobileBar from "@/components/shell/mobile-bar"
import SiteFooter from "@/components/shell/site-footer"
import CommandPalette from "@/components/command-palette"
import ConsoleEasterEgg from "@/components/console-easter-egg"

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" })

const description =
  "Harsha Tummalapalli is a software engineer focused on interfaces and the web: production React, Next.js and TypeScript apps with motion, 3D and careful detail."

const socialCover = {
  url: "/social/cover.png",
  width: 2400,
  height: 1260,
  alt: "harsha, portfolio and proof of work at harsha16x.dev, beside a pixel-art browser window with an orange ribbon and cursor.",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://harsha16x.dev"),
  title: {
    default: "Harsha Tummalapalli: Software Engineer, Interfaces & Web",
    template: "%s · Harsha Tummalapalli",
  },
  description,
  keywords: [
    "Harsha Tummalapalli",
    "Software engineer",
    "Interface engineer",
    "Web developer",
    "React",
    "TypeScript",
    "Next.js",
    "Framer Motion",
    "GSAP",
    "Three.js",
    "Rive",
    "Go",
    "PostgreSQL",
  ],
  authors: [{ name: "Harsha Tummalapalli" }],
  creator: "Harsha Tummalapalli",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://harsha16x.dev",
    title: "Harsha Tummalapalli",
    description,
    siteName: "Harsha Tummalapalli",
    images: [socialCover],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsha Tummalapalli",
    description,
    creator: "@harsha16x",
    images: [socialCover],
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
      <body className={cn("min-h-screen bg-background font-sans antialiased", sans.variable, mono.variable, pixel.variable)}>
        <Providers>
          <MobileBar />
          <div className="grid min-h-screen lg:grid-cols-[minmax(240px,1fr)_minmax(0,760px)_minmax(240px,1fr)]">
            <LeftRail />
            <div className="flex min-w-0 flex-col overflow-x-clip border-border lg:border-x">
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
            <RightRail />
          </div>
          <CommandPalette />
          <ConsoleEasterEgg />
        </Providers>
      </body>
    </html>
  )
}

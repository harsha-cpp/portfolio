import type { Metadata, Viewport } from "next";
import { sans, mono, notoSansJp } from "@/lib/fonts";
import { SvgSprite } from "@/components/svg";
import { Header } from "@/components/layout/Header";
import { SampleBar } from "@/components/layout/SampleBar";
import { Footer } from "@/components/layout/Footer";
import { Cta } from "@/components/sections/Cta";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://database.harsha16x.dev"),
  title: "Harsha - One control plane for every database",
  description:
    "A single workspace for governing how teams and AI agents access, change, and audit any database. A design sample by Harsha Tummalapalli.",
  icons: {
    icon: "/favicon/favicon.png",
    apple: [
      { url: "/favicon/favicon.png" },
      { url: "/favicon/favicon-48x48.png", sizes: "48x48" },
      { url: "/favicon/favicon-72x72.png", sizes: "72x72" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96" },
      { url: "/favicon/favicon-144x144.png", sizes: "144x144" },
      { url: "/favicon/favicon-180x180.png", sizes: "180x180" },
      { url: "/favicon/favicon-256x256.png", sizes: "256x256" },
      { url: "/favicon/favicon-384x384.png", sizes: "384x384" },
      { url: "/favicon/favicon-512x512.png", sizes: "512x512" },
    ],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${notoSansJp.variable}`}>
      <body className="antialiased">
        <SampleBar />
        <a className="sr-only" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Cta />
        <Footer />
        <SvgSprite />
      </body>
    </html>
  );
}

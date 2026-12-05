import type { Metadata } from "next";
import { overusedGrotesk, plexMono } from "@/lib/fonts";
import { AnnouncementBar, Footer, Header } from "@/components/layout";
import { SampleBar } from "@/components/layout/SampleBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsha | AI Agents for Document OCR + Workflows",
  description:
    "Parse is the world's best agentic OCR for processing complex documents with messy tables, charts, images, and more with human-level accuracy.",
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${overusedGrotesk.variable} ${plexMono.variable}`}>
      <body>
        <SampleBar />
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { brand } from "@/lib/brand";
import { SampleBar } from "@/components/SampleBar";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} | Turn every signal into pipeline`,
  description:
    "One workspace to pull any data, run research agents, and launch revenue plays. A design sample by Harsha Tummalapalli.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' rx='5.5' fill='%231b1a18'/%3E%3Cpath d='M7 5v10M7 11.4c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9V15' fill='none' stroke='%23fefdfb' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#035d44",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-white text-ink">
        <SampleBar />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

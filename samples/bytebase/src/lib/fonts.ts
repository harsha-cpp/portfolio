import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";

export const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-brand-sans",
  display: "swap",
});

export const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-brand-mono",
  display: "swap",
});

export const notoSansJp = localFont({
  src: [
    { path: "../fonts/noto-sans-jp-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/noto-sans-jp-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/noto-sans-jp-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-noto-sans-jp",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+30??, U+3131-318E, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FF00-FFEF",
    },
  ],
});

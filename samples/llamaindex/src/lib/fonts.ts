import localFont from "next/font/local";

export const overusedGrotesk = localFont({
  src: "../fonts/OverusedGrotesk-VF.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-overused",
  display: "swap",
});

export const plexMono = localFont({
  src: "../fonts/IBMPlexMono-Medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-plex-mono",
  display: "swap",
});

import type { Metadata } from "next";
import { CallToActionIntro, PreFooter, Stats } from "@/components/sections";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Mission } from "@/components/sections/about/Mission";
import { Gallery } from "@/components/sections/about/Gallery";
import { Community } from "@/components/sections/about/Community";
import { ArticlesCarousel } from "@/components/sections/about/ArticlesCarousel";

export const metadata: Metadata = {
  title: "Harsha - About Us | AI Agents for Document OCR + AI workflows",
  description: "We are the platform enterprises choose to leverage AI Agents for document OCR + AI workflows.",
};

const ABOUT_STATS = [
  { value: "25M+", label: "package downloads a month" },
  { value: "300k+", label: "Parse users" },
  { value: "1.5k+", label: "contributors" },
  { value: "20k+", label: "community members" },
];

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Mission />
      <Gallery />
      <Stats stats={ABOUT_STATS} />
      <Community />
      <CallToActionIntro
        label="Careers"
        title="Help shape the future of document AI"
        text="We are looking for individuals looking to push the frontier of innovation. Read more about careers with us."
        buttons={[{ label: "See current openings", href: "/careers#roles", variant: "primary" }]}
      />
      <ArticlesCarousel />
      <PreFooter
        title="Ready to start automating document workflows?"
        text="Get started with Parse for free today."
        buttons={[
          { label: "Contact sales", href: "/contact", variant: "secondary" },
          { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
        ]}
      />
    </main>
  );
}

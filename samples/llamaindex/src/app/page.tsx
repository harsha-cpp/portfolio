import { HomeHero } from "@/components/sections/home/Hero";
import { CardsHowItWorks } from "@/components/sections/home/CardsHowItWorks";
import { Benchmarks } from "@/components/sections/home/Benchmarks";
import { HomeProductFeatures } from "@/components/sections/home/HomeProductFeatures";
import { UseCasesB } from "@/components/sections/home/UseCasesB";
import { Solutions } from "@/components/sections/home/Solutions";
import { CallToActionEnterprise } from "@/components/sections/home/CallToActionEnterprise";
import { GradientCallToAction, LogosMarquee, PreFooter, Stats, TestimonialsCards } from "@/components/sections";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <CardsHowItWorks />
      <Stats />
      <Benchmarks />
      <HomeProductFeatures />
      <UseCasesB />
      <GradientCallToAction
        label="Industries"
        title="Built for every document-heavy industry"
        buttons={[
          { label: "Get started", href: "https://harsha16x.dev/#interfaces", variant: "secondary" },
          { label: "Book a demo", href: "/contact", variant: "primary" },
        ]}
      />
      <Solutions />
      <CallToActionEnterprise />
      <TestimonialsCards title="Trusted by leading AI teams" />
      <LogosMarquee />
      <PreFooter
        title="Upgrade your document processing today"
        text="Parse unlocks unrivaled accuracy and scale."
        buttons={[
          { label: "Sign up for free", href: "https://harsha16x.dev/#interfaces", variant: "secondary" },
          { label: "Book a Demo", href: "/contact", variant: "primary" },
        ]}
      />
    </main>
  );
}

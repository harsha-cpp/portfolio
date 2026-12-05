import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { FlowTabs } from "@/components/sections/FlowTabs";
import { PromptBox } from "@/components/sections/PromptBox";
import { Features } from "@/components/sections/Features";
import { Reps } from "@/components/sections/Reps";
import { Customers } from "@/components/sections/Customers";
import { Updates } from "@/components/sections/Updates";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative">
      {/* page frame hairlines */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] hidden w-full max-w-[84rem] -translate-x-1/2 xl:block">
        <div className="absolute inset-y-0 left-0 w-px bg-oat-200" />
        <div className="absolute inset-y-0 right-0 w-px bg-oat-200" />
      </div>
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <LogoStrip />
        <FlowTabs />
        <PromptBox />
        <Features />
        <Reps />
        <Customers />
        <Updates />
      </main>
      <Footer />
    </div>
  );
}

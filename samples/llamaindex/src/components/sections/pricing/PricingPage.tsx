import { GradientCallToAction, PreFooter } from "@/components/sections";
import { Faq } from "./Faq";
import { FAQ_LEFT, FAQ_RIGHT } from "./faqData";
import { PricingCompare } from "./PricingCompare";
import { PricingLogos } from "./PricingLogos";
import { PricingPlans, type Region } from "./PricingPlans";

export function PricingPage({ region = "us" }: { region?: Region }) {
  return (
    <main>
      <PricingPlans region={region} />
      <PricingCompare />
      <PricingLogos title="Select Your plan and Join 10,000+ happy teams" />
      <GradientCallToAction
        title="Any questions? We're here to help!"
        text="Curious how it all works? Wondering if the platform is the right fit? Our FAQs have the details, but nothing beats seeing it live – let's show you!"
        buttons={[
          { label: "Contact sales", href: "/contact", variant: "secondary" },
          { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
        ]}
      />
      <Faq columns={[FAQ_LEFT, FAQ_RIGHT]} />
      <PreFooter
        title="Start building your first document agent today"
        text="The platform gets you from raw data to real automation — fast."
        buttons={[
          { label: "Contact sales", href: "/contact", variant: "secondary" },
          { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
        ]}
      />
    </main>
  );
}

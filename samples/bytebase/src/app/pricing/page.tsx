import type { Metadata } from "next";
import { ADD_ONS, FAQ, FEATURE_TABLE, PLANS, PRICING_COPY } from "@/lib/content/pricing";
import { Section } from "@/components/ui/Section";
import { AddOns } from "@/components/sections/AddOns";
import { Faq } from "@/components/sections/Faq";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { PricingTable } from "@/components/sections/PricingTable";

export const metadata: Metadata = {
  title: "Harsha Pricing",
  description: PRICING_COPY.content,
};

export default function PricingPage() {
  return (
    <>
      <Section paddingTop={80} paddingBottom={0} containerClassName="space-96">
        <div className="space-y-4 md:space-y-8">
          <h1 className="w-full text-heading-1 md:mx-auto md:text-center" style={{ maxWidth: 764 }}>
            {PRICING_COPY.heading}
          </h1>
          <div className="text-night-25 w-full opacity-80 text-body-20 md:mx-auto md:text-center" style={{ maxWidth: 604 }}>
            {PRICING_COPY.content}
          </div>
        </div>
        <div className="space-y-6 lg:space-y-8">
          <div className="flex flex-col gap-16">
            <PricingPlans plans={PLANS} featuresLabel={PRICING_COPY.featuresLabel} />
            <PricingTable plans={PLANS} sections={FEATURE_TABLE} />
          </div>
          <div>
            <LogoMarquee />
          </div>
        </div>
      </Section>
      <Section paddingTop={128} paddingBottom={0}>
        <AddOns heading={ADD_ONS.heading} content={ADD_ONS.content} items={ADD_ONS.items} />
      </Section>
      <Section paddingTop={128} paddingBottom={128}>
        <Faq heading={PRICING_COPY.faqHeading} items={FAQ} />
      </Section>
    </>
  );
}

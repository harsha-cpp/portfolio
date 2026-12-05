import type { Metadata } from "next";
import { PRODUCT_CASE_STUDIES } from "@/lib/content/customers";
import { DAC, DAC_WHITEPAPER } from "@/lib/content/product";
import { Section } from "@/components/ui/Section";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ProductHero } from "@/components/sections/ProductHero";
import { RoleTabs } from "@/components/sections/RoleTabs";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WhitepaperBanner } from "@/components/sections/WhitepaperBanner";
import { WorkflowAccordion } from "@/components/sections/WorkflowAccordion";

export const metadata: Metadata = {
  title: "Database Access Control and Permissions | Harsha",
  description: DAC.masthead.content,
};

export default function DatabaseAccessControlPage() {
  return (
    <>
      <ProductHero
        badge={DAC.badge}
        heading={DAC.masthead.heading}
        content={DAC.masthead.content}
        asset={DAC.mastheadAsset}
        backgroundAsset={DAC.mastheadBackground}
      />
      <Section containerClassName="space-96">
        <SectionHeading heading={DAC.sectionHeading} maxWidth={DAC.sectionHeadingMaxWidth} />
        <WorkflowAccordion items={DAC.workflow} backgroundAsset={DAC.workflowBackground} />
      </Section>
      <Section bgColor="night" paddingTop={128} paddingBottom={128} backgroundImage="/media/black-animated-1440x877-3.svg">
        <RoleTabs heading={DAC.rolesHeading} tabs={DAC.roles} />
      </Section>
      <Section paddingTop={128} paddingBottom={0}>
        <CaseStudies posts={PRODUCT_CASE_STUDIES} heading={DAC.caseStudiesHeading} />
      </Section>
      <Section>
        <WhitepaperBanner
          heading={DAC_WHITEPAPER.heading}
          cta={DAC_WHITEPAPER.cta}
          href={DAC_WHITEPAPER.href}
          image={DAC_WHITEPAPER.image}
        />
      </Section>
    </>
  );
}

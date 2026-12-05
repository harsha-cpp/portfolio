import type { Metadata } from "next";
import { PRODUCT_CASE_STUDIES } from "@/lib/content/customers";
import { DCM } from "@/lib/content/product";
import { Section } from "@/components/ui/Section";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { IntegrationsPromo } from "@/components/sections/IntegrationsPromo";
import { ProductHero } from "@/components/sections/ProductHero";
import { RoleTabs } from "@/components/sections/RoleTabs";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { WorkflowAccordion } from "@/components/sections/WorkflowAccordion";

export const metadata: Metadata = {
  title: "Database Change Management | Harsha",
  description: DCM.masthead.content,
};

export default function DatabaseChangeManagementPage() {
  return (
    <>
      <ProductHero
        badge={DCM.badge}
        heading={DCM.masthead.heading}
        content={DCM.masthead.content}
        asset={DCM.mastheadAsset}
        backgroundAsset={DCM.mastheadBackground}
      />
      <Section containerClassName="space-96">
        <SectionHeading heading={DCM.sectionHeading} maxWidth={DCM.sectionHeadingMaxWidth} />
        <WorkflowAccordion items={DCM.workflow} backgroundAsset={DCM.workflowBackground} />
      </Section>
      <Section bgColor="night" paddingTop={128} paddingBottom={128} backgroundImage="/media/black-animated-1440x877-3.svg">
        <RoleTabs heading={DCM.rolesHeading} tabs={DCM.roles} />
      </Section>
      <Section paddingTop={128} paddingBottom={0}>
        <CaseStudies posts={PRODUCT_CASE_STUDIES} />
      </Section>
      <Section>
        <IntegrationsPromo />
      </Section>
    </>
  );
}

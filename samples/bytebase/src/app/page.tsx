import { CASE_STUDY_POSTS, FEATURE_TABS, HOME } from "@/lib/content/home";
import { Section } from "@/components/ui/Section";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FeatureTabs } from "@/components/sections/FeatureTabs";
import { Hero } from "@/components/sections/Hero";
import { IntegrationsPromo } from "@/components/sections/IntegrationsPromo";

export default function HomePage() {
  return (
    <>
      <Hero
        heading={HOME.masthead.heading}
        content={HOME.masthead.content}
        newsBanner={HOME.newsBanner}
        rive={{ src: "/rives/homepage/masthead-1253x1296.riv", aspectRatio: "696 / 720", forceRender: true }}
      />
      <Section paddingTop={144} paddingBottom={0}>
        <FeatureTabs heading={HOME.featureTabsHeading} tabs={FEATURE_TABS} />
      </Section>
      <Section paddingTop={164} paddingBottom={164}>
        <BeforeAfter beforeLabel={HOME.beforeAfter.before} afterLabel={HOME.beforeAfter.after} />
      </Section>
      <Section paddingTop={0} paddingBottom={0}>
        <IntegrationsPromo layout="grid" {...HOME.integrations} />
      </Section>
      <Section paddingTop={128} paddingBottom={128}>
        <CaseStudies posts={CASE_STUDY_POSTS} {...HOME.caseStudies} />
      </Section>
    </>
  );
}

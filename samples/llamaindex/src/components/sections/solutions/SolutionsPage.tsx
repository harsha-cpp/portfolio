import type { CSSProperties } from "react";
import { FeaturesGrid, LogosMarquee, TestimonialsCarousel, UseCasesList } from "@/components/sections";
import { DataChaos } from "./DataChaos";
import { Impact } from "./Impact";
import { Process } from "./Process";
import { SolutionsGradientCta } from "./SolutionsGradientCta";
import { SolutionsHero } from "./SolutionsHero";
import { SolutionsPreFooter } from "./SolutionsPreFooter";
import { SOLUTIONS_BUTTONS, SOLUTIONS_FEATURES, SOLUTIONS_TESTIMONIALS } from "./shared";
import type { SolutionsPageData } from "./types";

export function SolutionsPage({ data }: { data: SolutionsPageData }) {
  const style = { "--page-accent-color": data.accent.color, "--page-accent-text-color": data.accent.text } as CSSProperties;
  return (
    <main className="Page" style={style}>
      <SolutionsHero tag={data.tag} title={data.heroTitle} accent={data.accent} />
      <LogosMarquee variant="transparent" />
      <Impact title={data.impact.title} image={data.impact.image} />
      <DataChaos challenge={data.challenge} solution={data.solution} />
      <UseCasesList
        label="use cases"
        title={data.useCases.title}
        buttons={SOLUTIONS_BUTTONS}
        basis="33%"
        items={data.useCases.items.map((u, i) => ({
          label: String(i + 1).padStart(2, "0"),
          title: u.title,
          text: u.text,
          background: { file: data.useCases.background, w: 964, h: 964 },
          illustration: u.illustration,
        }))}
      />
      <FeaturesGrid label="why us" title={data.featuresTitle} features={SOLUTIONS_FEATURES} />
      <Process />
      <SolutionsGradientCta title={data.gradientCta.title} text={data.gradientCta.text} textSize={data.gradientCta.textSize} />
      <TestimonialsCarousel variant="light" items={SOLUTIONS_TESTIMONIALS} />
      <LogosMarquee variant="light" />
      <SolutionsPreFooter title={data.preFooter.title} text={data.preFooter.text} />
    </main>
  );
}

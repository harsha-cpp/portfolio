import type { ReactNode } from "react";
import { IndexUseCaseIllustrationA, IndexUseCaseIllustrationB } from "@/components/svg";
import {
  Breakout,
  LogosMarquee,
  PreFooter,
  Stats,
  TestimonialsCarousel,
  UseCasesList,
  type CarouselTestimonial,
  type CtaButton,
  type UseCaseListItem,
} from "@/components/sections";
import { ProductHero, type ProductHeroData } from "./ProductHero";
import { ProductFeaturesGrid, type ProductFeature } from "./ProductFeaturesGrid";

export interface ProductPageData {
  hero: ProductHeroData;
  features: { label: string; title: ReactNode; items: ProductFeature[] };
  /** Optional "Works with any document" grid (Index has none). */
  useCases?: { label: string; title: ReactNode; buttons: CtaButton[]; items: UseCaseListItem[] };
  testimonials: CarouselTestimonial[];
  preFooter: { title: ReactNode; text: ReactNode };
}

const USE_CASE_BG_LARGE = { file: "c42336ff3a8852cd9662f122662619b9c73c64cc-2148x1401.png", w: 2148, h: 1401 };

export const DEVELOPER_CARDS: UseCaseListItem[] = [
  {
    title: "Designed for developers. Documented for clarity",
    background: USE_CASE_BG_LARGE,
    illustration: { Svg: IndexUseCaseIllustrationA },
  },
  {
    title: "Go even further with workflow automation",
    background: USE_CASE_BG_LARGE,
    button: { label: "Read more", href: "/workflows", variant: "primary" },
    illustration: { Svg: IndexUseCaseIllustrationB },
  },
];

export const PRODUCT_CTA_BUTTONS: CtaButton[] = [
  { label: "Contact sales", href: "/contact", variant: "secondary" },
  { label: "Sign up", href: "https://harsha16x.dev/#interfaces", variant: "primary" },
];

/** Shared page assembly for Parse / Extract / Index. */
export function ProductPage({ data }: { data: ProductPageData }) {
  return (
    <main className="Page">
      <ProductHero {...data.hero} />
      <Stats />
      <ProductFeaturesGrid label={data.features.label} title={data.features.title} features={data.features.items} />
      {data.useCases && (
        <UseCasesList
          label={data.useCases.label}
          title={data.useCases.title}
          buttons={data.useCases.buttons}
          items={data.useCases.items}
          basis="33%"
        />
      )}
      <UseCasesList items={DEVELOPER_CARDS} basis="50%" large />
      <Breakout
        title="Trusted by leading AI builders and enterprise teams"
        text="We’ve helped leading teams go from prototype to production with real-world results."
      />
      <TestimonialsCarousel items={data.testimonials} variant="white" />
      <LogosMarquee variant="white" />
      <PreFooter title={data.preFooter.title} text={data.preFooter.text} buttons={PRODUCT_CTA_BUTTONS} />
    </main>
  );
}

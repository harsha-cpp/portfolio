import Link from "next/link";
import { EXTERNAL } from "@/lib/routes";
import { brify, cn } from "@/lib/utils";
import { HeroShapeA, HeroShapeB, HeroShapeC, HeroShapeD } from "@/components/svg";
import { Button, ButtonGroup } from "@/components/ui/Button";
import { Rive, type RiveProps } from "@/components/ui/Rive";
import { LogoMarquee } from "./LogoMarquee";

export interface NewsBanner {
  badge: string;
  content: string;
  href: string;
}

/** Pill above the H1: badge + (on mobile) a scrolling headline. */
function NewsBannerLink({ badge, content, href }: NewsBanner) {
  return (
    <Link
      href={href}
      className="text-marquee ring-slate-80 ease-motion relative z-10 mb-10 flex h-[33px] items-center justify-center gap-x-2.5 overflow-hidden bg-white px-1 py-1 ring-1 transition-transform duration-200 ring-inset hover:scale-[1.01] max-md:-mx-5 max-md:w-[calc(100%+2.5rem)] sm:inline-flex sm:pr-4 sm:pl-1.5 md:mb-[27px] md:rounded-md"
    >
      <div className="bg-slate-20 flex h-[21px] items-center justify-center self-center rounded-[3px] px-2 max-md:hidden">
        <p className="text-night font-mono text-[0.625rem] leading-[1.7] font-bold tracking-[0.08em] uppercase">{badge}</p>
      </div>
      <div className="flex max-w-full items-center gap-x-2 overflow-hidden">
        <div className="flex items-center overflow-hidden max-md:max-w-[calc(100%-18px)] max-md:mask-[linear-gradient(to_right,_transparent,_black_1rem,_black_calc(100%-1rem),_transparent)] md:[mask-image:none]">
          <div className="text-marquee-content inline-flex items-center">
            <span className="text-marquee-item text-body-15 text-night font-medium!">{content}</span>
            <span className="text-marquee-item text-body-15 text-night font-medium! md:hidden" aria-hidden="true">
              {content}
            </span>
            <span className="text-marquee-item text-body-15 text-night font-medium! md:hidden" aria-hidden="true">
              {content}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** The four flat shapes tucked into the bottom-left corner of the hero visual. */
function ShapeGrid() {
  const cell = "size-18 lg:size-20 2xl:size-24";
  return (
    <div className="absolute top-0 right-0 -translate-y-full lg:top-auto lg:right-auto lg:bottom-0 lg:left-0 lg:-translate-x-full lg:translate-y-0">
      <div className="grid shrink-0 grid-cols-4 max-[500px]:hidden lg:grid-cols-3">
        <div className={cn(cell, "col-start-1 row-start-1 lg:row-start-2")}>
          <HeroShapeA />
        </div>
        <div className={cn(cell, "col-start-2 row-start-1 lg:row-start-2")}>
          <HeroShapeB />
        </div>
        <div className={cn(cell, "col-start-3 row-start-1 lg:row-start-2")}>
          <HeroShapeC />
        </div>
        <div className={cn(cell, "col-start-4 row-start-1 lg:col-start-3 lg:row-start-1")}>
          <HeroShapeD />
        </div>
      </div>
    </div>
  );
}

export interface HeroProps {
  heading: string;
  content: string;
  newsBanner?: NewsBanner;
  rive: RiveProps;
  layout?: "overlap" | "default";
}

/** Homepage masthead: copy on the left, Rive scene on the right, logo strip underneath. */
export function Hero({ heading, content, newsBanner, rive }: HeroProps) {
  return (
    <section className="relative isolate overflow-clip bg-white text-night">
      <div className="container">
        <div className="flex justify-between max-lg:flex-col gap-y-8 md-large:border md-large:border-slate-80 lg:items-start xl:pl-[54px] xl:space-x-[-200px]">
          <div className="w-full space-y-5 md-large:pt-6 md-large:pl-6 lg:max-w-[480px] lg:pb-6 2xl:max-w-[560px] 2xl:py-[82px]">
            {newsBanner && <NewsBannerLink {...newsBanner} />}
            <div className="space-y-6">
              <h1 className="text-heading-1 md:pb-2" dangerouslySetInnerHTML={{ __html: brify(heading) }} />
              <p className="text-body-20 lg:max-w-[467px] text-night-25">{content}</p>
              <ButtonGroup className="md-large:pt-2 lg:pt-4">
                <Button label="Cloud" href={EXTERNAL.CLOUD} color="night" />
                <Button label="Self-host" href={EXTERNAL.SELF_HOST} color="slate-80-outline" />
              </ButtonGroup>
            </div>
          </div>
          <div className="relative shrink-0 w-full lg:aspect-696/720 lg:max-w-[540px] 2xl:max-w-[620px] 2xl:aspect-auto 2xl:self-stretch">
            <Rive {...rive} className="flex h-full w-full items-center justify-center" />
            <ShapeGrid />
          </div>
        </div>
        <div className="md-large:border-slate-80 md-large:border md-large:border-t-0 max-lg:pt-8">
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}

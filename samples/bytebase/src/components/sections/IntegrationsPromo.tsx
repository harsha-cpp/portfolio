import Image from "next/image";
import { ROUTES } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Rive } from "@/components/ui/Rive";
import { IntegrationsCarousel } from "./IntegrationsCarousel";

export interface IntegrationsPromoProps {
  label?: string;
  heading?: string;
  content?: string;
  cta?: string;
  layout?: "grid" | "default";
}

/**
 * "Works with every major database" teaser. `grid` = the homepage layout with
 * the wide Rive board; `default` = product pages with the amber logo wheel.
 */
export function IntegrationsPromo({
  label = "Integrations",
  heading = "Works with every major database — and the tools around them",
  content = "From OLTP to OLAP, plus the IdP, GitOps, ITSM, chatops, and SIEM tools your team already runs.",
  cta = "See all integrations",
  layout = "default",
}: IntegrationsPromoProps) {
  if (layout === "grid") {
    return (
      <div className="gap-y-10 md:border md:border-slate-100 grid grid-cols-1 md:grid-cols-2 md:items-end xl:grid-cols-[1fr_auto]">
        <div className="flex flex-col items-start justify-between gap-y-5 md:p-6 h-full lg:p-[54px] lg:pt-12">
          <Label label={label} theme="amber" />
          <div className="flex flex-col gap-6 md:gap-[38px] max-w-[454px] lg:gap-8">
            <div className="flex flex-col gap-5">
              <h3 className="text-heading-4 text-night" dangerouslySetInnerHTML={{ __html: heading }} />
              <p className="text-body-18 text-night-25">{content}</p>
            </div>
            <Button label={cta} href={ROUTES.INTEGRATIONS} color="slate-80-outline" />
          </div>
        </div>
        <div className="relative w-full shrink-0 aspect-788/592 xl:w-[787px]">
          <Rive
            src="/rives/shared/integrations-works-with-all-787x592.riv"
            maxWidth={787}
            aspectRatio="787 / 592"
            className="w-full max-xl:hidden"
          />
          <Image
            src="/media/integrations-grid-mobile.svg"
            alt="Integrations"
            width={353}
            height={232}
            unoptimized
            className="w-full xl:hidden"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="max-md-large:flex-col md-large:items-stretch flex border-slate-100 md:border">
      <div className="md-large:min-h-[498px] flex flex-1 flex-col items-start justify-between gap-y-5 pb-10 md:p-6 lg:p-12 lg:pt-10">
        <Label label={label} theme="amber" />
        <div className="flex max-w-[560px] flex-col gap-6 md:gap-[38px]">
          <div className="flex flex-col gap-5">
            <h3 className="text-heading-4 text-night">{heading}</h3>
            <p className="text-body-18 text-night-25">{content}</p>
          </div>
          <Button label={cta} href={ROUTES.INTEGRATIONS} color="slate-80-outline" />
        </div>
      </div>
      <div className="bg-amber max-md-large:aspect-578/498 md-large:w-[min(50%,578px)] relative shrink-0 overflow-hidden max-md:-mx-5 max-md:w-[calc(100%+2.5rem)]">
        <Image
          src="/media/integration-callout.svg"
          alt=""
          aria-hidden="true"
          width={578}
          height={498}
          unoptimized
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-amber relative size-[227px] overflow-hidden">
            <IntegrationsCarousel />
          </div>
        </div>
      </div>
    </div>
  );
}

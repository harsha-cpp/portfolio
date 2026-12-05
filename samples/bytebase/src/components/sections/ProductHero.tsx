import Image from "next/image";
import { EXTERNAL } from "@/lib/routes";
import { brify } from "@/lib/utils";
import { MastheadShape } from "@/components/svg/extra";
import { Asset, type AssetSpec } from "@/components/ui/Asset";
import { Button, ButtonGroup } from "@/components/ui/Button";
import { LogoMarquee } from "./LogoMarquee";

export interface ProductHeroProps {
  badge: { label: string; icon: { src: string; alt: string } };
  heading: string;
  content: string;
  asset: AssetSpec;
  backgroundAsset: AssetSpec;
}

/** Product-page masthead: badge + copy on the left, a 522² animated tile with the stacked shape on the right. */
export function ProductHero({ badge, heading, content, asset, backgroundAsset }: ProductHeroProps) {
  return (
    <section className="relative isolate overflow-clip bg-white text-night">
      <div className="container space-48">
        <div className="flex justify-between xl:pl-[54px] items-end gap-10 pt-8 max-md:flex-col lg:gap-6">
          <div className="w-full lg:max-w-[648px]">
            <div className="bg-slate-20 flex w-fit items-center gap-3 rounded py-1 pr-2.5 pl-1 mb-5">
              <Image
                src={badge.icon.src}
                alt={badge.icon.alt}
                width={28}
                height={28}
                unoptimized
                className="ease-motion transition-opacity duration-200 size-7"
              />
              <span className="text-night text-body-14">{badge.label}</span>
            </div>
            <div className="space-y-6">
              <h1 className="text-heading-1 md:pb-2" dangerouslySetInnerHTML={{ __html: brify(heading) }} />
              <p className="text-body-20 lg:max-w-[467px] text-night-25" dangerouslySetInnerHTML={{ __html: content }} />
              <ButtonGroup className="md-large:pt-2">
                <Button label="Cloud" href={EXTERNAL.CLOUD} color="night" />
                <Button label="Self-host" href={EXTERNAL.SELF_HOST} color="slate-80-outline" />
              </ButtonGroup>
            </div>
          </div>
          <div className="relative shrink-0 md-large:justify-end flex w-[calc(100%+2.5rem)] max-w-[calc(100%+2.5rem)] items-end max-md:-mx-5 max-md:flex-col md:w-full md:max-w-[50%] lg:aspect-714/522 lg:max-w-[714px]">
            <MastheadShape />
            <div className="relative aspect-[522/522] w-full lg:max-w-[522px]">
              <Asset {...backgroundAsset} className="absolute inset-0 h-full w-full" />
              <Asset {...asset} className="relative flex h-full w-full items-center justify-center lg:ml-auto" />
            </div>
          </div>
        </div>
        <div>
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}

import { EXTERNAL } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Rive } from "@/components/ui/Rive";

/** Site-wide closing banner: headline, CTAs and the animated shape grid. */
export function Cta({ heading = "See every database change in one place" }: { heading?: string }) {
  return (
    <div className="container">
      <div className="md:border-slate-80 xs:space-y-[-10px] flex justify-between space-y-8 gap-x-6 max-sm:flex-col sm:items-end sm:space-y-0 md:items-center md:border-x md:border-t">
        <div className="w-full md:p-5 md:pr-0 lg:max-w-[50rem] lg:pl-[54px]">
          <h2 className="text-heading-2 xs:max-w-[80%] mb-4 max-sm:text-[2.5rem] sm:max-w-full md:mb-8">{heading}</h2>
          <div className="inline-flex">
            <div className="flex gap-x-4 gap-y-3 md:gap-x-4 flex-wrap max-sm:flex-col!">
              <Button label="Cloud" href={EXTERNAL.CLOUD} color="night" />
              <Button label="Self-host" href={EXTERNAL.SELF_HOST} color="slate-80-outline" />
            </div>
          </div>
        </div>
        <div className="-mx-5 aspect-[541/540] w-[calc(100%+2.5rem)] shrink-0 sm:max-w-[40%] md:mx-0 md:w-full xl:max-w-[33.75rem]">
          <Rive src="/rives/shared/cta-540x540.riv" maxWidth={541} aspectRatio="540 / 540" className="w-full" />
        </div>
      </div>
    </div>
  );
}

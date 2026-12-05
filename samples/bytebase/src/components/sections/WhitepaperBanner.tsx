import Image from "next/image";
import Link from "next/link";

/** Full-width whitepaper promo: copy + outline button on the left, the cover art rising out of a dark panel on the right. */
export function WhitepaperBanner({
  heading,
  cta,
  href,
  image,
}: {
  heading: string;
  cta: string;
  href: string;
  image: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <Link href={href} className="ring-slate-80 flex items-stretch ring ring-inset max-md:flex-col" aria-label={cta}>
      <div className="flex flex-1 flex-col justify-end p-6 lg:p-9">
        <div className="flex flex-col gap-8">
          <h3 className="text-heading-4 text-night" dangerouslySetInnerHTML={{ __html: heading }} />
          <div
            data-color="slate-80-outline"
            className="group btn text-btn-link flex items-center justify-center rounded-sm px-4 ring-1 ring-inset hover:cursor-pointer h-10 ring-slate-80 text-night bg-white"
          >
            <div>{cta}</div>
            <div className="btn-text-hover" aria-hidden="true">
              {cta}
            </div>
          </div>
        </div>
      </div>
      <div className="relative aspect-[579/413] w-full shrink-0 overflow-hidden md:max-w-[50%] lg:max-w-[578px]">
        <Image src="/media/black-static-579x413.svg" alt="" fill unoptimized className="max-w-none" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-16 md:px-20 lg:px-28">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            unoptimized
            className="ease-motion transition-opacity duration-200 block w-full"
          />
        </div>
      </div>
    </Link>
  );
}

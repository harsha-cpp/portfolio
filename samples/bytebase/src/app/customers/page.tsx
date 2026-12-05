import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CUSTOMERS, CUSTOMERS_COPY } from "@/lib/content/customers";
import type { CaseStudyPost } from "@/lib/content/home";
import { CustomersListing } from "@/components/sections/CustomersListing";
import { DoubleArrow } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { RollingStat } from "@/components/ui/RollingStat";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Harsha Customers and Success Stories",
  description: "Real-world database governance in action.",
};

function FeaturedCard({ post }: { post: CaseStudyPost }) {
  return (
    <div className="group relative grid overflow-hidden md:grid-cols-2">
      <div className="bg-cobalt relative isolate grid overflow-hidden">
        <div aria-hidden="true" className="col-start-1 row-start-1 aspect-[696/539] min-h-[280px]" />
        <Image
          src="/media/blue-animated-696x539.svg"
          alt=""
          width={696}
          height={539}
          unoptimized
          className="absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-none"
        />
        <div className="col-start-1 row-start-1 flex flex-col justify-between p-6 md:p-9 md:pb-3">
          <Image src={post.logo} alt={post.company} width={125} height={28} unoptimized className="invert" />
          {post.stat_label && post.stat_value && (
            <div className="relative z-10">
              <p className="text-mono text-white/60 max-lg:mb-2" dangerouslySetInnerHTML={{ __html: post.stat_label }} />
              <RollingStat stat={post.stat_value} className="text-stat leading-none font-medium tracking-[-0.03em] text-white" startInView />
            </div>
          )}
        </div>
      </div>
      <div className="bg-night flex flex-col justify-between p-6 md:p-9">
        <div className="flex flex-col gap-8">
          <h2 className="text-heading-4 max-w-[590px] text-white" dangerouslySetInnerHTML={{ __html: post.title }} />
          <div className="arrow-hover-trigger group flex w-fit gap-2">
            <span className="border-b border-white/20 text-white text-btn-link pb-[3px]">{CUSTOMERS_COPY.readMore}</span>
            <div className="flex size-5 items-center justify-center text-night bg-white">
              <DoubleArrow className="h-2.5 w-[14px] -rotate-90" />
            </div>
          </div>
        </div>
        {post.solutions.length > 0 && (
          <div className="relative z-10 mt-10 flex flex-wrap gap-3">
            {post.solutions.map((s) => (
              <Tag key={s} label={s} theme="night" />
            ))}
          </div>
        )}
      </div>
      <Link href={`/customers/${post.slug}/`} className="absolute inset-0" aria-label={post.title} />
    </div>
  );
}

function SmallCard({ post }: { post: CaseStudyPost }) {
  return (
    <div className="border-slate-80 group relative flex flex-col justify-between border p-6 md:p-8 lg:min-h-[340px]">
      <div className="flex items-center justify-between gap-4">
        <Image
          src={post.logo}
          alt={post.company}
          width={Math.round(24 * post.logo_aspect)}
          height={24}
          unoptimized
          className="h-6 w-auto object-contain object-left"
        />
        <div className="relative z-10 flex items-center gap-2">
          {post.solutions.map((s) => (
            <Tag key={s} label={s} theme="white" iconOnly />
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-6 md:mt-[4.8125rem]">
        <h3 className="text-night text-heading-6" dangerouslySetInnerHTML={{ __html: post.title }} />
        <div className="arrow-hover-trigger group flex w-fit gap-2">
          <span className="border-b text-night border-night/20 text-btn-link pb-[3px]">{CUSTOMERS_COPY.readMore}</span>
          <div className="flex size-5 items-center justify-center bg-night text-white">
            <DoubleArrow className="h-2.5 w-[14px] -rotate-90" />
          </div>
        </div>
      </div>
      <Link href={`/customers/${post.slug}/`} className="absolute inset-0" aria-label={post.title} />
    </div>
  );
}

export default function CustomersPage() {
  const [featured, ...rest] = CUSTOMERS;
  const cards = rest.slice(0, 3);
  return (
    <div className="padding-b-164 container pt-6 md:pt-24">
      <div className="flex flex-col items-center text-center">
        <Label label={CUSTOMERS_COPY.label} theme="cobalt" fontSize="16" />
        <h1 className="text-night text-heading-1-sm mx-auto mt-6 max-w-[714px]">{CUSTOMERS_COPY.heading}</h1>
      </div>
      <div className="padding-t-128">
        <FeaturedCard post={featured} />
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {cards.map((p) => (
          <SmallCard key={p.slug} post={p} />
        ))}
      </div>
      <CustomersListing
        posts={CUSTOMERS}
        heading={CUSTOMERS_COPY.listingHeading}
        readMore={CUSTOMERS_COPY.readMore}
        noResults={CUSTOMERS_COPY.noResults}
      />
    </div>
  );
}

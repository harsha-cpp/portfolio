"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CaseStudyPost } from "@/lib/content/home";
import { INDUSTRIES, LIST_LOGO_SIZE } from "@/lib/content/customers";
import { cn } from "@/lib/utils";
import { DoubleArrow } from "@/components/ui/Icon";

type Filter = "All" | (typeof INDUSTRIES)[number];

function ReadMore({ label }: { label: string }) {
  return (
    <div className="arrow-hover-trigger group flex w-fit gap-2">
      <span className="border-b text-night border-night/20 text-btn-link pb-[3px]">{label}</span>
      <div className="flex size-5 items-center justify-center bg-night text-white">
        <DoubleArrow className="h-2.5 w-[14px] -rotate-90" />
      </div>
    </div>
  );
}

/** Industry filter pill + the full customer index with a hover wash on each row. */
export function CustomersListing({
  posts,
  heading,
  readMore,
  noResults,
}: {
  posts: CaseStudyPost[];
  heading: string;
  readMore: string;
  noResults: string;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState(false);
  const options: Filter[] = ["All", ...INDUSTRIES];
  const rows = posts.filter((p) => filter === "All" || p.industry === filter);

  return (
    <section className="padding-t-144">
      <h2 className="text-night text-heading-3 mx-auto mb-12 max-w-[500px] text-center" dangerouslySetInnerHTML={{ __html: heading }} />
      <div className="mb-[64px]">
        <div className="border-slate-40 mx-auto hidden w-fit gap-[2px] rounded-md border p-[6px] xl:flex xl:h-[49px]">
          {options.map((o) => {
            const active = o === filter;
            return (
              <button
                key={o}
                type="button"
                onClick={() => setFilter(o)}
                className={cn(
                  "text-btn-link relative cursor-pointer rounded px-[14px] py-[10px] transition-colors duration-300",
                  active ? "text-night" : "text-night-25 hover:text-night",
                )}
              >
                {active && <div className="bg-slate-40 absolute inset-0 rounded" />}
                <span className="relative z-10">{o}</span>
              </button>
            );
          })}
        </div>
        <div className="relative xl:hidden">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="arrow-hover-trigger flex w-full cursor-pointer items-center justify-between border-slate-40 text-night h-[49px] rounded-md border px-4 text-[0.9375rem] font-semibold tracking-[0.01em]"
          >
            <div className="flex items-center gap-4">
              <span className="text-night truncate text-lg leading-[1.1] tracking-[-0.03em]">{filter}</span>
            </div>
            <DoubleArrow className={cn("size-[15px] shrink-0 transition-transform duration-200", open && "rotate-180")} />
          </button>
          {open && (
            <ul
              role="listbox"
              className="border-slate-40 absolute inset-x-0 top-full z-20 mt-2 rounded-md border bg-white p-1.5 shadow-[0_1px_8px_0_rgba(0,0,0,0.08)]"
            >
              {options.map((o) => (
                <li key={o}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={o === filter}
                    onClick={() => {
                      setFilter(o);
                      setOpen(false);
                    }}
                    className={cn(
                      "text-btn-link w-full rounded px-[14px] py-[10px] text-left",
                      o === filter ? "bg-slate-40 text-night" : "text-night-25 hover:text-night",
                    )}
                  >
                    {o}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="divide-slate-80 mx-auto max-w-[1156px] divide-y">
        {rows.map((p) => {
          const size = LIST_LOGO_SIZE[p.slug] ?? { width: 125, height: 28 };
          return (
            <Link
              key={p.slug}
              href={`/customers/${p.slug}/`}
              className="group relative isolate flex items-center justify-between gap-6 py-6 md:py-[30px]"
            >
              <div className="bg-slate-40 ease-motion absolute -top-px left-1/2 -z-10 h-[calc(100%+2px)] w-[calc(100%+2.5rem)] -translate-x-1/2 opacity-0 duration-200 group-hover:opacity-100" />
              <div className="w-36 shrink-0 md:w-[305px]">
                <Image
                  src={p.logo}
                  alt={p.company}
                  width={size.width}
                  height={size.height}
                  unoptimized
                  style={{ height: size.height, width: "auto" }}
                />
              </div>
              <div className="flex-1 max-sm:hidden">
                <span className="text-night-25 text-body-16">{p.industry}</span>
              </div>
              <div className="shrink-0">
                <ReadMore label={readMore} />
              </div>
            </Link>
          );
        })}
        {rows.length === 0 && <p className="text-body-18 text-night-25 py-10 text-center">{noResults}</p>}
      </div>
    </section>
  );
}

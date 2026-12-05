"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { INTEGRATION_CATEGORIES, INTEGRATIONS, type IntegrationCategory } from "@/lib/content/integrations";
import { EXTERNAL, ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ArrowTinyIcon, SearchIcon } from "@/components/svg/extra";
import { TextLink } from "@/components/ui/TextLink";

type Filter = IntegrationCategory | "";

function CategoryButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "group flex w-full cursor-pointer items-center gap-2 transition-colors lg:justify-between",
          active ? "text-night" : "text-night-25 hover:text-night",
        )}
      >
        <span className="flex items-center gap-3">
          <div
            className={cn(
              "bg-cobalt size-[0.4475rem] transition-[scale,opacity] duration-250",
              active ? "scale-100 opacity-100" : "scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100!",
            )}
          />
          <span
            className={cn(
              "text-body-16 transition-[opacity,translate] duration-200",
              active ? "font-semibold" : "-translate-x-5 group-hover:translate-x-0",
            )}
          >
            {label}
          </span>
        </span>
        <span className="text-night-25/70 font-mono text-[0.875rem] leading-[1.7] font-normal">[{count}]</span>
      </button>
    </li>
  );
}

/** Sticky filter rail + searchable card grid of every integration. */
export function IntegrationsCatalog() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("");

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const i of INTEGRATIONS) c[i.category] = (c[i.category] ?? 0) + 1;
    return c;
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter((i) => (!filter || i.category === filter) && (!q || i.name.toLowerCase().includes(q)));
  }, [query, filter]);

  const apiNote = (
    <>
      <p className="text-night-25 text-[0.875rem] leading-[1.35] tracking-[0.01em]">
        Not seeing the integration your team needs? Build your own with our RESTful and gRPC APIs.
      </p>
      <a href={EXTERNAL.API} target="_blank" rel="noopener noreferrer" className="group flex items-center mt-3" aria-label="Docs">
        <div className="arrow-hover-trigger group flex w-fit gap-2 items-center">
          <span className="border-b text-night border-night/20 pb-px text-[0.875rem] leading-[1.1] font-semibold tracking-[0.01em]">Docs</span>
          <span className="inline-flex overflow-hidden">
            <ArrowTinyIcon />
          </span>
        </div>
      </a>
    </>
  );

  return (
    <div>
    <div className="flex gap-x-[72px] gap-y-10 max-md:flex-col">
      <aside className="shrink-0 md:sticky md:top-24 md:w-57 md:self-start xl:ml-[54px]">
        <div className="border-slate-80 flex h-12 items-center gap-3 border px-3">
          <span className="text-night-25 shrink-0">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search"
            aria-label="Search integrations"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-body-15 placeholder:text-night-25 w-full bg-transparent outline-none"
          />
        </div>
        <div className="mt-4 md:hidden">
          <select
            aria-label="Filter by category"
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="text-btn-link border-slate-80 h-12 w-full appearance-none border bg-white py-2.5 pr-9 pl-[14px] focus:outline-none"
          >
            <option value="">All [{INTEGRATIONS.length}]</option>
            {INTEGRATION_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c} [{counts[c] ?? 0}]
              </option>
            ))}
          </select>
        </div>
        <nav className="mt-[60px] max-md:hidden" aria-label="Filter by category">
          <ul className="flex flex-col gap-y-[11px]">
            <CategoryButton label="All" count={INTEGRATIONS.length} active={filter === ""} onClick={() => setFilter("")} />
            {INTEGRATION_CATEGORIES.map((c) => (
              <CategoryButton key={c} label={c} count={counts[c] ?? 0} active={filter === c} onClick={() => setFilter(c)} />
            ))}
          </ul>
        </nav>
        <div className="bg-slate-20 hidden p-[14px] md:mt-[60px] md:block">{apiNote}</div>
      </aside>
      <div className="flex-1">
        <div className="xs:grid-cols-2 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {visible.map((i) => (
            <a
              key={i.name + i.category}
              href={i.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-slate-80 group space-y-5 border p-4 md:space-y-6 md:p-6"
            >
              <div className="bg-slate-20 flex size-[60px] items-center justify-center rounded-lg">
                <Image src={i.icon} alt={`${i.name} logo`} width={40} height={40} unoptimized className="size-10" />
              </div>
              <div>
                <p className="text-night-25 text-body-14 mb-1">{i.category}</p>
                <h3 className="text-heading-6">{i.name}</h3>
              </div>
            </a>
          ))}
        </div>
        {visible.length === 0 && <p className="text-body-18 text-night-25 py-10 text-center">No integrations match your search.</p>}
        <div className="bg-night-75 relative isolate mt-16 flex flex-col items-center px-10 py-10 text-center text-white lg:mt-[96px] lg:py-[60px]">
          <Image src="/media/cta.svg" alt="" width={135} height={197} unoptimized className="absolute inset-y-0 left-0 -z-10 h-full w-auto" />
          <h3 className="text-heading-5">Interested in partnering with us?</h3>
          <TextLink label="Contact us" href={ROUTES.CONTACTS} color="white" className="mt-5" />
          <Image
            src="/media/cta.svg"
            alt=""
            width={135}
            height={197}
            unoptimized
            className="absolute inset-y-0 right-0 -z-10 h-full w-auto rotate-180"
          />
        </div>
      </div>
    </div>
    <div className="bg-slate-20 mt-10 p-3 md:hidden">{apiNote}</div>
    </div>
  );
}

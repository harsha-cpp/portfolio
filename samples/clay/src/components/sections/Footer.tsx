"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { footer } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { brand } from "@/lib/brand";
import { LinkedIn, YouTube, Slack } from "@/components/ui/Icons";

const BallPitScene = dynamic(() => import("@/components/three/BallPitScene").then((m) => m.BallPitScene), {
  ssr: false,
});

function Column({ header, links }: { header: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-[.75rem] font-semibold uppercase tracking-[.12em]" style={{ fontVariationSettings: '"wght" 600' }}>
        {header}
      </div>
      <ul className="flex flex-col gap-[.625rem]">
        {links.map((l) => (
          <li key={l} className="leading-[1.1]">
            <Link href="#" className="text-[.875rem] text-oat-800 transition-colors duration-100 ease-out hover:text-ink">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative flex flex-col items-center overflow-clip bg-[#fffdf9] bg-[linear-gradient(#fff,#fffdf9_15%)]">
      <div className="relative z-[5] -mb-12 flex flex-col items-center justify-center px-6 pt-20 text-center">
        <div className="max-w-[40rem]">
          <h2 className="h2 text-balance">{footer.title}</h2>
        </div>
        <p className="para-md mt-5 text-oat-800">{footer.text}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button variant="dark" size="lg" arrow>
            {footer.primary}
          </Button>
          <Button variant="secondary" size="lg">
            {footer.secondary}
          </Button>
        </div>
      </div>

      <div className="relative z-[2] flex w-full flex-col">
        <div className="relative z-10 min-h-[24rem] pt-[24%]">
          <BallPitScene />
        </div>
        <div className="relative z-[2] w-full">
          <div className="container-rg">
            <div className="flex flex-col gap-16 rounded-t-[var(--radius-lg)] bg-oat-200 px-[var(--card-lg)] pt-[var(--card-lg)]">
              <div className="grid grid-cols-5 gap-x-10 gap-y-6 max-lg:grid-cols-3 max-md:grid-cols-2">
                {footer.columns.map((c) => (
                  <div key={c.header} className="flex flex-col gap-12">
                    <Column header={c.header} links={c.links} />
                    {c.extra && <Column header={c.extra.header} links={c.extra.links} />}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-[1fr_1.75fr_1fr] items-center gap-4 border-t border-[#d1cdc780] py-12 max-md:grid-cols-1 max-md:justify-items-center max-md:gap-6">
                <div className="w-32">
                  <BrandLogo className="text-[1.5rem]" />
                </div>
                <div className="flex flex-col items-center justify-center gap-[.1rem] text-center">
                  <div className="para-rg">
                    © <span className="font-semibold">{year}</span> {footer.credit}
                  </div>
                  <div className="para-rg text-oat-800">{footer.born}</div>
                </div>
                <ul className="flex items-center justify-end gap-2 max-md:justify-center">
                  {[
                    { label: `Visit ${brand.name} on LinkedIn`, Icon: LinkedIn },
                    { label: `Visit ${brand.name} on YouTube`, Icon: YouTube },
                    { label: `Visit ${brand.name} on Slack`, Icon: Slack },
                  ].map(({ label, Icon }) => (
                    <li key={label}>
                      <a
                        href="#"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-[.75rem] bg-white text-ink transition-colors hover:bg-oat-300/50"
                      >
                        <Icon className="text-[1.05rem]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

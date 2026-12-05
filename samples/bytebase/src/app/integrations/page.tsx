import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Rive } from "@/components/ui/Rive";
import { IntegrationsCatalog } from "@/components/sections/IntegrationsCatalog";

export const metadata: Metadata = {
  title: "Database Integrations and Developer Tools | Harsha",
  description:
    "From OLTP to OLAP, and from your IdP and CI to your ITSM, chatops, and SIEM tools — it fits into the systems your team already runs.",
};

export default function IntegrationsPage() {
  return (
    <>
      <section className="relative isolate overflow-clip bg-white text-night border-slate-80 border-b">
        <div className="container">
          <div className="relative pt-6 md:pt-24">
            <div className="relative z-10 mx-auto flex flex-col items-center text-center">
              <div className="bg-slate-20 mb-5 flex items-center gap-x-3 rounded-sm md:mb-6 p-1 pr-2.5">
                <Image src="/media/masthead-icon.svg" alt="" width={28} height={28} unoptimized className="ease-motion transition-opacity duration-200" />
                <p className="text-night text-[0.875rem] leading-none tracking-[-0.01em]">Integrations</p>
              </div>
              <h1 className="text-heading-1 max-w-[960px]">Database operations, plugged into your stack</h1>
              <p className="text-body-20 text-night-25 mx-auto mt-6 md:mt-8 max-w-[556px]">
                From OLTP to OLAP, and from your IdP and CI to your ITSM, chatops, and SIEM tools — it fits into the
                systems your team already runs.
              </p>
            </div>
            <div className="relative mt-8 md:mt-[-124px]">
              <Rive src="/rives/integrations/banner-1392x444.riv" maxWidth={1392} aspectRatio="1392 / 444" forceRender />
            </div>
          </div>
        </div>
      </section>
      <Section paddingTop={164} paddingBottom={144}>
        <div>
          <IntegrationsCatalog />
        </div>
      </Section>
    </>
  );
}

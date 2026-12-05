import Image from "next/image";
import type { Plan } from "@/lib/content/pricing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

function PlanCard({ plan, featuresLabel }: { plan: Plan; featuresLabel: string }) {
  const hasPrice = !!plan.price;
  return (
    <div className="border-slate-80 flex flex-col border lg:row-span-4 lg:grid lg:grid-rows-subgrid">
      <div className={cn("border-slate-80 flex flex-col gap-4 p-6 md:p-8", hasPrice && "border-b")}>
        <div className="flex items-center gap-4">
          <Image
            src={plan.icon}
            alt={plan.title}
            width={48}
            height={48}
            unoptimized
            className="ease-motion transition-opacity duration-200 size-12 shrink-0"
          />
          <h3 className="text-heading-3">{plan.title}</h3>
        </div>
        <p className="text-body-16 text-night-75">{plan.description}</p>
      </div>
      {plan.price ? (
        <div className="flex items-end gap-1.5 border-slate-80 border-b p-6 py-6 md:px-8 md:py-6">
          <span className="text-heading-4">{plan.price.amount}</span>
          <span className="text-label-14">{plan.price.period}</span>
        </div>
      ) : (
        <div className="flex items-end gap-1.5 hidden lg:block" />
      )}
      <div className={cn("border-slate-80 border-b p-6 md:p-8", !hasPrice && "border-t")}>
        <Button label={plan.cta.label} href={plan.cta.href} color={plan.cta.color} fullWidth />
      </div>
      <div className="flex flex-col gap-4 p-6 pt-6 md:p-8 md:pt-6">
        <p className="text-label-14 text-night-50">{featuresLabel}</p>
        <ul className="flex flex-col gap-5">
          {plan.features.map((f) => (
            <li key={f} className="flex items-center gap-3">
              <div className="bg-night flex size-5 shrink-0 items-center justify-center text-white">
                <Icon name="icon-tick" viewBox="0 0 16 12" className="h-2.5 w-4" />
              </div>
              <span className="text-body-16">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PricingPlans({ plans, featuresLabel }: { plans: Plan[]; featuresLabel: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr] lg:gap-y-0">
      {plans.map((p) => (
        <PlanCard key={p.id} plan={p} featuresLabel={featuresLabel} />
      ))}
    </div>
  );
}

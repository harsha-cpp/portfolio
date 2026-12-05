import Link from "next/link";
import { Button, Section, Text } from "@/components/ui";
import { PlanBonus, PlanCheck } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CallToActionIntro } from "../CallToActionIntro";
import { PLANS, type Plan } from "./plansData";
import styles from "./PricingPlans.module.css";

export type Region = "us" | "europe";

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className={cn(styles.Plan, plan.pro && styles.PlanPro)}>
      {plan.pro && (
        <img className={styles.PlanBadge} src={asset("_astro__limited-time-offer.CPQ8duR8_1aizAC.webp")} alt="Limited time offer" width={280} height={280} />
      )}
      <header className={styles.PlanHeader}>
        <Text as="h3" variant="heading" size={3}>
          {plan.name}
        </Text>
        <div className={styles.PlanPricingContainer}>
          <Text variant="heading" size={5}>
            {plan.price}
          </Text>
          {plan.period && (
            <Text size={1} className={styles.PlanPriceDescription}>
              {plan.period}
            </Text>
          )}
        </div>
      </header>
      <Button href={plan.cta.href} className={styles.PlanButton}>
        {plan.cta.label}
      </Button>
      <ul className={styles.PlanFeatures}>
        {plan.features.map((f, i) => (
          <li key={i} className={cn(f.bonus && styles.PlanFeatureBonus)}>
            {f.bonus ? <PlanBonus className={cn(styles.PlanFeaturesIcon, styles.PlanBonusIcon)} /> : <PlanCheck className={styles.PlanFeaturesIcon} />}
            <div>
              <Text size="blog">
                {f.gradient ? (
                  <span className="text-gradient">
                    <strong>{f.strong}</strong>
                  </span>
                ) : (
                  <>
                    {f.strong && <strong>{f.strong}</strong>}
                    {f.strong && f.text ? " " : null}
                    {f.text}
                  </>
                )}
              </Text>
            </div>
          </li>
        ))}
      </ul>
      {plan.footnote && (
        <Text size={1} className={styles.PlanFootnote}>
          {plan.footnote}
        </Text>
      )}
      <footer className={styles.PlanFooter}>
        {plan.footerLabel ? (
          <Text variant="label" className={styles.PlansLogoLabel}>
            {plan.footerLabel}
          </Text>
        ) : (
          <div className={styles.PlanLogos}>
            {plan.logos?.map((l) => (
              <div key={l.file} className={styles.PlanLogo}>
                <img className={cn("Image", styles.PlanLogoImage)} src={asset(l.file)} width={l.w} height={l.h} alt="" />
              </div>
            ))}
          </div>
        )}
      </footer>
    </div>
  );
}

export function PricingPlans({ region = "us" }: { region?: Region }) {
  return (
    <div className={styles.PricingPlansContainer}>
      <Section variant="transparent" className={styles.Hero}>
        <div className={styles.HeroGrid}>
          <CallToActionIntro
            className={styles.Intro}
            title="Choose the Parse plan for your team"
            text="Flexible Plans for All Your Document Ingestion Needs. Empower Your Workflows with the platform."
          />
          <ul className="Switch">
            <li>
              <Link className={cn("SwitchLink", region === "us" && "SwitchLinkActive")} href="/pricing">
                <Text size={3}>US</Text>
              </Link>
            </li>
            <li>
              <Link className={cn("SwitchLink", region === "europe" && "SwitchLinkActive")} href="/pricing/europe">
                <Text size={3}>Europe</Text>
              </Link>
            </li>
          </ul>
        </div>
      </Section>
      <Section variant="transparent" className={styles.Plans}>
        <img className={styles.HeroBackground} src={asset("_astro__pricing-hero.D2w2oBT5_Z2l4uwf.webp")} width={3111} height={2112} alt="" />
        <div className={styles.PlansGrid}>
          {PLANS.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </Section>
      <div className={styles.PricingStartupOffer}>
        <Text size={3}>
          <strong>Are you a startup?</strong>{" "}
          <Link className="text-gradient-simpler" href="/startups">
            <strong>Apply to our startup program</strong>
          </Link>{" "}
          for free credits, dedicated support, community spotlights and more.
        </Text>
      </div>
      <Section variant="transparent" className={styles.PricingUsage}>
        <div className={styles.PricingUsageGrid}>
          <div className={styles.PricingUsageText}>
            <Text as="h2" variant="heading" size={5} id="credit-pricing-andamp-usage">
              Credit Pricing &amp; Usage
            </Text>
            <Text size="blog">
              The platform operates on a credit-based system, where each action—such as parsing, indexing, or extracting—costs a
              certain number of credits. 1,000 credits = $1.25.
            </Text>
            <Button href="https://harsha16x.dev/#interfaces" className={styles.PortableTextButton}>
              Read more
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}

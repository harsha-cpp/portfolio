export interface PlanFeature {
  /** Bold lead-in ("Includes", "Pay-as-you-go"). */
  strong?: string;
  text?: string;
  /** Limited-time bonus row (gift icon, violet). */
  bonus?: boolean;
  /** Gradient-text feature (Enterprise). */
  gradient?: boolean;
}

export interface PlanLogo {
  file: string;
  w: number;
  h: number;
}

export interface Plan {
  name: string;
  price: string;
  period?: string;
  cta: { label: string; href: string };
  features: PlanFeature[];
  footnote?: string;
  footerLabel?: string;
  logos?: PlanLogo[];
  pro?: boolean;
}

export const PLANS: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    cta: { label: "Get started", href: "https://harsha16x.dev/#interfaces" },
    features: [
      { strong: "Includes", text: "10K credits" },
      { text: "Upgrade to starter for Pay-as-you-go credits" },
      { text: "100 users" },
      { text: "Basic support" },
    ],
    footerLabel: "Join thousands of users",
  },
  {
    name: "Starter",
    price: "$50",
    period: "/month",
    cta: { label: "Get started", href: "https://harsha16x.dev/#interfaces" },
    features: [
      { strong: "Includes", text: "40K credits" },
      { strong: "Pay-as-you-go", text: "up to 400K credits" },
      { text: "100 users" },
      { text: "Basic support" },
    ],
    logos: [
      { file: "f7bd468559a68ad2e3335f0b2905389b8b4dfc33-61x24.svg", w: 61, h: 24 },
      { file: "38e192d310196fd16e0ffa384402916936241ebd-64x13.svg", w: 64, h: 13 },
      { file: "f454eb360e1cc9f8e1347feb833b6eae1ed52de9-64x14.svg", w: 64, h: 14 },
    ],
  },
  {
    name: "Pro",
    price: "$500",
    period: "/month",
    pro: true,
    cta: { label: "Join the pros", href: "https://harsha16x.dev/#interfaces" },
    features: [
      { strong: "Includes", text: "400k credits" },
      { strong: "Limited-time bonus:", text: "800k credits ($1,000), one-time*", bonus: true },
      { strong: "Pay-as-you-go", text: "up to $5,000/mo" },
      { text: "100 users" },
      { text: "Priority Slack support" },
    ],
    footnote: "* Business email domains only. Unused bonus credits expire immediately if you downgrade.",
    logos: [
      { file: "70b97055a4bb369ce8bbf785485f4f211c5f6e30-40x16.svg", w: 40, h: 16 },
      { file: "60191e0ac9edb08091b4a4bc395c2ca4c64ef08b-215x50.svg", w: 215, h: 50 },
      { file: "7e9a4935d1e5e54e32887ecb159aae19a9ac2b73-22x22.svg", w: 22, h: 22 },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    cta: { label: "Talk to sales", href: "https://harsha16x.dev/#interfaces" },
    features: [
      { strong: "Volume discount on credits", gradient: true },
      { text: "5x higher rate limits" },
      { text: "Enterprise SSO" },
      { text: "SaaS or Hybrid cloud deployment" },
      { text: "Dedicated account manager" },
    ],
    logos: [
      { file: "0d162ecdbc4abb37f554ca75c4a32db66f7a9dad-138x18.svg", w: 138, h: 18 },
      { file: "797530169005e3d797620f0dfaf54c410ace131f-68x40.svg", w: 68, h: 40 },
      { file: "4bb9f4619f522f514268c9fbee74bbf793cb53ea-911x155.svg", w: 911, h: 155 },
    ],
  },
];

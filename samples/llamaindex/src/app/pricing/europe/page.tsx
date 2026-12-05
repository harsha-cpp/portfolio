import type { Metadata } from "next";
import { PricingPage } from "@/components/sections/pricing/PricingPage";

export const metadata: Metadata = {
  title: "Pricing: Compare Plans & Credits | Harsha",
  description: "Flexible Plans for All Your Document Ingestion Needs. Empower Your Workflows with the platform.",
};

export default function PricingEurope() {
  return <PricingPage region="europe" />;
}

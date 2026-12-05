import type { Metadata } from "next";
import { EXTRACT, ProductPage } from "@/components/sections/product";

export const metadata: Metadata = {
  title: "AI Document Extraction Software with confidence scores and citations | Extract",
  description: "Gain targeted insights from complex documents, with granular citations and confidence scores.",
};

export default function ExtractPage() {
  return <ProductPage data={EXTRACT} />;
}

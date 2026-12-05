import type { Metadata } from "next";
import { PARSE, ProductPage } from "@/components/sections/product";

export const metadata: Metadata = {
  title: "AI Document Parsing Software | AI-Ready Data at Scale | Harsha",
  description: "Turn even the most complex layouts, tables, charts, handwriting, checkboxes, and images into clean markdown.",
};

export default function ParsePage() {
  return <ProductPage data={PARSE} />;
}

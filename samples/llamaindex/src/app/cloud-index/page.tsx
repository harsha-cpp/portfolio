import type { Metadata } from "next";
import { INDEX, ProductPage } from "@/components/sections/product";

export const metadata: Metadata = {
  title: "Intelligent chunking and embedding software for RAG | Index",
  description: "Make your data ready for retrieval with intelligent chunking and embedding to ensure accuracy at scale.",
};

export default function IndexPage() {
  return <ProductPage data={INDEX} />;
}

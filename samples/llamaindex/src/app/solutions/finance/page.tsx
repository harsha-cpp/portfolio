import type { Metadata } from "next";
import { SolutionsPage } from "@/components/sections/solutions/SolutionsPage";
import { finance as data } from "@/components/sections/solutions/data/finance";

export const metadata: Metadata = { title: data.title, description: data.description };

export default function Page() {
  return <SolutionsPage data={data} />;
}

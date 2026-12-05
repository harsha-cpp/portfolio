import type { ReactNode } from "react";

export interface UseCaseData {
  title: string;
  text: string;
  illustration: { file: string; w: number; h: number };
}

export interface SolutionsPageData {
  slug: string;
  title: string;
  description: string;
  accent: { color: string; text: string };
  tag: { label: string; icon: string };
  heroTitle: string;
  impact: { title: string; image: string };
  challenge: { title: string; bullets: string[] };
  solution: { title: string; bullets: string[] };
  useCases: { title: string; background: string; items: UseCaseData[] };
  featuresTitle: string;
  gradientCta: { title: string; text: ReactNode; textSize: 2 | "blog" };
  preFooter: { title: string; text: string };
}

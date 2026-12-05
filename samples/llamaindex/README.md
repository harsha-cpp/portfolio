# llamaindex.ai — pixel-faithful clone

A from-scratch rebuild of [llamaindex.ai](https://www.llamaindex.ai) (home, Parse, Extract, Index, three Solutions pages, Customers, About, Pricing) in **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4**, with the site's real design tokens, fonts, assets and animations.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## How it was built

- **Design system** — `src/app/globals.css` reproduces the original tokens: the `Section` named-line grid (`--gap: clamp(1rem, 6vw, 2.5rem)` → `full` / `content` columns), the `clamp()` type scale (`TextVariantHeadingSize1…7`, `ParagraphSize1…4`, mono `Label`), button variants, the brand gradient (`139.49deg #37d7fa → #4b72fe → #ff8df2 → #ff8705`) and form controls. Tailwind v4 is loaded without preflight so the browser defaults the original relies on are untouched; `@theme` exposes the palette/fonts as utilities.
- **Fonts** — Overused Grotesk (variable, 400–500) and IBM Plex Mono Medium via `next/font/local` (`src/lib/fonts.ts`).
- **Primitives** — `src/components/ui`: `Section`, `Text`, `Button`, `ButtonDropdown` (Global/EU `<details>` menu), `AutoplayVideo`.
- **Layout** — `src/components/layout`: announcement bar (animated `@property` gradient), sticky header that expands to full-bleed after 60px of scroll, hover/focus mega-menus, mobile drawer, footer with newsletter form and the outlined gradient wordmark.
- **Sections** — `src/components/sections`: every block is a data-driven component with a CSS Module that mirrors the original stylesheet 1:1 (spacing, borders, container queries, breakpoints).
- **Motion** — GSAP + ScrollTrigger (`src/lib/gsap.ts`): the scroll-scrubbed staircase gradient (`GradientBars`), the elastic isometric card stack (`CardsHowItWorks` + hand-ported `OcrEngine` SVG with `<foreignObject>` videos), the pinned Data-Chaos → Clarity split, the Process background scale, and the word-by-word mission reveal. Embla powers the testimonial/article carousels; lottie-web renders the pre-footer plane stack; logo marquees are pure CSS keyframes.
- **Assets** — original images/SVGs/videos live in `public/assets` and `public/animations`; inline SVGs were converted to typed React components in `src/components/svg`.

## Verification

`scripts/shot.mjs` captures full-page Playwright screenshots (with a scroll-through pass so scroll-triggered animations fire) and `scripts/compare.py` builds side-by-side composites against reference screenshots so every section can be diffed at the same viewport width.

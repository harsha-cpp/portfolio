# bytebase.com — pixel-accurate clone

A from-scratch rebuild of six pages of [bytebase.com](https://www.bytebase.com) — the homepage, Database Change
Management, Database Access Control, Integrations, Customers and Pricing — on **Next.js 16 (App Router) +
React 19 + TypeScript + Tailwind CSS v4**, with **Rive** for the animated scenes and **Motion** for the JS-driven
transitions.

Every layout metric (type scale, spacing, borders, colours, easing curves, animation timings) was extracted from the
live site and re-implemented; the result renders at the same full-page height as production at both 1373px and
390px on all six routes, and the per-element geometry diff against the live DOM is zero apart from randomised
rolling-stat decoy digits.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

`trailingSlash: true` is enabled so URLs match production (`/pricing/`, `/customers/` …).

## Structure

```
src/app/                    routes (all statically prerendered)
src/app/globals.css         design tokens (@theme), fluid type scale, spacing scale, component CSS + keyframes
src/lib/fonts.ts            APK Protocol / Modern Era Mono / Noto Sans JP via next/font/local
src/lib/content/            page copy & data (home, product pages, customers, integrations, pricing)
src/components/ui/          Button, TextLink, Label, Section, Tag, RollingStat, Rive wrapper, Asset
src/components/layout/      Header (sticky, mega-menu, mobile drawer) and Footer
src/components/sections/    Hero, LogoMarquee, FeatureTabs, BeforeAfter, CaseStudies, IntegrationsPromo,
                            ProductHero, WorkflowAccordion, RoleTabs, WhitepaperBanner, IntegrationsCatalog,
                            CustomersListing, PricingPlans, PricingTable, AddOns, Faq, Cta
src/components/svg/         brand sprite, customer logos, hero shapes, compliance badges (generated from SVG)
public/rives/               Rive artboards (.riv) + public/rive.wasm (self-hosted runtime)
public/media, public/content  static illustrations, integration icons, customer logos
```

## Notable behaviour that was reproduced

- **Buttons** — colour sweeps in via `clip-path` with a second label layer that swaps colour mid-sweep.
- **Text links** — the black square arrow "passes through" on hover (staggered keyframes on two `<use>` chevrons).
- **Mega-menu** — column/heading/item stagger with blur, fade-down open / fade-out close, sliding hover highlight.
- **Logo strip** — static `space-between` row on desktop, infinite marquee with edge masks on mobile, and two slots
  that cross-fade between logo pairs every 7s.
- **Feature tabs** — per-tab Rive demos with the `--tab-animate` staggered entrance and keyboard navigation.
- **Before/After** — a single Rive scene whose divider is driven through a view-model number property (3s reveal on
  first view, 600ms ease-out on button press, `ew-resize` cursor from Rive events).
- **Case studies** — 10s auto-advance with the black progress sweep under `mix-blend-difference` labels, and the
  rolling headline stat (each digit spins through three decoys, alternating direction).
- **Product pages** — all-open workflow accordion with icon rail and hover-expanding sub-items, role tabs with a
  layout-animated pill, and the amber integration logo wheel.
- **Pricing** — sub-grid plan cards, comparison matrix with a pinning header row, stacked mobile rows, FAQ accordion.

## Assets

Fonts, `.riv` animations, SVG artwork and logos are Bytebase's own assets, mirrored here solely so the clone can be
compared against the original. They are not licensed for reuse.

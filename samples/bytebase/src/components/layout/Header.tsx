"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { EXTERNAL, ROUTES, compareRoute } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { LogoWordmark, ExternalArrow } from "@/components/svg";
import { Button } from "@/components/ui/Button";
import { DoubleArrow, Icon } from "@/components/ui/Icon";

/* ------------------------------------------------------------------ */
/* Navigation data                                                     */
/* ------------------------------------------------------------------ */
const SOLUTIONS = [
  {
    href: ROUTES.DATABASE_CHANGE_MANAGEMENT,
    label: "Database Change Management",
    description: "Schema migrations. Data fixes.",
    icon: { src: "/media/change-on-white.svg", alt: "Change" },
  },
  {
    href: ROUTES.DATABASE_ACCESS_CONTROL,
    label: "Database Access Control",
    description: "Access granted. Data masked. Just-in-time.",
    icon: { src: "/media/access-on-white.svg", alt: "Access" },
  },
  {
    href: ROUTES.DATABASE_COMPLIANCE,
    label: "Database Compliance",
    description: "Audit trails. Approval flow. Policy enforcement.",
    icon: { src: "/media/compliance-on-white.svg", alt: "Compliance" },
  },
  {
    href: ROUTES.INTEGRATIONS,
    label: "Integrations",
    description: "Databases. Pipelines. Identity.",
    icon: { src: "/media/integration-mid.svg", alt: "Integrations" },
  },
];

const INDUSTRIES = [
  { href: ROUTES.INDUSTRY_FINANCIAL_SERVICES, label: "Financial Services" },
  { href: ROUTES.INDUSTRY_TECHNOLOGY, label: "Technology" },
  { href: ROUTES.INDUSTRY_MANUFACTURING, label: "Manufacturing" },
  { href: ROUTES.INDUSTRY_GAMING, label: "Gaming" },
  { href: ROUTES.INDUSTRY_WEB3, label: "Web3" },
];

const TO_REPLACE = [
  { href: compareRoute("liquibase"), label: "Liquibase" },
  { href: compareRoute("datagrip"), label: "DataGrip" },
  { href: compareRoute("jira"), label: "Jira" },
];

const DOCS = [
  { href: EXTERNAL.DOCS_GET_STARTED, label: "Get Started" },
  { href: EXTERNAL.DOCS_TERRAFORM, label: "Terraform" },
  { href: EXTERNAL.API, label: "API" },
  { href: EXTERNAL.DOCS_MCP, label: "MCP" },
];

const TOP_LINKS = [
  { href: ROUTES.CUSTOMERS, label: "Customers" },
  { href: ROUTES.ENTERPRISE, label: "Enterprise" },
  { href: ROUTES.PRICING, label: "Pricing" },
];

/* ------------------------------------------------------------------ */
/* Desktop mega menu                                                   */
/* ------------------------------------------------------------------ */
function SubmenuLink({
  href,
  label,
  description,
  icon,
  minWidth,
  onHover,
}: {
  href: string;
  label: string;
  description?: string;
  icon?: { src: string; alt: string };
  minWidth: number;
  onHover: (el: HTMLElement | null) => void;
}) {
  return (
    <Link
      role="menuitem"
      href={href}
      className="group/link text-night relative z-10 block rounded-md p-[14px] pr-4 focus:outline-none"
      style={{ minWidth }}
      onMouseEnter={(e) => onHover(e.currentTarget)}
      onFocus={(e) => onHover(e.currentTarget)}
    >
      <div className="relative z-10 flex items-center gap-x-3">
        {icon && (
          <Image
            src={icon.src}
            alt={icon.alt}
            width={24}
            height={24}
            unoptimized
            draggable={false}
            className="ease-motion transition-opacity duration-200 size-6 shrink-0 transform-gpu"
          />
        )}
        <div className="flex-1 text-[1.0625rem] leading-[1.15] tracking-[-0.03em]">{label}</div>
        <DoubleArrow className="text-night ease-motion h-2.5 w-[14px] shrink-0 -rotate-90 opacity-0 transition-opacity duration-225 group-hover/link:opacity-100" />
      </div>
      {description && (
        <div className="text-body-14 text-night-25/80 relative z-10 mt-1.5 tracking-[0.01em]!">{description}</div>
      )}
    </Link>
  );
}

function MegaMenu({ closing }: { closing: boolean }) {
  const columnsRef = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const onHover = useCallback((el: HTMLElement | null) => {
    if (!el || !columnsRef.current) return setHighlight(null);
    const p = columnsRef.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setHighlight({ x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height });
  }, []);

  let itemIndex = 0;
  return (
    <div
      className={cn(
        "origin-top-left overflow-hidden rounded-md bg-white shadow-[0_1px_8px_0_rgba(0,0,0,0.08)]",
        closing ? "animate-fade-out" : "animate-fade-down",
      )}
    >
      <div className="flex gap-2.5">
        <div className="p-5 pr-0">
          <div className="relative" ref={columnsRef} onMouseLeave={() => setHighlight(null)}>
            {/* Sliding hover highlight */}
            <div
              aria-hidden="true"
              className={cn(
                "bg-slate-20 ease-motion pointer-events-none absolute top-0 left-0 z-0 rounded-md transition-[transform,width,height,opacity] duration-200",
                highlight ? "opacity-100" : "opacity-0",
              )}
              style={
                highlight
                  ? { transform: `translate(${highlight.x}px, ${highlight.y}px)`, width: highlight.w, height: highlight.h }
                  : undefined
              }
            />
            <div className="relative z-10 flex gap-x-5">
              <div className="submenu-col flex min-w-[200px] flex-col" style={{ "--col-index": 0 } as React.CSSProperties}>
                <h3
                  className="submenu-heading text-night-25/60 mb-2.5 font-mono text-[0.8125rem] leading-[1.7] uppercase pl-3"
                  style={{ "--col-index": 0 } as React.CSSProperties}
                >
                  Solutions
                </h3>
                <ul className="h-full" role="group" aria-label="Solutions">
                  {SOLUTIONS.map((item) => (
                    <li key={item.href} className="submenu-item" style={{ "--item-index": itemIndex++ } as React.CSSProperties}>
                      <SubmenuLink {...item} minWidth={340} onHover={onHover} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="submenu-col flex min-w-[200px] flex-col" style={{ "--col-index": 1 } as React.CSSProperties}>
                <h3
                  className="submenu-heading text-night-25/60 mb-2.5 font-mono text-[0.8125rem] leading-[1.7] uppercase pl-3"
                  style={{ "--col-index": 1 } as React.CSSProperties}
                >
                  Industry
                </h3>
                <ul className="h-full" role="group" aria-label="Industry">
                  {INDUSTRIES.map((item) => (
                    <li key={item.href} className="submenu-item" style={{ "--item-index": itemIndex++ } as React.CSSProperties}>
                      <SubmenuLink {...item} minWidth={297} onHover={onHover} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div
          className="submenu-col bg-slate-20 flex w-[278px] shrink-0 flex-col gap-4 px-5 py-5"
          style={{ "--col-index": 2 } as React.CSSProperties}
        >
          {[
            { heading: "To Replace", items: TO_REPLACE, external: false },
            { heading: "Docs", items: DOCS, external: true },
          ].map((group) => (
            <div key={group.heading}>
              <h3
                className="submenu-heading text-night-25/60 mb-2.5 font-mono text-[0.8125rem] leading-[1.7] uppercase"
                style={{ "--col-index": 2 } as React.CSSProperties}
              >
                {group.heading}
              </h3>
              <ul className="flex flex-col gap-1.5 pt-2">
                {group.items.map((item) => (
                  <li key={item.href} className="submenu-item" style={{ "--item-index": itemIndex++ } as React.CSSProperties}>
                    <a
                      href={item.href}
                      {...(group.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-night ease-motion inline-flex items-center gap-3 text-[0.9375rem] leading-[1.1] tracking-[0.01em] opacity-70 transition-opacity duration-200 hover:opacity-100"
                    >
                      <div className="flex items-center gap-x-2">
                        <span>{item.label}</span>
                        {group.external && <ExternalArrow />}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */
function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [productOpen, setProductOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    // Collapse the Product accordion whenever the drawer closes.
    setWasOpen(open);
    if (!open) setProductOpen(false);
  }

  return (
    <div
      className={cn(
        "ease-motion fixed inset-0 z-50 flex h-svh origin-top flex-col justify-between gap-y-12 overflow-y-auto bg-white pt-[var(--header-height)] pb-8 transition-[scale] duration-300 sm:gap-y-16 lg:hidden",
        open ? "pointer-events-auto scale-y-100 delay-0" : "pointer-events-none scale-y-0 delay-100",
      )}
      aria-hidden={!open}
    >
      <nav
        className={cn(
          "ease-motion px-5 pt-3 transition-opacity duration-200",
          open ? "opacity-100 delay-100" : "opacity-0 delay-0",
        )}
        aria-label="Mobile navigation"
      >
        <div>
          <button
            type="button"
            className="text-heading-5 ease-motion flex w-full cursor-pointer flex-col items-center gap-x-2 py-4 text-left"
            aria-expanded={productOpen}
            aria-haspopup="true"
            aria-controls="mobile-dropdown-product"
            onClick={() => setProductOpen((v) => !v)}
          >
            <div className="group flex w-full items-center gap-x-[13px]">
              <div>Product</div>
              <DoubleArrow
                className={cn(
                  "h-3 w-[14px] shrink-0 transition-transform duration-200",
                  productOpen ? "rotate-180" : "rotate-0",
                )}
              />
            </div>
            <div
              id="mobile-dropdown-product"
              className={cn(
                "grid w-full transition-[grid-template-rows,opacity] duration-300",
                productOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="divide-slate-80 divide-y overflow-hidden">
                <div className="py-5">
                  <ul>
                    {SOLUTIONS.map((item) => (
                      <li key={item.href} className="group/link">
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          className="text-night relative block overflow-hidden transition-colors duration-200 focus:outline-none py-[14px]"
                        >
                          <div className="relative z-10 flex items-center gap-x-4">
                            <Image
                              src={item.icon.src}
                              alt={item.icon.alt}
                              width={24}
                              height={24}
                              unoptimized
                              className="ease-motion transition-opacity duration-200 w-7 shrink-0"
                            />
                            <div className="text-[1.25rem] leading-[1.15] tracking-[-0.03em] md:text-[1.375rem]">{item.label}</div>
                          </div>
                          <div className="text-body-16 text-night-25 mt-1.5">{item.description}</div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="py-5">
                  <p className="text-night-25/60 leading-[1.7] mb-6 pt-4 font-mono text-[0.875rem] uppercase">Industry</p>
                  <ul>
                    {INDUSTRIES.map((item) => (
                      <li key={item.href} className="group/link mb-[14px] last:mb-0 last:pb-4">
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          className="text-night relative block overflow-hidden transition-colors duration-200 focus:outline-none"
                        >
                          <div className="relative z-10 flex items-center gap-x-4">
                            <div className="text-[1.25rem] leading-[1.15] tracking-[-0.03em] md:text-[1.375rem]">{item.label}</div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {[
                  { heading: "To Replace", items: TO_REPLACE, external: false },
                  { heading: "Docs", items: DOCS, external: true },
                ].map((group) => (
                  <div key={group.heading}>
                    <p className="text-night-25/60 leading-[1.7] mb-6 pt-4 font-mono text-[0.875rem] uppercase">{group.heading}</p>
                    <ul className="space-y-[14px]">
                      {group.items.map((item) => (
                        <li key={item.href} className="group/link last:pb-4">
                          <a
                            href={item.href}
                            {...(group.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            onClick={onNavigate}
                            className="text-night relative flex items-center gap-x-1 overflow-hidden transition-colors duration-200 focus:outline-none"
                          >
                            <div className="text-[1.25rem] leading-[1.15] tracking-[-0.03em]">{item.label}</div>
                            {group.external && <ExternalArrow />}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </button>
          {TOP_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="text-heading-5 ease-motion border-slate-80 flex w-full items-center border-t py-4 text-left"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
      <div
        className={cn(
          "ease-motion px-5 transition-opacity duration-200",
          open ? "opacity-100 delay-100" : "opacity-0 delay-0",
        )}
      >
        <div className="flex gap-x-4 gap-y-3 md:gap-x-3 flex-wrap max-xs:flex-col">
          <Button label="Self-host" href={EXTERNAL.SELF_HOST} color="slate-80-outline" size="lg" />
          <Button label="Cloud" href={EXTERNAL.CLOUD} color="night" size="lg" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
const CLOSE_MS = 200;

export function Header({ isDark = false }: { isDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [productClosing, setProductClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const openProduct = useCallback(() => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setProductClosing(false);
    setProductOpen(true);
  }, []);

  const closeProduct = useCallback(() => {
    if (!productOpen) return;
    setProductClosing(true);
    closeTimer.current = window.setTimeout(() => {
      setProductOpen(false);
      setProductClosing(false);
      closeTimer.current = null;
    }, CLOSE_MS);
  }, [productOpen]);

  return (
    <header
      data-is-dark={isDark}
      className={cn(
        "header-scroll sticky top-0 left-0 z-60 flex h-(--header-height) w-full items-center border-b transition-[background-color,border-color,height]",
        isDark ? "bg-night text-white border-night" : "bg-white text-night border-white",
        scrolled && "scrolled",
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-51 h-[var(--header-height)] bg-white lg:hidden",
          menuOpen ? "opacity-100 delay-0 duration-200" : "opacity-0 delay-0 duration-0",
        )}
      />
      <div className="ease-motion relative z-51 container flex items-center justify-between gap-x-4 transition-colors duration-200">
        <div className="flex items-center gap-x-4 lg:gap-x-[3.75rem]">
          <Link
            href={ROUTES.HOME}
            aria-label="Home"
            className="ease-motion inline-flex transform-gpu transition-opacity duration-200 hover:opacity-80"
            onClick={() => setMenuOpen(false)}
          >
            <LogoWordmark />
          </Link>
          <nav className="hidden lg:flex lg:items-center lg:gap-x-6 xl:gap-x-8" aria-label="Main navigation">
            <div
              className="group relative inline-flex items-center"
              onMouseEnter={openProduct}
              onMouseLeave={closeProduct}
            >
              <button
                type="button"
                aria-expanded={productOpen}
                aria-haspopup="true"
                aria-controls="submenu-0"
                aria-label="Product menu"
                onClick={() => (productOpen ? closeProduct() : openProduct())}
                className="text-nav-link ease-motion m-0 flex cursor-pointer items-end gap-x-2 border-0 bg-transparent p-0 transition-opacity duration-200 hover:opacity-80"
              >
                <span>Product</span>
                <svg className="mb-0.5 -rotate-90" width="6" height="10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <use href="#icon-caret" />
                </svg>
              </button>
              {productOpen && (
                <div
                  className={cn("absolute top-full left-[-80%] z-50 pt-7", productClosing && "submenu-closing")}
                  id="submenu-0"
                  role="menu"
                  aria-label="Product submenu"
                  tabIndex={0}
                >
                  <MegaMenu closing={productClosing} />
                </div>
              )}
            </div>
            {TOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-nav-link ease-opacity inline-block transition-opacity duration-200 hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-x-3">
          <a
            href={EXTERNAL.GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-x-2 px-4"
            aria-label="GitHub"
          >
            <Icon
              name="icon-github"
              className="size-5 shrink-0 transition-transform duration-200 group-hover:scale-105"
              viewBox="0 0 20 20"
            />
            <span className="text-body-15 leading-none font-medium!">9.2k</span>
          </a>
          <button
            type="button"
            className="relative size-8 cursor-pointer lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={cn(
                  "hamburger-line ease-motion bg-night absolute h-0.5 w-5 transition-transform duration-300",
                  menuOpen ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "hamburger-line ease-motion bg-night absolute h-0.5 w-5 transition-transform duration-300",
                  menuOpen ? "-rotate-45" : "translate-y-1",
                )}
              />
            </div>
          </button>
          <div className="flex gap-x-4 gap-y-3 md:gap-x-3 flex-wrap max-md:hidden">
            <Button label="Self-host" href={EXTERNAL.SELF_HOST} color={isDark ? "night-25-outline" : "slate-80-outline"} size="sm" />
            <Button label="Cloud" href={EXTERNAL.CLOUD} color={isDark ? "white" : "night"} size="sm" />
          </div>
        </div>
      </div>
      <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { asset, EXTERNAL } from "@/lib/assets";
import { companyAd, companyLinks, productPanels, resourcesAd, resourcesLinks, solutionsPanels, type NavLink } from "@/lib/nav";
import { Button, ButtonDropdown, REGION_ITEMS_SIGNIN, Text } from "@/components/ui";
import {
  ChevronDown,
  ChevronLink,
  IconDiscord,
  IconGithub,
  IconLinkedin,
  IconX,
  IconYoutube,
  Logo,
  MobileChevron,
} from "@/components/svg";
import styles from "./Header.module.css";

const socials = [
  { href: EXTERNAL.github, Icon: IconGithub, label: "GitHub" },
  { href: EXTERNAL.discord, Icon: IconDiscord, label: "Discord" },
  { href: EXTERNAL.twitter, Icon: IconX, label: "X" },
  { href: EXTERNAL.linkedin, Icon: IconLinkedin, label: "LinkedIn" },
  { href: EXTERNAL.youtube, Icon: IconYoutube, label: "YouTube" },
];

function DropdownLinkItem({ link }: { link: NavLink }) {
  const Icon = link.icon;
  return (
    <li>
      <Link className={styles.DropdownLink} href={link.href} aria-label={link.title}>
        <div className={styles.Icon}>
          <Icon />
        </div>
        <div className={styles.Content}>
          <Text as="span" size={3} className={styles.Title}>
            {link.title}
          </Text>
          <Text as="span" size={4} className={styles.Description}>
            {link.description}
          </Text>
        </div>
      </Link>
    </li>
  );
}

function ProductPanels() {
  return (
    <>
      {productPanels.map((panel) => {
        const Icon = panel.icon;
        return (
          <div className={styles.DropdownPanel} key={panel.title}>
            <div className={styles.DropdownProductHeader}>
              <Link className={styles.DropdownProductHeaderLink} href={panel.href}>
                <Text size={3} className={styles.DropdownProductTitle}>
                  {panel.title}
                </Text>
                <Text size={4} className={styles.DropdownProductDescription}>
                  {panel.description}
                </Text>
              </Link>
            </div>
            <div className={styles.DropdownProductBody}>
              <Icon className={styles.DropdownProductBodyIcon} />
              <ul className={styles.DropdownProductBodyLinks}>
                {panel.links.map((l) => (
                  <li key={l.href}>
                    <Link className={styles.DropdownProductBodyLink} href={l.href}>
                      <Text as="span" size={3}>
                        {l.label}
                      </Text>
                      <ChevronLink className={styles.DropdownProductBodyLinkChevron} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </>
  );
}

function SolutionsPanels() {
  return (
    <>
      {solutionsPanels.map((panel) => (
        <div className={styles.DropdownPanel} key={panel.label}>
          <Text variant="label" className={styles.DropdownLabel}>
            {panel.label}
          </Text>
          <ul className={styles.DropdownLinkList}>
            {panel.links.map((l) => (
              <DropdownLinkItem key={l.href} link={l} />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function ResourcesPanels() {
  return (
    <>
      <div className={styles.DropdownPanel}>
        <Text variant="label" className={styles.DropdownLabel}>
          Resources
        </Text>
        <ul className={styles.DropdownLinkList}>
          {resourcesLinks.map((l) => (
            <DropdownLinkItem key={l.href} link={l} />
          ))}
        </ul>
      </div>
      <div className={cn(styles.DropdownPanel, styles.DropdownPanelAd)}>
        <Link className={cn(styles.DropdownPanelAdImage, styles.DropdownPanelAdResources)} href={resourcesAd.href}>
          <Text as="span" variant="heading" size={6} className={styles.DropdownPanelAdTitle}>
            {resourcesAd.title}
          </Text>
        </Link>
      </div>
    </>
  );
}

function CompanyPanels() {
  return (
    <>
      <div className={styles.DropdownPanel}>
        <ul className={styles.DropdownLinkList}>
          {companyLinks.map((l) => (
            <DropdownLinkItem key={l.href} link={l} />
          ))}
        </ul>
      </div>
      <div className={cn(styles.DropdownPanel, styles.DropdownPanelAd)}>
        <Link className={cn(styles.DropdownPanelAdImage, styles.DropdownPanelAdCareers)} href={companyAd.href}>
          <Text as="span" variant="heading" size={6} className={styles.DropdownPanelAdTitle}>
            {companyAd.title}
          </Text>
        </Link>
      </div>
    </>
  );
}

function TopLevel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li>
      <button className={styles.LinksTopLevel} type="button">
        <Text as="span" size={4}>
          {label}
        </Text>
        <ChevronDown className={styles.LinksTopLevelChevron} />
      </button>
      <div className={styles.Dropdown}>
        <div className={styles.DropdownGrid}>{children}</div>
      </div>
    </li>
  );
}

function TopLevelLink({ label, href }: { label: string; href: string }) {
  const inner = (
    <Text as="span" size={4}>
      {label}
    </Text>
  );
  return (
    <li>
      {href.startsWith("http") ? (
        <a className={styles.LinksTopLevel} href={href}>
          {inner}
        </a>
      ) : (
        <Link className={styles.LinksTopLevel} href={href}>
          {inner}
        </Link>
      )}
    </li>
  );
}

function MobileGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li>
      <details className={styles.MobileNavDetails}>
        <summary className={styles.MobileNavLinkButton}>
          <Text as="span" size={3}>
            {label}
          </Text>
          <MobileChevron className={styles.MobileNavLinkChevron} />
        </summary>
        <div className={styles.MobileNavDetailsContent}>{children}</div>
      </details>
    </li>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let isScrolled = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (!isScrolled && y > 60) {
        isScrolled = true;
        setScrolled(true);
      } else if (isScrolled && y < 40) {
        isScrolled = false;
        setScrolled(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="HeaderDesktop" className={cn(styles.Header, scrolled && styles.HeaderScrolled)}>
      <div className={styles.HeaderGrid}>
        <Link className={styles.Logo} href="/" aria-label="Homepage">
          <Logo />
        </Link>

        <nav className={styles.Links}>
          <ul className={styles.LinksList}>
            <TopLevel label="Product">
              <ProductPanels />
            </TopLevel>
            <TopLevel label="Solutions">
              <SolutionsPanels />
            </TopLevel>
            <TopLevelLink label="Docs" href={EXTERNAL.docs} />
            <TopLevel label="Resources">
              <ResourcesPanels />
            </TopLevel>
            <TopLevel label="Company">
              <CompanyPanels />
            </TopLevel>
            <TopLevelLink label="Blog" href="/blog" />
            <TopLevelLink label="Pricing" href="/pricing" />
          </ul>
        </nav>

        <nav className={styles.QuickLinks}>
          <ul>
            {socials.map(({ href, Icon, label }) => (
              <li key={label}>
                <a className={styles.QuickLinksIcon} href={href} aria-label={label} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            ))}
            <li>
              <Button href="/contact" variant="secondary" size="small">
                Book a demo
              </Button>
            </li>
            <li>
              <ButtonDropdown label="Sign in" items={REGION_ITEMS_SIGNIN} size="small" align="right" />
            </li>
          </ul>
        </nav>

        <button
          id="mobileNavTrigger"
          className={cn(styles.HamburgerButton, mobileOpen && styles.MobileNavTriggerActive)}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg width={40} height={40} viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path className="HamburgerButtonBar1" d="M12 14h16" stroke="#000" strokeWidth="1.5" />
            <path className="HamburgerButtonBar2" d="M12 20h16" stroke="#000" strokeWidth="1.5" />
            <path className="HamburgerButtonBar3" d="M12 26h16" stroke="#000" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <div id="mobileNav" className={cn(styles.MobileNav, mobileOpen && styles.MobileNavActive)}>
        <ul className={styles.MobileNavLinks}>
          <MobileGroup label="Product">
            {productPanels.map((panel) => (
              <div key={panel.title}>
                <div className={styles.DropdownProductHeader}>
                  <Link className={styles.DropdownProductHeaderLink} href={panel.href}>
                    <Text size={3} className={styles.DropdownProductTitle}>
                      {panel.title}
                    </Text>
                    <Text size={4} className={styles.DropdownProductDescription}>
                      {panel.description}
                    </Text>
                  </Link>
                </div>
                <ul className={styles.DropdownProductBodyLinks}>
                  {panel.links.map((l) => (
                    <li key={l.href}>
                      <Link className={styles.DropdownProductBodyLink} href={l.href}>
                        <Text as="span" size={3}>
                          {l.label}
                        </Text>
                        <ChevronLink className={styles.DropdownProductBodyLinkChevron} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </MobileGroup>
          <MobileGroup label="Solutions">
            {solutionsPanels.map((panel) => (
              <div key={panel.label}>
                <Text variant="label" className={styles.DropdownLabel}>
                  {panel.label}
                </Text>
                <ul className={styles.DropdownLinkList}>
                  {panel.links.map((l) => (
                    <DropdownLinkItem key={l.href} link={l} />
                  ))}
                </ul>
              </div>
            ))}
          </MobileGroup>
          <li>
            <a className={styles.MobileNavLinkButton} href={EXTERNAL.docs}>
              <Text as="span" size={3}>
                Docs
              </Text>
            </a>
          </li>
          <MobileGroup label="Resources">
            <ul className={styles.DropdownLinkList}>
              {resourcesLinks.map((l) => (
                <DropdownLinkItem key={l.href} link={l} />
              ))}
            </ul>
            <div className={cn(styles.DropdownPanel, styles.DropdownPanelAd)}>
              <Link className={cn(styles.DropdownPanelAdImage, styles.DropdownPanelAdResources)} href={resourcesAd.href}>
                <Text as="span" variant="heading" size={6} className={styles.DropdownPanelAdTitle}>
                  How {resourcesAd.title}
                </Text>
              </Link>
            </div>
          </MobileGroup>
          <MobileGroup label="Company">
            <ul className={styles.DropdownLinkList}>
              {companyLinks.map((l) => (
                <DropdownLinkItem key={l.href} link={l} />
              ))}
            </ul>
            <Link className={cn(styles.DropdownPanelAdImage, styles.DropdownPanelAdCareers)} href={companyAd.href}>
              <img className={styles.DropdownPanelAdImageElement} src={asset("_astro__header-careers.q9Hk8rsS_1RSkuD.webp")} width={280} height={312} alt="" />
              <Text as="span" variant="heading" size={6} className={styles.DropdownPanelAdTitle}>
                {companyAd.title}
              </Text>
            </Link>
          </MobileGroup>
          <li>
            <Link className={styles.MobileNavLinkButton} href="/blog">
              <Text as="span" size={3}>
                Blog
              </Text>
            </Link>
          </li>
          <li>
            <Link className={styles.MobileNavLinkButton} href="/pricing">
              <Text as="span" size={3}>
                Pricing
              </Text>
            </Link>
          </li>
        </ul>
        <footer>
          <ul className={styles.MobileNavSocials}>
            {socials.map(({ href, Icon, label }) => (
              <li key={label}>
                <a className={styles.QuickLinksIcon} href={href} aria-label={label}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
          <ul className={styles.MobileNavFooterLinks}>
            <li>
              <Button href="/contact" variant="secondary" size="full">
                Book a demo
              </Button>
            </li>
            <li>
              <ButtonDropdown label="Sign in" items={REGION_ITEMS_SIGNIN} size="full" align="left" />
            </li>
          </ul>
        </footer>
      </div>
    </header>
  );
}

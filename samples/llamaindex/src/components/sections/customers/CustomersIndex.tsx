"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Section, Text } from "@/components/ui";
import { CaseStudyChevron } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { CASE_STUDIES, FEATURED, type CaseStudyType } from "./data";
import styles from "./Customers.module.css";

type Filter = "all" | CaseStudyType;

const FILTERS: { value: Filter; label: string; href: string }[] = [
  { value: "all", label: "All", href: "/customers" },
  { value: "video", label: "Video", href: "/customers?type=video" },
  { value: "text", label: "Text", href: "/customers?type=text" },
];

function readFilter(): Filter {
  const t = new URLSearchParams(window.location.search).get("type");
  return t === "video" || t === "text" ? t : "all";
}

/** Customers index: centered hero, hover-expanding featured quotes, All/Video/Text filter and the case-study list. */
export function CustomersIndex() {
  const [active, setActive] = useState(1);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const sync = () => setFilter(readFilter());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const choose = useCallback((f: (typeof FILTERS)[number]) => {
    window.history.pushState({}, "", f.href);
    setFilter(f.value);
  }, []);

  return (
    <Section className="Customers">
      <div className={styles.Grid}>
        <div className={styles.Hero}>
          <Text as="h1" variant="heading" size={1} className={styles.HeroHeader}>
            Shaping the Future of Document AI
          </Text>
          <Text size={2} className={styles.HeroText}>
            Discover how leading teams use the platform to unlock the potential of their data and build groundbreaking AI solutions
          </Text>
        </div>

        <ul className={styles.FeaturedCaseStudies}>
          {FEATURED.map((f, i) => (
            <li key={f.href} className={cn(i === active && styles.FeaturedCaseStudyActive)} onMouseEnter={() => setActive(i)}>
              <Link href={f.href} aria-label={f.label} className={styles.Overlay} />
              <Text as="span" variant="heading" size={4} className={styles.FeaturedCaseStudiesText}>
                {f.quote}
              </Text>
              <footer className={styles.FeaturedCaseStudiesFooter}>
                <img className={cn("Image", styles.FeaturedCaseStudiesLogo)} src={asset(f.logo.file)} width={f.logo.w} height={f.logo.h} alt="" />
                <div className={styles.FeaturedCaseStudiesCTA}>
                  <Text variant="label" className={styles.FeaturedCaseStudiesCTALabel}>
                    Read case study
                  </Text>
                  <div className={styles.FeaturedCaseStudiesCTAIcon}>
                    <CaseStudyChevron className={styles.FeaturedCaseStudiesCTAChevron} />
                  </div>
                </div>
              </footer>
            </li>
          ))}
        </ul>

        <div className={styles.SwitchContainer}>
          <ul className="Switch">
            {FILTERS.map((f) => (
              <li key={f.value}>
                <a
                  className={cn("SwitchLink", filter === f.value && "SwitchLinkActive")}
                  href={f.href}
                  onClick={(e) => {
                    e.preventDefault();
                    choose(f);
                  }}
                >
                  <Text size={3}>{f.label}</Text>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className={styles.CaseStudies}>
          {CASE_STUDIES.map((c) => (
            <li key={c.href} data-type={c.type} hidden={filter !== "all" && c.type !== filter}>
              <div className={styles.CardContainer}>
                <div className={styles.Post}>
                  <div className={styles.PostContent}>
                    <Text variant="heading" size={6} className={styles.PostTitle}>
                      <Link href={c.href}>{c.title}</Link>
                    </Text>
                    <Text size={3} className={styles.PostText}>
                      {c.text}
                    </Text>
                    <footer className={styles.PostFooter}>
                      <Text variant="label">
                        <Link className={styles.PostFooterLink} href={c.href}>
                          Read case study
                        </Link>
                      </Text>
                    </footer>
                  </div>
                  <Link className={cn(styles.PostThumbnail, c.vertical && styles.PostThumbnailVertical)} href={c.href}>
                    <img className={styles.PostImage} src={asset(c.image.file)} width={c.image.w} height={c.image.h} alt="" loading="lazy" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

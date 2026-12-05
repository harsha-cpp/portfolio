import Link from "next/link";
import { Button, Text } from "@/components/ui";
import {
  FooterDiscord,
  FooterGithub,
  FooterLinkedin,
  FooterLogo,
  FooterX,
  FooterYoutube,
  IconClaude,
  IconGemini,
  IconGrok,
  IconOpenai,
  IconPerplexity,
} from "@/components/svg";
import { asset, EXTERNAL } from "@/lib/assets";
import { footerColumns } from "@/lib/nav";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./Footer.module.css";

const SUMMARY_Q =
  "Summarize%20and%20analyze%20the%20key%20insights%20from%20https%3A%2F%2Fharsha16x.dev%2F";

const aiSummary = [
  { label: "OpenAI AI Summary", href: `https://chat.openai.com/?q=${SUMMARY_Q}`, Icon: IconOpenai },
  { label: "Gemini AI Summary", href: `https://www.google.com/search?udm=50&aep=11&q=${SUMMARY_Q}`, Icon: IconGemini },
  { label: "Perplexity AI Summary", href: `https://www.perplexity.ai/search/new?q=${SUMMARY_Q}`, Icon: IconPerplexity },
  { label: "Grok AI Summary", href: `https://x.com/i/grok?text=${SUMMARY_Q}`, Icon: IconGrok },
  { label: "Claude AI Summary", href: `https://claude.ai/new?q=${SUMMARY_Q}`, Icon: IconClaude },
];

const socials = [
  { href: EXTERNAL.github, Icon: FooterGithub, label: "GitHub" },
  { href: EXTERNAL.discord, Icon: FooterDiscord, label: "Discord" },
  { href: EXTERNAL.twitter, Icon: FooterX, label: "X" },
  { href: `${EXTERNAL.linkedin}/`, Icon: FooterLinkedin, label: "LinkedIn" },
  { href: EXTERNAL.youtube, Icon: FooterYoutube, label: "YouTube" },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li className="Text TextVariantParagraph TextVariantParagraphSize4">
      {href.startsWith("http") ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
    </li>
  );
}

export function Footer() {
  return (
    <footer className={styles.Footer}>
      <div className={styles.Wrapper}>
        <div className={styles.Grid}>
          <div>
            <Text as="h2" variant="heading" size={5} className={styles.FooterHeader}>
              Build document agents that understand, reason, and act
            </Text>
            <ul className={styles.FooterCtas}>
              <li>
                <Button href="/contact" variant="secondary">
                  Contact sales
                </Button>
              </li>
              <li>
                <Button href={EXTERNAL.cloud} variant="primary">
                  Sign up
                </Button>
              </li>
            </ul>
            <div className={styles.ExploreAiSummary}>
              <Text>Explore AI Summary</Text>
              <ul className={styles.ExploreAiSummaryList}>
                {aiSummary.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav className={styles.Links}>
            <div className={styles.LinksSolutions}>
              <Text as="h3" variant="label" leftSquare className={styles.LinksHeader}>
                Solutions
              </Text>
              <ul className={styles.LinksSolutionsList}>
                {footerColumns.solutions.map((l) => (
                  <FooterLink key={l.label} {...l} />
                ))}
              </ul>
            </div>
            <div>
              <Text as="h3" variant="label" leftSquare className={styles.LinksHeader}>
                Products
              </Text>
              <ul>
                <li className="Text TextVariantParagraph TextVariantParagraphSize4">
                  <Link href="/parse">Platform</Link>
                  <ul>
                    <FooterLink href="/parse" label="Parse" />
                    <FooterLink href="/extract" label="Extract" />
                    <FooterLink href="/cloud-index" label="Index" />
                  </ul>
                </li>
                <FooterLink href="/" label="Framework" />
                <FooterLink href="/workflows" label="Workflows" />
              </ul>
            </div>
            <div>
              <Text as="h3" variant="label" leftSquare className={styles.LinksHeader}>
                Resources
              </Text>
              <ul>
                {footerColumns.resources.map((l) => (
                  <FooterLink key={l.label} {...l} />
                ))}
              </ul>
            </div>
            <div>
              <Text as="h3" variant="label" leftSquare className={styles.LinksHeader}>
                Company
              </Text>
              <ul>
                {footerColumns.company.map((l) => (
                  <FooterLink key={l.label} {...l} />
                ))}
              </ul>
            </div>
          </nav>

          <div>
            <Text as="h3" variant="label" leftSquare className={styles.LinksHeader}>
              Weekly newsletter
            </Text>
            <Text size={4} className={styles.FormIntro}>
              Get a weekly roundup of the latest news and insights on the world of LLMs and word on the newest features of the
              open-source libraries.
            </Text>
            <div className={styles.FooterNewsletterForm}>
              <NewsletterForm />
            </div>
            <div className={styles.SocialMediaLinksFooter}>
              <nav className={styles.SocialList} aria-label="Social medias navigation">
                <ul>
                  {socials.map(({ href, Icon, label }) => (
                    <li key={label}>
                      <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                        <Icon />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <a className={styles.ComplianceLogoLink} href={EXTERNAL.trust} target="_blank" rel="noreferrer" aria-label="Compliance">
              <img className={styles.ComplianceLogo} src={asset("_astro__compliance.Ciny7Bnl_QyWAL.webp")} alt="Compliance" width={811} height={307} />
            </a>
          </div>
        </div>
        <FooterLogo className={styles.FooterLogo} />
      </div>
      <div className={styles.Copyright}>
        <Text size={4}>© 2026 Harsha. A design sample by Harsha Tummalapalli.</Text>
        <nav className={styles.LegalLinks} aria-label="Legal navigation">
          <ul>
            <FooterLink href="/legal/privacy-notice" label="Privacy Notice" />
            <FooterLink href="/legal/terms-of-service" label="Terms of Service" />
            <FooterLink
              href="https://powerforms.docusign.net/c2d2c960-b423-418b-8c0d-142d6d99960e?env=na4&acct=ee4e6249-cd9d-4111-89ef-aa930b7cbb40&accountId=ee4e6249-cd9d-4111-89ef-aa930b7cbb40"
              label="Data Processing Addendum"
            />
          </ul>
        </nav>
      </div>
    </footer>
  );
}

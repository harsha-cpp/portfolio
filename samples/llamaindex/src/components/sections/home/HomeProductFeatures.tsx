"use client";

import { useState, type MouseEvent } from "react";
import { Button, Section, Text } from "@/components/ui";
import { CheckIcon, CopyIcon } from "@/components/svg";
import { asset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import styles from "./HomeProductFeatures.module.css";

const SLIDES = [
  {
    title: "Parse",
    text: "Industry-leading document parsing for 50+ unstructured file types — including support for embedded images, complex layouts, multi-page tables, and even handwritten notes.",
    image: "07766393ac8f2f199ac50a29f15d97082b17272d-1616x1360.png",
    h: 1360,
  },
  {
    title: "Extract",
    text: "Turn unstructured content into structured insights using schema-based, LLM-powered extraction agents — no training required",
    image: "b7ebaada9d83b4cafbbf6c444e228919d0421fdd-1616x1360.png",
    h: 1360,
  },
  {
    title: "Split",
    text: "Segment a document into logical sections based on natural-language descriptions.",
    image: "49944448015663611ad6304a56e98c6df1b4b041-1616x1524.png",
    h: 1524,
  },
  {
    title: "Classify",
    text: "Automatically categorize documents using natural-language rules.",
    image: "ce8f0021bcd5501acf0f29ac4c584c502ed5a754-1616x1494.png",
    h: 1494,
  },
  {
    title: "Index",
    text: "Enterprise-grade chunking and embedding pipeline. Built to deliver precision and relevance in every retrieval call for best-in-class RAG.",
    image: "0e1dbadf7d3a3c73a1bf607226e2576f56f56453-1616x1360.png",
    h: 1360,
  },
];

const LITEPARSE_HIGHLIGHTS = [
  { title: "Fully open-source", icon: "cb634992a0806df2993fbe258b3e227827679319-24x24.svg" },
  { title: "Fast local processing", icon: "7d57ede9654595003acf44b4355443c6b2eaca8c-24x24.svg" },
  { title: "All major formats", icon: "e8632ead38252580b56afbb24f4fdbf899407741-24x24.svg" },
  { title: "Bounding box output", icon: "e8af7df0a226bba619ed9aba4e50acdde7296dda-25x25.svg" },
];

const COMMAND = "npm install liteparse";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  return (
    <button type="button" className={cn(styles.CodeBlockCopyButton, copied && styles.CodeBlockCopyButtonCopied)} onClick={onCopy} aria-label="Copy">
      <CopyIcon className={styles.CodeBlockCopyIcon} />
      <CheckIcon className={styles.CodeBlockCheckIcon} />
    </button>
  );
}

export function HomeProductFeatures() {
  const [active, setActive] = useState(0);
  const select = (i: number) => (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setActive(i);
  };

  return (
    <Section className={styles.HomeProductFeatures}>
      <div className={styles.Grid}>
        {/* 01 — Parse */}
        <div className={styles.FeatureGrid}>
          <div className={styles.SlidesImages}>
            {SLIDES.map((s, i) => (
              <img
                key={s.title}
                className={cn("Image", styles.SlideImage, i === active && styles.SlideImageActive)}
                src={asset(s.image)}
                width={1616}
                height={s.h}
                alt=""
              />
            ))}
          </div>
          <div className={styles.Feature}>
            <div className={styles.FeatureTitle}>
              <Text variant="label" leftSquare className={styles.FeatureLabel}>
                01
              </Text>
              <Text variant="heading" size={3}>
                Parse
              </Text>
              <div className={styles.FeatureSubtitle}>
                <Text size={3}>
                  Parse powers enterprise-grade document automation with industry-best parsing, extraction, indexing, and retrieval —
                  optimized for accuracy, configurability, and scalability.
                </Text>
              </div>
              <ul className={styles.FeatureButtons}>
                <li>
                  <Button href="https://harsha16x.dev/#interfaces" variant="secondary">
                    Learn more
                  </Button>
                </li>
                <li>
                  <Button href="/contact">Book a demo</Button>
                </li>
              </ul>
            </div>
            <div className={styles.FeatureContent}>
              <div>
                {SLIDES.map((s, i) => (
                  <details key={s.title} className={cn(styles.SlidesTrigger, i === active && styles.SlidesTriggerActive)} open={i === active}>
                    <summary onClick={select(i)}>
                      <Text as="h3" size={1} className={styles.SlideTitle}>
                        <span>{s.title}</span>
                      </Text>
                    </summary>
                    <div className={styles.HighlightText}>
                      <Text size={3}>{s.text}</Text>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 02 — LiteParse */}
        <div className={styles.FeatureGrid}>
          <div className={styles.FeatureCommandLine}>
            <Text size={1} className={styles.FeatureCommandLineText}>
              {COMMAND}
            </Text>
            <CopyButton text={COMMAND} />
          </div>
          <img
            className={cn("Image", styles.FeatureImage)}
            src={asset("576093daea8bc419c6a9b8922ceca39241cdc52d-1816x1440.png")}
            width={1816}
            height={1440}
            alt=""
          />
          <div className={styles.Feature}>
            <div className={styles.FeatureTitle}>
              <Text variant="label" leftSquare className={styles.FeatureLabel}>
                02
              </Text>
              <Text variant="heading" size={3}>
                LiteParse
              </Text>
              <div className={styles.FeatureSubtitle}>
                <Text size={1}>
                  <strong>Parse Any Document. Locally. Fast.</strong>
                </Text>
                <Text size={3}>
                  Open-source document parsing from the team behind Parse. Parsed text from PDFs, Office docs, and images — no cloud, no
                  LLM tokens, no limits.
                </Text>
              </div>
              <ul className={styles.FeatureButtons}>
                <li>
                  <Button href="https://github.com/harsha-cpp" variant="secondary">
                    View on GitHub
                  </Button>
                </li>
                <li>
                  <Button href="/liteparse">Learn more</Button>
                </li>
              </ul>
            </div>
            <div className={styles.FeatureContent}>
              <div>
                {LITEPARSE_HIGHLIGHTS.map((h) => (
                  <div key={h.title} className={styles.Highlight}>
                    <Text as="h3" size={1} className={styles.HighlightTitle}>
                      <div className={styles.HighlightIcon}>
                        <img className="Image" src={asset(h.icon)} width={24} height={24} alt="" />
                      </div>
                      {h.title}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import type { CaseStudyPost, CaseStudyTheme } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import { DoubleArrow } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { RollingStat } from "@/components/ui/RollingStat";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";

const EASE = [0.45, 0, 0.55, 1] as const;
const INTERVAL = 10_000;

const THEMES: Record<CaseStudyTheme, { bg: string; statsText: string; statsMuted: string; shape: string; invert: boolean }> = {
  apple: { bg: "bg-apple", statsText: "text-white", statsMuted: "text-white/60", shape: "/media/green-animated-684x652.svg", invert: true },
  cobalt: { bg: "bg-cobalt", statsText: "text-white", statsMuted: "text-white/60", shape: "/media/blue-animated-696x539.svg", invert: true },
  grape: { bg: "bg-grape", statsText: "text-white", statsMuted: "text-white/60", shape: "/media/purple-animated-696x539.svg", invert: true },
  night: { bg: "bg-night", statsText: "text-white", statsMuted: "text-white/60", shape: "/media/black-animated-696x539.svg", invert: true },
  "slate-40": { bg: "bg-slate-40", statsText: "text-night", statsMuted: "text-night/60", shape: "/media/white-animated-696x539.svg", invert: false },
};

function themeOf(post: CaseStudyPost, fallback: CaseStudyTheme = "night"): CaseStudyTheme {
  return post.theme && THEMES[post.theme] ? post.theme : fallback;
}

/* Tab strip — the black bar sweeps across the active tab for the full interval. */
function TabBar({
  posts,
  activeIndex,
  isInView,
  onChange,
}: {
  posts: CaseStudyPost[];
  activeIndex: number;
  isInView: boolean;
  onChange: (i: number) => void;
}) {
  return (
    <div className="ring-slate-80 divide-slate-80 mb-6 flex divide-x ring-1 ring-inset">
      {posts.map((post, i) => {
        const active = i === activeIndex;
        const run = active && isInView;
        return (
          <button
            key={post.slug}
            onClick={() => onChange(i)}
            className="relative flex flex-1 cursor-pointer items-center justify-between overflow-hidden px-9 py-6"
          >
            <motion.div
              key={`tab-${post.slug}-${active}`}
              className="absolute inset-y-0 left-0 bg-night"
              initial={{ width: "0%" }}
              animate={{ width: run ? "100%" : "0%" }}
              transition={{ duration: run ? INTERVAL / 1000 : 0.3, ease: active ? "linear" : EASE }}
            />
            <span
              className="text-mono relative z-10 text-center text-white uppercase mix-blend-difference"
              dangerouslySetInnerHTML={{ __html: post.company }}
            />
          </button>
        );
      })}
    </div>
  );
}

function StatPanel({ post, isActive }: { post: CaseStudyPost; isActive: boolean }) {
  const t = THEMES[themeOf(post)];
  return (
    <motion.div
      key={post.slug}
      className="flex h-full flex-col justify-between max-md:gap-y-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {post.logo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Image
            src={post.logo}
            alt={post.company}
            width={125}
            height={28}
            unoptimized
            className={cn("max-md:max-h-5 max-md:w-auto", t.invert && "invert")}
          />
        </motion.div>
      )}
      {post.stat_label && post.stat_value && (
        <div>
          <motion.p
            className={cn("text-label-14", t.statsMuted)}
            initial={{ opacity: 0, x: -20 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
            dangerouslySetInnerHTML={{ __html: post.stat_label }}
          />
          <RollingStat
            stat={post.stat_value}
            className={cn("text-stat leading-none font-medium tracking-[-0.03em]", t.statsText)}
            startInView
          />
        </div>
      )}
    </motion.div>
  );
}

function CopyPanel({ post, readCaseStudy, isActive }: { post: CaseStudyPost; readCaseStudy: string; isActive: boolean }) {
  return (
    <motion.div
      key={post.slug}
      className="flex h-full flex-col justify-between gap-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6 md:space-y-4">
        <motion.p
          className="text-night text-quote max-w-[546px] font-sans leading-[1.2] font-medium tracking-[-0.01em]"
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          dangerouslySetInnerHTML={{ __html: post.description }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.2 }}
          className="md:pt-5"
        >
          <TextLink label={readCaseStudy} href={`/customers/${post.slug}/`} />
        </motion.div>
      </div>
      {post.solutions?.length > 0 && (
        <div className="flex flex-col items-start gap-3">
          {post.solutions.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, x: -8 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.45, delay: 0.35 + 0.06 * i, ease: EASE }}
            >
              <Tag label={s} theme="cloud" />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export function CaseStudies({
  posts,
  label = "Case Studies",
  heading = "How teams run database change and access with production-grade controls",
  readCaseStudy = "Read case study",
}: {
  posts: CaseStudyPost[];
  label?: string;
  heading?: string;
  readCaseStudy?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [activeIndex, setActiveIndex] = useState(0);
  const timer = useRef<number | null>(null);

  // Auto-advance while visible.
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    if (!isInView || posts.length <= 1) return;
    timer.current = window.setTimeout(() => setActiveIndex((i) => (i + 1) % posts.length), INTERVAL);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [activeIndex, isInView, posts.length]);

  const post = posts[activeIndex];
  if (!post) return null;
  const theme = THEMES[themeOf(post)];

  return (
    <div ref={ref} className="flex flex-col gap-y-10 md:gap-y-20">
      <div className="lg:pl-[54px]">
        <Label label={label} theme="blackcurrant" />
        <h2 className="text-heading-4 text-night mt-5 max-w-[661px] md:mt-6" dangerouslySetInnerHTML={{ __html: heading }} />
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        <TabBar posts={posts} activeIndex={activeIndex} isInView={isInView} onChange={setActiveIndex} />
        <div className="border-slate-80 flex overflow-hidden border md:h-[539px]">
          <div
            className={cn(
              "relative isolate flex flex-1 flex-col justify-between overflow-hidden p-9 pb-2.5",
              theme.bg,
              theme.statsText,
            )}
          >
            <Image
              src={theme.shape}
              alt=""
              width={696}
              height={539}
              unoptimized
              className="absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-none"
            />
            <AnimatePresence mode="wait">
              <StatPanel key={post.slug} post={post} isActive />
            </AnimatePresence>
          </div>
          <div className="flex flex-1 flex-col justify-between p-9">
            <AnimatePresence mode="wait">
              <CopyPanel key={post.slug} post={post} readCaseStudy={readCaseStudy} isActive />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile: prev/next bar + cross-fading slide */}
      <div className="md:hidden">
        <div className="border-slate-80 flex items-center justify-between border p-5">
          <button
            type="button"
            aria-label="Previous case study"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className={cn(
              "group flex items-center justify-center",
              activeIndex === 0 ? "cursor-not-allowed opacity-30" : "cursor-pointer",
            )}
          >
            <DoubleArrow className="size-3.5 rotate-90" />
          </button>
          <p className="text-mono text-night text-center uppercase" dangerouslySetInnerHTML={{ __html: post.company }} />
          <button
            type="button"
            aria-label="Next case study"
            disabled={activeIndex === posts.length - 1}
            onClick={() => setActiveIndex((i) => Math.min(posts.length - 1, i + 1))}
            className={cn(
              "group flex items-center justify-center",
              activeIndex === posts.length - 1 ? "cursor-not-allowed opacity-30" : "cursor-pointer",
            )}
          >
            <DoubleArrow className="size-3.5 -rotate-90" />
          </button>
        </div>
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={post.slug}
              aria-label={`${activeIndex + 1} / ${posts.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className={cn("relative isolate flex flex-col gap-y-10 overflow-hidden p-6", theme.bg, theme.statsText)}>
                <Image
                  src={theme.shape}
                  alt=""
                  width={696}
                  height={539}
                  unoptimized
                  className="absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-none"
                />
                <StatPanel post={post} isActive />
              </div>
              <div className="border-slate-80 border p-5">
                <CopyPanel post={post} readCaseStudy={readCaseStudy} isActive />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

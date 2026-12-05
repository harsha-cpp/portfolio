"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { STAGE_THEME, type FeatureItem, type FeatureTab } from "@/lib/content/home";
import { brify, cn, stripTags } from "@/lib/utils";
import { Asset } from "@/components/ui/Asset";
import { DoubleArrow } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { TextLink } from "@/components/ui/TextLink";

function TabButton({
  tab,
  isActive,
  onClick,
  tabPanelId,
}: {
  tab: FeatureTab;
  isActive: boolean;
  onClick: () => void;
  tabPanelId: string;
}) {
  return (
    <button
      id={`tab-${tab.id}`}
      role="tab"
      aria-selected={isActive}
      aria-controls={tabPanelId}
      tabIndex={isActive ? 0 : -1}
      onClick={onClick}
      className="group relative flex flex-1 cursor-pointer items-center justify-between overflow-hidden p-2 transition-colors outline-none focus-visible:ring-cobalt text-left focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <div
        className={cn(
          "ease-motion relative z-10 flex w-full items-center justify-between rounded px-2 py-1.5 transition-colors duration-300",
          isActive ? "bg-slate-20" : "group-hover:bg-slate-20/50 bg-transparent",
        )}
      >
        <div className="flex items-center gap-3 xl:gap-x-[25px]">
          <div className="flex size-5 shrink-0 items-center justify-center xl:size-9">
            <Image
              src={tab.menuIcon.src}
              alt={tab.menuIcon.alt}
              width={24}
              height={24}
              unoptimized
              draggable={false}
              className="ease-motion transition-opacity duration-200 size-6"
            />
          </div>
          <span
            className="lg:text-body-18 text-body-16 text-night tracking-[-0.03em]!"
            dangerouslySetInnerHTML={{ __html: tab.label }}
          />
        </div>
        <div
          className={cn(
            "ease-motion -rotate-90 transition-opacity duration-200 group-hover:opacity-100",
            isActive ? "opacity-100" : "opacity-0",
          )}
        >
          <DoubleArrow className="text-night size-3.5" />
        </div>
      </div>
    </button>
  );
}

function FeatureListItem({
  feature,
  index,
  isActive,
  stage,
  onClick,
}: {
  feature: FeatureItem;
  index: number;
  isActive: boolean;
  stage: FeatureTab["content"]["stage"];
  onClick: () => void;
}) {
  const theme = STAGE_THEME[stage];
  return (
    <div className="feature-list-item" style={{ "--item-index": index } as React.CSSProperties}>
      <button onClick={onClick} className="group flex w-full cursor-pointer items-stretch gap-3 text-left">
        <div
          className={cn(
            "ease-motion size-9 shrink-0 overflow-hidden rounded-sm transition-colors duration-500",
            isActive ? theme.active : `bg-night-50 ${theme.hover}`,
          )}
        >
          <Image
            src={feature.icon.src}
            alt={feature.icon.alt}
            width={28}
            height={28}
            unoptimized
            draggable={false}
            className="ease-motion transition-opacity duration-200 h-full w-full"
          />
        </div>
        <div className="border-slate-80 flex flex-1 items-center justify-between border-b">
          <span className="md:text-body-16 text-night text-[0.875rem] tracking-[-0.01em]!">{feature.label}</span>
          <div
            className={cn(
              "ease-motion transition-[transform,opacity] duration-500",
              isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
            )}
          >
            <DoubleArrow className="text-night size-3.5 -rotate-90" />
          </div>
        </div>
      </button>
    </div>
  );
}

function FeatureContent({
  content,
  activeFeatureIndex,
  onFeatureClick,
}: {
  content: FeatureTab["content"];
  activeFeatureIndex: number;
  onFeatureClick: (i: number) => void;
}) {
  const heading = brify(content.heading);
  const plain = stripTags(content.heading);
  const ariaLabel = `${content.link.label}: ${plain}`;
  return (
    <div className="flex h-full flex-col justify-between gap-y-10 md:p-6 lg:pt-12 lg:pr-0 lg:pb-[54px] lg:pl-[54px]">
      <div className="flex max-w-[460px] flex-col gap-6">
        <div className="feature-category">
          <Label label={content.category} theme={STAGE_THEME[content.stage].label} />
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-heading-5 text-night feature-heading" dangerouslySetInnerHTML={{ __html: heading }} />
          <p className="text-body-18 text-night-25 feature-body" dangerouslySetInnerHTML={{ __html: content.content }} />
          <div className="feature-link pt-2">
            <TextLink label={content.link.label} href={content.link.href} ariaLabel={ariaLabel}>
              <span aria-hidden="true" className="sr-only">
                {ariaLabel}
              </span>
            </TextLink>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 md:w-60">
        {content.features.map((f, i) => (
          <FeatureListItem
            key={f.id}
            feature={f}
            index={i}
            isActive={activeFeatureIndex === i}
            stage={content.stage}
            onClick={() => onFeatureClick(i)}
          />
        ))}
      </div>
    </div>
  );
}

function FeatureVisual({ tab, activeFeatureIndex, isActive }: { tab: FeatureTab; activeFeatureIndex: number; isActive: boolean }) {
  const feature = tab.content.features[activeFeatureIndex];
  return (
    <div className="absolute inset-0">
      <Asset key={String(isActive)} {...tab.content.backgroundAsset} className="absolute inset-0 h-full w-full" />
      {feature?.asset && (
        <div key={`${feature.id}-${isActive}`} className="ease-motion-extra absolute inset-0 duration-700">
          <Asset {...feature.asset} className="absolute inset-0 h-full w-full" />
        </div>
      )}
    </div>
  );
}

/** Three-way solution switcher; each tab has its own list of Rive demos. */
export function FeatureTabs({ heading, tabs }: { heading?: string; tabs: FeatureTab[] }) {
  const id = useId();
  const [tabIndex, setTabIndex] = useState(0);
  const [featureByTab, setFeatureByTab] = useState<Record<string, number>>({});
  const panelId = `tabpanel-${id}`;
  const activeTab = tabs[tabIndex];
  const featureIndex = (tabId: string) => featureByTab[tabId] ?? 0;

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let next: number;
    switch (e.key) {
      case "ArrowLeft":
        next = tabIndex === 0 ? tabs.length - 1 : tabIndex - 1;
        break;
      case "ArrowRight":
        next = tabIndex === tabs.length - 1 ? 0 : tabIndex + 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    setTabIndex(next);
    const buttons = e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]');
    buttons[next]?.focus();
  };

  return (
    <div>
      {heading && (
        <div className="mb-8 md:mb-24 md:pl-[54px]">
          <h2 className="text-heading-4-sm text-night max-w-[54.8125rem]" dangerouslySetInnerHTML={{ __html: heading }} />
        </div>
      )}
      <div className="flex flex-col gap-y-10 md:gap-y-[54px]">
        <div
          role="tablist"
          tabIndex={0}
          aria-label="Feature categories"
          className="divide-slate-80 border-slate-80 hidden divide-x border md:flex"
          onKeyDown={onKeyDown}
        >
          {tabs.map((tab, i) => (
            <TabButton key={tab.id} tab={tab} isActive={i === tabIndex} onClick={() => setTabIndex(i)} tabPanelId={panelId} />
          ))}
        </div>
        <div className="flex flex-col gap-y-14 [--tab-animate:0] md:[--tab-animate:1]">
          {tabs.map((tab, i) => {
            const isActive = i === tabIndex;
            const fi = featureIndex(tab.id);
            return (
              <div
                key={tab.id}
                {...(isActive ? { id: panelId, role: "tabpanel", "aria-labelledby": `tab-${activeTab.id}`, tabIndex: 0 } : {})}
                className={cn(
                  "feature-tab-panel md:border-slate-80 focus-visible:ring-cobalt flex gap-y-8 outline-none focus-visible:ring-2 focus-visible:ring-inset max-md:flex-col-reverse md:overflow-hidden md:border",
                  !isActive && "md:hidden",
                )}
              >
                <div className="flex flex-1">
                  <FeatureContent
                    content={tab.content}
                    activeFeatureIndex={fi}
                    onFeatureClick={(n) => setFeatureByTab((s) => ({ ...s, [tab.id]: n }))}
                  />
                </div>
                <div className="flex-1 max-md:order-first max-md:-mx-5 md:max-w-[50%] md:self-center lg:max-w-[684px]">
                  <div className="relative aspect-684/596 h-full w-full overflow-hidden">
                    <div className="absolute inset-0">
                      <FeatureVisual tab={tab} activeFeatureIndex={fi} isActive={isActive} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

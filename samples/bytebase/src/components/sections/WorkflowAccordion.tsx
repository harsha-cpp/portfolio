"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCT_STAGE, type HoverTab, type WorkflowItem } from "@/lib/content/product";
import { cn } from "@/lib/utils";
import { AccessStageIcon, ChangeStageIcon } from "@/components/svg/extra";
import { Asset, type AssetSpec } from "@/components/ui/Asset";
import { DoubleArrow } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { TextLink } from "@/components/ui/TextLink";

const STAGE_ICON = { change: ChangeStageIcon, access: AccessStageIcon };

function HoverTabItem({ tab }: { tab: HoverTab }) {
  return (
    <button type="button" className="group border-slate-80 cursor-default border-b py-3 text-left">
      <div className="flex flex-col gap-1">
        <div className="text-body-16 text-night flex items-center gap-2 font-medium tracking-[-0.16px]">
          {tab.title}
          {tab.badge && (
            <div className="bg-slate-20 flex h-[21px] items-center justify-center self-center rounded-[3px] px-2 max-md:hidden">
              <p className="text-night font-mono text-[0.625rem] leading-[1.7] font-bold tracking-[0.08em] uppercase">{tab.badge}</p>
            </div>
          )}
        </div>
        <div className="text-body-14 text-night-25 grid transition-[grid-template-rows,opacity] duration-500 ease-out grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <p className="overflow-hidden">{tab.description}</p>
        </div>
      </div>
    </button>
  );
}

function Panel({ item, backgroundAsset }: { item: WorkflowItem; backgroundAsset?: AssetSpec }) {
  const stage = PRODUCT_STAGE[item.stage];
  const asset: AssetSpec =
    item.asset.type === "rive"
      ? { ...item.asset, rive: { ...item.asset.rive, forceRender: true, inViewThreshold: 0 } }
      : item.asset;
  return (
    <div className="flex min-h-[588px]">
      <div className="max-md-large:flex-col flex flex-1 justify-between">
        <div className="md-large:max-w-[50%] flex w-full shrink-0 flex-col justify-between gap-y-10 pt-5 pb-12 md:px-6 lg:max-w-[565px] lg:pr-0 xl:pl-12">
          <div className="flex flex-col gap-y-5 md:gap-y-7">
            <Label label={item.label} theme={stage.label} />
            <div className="space-y-4">
              <h3 className="text-heading-5" dangerouslySetInnerHTML={{ __html: item.heading }} />
              <p className="text-body-18 text-night-25" dangerouslySetInnerHTML={{ __html: item.content }} />
              <TextLink label={item.link.label} href={item.link.href} className="pt-2" />
            </div>
          </div>
          {item.hoverTabs && (
            <div className="flex w-full flex-col gap-3 md:max-w-[263px]">
              {item.hoverTabs.map((t) => (
                <HoverTabItem key={t.title} tab={t} />
              ))}
            </div>
          )}
        </div>
        <div
          className={cn(
            "max-md-large:-mx-5 md-large:w-full relative flex aspect-684/652 w-[calc(100%+2.5rem)] max-w-[calc(100%+2.5rem)] flex-1 items-center justify-center overflow-hidden lg:max-w-[684px]",
            stage.media,
          )}
        >
          {backgroundAsset && <Asset {...backgroundAsset} className="absolute inset-0 size-full object-cover" />}
          <Asset {...asset} className="size-full object-cover" />
        </div>
      </div>
    </div>
  );
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
  backgroundAsset,
}: {
  item: WorkflowItem;
  isOpen: boolean;
  onToggle: () => void;
  backgroundAsset?: AssetSpec;
}) {
  const stage = PRODUCT_STAGE[item.stage];
  const StageIcon = STAGE_ICON[stage.icon];
  const headerId = `accordion-header-${item.id}`;
  const panelId = `accordion-panel-${item.id}`;
  return (
    <div className={cn("border-slate-80 flex overflow-hidden border border-b-0 last:border-b")}>
      <button
        type="button"
        className="flex w-16 shrink-0 cursor-pointer items-start justify-center border-r border-slate-100 max-xl:hidden"
        onClick={onToggle}
        aria-label={`Toggle ${item.label}`}
        tabIndex={-1}
      >
        <div
          className={cn(
            "flex size-16 items-center justify-center overflow-hidden transition-colors duration-500",
            isOpen ? stage.railOpen : "bg-slate-20 text-slate-100",
          )}
        >
          <StageIcon width={32} height={32} />
        </div>
      </button>
      <div className="flex flex-1 flex-col">
        <button
          id={headerId}
          onClick={onToggle}
          className="flex h-16 shrink-0 cursor-pointer items-center justify-between overflow-hidden pr-2 pl-6 xl:pl-12"
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span className={cn("transition-opacity duration-300", isOpen ? "opacity-0" : "opacity-100")}>
            <Label label={item.label} theme={stage.label} />
          </span>
          <div className="bg-slate-20 flex size-12 items-center justify-center rounded">
            <DoubleArrow className="text-night size-3.5" />
          </div>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <Panel item={item} backgroundAsset={backgroundAsset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Stacked, all-open-by-default accordion of workflow stages with a coloured icon rail. */
export function WorkflowAccordion({
  items,
  backgroundAsset,
  defaultOpenIndexes,
}: {
  items: WorkflowItem[];
  backgroundAsset?: AssetSpec;
  defaultOpenIndexes?: number[];
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpenIndexes ?? items.map((_, i) => i)));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <>
      <div className="md-large:hidden flex flex-col gap-10">
        {items.map((item) => (
          <div key={item.id} className="border-slate-80 border-b">
            <Panel item={item} backgroundAsset={backgroundAsset} />
          </div>
        ))}
      </div>
      <div className="md-large:flex hidden flex-col">
        {items.map((item, i) => (
          <AccordionItem
            key={item.id}
            item={item}
            isOpen={open.has(i)}
            onToggle={() => toggle(i)}
            backgroundAsset={backgroundAsset}
          />
        ))}
      </div>
    </>
  );
}

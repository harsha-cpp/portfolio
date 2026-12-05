"use client";

import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useInView } from "motion/react";
import {
  Alignment,
  EventType,
  Fit,
  Layout,
  RuntimeLoader,
  decodeFont,
  decodeImage,
  useRive,
  type Rive as RiveInstance,
} from "@rive-app/react-canvas";
import { cn } from "@/lib/utils";

RuntimeLoader.setWasmUrl("/rive.wasm");

export type RiveFit = "Cover" | "Contain" | "Fill" | "FitWidth" | "FitHeight" | "None" | "ScaleDown";
export type RiveAlignment =
  | "Center"
  | "TopLeft"
  | "TopCenter"
  | "TopRight"
  | "CenterLeft"
  | "CenterRight"
  | "BottomLeft"
  | "BottomCenter"
  | "BottomRight";

export interface RiveInputRef {
  inputName: string;
  stateMachineName?: string;
}
export interface RiveBooleanInput extends RiveInputRef {
  value: boolean;
}
export interface RiveNumberInput {
  path: string;
  value?: number;
  /** Receives a getter for the live property value once the view model is bound. */
  onBind?: (getValue: () => number) => void;
}
export interface RiveReferencedAsset {
  assetName: string;
  assetType: "image" | "font";
  imageAsset?: string;
  fontAsset?: string;
}

export interface RiveProps {
  src: string;
  stateMachines?: string[];
  autoBind?: boolean;
  className?: string;
  fit?: RiveFit;
  alignment?: RiveAlignment;
  aspectRatio?: string;
  hidePauseButton?: boolean;
  autoPlay?: boolean;
  forceRender?: boolean;
  isPlaying?: boolean;
  maxWidth?: number;
  referencedAssets?: RiveReferencedAsset[];
  inViewThreshold?: number;
  onLoad?: () => void;
  booleanInput?: RiveBooleanInput;
  booleanInputs?: RiveBooleanInput[];
  triggerInput?: RiveInputRef;
  viewModelNumberInput?: RiveNumberInput;
  events?: string[];
}

const FIT: Record<RiveFit, Fit> = {
  Cover: Fit.Cover,
  Contain: Fit.Contain,
  Fill: Fit.Fill,
  FitWidth: Fit.FitWidth,
  FitHeight: Fit.FitHeight,
  None: Fit.None,
  ScaleDown: Fit.ScaleDown,
};
const ALIGN: Record<RiveAlignment, Alignment> = {
  Center: Alignment.Center,
  TopLeft: Alignment.TopLeft,
  TopCenter: Alignment.TopCenter,
  TopRight: Alignment.TopRight,
  CenterLeft: Alignment.CenterLeft,
  CenterRight: Alignment.CenterRight,
  BottomLeft: Alignment.BottomLeft,
  BottomCenter: Alignment.BottomCenter,
  BottomRight: Alignment.BottomRight,
};

const DEFAULT_STATE_MACHINES = ["State Machine 1"];
const bufferCache = new Map<string, ArrayBuffer | Promise<ArrayBuffer>>();

interface CanvasProps {
  riveData: ArrayBuffer;
  isInView: boolean;
  isPlaying: boolean;
  autoBind: boolean;
  stateMachines: string[];
  fit: RiveFit;
  alignment: RiveAlignment;
  referencedAssets?: RiveReferencedAsset[];
  onLoad?: () => void;
  booleanInput?: RiveBooleanInput;
  booleanInputs?: RiveBooleanInput[];
  triggerInput?: RiveInputRef;
  viewModelNumberInput?: RiveNumberInput;
  events?: string[];
  onEventsFired?: (name: string) => void;
}

const RiveCanvas = memo(function RiveCanvas({
  riveData,
  isInView,
  isPlaying,
  autoBind,
  stateMachines,
  fit,
  alignment,
  referencedAssets,
  onLoad,
  booleanInput,
  booleanInputs,
  triggerInput,
  viewModelNumberInput,
  events,
  onEventsFired,
}: CanvasProps) {
  const pausedRef = useRef(false);
  const numberPropRef = useRef<{ value: number } | null>(null);

  const assetLoader =
    referencedAssets && referencedAssets.length > 0
      ? (asset: { name: string; isImage: boolean; isFont: boolean; setRenderImage: (i: unknown) => void; setFont: (f: unknown) => void }) => {
          const ref = referencedAssets.find((a) => a.assetName === asset.name);
          if (!ref) return false;
          if (asset.isImage && ref.assetType === "image" && ref.imageAsset) {
            const url = ref.imageAsset;
            (async () => {
              try {
                const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
                const img = await decodeImage(new Uint8Array(await res.arrayBuffer()));
                asset.setRenderImage(img);
                img.unref();
              } catch (e) {
                console.error("Error loading Rive image asset:", e);
              }
            })();
            return true;
          }
          if (asset.isFont && ref.assetType === "font" && ref.fontAsset) {
            const url = ref.fontAsset;
            (async () => {
              try {
                const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
                const font = await decodeFont(new Uint8Array(await res.arrayBuffer()));
                asset.setFont(font);
                font.unref();
              } catch (e) {
                console.error("Error loading Rive font asset:", e);
              }
            })();
            return true;
          }
          return false;
        }
      : undefined;

  const { rive, RiveComponent } = useRive(
    {
      buffer: riveData,
      layout: new Layout({ fit: FIT[fit], alignment: ALIGN[alignment] }),
      autoplay: true,
      stateMachines: stateMachines.length > 0 ? stateMachines : undefined,
      isTouchScrollEnabled: true,
      autoBind,
      onLoad,
      // The typed signature is narrower than the runtime one; cast keeps the loader optional.
      assetLoader: assetLoader as unknown as undefined,
    },
    { useOffscreenRenderer: true, shouldResizeCanvasToContainer: true },
  );

  // Rive → React events (used by the Before/After slider for cursor feedback).
  useEffect(() => {
    if (!rive || !events?.length) return;
    const handler = (e: { data?: unknown }) => {
      const name = (e?.data as { name?: string } | undefined)?.name;
      if (name && events.includes(name)) onEventsFired?.(name);
    };
    rive.on(EventType.RiveEvent, handler);
    return () => rive.off(EventType.RiveEvent, handler);
  }, [rive, events, onEventsFired]);

  useEffect(() => {
    if (!rive || !booleanInput?.inputName) return;
    const input = rive
      .stateMachineInputs(booleanInput.stateMachineName ?? "State Machine 1")
      ?.find((i) => i.name === booleanInput.inputName);
    if (input) input.value = booleanInput.value;
  }, [rive, booleanInput]);

  useEffect(() => {
    if (!rive || !booleanInputs?.length) return;
    for (const b of booleanInputs) {
      const input = rive.stateMachineInputs(b.stateMachineName ?? "State Machine 1")?.find((i) => i.name === b.inputName);
      if (input) input.value = b.value;
    }
  }, [rive, booleanInputs]);

  const numberPath = viewModelNumberInput?.path;
  const onBind = viewModelNumberInput?.onBind;
  useEffect(() => {
    if (!rive || !numberPath) return;
    const vmi = rive.viewModelInstance;
    if (!vmi) return;
    const prop = vmi.number(numberPath);
    if (!prop) return;
    numberPropRef.current = prop;
    onBind?.(() => prop.value);
    return () => {
      numberPropRef.current = null;
    };
  }, [rive, numberPath, onBind]);

  const numberValue = viewModelNumberInput?.value;
  useEffect(() => {
    if (numberPropRef.current && numberValue !== undefined) numberPropRef.current.value = numberValue;
  }, [numberValue]);

  useEffect(() => {
    if (!rive || !triggerInput?.inputName) return;
    const input = rive
      .stateMachineInputs(triggerInput.stateMachineName ?? "State Machine 1")
      ?.find((i) => i.name === triggerInput.inputName);
    input?.fire();
  }, [rive, triggerInput?.inputName, triggerInput?.stateMachineName]);

  // Play only while visible.
  useEffect(() => {
    if (!rive) return;
    const shouldPause = !(isInView && isPlaying);
    if (shouldPause && !pausedRef.current) {
      pausedRef.current = true;
      rive.pause();
    } else if (!shouldPause && pausedRef.current) {
      pausedRef.current = false;
      if (stateMachines.length > 0) rive.play(stateMachines);
      else rive.play();
    }
  }, [rive, isInView, isPlaying, stateMachines]);

  return RiveComponent ? <RiveComponent className="relative z-10 h-full w-full" /> : null;
});

function PauseButton({ isPlaying, onClick }: { isPlaying: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute right-4 bottom-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70"
      aria-label={isPlaying ? "Pause animation" : "Play animation"}
    >
      {isPlaying ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path
            fillRule="evenodd"
            d="M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0A.75.75 0 0115 4.5h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75V5.25z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path
            fillRule="evenodd"
            d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
}

/**
 * Lazy Rive player. The `.riv` bytes are fetched (and cached) only once the
 * wrapper scrolls into view, then handed to the runtime; playback pauses
 * whenever the element leaves the viewport.
 */
export const Rive = memo(function Rive({
  src,
  stateMachines = DEFAULT_STATE_MACHINES,
  autoBind = false,
  className,
  fit = "Cover",
  alignment = "Center",
  aspectRatio,
  hidePauseButton = true,
  autoPlay = true,
  forceRender = false,
  isPlaying,
  maxWidth,
  referencedAssets,
  inViewThreshold = 0.35,
  onLoad,
  booleanInput,
  booleanInputs,
  triggerInput,
  viewModelNumberInput,
  events,
}: RiveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedSrcRef = useRef<string | null>(null);
  const [loaded, setLoaded] = useState<{ src: string; buffer: ArrayBuffer } | null>(null);
  const [retry, setRetry] = useState(0);
  const [manualPlaying, setManualPlaying] = useState<boolean | null>(null);
  const [firedEvent, setFiredEvent] = useState<string | null>(null);

  const enteredOnce = useInView(containerRef, { once: true, amount: inViewThreshold });
  const inView = useInView(containerRef, { once: false, amount: inViewThreshold });

  // Play state is derived: explicit prop > user toggle > visibility.
  const playing = isPlaying !== undefined ? isPlaying : (manualPlaying ?? (autoPlay && inView));
  const shouldLoad = forceRender || enteredOnce;
  const data = loaded && loaded.src === src ? loaded.buffer : null;

  useEffect(() => {
    if (!shouldLoad || retry > 3 || !src || loadedSrcRef.current === src) return;
    let cancelled = false;
    (async () => {
      try {
        const cached = bufferCache.get(src);
        if (cached) {
          const buf = cached instanceof Promise ? await cached : cached;
          if (cancelled) return;
          loadedSrcRef.current = src;
          setLoaded({ src, buffer: buf });
          return;
        }
        const pending = fetch(src, { mode: "cors", credentials: "same-origin", signal: AbortSignal.timeout(10000) }).then(
          (r) => {
            if (!r.ok) throw new Error(`Failed to fetch Rive file: ${r.status} ${r.statusText}`);
            return r.arrayBuffer();
          },
        );
        bufferCache.set(src, pending);
        const buf = await pending;
        bufferCache.set(src, buf);
        if (cancelled) return;
        loadedSrcRef.current = src;
        setLoaded({ src, buffer: buf });
      } catch (e) {
        bufferCache.delete(src);
        if (cancelled) return;
        console.error("Error fetching Rive data:", e);
        if (retry < 3) setTimeout(() => !cancelled && setRetry((r) => r + 1), 2 ** retry * 500);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [src, shouldLoad, retry]);

  const togglePlaying = useCallback(() => setManualPlaying((p) => !(p ?? playing)), [playing]);

  let cursor: CSSProperties["cursor"];
  if (firedEvent === "arrows") cursor = "ew-resize";
  else if (firedEvent === "cursor") cursor = "pointer";

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full overflow-hidden", className)}
      style={{ aspectRatio, maxWidth: maxWidth ? `${maxWidth}px` : undefined, cursor }}
    >
      <div className="absolute inset-0 z-0">
        {data && shouldLoad && (
          <RiveCanvas
            key={src}
            riveData={data}
            isInView={inView}
            isPlaying={playing}
            autoBind={autoBind}
            stateMachines={stateMachines}
            fit={fit}
            alignment={alignment}
            referencedAssets={referencedAssets}
            onLoad={onLoad}
            booleanInput={booleanInput}
            booleanInputs={booleanInputs}
            triggerInput={triggerInput}
            viewModelNumberInput={viewModelNumberInput}
            events={events}
            onEventsFired={setFiredEvent}
          />
        )}
        {!hidePauseButton && <PauseButton isPlaying={playing} onClick={togglePlaying} />}
      </div>
    </div>
  );
});

export type { RiveInstance };

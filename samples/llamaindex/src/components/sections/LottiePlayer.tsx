"use client";

import { useEffect, useRef } from "react";

interface Props {
  path: string;
  className?: string;
  id?: string;
  loop?: boolean;
}

/** Thin wrapper around lottie-web's light (SVG-only) player; loads on the client only. */
export function LottiePlayer({ path, className, id, loop = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let anim: { destroy: () => void } | undefined;
    let cancelled = false;
    import("lottie-web/build/player/lottie_light").then((mod) => {
      if (cancelled) return;
      anim = mod.default.loadAnimation({ container, renderer: "svg", loop, autoplay: true, path });
    });
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [path, loop]);
  return <div ref={ref} id={id} className={className} aria-hidden="true" />;
}

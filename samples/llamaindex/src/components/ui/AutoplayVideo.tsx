"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

interface Source {
  src: string;
  type: string;
}

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & { sources: Source[] };

/**
 * Muted, looping, inline autoplay video. React omits the `muted` attribute during SSR,
 * which can block autoplay policies — so we force it on the element before calling play().
 */
export function AutoplayVideo({ sources, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, []);
  return (
    <video ref={ref} autoPlay muted loop playsInline preload="auto" {...rest}>
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}

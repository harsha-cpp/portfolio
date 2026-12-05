"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number; near?: number; far?: number };
  lookAt?: [number, number, number];
  shadows?: boolean;
  dpr?: [number, number];
}

const RM_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotion = () => window.matchMedia(RM_QUERY).matches;
const getReducedMotionServer = () => false;

/** Canvas that only renders while on screen (and pauses for reduced-motion users). */
export function InViewCanvas({ children, className, camera, lookAt, shadows = false, dpr = [1, 1.6] }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getReducedMotionServer);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "160px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("absolute inset-0", className)}>
      <Canvas
        frameloop={visible && !reduced ? "always" : "demand"}
        dpr={dpr}
        camera={camera}
        shadows={shadows ? "percentage" : false}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
        onCreated={({ camera: cam }) => {
          if (lookAt) cam.lookAt(...lookAt);
        }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {children}
      </Canvas>
    </div>
  );
}

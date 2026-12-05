"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LOGOS = [
  { src: "/media/bitbucket.svg", alt: "Bitbucket" },
  { src: "/media/github.svg", alt: "GitHub" },
  { src: "/media/gitlab.svg", alt: "GitLab" },
  { src: "/media/mongodb.svg", alt: "MongoDB" },
  { src: "/media/mysql.svg", alt: "MySQL" },
  { src: "/media/oracle.svg", alt: "Oracle" },
  { src: "/media/postgresql.svg", alt: "PostgreSQL" },
  { src: "/media/redis.svg", alt: "Redis" },
  { src: "/media/snowflake.svg", alt: "Snowflake" },
  { src: "/media/mssql.svg", alt: "SQL Server" },
  { src: "/media/terraform.svg", alt: "Terraform" },
];

const EASE = "cubic-bezier(0.45, 0, 0.55, 1)";
const STEP_MS = 2200;

function offsetFor(delta: number) {
  if (delta === 0) return 0;
  const d = Math.abs(delta);
  return (delta > 0 ? 1 : -1) * (83 + 124 * (d - 1) + 54);
}

/** Vertical logo wheel inside the amber panel: the centre card grows, neighbours fade out with distance. */
export function IntegrationsCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const [inView, setInView] = useState(false);
  const count = LOGOS.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % count), STEP_MS);
    return () => window.clearInterval(t);
  }, [inView, count]);

  return (
    <div ref={ref} className="relative flex h-full w-full items-center justify-center">
      {LOGOS.map((logo, i) => {
        const raw = (i - active + count) % count;
        const delta = raw > count / 2 ? raw - count : raw;
        const isCenter = delta === 0;
        const visible = Math.abs(delta) <= 2;
        const size = isCenter ? 134 : 108;
        let opacity = 0.35;
        if (isCenter) opacity = 1;
        else if (Math.abs(delta) === 1) opacity = 0.7;
        const iconSize = 0.43 * size;
        return (
          <div
            key={logo.alt}
            aria-hidden={!isCenter}
            className="border-slate-60 flex items-center justify-center overflow-hidden rounded-md border bg-white"
            style={{
              position: "absolute",
              transform: `translateY(${offsetFor(delta)}px)`,
              opacity: visible ? opacity : 0,
              transition: `transform 0.55s ${EASE}, opacity 0.55s ${EASE}, width 0.55s ${EASE}, height 0.55s ${EASE}`,
              zIndex: isCenter ? 10 : 1,
              width: size,
              height: size,
            }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={Math.round(iconSize)}
              height={Math.round(iconSize)}
              unoptimized
              style={{ width: iconSize, height: iconSize, transition: `width 0.55s ${EASE}, height 0.55s ${EASE}` }}
            />
          </div>
        );
      })}
    </div>
  );
}

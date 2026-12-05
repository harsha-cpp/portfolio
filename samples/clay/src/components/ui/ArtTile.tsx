import { cn } from "@/lib/cn";

type Variant = "sculpt" | "university" | "livestream" | "sandra" | "careers" | "javeria";

/** Abstract art tiles that stand in for photography, tuned per card. */
export function ArtTile({ variant, className }: { variant: Variant; className?: string }) {
  switch (variant) {
    case "sculpt":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[#111]", className)}>
          <div className="noise absolute inset-0 opacity-[.18]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="select-none text-[clamp(3rem,7vw,5.2rem)] font-black italic leading-none tracking-[-0.05em] text-white [text-shadow:0_0_0_#fff,3px_3px_0_#ff70d2,6px_6px_0_#cc089e]"
              style={{ fontVariationSettings: '"wght" 900' }}
            >
              SIGNAL
            </span>
          </div>
          <div className="absolute bottom-3 left-4 font-mono text-[.6rem] uppercase tracking-[.2em] text-white/60">
            Mar 12 · Bengaluru
          </div>
        </div>
      );
    case "university":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#bfe4ff_0%,#e8f6ff_60%)]", className)}>
          <span className="absolute -bottom-[30%] left-[-10%] h-[70%] w-[120%] rounded-[50%] bg-[#1f9a68]" />
          <span className="absolute -bottom-[38%] left-[20%] h-[70%] w-[90%] rounded-[50%] bg-[#25b47a]" />
          <span className="absolute bottom-[30%] left-[18%] h-8 w-8 rounded-full bg-[#fdbe11] shadow-[0_6px_10px_-4px_rgba(0,0,0,.35)]" />
          <span className="absolute bottom-[34%] left-[42%] h-6 w-6 rounded-full bg-[#ff70d2] shadow-[0_6px_10px_-4px_rgba(0,0,0,.35)]" />
          <span className="absolute bottom-[28%] left-[60%] h-10 w-10 rounded-full bg-[#395afa] shadow-[0_6px_10px_-4px_rgba(0,0,0,.35)]" />
          <span className="absolute bottom-[36%] right-[10%] h-7 w-7 rounded-full bg-[#cbd810] shadow-[0_6px_10px_-4px_rgba(0,0,0,.35)]" />
          <span className="absolute left-[30%] top-[14%] h-5 w-14 rounded-full bg-white/80" />
          <span className="absolute right-[18%] top-[22%] h-4 w-10 rounded-full bg-white/70" />
        </div>
      );
    case "livestream":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#5c2a3a_0%,#2b1520_60%,#140a10_100%)]", className)}>
          <div className="noise absolute inset-0 opacity-[.16]" />
          <span className="absolute left-[10%] top-[16%] h-[60%] w-[46%] rounded-xl bg-[#1b1a18] shadow-[0_20px_40px_-20px_rgba(0,0,0,.8)]" />
          <span className="absolute left-[13%] top-[20%] h-2 w-16 rounded bg-white/15" />
          <span className="absolute left-[13%] top-[27%] h-2 w-24 rounded bg-white/10" />
          <span className="absolute left-[13%] top-[34%] h-[30%] w-[38%] rounded bg-[#fb4450]/70" />
          <span className="absolute right-[12%] top-[24%] h-[46%] w-[24%] rounded-t-full bg-[#e8b28f]" />
          <span className="absolute right-[10%] top-[58%] h-[24%] w-[30%] rounded-t-2xl bg-[#3b2a55]" />
          <span className="absolute right-4 top-4 flex items-center gap-1 rounded-md bg-[#fb4450] px-1.5 py-[.15rem] font-mono text-[.55rem] font-semibold uppercase tracking-[.1em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> Live
          </span>
        </div>
      );
    case "sandra":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#f6d9c1_0%,#e8b48c_55%,#b86f45_100%)]", className)}>
          <div className="noise absolute inset-0 opacity-[.14] mix-blend-multiply" />
          <span className="absolute bottom-0 left-1/2 h-[62%] w-[54%] -translate-x-1/2 rounded-t-[45%] bg-[#6a3a2a]" />
          <span className="absolute bottom-[38%] left-1/2 h-[30%] w-[26%] -translate-x-1/2 rounded-full bg-[#8a4a30]" />
          <span className="absolute bottom-[55%] left-1/2 h-[16%] w-[40%] -translate-x-1/2 rounded-full bg-[#2a1a12]" />
          <span className="absolute bottom-0 left-1/2 h-[26%] w-[70%] -translate-x-1/2 rounded-t-[3rem] bg-[#fdbe11]" />
        </div>
      );
    case "careers":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#2b2e3a_0%,#15161c_100%)]", className)}>
          <div className="noise absolute inset-0 opacity-[.14]" />
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="absolute bottom-0 rounded-t-full"
              style={{
                left: `${(i * 7.3) % 100}%`,
                width: `${9 + (i % 3) * 3}%`,
                height: `${30 + ((i * 13) % 30)}%`,
                background: ["#e9c3a3", "#c98d66", "#7a4a32", "#f0d5bd", "#a0664a"][i % 5],
                opacity: 0.9 - (i % 4) * 0.12,
              }}
            />
          ))}
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_0%,#ffe9a8_0%,transparent_60%)] opacity-70" />
        </div>
      );
    case "javeria":
      return (
        <div className={cn("absolute inset-0 overflow-hidden bg-[linear-gradient(170deg,#f2e2cc_0%,#c8d7e8_55%,#5b7fb0_100%)]", className)}>
          <div className="noise absolute inset-0 opacity-[.14] mix-blend-multiply" />
          <span className="absolute bottom-0 left-[54%] h-[64%] w-[46%] -translate-x-1/2 rounded-t-[48%] bg-[#2a3d63]" />
          <span className="absolute bottom-[44%] left-[54%] h-[26%] w-[22%] -translate-x-1/2 rounded-full bg-[#c58f6a]" />
          <span className="absolute bottom-[58%] left-[54%] h-[14%] w-[34%] -translate-x-1/2 rounded-full bg-[#1b1a18]" />
          <span className="absolute -left-[10%] top-[10%] h-24 w-24 rounded-full bg-white/50 blur-xl" />
        </div>
      );
  }
}

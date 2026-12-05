import { cn } from "@/lib/cn";
import { brand } from "@/lib/brand";

type Style = { text: string; cls: string };

const marks: Record<string, Style> = {
  Norrland: { text: "norrland", cls: "font-bold tracking-[-0.04em] text-[#635bff]" },
  Oberon: { text: "Oberon", cls: "font-semibold tracking-[-0.03em]" },
  Glimmer: { text: "Glimmer", cls: "font-bold tracking-[-0.03em]" },
  Pixelry: { text: "Pixelry", cls: "font-semibold tracking-[-0.02em]" },
  Caret: { text: "CARET", cls: "font-semibold tracking-[0.02em] text-[1.05rem]" },
  Relay: { text: "RELAY", cls: "font-bold tracking-[0.08em] text-[1.05rem]" },
  Haul: { text: "haul", cls: "font-bold tracking-[-0.05em] text-[#351c15]" },
  Hearth: { text: "Hearth", cls: "font-bold tracking-[-0.03em] text-[#ff5c35]" },
  Sentra: { text: "sentra", cls: "font-bold tracking-[-0.04em] text-[#5a3fff]" },
  Easel: { text: "Easel", cls: "font-bold tracking-[-0.03em] text-[#00c4cc]" },
  Querent: { text: "querent", cls: "font-medium tracking-[-0.02em] text-[#20808d]" },
  Meridian: { text: "MERIDI\\N", cls: "font-semibold tracking-[0.02em] text-[1.05rem]" },
  Folio: { text: "Folio", cls: "font-bold tracking-[-0.03em]" },
  Quanta: { text: "Quanta", cls: "font-semibold tracking-[-0.03em] text-[#4285f4]" },
  Cadence: { text: "CADENCE", cls: "font-semibold tracking-[0.04em] text-[1rem] text-[#502d3c]" },
  Orbi: { text: "orbi", cls: "font-bold tracking-[-0.03em] text-[#007dc1]" },
  Sentinel: { text: "SENTINEL", cls: "font-semibold tracking-[0.08em] text-[1rem]" },
  Shiftly: { text: "shiftly.", cls: "font-bold tracking-[-0.03em] text-[#0875e1]" },
  Voyage: { text: "Voyage", cls: "font-semibold tracking-[-0.02em]" },
  Echoform: { text: "IIEchoform", cls: "font-semibold tracking-[-0.03em]" },
  Bazr: { text: "bazr", cls: "font-bold tracking-[-0.04em] text-[#e53238]" },
  Lift: { text: "lift", cls: "font-bold tracking-[-0.04em] text-[#1a1919]" },
  Kestrel: { text: "KESTREL", cls: "font-bold tracking-[0.06em] text-[1rem] text-[#009999]" },
  Prism: { text: "prism", cls: "font-bold tracking-[-0.04em]" },
  Sirocco: { text: "SIROCCO", cls: "font-bold tracking-[0.02em] text-[#ff7000]" },
  Kindred: { text: "Kindred", cls: "font-semibold tracking-[-0.03em]" },
  Statute: { text: "Statute", cls: "font-semibold tracking-[-0.02em]" },
  Tempo: { text: "tempo", cls: "font-bold tracking-[-0.03em] text-[#ec2059]" },
  Fieldhall: { text: "fieldhall", cls: "font-semibold tracking-[-0.02em] text-[#005eb8]" },
  [brand.name]: { text: brand.wordmark, cls: "font-semibold tracking-[-0.04em]" },
};

export function Wordmark({ name, className }: { name: string; className?: string }) {
  const m = marks[name] ?? { text: name, cls: "font-semibold" };
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap text-[1.35rem] leading-none text-ink select-none",
        m.cls,
        className,
      )}
    >
      {m.text}
    </span>
  );
}

const markColors: Record<string, string> = {
  Meridian: "#cc785c",
  Relay: "#286efa",
  Sirocco: "#ff7000",
  Oberon: "#1b1a18",
  Easel: "#00c4cc",
  Sentra: "#5a3fff",
  Echoform: "#1b1a18",
  Sentinel: "#1f6ef5",
  Kindred: "#ff4d8d",
  Cadence: "#f5c400",
  Statute: "#1b1a18",
  Pixelry: "#a259ff",
  Tempo: "#ec2059",
  Prism: "#f26d5b",
  Fieldhall: "#005eb8",
};

export function CompanyMark({ name, className }: { name: string; className?: string }) {
  const color = markColors[name] ?? "#1b1a18";
  return (
    <span
      className={cn(
        "flex h-6 w-6 items-center justify-center rounded-[.4rem] text-[.75rem] font-bold leading-none text-white",
        className,
      )}
      style={{ background: color }}
      aria-label={name}
    >
      {name[0]}
    </span>
  );
}

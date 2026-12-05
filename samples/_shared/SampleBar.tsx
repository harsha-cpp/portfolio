"use client";

import { useEffect, useRef, useState } from "react";

const PORTFOLIO_URL = process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "https://harsha16x.dev";

const css = `
.hs-sample{--hs-bg:#0c0c0d;--hs-fg:#f4f4f5;--hs-muted:#a1a1aa;--hs-line:rgba(255,255,255,.1);--hs-accent:#4ade80;
  position:relative;z-index:2147483000;background:var(--hs-bg);color:var(--hs-fg);
  font:500 13px/1.3 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;
  border-bottom:1px solid var(--hs-line);-webkit-font-smoothing:antialiased}
.hs-sample *{box-sizing:border-box;margin:0}
.hs-sample__in{display:flex;align-items:center;gap:16px;min-height:40px;padding:6px 16px;max-width:1600px;margin:0 auto}
.hs-sample__tag{display:inline-flex;align-items:center;gap:8px;flex:none;
  font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase}
.hs-sample__note{flex:1;min-width:0;color:var(--hs-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hs-sample__by{flex:none;color:var(--hs-muted)}
.hs-sample__by b{color:var(--hs-fg);font-weight:600}
.hs-sample__btn{flex:none;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;
  background:var(--hs-fg);color:var(--hs-bg);text-decoration:none;font-weight:600;font-size:12px;transition:opacity .2s}
.hs-sample__btn:hover{opacity:.85}
.hs-sample__btn:focus-visible,.hs-sample-chip:focus-visible{outline:2px solid var(--hs-accent);outline-offset:2px}
.hs-sample-chip{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;
  height:34px;padding:0 14px;border-radius:999px;background:rgba(12,12,13,.88);color:#f4f4f5;
  border:1px solid rgba(255,255,255,.12);box-shadow:0 8px 24px -8px rgba(0,0,0,.45);backdrop-filter:blur(10px);
  -webkit-backdrop-filter:blur(10px);text-decoration:none;
  font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;
  opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .25s,transform .25s}
.hs-sample-chip[data-show="true"]{opacity:1;transform:none;pointer-events:auto}
.hs-sample-chip span{color:#a1a1aa}
@media (max-width:900px){.hs-sample__by{display:none}}
@media (max-width:640px){.hs-sample__note{display:none}.hs-sample__in{justify-content:space-between}}
@media (prefers-reduced-motion:reduce){.hs-sample-chip{transition:none}}
`;

export function SampleBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const [showChip, setShowChip] = useState(false);
  const [base, setBase] = useState(PORTFOLIO_URL);
  const href = `${base}/#interfaces`;

  useEffect(() => {
    if (["localhost", "127.0.0.1"].includes(window.location.hostname)) setBase("http://localhost:4100");
  }, []);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowChip(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div ref={barRef} className="hs-sample" role="region" aria-label="Design sample notice">
        <div className="hs-sample__in">
          <span className="hs-sample__tag">
            You&apos;re viewing a design sample
          </span>
          <span className="hs-sample__note">
            Interface study inspired by a leading SaaS site. Not affiliated with the original company.
          </span>
          <span className="hs-sample__by">
            Built by <b>Harsha Tummalapalli</b>
          </span>
          <a className="hs-sample__btn" href={href} target="_top">
            Back to portfolio <span aria-hidden>→</span>
          </a>
        </div>
      </div>
      <a
        className="hs-sample-chip"
        href={href}
        target="_top"
        data-show={showChip}
        aria-hidden={!showChip}
        tabIndex={showChip ? 0 : -1}
      >
        Sample <span>· Back to portfolio</span>
      </a>
    </>
  );
}

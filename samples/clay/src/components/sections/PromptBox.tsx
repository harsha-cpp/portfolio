"use client";

import { useEffect, useState } from "react";
import { promptBox } from "@/lib/content";
import { ArrowUp } from "@/components/ui/Icons";

function useTypewriter(items: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let j = 0;
    let deleting = false;
    let t = 0;
    const step = () => {
      const s = items[i];
      if (!deleting) {
        j += 1;
        setText(s.slice(0, j));
        if (j >= s.length) {
          deleting = true;
          t = window.setTimeout(step, 2400);
          return;
        }
        t = window.setTimeout(step, 22 + Math.random() * 34);
      } else {
        j = Math.max(0, j - 4);
        setText(s.slice(0, j));
        if (j === 0) {
          deleting = false;
          i = (i + 1) % items.length;
          t = window.setTimeout(step, 420);
          return;
        }
        t = window.setTimeout(step, 12);
      }
    };
    t = window.setTimeout(step, 700);
    return () => window.clearTimeout(t);
  }, [items]);
  return text;
}

export function PromptBox() {
  const placeholder = useTypewriter(promptBox.prompts);
  const [value, setValue] = useState("");

  return (
    <section className="relative z-[5] py-[var(--section-y-sm)]">
      <div className="container-rg">
        <div className="relative z-[5] flex flex-col items-stretch justify-center rounded-[3rem] py-16 max-md:py-10">
          <div className="stack-md">
            <h3 className="h3 mx-auto text-center">{promptBox.title}</h3>
            <form
              className="relative mx-auto flex w-full max-w-[40rem] flex-col"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="group relative z-[2] flex w-full flex-col">
                <div className="absolute inset-0 rounded-[1.45rem] bg-white shadow-[0_12px_24px_-12px_rgba(0,0,0,.12),inset_0_0_0_1px_#d1cdc799] transition-shadow duration-500 ease-clay group-focus-within:shadow-[0_12px_24px_-12px_rgba(0,0,0,.12),inset_0_0_0_2px_#d1cdc799] group-hover:shadow-[0_12px_24px_-12px_rgba(0,0,0,.12),inset_0_0_0_2px_#d1cdc799]" />
                <div className="relative z-[5] m-2 min-h-[9rem] rounded-[1.25rem] px-4 pb-4 pt-[.7rem]">
                  <textarea
                    aria-label="Describe what you want to build"
                    className="block h-full min-h-[7rem] w-full resize-none bg-transparent text-base leading-[1.3] tracking-[-0.01em] text-ink outline-none"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                  />
                  {!value && (
                    <div className="pointer-events-none absolute left-4 top-[.7rem] max-w-[calc(100%-2rem)] text-base leading-[1.3] tracking-[-0.01em] text-ink">
                      {placeholder}
                      <span className="ml-[1px] inline-block h-[1em] w-[2px] translate-y-[.15em] bg-ink animate-caret" />
                    </div>
                  )}
                </div>
                <div className="relative z-[5] mx-5 flex items-center justify-between rounded-b-[1.45rem] bg-oat-200 p-[.7rem]">
                  <div className="no-scrollbar -my-[.7rem] -ml-[.7rem] flex flex-1 items-center gap-2 overflow-auto p-[.7rem]">
                    {promptBox.chips.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setValue(c + ": ")}
                        className="whitespace-nowrap rounded-[.75rem] border-b border-t border-b-[#7b797426] border-t-white bg-oat-100 px-3 py-[.45rem] text-[.875rem] font-medium text-oat-400 transition-colors duration-150 hover:bg-white hover:text-ink"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    aria-label="Submit"
                    className="ml-2 flex h-10 w-12 min-w-12 items-center justify-center rounded-[.75rem] bg-ink text-oat-100 transition-transform duration-200 active:scale-95"
                  >
                    <ArrowUp className="text-[1.05rem]" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="frame-line is-bottom" />
      <div className="frame-fade" />
      <div className="frame-fade is-right" />
    </section>
  );
}

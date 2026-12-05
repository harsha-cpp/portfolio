"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "done">("idle");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("done");
  };
  if (state === "done") {
    return <p className="Text TextVariantParagraph TextVariantParagraphSize4">Thanks for subscribing!</p>;
  }
  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="hs-form-field">
        <label htmlFor="footer-email" className="sr-only">
          Email
        </label>
        <input id="footer-email" className="hs-input" type="email" name="email" placeholder='For example, "jane@company.com"' required />
      </div>
      <button className="hs-button" type="submit">
        Subscribe
      </button>
    </form>
  );
}

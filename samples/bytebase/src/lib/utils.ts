import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

/**
 * Pipe-notation line breaks used throughout the site copy:
 *   |     → always break
 *   ||    → break below md only
 *   |||   → break between md and lg only
 *   ||||  → break on lg+ (and on the narrowest phones)
 *   ||||| → break on xl+ (and on the narrowest phones)
 */
export function brify(text: string): string {
  return text
    .replace(/\|\|\|\|\|/g, '<br class="hidden max-[565px]:inline xl:inline" />')
    .replace(/\|\|\|\|/g, '<br class="hidden max-[565px]:inline lg:inline" />')
    .replace(/\|\|\|/g, '<br class="lg:hidden max-[565px]:hidden" />')
    .replace(/\|\|/g, '<br class="md:hidden" />')
    .replace(/\|/g, "<br />");
}

export const stripTags = (html: string) => html.replace(/<[^>]*>/g, "");

export const isExternal = (href: string) => /^https?:\/\//.test(href);

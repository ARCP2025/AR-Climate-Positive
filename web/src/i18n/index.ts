import { de } from "./de";
import { en } from "./en";

// German is the main language and lives at the site root; English lives under /en.
export type Lang = "de" | "en";
export const langs: Lang[] = ["de", "en"];

/** Prefix an internal href (path, query and hash allowed) for the given language. */
export function lp(lang: Lang, href: string): string {
  if (lang === "de" || !href.startsWith("/")) return href;
  return "/en" + href;
}

/** Same page in the other language (path only; the switcher script re-adds query and hash). */
export function switchPath(pathname: string, to: Lang): string {
  const base = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return to === "en" ? "/en" + base : base;
}

/** UI copy for a language. */
export const ui = (lang: Lang) => (lang === "de" ? de : en);

import type { Language } from "../types";

const LANGUAGES: readonly Language[] = ["es", "en"];

/** The language x-default points to, matching the root redirect (/ → /es). */
export const X_DEFAULT_LANG: Language = "es";

export interface AlternateLink {
  hreflang: Language | "x-default";
  href: string;
}

/**
 * es, en and x-default alternates for a page, built from its own path
 * (/es/about ↔ /en/about). Every page exists in both languages under the same
 * path, so this holds for all of them. Returns nothing for a path without a
 * language prefix (the 404), which has no alternates.
 */
export function getAlternateLinks(pathname: string, site: URL | undefined): AlternateLink[] {
  const match = pathname.replace(/(.)\/+$/, "$1").match(/^\/(es|en)(\/.*)?$/);
  if (!match) return [];
  const rest = match[2] ?? "";
  const href = (lang: Language) => (site ? new URL(`/${lang}${rest}`, site).toString() : `/${lang}${rest}`);
  return [
    ...LANGUAGES.map((lang) => ({ hreflang: lang, href: href(lang) })),
    { hreflang: "x-default" as const, href: href(X_DEFAULT_LANG) },
  ];
}

/** Open Graph locale for a site language. */
export const ogLocale = (lang: Language) => (lang === "es" ? "es_MX" : "en_US");

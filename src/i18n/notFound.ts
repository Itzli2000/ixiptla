import { useTranslations } from "./utils";

/**
 * Vercel serves the one static 404 page for every missing path, so its chrome
 * (skip link, navigation, drawer, footer) is rendered in Spanish and carries
 * the English strings in data attributes. The 404 page's script swaps them in
 * when the path starts with /en (see localizeChrome in src/pages/404.astro).
 * On every other page these helpers return no attributes.
 */
export function getNotFoundL10n(url: URL) {
  const active = /^\/404(\.html)?\/?$/.test(url.pathname);
  const en = useTranslations("en");
  return {
    active,
    /** English text content. */
    text: (key: string) => (active ? { "data-l10n-text": en(key) } : {}),
    /** English aria-label. */
    aria: (key: string) => (active ? { "data-l10n-aria": en(key) } : {}),
    /** An /es link that becomes /en. */
    href: active ? { "data-l10n-href": "" } : {},
  };
}

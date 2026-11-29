/** Pure culture-id helpers, safe to import from client-side scripts (no `astro:content`). */
import type { Language } from '../types';

export const CULTURE_IDS = ['maya', 'mexica', 'acolhua', 'mixteca', 'teotihuacan'] as const;
export type CultureId = typeof CULTURE_IDS[number];

const CULTURE_ALIASES: Record<string, CultureId> = {
  maya: 'maya',
  mexica: 'mexica',
  acolhua: 'acolhua',
  mixteca: 'mixteca',
  mixtec: 'mixteca',
  teotihuacan: 'teotihuacan',
  teotihuacana: 'teotihuacan',
};

/** Translation-key segment used by `artifact.culturalContexts.<key>` in the i18n files. */
const CULTURAL_CONTEXT_KEYS: Record<CultureId, string> = {
  maya: 'Maya',
  mexica: 'Mexica',
  acolhua: 'Acolhua',
  mixteca: 'Mixteca',
  teotihuacan: 'Teotihuacan',
};

export function normalizeCultureId(culture: string): CultureId | undefined {
  const key = culture.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
  return CULTURE_ALIASES[key];
}

/** Stable value for `data-culture` attributes, filter options and the `?culture=` URL param. */
export function getCultureFilterValue(culture: string): string {
  return normalizeCultureId(culture) ?? culture.trim().toLowerCase();
}

export function getCultureCollectionUrl(lang: Language, culture: string): string {
  return `/${lang}/collection?culture=${encodeURIComponent(getCultureFilterValue(culture))}`;
}

export function getCulturalContextKey(culture: string): string {
  const id = normalizeCultureId(culture);
  return id ? CULTURAL_CONTEXT_KEYS[id] : culture;
}

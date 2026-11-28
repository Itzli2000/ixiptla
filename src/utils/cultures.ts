import { getCollection } from 'astro:content';
import { getCollectionName } from '../i18n/collections';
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

export function getCulturalContextKey(culture: string): string {
  const id = normalizeCultureId(culture);
  return id ? CULTURAL_CONTEXT_KEYS[id] : culture;
}

/** Collection stats derived from the content collection, the single source of truth. */
export interface CollectionStats {
  pieces: number;
  models3D: number;
  cultures: number;
  countsByCulture: Record<CultureId, number>;
}

export async function getCollectionStats(lang: Language): Promise<CollectionStats> {
  const artifacts = await getCollection(getCollectionName(lang));
  const countsByCulture = Object.fromEntries(CULTURE_IDS.map((id) => [id, 0])) as Record<CultureId, number>;

  for (const artifact of artifacts) {
    const id = normalizeCultureId(artifact.data.culture);
    if (id) countsByCulture[id] += 1;
  }

  return {
    pieces: artifacts.length,
    models3D: artifacts.filter((artifact) => artifact.data.has3DModel).length,
    cultures: Object.values(countsByCulture).filter((count) => count > 0).length,
    countsByCulture,
  };
}

import { getCollection } from 'astro:content';
import { getCollectionName } from '../i18n/collections';
import type { Language } from '../types';
import { CULTURE_IDS, normalizeCultureId, type CultureId } from './cultureIds';

export {
  CULTURE_IDS,
  normalizeCultureId,
  getCultureFilterValue,
  getCultureCollectionUrl,
  getCulturalContextKey,
} from './cultureIds';
export type { CultureId } from './cultureIds';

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

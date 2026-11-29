import type { CollectionEntry } from 'astro:content';
import { getModelForSlug } from '../data/models';

type Artifact = CollectionEntry<'artifacts'> | CollectionEntry<'artefactos'>;

/** Visible (non-transparent) area of a cut-out image, in source pixels. */
export interface VisibleBounds {
  /** Source image width and height. */
  width: number;
  height: number;
  /** Left, top, right and bottom edges of the opaque pixels. */
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/**
 * Opaque bounds of the current cut-out PNGs in public/images, measured with
 * sharp (alpha > 16). The PNGs carry different amounts of transparent padding,
 * so the stage and the shelf crop to these bounds to show every piece at the
 * same visual scale, standing on the same base line. Re-measure when an image
 * is replaced; an unknown file falls back to its full frame.
 */
const MEASURED_BOUNDS: Record<string, VisibleBounds> = {
  'colibri.png': { width: 500, height: 430, x0: 80, y0: 53, x1: 437, y1: 360 },
  'mictlan.png': { width: 600, height: 600, x0: 203, y0: 59, x1: 398, y1: 541 },
  'mono2.png': { width: 600, height: 600, x0: 183, y0: 77, x1: 416, y1: 522 },
  'monito.png': { width: 600, height: 600, x0: 122, y0: 99, x1: 477, y1: 499 },
  'sacerdotisa.png': { width: 650, height: 650, x0: 202, y0: 74, x1: 448, y1: 575 },
  'sedente.png': { width: 500, height: 500, x0: 126, y0: 43, x1: 373, y1: 458 },
  'yax.png': { width: 550, height: 550, x0: 146, y0: 42, x1: 404, y1: 507 },
};

export function getVisibleBounds(filename: string, width: number, height: number): VisibleBounds {
  const measured = MEASURED_BOUNDS[filename];
  if (measured && measured.width === width && measured.height === height) return measured;
  return { width, height, x0: 0, y0: 0, x1: width, y1: height };
}

/** Piece shown on the home stage: the one in the Vitrina spec, if it is still in the collection. */
const STAGE_SLUG = 'mictlantecuhtli-god-of-death';

export function pickStagePiece<T extends Artifact>(artifacts: T[]): T | undefined {
  return (
    artifacts.find((artifact) => artifact.data.slug === STAGE_SLUG) ??
    artifacts.find((artifact) => artifact.data.has3DModel && getModelForSlug(artifact.data.slug)) ??
    artifacts[0]
  );
}

/** Shelf order: pieces with a 3D model first, then by title. */
export function sortForShelf<T extends Artifact>(artifacts: T[], lang: 'en' | 'es'): T[] {
  return [...artifacts].sort(
    (a, b) =>
      Number(Boolean(b.data.has3DModel)) - Number(Boolean(a.data.has3DModel)) ||
      a.data.title.localeCompare(b.data.title, lang),
  );
}

/** Fills {name} placeholders in a translated string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

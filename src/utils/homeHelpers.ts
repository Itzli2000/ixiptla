/**
 * Format artifact count for display
 */
export function formatArtifactCount(count: number, lang: 'en' | 'es'): string {
  if (lang === 'es') return `${count} ${count === 1 ? 'pieza' : 'piezas'}`;
  return `${count} ${count === 1 ? 'piece' : 'pieces'}`;
}

/** Frontmatter placeholders for data the sources do not give ("Desconocido", "No especificadas", "Unknown"…). */
const UNKNOWN_VALUE = /^(desconocid[oa]s?|no especificad[oa]s?|unknown|not specified|unspecified)$/i;

export function isKnown(value: string | undefined): value is string {
  return !!value && !UNKNOWN_VALUE.test(value.trim());
}

/**
 * The line under the title: "Mixteca, Posclásico (900–1521 d.C.). Zaachila, Oaxaca."
 * Unknown parts are left out instead of printing "Desconocido" twice.
 */
export function getArtifactSubline(artifact: { culture: string; period: string; location: string }): string {
  const lead = [artifact.culture, artifact.period].filter(isKnown).join(", ");
  const parts = [lead, isKnown(artifact.location) ? artifact.location : ""].filter(Boolean);
  return parts.map((part) => (part.endsWith(".") ? part : `${part}.`)).join(" ");
}

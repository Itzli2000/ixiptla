/**
 * Starting camera angle per model, in degrees around the vertical axis, so the
 * 3D view opens at about the angle of the stage photo. Positive turns the
 * camera to the visitor's right. Tuned by eye against public/images/*.png.
 */
const START_AZIMUTH: Record<string, number> = {
  colibri: 180,
  mictlan: 30,
  sedente: 45,
  yax: 45,
};

export function getStartAzimuth(model: string): number {
  return START_AZIMUTH[model] ?? 0;
}

/**
 * Starting camera angle per model, in degrees around the vertical axis, so the
 * 3D view opens at about the angle of the stage photo. Positive turns the
 * camera to the visitor's right. The stage images of these pieces are rendered
 * from the same view (scripts/render-pieces), so photo and 3D line up.
 */
const START_AZIMUTH: Record<string, number> = {
  colibri: 180,
  mictlan: 30,
  sedente: 45,
  yax: 45,
};

/**
 * Starting camera height, in degrees above the horizon. Most pieces are seen
 * from just above; the hummingbird cup from higher up, so its bowl shows.
 */
const DEFAULT_ELEVATION = 6;
const START_ELEVATION: Record<string, number> = {
  colibri: 26,
};

export function getStartAzimuth(model: string): number {
  return START_AZIMUTH[model] ?? 0;
}

export function getStartElevation(model: string): number {
  return START_ELEVATION[model] ?? DEFAULT_ELEVATION;
}

/**
 * Where each piece sits in the viewer's canvas at its start view, as shares of
 * the canvas height (desktop stage, which is bound by height). The stage
 * renders cover exactly this, so the photo can be placed where the 3D model
 * will appear. Printed by scripts/render-pieces/render.mjs.
 */
const STAGE_FRAME: Record<string, { top: number; bottom: number }> = {
  colibri: { top: 0.217, bottom: 0.18 },
  sedente: { top: 0.205, bottom: 0.195 },
  yax: { top: 0.189, bottom: 0.166 },
  mictlan: { top: 0.2, bottom: 0.166 },
};

export function getStageFrame(model: string): { top: number; bottom: number } | undefined {
  return STAGE_FRAME[model];
}

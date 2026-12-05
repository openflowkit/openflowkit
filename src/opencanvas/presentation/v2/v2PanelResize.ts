// Pure math for the resizable right dock: bounds, keyboard step, and the width a drag lands on.
export const PANEL_WIDTH_MIN = 280;
export const PANEL_WIDTH_MAX = 720;
export const PANEL_WIDTH_STEP = 16;

/** Keep at least 240px of canvas next to the dock; bad input falls back to the minimum. */
export function clampPanelWidth(width: number, viewportWidth: number): number {
  if (!Number.isFinite(width) || !Number.isFinite(viewportWidth)) return PANEL_WIDTH_MIN;
  const cap = Math.min(PANEL_WIDTH_MAX, Math.max(PANEL_WIDTH_MIN, Math.floor(viewportWidth - 240)));
  return Math.min(cap, Math.max(PANEL_WIDTH_MIN, Math.round(width)));
}

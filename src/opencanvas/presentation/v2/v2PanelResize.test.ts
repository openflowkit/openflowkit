import { describe, expect, it } from 'vitest';
import { PANEL_WIDTH_MAX, PANEL_WIDTH_MIN, PANEL_WIDTH_STEP, clampPanelWidth } from './v2PanelResize';

describe('clampPanelWidth', () => {
  it('keeps widths inside the dock bounds', () => {
    expect(clampPanelWidth(100, 1400)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(900, 1400)).toBe(PANEL_WIDTH_MAX);
    expect(clampPanelWidth(520, 1400)).toBe(520);
  });

  it('reserves 240px of canvas on a narrow viewport', () => {
    expect(clampPanelWidth(720, 640)).toBe(400);
    expect(clampPanelWidth(720, 500)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(500, 400)).toBe(PANEL_WIDTH_MIN);
  });

  it('rounds to an integer and falls back to the minimum on bad input', () => {
    expect(clampPanelWidth(400.6, 1200)).toBe(401);
    expect(clampPanelWidth(Number.NaN, 1200)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(Number.POSITIVE_INFINITY, 1200)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(Number.NEGATIVE_INFINITY, 1200)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(400, Number.NaN)).toBe(PANEL_WIDTH_MIN);
    expect(clampPanelWidth(400, Number.POSITIVE_INFINITY)).toBe(PANEL_WIDTH_MIN);
  });

  it('exposes a keyboard step that stays inside the bounds', () => {
    expect(PANEL_WIDTH_STEP).toBe(16);
    expect(clampPanelWidth(PANEL_WIDTH_MIN + PANEL_WIDTH_STEP, 1400)).toBe(296);
    expect(clampPanelWidth(PANEL_WIDTH_MAX - PANEL_WIDTH_STEP, 1400)).toBe(704);
  });
});

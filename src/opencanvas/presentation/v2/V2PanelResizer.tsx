import { useEffect, useRef, useState } from 'react';
import { PANEL_WIDTH_MAX, PANEL_WIDTH_MIN, PANEL_WIDTH_STEP, clampPanelWidth } from './v2PanelResize';

interface V2PanelResizerProps {
  readonly panelWidth: number | null;
  readonly onPanelWidthChange: (width: number | null) => void;
}

interface DragState {
  readonly pointerId: number;
  readonly startX: number;
  readonly startWidth: number;
  previewWidth: number;
}

function rootOf(element: HTMLElement): HTMLElement | null {
  return element.closest<HTMLElement>('.ofk-v2');
}

/** The CSS media queries own the default width; read back what is actually on screen. */
function cssWidth(root: HTMLElement): number {
  const parsed = Number.parseFloat(getComputedStyle(root).getPropertyValue('--v2-panel-width'));
  return Number.isFinite(parsed) ? parsed : 400;
}

/** Drag the right dock's left edge; Escape or an interrupted pointer puts the last committed width back. */
export function V2PanelResizer({ panelWidth, onPanelWidthChange }: V2PanelResizerProps): React.JSX.Element {
  const separatorRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const [valueNow, setValueNow] = useState(Math.round(panelWidth ?? 400));

  useEffect(() => {
    const sync = () => {
      const root = separatorRef.current && rootOf(separatorRef.current);
      if (root) setValueNow(Math.round(cssWidth(root)));
    };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [panelWidth]);

  useEffect(() => () => { if (rootRef.current) delete rootRef.current.dataset.panelResizing; }, []);

  function preview(root: HTMLElement, separator: HTMLElement, width: number): void {
    root.style.setProperty('--v2-panel-width', `${width}px`);
    separator.setAttribute('aria-valuenow', String(width));
  }

  function restore(root: HTMLElement, separator: HTMLElement): void {
    if (panelWidth === null) root.style.removeProperty('--v2-panel-width');
    else root.style.setProperty('--v2-panel-width', `${panelWidth}px`);
    separator.setAttribute('aria-valuenow', String(Math.round(cssWidth(root))));
  }

  function endDrag(separator: HTMLElement, commit: boolean): void {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    const root = rootRef.current;
    if (root) {
      delete root.dataset.panelResizing;
      if (!commit) restore(root, separator);
    }
    if (separator.hasPointerCapture(drag.pointerId)) separator.releasePointerCapture(drag.pointerId);
    separator.focus({ preventScroll: true });
    if (commit) onPanelWidthChange(drag.previewWidth);
  }

  return (
    <div ref={separatorRef}
      className="ofk-v2-panel-resizer"
      role="separator" tabIndex={0} aria-orientation="vertical" aria-label="Resize panel"
      aria-valuemin={PANEL_WIDTH_MIN} aria-valuemax={PANEL_WIDTH_MAX} aria-valuenow={valueNow}
      data-testid="v2-panel-resizer"
      onPointerDown={(event) => {
        if (event.button !== 0 || dragRef.current) return;
        const root = rootOf(event.currentTarget);
        if (!root) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.focus({ preventScroll: true });
        const width = cssWidth(root);
        rootRef.current = root;
        dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startWidth: width, previewWidth: width };
        root.dataset.panelResizing = 'true';
        event.preventDefault();
      }}
      onPointerMove={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId || !rootRef.current) return;
        // Moving the left edge towards the canvas takes room from it: the dock grows.
        // ponytail: context bar edges read the CSS var on render, so they follow on commit, not every pointermove — a rAF preview would need a shared width store.
        drag.previewWidth = clampPanelWidth(drag.startWidth + drag.startX - event.clientX, rootRef.current.clientWidth);
        preview(rootRef.current, event.currentTarget, drag.previewWidth);
      }}
      onPointerUp={(event) => endDrag(event.currentTarget, true)}
      onPointerCancel={(event) => endDrag(event.currentTarget, false)}
      onLostPointerCapture={(event) => endDrag(event.currentTarget, false)}
      onKeyDown={(event) => {
        const root = rootOf(event.currentTarget);
        if (!root) return;
        if (event.key === 'Escape' && dragRef.current) {
          event.preventDefault();
          event.stopPropagation();
          endDrag(event.currentTarget, false);
          return;
        }
        if (event.key === 'Home') {
          event.preventDefault();
          event.stopPropagation();
          root.style.removeProperty('--v2-panel-width');
          onPanelWidthChange(null);
          event.currentTarget.setAttribute('aria-valuenow', String(Math.round(cssWidth(root))));
          return;
        }
        const step = event.key === 'ArrowLeft' ? PANEL_WIDTH_STEP : event.key === 'ArrowRight' ? -PANEL_WIDTH_STEP : 0;
        if (!step) return;
        event.preventDefault();
        event.stopPropagation();
        const width = clampPanelWidth(cssWidth(root) + step, root.clientWidth);
        preview(root, event.currentTarget, width);
        onPanelWidthChange(width);
      }} />
  );
}

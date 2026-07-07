/** True when the panel's vertical center is near the viewport center. */
export function isPanelVerticallyCentered(
  panel: HTMLElement,
  toleranceRatio = 0.12,
) {
  const rect = panel.getBoundingClientRect();
  const panelCenterY = rect.top + rect.height / 2;
  const viewportCenterY = window.innerHeight / 2;
  const tolerance = Math.max(rect.height * toleranceRatio, 48);
  return Math.abs(panelCenterY - viewportCenterY) <= tolerance;
}

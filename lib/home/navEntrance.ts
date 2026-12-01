/**
 * On a hard load of `/`, the nav bar starts hidden (before first paint) and
 * fades in once the home content has settled (HomeStageEntrance sets "enter").
 * Skipped under reduced motion, matching HomeStageEntrance.
 */
export const NAV_ENTRANCE_BOOT_SCRIPT = `if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.navEntrance="pending"}`;

/** Called when the home content has finished its entrance. */
export function revealNavEntrance() {
  const html = document.documentElement;
  if (html.dataset.navEntrance === "pending") html.dataset.navEntrance = "enter";
}

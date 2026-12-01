/**
 * The home page warp runs only where backdrop-filter accepts SVG filters
 * (Chromium) and motion is allowed. Keep the boot script and this check in sync.
 */
export function pageWarpSupported() {
  return (
    "userAgentData" in navigator &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Runs before first paint on a hard load of `/`, so the per-element fallback
 * (`html[data-page-warp]` switches it off) never shows and then snaps away.
 */
export const PAGE_WARP_BOOT_SCRIPT = `if(location.pathname==="/"&&"userAgentData"in navigator&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.pageWarp=""}`;

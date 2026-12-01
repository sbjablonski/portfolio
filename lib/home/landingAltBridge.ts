/** Nav ↔ landing expand grid — soft URLs without page transitions. */

type Listener = () => void;

const aboutListeners = new Set<Listener>();
const pathListeners = new Set<Listener>();

/** URL of the saved expand-grid home (`app/v2`). `/` is the Archive now. */
export const LANDING_HOME_PATH = "/v2" as const;

/** Soft paths that keep the landing-alt expand grid mounted. */
export type LandingSoftPath = typeof LANDING_HOME_PATH | "/work/corona";

let softPath: LandingSoftPath | null = null;

function notify(listeners: Set<Listener>) {
  listeners.forEach((listener) => listener());
}

export function isLandingSoftPath(path: string): path is LandingSoftPath {
  return path === LANDING_HOME_PATH || path === "/work/corona";
}

export function requestLandingAbout() {
  aboutListeners.forEach((listener) => listener());
}

export function subscribeLandingAbout(listener: Listener) {
  aboutListeners.add(listener);
  return () => {
    aboutListeners.delete(listener);
  };
}

/** Soft path change without remounting the page template. */
export function pushLandingSoftPath(path: LandingSoftPath) {
  if (typeof window === "undefined") return;
  softPath = path;
  if (window.location.pathname !== path) {
    window.history.pushState({ landingSoft: true }, "", path);
  }
  notify(pathListeners);
}

export function replaceLandingSoftPath(path: LandingSoftPath) {
  if (typeof window === "undefined") return;
  softPath = path;
  if (window.location.pathname !== path) {
    window.history.replaceState({ landingSoft: true }, "", path);
  }
  notify(pathListeners);
}

export function getLandingSoftPath(): string {
  if (typeof window !== "undefined") {
    return window.location.pathname;
  }
  return softPath ?? LANDING_HOME_PATH;
}

export function subscribeLandingSoftPath(listener: Listener) {
  pathListeners.add(listener);
  if (typeof window !== "undefined") {
    const onPop = () => {
      const path = window.location.pathname;
      softPath = isLandingSoftPath(path) ? path : LANDING_HOME_PATH;
      listener();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      pathListeners.delete(listener);
      window.removeEventListener("popstate", onPop);
    };
  }
  return () => {
    pathListeners.delete(listener);
  };
}

/** True when the click should stay on the landing concept (no page transition). */
export function isLandingSoftNav(fromPath: string, toPath: string) {
  return isLandingSoftPath(fromPath) && isLandingSoftPath(toPath);
}

/** Infinite-scroll wrap — shy nav should ignore the teleport delta. */
let landingScrollWrap = false;

export function beginLandingScrollWrap() {
  landingScrollWrap = true;
}

export function endLandingScrollWrap() {
  landingScrollWrap = false;
}

export function isLandingScrollWrap() {
  return landingScrollWrap;
}

/**
 * Seam snap-close removes height above the viewport (reads as scroll-up).
 * Keep the shy nav collapsed so the soft `/` restore isn't noticed.
 */
const navRevealSuppressListeners = new Set<Listener>();
let navRevealSuppressed = false;
let navRevealSuppressTimer: number | null = null;

export function suppressLandingNavReveal(durationMs = 600) {
  navRevealSuppressed = true;
  notify(navRevealSuppressListeners);
  if (typeof window === "undefined") return;
  if (navRevealSuppressTimer !== null) {
    window.clearTimeout(navRevealSuppressTimer);
  }
  navRevealSuppressTimer = window.setTimeout(() => {
    navRevealSuppressTimer = null;
    navRevealSuppressed = false;
    notify(navRevealSuppressListeners);
  }, durationMs);
}

export function isLandingNavRevealSuppressed() {
  return navRevealSuppressed;
}

export function subscribeLandingNavRevealSuppress(listener: Listener) {
  navRevealSuppressListeners.add(listener);
  return () => {
    navRevealSuppressListeners.delete(listener);
  };
}

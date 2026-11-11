/** Nav ↔ landing expand grid — About open + soft URL without page transitions. */

type Listener = () => void;

const aboutListeners = new Set<Listener>();
const pathListeners = new Set<Listener>();

let softPath: "/" | "/about" | null = null;

function notify(listeners: Set<Listener>) {
  listeners.forEach((listener) => listener());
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

/** Soft `/` ↔ `/about` without remounting the page template. */
export function pushLandingSoftPath(path: "/" | "/about") {
  if (typeof window === "undefined") return;
  softPath = path;
  if (window.location.pathname !== path) {
    window.history.pushState({ landingSoft: true }, "", path);
  }
  notify(pathListeners);
}

export function replaceLandingSoftPath(path: "/" | "/about") {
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
  return softPath ?? "/";
}

export function subscribeLandingSoftPath(listener: Listener) {
  pathListeners.add(listener);
  if (typeof window !== "undefined") {
    const onPop = () => {
      softPath =
        window.location.pathname === "/about" ? "/about" : "/";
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
  const soft = new Set(["/", "/about"]);
  return soft.has(fromPath) && soft.has(toPath);
}

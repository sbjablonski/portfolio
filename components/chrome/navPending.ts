/** Pending destination while the nav underline draws, before the page transition. */

let pendingPath: string | null = null;
const listeners = new Set<() => void>();

export function getNavPendingPath() {
  return pendingPath;
}

export function setNavPendingPath(path: string | null) {
  if (pendingPath === path) return;
  pendingPath = path;
  listeners.forEach((listener) => listener());
}

export function subscribeNavPendingPath(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Which nav item a pathname selects. */
export function navSelectionKey(path: string) {
  if (path.startsWith("/work")) return "case-studies";
  if (path === "/archive") return "archive";
  if (path === "/about") return "about";
  if (path === "/") return "home";
  return path;
}

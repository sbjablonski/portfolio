import { createContext, useContext } from "react";

/**
 * When true, a motion panel skips its entrance and mounts already held at its
 * resting state — used for the neighbouring Archive frames, so they show the
 * same layout the centre frame settles into.
 */
export const PanelRestContext = createContext(false);

export function usePanelRest() {
  return useContext(PanelRestContext);
}

import { easeOutExpo } from "@/components/motion/centerRevealMotion";
import { animate } from "motion";

const CELL_ATTR = "data-grid-cell";
const REPLAY_ATTR = "data-cell-replay";

const cellAnimControls = new WeakMap<SVGGraphicsElement, ReturnType<typeof animate>>();

export type WireSvgCellHoversConfig = {
  scopedIdPrefix: string;
  cellFrameIds: readonly string[];
  /** Fixed clip rect at 0,0 for listed frames missing clip-path. */
  unclippedFrameIds?: readonly string[];
  cellClipSize?: { width: number; height: number; x?: number; y?: number };
  /** Clip every frame with cellClipSize (not only unclippedFrameIds). */
  clipAllCells?: boolean;
  /** Clip frames missing clip-path using their getBBox(). */
  clipFromBBox?: boolean;
  /** Fixed local rect for pointer hit target (avoids inflated getBBox from CSS transforms). */
  hitTargetSize?: { width: number; height: number; x?: number; y?: number };
  /** Scale pivot in frame local coords (defaults to hitTarget / cell bbox center). */
  scaleCenter?: { cx: number; cy: number };
  /** Skip replay on the frame root (e.g. Post groups with scale-from-0 entrance). */
  skipFrameRootReplay?: boolean;
  /** Replay only these animated elements per cell (local ids, prefix applied at wire time). */
  replayElementIdsPerCell?: Record<string, readonly string[]>;
  /** Seek each replayed element to this time (ms) before play — local element ids. */
  replaySeekMsByElementId?: Record<string, number>;
  /** Seek all replayed elements in a cell to this time (ms) before play. */
  replaySeekMsPerCell?: Record<string, number>;
  /** @deprecated Prefer replayElementIdsPerCell */
  replaySubtreeIdsPerCell?: Record<string, readonly string[]>;
  /** Stable transparent rect for pointer events (avoids hover flicker during replay). */
  useStableHitTarget?: boolean;
  /** Place hit rects on a parent frame layer (immune to Post CSS transform animation). */
  hitLayerFrameId?: string;
  externalHitPositions?: Record<string, { x: number; y: number }>;
  disableFramePointerEvents?: boolean;
  /** Local element ids kept outside the scaled cell wrapper; hidden for hover duration (e.g. drop shadows). */
  scaleExcludeIdsPerCell?: Record<string, readonly string[]>;
};

function hoverScale() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--scale-grid-cell-hover")
    .trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 1.04;
}

function hoverDurationMs() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--duration-grid-cell-hover")
    .trim();
  if (raw.endsWith("ms")) return Number.parseFloat(raw);
  if (raw.endsWith("s")) return Number.parseFloat(raw) * 1000;
  return 500;
}

function currentCellScale(cell: SVGGraphicsElement) {
  const transform = cell.getAttribute("transform");
  if (!transform) return 1;
  const match = transform.match(/scale\(([\d.]+)\)/);
  return match ? Number.parseFloat(match[1]) : 1;
}

function cancelCellAnim(cell: SVGGraphicsElement) {
  cellAnimControls.get(cell)?.stop();
  cellAnimControls.delete(cell);
}

function animateCellScale(
  cell: SVGGraphicsElement,
  toScale: number,
  center: { cx: number; cy: number },
) {
  cancelCellAnim(cell);

  const fromScale = currentCellScale(cell);
  const controls = animate(fromScale, toScale, {
    duration: hoverDurationMs() / 1000,
    ease: easeOutExpo,
    onUpdate: (scale) => {
      if (scale === 1) {
        cell.removeAttribute("transform");
        return;
      }
      cell.setAttribute("transform", scaleTransformAt(center.cx, center.cy, scale));
    },
    onComplete: () => {
      if (toScale === 1) {
        cell.removeAttribute("transform");
      } else {
        cell.setAttribute("transform", scaleTransformAt(center.cx, center.cy, toScale));
      }
      cellAnimControls.delete(cell);
    },
  });

  cellAnimControls.set(cell, controls);
}

function isPlaying(root: HTMLElement) {
  return [...root.classList].some((name) => name.includes("isPlaying"));
}

function isHeld(root: HTMLElement) {
  return [...root.classList].some((name) => name.includes("isHeld"));
}

function hasSvgAnimation(el: Element) {
  if (!(el instanceof HTMLElement || el instanceof SVGElement)) return false;
  const computed = getComputedStyle(el);
  return computed.animationName !== "none" && computed.animationDuration !== "0s";
}

function restartAnimationStyles(el: HTMLElement | SVGElement) {
  el.style.setProperty("animation", "none", "important");
  void el.getBoundingClientRect();
  el.style.removeProperty("animation");
  el.style.setProperty("animation-play-state", "running", "important");
  el.style.setProperty("animation-iteration-count", "1", "important");
  el.style.setProperty("animation-fill-mode", "both", "important");
}

function clearReplayAnimationStyles(el: HTMLElement | SVGElement) {
  el.style.removeProperty("animation");
  el.style.removeProperty("animation-play-state");
  el.style.removeProperty("animation-iteration-count");
  el.style.removeProperty("animation-fill-mode");
}

function collectFrameAnimations(
  frame: SVGGraphicsElement,
  includeFrame = true,
  subtreeRoots: SVGGraphicsElement[] | null = null,
) {
  const anims: Animation[] = [];

  if (subtreeRoots?.length) {
    for (const root of subtreeRoots) {
      if (root.id) anims.push(...root.getAnimations());
      root.querySelectorAll("[id]").forEach((el) => {
        anims.push(...el.getAnimations());
      });
    }
    return anims;
  }

  if (includeFrame && frame.id) anims.push(...frame.getAnimations());
  frame.querySelectorAll("[id]").forEach((el) => {
    anims.push(...el.getAnimations());
  });
  return anims;
}

function resolveReplaySubtreeRoots(
  frame: SVGGraphicsElement,
  scopedIdPrefix: string,
  localIds?: readonly string[],
): SVGGraphicsElement[] | null {
  if (!localIds?.length) return null;

  const roots: SVGGraphicsElement[] = [];
  for (const localId of localIds) {
    const el = frame.querySelector(`#${CSS.escape(scopedIdPrefix + localId)}`);
    if (el instanceof SVGGraphicsElement) {
      roots.push(el);
    }
  }

  return roots.length ? roots : null;
}

function resolveElementsByLocalIds(
  frame: Element,
  scopedIdPrefix: string,
  localIds?: readonly string[],
) {
  if (!localIds?.length) return [];

  const elements: SVGElement[] = [];
  for (const localId of localIds) {
    const el = frame.querySelector(`#${CSS.escape(scopedIdPrefix + localId)}`);
    if (el instanceof SVGElement) elements.push(el);
  }

  return elements;
}

function filterReplayElements(
  elements: readonly (HTMLElement | SVGElement)[],
  scopedIdPrefix: string,
  excludeLocalIds?: readonly string[],
) {
  if (!excludeLocalIds?.length) return [...elements];

  const excluded = new Set(excludeLocalIds);
  return elements.filter((el) => {
    const localId = localElementId(el.id, scopedIdPrefix);
    return !excluded.has(localId);
  });
}

function setHoverExcludedVisibility(
  elements: readonly SVGElement[],
  visible: boolean,
) {
  for (const el of elements) {
    if (visible) {
      el.style.removeProperty("opacity");
    } else {
      el.style.setProperty("opacity", "0", "important");
    }
  }
}

function resolveReplayElements(
  frame: SVGGraphicsElement,
  scopedIdPrefix: string,
  localIds?: readonly string[],
) {
  if (!localIds?.length) return [];

  const elements: (HTMLElement | SVGElement)[] = [];
  for (const localId of localIds) {
    const el = frame.querySelector(`#${CSS.escape(scopedIdPrefix + localId)}`);
    if (el instanceof HTMLElement || el instanceof SVGElement) {
      if (hasSvgAnimation(el)) elements.push(el);
    }
  }

  return elements;
}

function getReplayElementsForCell(
  frame: SVGGraphicsElement,
  frameId: string,
  config: WireSvgCellHoversConfig,
  skipFrameRoot: boolean,
) {
  const allowlist = config.replayElementIdsPerCell?.[frameId];
  if (allowlist?.length) {
    return resolveReplayElements(frame, config.scopedIdPrefix, allowlist);
  }

  const subtreeRoots = resolveReplaySubtreeRoots(
    frame,
    config.scopedIdPrefix,
    config.replaySubtreeIdsPerCell?.[frameId],
  );

  return collectReplayElements(frame, skipFrameRoot, subtreeRoots);
}

function collectFrameAnimationsFromElements(elements: readonly (HTMLElement | SVGElement)[]) {
  const anims: Animation[] = [];
  for (const el of elements) {
    anims.push(...el.getAnimations());
  }
  return anims;
}

function collectReplayElements(
  frame: SVGGraphicsElement,
  skipFrameRoot: boolean,
  subtreeRoots: SVGGraphicsElement[] | null,
) {
  const elements: (HTMLElement | SVGElement)[] = [];

  const addIfAnimated = (el: Element) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    if (!hasSvgAnimation(el)) return;
    elements.push(el);
  };

  if (subtreeRoots?.length) {
    for (const root of subtreeRoots) {
      addIfAnimated(root);
      root.querySelectorAll("[id]").forEach(addIfAnimated);
    }
    return elements;
  }

  if (!skipFrameRoot) addIfAnimated(frame);
  frame.querySelectorAll("[id]").forEach((el) => {
    if (skipFrameRoot && el === frame) return;
    addIfAnimated(el);
  });

  return elements;
}

function localElementId(scopedId: string, scopedIdPrefix: string) {
  return scopedId.startsWith(scopedIdPrefix)
    ? scopedId.slice(scopedIdPrefix.length)
    : scopedId;
}

function replayFrameAnimations(
  frame: SVGGraphicsElement,
  elements: readonly (HTMLElement | SVGElement)[],
  scopedIdPrefix: string,
  seekMsByElementId?: Record<string, number>,
  uniformSeekMs?: number,
) {
  if (!elements.length) {
    return {
      count: 0,
      elements: [],
      contentSeekMs: uniformSeekMs ?? null,
      animStates: [] as { playState: string; currentTime: number | null; seekMs: number }[],
    };
  }

  frame.setAttribute(REPLAY_ATTR, "");

  for (const el of elements) {
    restartAnimationStyles(el);
  }

  const anims = collectFrameAnimationsFromElements(elements);
  for (const anim of anims) {
    try {
      anim.cancel();
    } catch {
      /* not ready */
    }
  }
  for (const el of elements) {
    restartAnimationStyles(el);
  }

  const animStates: { playState: string; currentTime: number | null; seekMs: number }[] = [];

  for (const el of elements) {
    const localId = localElementId(el.id, scopedIdPrefix);
    const seekMs = uniformSeekMs ?? seekMsByElementId?.[localId] ?? 0;
    const elAnims = el.getAnimations();

    for (const anim of elAnims) {
      try {
        anim.pause();
        anim.currentTime = seekMs;
        anim.play();
      } catch {
        /* not ready */
      }
    }

    for (const anim of elAnims) {
      animStates.push({
        seekMs,
        playState: anim.playState,
        currentTime: anim.currentTime,
      });
    }
  }

  return {
    count: animStates.length,
    elements: [...elements],
    contentSeekMs: uniformSeekMs ?? null,
    animStates,
  };
}

function holdFrameAnimations(
  frame: SVGGraphicsElement,
  replayElements?: readonly (HTMLElement | SVGElement)[],
) {
  frame.removeAttribute(REPLAY_ATTR);

  const elements: (HTMLElement | SVGElement)[] = replayElements?.length
    ? [...replayElements]
    : [];

  if (!elements.length) {
    if (frame.id) elements.push(frame);
    frame.querySelectorAll("[id]").forEach((el) => {
      if (el instanceof HTMLElement || el instanceof SVGElement) {
        elements.push(el);
      }
    });
  }

  for (const el of elements) {
    for (const anim of el.getAnimations()) {
      try {
        if (anim.playState !== "finished") {
          anim.finish();
        } else {
          anim.pause();
        }
      } catch {
        anim.pause();
      }
    }
    clearReplayAnimationStyles(el);
  }
}

function wrapCellContent(
  frame: Element,
  scopedIdPrefix: string,
  excludeLocalIds?: readonly string[],
) {
  if (frame.querySelector(`[${CELL_ATTR}]`)) return null;

  const wrapper = document.createElementNS("http://www.w3.org/2000/svg", "g");
  wrapper.setAttribute(CELL_ATTR, "");

  const excludeIds = new Set(
    (excludeLocalIds ?? []).map((localId) => `${scopedIdPrefix}${localId}`),
  );

  for (const child of [...frame.childNodes]) {
    if (child instanceof Element && child.id && excludeIds.has(child.id)) {
      continue;
    }
    wrapper.appendChild(child);
  }

  frame.appendChild(wrapper);
  return wrapper;
}

function ensureCellClip(
  frame: SVGGraphicsElement,
  root: HTMLElement,
  frameId: string,
  config: WireSvgCellHoversConfig,
) {
  if (frame.hasAttribute("clip-path")) return;

  const useFixedClip =
    config.cellClipSize &&
    (config.clipAllCells ||
      config.unclippedFrameIds?.includes(frameId));
  const useBBoxClip = config.clipFromBBox && !useFixedClip;

  if (!useFixedClip && !useBBoxClip) return;

  const svg = root.querySelector("svg");
  if (!svg) return;

  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    svg.insertBefore(defs, svg.firstChild);
  }

  const clipId = `${config.scopedIdPrefix}cell-clip-${frameId}`;
  if (!defs.querySelector(`#${CSS.escape(clipId)}`)) {
    const clipPath = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
    clipPath.setAttribute("id", clipId);
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

    if (useFixedClip && config.cellClipSize) {
      rect.setAttribute("x", String(config.cellClipSize.x ?? 0));
      rect.setAttribute("y", String(config.cellClipSize.y ?? 0));
      rect.setAttribute("width", String(config.cellClipSize.width));
      rect.setAttribute("height", String(config.cellClipSize.height));
    } else {
      const bbox = frame.getBBox();
      rect.setAttribute("x", String(bbox.x));
      rect.setAttribute("y", String(bbox.y));
      rect.setAttribute("width", String(bbox.width));
      rect.setAttribute("height", String(bbox.height));
    }

    clipPath.appendChild(rect);
    defs.appendChild(clipPath);
  }

  frame.setAttribute("clip-path", `url(#${clipId})`);
}

function ensureHitTarget(
  frame: SVGGraphicsElement,
  size: { width: number; height: number; x?: number; y?: number },
  frameId?: string,
) {
  const selector = frameId
    ? `[data-post-hit="${frameId}"]`
    : "[data-post-hit]";
  const existing = frame.querySelector(selector);
  if (existing instanceof SVGRectElement) return existing;

  const hit = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  if (frameId) {
    hit.setAttribute("data-post-hit", frameId);
  } else {
    hit.setAttribute("data-post-hit", "");
  }
  hit.setAttribute("x", String(size.x ?? 0));
  hit.setAttribute("y", String(size.y ?? 0));
  hit.setAttribute("width", String(size.width));
  hit.setAttribute("height", String(size.height));
  hit.setAttribute("fill", "transparent");
  hit.style.pointerEvents = "all";
  frame.appendChild(hit);
  return hit;
}

function ensureHitLayer(
  root: HTMLElement,
  config: WireSvgCellHoversConfig,
): SVGGraphicsElement | null {
  if (!config.hitLayerFrameId) return null;

  const frame = root.querySelector(
    `#${CSS.escape(config.scopedIdPrefix + config.hitLayerFrameId)}`,
  );
  if (!(frame instanceof SVGGraphicsElement)) return null;

  const existing = frame.querySelector("[data-hit-layer]");
  if (existing instanceof SVGGraphicsElement) return existing;

  const layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
  layer.setAttribute("data-hit-layer", "");
  frame.appendChild(layer);
  return layer;
}

function scaleCenterFromSize(size: { width: number; height: number; x?: number; y?: number }) {
  const x = size.x ?? 0;
  const y = size.y ?? 0;
  return {
    cx: x + size.width / 2,
    cy: y + size.height / 2,
  };
}

function scaleTransformAt(cx: number, cy: number, scale: number) {
  return `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`;
}

function shouldClipFrame(frameId: string, config: WireSvgCellHoversConfig) {
  if (config.clipFromBBox) return true;
  if (config.cellClipSize && config.clipAllCells) return true;
  return (
    config.cellClipSize !== undefined &&
    (config.unclippedFrameIds as readonly string[] | undefined)?.includes(frameId)
  );
}

/** Scale and replay each SVG cell on hover (transform via attribute — CSS ignores `<g>`). */
export function wireSvgCellHovers(
  root: HTMLElement,
  signal: AbortSignal,
  config: WireSvgCellHoversConfig,
) {
  const skipFrameRoot = config.skipFrameRootReplay ?? false;
  const useHitTarget = config.useStableHitTarget ?? false;
  const hitLayer = config.hitLayerFrameId ? ensureHitLayer(root, config) : null;

  for (const frameId of config.cellFrameIds) {
    const frame = root.querySelector(`#${CSS.escape(config.scopedIdPrefix + frameId)}`);
    if (!(frame instanceof SVGGraphicsElement)) continue;

    const cell =
      wrapCellContent(frame, config.scopedIdPrefix, config.scaleExcludeIdsPerCell?.[frameId]) ??
      frame.querySelector(`[${CELL_ATTR}]`);
    if (!(cell instanceof SVGGraphicsElement)) continue;

    if (shouldClipFrame(frameId, config)) {
      ensureCellClip(frame, root, frameId, config);
    }

    const cellBBox = cell.getBBox();
    const center = config.scaleCenter ??
      (config.hitTargetSize
        ? scaleCenterFromSize(config.hitTargetSize)
        : {
            cx: cellBBox.x + cellBBox.width / 2,
            cy: cellBBox.y + cellBBox.height / 2,
          });

    const hitTarget = (() => {
      if (!useHitTarget || !config.hitTargetSize) return frame;

      const externalPos = config.externalHitPositions?.[frameId];
      if (externalPos && hitLayer) {
        const size = {
          x: externalPos.x + (config.hitTargetSize.x ?? 0),
          y: externalPos.y + (config.hitTargetSize.y ?? 0),
          width: config.hitTargetSize.width,
          height: config.hitTargetSize.height,
        };
        return ensureHitTarget(hitLayer, size, frameId);
      }

      return ensureHitTarget(frame, config.hitTargetSize);
    })();

    if (config.disableFramePointerEvents) {
      frame.style.pointerEvents = "none";
    }

    if (!(hitTarget instanceof SVGGraphicsElement)) continue;

    const hoverExcludedLocalIds = config.scaleExcludeIdsPerCell?.[frameId];
    const hoverExcludedElements = resolveElementsByLocalIds(
      frame,
      config.scopedIdPrefix,
      hoverExcludedLocalIds,
    );

    const replayElements = filterReplayElements(
      getReplayElementsForCell(frame, frameId, config, skipFrameRoot),
      config.scopedIdPrefix,
      hoverExcludedLocalIds,
    );

    const onEnter = () => {
      if (isPlaying(root)) return;

      setHoverExcludedVisibility(hoverExcludedElements, false);

      if (isHeld(root) && replayElements.length) {
        replayFrameAnimations(
          frame,
          replayElements,
          config.scopedIdPrefix,
          config.replaySeekMsByElementId,
          config.replaySeekMsPerCell?.[frameId],
        );
      }

      animateCellScale(cell, hoverScale(), center);
    };

    const onLeave = () => {
      if (isHeld(root)) {
        holdFrameAnimations(frame, replayElements);
      }
      setHoverExcludedVisibility(hoverExcludedElements, true);
      animateCellScale(cell, 1, center);
    };

    hitTarget.addEventListener("mouseenter", onEnter, { signal });
    hitTarget.addEventListener("mouseleave", onLeave, { signal });
  }
}

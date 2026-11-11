import { archiveProjectHref } from "@/lib/archive/content";

/** Alt landing expand grid — Figma Desktop - Landing alt (1174:52). */

export const LANDING_ALT_COLS = 12;

export type LandingAltCard = {
  id: string;
  label: string;
  image: string;
  /** Site-grid column span at rest (1–12). */
  cols: number;
  /** Intrinsic export size — used to lock cover scale while revealing crop. */
  intrinsicWidth: number;
  intrinsicHeight: number;
  href?: string;
};

export const landingAltCards: readonly LandingAltCard[] = [
  {
    id: "said-differently",
    label: "Said Differently",
    image: "/home/landing-alt/said-differently.png",
    cols: 6,
    intrinsicWidth: 1442,
    intrinsicHeight: 604,
  },
  {
    id: "brightspeed",
    label: "Brightspeed",
    image: "/home/landing-alt/brightspeed.png",
    cols: 6,
    intrinsicWidth: 1442,
    intrinsicHeight: 604,
    href: "/work/brightspeed",
  },
  {
    id: "dobel",
    label: "Maestro Dobel Tequila",
    image: "/home/landing-alt/dobel.png",
    cols: 5,
    intrinsicWidth: 1202,
    intrinsicHeight: 604,
  },
  {
    id: "corona",
    label: "Corona La Playa Vibes",
    image: "/home/landing-alt/corona.png",
    cols: 3,
    intrinsicWidth: 724,
    intrinsicHeight: 604,
    href: archiveProjectHref("corona"),
  },
  {
    id: "pizza-hut",
    label: "Pizza Hut",
    image: "/home/landing-alt/pizza-hut.png",
    cols: 4,
    intrinsicWidth: 962,
    intrinsicHeight: 604,
    href: archiveProjectHref("pizza-hut"),
  },
  {
    id: "bealls",
    label: "Bealls Inc.",
    image: "/home/landing-alt/bealls.png",
    cols: 6,
    intrinsicWidth: 1444,
    intrinsicHeight: 604,
    href: "/work/bealls",
  },
  {
    id: "philadelphia",
    label: "Philadelphia",
    image: "/home/landing-alt/philadelphia.png",
    cols: 3,
    intrinsicWidth: 724,
    intrinsicHeight: 604,
  },
  {
    id: "divvy",
    label: "Divvy",
    image: "/home/landing-alt/divvy.png",
    cols: 3,
    intrinsicWidth: 720,
    intrinsicHeight: 604,
    href: archiveProjectHref("divvy"),
  },
] as const;

/** Resting rows — Figma column tracks. */
export const landingAltRows = [
  ["said-differently", "brightspeed"],
  ["dobel", "corona", "pizza-hut"],
  ["bealls", "philadelphia", "divvy"],
] as const;

/** Live topology — three rows of card ids (cycles as panels are displaced). */
export type LandingAltArrangement = string[][];

/**
 * open: selection grows; origin siblings collapse; host copies expand in.
 * settled: origin copies dropped; only host instances remain.
 * closing: reverse toward a snapshot arrangement.
 */
export type LandingAltExpandPhase = "open" | "settled" | "closing";

export type LandingAltLayoutItem = {
  card: LandingAltCard;
  cols: number;
  /** Resting column span — media scale locks to this, not the live span. */
  restingCols: number;
  /** Shrinking toward 0 (origin push-out or host reverse). */
  collapsing?: boolean;
  /** Growing in from 0 (host enter or home restore). */
  entering?: boolean;
};

export type LandingAltLayoutRow = {
  id: string;
  tall: boolean;
  /** Row holding the expanded selection (scroll target). */
  focused?: boolean;
  items: LandingAltLayoutItem[];
};

/** One undo frame — arrangement (+ optional expanded card) before an expand. */
export type LandingAltExpandSnapshot = {
  arrangement: LandingAltArrangement;
  expandedId: string | null;
};

/** Ephemeral About panel — inserted on demand, removed on dismiss (never rests). */
export const LANDING_ALT_ABOUT_ID = "about";

export const landingAltAboutCard: LandingAltCard = {
  id: LANDING_ALT_ABOUT_ID,
  label: "About",
  image: "",
  cols: 6,
  intrinsicWidth: 1442,
  intrinsicHeight: 604,
};

export function landingAltCardById(id: string) {
  if (id === LANDING_ALT_ABOUT_ID) return landingAltAboutCard;
  return landingAltCards.find((card) => card.id === id);
}

export function removeAboutFromArrangement(
  arrangement: LandingAltArrangement,
): LandingAltArrangement {
  return arrangement.map((row) =>
    row.filter((id) => id !== LANDING_ALT_ABOUT_ID),
  );
}

/**
 * Insert About in the middle of `rowIndex`, rebalance 2–4, then re-pin About
 * to the middle of that row so spill/pull can't relocate it.
 */
export function arrangementWithAboutAtRow(
  arrangement: LandingAltArrangement,
  rowIndex: number,
): LandingAltArrangement {
  const clamped = Math.max(0, Math.min(2, rowIndex));
  const base = removeAboutFromArrangement(arrangement);
  const next = cloneArrangement(base);
  const row = next[clamped] ?? [];
  row.splice(Math.floor(row.length / 2), 0, LANDING_ALT_ABOUT_ID);
  next[clamped] = row;

  const hosts = new Map<number, string[]>();
  for (let index = 0; index < 3; index += 1) {
    hosts.set(index, [...(next[index] ?? [])]);
  }
  rebalanceHosts(hosts, [0, 1, 2]);

  const result = removeAboutFromArrangement(
    [0, 1, 2].map((index) => hosts.get(index) ?? []),
  );
  const pinned = result[clamped] ?? [];
  pinned.splice(Math.floor(pinned.length / 2), 0, LANDING_ALT_ABOUT_ID);
  result[clamped] = pinned;

  // Spill overflow from the pinned row without moving About.
  while ((result[clamped]?.length ?? 0) > LANDING_ALT_HOST_MAX) {
    const pinnedRow = result[clamped] ?? [];
    let moved = false;
    for (let i = pinnedRow.length - 1; i >= 0; i -= 1) {
      if (pinnedRow[i] === LANDING_ALT_ABOUT_ID) continue;
      const id = pinnedRow.splice(i, 1)[0];
      for (const other of [0, 1, 2]) {
        if (other === clamped) continue;
        if ((result[other]?.length ?? 0) >= LANDING_ALT_HOST_MAX) continue;
        result[other] = [...(result[other] ?? []), id];
        moved = true;
        break;
      }
      break;
    }
    if (!moved) break;
  }

  return result;
}

export function cloneArrangement(
  arrangement: LandingAltArrangement,
): LandingAltArrangement {
  return arrangement.map((row) => [...row]);
}

export function restingArrangement(): LandingAltArrangement {
  return landingAltRows.map((row) => [...row]);
}

export function findArrangementRow(
  arrangement: LandingAltArrangement,
  id: string,
): number {
  return arrangement.findIndex((row) => row.includes(id));
}

/**
 * Size of the image when cover-scaled to a resting panel — fixed on expand so
 * growing the clip reveals overflow instead of resizing the art.
 */
export function coverPaintedSize(
  card: LandingAltCard,
  panelWidth: number,
  panelHeight: number,
) {
  if (panelWidth <= 0 || panelHeight <= 0) {
    return { width: 0, height: 0 };
  }
  const scale = Math.max(
    panelWidth / card.intrinsicWidth,
    panelHeight / card.intrinsicHeight,
  );
  return {
    width: card.intrinsicWidth * scale,
    height: card.intrinsicHeight * scale,
  };
}

/**
 * Pixel width for a column span on the site grid — used so grow/shrink can
 * transition the same property in lockstep (flex-grow cannot).
 */
export function slotWidthPx(
  cols: number,
  gridWidth: number,
  gapPx: number,
) {
  if (cols <= 0 || gridWidth <= 0) return 0;
  const track = Math.max(0, gridWidth - gapPx * (LANDING_ALT_COLS - 1));
  const colWidth = track / LANDING_ALT_COLS;
  return colWidth * cols + gapPx * Math.max(0, cols - 1);
}

function resolveIds(ids: readonly string[]) {
  return ids
    .map((id) => landingAltCardById(id))
    .filter((card): card is LandingAltCard => Boolean(card));
}

/** Unexpanded panels never span more than half the site grid. */
export const LANDING_ALT_UNEXPANDED_MAX_COLS = 6;

/**
 * Scale resting weights into integer spans that sum to 12.
 * - 1 panel: full row (transition fill / expand edge)
 * - 2 panels: always 6 / 6
 * - 3+: weighted, each capped at 6
 */
function scaleToTwelve(cards: LandingAltCard[]): LandingAltLayoutItem[] {
  if (cards.length === 0) return [];
  if (cards.length === 1) {
    return [
      {
        card: cards[0],
        cols: LANDING_ALT_COLS,
        restingCols: cards[0].cols,
      },
    ];
  }

  if (cards.length === 2) {
    return cards.map((card) => ({
      card,
      cols: LANDING_ALT_UNEXPANDED_MAX_COLS,
      restingCols: card.cols,
    }));
  }

  const maxCols = LANDING_ALT_UNEXPANDED_MAX_COLS;
  const weights = cards.map((card) => Math.max(1, card.cols));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const raw = weights.map((weight) => (weight / total) * LANDING_ALT_COLS);
  const floors = raw.map((value) =>
    Math.min(maxCols, Math.max(1, Math.floor(value))),
  );
  let used = floors.reduce((sum, value) => sum + value, 0);

  while (used > LANDING_ALT_COLS) {
    let best = -1;
    for (let i = 0; i < floors.length; i += 1) {
      if (floors[i] <= 1) continue;
      if (best < 0 || floors[i] > floors[best]) best = i;
    }
    if (best < 0) break;
    floors[best] -= 1;
    used -= 1;
  }

  const order = raw
    .map((value, index) => ({ index, frac: value - Math.floor(value) }))
    .sort((a, b) => b.frac - a.frac);

  let rem = LANDING_ALT_COLS - used;
  let cursor = 0;
  while (rem > 0 && order.length > 0) {
    const index = order[cursor % order.length].index;
    if (floors[index] < maxCols) {
      floors[index] += 1;
      rem -= 1;
    }
    cursor += 1;
    // Avoid infinite loop if every panel is already capped.
    if (cursor > order.length * maxCols) break;
  }

  // If remainder remains because of caps, give to anyone still under max
  // (shouldn't happen for 3–4 panels on a 12-col row with max 6).
  while (rem > 0) {
    let best = -1;
    for (let i = 0; i < floors.length; i += 1) {
      if (floors[i] >= maxCols) continue;
      if (best < 0 || floors[i] < floors[best]) best = i;
    }
    if (best < 0) break;
    floors[best] += 1;
    rem -= 1;
  }

  return cards.map((card, index) => ({
    card,
    cols: floors[index],
    restingCols: card.cols,
  }));
}

/** Unexpanded rows stay in this band after redistribute. */
export const LANDING_ALT_HOST_MIN = 2;
export const LANDING_ALT_HOST_MAX = 4;

function moveLast(from: string[], to: string[]) {
  const id = from.pop();
  if (id === undefined) return false;
  to.unshift(id);
  return true;
}

/**
 * Two 2-panel rows are always 6/6 each — four equal panels that read as a
 * 2×2. Prefer 3/3/2: move one panel off a 4-panel row onto a 2-panel row.
 */
function breakTwinPairRows(
  hosts: Map<number, string[]>,
  hostIndexes: number[],
) {
  if (hostIndexes.length < 3) return;

  // 2/2/4 (any order) → 3/2/3 or 2/3/3 — at most one equal pair row.
  for (;;) {
    const pairRows: number[] = [];
    const quadRows: number[] = [];
    for (const index of hostIndexes) {
      const length = hosts.get(index)?.length ?? 0;
      if (length === 2) pairRows.push(index);
      if (length === 4) quadRows.push(index);
    }
    if (pairRows.length < 2 || quadRows.length < 1) return;

    const donor = hosts.get(quadRows[0]);
    const receiver = hosts.get(pairRows[0]);
    if (!donor || !receiver) return;
    if (!moveLast(donor, receiver)) return;
  }
}

/**
 * Spill overflows downward first (then upward if needed); fill short rows by
 * pulling from above (then any surplus) so every host lands in [MIN, MAX].
 * With three rows, also avoid twin 2-panel rows (2×2 of equal spans).
 */
function rebalanceHosts(
  hosts: Map<number, string[]>,
  hostIndexes: number[],
) {
  const sorted = [...hostIndexes].sort((a, b) => a - b);

  const spillOverflow = (preferDown: boolean) => {
    for (let i = 0; i < sorted.length; i += 1) {
      const row = sorted[i];
      const current = hosts.get(row);
      if (!current) continue;

      while (current.length > LANDING_ALT_HOST_MAX) {
        let moved = false;
        const search = preferDown
          ? sorted.slice(i + 1)
          : [...sorted.slice(0, i)].reverse();

        for (const targetIndex of search) {
          const target = hosts.get(targetIndex);
          if (!target || target.length >= LANDING_ALT_HOST_MAX) continue;
          moveLast(current, target);
          moved = true;
          break;
        }
        if (!moved) break;
      }
    }
  };

  spillOverflow(true);
  spillOverflow(false);

  // Undersized ← pull from above, then any surplus host.
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const row = sorted[i];
    const current = hosts.get(row);
    if (!current) continue;

    while (current.length < LANDING_ALT_HOST_MIN) {
      let donor: string[] | null = null;

      for (let j = i - 1; j >= 0; j -= 1) {
        const above = hosts.get(sorted[j]);
        if (above && above.length > LANDING_ALT_HOST_MIN) {
          donor = above;
          break;
        }
      }

      if (!donor) {
        for (const other of sorted) {
          if (other === row) continue;
          const candidate = hosts.get(other);
          if (candidate && candidate.length > LANDING_ALT_HOST_MIN) {
            donor = candidate;
            break;
          }
        }
      }

      if (!donor) break;
      moveLast(donor, current);
    }
  }

  breakTwinPairRows(hosts, hostIndexes);
}

/**
 * Place displaced siblings onto host rows of a live arrangement.
 * - Unexpanded rows end with 2–4 panels.
 * - Prefer left → upper / right → lower; top expand packs below only;
 *   bottom expand packs upward first.
 * - Spill extras downward; pull from above to satisfy the minimum.
 */
export function arrangementAfterExpand(
  arrangement: LandingAltArrangement,
  expandedId: string,
): LandingAltArrangement {
  const expandRowIndex = findArrangementRow(arrangement, expandedId);
  if (expandRowIndex < 0) return cloneArrangement(arrangement);

  const expandCards = arrangement[expandRowIndex] ?? [];
  const expandPos = expandCards.indexOf(expandedId);
  if (expandPos < 0) return cloneArrangement(arrangement);

  const left = expandCards.slice(0, expandPos);
  const right = expandCards.slice(expandPos + 1);
  const displaced = [...left, ...right];
  const hostIndexes = [0, 1, 2].filter((index) => index !== expandRowIndex);

  if (hostIndexes.length === 0) {
    const solo = cloneArrangement(arrangement);
    solo[expandRowIndex] = [expandedId];
    return solo;
  }

  const hosts = new Map<number, string[]>();
  for (const index of hostIndexes) {
    hosts.set(
      index,
      (arrangement[index] ?? []).filter((id) => id !== expandedId),
    );
  }

  const sortedHosts = [...hostIndexes].sort((a, b) => a - b);
  const upper = sortedHosts[0];
  const lower = sortedHosts[sortedHosts.length - 1];

  if (expandRowIndex === 0) {
    // Top expand — pack onto the nearest row below; spill continues downward.
    const nearestBelow = hosts.get(sortedHosts[0]);
    if (nearestBelow) nearestBelow.push(...displaced);
  } else if (expandRowIndex === arrangement.length - 1) {
    // Bottom expand — pack onto the topmost host so overflow can spill down.
    const topmost = hosts.get(sortedHosts[0]);
    if (topmost) topmost.push(...displaced);
  } else {
    // Middle — left tends up, right tends down.
    const upperRow = hosts.get(upper);
    const lowerRow = hosts.get(lower);
    if (upperRow) upperRow.push(...left);
    if (lowerRow) lowerRow.unshift(...right);
  }

  rebalanceHosts(hosts, hostIndexes);

  const next: LandingAltArrangement = [[], [], []];
  next[expandRowIndex] = [expandedId];
  for (const index of hostIndexes) {
    next[index] = hosts.get(index) ?? [];
  }
  return next;
}

/**
 * Collapse to an unexpanded grid: keep live row membership, then rebalance so
 * every row has 2–4 panels (three rows, no gaps, nothing tall).
 */
export function flattenArrangement(
  arrangement: LandingAltArrangement,
): LandingAltArrangement {
  const hosts = new Map<number, string[]>();
  for (let index = 0; index < 3; index += 1) {
    hosts.set(
      index,
      (arrangement[index] ?? []).filter((id) => id !== LANDING_ALT_ABOUT_ID),
    );
  }
  rebalanceHosts(hosts, [0, 1, 2]);
  return [0, 1, 2].map((index) => hosts.get(index) ?? []);
}

function idleLayout(arrangement: LandingAltArrangement): LandingAltLayoutRow[] {
  return arrangement.map((ids, index) => {
    const cards = resolveIds(ids);
    return {
      id: `row-${index}`,
      tall: false,
      items: scaleToTwelve(cards),
    } satisfies LandingAltLayoutRow;
  });
}

function settledLayout(
  arrangement: LandingAltArrangement,
  expandedId: string,
): LandingAltLayoutRow[] {
  return arrangement.map((ids, index) => {
    const focused = ids.length === 1 && ids[0] === expandedId;
    const cards = resolveIds(ids);

    if (focused) {
      const card = landingAltCardById(expandedId);
      if (!card) {
        return { id: `row-${index}`, tall: false, items: [] };
      }
      return {
        id: `row-${index}`,
        tall: true,
        focused: true,
        items: [
          {
            card,
            cols: LANDING_ALT_COLS,
            restingCols: card.cols,
          },
        ],
      };
    }

    return {
      id: `row-${index}`,
      tall: false,
      items: scaleToTwelve(cards),
    };
  });
}

function hostEnterItems(
  baseIds: readonly string[],
  afterIds: readonly string[],
  mode: "enter-seed" | "enter-live" | "shared",
): LandingAltLayoutItem[] {
  const baseSet = new Set(baseIds);
  const afterCards = resolveIds(afterIds);
  const residents = afterCards.filter((card) => baseSet.has(card.id));
  const newcomers = afterCards.filter((card) => !baseSet.has(card.id));

  if (mode === "enter-seed") {
    return [
      ...scaleToTwelve(residents),
      ...newcomers.map((card) => ({
        card,
        cols: 0,
        restingCols: card.cols,
        entering: true as const,
      })),
    ];
  }

  if (mode === "shared") {
    return scaleToTwelve(afterCards);
  }

  return scaleToTwelve(afterCards).map((item) => ({
    ...item,
    entering: !baseSet.has(item.card.id),
  }));
}

function hostExitItems(
  currentIds: readonly string[],
  targetIds: readonly string[],
  mode: "shared" | "exit-live",
): LandingAltLayoutItem[] {
  const currentCards = resolveIds(currentIds);
  const targetCards = resolveIds(targetIds);
  const currentSet = new Set(currentIds);
  const targetSet = new Set(targetIds);

  const scaledCurrent = scaleToTwelve(currentCards);
  const currentSizeById = new Map(
    scaledCurrent.map((item) => [item.card.id, item] as const),
  );
  const scaledTarget = scaleToTwelve(targetCards);
  const targetSizeById = new Map(
    scaledTarget.map((item) => [item.card.id, item] as const),
  );

  const leavers = currentCards.filter((card) => !targetSet.has(card.id));

  // Target order first (so live → idle never reorders), then collapsing leavers.
  if (mode === "shared") {
    const items: LandingAltLayoutItem[] = targetCards.map((card) => {
      if (currentSet.has(card.id)) {
        return (
          currentSizeById.get(card.id) ?? {
            card,
            cols: card.cols,
            restingCols: card.cols,
          }
        );
      }
      return {
        card,
        cols: 0,
        restingCols: card.cols,
        entering: true as const,
      };
    });

    for (const card of leavers) {
      items.push(
        currentSizeById.get(card.id) ?? {
          card,
          cols: card.cols,
          restingCols: card.cols,
        },
      );
    }
    return items;
  }

  const items: LandingAltLayoutItem[] = targetCards.map((card) => {
    const targetItem = targetSizeById.get(card.id)!;
    if (!currentSet.has(card.id)) {
      return { ...targetItem, entering: true as const };
    }
    return targetItem;
  });

  for (const card of leavers) {
    items.push({
      card,
      cols: 0,
      restingCols: card.cols,
      collapsing: true,
    });
  }

  return items;
}

export type LandingAltLayoutOptions = {
  /**
   * Dual-instance seed frame. When false:
   * - open: host copies mount at 0 before growing in
   * - closing: home copies mount at 0 / hosts stay shared before reversing
   */
  hostReflowLive?: boolean;
  /**
   * Topology to expand from (open) or the committed settled/rest rows
   * (settled / idle). Defaults to the Figma resting rows.
   */
  arrangement?: LandingAltArrangement;
  /** Close peel-back target. Defaults to resting rows. */
  closeTarget?: LandingAltArrangement;
  /** When closing toward a prior settled expand, that card id (for tall row). */
  closeExpandedId?: string | null;
  /** Expanded panel leaves the grid entirely (About dismiss). */
  closeDismiss?: boolean;
};

/**
 * Always three rows. Expand uses the live arrangement so a displaced panel
 * grows on the row it currently occupies — no snap back to original homes.
 */
export function buildLandingAltLayout(
  expandedId: string | null,
  phase: LandingAltExpandPhase | null = null,
  options: LandingAltLayoutOptions = {},
): LandingAltLayoutRow[] {
  const arrangement = options.arrangement ?? restingArrangement();
  const hostReflowLive = options.hostReflowLive ?? true;

  if (!expandedId || !phase) {
    return idleLayout(arrangement);
  }

  if (phase === "settled") {
    return settledLayout(arrangement, expandedId);
  }

  if (phase === "closing") {
    const target = options.closeTarget ?? restingArrangement();
    const closeExpandedId = options.closeExpandedId ?? null;
    const closeDismiss = options.closeDismiss ?? false;
    const rowIndex = findArrangementRow(arrangement, expandedId);
    if (rowIndex < 0) return idleLayout(target);

    const expandedCard = landingAltCardById(expandedId);
    if (!expandedCard) return idleLayout(target);

    const targetExpandIds = target[rowIndex] ?? [];

    return [0, 1, 2].map((index) => {
      const targetIds = target[index] ?? [];
      const targetFocused =
        Boolean(closeExpandedId) &&
        targetIds.length === 1 &&
        targetIds[0] === closeExpandedId;

      if (index === rowIndex) {
        if (!hostReflowLive) {
          const enteringTargets = targetExpandIds
            .filter((id) => id !== expandedId)
            .map((id) => {
              const card = landingAltCardById(id);
              if (!card) {
                return {
                  card: expandedCard,
                  cols: 0,
                  restingCols: expandedCard.cols,
                  entering: true as const,
                };
              }
              return {
                card,
                cols: 0,
                restingCols: card.cols,
                entering: true as const,
              };
            });

          return {
            id: `row-${index}`,
            tall: true,
            focused: true,
            items: [
              {
                card: expandedCard,
                cols: LANDING_ALT_COLS,
                restingCols: expandedCard.cols,
              },
              ...enteringTargets,
            ],
          };
        }

        const expandedStays = targetExpandIds.includes(expandedId);
        const restored = scaleToTwelve(
          resolveIds(
            expandedStays
              ? targetExpandIds
              : targetExpandIds.filter((id) => id !== expandedId),
          ),
        );

        // Leaving this row (About dismiss, or flatten moved the selection) —
        // keep a collapsing copy so it doesn't vanish and pop elsewhere.
        if (closeDismiss || !expandedStays) {
          return {
            id: `row-${index}`,
            tall: false,
            focused: true,
            items: [
              {
                card: expandedCard,
                cols: 0,
                restingCols: expandedCard.cols,
                collapsing: true,
              },
              ...restored,
            ],
          };
        }

        return {
          id: `row-${index}`,
          tall: targetFocused,
          focused: true,
          items: restored,
        };
      }

      if (!hostReflowLive) {
        return {
          id: `row-${index}`,
          tall: false,
          items: hostExitItems(
            arrangement[index] ?? [],
            targetIds,
            "shared",
          ),
        };
      }

      return {
        id: `row-${index}`,
        tall: targetFocused,
        focused: targetFocused || undefined,
        items: hostExitItems(
          arrangement[index] ?? [],
          targetIds,
          "exit-live",
        ),
      };
    });
  }

  // open — grow on the row the card occupies in the live base arrangement
  const rowIndex = findArrangementRow(arrangement, expandedId);
  if (rowIndex < 0) return idleLayout(arrangement);

  const expandedCard = landingAltCardById(expandedId);
  if (!expandedCard) return idleLayout(arrangement);

  const expandIds = arrangement[rowIndex] ?? [];
  const after = arrangementAfterExpand(arrangement, expandedId);

  return [0, 1, 2].map((index) => {
    if (index === rowIndex) {
      return {
        id: `row-${index}`,
        tall: true,
        focused: true,
        items: expandIds.map((id) => {
          const card = landingAltCardById(id);
          if (!card) {
            return {
              card: expandedCard,
              cols: 0,
              restingCols: expandedCard.cols,
              collapsing: true,
            };
          }
          if (id === expandedId) {
            return {
              card,
              cols: LANDING_ALT_COLS,
              restingCols: card.cols,
            };
          }
          return {
            card,
            cols: 0,
            restingCols: card.cols,
            collapsing: true,
          };
        }),
      };
    }

    return {
      id: `row-${index}`,
      tall: false,
      items: hostEnterItems(
        arrangement[index] ?? [],
        after[index] ?? [],
        hostReflowLive ? "enter-live" : "enter-seed",
      ),
    };
  });
}

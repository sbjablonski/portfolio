const URL_ATTRS = [
  "fill",
  "clip-path",
  "mask",
  "filter",
  "marker-start",
  "marker-mid",
  "marker-end",
] as const;

function rewriteUrlRefs(value: string, idMap: Map<string, string>) {
  return value.replace(/url\(#([^)]+)\)/g, (match, ref: string) => {
    const next = idMap.get(ref);
    return next ? `url(#${next})` : match;
  });
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Replace `#id` selectors without matching longer ids or scoped prefixes (`#home` vs `#home-centric-…`). */
function replaceStyleIdSelector(text: string, oldId: string, newId: string) {
  return text.replace(
    new RegExp(`#${escapeRegExp(oldId)}(?![a-zA-Z0-9_-])`, "g"),
    `#${newId}`,
  );
}

/** Scope ids/keyframes per panel — duplicate ids across inline SVGs break CSS selectors. */
export function scopeSvgIds(markup: string, slug: string) {
  if (typeof DOMParser === "undefined") return markup;

  const prefix = `${slug.toLowerCase().replace(/[^a-z0-9-]/g, "-")}--`;
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = doc.documentElement;
  const idMap = new Map<string, string>();

  for (const el of root.querySelectorAll("[id]")) {
    const elId = el.getAttribute("id");
    if (!elId || elId.startsWith(prefix)) continue;
    idMap.set(elId, `${prefix}${elId}`);
  }

  for (const el of root.querySelectorAll("[id]")) {
    const elId = el.getAttribute("id");
    if (!elId) continue;
    const nextId = idMap.get(elId);
    if (nextId) el.setAttribute("id", nextId);
  }

  for (const el of root.querySelectorAll("*")) {
    for (const name of URL_ATTRS) {
      const value = el.getAttribute(name);
      if (value?.includes("url(#")) {
        el.setAttribute(name, rewriteUrlRefs(value, idMap));
      }
    }

    for (const name of ["href", "xlink:href"] as const) {
      const value = el.getAttribute(name);
      if (value?.startsWith("#")) {
        const next = idMap.get(value.slice(1));
        if (next) el.setAttribute(name, `#${next}`);
      }
    }
  }

  for (const style of root.querySelectorAll("style")) {
    let text = style.textContent ?? "";
    const entries = [...idMap.entries()].sort((a, b) => b[0].length - a[0].length);
    for (const [oldId, newId] of entries) {
      text = replaceStyleIdSelector(text, oldId, newId);
      text = text.replaceAll(`kf_${oldId}_`, `kf_${newId}_`);
    }
    style.textContent = text;
  }

  return new XMLSerializer().serializeToString(root);
}

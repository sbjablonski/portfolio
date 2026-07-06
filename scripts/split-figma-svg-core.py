#!/usr/bin/env python3
"""Extract photos + vector layers from Figma Motion SVG exports."""

from __future__ import annotations

import base64
import json
import math
import re
import subprocess
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any
from xml.etree import ElementTree as ET

SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
NS = {"svg": SVG_NS, "xlink": XLINK_NS}

# @2x target max dimensions per extracted image index (1-based).
IMAGE_TARGETS_BY_SLUG: dict[str, dict[int, tuple[int, int, str]]] = {
    "poster-grid": {
        1: (580, 122, "Gradient strip texture"),
        2: (220, 520, "Poster_8 column reveal"),
        3: (220, 520, "Poster_8 column reveal"),
        4: (220, 520, "Poster_8 column reveal"),
        5: (220, 520, "Poster_7 wipe slice"),
        6: (520, 520, "Poster_7 main photo"),
        7: (520, 520, "Poster_5 main photo"),
        8: (520, 520, "Poster_4 main photo"),
        9: (520, 520, "Poster_2 main photo"),
    },
}

SLUGS_WITHOUT_VECTOR_TS = frozenset({"poster-grid"})
# Keep Figma pattern fills, clip paths, and layer order — only externalize image hrefs.
SLUGS_VECTOR_ONLY = frozenset({"poster-grid"})


def local(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def attr(el: ET.Element, name: str, default: str | None = None) -> str | None:
    return el.get(name) or el.get(f"{{{SVG_NS}}}{name}") or default


def parse_number(value: str | None, default: float = 0.0) -> float:
    if value is None:
        return default
    value = value.strip()
    if not value:
        return default
    return float(value)


def parse_transform(transform: str | None) -> list[list[float]]:
    if not transform:
        return [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

    matrix = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]

    for match in re.finditer(
        r"(matrix|translate|scale|rotate)\(([^)]+)\)", transform
    ):
        kind = match.group(1)
        parts = [p.strip() for p in re.split(r"[,\s]+", match.group(2).strip()) if p]

        if kind == "matrix" and len(parts) >= 6:
            a, b, c, d, e, f = map(float, parts[:6])
            m = [[a, c, e], [b, d, f], [0, 0, 1]]
        elif kind == "translate":
            tx = float(parts[0]) if parts else 0.0
            ty = float(parts[1]) if len(parts) > 1 else 0.0
            m = [[1, 0, tx], [0, 1, ty], [0, 0, 1]]
        elif kind == "scale":
            sx = float(parts[0]) if parts else 1.0
            sy = float(parts[1]) if len(parts) > 1 else sx
            m = [[sx, 0, 0], [0, sy, 0], [0, 0, 1]]
        elif kind == "rotate":
            angle = math.radians(float(parts[0]))
            cos_a, sin_a = math.cos(angle), math.sin(angle)
            if len(parts) >= 3:
                cx, cy = float(parts[1]), float(parts[2])
                t1 = [[1, 0, cx], [0, 1, cy], [0, 0, 1]]
                r = [[cos_a, -sin_a, 0], [sin_a, cos_a, 0], [0, 0, 1]]
                t2 = [[1, 0, -cx], [0, 1, -cy], [0, 0, 1]]
                m = multiply(t2, multiply(r, t1))
            else:
                m = [[cos_a, -sin_a, 0], [sin_a, cos_a, 0], [0, 0, 1]]
        else:
            continue

        matrix = multiply(matrix, m)

    return matrix


def multiply(a: list[list[float]], b: list[list[float]]) -> list[list[float]]:
    result = [[0.0, 0.0, 0.0] for _ in range(3)]
    for i in range(3):
        for j in range(3):
            result[i][j] = sum(a[i][k] * b[k][j] for k in range(3))
    return result


def apply(matrix: list[list[float]], x: float, y: float) -> tuple[float, float]:
    nx = matrix[0][0] * x + matrix[0][1] * y + matrix[0][2]
    ny = matrix[1][0] * x + matrix[1][1] * y + matrix[1][2]
    return nx, ny


def rect_corners(
    x: float, y: float, width: float, height: float
) -> list[tuple[float, float]]:
    return [(x, y), (x + width, y), (x + width, y + height), (x, y + height)]


def bounds_from_points(points: list[tuple[float, float]]) -> dict[str, float]:
    xs = [p[0] for p in points]
    ys = [p[1] for p in points]
    min_x, max_x = min(xs), max(xs)
    min_y, max_y = min(ys), max(ys)
    return {
        "x": min_x,
        "y": min_y,
        "width": max(max_x - min_x, 0),
        "height": max(max_y - min_y, 0),
    }


def intersect_bounds(a: dict[str, float], b: dict[str, float]) -> dict[str, float]:
    x1 = max(a["x"], b["x"])
    y1 = max(a["y"], b["y"])
    x2 = min(a["x"] + a["width"], b["x"] + b["width"])
    y2 = min(a["y"] + a["height"], b["y"] + b["height"])
    return {
        "x": x1,
        "y": y1,
        "width": max(x2 - x1, 0),
        "height": max(y2 - y1, 0),
    }


def bounds_area(bounds: dict[str, float]) -> float:
    return bounds["width"] * bounds["height"]


def clamp_to_viewbox(bounds: dict[str, float], view_box: list[float]) -> dict[str, float]:
    vb_x, vb_y, vb_w, vb_h = view_box
    return intersect_bounds(
        bounds,
        {"x": vb_x, "y": vb_y, "width": vb_w, "height": vb_h},
    )


def is_container_clip(bounds: dict[str, float], view_box: list[float]) -> bool:
    vb_area = view_box[2] * view_box[3]
    return bounds_area(bounds) >= vb_area * 0.55


@dataclass
class PhotoLayer:
    image_index: int
    x: float
    y: float
    width: float
    height: float
    z_index: int
    object_fit: str = "cover"
    object_position: str = "center"
    image_width: int | None = None
    image_height: int | None = None
    element_id: str | None = None
    poster_group_id: str | None = None
    insert_parent_id: str | None = None
    insert_index: int = 0
    svg_x: str | None = None
    svg_y: str | None = None
    svg_width: str | None = None
    svg_height: str | None = None
    svg_transform: str | None = None


@dataclass
class SplitResult:
    view_box: list[float]
    background: str | None
    photos: list[PhotoLayer] = field(default_factory=list)
    image_count: int = 0


def find_defs(root: ET.Element) -> ET.Element | None:
    for child in root:
        if local(child.tag) == "defs":
            return child
    return None


def index_by_id(root: ET.Element) -> dict[str, ET.Element]:
    result: dict[str, ET.Element] = {}
    for el in root.iter():
        el_id = attr(el, "id")
        if el_id:
            result[el_id] = el
    return result


def clip_url(value: str | None) -> str | None:
    if not value:
        return None
    match = re.search(r"url\(#([^)]+)\)", value)
    return match.group(1) if match else None


def mask_url(value: str | None) -> str | None:
    return clip_url(value)


def element_bounds(el: ET.Element, matrix: list[list[float]]) -> dict[str, float]:
    tag = local(el.tag)
    if tag == "rect":
        x = parse_number(attr(el, "x"))
        y = parse_number(attr(el, "y"))
        width = parse_number(attr(el, "width"))
        height = parse_number(attr(el, "height"))
        local_matrix = multiply(matrix, parse_transform(attr(el, "transform")))
        points = [apply(local_matrix, px, py) for px, py in rect_corners(x, y, width, height)]
        return bounds_from_points(points)
    if tag == "path":
        d = attr(el, "d") or ""
        nums = [float(n) for n in re.findall(r"-?\d*\.?\d+", d)]
        if len(nums) < 4:
            return {"x": 0, "y": 0, "width": 0, "height": 0}
        xs = nums[0::2]
        ys = nums[1::2]
        local_matrix = multiply(matrix, parse_transform(attr(el, "transform")))
        points = [apply(local_matrix, x, y) for x, y in zip(xs, ys)]
        return bounds_from_points(points)
    return {"x": 0, "y": 0, "width": 0, "height": 0}


def clip_bounds(
    clip_id: str | None, by_id: dict[str, ET.Element], matrix: list[list[float]]
) -> dict[str, float] | None:
    if not clip_id or clip_id not in by_id:
        return None
    clip = by_id[clip_id]
    bounds: list[dict[str, float]] = []
    for child in clip:
        bounds.append(element_bounds(child, matrix))
    if not bounds:
        return None
    result = bounds[0]
    for item in bounds[1:]:
        result = intersect_bounds(result, item) if result["width"] and result["height"] else item
    return result


def mask_bounds(
    mask_id: str | None, by_id: dict[str, ET.Element]
) -> dict[str, float] | None:
    if not mask_id or mask_id not in by_id:
        return None
    mask = by_id[mask_id]
    x = parse_number(attr(mask, "x"))
    y = parse_number(attr(mask, "y"))
    width = parse_number(attr(mask, "width"))
    height = parse_number(attr(mask, "height"))
    if width and height:
        return {"x": x, "y": y, "width": width, "height": height}
    children = list(mask)
    if not children:
        return None
    return element_bounds(children[0], parse_transform(None))


def pattern_image_id(pattern: ET.Element, by_id: dict[str, ET.Element]) -> str | None:
    for child in pattern.iter():
        if local(child.tag) == "use":
            href = attr(child, "href") or attr(child, f"{{{XLINK_NS}}}href")
            if href and href.startswith("#"):
                ref = href[1:]
                ref_el = by_id.get(ref)
                if ref_el is not None and local(ref_el.tag) == "image":
                    return ref
    for child in pattern.iter():
        if local(child.tag) == "image":
            return attr(child, "id")
    return None


def extract_images(root: ET.Element, out_dir: Path) -> dict[str, tuple[int, str]]:
    mapping: dict[str, tuple[int, str]] = {}
    index = 1
    for el in root.iter():
        if local(el.tag) != "image":
            continue
        el_id = attr(el, "id")
        if not el_id or el_id in mapping:
            continue
        href = attr(el, "href") or attr(el, f"{{{XLINK_NS}}}href") or ""
        match = re.match(r"data:image/(\w+);base64,(.+)", href, re.DOTALL)
        if not match:
            continue
        mime = match.group(1).lower()
        ext = "jpg" if mime in ("jpeg", "jpg") else mime
        data = base64.b64decode(match.group(2))
        filename = f"image-{index}.{ext}"
        (out_dir / filename).write_bytes(data)
        mapping[el_id] = (index, ext)
        index += 1
    return mapping


def externalize_image_hrefs(
    root: ET.Element, image_map: dict[str, tuple[int, str]], slug: str
) -> None:
    """Replace embedded data URIs with public motion asset paths."""
    for el in root.iter():
        if local(el.tag) != "image":
            continue
        el_id = attr(el, "id")
        if not el_id or el_id not in image_map:
            continue
        href = attr(el, "href") or attr(el, f"{{{XLINK_NS}}}href") or ""
        if not href.startswith("data:"):
            continue
        index, ext = image_map[el_id]
        external = f"/motion/{slug}/image-{index}.{ext}"
        el.set("href", external)
        el.set(f"{{{XLINK_NS}}}href", external)


def sips_dimensions(path: Path) -> tuple[int, int]:
    result = subprocess.run(
        ["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)],
        capture_output=True,
        text=True,
        check=True,
    )
    width = height = 0
    for line in result.stdout.splitlines():
        if "pixelWidth:" in line:
            width = int(line.split(":")[-1].strip())
        elif "pixelHeight:" in line:
            height = int(line.split(":")[-1].strip())
    return width, height


def optimize_image_file(
    path: Path, max_width: int, max_height: int
) -> dict[str, int | str]:
    before = path.stat().st_size
    width, height = sips_dimensions(path)
    scale = min(max_width / width, max_height / height, 1.0)
    new_width = max(1, int(round(width * scale)))
    new_height = max(1, int(round(height * scale)))

    if scale < 1.0:
        subprocess.run(
            ["sips", "-z", str(new_height), str(new_width), str(path)],
            check=True,
            capture_output=True,
        )

    ext = path.suffix.lower()
    if ext in (".jpg", ".jpeg"):
        subprocess.run(
            [
                "sips",
                "-s",
                "format",
                "jpeg",
                "-s",
                "formatOptions",
                "82",
                str(path),
            ],
            check=True,
            capture_output=True,
        )

    after = path.stat().st_size
    final_width, final_height = sips_dimensions(path)
    return {
        "beforeBytes": before,
        "afterBytes": after,
        "width": final_width,
        "height": final_height,
    }


def optimize_images(
    out_dir: Path, image_map: dict[str, tuple[int, str]], slug: str
) -> list[dict[str, Any]]:
    targets = IMAGE_TARGETS_BY_SLUG.get(slug, {})
    inventory: list[dict[str, Any]] = []

    for _image_id, (index, ext) in sorted(image_map.items(), key=lambda item: item[1][0]):
        path = out_dir / f"image-{index}.{ext}"
        if not path.exists():
            continue

        role = targets.get(index, (2048, 2048, "Unknown"))[2] if index in targets else "Unknown"
        max_width, max_height = targets.get(index, (2048, 2048, role))[:2]
        stats = optimize_image_file(path, max_width, max_height)
        entry = {
            "slug": slug,
            "sourceId": f"image{index - 1}",
            "file": f"image-{index}.{ext}",
            "role": role,
            "targetWidth": max_width,
            "targetHeight": max_height,
            "width": stats["width"],
            "height": stats["height"],
            "beforeBytes": stats["beforeBytes"],
            "afterBytes": stats["afterBytes"],
        }
        inventory.append(entry)
        print(
            f"  {entry['file']}: {stats['beforeBytes']:,} → {stats['afterBytes']:,} bytes "
            f"({stats['width']}×{stats['height']}) — {role}",
            file=sys.stderr,
        )

    return inventory


def rewrite_url_refs(value: str, id_map: dict[str, str]) -> str:
    def repl(match: re.Match[str]) -> str:
        ref = match.group(1)
        return f"url(#{id_map.get(ref, ref)})"

    return re.sub(r"url\(#([^)]+)\)", repl, value)


def prefix_svg_ids(root: ET.Element, slug: str) -> None:
    """Scope ids/keyframes per panel — duplicate ids across inline SVGs break CSS."""
    prefix = re.sub(r"[^a-z0-9-]", "-", slug.lower()) + "--"
    id_map: dict[str, str] = {}

    for el in root.iter():
        el_id = attr(el, "id")
        if not el_id or el_id.startswith(prefix):
            continue
        id_map[el_id] = f"{prefix}{el_id}"
        el.set("id", id_map[el_id])

    url_attrs = ("fill", "clip-path", "mask", "filter", "marker-start", "marker-mid", "marker-end")
    for el in root.iter():
        for name in url_attrs:
            val = attr(el, name)
            if val and "url(#" in val:
                el.set(name, rewrite_url_refs(val, id_map))
        for name in ("href", f"{{{XLINK_NS}}}href"):
            val = attr(el, name)
            if val and val.startswith("#"):
                ref = val[1:]
                if ref in id_map:
                    el.set(name, f"#{id_map[ref]}")

    for el in root.iter():
        if local(el.tag) != "style" or not el.text:
            continue
        text = el.text
        for old_id, new_id in sorted(id_map.items(), key=lambda item: len(item[0]), reverse=True):
            text = text.replace(f"#{old_id}", f"#{new_id}")
            text = text.replace(f"kf_{old_id}_", f"kf_{new_id}_")
        el.text = text


def patch_css(css: str) -> str:
    css = re.sub(r"\binfinite\b", "1", css)
    css = re.sub(
        r"(animation(?:-name)?\s*:\s*[^;]+;)",
        lambda m: m.group(1),
        css,
    )

    def add_fill_mode(block: str) -> str:
        if "animation-fill-mode" in block:
            return block
        if "animation:" not in block and "animation-name:" not in block:
            return block

        closing = block.rfind("}")
        if closing == -1:
            return block

        body = block[:closing]
        lines = body.split("\n")
        indent = "  "
        for line in reversed(lines):
            if line.strip():
                indent = re.match(r"^(\s*)", line).group(1)
                break

        return f"{body}\n{indent}animation-fill-mode: forwards;\n{block[closing:]}"

    css = re.sub(r"#[^{]+\{[^}]+\}", lambda m: add_fill_mode(m.group(0)), css, flags=re.DOTALL)
    return css


def strip_photo_elements(
    root: ET.Element, extracted_elements: set[str]
) -> set[str]:
    parent_map = _parent_map(root)
    patterns_to_remove: set[str] = set()
    poster_groups_affected: set[str] = set()

    for el in list(root.iter()):
        el_id = attr(el, "id")
        if not el_id or el_id not in extracted_elements:
            continue

        group = _poster_group_for_element(el, parent_map)
        if group is not None:
            group_id = attr(group, "id")
            if group_id:
                poster_groups_affected.add(group_id)

        fill = attr(el, "fill") or ""
        if fill.startswith("url(#pattern"):
            pattern_id = fill[5:-1]
            patterns_to_remove.add(pattern_id)
            parent = parent_map.get(el)
            if parent is not None:
                parent.remove(el)

    for pattern_id in patterns_to_remove:
        pattern = None
        for el in root.iter():
            if attr(el, "id") == pattern_id and local(el.tag) == "pattern":
                pattern = el
                break
        if pattern is None:
            continue

        image_ids: set[str] = set()
        for child in pattern.iter():
            if local(child.tag) == "use":
                href = attr(child, "href") or attr(child, f"{{{XLINK_NS}}}href")
                if href and href.startswith("#"):
                    image_ids.add(href[1:])
            elif local(child.tag) == "image":
                image_id = attr(child, "id")
                if image_id:
                    image_ids.add(image_id)

        parent = parent_map.get(pattern)
        if parent is not None:
            parent.remove(pattern)

        for image_id in image_ids:
            image_el = None
            for el in root.iter():
                if attr(el, "id") == image_id and local(el.tag) == "image":
                    image_el = el
                    break
            if image_el is None:
                continue
            image_parent = parent_map.get(image_el)
            if image_parent is not None:
                image_parent.remove(image_el)

    return poster_groups_affected


def _poster_group_for_element(
    el: ET.Element, parent_map: dict[ET.Element, ET.Element]
) -> ET.Element | None:
    current: ET.Element | None = el
    while current is not None and current in parent_map:
        el_id = attr(current, "id") or ""
        if local(current.tag) == "g" and re.search(r"Poster_\d", el_id):
            return current
        current = parent_map.get(current)
    return None


def _is_solid_cell_background(el: ET.Element) -> bool:
    fill = attr(el, "fill") or ""
    if not fill or fill.startswith("url(#") or fill in ("none", "transparent"):
        return False

    tag = local(el.tag)
    if tag == "rect":
        el_id = attr(el, "id") or ""
        return "bg" in el_id.lower() or "_bg_" in el_id

    if tag == "path":
        d = attr(el, "d") or ""
        normalized = re.sub(r"\s+", "", d)
        return "H0V257.994" in normalized or "H0V258" in normalized

    return False


def strip_panel_background_rect(root: ET.Element, view_box: list[float]) -> None:
    """Remove full-panel placeholder background from the vector layer.

    External photos render beneath the vector layer; an opaque artboard rect
    would hide them even where poster cells are otherwise transparent.
    """
    vb_w, vb_h = view_box[2], view_box[3]

    for parent in root.iter():
        if local(parent.tag) != "g":
            continue

        for child in list(parent):
            if local(child.tag) != "rect":
                continue

            el_id = attr(child, "id") or ""
            if "_bg_" not in el_id.lower() and "bg" not in el_id.lower():
                continue

            width = parse_number(attr(child, "width"), 0)
            height = parse_number(attr(child, "height"), 0)
            if abs(width - vb_w) <= 2 and abs(height - vb_h) <= 2:
                parent.remove(child)


def _find_by_id(root: ET.Element, element_id: str) -> ET.Element | None:
    for el in root.iter():
        if attr(el, "id") == element_id:
            return el
    return None


def _move_element_before(
    parent: ET.Element, element: ET.Element, before: ET.Element
) -> None:
    if element not in list(parent) or before not in list(parent):
        return
    parent.remove(element)
    index = list(parent).index(before)
    parent.insert(index, element)


def reorder_poster_grid_layers(root: ET.Element) -> None:
    """Paint decorative blobs beneath typography to match the Figma comp."""
    poster_1 = _find_by_id(root, "Poster_1")
    if poster_1 is not None:
        blob = _find_by_id(poster_1, "Vector_13")
        first_type = _find_by_id(poster_1, "everyday")
        if blob is not None and first_type is not None:
            _move_element_before(poster_1, blob, first_type)

    poster_3 = _find_by_id(root, "Poster_3")
    if poster_3 is not None:
        frame = _find_by_id(poster_3, "Clip_path_frame_9")
        if frame is not None:
            blob = _find_by_id(frame, "Vector_10")
            first_type = _find_by_id(frame, "every")
            if blob is not None and first_type is not None:
                _move_element_before(frame, blob, first_type)

    poster_5 = _find_by_id(root, "Poster_5")
    if poster_5 is not None:
        bleed_frame = _find_by_id(poster_5, "Clip_path_frame_8")
        if bleed_frame is not None:
            duplicate_new = _find_by_id(bleed_frame, "NEW_2")
            if duplicate_new is not None:
                bleed_frame.remove(duplicate_new)


def insert_poster_images(
    root: ET.Element,
    photos: list[PhotoLayer],
    slug: str,
    ext_by_index: dict[int, str],
) -> None:
    """Place external photos where extracted pattern rects lived inside clip frames."""
    for photo in photos:
        if not photo.insert_parent_id:
            continue

        parent = _find_by_id(root, photo.insert_parent_id)
        if parent is None:
            continue

        ext = ext_by_index.get(photo.image_index, "jpg")
        href = f"/motion/{slug}/image-{photo.image_index}.{ext}"

        image_el = ET.Element(f"{{{SVG_NS}}}image")
        image_el.set("id", f"__split_photo_{photo.image_index}")
        image_el.set("href", href)
        image_el.set(f"{{{XLINK_NS}}}href", href)
        if photo.svg_transform:
            image_el.set("transform", photo.svg_transform)
        else:
            if photo.svg_x is not None:
                image_el.set("x", photo.svg_x)
            if photo.svg_y is not None:
                image_el.set("y", photo.svg_y)
        if photo.svg_width is not None:
            image_el.set("width", photo.svg_width)
        if photo.svg_height is not None:
            image_el.set("height", photo.svg_height)
        image_el.set("preserveAspectRatio", "xMidYMid slice")

        index = min(photo.insert_index, len(list(parent)))
        parent.insert(index, image_el)


def strip_poster_cell_backgrounds(root: ET.Element, poster_group_ids: set[str]) -> None:
    """Remove solid placeholder fills from poster cells using external photos."""
    for group_id in poster_group_ids:
        group = None
        for el in root.iter():
            if attr(el, "id") == group_id:
                group = el
                break
        if group is None:
            continue

        for child in list(group):
            if _is_solid_cell_background(child):
                group.remove(child)


def _parent_map(root: ET.Element) -> dict[ET.Element, ET.Element]:
    parent_map: dict[ET.Element, ET.Element] = {}
    for parent in root.iter():
        for child in parent:
            parent_map[child] = parent
    return parent_map


def serialize_svg(root: ET.Element) -> str:
    ET.register_namespace("", SVG_NS)
    ET.register_namespace("xlink", XLINK_NS)
    xml = ET.tostring(root, encoding="unicode")
    xml = re.sub(r' xmlns:NS\d+="[^"]+"', "", xml)
    xml = re.sub(r" NS\d+:href=", " xlink:href=", xml)
    return xml


def bounds_contains(outer: dict[str, float], inner: dict[str, float]) -> bool:
    return (
        inner["x"] >= outer["x"] - 1
        and inner["y"] >= outer["y"] - 1
        and inner["x"] + inner["width"] <= outer["x"] + outer["width"] + 1
        and inner["y"] + inner["height"] <= outer["y"] + outer["height"] + 1
    )


def is_gradient_strip(bounds: dict[str, float]) -> bool:
    if bounds["height"] <= 80 and bounds["width"] >= 200:
        return True
    return bounds["height"] <= 40 and bounds["width"] >= 120


def is_animation_slice(bounds: dict[str, float]) -> bool:
    return min(bounds["width"], bounds["height"]) < 30


def sibling_pattern_count(el: ET.Element, parent_map: dict[ET.Element, ET.Element]) -> int:
    parent = parent_map.get(el)
    if parent is None:
        return 0
    count = 0
    for child in parent:
        fill = attr(child, "fill") or ""
        if fill.startswith("url(#pattern"):
            count += 1
    return count


def is_column_reveal(bounds: dict[str, float]) -> bool:
    return bounds["width"] < 120 and bounds["height"] > 200


def drop_column_reveal_clusters(candidates: list[PhotoLayer]) -> list[PhotoLayer]:
    reveals = [photo for photo in candidates if is_column_reveal(
        {"x": photo.x, "y": photo.y, "width": photo.width, "height": photo.height}
    )]
    drop_ids = set()

    by_row: dict[int, list[PhotoLayer]] = {}
    for photo in reveals:
        row_key = round(photo.y / 20) * 20
        by_row.setdefault(row_key, []).append(photo)

    for row in sorted(by_row.values(), key=lambda items: items[0].y):
        row.sort(key=lambda photo: photo.x)
        cluster = [row[0]]
        for photo in row[1:]:
            previous = cluster[-1]
            gap = photo.x - (previous.x + previous.width)
            if gap < 30:
                cluster.append(photo)
            else:
                if len(cluster) >= 2:
                    drop_ids.update(photo.element_id for photo in cluster if photo.element_id)
                cluster = [photo]
        if len(cluster) >= 2:
            drop_ids.update(photo.element_id for photo in cluster if photo.element_id)

    return [photo for photo in candidates if photo.element_id not in drop_ids]


def dedupe_photo_layers(photos: list[PhotoLayer]) -> list[PhotoLayer]:
    kept: list[PhotoLayer] = []

    for photo in photos:
        bounds = {
            "x": photo.x,
            "y": photo.y,
            "width": photo.width,
            "height": photo.height,
        }

        if is_gradient_strip(bounds) or is_animation_slice(bounds):
            continue

        dominated = False
        for other in photos:
            if other is photo or other.image_index != photo.image_index:
                continue
            other_bounds = {
                "x": other.x,
                "y": other.y,
                "width": other.width,
                "height": other.height,
            }
            if (
                bounds_area(other_bounds) > bounds_area(bounds) * 1.5
                and bounds_contains(other_bounds, bounds)
            ):
                dominated = True
                break

        if dominated:
            continue

        kept.append(photo)

    for index, photo in enumerate(kept):
        photo.z_index = index

    return kept


def collect_photos(
    root: ET.Element,
    by_id: dict[str, ET.Element],
    image_map: dict[str, tuple[int, str]],
    view_box: list[float],
) -> tuple[list[PhotoLayer], set[str]]:
    photos: list[PhotoLayer] = []
    extracted_elements: set[str] = set()
    z_index = 0
    parent_map = _parent_map(root)

    def ancestor_chain(el: ET.Element) -> list[ET.Element]:
        chain = [el]
        current = el
        while current in parent_map:
            current = parent_map[current]
            if local(current.tag) == "svg":
                break
            chain.append(current)
        return list(reversed(chain))

    for el in root.iter():
        fill = attr(el, "fill") or ""
        if not fill.startswith("url(#pattern"):
            continue
        pattern_id = fill[5:-1]
        pattern = by_id.get(pattern_id)
        if pattern is None:
            continue
        image_id = pattern_image_id(pattern, by_id)
        if not image_id or image_id not in image_map:
            continue

        ancestors = ancestor_chain(el)
        matrix = parse_transform(None)
        detail_clips: list[dict[str, float]] = []

        for node in ancestors[:-1]:
            matrix = multiply(matrix, parse_transform(attr(node, "transform")))
            clip = clip_url(attr(node, "clip-path"))
            if not clip:
                continue
            clip_box = clip_bounds(clip, by_id, matrix)
            if not clip_box or is_container_clip(clip_box, view_box):
                continue
            detail_clips.append(clip_box)

        full_matrix = multiply(matrix, parse_transform(attr(el, "transform")))
        element_box = element_bounds(el, full_matrix)

        if detail_clips:
            clip_box = min(detail_clips, key=bounds_area)
            if bounds_area(element_box) > bounds_area(clip_box) * 2:
                bounds = clip_box
            else:
                bounds = intersect_bounds(clip_box, element_box)
                if bounds["width"] <= 0 or bounds["height"] <= 0:
                    bounds = clip_box
        else:
            bounds = element_box

        bounds = clamp_to_viewbox(bounds, view_box)

        if bounds["width"] <= 0 or bounds["height"] <= 0:
            continue

        image_el = by_id.get(image_id)
        image_width = (
            int(parse_number(attr(image_el, "width"), 0)) if image_el is not None else None
        )
        image_height = (
            int(parse_number(attr(image_el, "height"), 0)) if image_el is not None else None
        )

        if image_width and image_height:
            vb_area = view_box[2] * view_box[3]
            if bounds_area(bounds) > vb_area * 0.5:
                if image_width < bounds["width"] * 0.75 or image_height < bounds["height"] * 0.75:
                    continue

        if is_gradient_strip(bounds):
            continue

        if is_animation_slice(bounds):
            continue

        if is_column_reveal(bounds):
            continue

        if bounds["width"] < 120 and sibling_pattern_count(el, parent_map) >= 2:
            continue

        image_index, _image_ext = image_map[image_id]

        el_id = attr(el, "id")
        if not el_id:
            el_id = f"__photo_layer_{z_index}"
            el.set("id", el_id)

        poster_group = _poster_group_for_element(el, parent_map)
        poster_group_id = attr(poster_group, "id") if poster_group is not None else None
        parent = parent_map.get(el)
        insert_parent_id = attr(parent, "id") if parent is not None else None
        insert_index = list(parent).index(el) if parent is not None else 0

        photos.append(
            PhotoLayer(
                image_index=image_index,
                x=round(bounds["x"], 3),
                y=round(bounds["y"], 3),
                width=round(bounds["width"], 3),
                height=round(bounds["height"], 3),
                z_index=z_index,
                image_width=image_width or None,
                image_height=image_height or None,
                element_id=el_id,
                poster_group_id=poster_group_id,
                insert_parent_id=insert_parent_id,
                insert_index=insert_index,
                svg_x=attr(el, "x"),
                svg_y=attr(el, "y"),
                svg_width=attr(el, "width"),
                svg_height=attr(el, "height"),
                svg_transform=attr(el, "transform"),
            )
        )
        extracted_elements.add(el_id)
        z_index += 1

    filtered = drop_column_reveal_clusters(photos)
    deduped = dedupe_photo_layers(filtered)
    extracted = {photo.element_id for photo in deduped if photo.element_id}
    return deduped, extracted


def detect_background(root: ET.Element, view_box: list[float]) -> str | None:
    vb_w, vb_h = view_box[2], view_box[3]
    for el in root.iter():
        if local(el.tag) != "rect":
            continue
        width = parse_number(attr(el, "width"))
        height = parse_number(attr(el, "height"))
        fill = attr(el, "fill")
        if fill and width >= vb_w * 0.9 and height >= vb_h * 0.9:
            return fill
    return None


def split_svg(source: Path, slug: str, project_root: Path) -> SplitResult:
    text = source.read_text(encoding="utf-8", errors="ignore")
    root = ET.fromstring(text)
    view_box_raw = attr(root, "viewBox") or "0 0 1268 700"
    view_box = [float(v) for v in view_box_raw.split()]
    background = detect_background(root, view_box)

    out_dir = project_root / "public" / "motion" / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    image_map = extract_images(root, out_dir)
    inventory = optimize_images(out_dir, image_map, slug)
    externalize_image_hrefs(root, image_map, slug)
    by_id = index_by_id(root)
    if slug in SLUGS_VECTOR_ONLY:
        photos: list[PhotoLayer] = []
        extracted_elements: set[str] = set()
    else:
        photos, extracted_elements = collect_photos(root, by_id, image_map, view_box)

    style_el = None
    for child in root:
        if local(child.tag) == "style":
            style_el = child
            break
    if style_el is not None and style_el.text:
        style_el.text = patch_css(style_el.text)

    if slug not in SLUGS_VECTOR_ONLY:
        poster_groups_affected = strip_photo_elements(root, extracted_elements)
        strip_poster_cell_backgrounds(root, poster_groups_affected)
        strip_panel_background_rect(root, view_box)
    elif slug == "poster-grid":
        reorder_poster_grid_layers(root)

    ext_by_index = {index: ext for _, (index, ext) in image_map.items()}
    prefix_svg_ids(root, slug)

    vector_path = out_dir / "vector.svg"
    vector_path.write_text(serialize_svg(root), encoding="utf-8")

    if slug not in SLUGS_WITHOUT_VECTOR_TS:
        vector_ts_path = project_root / "lib" / "motion" / "split" / f"{slug}.vector.ts"
        vector_ts_path.parent.mkdir(parents=True, exist_ok=True)
        escaped = serialize_svg(root).replace("`", "\\`").replace("${", "\\${")
        vector_ts_path.write_text(
            f'export const {slug.replace("-", "_").upper()}_VECTOR = `{escaped}`;\n',
            encoding="utf-8",
        )

    images_json_path = out_dir / f"{slug}.images.json"
    images_json_path.write_text(json.dumps(inventory, indent=2) + "\n", encoding="utf-8")

    manifest_path = project_root / "lib" / "motion" / "split" / f"{slug}.manifest.ts"

    manifest_photos: list[dict[str, Any]] = []
    manifest_photo_layers = [] if slug in SLUGS_VECTOR_ONLY else photos
    for photo in manifest_photo_layers:
        ext = ext_by_index.get(photo.image_index, "jpg")
        entry: dict[str, Any] = {
            "src": f"/motion/{slug}/image-{photo.image_index}.{ext}",
            "x": photo.x,
            "y": photo.y,
            "width": photo.width,
            "height": photo.height,
            "zIndex": photo.z_index,
            "crop": {
                "objectFit": photo.object_fit,
                "objectPosition": photo.object_position,
            },
        }
        if photo.image_width and photo.image_height:
            entry["intrinsicWidth"] = photo.image_width
            entry["intrinsicHeight"] = photo.image_height
        manifest_photos.append(entry)

    bg_line = f'  background: "{background}",\n' if background else ""
    manifest_path.write_text(
        f"""import type {{ SplitMotionManifest }} from "./types";

export const {slug.replace("-", "_").upper()}_MANIFEST: SplitMotionManifest = {{
  slug: "{slug}",
  viewBox: [{", ".join(str(v) for v in view_box)}],
  aspectRatio: "{int(view_box[2])} / {int(view_box[3])}",
{bg_line}  photos: {json.dumps(manifest_photos, indent=2)},
}};
""",
        encoding="utf-8",
    )

    return SplitResult(
        view_box=view_box,
        background=background,
        photos=photos,
        image_count=len(image_map),
    )


def print_weight_table(
    source: Path, slug: str, project_root: Path, result: SplitResult
) -> None:
    out_dir = project_root / "public" / "motion" / slug
    vector_path = out_dir / "vector.svg"
    photo_bytes = sum(
        path.stat().st_size for path in out_dir.glob("image-*") if path.is_file()
    )
    vector_bytes = vector_path.stat().st_size if vector_path.exists() else 0
    vector_ts_path = project_root / "lib" / "motion" / "split" / f"{slug}.vector.ts"
    vector_ts_bytes = vector_ts_path.stat().st_size if vector_ts_path.exists() else 0

    print("\nWeight table:", file=sys.stderr)
    print(f"  Source SVG:     {source.stat().st_size:>10,} bytes", file=sys.stderr)
    print(f"  vector.svg:     {vector_bytes:>10,} bytes", file=sys.stderr)
    print(f"  Photos total:   {photo_bytes:>10,} bytes", file=sys.stderr)
    print(f"  vector.ts:      {vector_ts_bytes:>10,} bytes", file=sys.stderr)
    print(f"  Photo layers:   {len(result.photos):>10}", file=sys.stderr)


def main() -> None:
    if len(sys.argv) != 4:
        print("Usage: split-figma-svg-core.py <source.svg> <slug> <project_root>")
        sys.exit(1)

    source = Path(sys.argv[1])
    slug = sys.argv[2]
    project_root = Path(sys.argv[3])
    result = split_svg(source, slug, project_root)
    print_weight_table(source, slug, project_root, result)
    print(
        json.dumps(
            {
                "slug": slug,
                "sourceBytes": source.stat().st_size,
                "viewBox": result.view_box,
                "photoLayers": len(result.photos),
                "imageCount": result.image_count,
                "vectorPath": str(project_root / "public" / "motion" / slug / "vector.svg"),
            }
        )
    )


if __name__ == "__main__":
    main()

"""Extract static per-click states from PPTX files.

Standalone preprocessing script. Only simple main-sequence entrance/exit
effects are supported. An unsupported slide is preserved as a static slide.
"""
from __future__ import annotations

import argparse
import copy
import json
import io
import posixpath
import shutil
import subprocess
import tempfile
from dataclasses import dataclass
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from lxml import etree as E
from PIL import Image, UnidentifiedImageError

P = "http://schemas.openxmlformats.org/presentationml/2006/main"
A = "http://schemas.openxmlformats.org/drawingml/2006/main"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
REL = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "http://schemas.openxmlformats.org/package/2006/content-types"
NS = {"p": P, "a": A, "r": R, "rel": REL, "ct": CT}
SLIDE_TYPE = "application/vnd.openxmlformats-officedocument.presentationml.slide+xml"
MAX_PARTS, MAX_BYTES, MAX_STATES = 5000, 256 * 1024**2, 300
MAX_GIF_PIXELS = 32 * 1024**2


def q(ns, name):
    return f"{{{ns}}}{name}"


def parse(data):
    return E.fromstring(data, parser=E.XMLParser(resolve_entities=False, no_network=True, recover=False, huge_tree=False))


def xml(root):
    return E.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)


class Unsupported(ValueError):
    pass


@dataclass(frozen=True)
class Effect:
    shape: str
    paragraphs: tuple[int, int] | None
    visible: bool


def shapes(slide):
    tree = slide.find("p:cSld/p:spTree", NS)
    if tree is None:
        raise Unsupported("missing shape tree")
    result = {}
    for shape in tree:
        # Do not resolve nested descendants accidentally as top-level shapes.
        ids = shape.xpath("./*/p:cNvPr/@id", namespaces=NS)
        if len(ids) == 1:
            result[ids[0]] = shape
    return result


def effect_target(node):
    targets = node.xpath(".//p:cBhvr/p:tgtEl/p:spTgt", namespaces=NS)
    if not targets:
        raise Unsupported("no shape target")
    found = set()
    for target in targets:
        shape_id = target.get("spid")
        if not shape_id:
            raise Unsupported("invalid shape target")
        kids = list(target)
        para = None
        if kids:
            if len(kids) != 1 or kids[0].tag != q(P, "txEl"):
                raise Unsupported("unsupported target subtype")
            ranges = list(kids[0])
            if len(ranges) != 1 or ranges[0].tag != q(P, "pRg"):
                raise Unsupported("only whole paragraph targeting supported")
            try:
                para = (int(ranges[0].get("st")), int(ranges[0].get("end")))
            except (ValueError, TypeError) as exc:
                raise Unsupported("invalid paragraph range") from exc
        found.add((shape_id, para))
    if len(found) != 1:
        raise Unsupported("mixed targets within one effect")
    return next(iter(found))


def click_groups(slide):
    timing = slide.find("p:timing", NS)
    if timing is None:
        return []
    if timing.xpath(".//p:cTn[@nodeType='interactiveSeq']", namespaces=NS):
        raise Unsupported("object-triggered animation")
    seqs = timing.xpath(".//p:cTn[@nodeType='mainSeq']", namespaces=NS)
    if len(seqs) != 1:
        raise Unsupported("unrecognized main sequence")
    seq = seqs[0]
    nodes = seq.xpath(".//p:cTn[@presetClass or @nodeType='clickEffect' or @nodeType='withEffect' or @nodeType='afterEffect']", namespaces=NS)
    if not nodes:
        raise Unsupported("unrecognized animation effects")
    groups = []
    shape_map = shapes(slide)
    for node in nodes:
        kind = node.get("nodeType")
        preset = node.get("presetClass")
        if preset not in {"entr", "exit"}:
            raise Unsupported("effect is not entrance or exit")
        # Require a concrete visibility/animation behavior and reject
        # properties with persistent geometry or appearance changes.
        lh = node.find("p:childTnLst", NS)
        if lh is None or not list(lh):
            raise Unsupported("missing animation behavior")
        for behavior in lh:
            name = E.QName(behavior).localname
            if name not in {"set", "animEffect"}:
                raise Unsupported("unsupported animation behavior")
            if name == "set":
                attrs = behavior.xpath("./p:cBhvr/p:attrNameLst/p:attrName/text()", namespaces=NS)
                values = behavior.xpath("./p:to/p:strVal/@val", namespaces=NS)
                if attrs != ["style.visibility"] or values != ["visible" if preset == "entr" else "hidden"]:
                    raise Unsupported("unrecognized visibility change")
            if name == "animEffect" and behavior.get("transition") != ("in" if preset == "entr" else "out"):
                raise Unsupported("unrecognized animation transition")
        # First release focuses on click-driven animations, not automatic
        # on-load animations. With/After effects collapse to the same endpoint.
        if kind == "clickEffect":
            groups.append([])
        elif kind not in {"withEffect", "afterEffect"} or not groups:
            raise Unsupported("unsupported automatic animation before first click")
        sid, para = effect_target(node)
        if sid not in shape_map:
            raise Unsupported("target is not a top-level shape")
        if para:
            if para[0] < 0 or para[1] < para[0]:
                raise Unsupported("invalid paragraph range")
            body = shape_map[sid].find("p:txBody", NS)
            if body is None or para[1] >= len(body.findall("a:p", NS)):
                raise Unsupported("paragraph range out of bounds")
            props = body.find("a:bodyPr", NS)
            if props is None or props.get("anchor", "t") != "t" or props.find("a:normAutofit", NS) is not None or props.find("a:spAutoFit", NS) is not None:
                raise Unsupported("paragraph text must use top-aligned fixed-size layout")
            if shape_map[sid].xpath("./p:nvSpPr/p:nvPr/p:ph", namespaces=NS):
                raise Unsupported("paragraph placeholder inheritance not yet validated")
        groups[-1].append(Effect(sid, para, preset == "entr"))
    # Do not silently omit animations lacking a preset wrapper.
    all_behaviors = seq.xpath(".//p:cBhvr", namespaces=NS)
    recognized = {b for node in nodes for b in node.xpath(".//p:cBhvr", namespaces=NS)}
    if any(b not in recognized for b in all_behaviors):
        raise Unsupported("unrecognized timing behavior")
    if len(groups) >= MAX_STATES:
        raise Unsupported("too many clicks")
    return groups


def snapshot(slide, visibility):
    result = copy.deepcopy(slide)
    smap = shapes(result)
    for (sid, index), visible in visibility.items():
        if index is None and not visible:
            shape = smap[sid]
            shape.getparent().remove(shape)
    for sid in {s for s, i in visibility if i is not None}:
        shape = smap[sid]
        body = shape.find("p:txBody", NS)
        paragraphs = body.findall("a:p", NS)
        vals = [visibility.get((sid, i), True) for i in range(len(paragraphs))]
        # PowerPoint may animate the paragraphs on either side of an
        # unanimated blank spacer at once. An explicit non-bulleted empty
        # paragraph does not draw content, so a blank in the hidden suffix
        # can be omitted until the surrounding visible text is revealed.
        count = next((i for i, visible in enumerate(vals) if not visible), len(vals))
        for paragraph, visible in zip(paragraphs[count:], vals[count:]):
            if not visible:
                continue
            empty_spacer = (paragraph.find("a:pPr/a:buNone", NS) is not None
                            and all(child.tag in {q(A, "pPr"), q(A, "endParaRPr")}
                                    for child in paragraph))
            if not empty_spacer:
                raise Unsupported("only trailing paragraph reveals supported")
        for p in paragraphs[count:]:
            body.remove(p)
        if not count:
            empty = E.SubElement(body, q(A, "p"))
            ppr = E.SubElement(empty, q(A, "pPr"))
            E.SubElement(ppr, q(A, "buNone"))
    timing = result.find("p:timing", NS)
    if timing is not None:
        result.remove(timing)
    return result


def states(slide):
    try:
        groups = click_groups(slide)
        if not groups:
            return [slide], None
        modes = {}
        visibility = {}
        expanded_groups = []
        for group in groups:
            current = []
            for effect in group:
                sid, para = effect.shape, effect.paragraphs
                mode = para is not None
                if sid in modes and modes[sid] != mode:
                    raise Unsupported("mixed whole-shape and paragraph targets")
                modes[sid] = mode
                keys = [(sid, i) for i in range(para[0], para[1] + 1)] if para is not None else [(sid, None)]
                for key in keys:
                    visibility.setdefault(key, not effect.visible)
                    current.append((key, effect.visible))
            expanded_groups.append(current)
        output = [snapshot(slide, visibility)]
        for group in expanded_groups:
            for key, visible in group:
                visibility[key] = visible
            output.append(snapshot(slide, visibility))
        return output, None
    except Unsupported as exc:
        return [slide], str(exc)


def read_package(source):
    with ZipFile(source) as z:
        entries = z.infolist()
        if len(entries) > MAX_PARTS or sum(e.file_size for e in entries) > MAX_BYTES:
            raise ValueError("package exceeds click-state safety limits")
        names = [e.filename for e in entries]
        if len(set(names)) != len(names):
            raise ValueError("duplicate ZIP entries")
        return {e.filename: z.read(e) for e in entries if not e.is_dir()}


def write_package(parts, dest):
    with ZipFile(dest, "w", ZIP_DEFLATED) as z:
        for key, data in parts.items():
            z.writestr(key, data)


def relpath_for(part):
    return posixpath.join(posixpath.dirname(part), "_rels", posixpath.basename(part) + ".rels")


def resolve_target(part, target):
    return target.lstrip("/") if target.startswith("/") else posixpath.normpath(
        posixpath.join(posixpath.dirname(part), target))


def static_slide_numbers(root, number):
    """Freeze text fields in the disposable render copy, not the source."""
    fields = root.xpath(".//a:fld[@type='slidenum']", namespaces=NS)
    for field in fields:
        run = E.Element(q(A, "r"))
        props = field.find("a:rPr", NS)
        if props is not None:
            run.append(copy.deepcopy(props))
        E.SubElement(run, q(A, "t")).text = str(number)
        field.getparent().replace(field, run)
    return bool(fields)


def freeze_layout_number(parts, types, slide_part, number, logical):
    """Clone a numbered slide layout for one logical slide and reuse it for its states."""
    slide_rel_name = relpath_for(slide_part)
    if slide_rel_name not in parts:
        return
    slide_rels = parse(parts[slide_rel_name])
    rel = next((r for r in slide_rels if r.get("Type", "").endswith("/slideLayout")), None)
    if rel is None:
        return
    layout_part = resolve_target(slide_part, rel.get("Target"))
    layout = parse(parts[layout_part])
    if not static_slide_numbers(layout, number):
        return
    new_layout = posixpath.join(posixpath.dirname(layout_part), f"immersaLogicalLayout{logical}.xml")
    if new_layout in parts:
        raise ValueError("logical layout name collision")
    layout_rel_name = relpath_for(layout_part)
    layout_rels = parse(parts[layout_rel_name])
    master_rel = next((r for r in layout_rels if r.get("Type", "").endswith("/slideMaster")), None)
    if master_rel is None:
        raise ValueError("numbered layout has no slide master")
    master_part = resolve_target(layout_part, master_rel.get("Target"))
    master = parse(parts[master_part])
    master_rel_name = relpath_for(master_part)
    master_rels = parse(parts[master_rel_name])
    layout_list = master.find("p:sldLayoutIdLst", NS)
    if layout_list is None:
        raise ValueError("slide master has no layout list")
    rid = f"rIdImmersaLogicalLayout{logical}"
    if any(r.get("Id") == rid for r in master_rels):
        raise ValueError("logical layout relationship collision")
    # Slide layout IDs must be globally unique across slide masters.
    layout_ids = []
    for key, data in parts.items():
        if key.startswith("ppt/slideMasters/") and key.endswith(".xml") and "/_rels/" not in key:
            layout_ids.extend(int(i.get("id")) for i in parse(data).xpath(
                "./p:sldLayoutIdLst/p:sldLayoutId", namespaces=NS))
    E.SubElement(master_rels, q(REL, "Relationship"), Id=rid, Type=R + "/slideLayout",
                 Target=posixpath.relpath(new_layout, posixpath.dirname(master_part)))
    layout_id = E.SubElement(layout_list, q(P, "sldLayoutId"),
                             id=str(max(layout_ids, default=2147483648) + 1))
    layout_id.set(q(R, "id"), rid)
    rel.set("Target", posixpath.relpath(new_layout, posixpath.dirname(slide_part)))
    parts[slide_rel_name] = xml(slide_rels)
    parts[new_layout] = xml(layout)
    parts[relpath_for(new_layout)] = xml(layout_rels)
    parts[master_part] = xml(master)
    parts[master_rel_name] = xml(master_rels)
    E.SubElement(types, q(CT, "Override"), PartName="/" + new_layout,
                 ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml")


def optimize_gifs(parts):
    """Replace GIF animations with frame 0 in a disposable render package.
    
    Decode at most two frames (to detect animation), then encode only frame 0.
    Keep the GIF part name/media type and original canvas size, palette and
    transparency. Static GIFs retain their exact bytes.
    """
    result = {"gifParts": 0, "animatedGifsFrozen": 0, "gifBytesBefore": 0, "gifBytesAfter": 0}
    for name, data in list(parts.items()):
        if not name.lower().startswith("ppt/media/"):
            continue
        # Detect the media type by signature; suffix alone is not enough.
        is_gif = data[:6] in {b"GIF87a", b"GIF89a"}
        if not is_gif and not name.lower().endswith(".gif"):
            continue
        result["gifParts"] += 1
        result["gifBytesBefore"] += len(data)
        if not is_gif:
            raise ValueError("invalid GIF media part")
        try:
            with Image.open(io.BytesIO(data), formats=["GIF"]) as image:
                if image.width * image.height > MAX_GIF_PIXELS:
                    raise ValueError("GIF exceeds render pixel limit")
                try:
                    image.seek(1)
                    animated = True
                except EOFError:
                    animated = False
                if animated:
                    image.seek(0)
                    # The first frame may have a transparent palette. Pillow's
                    # single-frame encoder preserves that metadata explicitly.
                    frame = image.copy()
                    options = {"save_all": False, "optimize": False}
                    for key in ("transparency", "background"):
                        if key in image.info and isinstance(image.info[key], int):
                            options[key] = image.info[key]
                    encoded = io.BytesIO()
                    frame.save(encoded, format="GIF", **options)
                    still = encoded.getvalue()
                    # Confirm dimensions, single frame, and exact rendered RGBA;
                    # don't silently substitute a visually different frame.
                    with Image.open(io.BytesIO(still), formats=["GIF"]) as check:
                        if check.size != frame.size or check.is_animated or check.convert("RGBA").tobytes() != frame.convert("RGBA").tobytes():
                            raise ValueError("GIF first frame could not be preserved")
                    parts[name] = still
                    result["animatedGifsFrozen"] += 1
        except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as exc:
            raise ValueError("GIF media could not be safely decoded") from exc
        result["gifBytesAfter"] += len(parts[name])
    return result


def prune_unused_layout_refs(parts):
    """Remove only unused master→layout links, retaining all ZIP parts.
    
    LibreOffice may import unused layouts/media. Keep every layout referenced
    by any slide relationship, including all copies created for click steps.
    Don't leave an unused master with an empty layout list. No reference
    inside a used slide, layout or media part is removed.
    """
    used_layouts = set()
    for name, data in parts.items():
        if not name.startswith("ppt/slides/_rels/") or not name.endswith(".rels"):
            continue
        slide_part = "ppt/slides/" + posixpath.basename(name)[:-5]
        for rel in parse(data):
            if rel.get("Type", "").endswith("/slideLayout") and rel.get("TargetMode") != "External":
                used_layouts.add(resolve_target(slide_part, rel.get("Target")))
    removed = 0
    for name in list(parts):
        if not name.startswith("ppt/slideMasters/_rels/") or not name.endswith(".rels"):
            continue
        master_name = "ppt/slideMasters/" + posixpath.basename(name)[:-5]
        master = parse(parts[master_name])
        root = parse(parts[name])
        layout_list = master.find("p:sldLayoutIdLst", NS)
        if layout_list is None:
            continue
        layout_rels = [rel for rel in root if rel.get("Type", "").endswith("/slideLayout")
                       and rel.get("TargetMode") != "External"]
        keep = [rel for rel in layout_rels if resolve_target(master_name, rel.get("Target")) in used_layouts]
        if not keep:
            continue
        remove_ids = {rel.get("Id") for rel in layout_rels if rel not in keep}
        if not remove_ids:
            continue
        for item in list(layout_list):
            if item.get(q(R, "id")) in remove_ids:
                layout_list.remove(item)
        for rel in layout_rels:
            if rel.get("Id") in remove_ids:
                root.remove(rel)
        parts[name] = xml(root)
        parts[master_name] = xml(master)
        removed += len(remove_ids)
    return removed


def expand(source, dest):
    source, dest = Path(source), Path(dest)
    if source.resolve() == dest.resolve():
        raise ValueError("source must not be overwritten")
    parts = read_package(source)
    pres = parse(parts["ppt/presentation.xml"])
    rels = parse(parts["ppt/_rels/presentation.xml.rels"])
    types = parse(parts["[Content_Types].xml"])
    slide_ids = pres.find("p:sldIdLst", NS)
    if slide_ids is None:
        raise ValueError("empty presentation")
    refs = {r.get("Id"): r for r in rels}
    occupied = set(refs)
    used_ids = [int(x.get("id")) for x in slide_ids]
    next_id = max(used_ids, default=255) + 1
    manifest = {"schema": 1, "slides": []}
    page = 0
    original_order = list(slide_ids)
    for item in original_order:
        rid = item.get(q(R, "id"))
        rel = refs[rid]
        target = rel.get("Target")
        if not target or rel.get("TargetMode") == "External":
            raise ValueError("invalid slide relationship")
        name = target.lstrip("/") if target.startswith("/") else posixpath.normpath(posixpath.join("ppt", target))
        slide = parse(parts[name])
        # Hidden slide export is renderer-dependent; don't guess page offsets.
        if slide.get("show") in {"0", "false"}:
            raise ValueError("hidden slides not supported by this offline POC")
        output, warning = states(slide)
        if page + len(output) > MAX_STATES:
            raise ValueError("too many static states")
        logical = len(manifest["slides"]) + 1
        record = {"slide": logical, "states": [], "warning": warning}
        shifted = len(output) > 1 or page + 1 != logical
        if shifted:
            number = int(pres.get("firstSlideNum", "1")) + logical - 1
            for state in output:
                static_slide_numbers(state, number)
            freeze_layout_number(parts, types, name, number, logical)
        if len(output) > 1 or shifted:
            parts[name] = xml(output[0])
        original_rel = relpath_for(name)
        insert = slide_ids.index(item) + 1
        for step, state in enumerate(output):
            page += 1
            record["states"].append({"step": step, "page": page, "image": f"state-{page:03}.png"})
            if step == 0:
                continue
            part_name = posixpath.join(posixpath.dirname(name), f"immersaState{page}.xml")
            new_rid = f"rIdImmersaState{page}"
            if part_name in parts or new_rid in occupied:
                raise ValueError("expanded state name collision")
            occupied.add(new_rid)
            parts[part_name] = xml(state)
            if original_rel in parts:
                # Copy layout/media relations; omit notes to avoid duplicate
                # note parts pointing back at only the original slide.
                copied = parse(parts[original_rel])
                for relation in list(copied):
                    if relation.get("Type", "").endswith("/notesSlide"):
                        copied.remove(relation)
                new_rel = posixpath.join(posixpath.dirname(part_name), "_rels", posixpath.basename(part_name) + ".rels")
                parts[new_rel] = xml(copied)
            E.SubElement(rels, q(REL, "Relationship"), Id=new_rid,
                         Type=R + "/slide", Target=posixpath.relpath(part_name, "ppt"))
            node = E.Element(q(P, "sldId"), id=str(next_id))
            node.set(q(R, "id"), new_rid)
            next_id += 1
            slide_ids.insert(insert, node)
            insert += 1
            E.SubElement(types, q(CT, "Override"), PartName="/" + part_name, ContentType=SLIDE_TYPE)
        manifest["slides"].append(record)
    manifest["pageCount"] = page
    parts["ppt/presentation.xml"] = xml(pres)
    parts["ppt/_rels/presentation.xml.rels"] = xml(rels)
    parts["[Content_Types].xml"] = xml(types)
    manifest["renderOptimization"] = optimize_gifs(parts)
    manifest["renderOptimization"]["unusedLayoutRefsPruned"] = prune_unused_layout_refs(parts)
    write_package(parts, dest)
    return manifest


def render(expanded, out, manifest):
    office = shutil.which("libreoffice") or shutil.which("soffice")
    if not office or not shutil.which("pdftoppm"):
        raise RuntimeError("LibreOffice and pdftoppm are required")
    with tempfile.TemporaryDirectory(prefix="immersa-poc-") as tmp:
        profile = (Path(tmp) / "profile").as_uri()
        subprocess.run([office, f"-env:UserInstallation={profile}", "--headless", "--convert-to", "pdf",
                        "--outdir", tmp, str(expanded.resolve())], check=True, timeout=120, capture_output=True)
        pdf = Path(tmp) / (expanded.stem + ".pdf")
        if not pdf.is_file():
            raise RuntimeError("PDF conversion produced no file")
        subprocess.run(["pdftoppm", "-scale-to", "1920", "-png", str(pdf), str(Path(tmp) / "page")],
                       check=True, timeout=120, capture_output=True)
        pages = sorted(Path(tmp).glob("page-*.png"), key=lambda f: int(f.stem.split("-")[-1]))
        if len(pages) != manifest["pageCount"]:
            raise RuntimeError(f"PDF page count differs: {len(pages)} vs {manifest['pageCount']}")
        for page, f in enumerate(pages, 1):
            shutil.copyfile(f, out / f"state-{page:03}.png")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("pptx", type=Path)
    cli.add_argument("output", type=Path)
    cli.add_argument("--render", action="store_true")
    cli.add_argument("--static", action="store_true")
    args = cli.parse_args()
    args.output.mkdir(parents=True, exist_ok=False)
    expanded = args.output / "expanded.pptx"
    if args.static:
        parts = read_package(args.pptx)
        manifest = {"renderOptimization": optimize_gifs(parts)}
        manifest["renderOptimization"]["unusedLayoutRefsPruned"] = prune_unused_layout_refs(parts)
        write_package(parts, expanded)
    else:
        manifest = expand(args.pptx, expanded)
    if args.render and not args.static:
        render(expanded, args.output, manifest)
    (args.output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()

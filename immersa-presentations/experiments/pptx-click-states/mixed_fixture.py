"""Derive a reproducible mixed-effect engineering fixture (no customer data)."""
import copy
import sys
from pathlib import Path
from lxml import etree as E
from pptx_click_states import P, NS, q, parse, xml, read_package, write_package

HERE = Path(__file__).parent


def variant(effect, primitive, **attrs):
    """Keep the real timing/target tree, change only the visual primitive."""
    container = effect.find("p:childTnLst", NS)
    original = container[0]
    behavior = E.Element(q(P, primitive), **attrs)
    common = copy.deepcopy(original.find("p:cBhvr", NS))
    behavior.append(common)
    attr_list = common.find("p:attrNameLst", NS)
    if attr_list is not None:
        common.remove(attr_list)
    if primitive in {"anim", "animMotion"}:
        attr_list = E.SubElement(common, q(P, "attrNameLst"))
        for prop in (["ppt_x", "ppt_y"] if primitive == "animMotion" else ["ppt_x"]):
            E.SubElement(attr_list, q(P, "attrName")).text = prop
    if primitive == "anim":
        behavior.set("calcmode", "lin")
        behavior.set("valueType", "num")
        times = E.SubElement(behavior, q(P, "tavLst"))
        for tm, value in [("0", "#ppt_x-1"), ("100000", "#ppt_x")]:
            tav = E.SubElement(times, q(P, "tav"), tm=tm)
            E.SubElement(E.SubElement(tav, q(P, "val")), q(P, "strVal"), val=value)
    if primitive == "animScale":
        E.SubElement(behavior, q(P, "from"), x="0", y="0")
        E.SubElement(behavior, q(P, "to"), x="100000", y="100000")
    container.replace(original, behavior)
    return behavior


def build(output):
    parts = read_package(HERE / "fixture.pptx")
    s1 = parse(parts["ppt/slides/slide1.xml"])
    effects = s1.xpath(".//p:cTn[@presetClass]", namespaces=NS)
    # Fly in, wipe, zoom (simultaneous with wipe), fly out.
    for effect, preset in zip(effects, ["2", "22", "23", "2"]):
        effect.set("presetID", preset)
    variant(effects[0], "anim")
    variant(effects[1], "animEffect", transition="in", filter="wipe(right)")
    variant(effects[2], "animScale")
    variant(effects[3], "anim")
    parts["ppt/slides/slide1.xml"] = xml(s1)

    s2 = parse(parts["ppt/slides/slide2.xml"])
    effects = s2.xpath(".//p:cTn[@presetClass]", namespaces=NS)
    # Fade, fly-in expressed as motion, spin-in (all paragraph targets).
    variant(effects[0], "animEffect", transition="in", filter="fade")
    variant(effects[1], "animMotion", origin="layout", path="M -0.1 0 L 0 0 E")
    variant(effects[2], "animRot", by="21600000")
    parts["ppt/slides/slide2.xml"] = xml(s2)

    s3 = parse(parts["ppt/slides/slide3.xml"])
    timing = copy.deepcopy(s1.find("p:timing", NS))
    seq = timing.xpath(".//p:cTn[@nodeType='mainSeq']/p:childTnLst", namespaces=NS)[0]
    for child in list(seq)[1:]:
        seq.remove(child)
    motion = timing.xpath(".//p:cTn[@presetClass]", namespaces=NS)[0]
    motion.set("presetClass", "path")
    motion.set("presetID", "1")
    primitive = variant(motion, "animMotion", origin="layout", pathEditMode="relative", path="M 0 0 L 0.1 0 E")
    primitive.xpath(".//p:spTgt", namespaces=NS)[0].set("spid", "2")
    s3.append(timing)
    parts["ppt/slides/slide3.xml"] = xml(s3)
    write_package(parts, output)


if __name__ == "__main__":
    build(Path(sys.argv[1]))

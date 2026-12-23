import hashlib
import io
import copy
import shutil
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from pptx_click_states import NS, A, P, q, parse, states, expand, render, xml, read_package, write_package, optimize_gifs, prune_unused_layout_refs, R, REL
from lxml import etree as E
from PIL import Image
from mixed_fixture import build as build_mixed, variant

HERE = Path(__file__).parent
FIXTURE = HERE / "fixture.pptx"

def text(slide):
    return slide.xpath(".//a:t/text()", namespaces=NS)

class ClickStatesTest(unittest.TestCase):
    def slide(self, n):
        with ZipFile(FIXTURE) as z:
            return parse(z.read(f"ppt/slides/slide{n}.xml"))

    def test_whole_shape_and_grouping(self):
        out, warning = states(self.slide(1))
        self.assertIsNone(warning)
        self.assertEqual([text(s) for s in out],
            [["Nuestra estrategia"],
             ["Nuestra estrategia","Conectar"],
             ["Nuestra estrategia","Conectar","Interactuar","Medir"],
             ["Nuestra estrategia","Conectar","Medir"]])
        self.assertTrue(all(s.find("p:timing", NS) is None for s in out))

    def test_paragraph_reveal(self):
        out, warning = states(self.slide(2))
        self.assertIsNone(warning)
        self.assertEqual([text(s) for s in out],
            [["Participación"],
             ["Participación","Reacciones"],
             ["Participación","Reacciones","Encuestas"],
             ["Participación","Reacciones","Encuestas","Preguntas"]])

    def test_static_and_unsupported(self):
        self.assertEqual(len(states(self.slide(3))[0]), 1)
        s = self.slide(4)
        out, warning = states(s)
        self.assertEqual(out, [s])
        self.assertIn("entrance or exit", warning)

    def test_varied_effects_have_same_visibility_endpoints(self):
        with tempfile.TemporaryDirectory() as tmp:
            mixed = Path(tmp) / "mixed.pptx"
            build_mixed(mixed)
            with ZipFile(mixed) as z:
                for i in (1, 2):
                    s = parse(z.read(f"ppt/slides/slide{i}.xml"))
                    out, warning = states(s)
                    self.assertIsNone(warning)
                    self.assertEqual([text(x) for x in out],
                                     [text(x) for x in states(self.slide(i))[0]])
                s = parse(z.read("ppt/slides/slide3.xml"))
                out, warning = states(s, (12192000, 6858000))
                self.assertIsNone(warning)
                self.assertEqual(len(out), 2)
                self.assertEqual(text(out[0]), text(out[1]))
                coords = [int(x.xpath(".//p:sp[ p:nvSpPr/p:cNvPr/@id='2']/p:spPr/a:xfrm/a:off/@x", namespaces=NS)[0]) for x in out]
                self.assertEqual(coords, [820000, 2039200])
                self.assertEqual(states(s, (12192000, 6858000))[1], None)
                s.xpath(".//p:animMotion", namespaces=NS)[0].set("path", "M 0 0 L (#ppt_x) 0 E")
                self.assertIsNotNone(states(s, (12192000, 6858000))[1])
            m = expand(mixed, Path(tmp) / "expanded.pptx")
            self.assertEqual([len(x["states"]) for x in m["slides"]], [4,4,2,1])
            self.assertEqual(m["pageCount"], 11)

    def test_emphasis_only_clicks_ignored_and_simultaneous_reveals_kept(self):
        s = self.slide(1)
        effects = s.xpath(".//p:cTn[@presetClass]", namespaces=NS)
        effects[1].set("presetClass", "emph")
        variant(effects[1], "animRot", by="21600000")
        out, warning = states(s)
        self.assertIsNone(warning)
        # The third shape is revealed on the emphasis click, the emphasized
        # second shape remains visible until its exit.
        self.assertEqual([text(x) for x in out], [
            ["Nuestra estrategia","Interactuar"],
            ["Nuestra estrategia","Conectar","Interactuar"],
            ["Nuestra estrategia","Conectar","Interactuar","Medir"],
            ["Nuestra estrategia","Conectar","Medir"]])
        effects[3].set("presetClass", "emph")
        variant(effects[3], "animScale")
        out, warning = states(s)
        self.assertIsNone(warning)
        self.assertEqual(len(out), 3)

    def test_nonvisual_behavior_is_not_normalized(self):
        s = self.slide(1)
        effect = s.xpath(".//p:cTn[@presetClass]", namespaces=NS)[0]
        effect.find("p:childTnLst/p:set", NS).tag = q(P, "cmd")
        out, warning = states(s)
        self.assertEqual(out, [s])
        self.assertIn("nonvisual", warning)

    def test_interactive_trigger_falls_back(self):
        s = self.slide(1)
        s.xpath(".//p:cTn[@nodeType='mainSeq']", namespaces=NS)[0].set("nodeType","interactiveSeq")
        self.assertIn("object-triggered",states(s)[1])

    def test_unanimated_blank_spacer_between_simultaneous_paragraph_reveals(self):
        s = self.slide(2)
        body = s.xpath(".//p:sp[p:nvSpPr/p:cNvPr[@id='3']]/p:txBody", namespaces=NS)[0]
        paragraphs = body.findall("a:p", NS)
        blank = E.Element(q(A, "p"))
        ppr = E.SubElement(blank, q(A, "pPr"))
        E.SubElement(ppr, q(A, "buNone"))
        body.insert(body.index(paragraphs[1]), blank)
        ranges = s.xpath(".//p:pRg", namespaces=NS)
        ranges[1].set("st", "2"); ranges[1].set("end", "2")
        ranges[2].set("st", "3"); ranges[2].set("end", "3")
        # The first two nonempty paragraphs are revealed together.
        effects = s.xpath(".//p:cTn[@presetClass]", namespaces=NS)
        effects[1].set("nodeType", "withEffect")
        out, warning = states(s)
        self.assertIsNone(warning)
        self.assertEqual([text(x) for x in out], [
            ["Participación"], ["Participación","Reacciones","Encuestas"],
            ["Participación","Reacciones","Encuestas","Preguntas"]])
        visible_spacers = out[1].xpath(".//p:sp[p:nvSpPr/p:cNvPr[@id='3']]/p:txBody/a:p[a:pPr/a:buNone and not(a:r)]", namespaces=NS)
        self.assertEqual(len(visible_spacers), 1)

    def test_non_prefix_paragraph_falls_back(self):
        s = self.slide(2)
        ranges = s.xpath(".//p:pRg",namespaces=NS)
        ranges[0].set("st","1"); ranges[0].set("end","1")
        ranges[1].set("st","0"); ranges[1].set("end","0")
        self.assertIn("trailing paragraph",states(s)[1])

    def test_expand_preserves_source_and_logical_count(self):
        before = hashlib.sha256(FIXTURE.read_bytes()).digest()
        with tempfile.TemporaryDirectory() as tmp:
            expanded = Path(tmp) / "expanded.pptx"
            m = expand(FIXTURE, expanded)
            self.assertEqual([len(s["states"]) for s in m["slides"]], [4,4,1,1])
            self.assertEqual(m["pageCount"],10)
            self.assertEqual(before,hashlib.sha256(FIXTURE.read_bytes()).digest())
            with ZipFile(expanded) as z:
                p = parse(z.read("ppt/presentation.xml"))
                self.assertEqual(len(p.findall("p:sldIdLst/p:sldId",NS)),10)
                self.assertEqual(text(parse(z.read("ppt/slides/slide1.xml"))),["Nuestra estrategia"])
                self.assertEqual(text(parse(z.read("ppt/slides/immersaState4.xml"))),["Nuestra estrategia","Conectar","Medir"])
            with self.assertRaises(ValueError):
                expand(FIXTURE, FIXTURE)

    def test_direct_and_layout_page_numbers_stay_logical(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            parts = read_package(FIXTURE)
            source = parse(parts["ppt/slides/slide1.xml"])
            number_shape = source.xpath(".//p:sp[p:nvSpPr/p:cNvPr[@id='2']]", namespaces=NS)[0]
            run = number_shape.xpath(".//a:r", namespaces=NS)[0]
            run.tag = q(A, "fld")
            run.set("id", "{00000000-1234-1234-1234-123412341234}")
            run.set("type", "slidenum")
            parts["ppt/slides/slide1.xml"] = xml(source)
            layout_name = "ppt/slideLayouts/slideLayout7.xml"
            layout = parse(parts[layout_name])
            layout.find("p:cSld/p:spTree", NS).append(copy.deepcopy(number_shape))
            parts[layout_name] = xml(layout)
            write_package(parts, tmp / "source.pptx")
            m = expand(tmp / "source.pptx", tmp / "expanded.pptx")
            self.assertEqual(m["pageCount"], 10)
            with ZipFile(tmp / "expanded.pptx") as z:
                for name in ("slide1.xml", "immersaState2.xml", "immersaState3.xml", "immersaState4.xml"):
                    s = parse(z.read("ppt/slides/" + name))
                    self.assertFalse(s.xpath(".//a:fld[@type='slidenum']", namespaces=NS))
                    self.assertEqual(text(s)[0], "1")
                    rel = z.read("ppt/slides/_rels/" + name + ".rels")
                    self.assertIn(b"immersaLogicalLayout1.xml", rel)
                for logical in range(1, 5):
                    l = parse(z.read(f"ppt/slideLayouts/immersaLogicalLayout{logical}.xml"))
                    self.assertFalse(l.xpath(".//a:fld[@type='slidenum']", namespaces=NS))
                    self.assertIn(str(logical), text(l))

    def test_animated_gif_freezes_first_frame_and_preserves_transparency(self):
        # Tiny synthetic GIF with transparent pixels and two distinct frames.
        first = Image.new("P", (4, 3), 0)
        palette = [0, 0, 0, 230, 20, 40, 10, 220, 80] + [0] * (768 - 9)
        first.putpalette(palette)
        first.putpixel((1, 1), 1)
        second = first.copy(); second.putpixel((2, 2), 2)
        buf = io.BytesIO()
        first.save(buf, format="GIF", save_all=True, append_images=[second], transparency=0,
                   duration=200, loop=0, optimize=False)
        animated = buf.getvalue()
        original_rgba = Image.open(io.BytesIO(animated)).convert("RGBA").tobytes()
        still = io.BytesIO()
        first.save(still, format="GIF", save_all=False, transparency=0)
        parts = {"ppt/media/image1.gif": animated, "ppt/media/static.GIF": still.getvalue(),
                 "ppt/media/untouched.png": b"not a gif"}
        report = optimize_gifs(parts)
        self.assertEqual(report["gifParts"], 2)
        self.assertEqual(report["animatedGifsFrozen"], 1)
        self.assertEqual(parts["ppt/media/static.GIF"], still.getvalue())
        self.assertEqual(parts["ppt/media/untouched.png"], b"not a gif")
        frozen = Image.open(io.BytesIO(parts["ppt/media/image1.gif"]))
        self.assertFalse(frozen.is_animated)
        self.assertEqual(frozen.size, (4, 3))
        self.assertEqual(frozen.convert("RGBA").tobytes(), original_rgba)

    def test_invalid_gif_rejected(self):
        with self.assertRaises(ValueError):
            optimize_gifs({"ppt/media/bad.gif": b"invalid"})

    def test_prune_keeps_every_referenced_layout_and_master(self):
        parts = read_package(FIXTURE)
        used = "ppt/slideLayouts/slideLayout7.xml"
        before = parts[used]
        removed = prune_unused_layout_refs(parts)
        self.assertGreater(removed, 0)
        self.assertEqual(parts[used], before)
        for n in range(1, 5):
            rels = parse(parts[f"ppt/slides/_rels/slide{n}.xml.rels"])
            self.assertTrue(any(r.get("Target") == "../slideLayouts/slideLayout7.xml" for r in rels))
        master = parse(parts["ppt/slideMasters/slideMaster1.xml"])
        rels = parse(parts["ppt/slideMasters/_rels/slideMaster1.xml.rels"])
        layout_ids = {i.get(q(R, "id")) for i in master.findall("p:sldLayoutIdLst/p:sldLayoutId", NS)}
        self.assertEqual(layout_ids, {r.get("Id") for r in rels if r.get("Type","").endswith("/slideLayout")})
        self.assertTrue(any(r.get("Target") == "../slideLayouts/slideLayout7.xml" for r in rels))

    @unittest.skipUnless((shutil.which("soffice") or shutil.which("libreoffice")) and shutil.which("pdftoppm"),"requires LibreOffice and pdftoppm")
    def test_real_rasterization(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            expanded = out / "expanded.pptx"
            m = expand(FIXTURE, expanded)
            render(expanded,out,m)
            images=sorted(out.glob("state-*.png"))
            self.assertEqual(len(images),10)
            self.assertTrue(all(p.read_bytes().startswith(b"\x89PNG\r\n\x1a\n") for p in images))
            self.assertEqual(len({hashlib.sha256(p.read_bytes()).digest() for p in images}),10)

if __name__=="__main__":
    unittest.main()

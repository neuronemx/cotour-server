"""Generate an engineering fixture from a blank OOXML template."""
import sys
from pathlib import Path
from zipfile import ZipFile
from lxml import etree as E
from pptx_click_states import P,A,R,REL,CT,NS,SLIDE_TYPE,q,parse,xml,write_package

def shape(sid, label, y, text, paras=None):
    texts = paras or [text]
    bullet = '<a:pPr marL="450000" indent="-300000"><a:buChar char="•"/></a:pPr>' if paras else '<a:pPr><a:buNone/></a:pPr>'
    ps = "".join(f'<a:p>{bullet}<a:r><a:rPr lang="es-MX" sz="3400"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:latin typeface="Liberation Sans"/></a:rPr><a:t>{tx}</a:t></a:r></a:p>' for tx in texts)
    return f'<p:sp><p:nvSpPr><p:cNvPr id="{sid}" name="{label}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="820000" y="{y}"/><a:ext cx="10400000" cy="3300000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr anchor="t" lIns="0" rIns="0" tIns="0" bIns="0"><a:noAutofit/></a:bodyPr><a:lstStyle/>{ps}</p:txBody></p:sp>'

def timing(effects):
    nid = 3
    def one(sid, kind, preset, paragraph=None):
        nonlocal nid
        nid += 4
        entry = preset=="entr"
        target = f'<p:spTgt spid="{sid}">' + (f'<p:txEl><p:pRg st="{paragraph}" end="{paragraph}"/></p:txEl>' if paragraph is not None else "") + '</p:spTgt>'
        return f'<p:par><p:cTn id="{nid}" presetID="1" presetClass="{preset}" presetSubtype="0" fill="hold" nodeType="{kind}"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="{nid+1}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn><p:tgtEl>{target}</p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="{"visible" if entry else "hidden"}"/></p:to></p:set></p:childTnLst></p:cTn></p:par>'
    group_xml = []
    for group in effects:
        content = "".join(one(*e) for e in group)
        nid += 4
        group_xml.append(f'<p:par><p:cTn id="{nid}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="{nid+1}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>{content}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>')
    return '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' + "".join(group_xml) + '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'

def slide(shapes, effect_groups=None):
    return f'<p:sld xmlns:p="{P}" xmlns:a="{A}" xmlns:r="{R}"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="142438"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>{"".join(shapes)}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>{timing(effect_groups) if effect_groups else ""}</p:sld>'

def build(template, out):
    with ZipFile(template) as z: parts={i.filename:z.read(i) for i in z.infolist() if not i.is_dir()}
    pres=parse(parts["ppt/presentation.xml"])
    rels=parse(parts["ppt/_rels/presentation.xml.rels"])
    ct=parse(parts["[Content_Types].xml"])
    sz=pres.find("p:sldSz",NS);sz.set("cx","12192000");sz.set("cy","6858000");sz.set("type","screen16x9")
    lst=pres.find("p:sldIdLst",NS)
    if lst is None:
        lst=E.Element(q(P,"sldIdLst"));pres.insert(list(pres).index(sz),lst)
    examples=[
      slide([shape(2,"Heading",600000,"Nuestra estrategia"),
             shape(3,"First",2050000,"Conectar"),shape(4,"Second",3300000,"Interactuar"),
             shape(5,"Third",4550000,"Medir")],
            [[(3,"clickEffect","entr")],[(4,"clickEffect","entr"),(5,"withEffect","entr")],[(4,"clickEffect","exit")]]),
      slide([shape(2,"Heading",600000,"Participación"),shape(3,"List",2050000,"",["Reacciones","Encuestas","Preguntas"])],
            [[(3,"clickEffect","entr",0)],[(3,"clickEffect","entr",1)],[(3,"clickEffect","entr",2)]]),
      slide([shape(2,"Heading",600000,"Slide sin animación")]),
      slide([shape(2,"Heading",600000,"Animación no soportada"),shape(3,"Element",2050000,"Conservar estado estático")],
            [[(3,"clickEffect","entr")]]).replace('presetClass="entr"','presetClass="emph"')
    ]
    for i, content in enumerate(examples,1):
        rid=f"rIdFixture{i}"; node=E.SubElement(lst,q(P,"sldId"),id=str(255+i));node.set(q(R,"id"),rid)
        E.SubElement(rels,q(REL,"Relationship"),Id=rid,Type=R+"/slide",Target=f"slides/slide{i}.xml")
        E.SubElement(ct,q(CT,"Override"),PartName=f"/ppt/slides/slide{i}.xml",ContentType=SLIDE_TYPE)
        parts[f"ppt/slides/slide{i}.xml"]=content.encode()
        parts[f"ppt/slides/_rels/slide{i}.xml.rels"]=f'<Relationships xmlns="{REL}"><Relationship Id="rId1" Type="{R}/slideLayout" Target="../slideLayouts/slideLayout7.xml"/></Relationships>'.encode()
    parts["ppt/presentation.xml"]=xml(pres)
    parts["ppt/_rels/presentation.xml.rels"]=xml(rels)
    parts["[Content_Types].xml"]=xml(ct)
    write_package(parts,out)

if __name__=="__main__":
    build(Path(sys.argv[1]),Path(sys.argv[2]))

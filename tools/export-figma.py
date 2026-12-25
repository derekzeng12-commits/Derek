#!/usr/bin/env python3
"""Render the three Away coursework pages and export editable SVG 1.1 artwork.

Run from the repository root while the existing development server is available:
    python3 tools/export-figma.py

Only deliverables/figma/*.svg, deliverables/figma/*.png and assets/images/icon.png
are written. The app, its styles and its running server are never modified.
The browser is used for production rendering and DOM geometry extraction only.
"""
from __future__ import annotations

import argparse
import base64
import io
import json
import math
import re
from pathlib import Path
from urllib.parse import unquote, urlparse
import xml.etree.ElementTree as ET

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SVG = "http://www.w3.org/2000/svg"
XLINK = "http://www.w3.org/1999/xlink"
XML = "http://www.w3.org/XML/1998/namespace"
ET.register_namespace("", SVG)
ET.register_namespace("xlink", XLINK)
TARGETS = [
    ("01-Home", "/"),
    ("02-Listing-Detail", "/listing/casa-blue?checkIn=2027-01-15&checkOut=2027-01-18&guests=2"),
    ("03-Booking-Confirmation", "/booking/casa-blue?checkIn=2027-01-15&checkOut=2027-01-18&guests=2"),
]

EXTRACT = r"""() => {
  const sx = window.scrollX, sy = window.scrollY;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const props = ['backgroundColor','backgroundImage','backgroundSize','backgroundPosition',
    'borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth',
    'borderTopColor','borderRightColor','borderBottomColor','borderLeftColor',
    'borderTopStyle','borderRightStyle','borderBottomStyle','borderLeftStyle',
    'borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius',
    'paddingTop','paddingRight','paddingBottom','paddingLeft','fontFamily','fontSize','fontWeight',
    'fontStyle','lineHeight','letterSpacing','color','opacity','overflowX','overflowY','position',
    'zIndex','objectFit','objectPosition','textDecorationLine','textDecorationColor',
    'textDecorationThickness','textUnderlineOffset','textTransform','appearance','transform'];
  function style(s) { const o = {}; for (const p of props) o[p] = s[p]; return o; }
  function box(r) { return {x:r.left+sx,y:r.top+sy,w:r.width,h:r.height}; }
  function metrics(s) {
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const m = ctx.measureText('Hg');
    return {ascent:m.fontBoundingBoxAscent || parseFloat(s.fontSize)*.8,
            descent:m.fontBoundingBoxDescent || parseFloat(s.fontSize)*.2};
  }
  function text(n, s) {
    const lines = [], range = document.createRange();
    let offset = 0;
    for (const ch of n.textContent) {
      range.setStart(n, offset); offset += ch.length; range.setEnd(n, offset);
      const r = range.getBoundingClientRect();
      if (r.width < .001 || r.height < .001) continue;
      if (r.bottom+sy <= 0 || r.right+sx <= 0) continue;
      let line = lines.find(l => Math.abs(l.y-(r.top+sy)) < .3);
      if (!line) { line = {y:r.top+sy,h:r.height,chars:[],xs:[],ws:[]}; lines.push(line); }
      line.chars.push(ch === '\n' || ch === '\t' || ch === '\r' ? ' ' : ch);
      line.xs.push(r.left+sx); line.ws.push(r.width);
    }
    if (!lines.length) return null;
    return {tag:'#text',style:style(s),metrics:metrics(s),lines};
  }
  function icon(e) {
    const copy = e.cloneNode(true), originals = [e,...e.querySelectorAll('*')];
    const clones = [copy,...copy.querySelectorAll('*')];
    originals.forEach((el,i) => {
      const s=getComputedStyle(el), cl=clones[i];
      cl.removeAttribute('class'); cl.removeAttribute('style');
      for (const p of ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin',
                       'fill-rule','clip-rule','stroke-dasharray','stroke-dashoffset','opacity']) {
        let value=s.getPropertyValue(p);
        if (value && value !== 'normal') cl.setAttribute(p,value);
      }
      cl.removeAttribute('data-lucide');
    });
    copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
    return copy.outerHTML;
  }
  function pseudo(e, which, parentBox) {
    const s = getComputedStyle(e,which);
    if (s.content === 'none' || s.content === 'normal' || s.display === 'none' || s.visibility === 'hidden') return null;
    const w=parseFloat(s.width),h=parseFloat(s.height);
    if (!(w>0&&h>0)) return null;
    const bs=getComputedStyle(e);
    const left=parseFloat(s.left),right=parseFloat(s.right),top=parseFloat(s.top),bottom=parseFloat(s.bottom);
    const x=parentBox.x+(parseFloat(bs.borderLeftWidth)||0)+(Number.isFinite(left)?left:parentBox.w-(parseFloat(bs.borderLeftWidth)||0)-(parseFloat(bs.borderRightWidth)||0)-(Number.isFinite(right)?right:0)-w);
    const y=parentBox.y+(parseFloat(bs.borderTopWidth)||0)+(Number.isFinite(top)?top:parentBox.h-(parseFloat(bs.borderTopWidth)||0)-(parseFloat(bs.borderBottomWidth)||0)-(Number.isFinite(bottom)?bottom:0)-h);
    return {tag:'pseudo',label:which,box:{x,y,w,h},style:style(s),children:[]};
  }
  function walk(e) {
    if (e.nodeType === Node.TEXT_NODE) return text(e,getComputedStyle(e.parentElement));
    if (e.nodeType !== Node.ELEMENT_NODE) return null;
    if (['SCRIPT','STYLE','LINK','META','HEAD','TITLE','NOSCRIPT','OPTION'].includes(e.tagName)) return null;
    const s=getComputedStyle(e);
    if (s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse'||parseFloat(s.opacity)===0) return null;
    const r=e.getBoundingClientRect(), b=box(r);
    if ((r.width===0||r.height===0) && e.tagName!=='BODY') return null;
    if (b.y+b.h<=0||b.x+b.w<=0) return null;
    const node={tag:e.tagName.toLowerCase(),label:e.id||e.getAttribute('class')||e.getAttribute('aria-label')||e.tagName.toLowerCase(),box:b,style:style(s),children:[]};
    if (e.tagName.toLowerCase()==='svg') {node.svg=icon(e);return node;}
    if (e.tagName==='IMG') {
      node.image={src:e.currentSrc||e.src,w:e.naturalWidth,h:e.naturalHeight,alt:e.alt};return node;
    }
    if (e.tagName==='INPUT'||e.tagName==='SELECT'||e.tagName==='TEXTAREA') {
      node.metrics=metrics(s);
      node.control={type:e.tagName==='SELECT'?'select':e.type,value:e.tagName==='SELECT'?(e.selectedOptions[0]?.textContent||''):e.value,placeholder:e.placeholder||'',checked:e.checked||false};
      node.placeholderStyle=style(getComputedStyle(e,'::placeholder'));
      return node;
    }
    const before=pseudo(e,'::before',b); if(before)node.children.push(before);
    for (const c of e.childNodes) { const n=walk(c);if(n)node.children.push(n); }
    const after=pseudo(e,'::after',b);if(after)node.children.push(after);
    // Preserve CSS paint order for positioned negative/positive z-index layers.
    node.children=node.children.map((n,i)=>({n,i,z:n.style&&n.style.position!=='static'&&n.style.zIndex!=='auto'?parseInt(n.style.zIndex)||0:0})).sort((a,b)=>a.z-b.z||a.i-b.i).map(o=>o.n);
    return node;
  }
  return {width:Math.max(document.documentElement.clientWidth,document.documentElement.scrollWidth),
          height:Math.max(document.documentElement.scrollHeight,document.body.scrollHeight),
          title:document.title,url:location.href,tree:walk(document.body),
          photos:[...document.images].filter(e=>getComputedStyle(e).display!=='none').map(e=>({src:e.currentSrc||e.src,loaded:e.complete&&e.naturalWidth>0}))};
}"""


def el(parent, tag, attrs=None, text=None):
    n = ET.SubElement(parent, f"{{{SVG}}}{tag}", {k: str(v) for k, v in (attrs or {}).items()})
    if text is not None:
        n.text = text
    return n


def num(value):
    value = float(value)
    return str(int(value)) if value.is_integer() else f"{value:.3f}".rstrip("0").rstrip(".")


def px(value, default=0):
    try:
        return float(re.match(r"[-+\d.]+", str(value))[0])
    except (TypeError, ValueError):
        return default


def color(value):
    if not value or value in ("none", "transparent"):
        return "#000000", 0.0
    if value.startswith("#"):
        return value, 1.0
    channels = re.findall(r"[\d.]+", value)
    if value.startswith("rgb") and len(channels) >= 3:
        rgb = [round(float(x)) for x in channels[:3]]
        return "#" + "".join(f"{max(0,min(255,x)):02x}" for x in rgb), float(channels[3]) if len(channels) > 3 else 1.0
    return value, 1.0


def paint(attrs, prop, value):
    c, a = color(value)
    attrs[prop] = c if a > 0 else "none"
    if 0 < a < 1:
        attrs[f"{prop}-opacity"] = num(a)


def split_css(text):
    result, level, start = [], 0, 0
    for i, c in enumerate(text):
        if c == "(": level += 1
        elif c == ")": level -= 1
        elif c == "," and level == 0:
            result.append(text[start:i].strip()); start = i + 1
    result.append(text[start:].strip())
    return result


class Exporter:
    def __init__(self, data, embed_fonts=True):
        self.width, self.height = data["width"], data["height"]
        self.root = ET.Element(f"{{{SVG}}}svg", {"version": "1.1", "width": num(self.width), "height": num(self.height), "viewBox": f"0 0 {num(self.width)} {num(self.height)}"})
        el(self.root, "title", text=data["title"])
        el(self.root, "desc", text="Away coursework page, exported from live browser DOM geometry. Text, UI rectangles, borders, icons and gradients remain vector/editable; only photographs are embedded raster images. Install the supplied DM Sans and DM Serif Display fonts for Figma. This SVG is not a native Figma file and does not contain components or Auto Layout.")
        self.defs = el(self.root, "defs")
        self.serial = 0
        self.image_cache = {}
        self.stats = {"dom_nodes": 0, "text_nodes": 0, "text_characters": 0, "photographs": 0, "vector_icons": 0, "gradients": 0, "pseudo_decorations": 0}
        if embed_fonts:
            rules = []
            for filename, family, weight in [(f"dm-sans-{w}.ttf", "DM Sans", w) for w in (400, 500, 600, 700)] + [("dm-serif.ttf", "DM Serif Display", 400)]:
                fontdata = base64.b64encode((ROOT / "client/public/fonts" / filename).read_bytes()).decode()
                rules.append(f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};src:url(data:font/ttf;base64,{fontdata}) format('truetype');}}")
            el(self.defs, "style", {"type": "text/css"}, "\n".join(rules))
        bg = data["tree"]["style"].get("backgroundColor", "#fbfaf7")
        a = {"x": "0", "y": "0", "width": num(self.width), "height": num(self.height)}
        paint(a, "fill", bg)
        el(self.root, "rect", a)
        self.render(data["tree"], self.root)

    def uid(self, prefix):
        self.serial += 1
        return f"{prefix}-{self.serial}"

    def corners(self, b, s, inset=0):
        result = []
        for p in ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"]:
            parts = s.get(p, "0px").split()
            xv, yv = parts[0], parts[-1]
            rx = px(xv) * b["w"] / 100 if "%" in xv else px(xv)
            ry = px(yv) * b["h"] / 100 if "%" in yv else px(yv)
            result.append((max(0, min(rx, b["w"] / 2) - inset), max(0, min(ry, b["h"] / 2) - inset)))
        return result

    def shape(self, parent, b, s, attrs=None, inset=0):
        x, y, w, h = b["x"] + inset, b["y"] + inset, max(0, b["w"] - 2*inset), max(0, b["h"] - 2*inset)
        radii = self.corners(b, s, inset)
        if all(abs(rx-radii[0][0])<.01 and abs(ry-radii[0][1])<.01 for rx, ry in radii):
            a = {"x": num(x), "y": num(y), "width": num(w), "height": num(h), **(attrs or {})}
            if radii[0] != (0, 0):
                a.update(rx=num(radii[0][0]), ry=num(radii[0][1]))
            return el(parent, "rect", a)
        tl, tr, br, bl = radii
        d = f"M {num(x+tl[0])} {num(y)} H {num(x+w-tr[0])} "
        for radius, end, line in [
            (tr,(x+w,y+tr[1]),f"V {num(y+h-br[1])}"),
            (br,(x+w-br[0],y+h),f"H {num(x+bl[0])}"),
            (bl,(x,y+h-bl[1]),f"V {num(y+tl[1])}"),
            (tl,(x+tl[0],y),"")]:
            if radius[0] > 0 and radius[1] > 0:
                d += f"A {num(radius[0])} {num(radius[1])} 0 0 1 {num(end[0])} {num(end[1])} {line} "
            else:
                d += f"L {num(end[0])} {num(end[1])} {line} "
        return el(parent, "path", {"d": d + "Z", **(attrs or {})})

    def clip(self, b, s):
        ident = self.uid("clip")
        cp = el(self.defs, "clipPath", {"id": ident, "clipPathUnits": "userSpaceOnUse"})
        self.shape(cp, b, s)
        return f"url(#{ident})"

    def gradient(self, value, b):
        if not value.startswith("linear-gradient("):
            return None
        parts = split_css(value[len("linear-gradient("):-1])
        theta = 180.0
        if parts[0].endswith("deg"):
            theta = px(parts.pop(0))
        elif parts[0].startswith("to "):
            direction = parts.pop(0)
            theta = {"to right":90,"to left":270,"to top":0,"to bottom":180,"to bottom right":135,"to top right":45,"to bottom left":225,"to top left":315}.get(direction,180)
        dx, dy = math.sin(math.radians(theta)), -math.cos(math.radians(theta))
        length = abs(b["w"]*dx) + abs(b["h"]*dy)
        cx, cy = b["x"]+b["w"]/2, b["y"]+b["h"]/2
        ident = self.uid("gradient")
        grad = el(self.defs, "linearGradient", {"id":ident,"gradientUnits":"userSpaceOnUse","x1":num(cx-dx*length/2),"y1":num(cy-dy*length/2),"x2":num(cx+dx*length/2),"y2":num(cy+dy*length/2)})
        stops = []
        for part in parts:
            match = re.match(r"^(rgba?\([^)]*\)|#[a-fA-F0-9]+|[a-zA-Z]+)(?:\s+([-\d.]+)%?)?", part)
            if match:
                c, a = color(match[1]); pos = float(match[2])/100 if match[2] is not None else None
                stops.append([c,a,pos])
        if not stops:
            return None
        if stops[0][2] is None: stops[0][2] = 0
        if stops[-1][2] is None: stops[-1][2] = 1
        for i in range(1,len(stops)-1):
            if stops[i][2] is None:
                j = i+1
                while stops[j][2] is None: j += 1
                start = stops[i-1][2]
                for k in range(i,j):
                    stops[k][2] = start+(stops[j][2]-start)*(k-i+1)/(j-i+1)
        for c,a,pos in stops:
            el(grad,"stop",{"offset":num(pos),"stop-color":c,"stop-opacity":num(a)})
        self.stats["gradients"] += 1
        return f"url(#{ident})"

    def background(self, parent, node):
        b, s = node["box"], node["style"]
        attrs = {}
        paint(attrs,"fill",s.get("backgroundColor"))
        if attrs["fill"] != "none":
            self.shape(parent,b,s,attrs)
        grad = self.gradient(s.get("backgroundImage","none"),b)
        if grad:
            self.shape(parent,b,s,{"fill":grad})
        sides = ["Top","Right","Bottom","Left"]
        widths = [px(s.get(f"border{side}Width")) if s.get(f"border{side}Style") not in ("none","hidden") else 0 for side in sides]
        colors = [s.get(f"border{side}Color") for side in sides]
        if widths[0] > 0 and max(widths)-min(widths)<.01 and len(set(colors)) == 1:
            a = {"fill":"none","stroke-width":num(widths[0])}
            paint(a,"stroke",colors[0])
            self.shape(parent,b,s,a,inset=widths[0]/2)
        else:
            x,y,w,h = b["x"],b["y"],b["w"],b["h"]
            coordinates = [(x,y+widths[0]/2,x+w,y+widths[0]/2), (x+w-widths[1]/2,y,x+w-widths[1]/2,y+h), (x,y+h-widths[2]/2,x+w,y+h-widths[2]/2), (x+widths[3]/2,y,x+widths[3]/2,y+h)]
            for index,width in enumerate(widths):
                if width <= 0: continue
                x1,y1,x2,y2 = coordinates[index]
                a={"x1":num(x1),"y1":num(y1),"x2":num(x2),"y2":num(y2),"stroke-width":num(width)}
                paint(a,"stroke",colors[index])
                if s.get(f"border{sides[index]}Style")=="dashed": a["stroke-dasharray"] = f"{num(3*width)} {num(2*width)}"
                el(parent,"line",a)

    def text_attrs(self, s):
        a = {"font-family":s.get("fontFamily",'"DM Sans", Arial, sans-serif'),"font-size":num(px(s.get("fontSize"),14)),"font-weight":s.get("fontWeight","400"),"font-style":s.get("fontStyle","normal"),f"{{{XML}}}space":"preserve"}
        paint(a,"fill",s.get("color","#242522"))
        return a

    def render_text(self, node, parent):
        s, m = node["style"], node["metrics"]
        for line in node["lines"]:
            text = "".join(line["chars"])
            if not text.strip(): continue
            a = self.text_attrs(s)
            a.update(x=" ".join(num(x) for x in line["xs"]),y=num(line["y"]+m["ascent"]))
            # Explicit browser-measured x positions preserve wrapping, kerning and tracking.
            el(parent,"text",a,text)
            self.stats["text_nodes"] += 1
            self.stats["text_characters"] += len(text)
            if "underline" in s.get("textDecorationLine",""):
                offset=px(s.get("textUnderlineOffset"),px(s.get("fontSize"))*0.12)
                if s.get("textUnderlineOffset")=="auto": offset=px(s.get("fontSize"))*0.12
                yy=line["y"]+m["ascent"]+offset
                da={"x1":num(line["xs"][0]),"x2":num(line["xs"][-1]+line["ws"][-1]),"y1":num(yy),"y2":num(yy),"stroke-width":num(px(s.get("textDecorationThickness"),1))}
                paint(da,"stroke",s.get("textDecorationColor",s.get("color")))
                el(parent,"line",da)

    def image_uri(self, image, b):
        src=image["src"]
        if src.startswith("data:"):
            return src
        path=ROOT/"client/public"/unquote(urlparse(src).path).lstrip("/")
        if not path.is_file():
            raise RuntimeError(f"Non-local or missing photograph: {src}")
        # JPEG is reliably imported by Figma; the original photo is never modified.
        fit=max(b["w"]*2/image["w"],b["h"]*2/image["h"])
        factor=min(1,max(fit,.25))
        target=(max(1,round(image["w"]*factor)),max(1,round(image["h"]*factor)))
        cachekey=(str(path),target)
        if cachekey not in self.image_cache:
            im=Image.open(path).convert("RGB")
            if im.size!=target: im=im.resize(target,Image.Resampling.LANCZOS)
            out=io.BytesIO(); im.save(out,format="JPEG",quality=85,optimize=True,progressive=False)
            self.image_cache[cachekey]="data:image/jpeg;base64,"+base64.b64encode(out.getvalue()).decode()
        return self.image_cache[cachekey]

    def render_image(self,node,parent):
        b,s,im = node["box"],node["style"],node["image"]
        if im["w"]<=0 or im["h"]<=0: raise RuntimeError(f"Photograph did not load: {im['src']}")
        fit=s.get("objectFit","fill")
        if fit in ("cover","contain","scale-down"):
            ratio=(max if fit=="cover" else min)(b["w"]/im["w"],b["h"]/im["h"])
            if fit=="scale-down": ratio=min(1,ratio)
            w,h=im["w"]*ratio,im["h"]*ratio
        elif fit=="none": w,h=im["w"],im["h"]
        else: w,h=b["w"],b["h"]
        positions=s.get("objectPosition","50% 50%").split()
        while len(positions)<2: positions.append("50%")
        def offset(v,space):
            if v in ("left","top"):return 0
            if v in ("right","bottom"):return space
            if v=="center":return space/2
            return space*px(v)/100 if "%" in v else px(v)
        x,y=b["x"]+offset(positions[0],b["w"]-w),b["y"]+offset(positions[1],b["h"]-h)
        g=el(parent,"g",{"clip-path":self.clip(b,s)})
        el(g,"image",{"x":num(x),"y":num(y),"width":num(w),"height":num(h),"preserveAspectRatio":"none",f"{{{XLINK}}}href":self.image_uri(im,b)})
        self.stats["photographs"]+=1

    def control_text(self,parent,text,x,y,s):
        a=self.text_attrs(s);a.update(x=num(x),y=num(y))
        # Native control value strings are reconstructed as editable text.
        el(parent,"text",a,text)
        self.stats["text_nodes"]+=1;self.stats["text_characters"]+=len(text)

    def render_control(self,node,parent):
        b,s,m,c=node["box"],node["style"],node["metrics"],node["control"]
        if c["type"]=="checkbox":
            x,y=b["x"]+1,b["y"]+1
            a={"x":num(x),"y":num(y),"width":num(b["w"]-2),"height":num(b["h"]-2),"rx":"2","fill":"#ffffff","stroke":"#767676","stroke-width":"1"}
            if c["checked"]: a.update(fill="#f35b50",stroke="#f35b50")
            el(parent,"rect",a)
            if c["checked"]:el(parent,"path",{"d":f"M {num(x+3)} {num(y+6)} l 3 3 l 5 -6","fill":"none","stroke":"white","stroke-width":"2"})
            return
        text=c["value"] or c["placeholder"]
        if c["type"]=="date" and text:
            year,month,day=text.split("-");text=f"{month}/{day}/{year}"
        fs=s if c["value"] else {**s,"color":node["placeholderStyle"].get("color",s["color"])}
        x=b["x"]+px(s.get("borderLeftWidth"))+px(s.get("paddingLeft"))
        top=b["y"]+px(s.get("borderTopWidth"))+px(s.get("paddingTop"))
        contenth=b["h"]-px(s.get("borderTopWidth"))-px(s.get("borderBottomWidth"))-px(s.get("paddingTop"))-px(s.get("paddingBottom"))
        baseline=top+(contenth-m["ascent"]-m["descent"])/2+m["ascent"]
        if text:self.control_text(parent,text,x,baseline,fs)
        if c["type"]=="select" and s.get("appearance")!="none":
            cx=b["x"]+b["w"]-6;cy=b["y"]+b["h"]/2
            el(parent,"path",{"d":f"M {num(cx-3)} {num(cy-1.5)} L {num(cx+3)} {num(cy-1.5)} L {num(cx)} {num(cy+2)} Z","fill":"#454545"})
        if c["type"]=="date":
            x=b["x"]+b["w"]-12;y=b["y"]+(b["h"]-12)/2
            g=el(parent,"g",{"opacity":"0.55","fill":"none","stroke":"#242522","stroke-width":"1"})
            el(g,"rect",{"x":num(x+1.5),"y":num(y+2.5),"width":"9","height":"8","rx":"1"})
            el(g,"path",{"d":f"M {num(x+1.5)} {num(y+5)} h 9 M {num(x+4)} {num(y+1)} v 3 M {num(x+8)} {num(y+1)} v 3 M {num(x+3.5)} {num(y+7)} h 2 M {num(x+6.5)} {num(y+7)} h 2"})

    def render(self,node,parent):
        if node["tag"]=="#text":
            self.render_text(node,parent);return
        self.stats["dom_nodes"]+=1
        if node["tag"]=="pseudo":self.stats["pseudo_decorations"]+=1
        s,b=node["style"],node["box"]
        label=re.sub(r"[^\w.:-]+","-",node["label"]).strip("-")[:70] or node["tag"]
        attrs={"id":self.uid(label),"data-layer":node["label"]}
        if px(s.get("opacity"),1)<1: attrs["opacity"]=num(px(s["opacity"],1))
        g=el(parent,"g",attrs)
        if node.get("svg"):
            icon=ET.fromstring(node["svg"])
            icon.attrib.update(x=num(b["x"]),y=num(b["y"]),width=num(b["w"]),height=num(b["h"]))
            g.append(icon);self.stats["vector_icons"]+=1;return
        self.background(g,node)
        childparent=g
        if s.get("overflowX") in ("hidden","clip","scroll","auto") or s.get("overflowY") in ("hidden","clip","scroll","auto"):
            childparent=el(g,"g",{"clip-path":self.clip(b,s)})
        if node.get("image"):
            self.render_image(node,childparent)
        elif node.get("control"):
            self.render_control(node,childparent)
        else:
            for child in node.get("children",[]):self.render(child,childparent)

    def save(self,path):
        content=ET.tostring(self.root,encoding="utf-8",xml_declaration=True)
        path.write_bytes(content+b"\n")
        parsed=ET.parse(path)
        nodes=list(parsed.iter())
        forbidden=[n for n in nodes if n.tag.rsplit("}",1)[-1]=="foreignObject"]
        if forbidden:raise RuntimeError("foreignObject is forbidden")
        for n in nodes:
            for k,v in n.attrib.items():
                if k.rsplit("}",1)[-1] in ("href","src") and not v.startswith(("data:","#")):
                    raise RuntimeError(f"External asset reference: {v}")
        if path.stat().st_size>5_000_000:raise RuntimeError(f"SVG exceeds 5 MB: {path}")
        return {**self.stats,"svg_nodes":len(nodes),"svg_bytes":path.stat().st_size}


def load_photos(page):
    page.evaluate("document.fonts.ready")
    # Scroll through the real 900px viewport so lazy-loaded photographs resolve.
    height=page.evaluate("Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)")
    for y in range(0,height,650):
        page.evaluate("y => window.scrollTo({top:y,behavior:'instant'})",y)
        page.wait_for_timeout(100)
    page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
    page.wait_for_function("Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)",timeout=30000)
    page.evaluate("async () => { await document.fonts.ready; await Promise.all(Array.from(document.images).map(i => i.decode().catch(() => {}))); }")
    page.wait_for_timeout(180)


def render_icon(browser):
    source=ROOT/"assets/images/icon.svg"
    if not source.exists():return None
    p=browser.new_page(viewport={"width":128,"height":128},device_scale_factor=1)
    p.set_content('<!doctype html><html><head><style>html,body{margin:0;width:128px;height:128px;background:transparent}svg{display:block}</style></head><body>'+source.read_text()+'</body></html>')
    destination=ROOT/"assets/images/icon.png"
    p.screenshot(path=str(destination),omit_background=True)
    p.close()
    with Image.open(destination) as im:
        if im.size!=(128,128) or im.mode!="RGBA":raise RuntimeError("Icon must be transparent 128px RGBA")
    return str(destination)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url",default="http://127.0.0.1:3000")
    parser.add_argument("--png-scale",type=int,choices=[1,2],default=1)
    args=parser.parse_args()
    out=ROOT/"deliverables/figma";out.mkdir(parents=True,exist_ok=True)
    reports=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path="/usr/bin/chromium",headless=True,args=["--no-sandbox"])
        context=browser.new_context(viewport={"width":1440,"height":900},device_scale_factor=args.png_scale,reduced_motion="reduce",locale="en-US",color_scheme="light")
        for name,route in TARGETS:
            print(f"Rendering {name} at 1440px desktop width...",flush=True)
            page=context.new_page()
            page.goto(args.base_url.rstrip("/")+route,wait_until="networkidle",timeout=60000)
            load_photos(page)
            data=page.evaluate(EXTRACT)
            if data["width"]!=1440:raise RuntimeError(f"Unexpected frame width {data['width']}")
            if not all(i["loaded"] for i in data["photos"]):raise RuntimeError("A photograph was not loaded")
            png=out/(name+".png");svg=out/(name+".svg")
            page.screenshot(path=str(png),full_page=True,animations="disabled")
            exporter=Exporter(data)
            stats=exporter.save(svg)
            # Optimize PNG losslessly; keep dimensions and complete page content intact.
            with Image.open(png) as image:
                size=image.size
                image.save(png,optimize=True,compress_level=9)
            if size!=(1440*args.png_scale,data["height"]*args.png_scale):
                raise RuntimeError(f"PNG dimensions do not match SVG frame: {size}")
            if png.stat().st_size>5_000_000:raise RuntimeError(f"PNG exceeds 5MB: {png}")
            report={"page":name,"url":data["url"],"frame":{"width":1440,"height":data["height"]},"png_dimensions":size,"png_bytes":png.stat().st_size,"svg":str(svg),"png":str(png),**stats}
            reports.append(report)
            print(json.dumps(report),flush=True)
            page.close()
        context.close()
        icon=render_icon(browser)
        browser.close()
    print(json.dumps({"pages":reports,"icon":icon,"limitations":["SVG import is editable visual artwork, not native Figma components, variants, Auto Layout or prototype connections.","Figma requires the supplied DM Sans and DM Serif Display fonts installed; embedded font CSS is provided for standalone SVG viewers but may be ignored by Figma.","Native date/select/checkbox control indicators are recreated as vector shapes; subtle CSS shadows are intentionally omitted.","The booking export captures the exact requested URL before demo confirmation, showing its review-and-confirm screen."]},indent=2))


if __name__=="__main__":
    main()

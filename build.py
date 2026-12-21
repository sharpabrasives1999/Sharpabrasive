import html, json
E=html.escape
P=[
 dict(id="depressed-center",n="01",group="Core product",type="Type 27",name="Reinforced Depressed Center Grinding Wheels",short="Depressed Center",
  aka="Also known as raised hub wheels.",
  desc="FIRETECH Reinforced Depressed Center Grinding Wheels are meticulously engineered with high-quality abrasive grains and reinforced with multiple layers of fiberglass, ensuring superior durability and strength. These wheels are designed for fast, efficient material removal and deliver consistent, high-performance results throughout their lifespan. Ideal for demanding heavy-duty grinding applications, they excel in a wide range of tasks, including material removal, weld preparation, and surface finishing.",
  feats=[("Versatility","Suitable for use on a wide range of materials, including ferrous and non-ferrous metals, stainless steel, aerospace alloys, and more."),("Customization","Available in various abrasives such as Aluminium Oxide, Silicon Carbide, and Zirconium Aluminium Oxide for specific applications."),("Enhanced Safety","Reinforced with multiple layers of fiberglass for superior durability.")],
  dia=(125,180),dial="125mm to 180mm",th=(4,7),thl="4mm to 7mm",bore=(16,22.23),borel="16mm to 22.23mm",
  apps=["Weld levelling","Deburring","Edge preparation","Material removal","Surface grinding"],
  img=[("wheel-dc-black2",1),("wheel-dc-yellow",0),("wheel-dc-yellow-black",1)]),
 dict(id="cut-off",n="02",group="Core product",type="Type 41",name="Reinforced Cut-off Wheels",short="Cut-off",
  aka="Also known as parting wheels.",
  desc="Engineered for precision, FIRETECH Reinforced Cut-off Wheels are ideal for cutting a wide range of metals with accuracy and ease. Reinforced with fiberglass mesh, these wheels provide exceptional strength, durability, and stability for heavy-duty applications. Designed to deliver smooth, reliable cuts, they ensure high performance and safety, even in the most demanding conditions. Perfect for metal fabrication, construction, and automotive industries, our Reinforced Cut-off Wheels guarantee consistent, high-quality results every time.",
  feats=[],dia=(63,500),dial="63mm to 500mm",th=(1.2,10),thl="1.2mm to 10mm",bore=(6.5,40.5),borel="6.5mm to 40.5mm",
  apps=["Cutting ferrous and non-ferrous materials"],
  img=[("wheel-cutoff-black",1),("wheel-cutoff-dark",1),("wheel-cutoff-green",1)]),
 dict(id="plain-cutting",n="03",group="Advanced product",type="",name="Plain Cutting Wheels",short="Plain Cutting",aka="",
  desc="FIRETECH Plain Cutting Wheels are high-performance abrasive tools designed for efficient cutting of metal, plastic, aluminum, and brass. Crafted from durable materials, these wheels offer fast cutting and a smooth finish. Perfect for industrial, construction, and metalworking applications, they are compatible with handheld and stationary machines, as well as other power tools. With long-lasting performance and minimal wear, FIRETECH cutting wheels come in various sizes to meet your cutting needs reliably and cost-effectively.",
  feats=[],dia=[150,200,250],dial="150mm / 200mm / 250mm",th=(1.2,2),thl="1.2mm to 2mm",bore=[25.4,31.75],borel="25.4mm &amp; 31.75mm",
  apps=["Metal","Plastic","Aluminium","Brass"],
  img=[("wheel-plain",1)]),
 dict(id="chop-saw",n="04",group="Advanced product",type="",name="Chop Saw Cutting Wheels",short="Chop Saw",aka="Specially formulated for low horsepower chop saw machines.",
  desc="Designed for exceptional cutting performance, FIRETECH Chop Saw Cutting Wheels deliver fast, efficient cuts with minimal effort. Engineered for use with low horsepower machines, these wheels provide extended lifespan, reduced heat generation, and optimal cutting speeds. Perfect for industries requiring precision and reliability, FIRETECH Chop Saw Cutting Wheels offer consistent, high-quality results, ensuring maximum productivity and performance in every application.",
  feats=[],dia=(305,400),dial="305mm to 400mm",th=(1.5,7),thl="1.5mm to 7mm",bore=(25.4,31.75),borel="25.4mm to 31.75mm",
  apps=["Stainless steel","High-tensile alloys","Structural steel","Tubing","Rebar","Other metals"],
  img=[("wheel-chop-2",1),("wheel-chop-green",1)]),
 dict(id="straight",n="05",group="Grinding",type="",name="Straight Grinding Wheels",short="Straight",aka="For portable hand grinders, pedestal grinders and swing frame grinders.",
  desc="Designed for high-performance grinding, FIRETECH Resin-Bonded Straight Grinding Wheels excel in heavy stock removal, weld preparation, and general grinding applications. Ideal for industries like shipbuilding, steel mills, and fabrication shops, these wheels provide fast material removal, smooth weld surfaces, and precise finishes. With advanced resin-bonded technology, they offer exceptional durability, reduced vibration, and long-lasting performance, making them the perfect choice for demanding grinding tasks.",
  feats=[],dia=(25,250),dial="25mm to 250mm",th=(1.2,25),thl="1.2mm to 25mm",bore=(6.4,32),borel="6.4mm to 32mm",
  apps=["Cylindrical grinding","Surface preparation for plating and painting","Weld seam smoothing","Cleaning castings","Fast &amp; consistent material removal in manufacturing"],
  img=[("wheel-straight-black",1),("wheel-straight-coarse",1)]),
 dict(id="swing-frame",n="06",group="Grinding",type="",name="Swing Frame Grinding Wheels",short="Swing Frame",aka="",
  desc="FIRETECH Swing Frame Grinding Wheels are engineered for heavy-duty grinding in foundries, metalworking, and large-scale manufacturing. Designed for high material removal rates, these wheels deliver efficient stock removal and extended durability when used with swing frame grinders. With a focus on reducing vibration, they ensure smoother, more precise grinding of large, heavy parts, enhancing both performance and longevity. Ideal for demanding applications, these wheels provide consistent, reliable results in the toughest grinding conditions, making them the ideal choice for high-volume grinding tasks.",
  feats=[],dia=[300,400],dial="300mm &amp; 400mm",th=(25,65),thl="25mm to 65mm",bore=(31.75,38.10),borel="31.75mm to 38.10mm",
  apps=["Heavy stock removal","Shaping and finishing","Foundry operations","Structural steel fabrication","Mold and die manufacturing","Weld preparation and post-weld grinding"],
  img=[("wheel-swing-1",0),("wheel-swing-2",0)]),
]
def gauge(label,val,txt,mx,unit="mm"):
    if isinstance(val,list):
        marks="".join(f'<i class="tick" style="left:{v/mx*100:.2f}%"></i>' for v in val)
        bar=marks
    else:
        a,b=val; l=a/mx*100; w=max((b-a)/mx*100,1.2)
        bar=f'<i class="seg" style="left:{l:.2f}%;width:{w:.2f}%"></i>'
    return f'''<div class="gauge"><div class="g-head"><span class="g-label">{label}</span><span class="g-val">{txt}</span></div>
<div class="g-track" aria-hidden="true">{bar}<span class="g-scale"><b>0</b><b>{mx} mm</b></span></div></div>'''
ch=[]
for i,p in enumerate(P):
    imgs=""
    for j,(src,rot) in enumerate(p["img"]):
        imgs+=f'<img class="w w{j} {"spin" if rot else "still"}" src="assets/{src}.webp" alt="FIRETECH {E(p["short"])} wheel{" (catalogue photo)" if j else ""}" loading="lazy" decoding="async" width="600" height="600">'
    feats="".join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in p["feats"])
    feats=f'<ul class="feats">{feats}</ul>' if feats else ""
    tag=" · ".join(x for x in [p["group"],p["type"]] if x)
    apps="".join(f"<li>{a}</li>" for a in p["apps"])
    ch.append(f'''<article class="chapter {'flip' if i%2 else ''}" id="{p['id']}" data-idx="{i}">
 <div class="stage" data-count="{len(p['img'])}"><div class="halo"></div><div class="ring-guide"></div>{imgs}<span class="stage-num" aria-hidden="true">{p['n']}</span></div>
 <div class="copy">
  <p class="kicker"><span class="kn">{p['n']}</span>{tag}</p>
  <h3 class="ch-title"><span class="brand">FIRETECH</span> {p['name']}</h3>
  {f'<p class="aka">{p["aka"]}</p>' if p['aka'] else ''}
  <p class="desc">{p['desc']}</p>
  {feats}
  <div class="gauges">{gauge("Diameter",p['dia'],p['dial'],500)}{gauge("Thickness",p['th'],p['thl'],65)}{gauge("Bore size",p['bore'],p['borel'],41)}</div>
  <div class="apps"><p class="apps-h">Applications</p><ul>{apps}</ul></div>
 </div>
</article>''')
finder_rows="".join(f'''<li class="f-row" data-dia='{json.dumps(p["dia"])}'><a href="#{p['id']}"><span class="f-n">{p['n']}</span><span class="f-name">{p['short']}</span><span class="f-range">{p['dial']}</span><span class="f-state"><em class="yes">Fits</em><em class="no">—</em></span></a></li>''' for p in P)
tabs="".join(f'<li><a href="#{p["id"]}" data-i="{i}"><span>{p["n"]}</span>{p["short"]}</a></li>' for i,p in enumerate(P))
mq1=" ".join(f'<span>{p["short"]}</span><i>✦</i>' for p in P)
apps_all=["Weld levelling","Deburring","Edge preparation","Surface grinding","Cutting ferrous &amp; non-ferrous","Chop saw cutting","Cylindrical grinding","Cleaning castings","Weld seam smoothing","Foundry operations","Mold &amp; die manufacturing","Post-weld grinding"]
mq2=" ".join(f'<span>{a}</span><i>/</i>' for a in apps_all)
tpl=open('/workspace/sharpabrasives/src/index.html').read()
out=tpl.replace("{{CHAPTERS}}","\n".join(ch)).replace("{{FINDER}}",finder_rows).replace("{{TABS}}",tabs).replace("{{MQ1}}",mq1).replace("{{MQ2}}",mq2)
open('/workspace/sharpabrasives/site/index.html','w').write(out)
import shutil
for f in ['styles.css','app.js']: shutil.copy('/workspace/sharpabrasives/src/'+f,'/workspace/sharpabrasives/site/'+f)
print("built",len(out))

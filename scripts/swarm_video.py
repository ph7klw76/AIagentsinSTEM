"""Render the section 10 master using Pillow, the measured narration and released research movies."""
import csv
import io
import json
import math
import os
import shutil
import subprocess
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


root = Path(__file__).resolve().parents[1]
out = root / ".local/swarm"
kit = out / "upload"
kit.mkdir(exist_ok=True)
ff = os.environ.get("FFMPEG_BINARY") or shutil.which("ffmpeg")
if not ff:
    import imageio_ffmpeg
    ff = imageio_ffmpeg.get_ffmpeg_exe()
script = json.loads((root / "content/swarm-lecture/script.json").read_text("utf8"))
time = json.loads((root / "content/swarm-lecture/timing.json").read_text("utf8"))
rows = list(csv.DictReader((root / "web/lesson-10/runs.csv").open(encoding="utf8")))
values = [float(r["stress_mae_GPa"]) for r in rows if r["agents"] == "128"]
assert len(values)==49 and values[32]==.9844 and values[48]==1.3727
bg, panel, ink, muted, mint, gold = "#101e30", "#182e43", "#f4f1e8", "#afc6d3", "#74e0cd", "#ffcd81"

@lru_cache
def font(size, bold=False):
    names = ["segoeuib.ttf","DejaVuSans-Bold.ttf"] if bold else ["segoeui.ttf","DejaVuSans.ttf"]
    for name in names:
        try:
            return ImageFont.truetype(name,size)
        except OSError:
            pass
    raise RuntimeError("Install Segoe UI or DejaVu Sans")

def txt(d, xy, s, size, color=ink, bold=False):
    d.text(xy, s, font=font(size,bold), fill=color, anchor="lt")

def wrap(d, x, y, s, width, size, color=ink, bold=False):
    row = ""
    for word in s.split():
        trial=(row+" "+word).strip()
        if row and d.textlength(trial,font=font(size,bold))>width:
            txt(d,(x,y),row,size,color,bold)
            y += int(size*1.32)
            row=word
        else:
            row=trial
    txt(d,(x,y),row,size,color,bold)
    return y+int(size*1.32)

def arrow(d,a,b,color,width=8):
    angle=math.atan2(b[1]-a[1],b[0]-a[0])
    d.line([a,b],fill=color,width=width)
    d.polygon([b]+[(b[0]-24*math.cos(angle+u),b[1]-24*math.sin(angle+u)) for u in [-.48,.48]],fill=color)

def dot(d,x,y,r,c):
    d.ellipse((x-r,y-r,x+r,y+r),fill=c)

notes=[
 ("Investigation","Can shared measurements help predict a crystal’s response to deformation?"),
 ("Simulation reference","Compare structures under equal strain. Record their stresses, then reserve unseen cases for evaluation."),
 ("Reading the network","Follow a feature from its inventor to another agent that can test or reuse it."),
 ("Reading the two panels","Left: preferences for scientific roles. Right: differences among personal low-rank updates."),
 ("Two-dimensional analogy","Subtract the component along the shared direction. A perpendicular residual remains."),
 ("Prediction","Will sixteen additional rounds necessarily improve the held-out prediction?"),
 ("Check the evidence","The reported error rises between rounds 32 and 48. Use validation cases to select a checkpoint."),
 ("Your next experiment","Remove personal memory. Hold the data, simulator and compute budget fixed. Predict the outcome first.")
]
foot=[
 "Conceptual illustration · each dot represents an agent",
 "Schematic lattice cross-sections · both receive the same imposed strain",
 "Authors’ research animation · 128 agents · playback slowed",
 "Authors’ research animation · early rounds of the 128-agent run · playback slowed",
 "Schematic projection · directions represent weight updates",
 "Source: released 128-agent run · fixed vertical scale in GPa",
 "Source: released 128-agent error series and 256-agent research animation",
 "Controlled comparison · test on the same reserved crystal configurations"
]
research={2:"Anim_SwarmWorld_Network_128Agent_48Round.mp4",3:"Anim_CoEvolution_128Agent_48Round.mp4",6:"Anim_CoEvolution_256Agent_32Round.mp4"}
def card(i,f):
    scene=time["scenes"][i]
    u=f/(scene["end"]-scene["start"])
    image=Image.new("RGB",(1920,1080),bg)
    d=ImageDraw.Draw(image)
    txt(d,(82,59),"AI AGENTS IN STEM     /     SECTION 10",31,mint,True)
    txt(d,(82,127),scene["title"],73,ink,True)
    d.rounded_rectangle((76,262,1334,866),radius=26,fill=panel)
    title, note=notes[i]
    txt(d,(1392,313),title,35,mint,True)
    wrap(d,1392,385,note,447,43)
    txt(d,(82,935),foot[i],31,muted)
    d.rectangle((82,1018,1838,1022),fill=panel)
    d.rectangle((82,1017,82+1756*(scene["start"]+f)/time["frames"],1023),fill=mint)
    if i==0:
        for g,label in enumerate(["Investigate","Measure","Test"]):
            x=302+g*397
            for k in range(22):
                angle=k*2.39996
                radius=16+math.sqrt(k)*18
                cy=545+math.sin(angle)*radius
                cx=x+math.cos(angle)*radius
                dot(d,cx,cy,8,[mint,gold,"#9eb7ff"][g] if u>.23 else muted)
            txt(d,(x-92,716),label,37)
            if g<2: arrow(d,(x+113,545),(x+256,545),muted,5)
    if i==1:
        strain=.16*(.5-.5*math.cos(min(1,u*2)*math.pi))
        for g,label in enumerate(["Void cluster","Extra atom"]):
            cx=355+g*665
            for a in range(-3,4):
                for b in range(-2,3):
                    if g==0 and (a,b) in [(0,0),(1,0),(0,1)]: continue
                    x=cx+a*50*(1+strain)
                    y=548+b*51*(1-strain*.28)
                    dot(d,x,y,13,mint)
            if g: dot(d,cx+27,572,12,gold)
            arrow(d,(cx-205,548),(cx-240-strain*200,548),gold)
            arrow(d,(cx+205,548),(cx+240+strain*200,548),gold)
            txt(d,(cx-107,726),label,39)
    if i==4:
        a=(251,716); b=(834,413)
        arrow(d,a,(1175,716),muted)
        arrow(d,a,b,gold)
        txt(d,(858,370),"Proposed update",37,gold)
        txt(d,(772,760),"Shared direction",34,muted)
        if u>.18:
            d.line([b,(834,716)],fill=muted,width=3)
            arrow(d,a,(834,716),mint)
        if u>.27:
            arrow(d,a,(251,413),mint)
            txt(d,(280,378),"Personal residual",37,mint)
    if i in (5,6):
        x0,y0=216,758
        x=lambda r:x0+1015*r/48
        y=lambda v:y0-415*v/7
        for v in [0,2,4,6]:
            d.line([(x0,y(v)),(x(48),y(v))],fill="#446174",width=2)
            txt(d,(160,y(v)-14),str(v),29,muted)
        txt(d,(125,296),"Mean absolute stress error (GPa)",33)
        for r in [0,16,32,48]:
            txt(d,(x(r)-13,776),str(r),29,muted)
        txt(d,(635,818),"Round",29,muted)
        upto=min(32,int(max(0,u-.27)*80)) if i==5 else min(48,32+int(u*110))
        pts=[(x(r),y(values[r])) for r in range(upto+1)]
        if len(pts)>1: d.line(pts,fill=mint,width=7)
        xx,yy=pts[-1]
        dot(d,xx,yy,11,gold)
        txt(d,(min(1080,xx+20),yy-48),f"{values[upto]:.2f}",34,gold,True)
    if i==7:
        for j,(name,label) in enumerate([("A","Shared + personal"),("B","Shared only")]):
            yy=400+j*182
            dot(d,200,yy+23,38,mint if j==0 else gold)
            txt(d,(186,yy+2),name,36,bg,True)
            txt(d,(276,yy),label,42)
            arrow(d,(708,yy+28),(916,yy+28),muted)
            txt(d,(945,yy),"Test MAE",39)
        txt(d,(288,748),"Repeat across random seeds",34,muted)
    if scene["hold"]<=scene["start"]+f and i in [1,3,5]:
        d.rounded_rectangle((1386,746,1825,843),radius=20,fill=gold)
        txt(d,(1415,775),"Make your prediction",34,bg,True)
    return image

chunks=[]
for i,scene in enumerate(time["scenes"]):
    n=scene["end"]-scene["start"]
    target=out/f"chapter-{i+1}.mp4"
    args=[ff,"-hide_banner","-loglevel","error","-y","-f","image2pipe","-framerate","3","-c:v","mjpeg","-i","pipe:0"]
    if i in research:
        # The first two extracts end before round 32. The larger-run clip accompanies the comparison.
        delay=next(c["start"]-scene["start"] for c in time["cues"] if c["text"].startswith("The second animation"))/30 if i==6 else 0
        secs=n/30-delay
        take=min(12,secs)
        args+=["-i",str(out/"assets"/research[i]),"-filter_complex",
               f"[0:v]fps=30[base];[1:v]trim=duration={take},setpts=(PTS-STARTPTS)*{secs/take:.8f},fps=30,scale=1222:564:force_original_aspect_ratio=decrease,pad=1222:564:(ow-iw)/2:(oh-ih)/2:color=white,setpts=PTS+{delay}/TB[movie];[base][movie]overlay=94:282:enable='gte(t,{delay})'[v]","-map","[v]"]
    else:
        args+=["-vf","fps=30"]
    args+=["-an","-frames:v",str(n),"-c:v","libx264","-preset","veryfast","-crf","19","-threads","5","-pix_fmt","yuv420p",str(target)]
    p=subprocess.Popen(args,stdin=subprocess.PIPE)
    for f in range(0,n+10,10):
        frame=card(i,min(n-1,f))
        frame.save(p.stdin,format="JPEG",quality=92)
    p.stdin.close()
    if p.wait(): raise RuntimeError(target)
    chunks.append(target)
    print("Rendered",target.name,flush=True)
concat=out/"concat.txt"
concat.write_text("\n".join(f"file '{c.name}'" for c in chunks),"utf8")
movie=kit/"Section_10_How_a_Swarm_Learns_1080p.mp4"
narration = out / "narration.wav"
if not narration.exists():
    narration = root / "content/swarm-lecture/narration.flac"
subprocess.run([ff,"-loglevel","error","-y","-f","concat","-safe","0","-i",str(concat),"-i",str(narration),"-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","aac","-b:a","192k","-ar","48000","-af","loudnorm=I=-16:TP=-1.5:LRA=8","-movflags","+faststart",str(movie)],check=True)
for ext in ["srt","vtt"]:
    shutil.copyfile(root/f"web/lesson-10/swarm.{ext}",kit/f"Swarm.{ext}")
thumbnail=card(0,500)
thumbnail.resize((1280,720),Image.Resampling.LANCZOS).save(kit/"Swarm_thumbnail.jpg",quality=94)
chapters="\n".join(f"{s['start']//1800:02}:{s['start']//30%60:02} {s['title']}" for s in time["scenes"])
source="https://github.com/lamm-mit/ByTheirOwnMaking/tree/b836571a2bbf051ddf8eecdd878cc4b29fba0b8e"
(kit/"YouTube_description.txt").write_text(script["title"]+"\n\nFollow an atomistic experiment from a structural measurement to a stress prediction. Predict what happens at the next checkpoint, then check the released trajectory.\n\nInteractive course: https://ph7klw76.github.io/AIagentsinSTEM/lesson-10/\n\n"+chapters+"\n\nResearch footage and run data: Markus J. Buehler / MIT Laboratory for Atomistic and Molecular Mechanics. Source: "+source+"\nApache License 2.0. Research clips are excerpted, resized and slowed. Diagrams, narration and overlays were prepared for this course. Voice: Kokoro-82M, af_heart.\n","utf8")
shutil.copyfile(out/"assets/LICENSE",kit/"Research_LICENSE.txt")
print(movie,flush=True)


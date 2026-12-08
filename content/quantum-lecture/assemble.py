"""Assemble the measured 30 fps timeline from Remotion frames and Jett takes."""
from pathlib import Path
from difflib import SequenceMatcher
import json, math, re, subprocess, sys, wave
from array import array

ffmpeg, takes, output = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]).resolve()
output.mkdir(exist_ok=True, parents=True)
scenes = json.loads(Path("lesson.json").read_text(encoding="utf8"))["scenes"]
alignment = json.loads(Path("alignment.json").read_text())
pcm = bytearray()
timeline, cues, clips = [], [], []
fps, rate = 30, 44100
def stamp(t):
    ms = round(t*1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}.{ms%1000:03}"
def run(*args):
    subprocess.run([ffmpeg, "-loglevel", "error", "-y", *map(str,args)],check=True)
for i, s in enumerate(scenes):
    u=s["utterances"][0]
    with wave.open(str(takes/(u["id"]+".wav"))) as w:
        assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(rate,1,2)
        audio=w.readframes(w.getnframes())
    start=len(pcm)//(2*1470)
    speech=len(audio)/2/rate
    count=math.ceil(speech*fps)+(240 if s["key"]=="original4" else 22)
    timeline.append(dict(key=s["key"],title=s["title"],start=start,frames=count,speechSeconds=speech))
    pcm.extend(audio+bytes(2*1470*count-len(audio)))
    words=u["spoken"].split()
    recog=alignment[u["id"]]
    norm=lambda t:re.sub(r"[^a-z0-9]","",t.lower())
    match=SequenceMatcher(None,[norm(w) for w in words],[norm(w[0]) for w in recog],autojunk=False)
    times={0:0,len(words):speech}
    for a,b,n in match.get_matching_blocks():
        for j in range(n):
            times[a+j]=recog[b+j][1]
    def onset(k):
        if k in times:return times[k]
        lo=max(t for t in times if t<k)
        hi=min(t for t in times if t>k)
        return times[lo]+(times[hi]-times[lo])*(k-lo)/(hi-lo)
    pos=0
    while pos<len(words):
        end=pos+1
        while end<len(words) and len(" ".join(words[pos:end+1]))<=65 and not words[end-1].endswith((".","?")):
            end+=1
        cues.append((start/fps+onset(pos),start/fps+onset(end)," ".join(words[pos:end])))
        pos=end
    # Schedule the visual change on the nearest sentence boundary to mid-speech.
    boundaries=[k for k in range(1,len(words)) if words[k-1].endswith((".","?"))]
    beat=round(fps*min((onset(k) for k in boundaries),key=lambda t:abs(t-speech/2),default=speech/2))
    beat=max(1,min(count-1,beat))
    timeline[-1]["revealFrame"]=start+beat
    for picture, length in enumerate((beat,count-beat),start=2*i):
        clip=output/f"part-{picture}.mp4"
        run("-loop",1,"-framerate",30,"-i",f"frame-{picture}.png","-frames:v",length,"-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-color_range","tv","-c:v","libx264","-preset","veryfast","-tune","stillimage","-threads",4,clip)
        clips.append("file '"+clip.name+"'")
with wave.open(str(output/"narration.wav"),"wb") as w:
    w.setparams((1,2,rate,0,"NONE","not compressed"))
    w.writeframes(pcm)
(output/"clips.txt").write_text("\n".join(clips))
meta=";FFMETADATA1\n"+"".join(f"[CHAPTER]\nTIMEBASE=1/30\nSTART={s['start']}\nEND={s['start']+s['frames']}\ntitle={s['title']}\n" for s in timeline)
(output/"chapters.txt").write_text(meta,encoding="utf8")
run("-f","concat","-safe",0,"-i",output/"clips.txt","-i",output/"narration.wav","-i",output/"chapters.txt","-map","0:v","-map","1:a","-map_metadata",2,"-map_chapters",2,"-c:v","copy","-af","loudnorm=I=-17:TP=-1.5:LRA=10","-ar",48000,"-c:a","aac","-b:a","96k","-movflags","+faststart",output/"nitrogen.mp4")
for ext in ["vtt","srt"]:
    arrow=lambda t:stamp(t).replace(".",",") if ext=="srt" else stamp(t)
    blocks=[f"{i+1}\n{arrow(a)} --> {arrow(b)}\n{text}\n" for i,(a,b,text) in enumerate(cues)]
    (output/f"nitrogen.{ext}").write_text(("WEBVTT\n\n" if ext=="vtt" else "")+"\n".join(blocks),encoding="utf8")
Path("timeline.json").write_text(json.dumps(timeline,indent=2))

"""Check visual identity and speech timing against decoded samples of the finished MP4."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import wave
from io import BytesIO
import numpy as np
from PIL import Image

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--ffmpeg",required=True)
    p.add_argument("--cache",type=Path,required=True)
    p.add_argument("--out",type=Path,required=True)
    a=p.parse_args()
    mp4=a.out/"session12.mp4"
    with wave.open(str(a.cache/"narration.wav")) as wav:
        sr=wav.getframerate()
        original=np.frombuffer(wav.readframes(wav.getnframes()),dtype="<i2").astype(float)
    def extract(*args):
        return subprocess.check_output([str(a.ffmpeg),"-v","error","-i",str(mp4),*map(str,args)])
    decoded=np.frombuffer(extract("-map","0:a:0","-ac","1","-ar",sr,"-f","s16le","-"),dtype="<i2").astype(float)
    ch=json.loads((a.out/"chapters.json").read_text(encoding="utf8"))
    n=0; tests=[]
    for c in ch:
        # Select an interior scene pose during its long hold, after the moving reveal.
        t=c["cues"][1]["start"]+2.0
        actual=Image.open(BytesIO(extract("-ss",t,"-frames:v",1,"-f","image2pipe","-vcodec","png","-"))).convert("RGB")
        expected=Image.open(a.cache/"frames"/f"element-{(n+1)*13+12:03d}.png").convert("RGB")
        err=float(np.abs(np.asarray(actual,dtype=float)-np.asarray(expected,dtype=float)).mean())
        assert err<3.5,(c["id"],err)
        # Sliding inner product at 3 kHz over a two-second window; allow 50 ms each way.
        start=int(t*sr); radius=int(sr*.05); length=2*sr; stride=8
        x=original[start:start+length:stride]; x=x-x.mean()
        y=decoded[start-radius:start+length+radius:stride]; y=y-y.mean()
        corr=np.correlate(y,x,mode="valid")
        norm=np.sqrt(np.convolve(y*y,np.ones(len(x)),mode="valid")*(x@x))
        scores=corr/np.maximum(1e-9,norm)
        i=int(np.argmax(scores))
        lag=(i*stride-radius)/sr; r=float(scores[i])
        assert abs(lag)<=.020 and r>.92,(c["id"],lag,r)
        tests.append({"chapter":c["id"],"timeSeconds":round(t,3),"meanAbsoluteRGBError":round(err,3),
                      "audioLagMilliseconds":round(lag*1000,2),"audioCorrelation":round(r,4)})
        n+=len(c["cues"])
    vtt=(a.out/"session12.vtt").read_text(encoding="utf8").strip().split("\n\n")[1:]
    def time(s):
        h,m,sec=s.split(":");return 3600*int(h)+60*int(m)+float(sec)
    last=0; words=[]
    for block in vtt:
        header,*rows=block.splitlines()
        x,y=map(time,header.split(" --> "));assert last<=x<y<=ch[-1]["end"];last=y
        # textwrap can place an existing compound's hyphen at the line ending.
        words.extend(re.sub(r"-\n","-","\n".join(rows)).split())
    canon=" ".join(cue["text"] for c in ch for cue in c["cues"]).split()
    assert words==canon
    report={"mp4SHA256":hashlib.sha256(mp4.read_bytes()).hexdigest(),"captionCues":len(vtt),
            "canonicalWords":len(words),"checks":tests}
    (Path(__file__).parent/"sync-check.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf8")
    print(json.dumps(report,indent=2))

if __name__=="__main__":
    main()

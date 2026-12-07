"""Mux, decode and prepare a YouTube upload kit from the measured section 11 edit."""
import argparse, hashlib, json, os, shutil, subprocess
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument("output",type=Path)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
work=root/".local/frozen"
timing=json.loads((root/"content/frozen-lecture/timing.json").read_text(encoding="utf8"))
script=json.loads((root/"content/frozen-lecture/script.json").read_text(encoding="utf8"))
kit=args.output.resolve()
kit.mkdir(parents=True,exist_ok=True)
ff=os.environ.get("FFMPEG_BINARY") or shutil.which("ffmpeg")
if not ff:
    import imageio_ffmpeg
    ff=imageio_ffmpeg.get_ffmpeg_exe()
video=kit/"Build_Self_Evolving_Scientific_Intelligence_ASTRA_1080p.mp4"
chapters=";FFMETADATA1\n"+"".join(f"[CHAPTER]\nTIMEBASE=1/30\nSTART={s['start']}\nEND={s['end']}\ntitle={s['title']}\n" for s in timing["scenes"])
metadata=work/"chapters.txt"
metadata.write_text(chapters,encoding="utf8")
subprocess.run([ff,"-v","error","-y","-i",str(work/"build-full.mp4"),"-i",str(work/"narration.wav"),"-f","ffmetadata","-i",str(metadata),"-map","0:v:0","-map","1:a:0","-map_chapters","2","-c:v","copy","-af","loudnorm=I=-16:TP=-1.5:LRA=9","-c:a","aac","-b:a","192k","-ar","48000","-movflags","+faststart",str(video)],check=True)
subprocess.run([ff,"-v","error","-xerror","-i",str(video),"-map","0:v:0","-map","0:a:0","-f","null","-"],check=True)
for ext in ("vtt","srt"):
    shutil.copyfile(root/f"web/lesson-11/frozen.{ext}",kit/f"Section_11.{ext}")
subprocess.run([ff,"-v","error","-y","-ss",str(timing["scenes"][-1]["start"]/30+5),"-i",str(video),"-frames:v","1","-vf","scale=1280:720",str(kit/"thumbnail.png")],check=True)
shutil.copyfile(work/"narration.wav",kit/"narration.wav")
def stamp(frame):
    t=frame//30
    return f"{t//60:02d}:{t%60:02d}"
(kit/"youtube-description.txt").write_text(script["title"]+" | A tested Astra skill edit\n\nBuild a team with frozen weights and editable procedures. Run the offline starter, trace a failure, replay matched candidates and reload the winning release. The closing demonstration shows a recorded GPT-6.2 Astra skill edit and two independently scored Codex replays.\n\nhttps://ph7klw76.github.io/AIagentsinSTEM/lesson-11/\n\n"+"\n".join(stamp(s["start"])+" "+s["title"] for s in timing["scenes"])+"\n\nResearch readings: https://arxiv.org/html/2610.39813v2 and https://arxiv.org/html/2611.35621v1. Adapted from Undergraduate Physics: Self-Evolving Scientific Intelligence. Original diagrams and local Kokoro af_heart narration.\n",encoding="utf8")
report={"master":video.name,"frames":timing["frames"],"fps":30,"duration":timing["frames"]/30,"sha256":hashlib.sha256(video.read_bytes()).hexdigest(),"fullDecode":"passed","questions":[{"id":q["id"],"pauseSeconds":(timing["scenes"][q["scene"]]["hold"]+29)//30+.2,"reviewFrame":timing["scenes"][q["scene"]]["start"]} for q in script["questions"]]}
(kit/"verification.json").write_text(json.dumps(report,indent=2),encoding="utf8")
delivery=root/"web/lesson-11/build-scientific-intelligence-720p.mp4"
subprocess.run([ff,"-v","error","-y","-i",str(video),"-map","0:v:0","-map","0:a:0","-vf","scale=1280:720","-c:v","libx264","-preset","fast","-crf","23","-pix_fmt","yuv420p","-c:a","aac","-b:a","112k","-movflags","+faststart",str(delivery)],check=True)
subprocess.run([ff,"-v","error","-xerror","-i",str(delivery),"-map","0:v:0","-map","0:a:0","-f","null","-"],check=True)
(kit/"youtube-quiz-entries.txt").write_text("\n".join(stamp(round(q["pauseSeconds"]*30))+"  "+prompt["prompt"] for q,prompt in zip(report["questions"],script["questions"])),encoding="utf8")
report["pagesFile"]=delivery.name
report["pagesSha256"]=hashlib.sha256(delivery.read_bytes()).hexdigest()
(kit/"verification.json").write_text(json.dumps(report,indent=2),encoding="utf8")
print(json.dumps(report),flush=True)


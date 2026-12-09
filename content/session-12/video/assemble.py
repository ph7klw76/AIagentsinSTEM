"""Assemble compact visual keyframes with the measured narration and two-pass loudness mastering."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import wave

FPS=20
def run(args):
    cmd=[str(arg) for arg in args]
    r=subprocess.run(cmd,stderr=subprocess.PIPE,stdout=subprocess.PIPE)
    if r.returncode:
        raise RuntimeError(r.stderr.decode(errors="replace")[-3500:])
    return r.stderr.decode(errors="replace")

def meter(text):
    return json.loads(re.findall(r'\{\s*"input_i".*?\}',text,re.S)[-1])

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--ffmpeg",required=True)
    p.add_argument("--ffprobe",help="Optional ffprobe binary; otherwise inspect the independent PyAV demuxer.")
    p.add_argument("--cache",type=Path,required=True)
    p.add_argument("--out",type=Path,required=True)
    a=p.parse_args()
    cache=a.cache.resolve();out=a.out.resolve()
    wav=cache/"narration.wav"
    chapters=json.loads((out/"chapters.json").read_text(encoding="utf8"))
    beats=[c for ch in chapters for c in ch["cues"]]
    with wave.open(str(wav),"rb") as w:
        seconds=w.getnframes()/w.getframerate()
    assert abs(chapters[-1]["end"]-seconds)<.001
    # Remotion names the PNGs element-000.png (older renderers use frame-000.png).
    stills=sorted((cache/"frames").glob("*.png"),key=lambda f:int(re.search(r"(\d+)$",f.stem)[1]))
    assert len(stills)==13*len(beats), (len(stills),len(beats))
    lines=["ffconcat version 1.0"]; metadata=[";FFMETADATA1",
        "title=Session 12 – Why exactly 33? Geometry and molecular ground states","comment=AI agents in STEM"]
    for i,c in enumerate(beats):
        n=round((c["end"]-c["start"])*FPS)
        assert n>=25
        # 12 successive two-frame intervals produce a 1.2 s animation; hold its conclusion.
        for s,count in enumerate([2]*12+[n-24]):
            f=stills[13*i+s]
            rel=f.relative_to(cache).as_posix()
            lines.extend([f"file '{rel}'","option framerate 20",f"duration {count/FPS:.3f}"])
    lines.extend([f"file '{stills[-1].relative_to(cache).as_posix()}'","option framerate 20"])
    for ch in chapters:
        metadata.extend(["[CHAPTER]","TIMEBASE=1/1000",f"START={round(ch['start']*1000)}",
                         f"END={round(ch['end']*1000)}","title="+ch["title"]])
    (cache/"frames.ffconcat").write_text("\n".join(lines)+"\n",encoding="utf8")
    (cache/"chapters.ffmeta").write_text("\n".join(metadata)+"\n",encoding="utf8")
    ff=a.ffmpeg
    loud=meter(run([ff,"-hide_banner","-i",wav,"-af","loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json","-f","null","-"]))
    af=("loudnorm=I=-16:TP=-1.5:LRA=9:linear=true:"
        f"measured_I={loud['input_i']}:measured_TP={loud['input_tp']}:measured_LRA={loud['input_lra']}:"
        f"measured_thresh={loud['input_thresh']}:offset={loud['target_offset']},aresample=48000,volume=-0.6dB")
    mp4=out/"session12.mp4"
    run([ff,"-y","-hide_banner","-f","concat","-safe","0","-i",cache/"frames.ffconcat","-i",wav,
         "-f","ffmetadata","-i",cache/"chapters.ffmeta","-i",out/"session12.vtt",
         "-map","0:v:0","-map","1:a:0","-map","3:s:0","-map_metadata","2","-map_chapters","2",
         "-c:v","libx264","-preset","veryfast","-threads","4","-crf","21","-vf",
         "fps=20,scale=out_color_matrix=bt709:out_range=limited,format=yuv420p","-color_primaries","bt709",
         "-color_trc","bt709","-colorspace","bt709","-color_range","tv","-c:a","aac","-ac","1","-b:a","72k",
         "-af",af,"-c:s","mov_text","-metadata:s:s:0","language=eng","-disposition:s:0","0",
         "-metadata:s:a:0","language=eng","-movflags","+faststart","-t",f"{seconds:.3f}",mp4])
    run([ff,"-v","error","-xerror","-i",mp4,"-map","0:v:0","-map","0:a:0","-f","null","-"])
    if a.ffprobe:
        probe=json.loads(subprocess.check_output([a.ffprobe,"-v","error","-show_streams","-show_chapters",
                         "-show_format","-of","json",str(mp4)]))
    else:
        import av
        with av.open(str(mp4)) as movie:
            probe={"streams":[{"codec_name":s.name,"width":getattr(s,"width",0),"height":getattr(s,"height",0),
                               "duration":float(s.duration*s.time_base),"nb_frames":s.frames,
                               "r_frame_rate":str(getattr(s,"average_rate",""))}
                              for s in movie.streams],
                   "chapters":[{"tags":c["metadata"],"start_time":float(c["start"]*c["time_base"])}
                               for c in movie.chapters()]}
    stream=probe["streams"]
    assert stream[0]["codec_name"]=="h264" and stream[1]["codec_name"]=="aac"
    assert stream[0]["width"]==1280 and stream[0]["height"]==720
    assert abs(float(stream[0]["duration"])-seconds)<.051 and abs(float(stream[1]["duration"])-seconds)<.051
    assert [c["tags"]["title"] for c in probe["chapters"]]==[c["title"] for c in chapters]
    for actual,expected in zip(probe["chapters"],chapters):
        assert abs(float(actual["start_time"])-expected["start"])<.001
    assert any(s["codec_name"]=="mov_text" for s in stream)
    proof=next(c for c in chapters if c["id"]=="exact-rank")
    poster_seconds=proof["cues"][2]["start"]+2
    run([ff,"-y","-ss",str(poster_seconds),"-i",mp4,"-frames:v","1","-q:v","2",out/"poster.jpg"])
    out_loud=meter(run([ff,"-hide_banner","-i",mp4,"-map","0:a:0","-af",
                        "loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json","-f","null","-"]))
    assert -17.2<float(out_loud["input_i"])<-14.8 and float(out_loud["input_tp"])<=-1.0
    record={"durationSeconds":seconds,"fullDecode":"passed","videoFrames":int(stream[0]["nb_frames"]),
            "width":stream[0]["width"],"height":stream[0]["height"],"fps":stream[0]["r_frame_rate"],
            "videoCodec":"h264","audioCodec":"aac","subtitleCodec":"mov_text","chapters":len(chapters),
            "integratedLUFS":float(out_loud["input_i"]),"truePeakDBTP":float(out_loud["input_tp"]),
            "framesAndAudioDurationToleranceSeconds":.051,"posterFrameSeconds":poster_seconds,"bytes":mp4.stat().st_size,
            "sha256":hashlib.sha256(mp4.read_bytes()).hexdigest()}
    (Path(__file__).parent/"media-check.json").write_text(json.dumps(record,indent=2)+"\n",encoding="utf8")
    print(json.dumps(record,indent=2))

if __name__=="__main__":
    main()

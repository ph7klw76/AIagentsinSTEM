"""Synthesize the canonical script locally and measure the caption and chapter clock."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import textwrap
import wave

import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro
from misaki import en, espeak

ROOT = Path(__file__).resolve().parent
RATE = 24000
FPS = 20
MODEL_SHA = "beb0d1848dee9a49da392cc3df26958d46cfa35d321edf434f52949153f0df3a"
VOICES_SHA = "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"
VOICE = "am_michael"
SPEED = 1.03


def stamp(seconds):
    t = round(seconds * 1000)
    return f"{t//3600000:02d}:{(t//60000)%60:02d}:{(t//1000)%60:02d}.{t%1000:03d}"


def write_text(file, text):
    file.write_text(text, encoding="utf-8", newline="\n")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--models", required=True, type=Path)
    p.add_argument("--cache", required=True, type=Path)
    p.add_argument("--out", required=True, type=Path)
    args = p.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    args.out.mkdir(parents=True, exist_ok=True)
    stories = json.loads((ROOT / "story.json").read_text(encoding="utf-8"))
    opts = rt.SessionOptions()
    opts.intra_op_num_threads = 4
    opts.inter_op_num_threads = 1
    opts.log_severity_level = 3
    model_f = args.models / "kokoro-v1.0.onnx"
    voice_f = args.models / "voices-v1.0.bin"
    for path, digest in ((model_f, MODEL_SHA), (voice_f, VOICES_SHA)):
        with path.open("rb") as fd:
            assert hashlib.file_digest(fd, "sha256").hexdigest() == digest
    model = Kokoro.from_session(rt.InferenceSession(str(model_f), sess_options=opts,
                                providers=["CPUExecutionProvider"]), str(voice_f))
    g2p = en.G2P(british=False, fallback=espeak.EspeakFallback(british=False))
    # These words and stand-alone letters occur in the spoken script and visible VTT.
    for word, phones in {"microhartree":"mˈaɪkɹoʊ hˈɑɹtɹi", "hartree":"hˈɑɹtɹi",
                         "bohr":"bˈɔɹ", "Hamiltonian":"hæməlˈtoʊniən"}.items():
        g2p.lexicon.golds[word] = phones.replace("aɪ","I").replace("oʊ","O")
    blocks=[]; chapters=[]; absolute=0; subtitles=["WEBVTT",""]
    transcript=["Session 12 — Geometry and molecular ground states",""]
    for sc in stories:
        chapter={"id":sc["id"],"title":sc["title"],"start":absolute/RATE,"cues":[]}
        transcript.extend([stamp(absolute/RATE)[:-4]+"  "+sc["title"],""])
        for j, line in enumerate(sc["cues"]):
            pieces = split_cues(line)
            start=absolute/RATE
            for k,piece in enumerate(pieces):
                spoken = piece.replace("called u", "called you").replace("get v", "get vee").replace("fraction d", "fraction dee")
                phones,_ = g2p(spoken)
                key=hashlib.sha256((VOICE+str(SPEED)+phones).encode()).hexdigest()[:16]
                saved=args.cache/f"{key}.npy"
                if saved.exists():
                    sound=np.load(saved)
                else:
                    sound,sr=model.create(phones,voice=VOICE,speed=SPEED,is_phonemes=True,trim=True)
                    assert sr==RATE and len(sound)>RATE*.3 and np.isfinite(sound).all()
                    np.save(saved,sound)
                # Short punctuation pauses are explicit; all scene boundaries are exact video frames.
                lead=round((.36 if j==0 and k==0 else .09)*RATE)
                tail=round((.70 if j==len(sc["cues"])-1 and k==len(pieces)-1 else .17)*RATE)
                end=absolute+lead+len(sound)
                padded=int(np.ceil((end+tail)/(RATE/FPS))*(RATE/FPS))
                blocks.extend((np.zeros(lead,dtype=np.float32),sound,np.zeros(padded-end,dtype=np.float32)))
                subtitles.extend([f"{stamp((absolute+lead)/RATE)} --> {stamp(end/RATE)}",
                                  textwrap.fill(piece,width=48,break_long_words=False),""])
                absolute=padded
            chapter["cues"].append({"start":start,"end":absolute/RATE,"text":line})
            transcript.append(line)
            print(sc["id"],j+1,f"{absolute/RATE:.2f}",flush=True)
        transcript.append("")
        chapter["end"]=absolute/RATE; chapters.append(chapter)
    mix=np.concatenate(blocks)
    with wave.open(str(args.cache/"narration.wav"),"wb") as w:
        w.setparams((1,2,RATE,len(mix),"NONE","not compressed"))
        w.writeframes((np.clip(mix,-1,1)*32766).astype("<i2").tobytes())
    write_text(args.out/"session12.vtt","\n".join(subtitles).rstrip()+"\n")
    write_text(args.out/"transcript.txt","\n".join(transcript).rstrip()+"\n")
    write_text(args.out/"chapters.json",json.dumps(chapters,indent=2,ensure_ascii=False)+"\n")


def split_cues(line):
    """Split at sentence and natural phrase breaks before synthesis, keeping measured caption edges."""
    import re
    segments=re.split(r"(?<=[.?!])\s+",line)
    result=[]
    for segment in segments:
        if len(segment)>97:
            breaks=[m.end() for m in re.finditer(r", |; | (?=and |but |when |while |with |from |at |then |to |that |after |between |on )",segment)]
            good=[i for i in breaks if i>=32 and len(segment)-i>=28]
            if good:
                mid=min(good,key=lambda i:abs(i-len(segment)/2))
                result.extend([segment[:mid].strip(),segment[mid:].strip()])
                continue
        result.append(segment)
    return result


if __name__=="__main__":
    main()

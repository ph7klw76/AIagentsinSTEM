"""Build measured frame timings and subtitles using the local physics narration toolkit."""
import argparse
import hashlib
import json
import math
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

parser = argparse.ArgumentParser()
parser.add_argument("toolkit", type=Path)
parser.add_argument("--lesson", choices=["10", "11"], default="10")
args = parser.parse_args()
sys.path.insert(0, str(args.toolkit.resolve()))
from scripts.neural_narration import Engine

root = Path(__file__).resolve().parents[1]
slug = "swarm" if args.lesson == "10" else "frozen"
content = root / "content" / (slug + "-lecture")
out = root / ".local" / slug
out.mkdir(parents=True, exist_ok=True)
script = json.loads((content / "script.json").read_text(encoding="utf8"))
voice = Engine("kokoro_heart")
rate = voice.sr
samples_per_frame = rate // 30
assert rate % 30 == 0
blocks, scenes, cues = [], [], []
cursor = 0

def silence(frames):
    global cursor
    blocks.append(np.zeros(frames * samples_per_frame, dtype="float32"))
    cursor += frames

for index, scene in enumerate(script["scenes"]):
    start = cursor
    silence(15)
    for paragraph in scene["lines"]:
        for sentence in re.split(r"(?<=[.!?])\s+(?=[A-Z])", paragraph.replace("Markus J. Buehler", "Markus J Buehler")):
            digest = hashlib.sha256(sentence.encode()).hexdigest()[:16]
            wav = out / f"voice_{digest}.wav"
            if wav.exists():
                data, sr = sf.read(wav, dtype="float32")
                assert sr == rate
            else:
                data = voice.synthesize(sentence, 110, sentence.endswith("?"))
                sf.write(wav, data, rate, subtype="PCM_24")
            frames = math.ceil(len(data) / samples_per_frame)
            cues.append(dict(start=cursor, end=cursor+frames, text=sentence))
            blocks.append(np.pad(data, (0, frames * samples_per_frame - len(data))))
            cursor += frames
            silence(8)
        silence(8)
    hold = cursor
    silence(135 if any(q["scene"] == index for q in script["questions"]) else 25)
    scenes.append(dict(start=start, hold=hold, end=cursor, title=scene["title"]))
    print(index+1, scene["title"], cursor/30, flush=True)
voice.close()
assert cursor < 720 * 30
sf.write(out / "narration.wav", np.concatenate(blocks), rate, subtype="PCM_24")
timing = dict(fps=30, frames=cursor, scenes=scenes, cues=cues)
(content / "timing.json").write_text(json.dumps(timing, indent=2)+"\n", encoding="utf8")
def stamp(frame, separator):
    ms = round(frame*1000/30)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{separator}{ms%1000:03}"
for ext, sep in [("srt", ","), ("vtt", ".")]:
    output = "WEBVTT\n\n" if ext=="vtt" else ""
    for i, cue in enumerate(cues, 1):
        output += f"{i}\n{stamp(cue['start'], sep)} --> {stamp(cue['end'], sep)}\n{cue['text']}\n\n"
    (root / f"web/lesson-{args.lesson}/{slug}.{ext}").write_text(output, encoding="utf8")


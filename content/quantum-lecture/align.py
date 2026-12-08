"""Recover words and local timing from the actual narration using faster-whisper."""
import json
from pathlib import Path
import sys
from faster_whisper import WhisperModel

model = WhisperModel(sys.argv[1], device="cpu", compute_type="int8", cpu_threads=4)
output = {}
scenes = json.loads(Path("lesson.json").read_text(encoding="utf-8"))["scenes"]
for scene in scenes:
    audio = Path(sys.argv[2]) / (scene["utterances"][0]["id"] + ".wav")
    segments, _ = model.transcribe(str(audio), language="en", word_timestamps=True, beam_size=2)
    output[audio.stem] = [[w.word.strip(), w.start, w.end] for s in segments for w in s.words]
    print(audio.stem, " ".join(w[0] for w in output[audio.stem]), flush=True)
Path("alignment.json").write_text(json.dumps(output, indent=2))

"""Retrieve only the three attributed animations used in the lecture, verifying each checksum."""
from pathlib import Path
from urllib.request import urlopen
import hashlib
import shutil

root = Path(__file__).resolve().parents[1]
folder = root / ".local/swarm/assets"
folder.mkdir(parents=True, exist_ok=True)
source = "https://raw.githubusercontent.com/lamm-mit/ByTheirOwnMaking/b836571a2bbf051ddf8eecdd878cc4b29fba0b8e/figures/"
clips = {
    "Anim_CoEvolution_128Agent_48Round": "2f6a2a0f5cb9e23f8b040135f5e0bf4ed644d6b4838a777dbceeedc80bd274a1",
    "Anim_CoEvolution_256Agent_32Round": "3ad56e24bceba153c3bbf71c8b8c70c464569e549ca6e26e05cf6bf674392721",
    "Anim_SwarmWorld_Network_128Agent_48Round": "087cc6eabfa3c963c04156673f1edbef3b5b55e15de3706c4164c53d2303a4ec",
}
for name, expected in clips.items():
    target = folder / (name + ".mp4")
    if not target.exists():
        with urlopen(source + target.name,timeout=90) as response:
            data=response.read()
        if hashlib.sha256(data).hexdigest()!=expected:
            raise ValueError("Unexpected download: "+name)
        target.write_bytes(data)
    if hashlib.sha256(target.read_bytes()).hexdigest()!=expected:
        raise ValueError("Unexpected research footage: "+name)
shutil.copyfile(root / "content/swarm-lecture/Research_LICENSE.txt", folder / "LICENSE")


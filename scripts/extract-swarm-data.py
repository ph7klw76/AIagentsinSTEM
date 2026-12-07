"""Refresh section 10's two scalar trajectories from a pinned upstream revision."""
import csv
import json
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
REVISION = "b836571a2bbf051ddf8eecdd878cc4b29fba0b8e"
BASE = f"https://raw.githubusercontent.com/lamm-mit/ByTheirOwnMaking/{REVISION}/results/"
rows = []
for size, rounds in [(128, 48), (256, 32)]:
    with urlopen(BASE + f"overnight_v7_N{size}_R{rounds}_results.json", timeout=60) as response:
        run, = json.load(response)["runs"].values()
    assert run["n_agents"] == size and run["completed_rounds"] == rounds
    trajectory = run["trajectory"]
    assert [t["round"] for t in trajectory] == list(range(rounds + 1))
    for t in trajectory:
        rows.append([size, t["round"], t["ood_law_mae_GPa"], t["n_observed_total"]])
with (ROOT / "web/lesson-10/runs.csv").open("w", encoding="utf-8", newline="") as output:
    writer = csv.writer(output, lineterminator="\n")
    writer.writerow(["agents", "round", "stress_mae_GPa", "observed_supercells"])
    writer.writerows(rows)

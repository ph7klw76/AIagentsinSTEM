"""Draw Figure 4 directly from the archived confirmation ledgers."""
import argparse
import hashlib
import json
from pathlib import Path
from statistics import median
from zipfile import ZipFile

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FixedLocator


DIGEST = "e47be232bda44eeb86c436c8ccb68811912dcaa813c2fc4c4b4b06e4bf616768"
PANELS = {"beh_near": "BeH⁺, equilibrium", "beh_stretch": "BeH⁺, stretched",
          "h4_rect": "H₄, rectangle", "h4_square": "H₄, near square",
          "he_h2": "He + H₂"}

def plot(archive, out):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != DIGEST:
        raise ValueError("Four-electron archive checksum differs from the published edition")
    with ZipFile(archive) as z:
        summary = json.loads(z.read("four-electron-transfer/summary.json"))["followup"]
    fig, axes = plt.subplots(1, 2, figsize=(7.25, 2.9), gridspec_kw={"width_ratios": [1, 1.17]})
    fig.subplots_adjust(left=.22, right=.975, bottom=.25, top=.84, wspace=.23)
    for ax in axes:
        ax.set_ylim(4.45, -.55)
        ax.set_yticks(range(5))
        ax.set_axisbelow(True)
        ax.grid(axis="x", color="#dce2e2", linewidth=.7)
        ax.spines[["left","top","right"]].set_visible(False)
        ax.tick_params(length=0, axis="y", labelsize=9)
        ax.tick_params(axis="x", labelsize=8)
    a, b = axes
    a.set_yticklabels(list(PANELS.values()))
    b.set_yticklabels([])
    a.set_xscale("log")
    a.set_xlim(.00025, 2)
    a.xaxis.set_major_locator(FixedLocator([.001,.01,.1,1]))
    a.set_xticklabels(["0.001","0.01","0.1","1"])
    a.axvline(1, color="#a4422c", linewidth=1, linestyle="--")
    a.set_xlabel("Maximum absolute error (µEh)", fontsize=9)
    b.set_xlim(0, 179)
    b.set_xlabel("Batch time (s)", fontsize=9)
    a.set_title("a   Projection error", loc="left", fontsize=10, fontweight="bold")
    b.set_title("b   Time for 64 energies", loc="left", fontsize=10, fontweight="bold")
    for i, key in enumerate(PANELS):
        methods = summary[key]["methods"]
        p = methods["incumbent_ritz"]["64"]
        direct = methods["direct_pair_FCI"]["64"]
        assert p["passed"] == 64 and p["max_fallbacks"] == 0 and p["repeats"] == 3
        a.scatter(p["maximum_microEh"], i, marker="o", color="#146b68", s=25)
        for row, marker, color, label, offset in (
            (p, "o", "#146b68", "Projection", -.10),
            (direct, "s", "#414f85", "Direct FCI", .10)):
            b.scatter(median(row["raw_wall_s"]), i+offset, marker=marker, color=color,
                      s=23, label=label if i == 0 else None)
    b.legend(loc="upper center", bbox_to_anchor=(.51,-.27), ncols=2, frameon=False,
             fontsize=8, handletextpad=.2, columnspacing=.9, borderpad=0)
    out.mkdir(parents=True, exist_ok=True)
    fig.savefig(out/"fig4_transfer.png", dpi=240, bbox_inches="tight", pad_inches=.04)
    fig.savefig(out/"fig4_transfer.pdf", bbox_inches="tight", pad_inches=.04,
                metadata={"CreationDate":None, "ModDate":None})
    plt.close(fig)

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive",type=Path)
    parser.add_argument("figures",type=Path)
    args=parser.parse_args()
    plot(args.archive,args.figures)

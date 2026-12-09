"""Compare all 27 ordered ternary trimers at 32, 270 and two-to-the-seventieth bohr.

Requires the unpacked discovery/ tree from the Session 12 scientific archive, NumPy,
SciPy and PySCF. The optional output argument writes the same JSON printed by default.
"""
import argparse
from collections import Counter
from fractions import Fraction
from hashlib import sha256
from itertools import product
import json
import os
from pathlib import Path
import platform
import sys


def replay(discovery):
    limits = discovery / "universal" / "limits"
    for key in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS"):
        os.environ[key] = "1"
    sys.path.insert(0, str(limits))
    from mixed_check import solve, lib
    from histogram import count_letters, energies, evaluate
    import numpy
    import pyscf
    import scipy

    lib.num_threads(1)
    sites = {"A": ("H", 1.40), "B": ("H", 5.00), "C": ("He", 1.46)}
    single = {key: solve([site], 1)[0] for key, site in sites.items()}
    table = energies()
    archived = {
        (row["spacing_bohr"], row["letters"]): row["ground_Eh"]
        for row in json.loads((limits / "catalogue_check.json").read_text())["records"]
    }
    records, summaries = [], []
    for spacing in (32, 270, 2**70):
        group = []
        for letters in product(sites, repeat=3):
            word = "".join(letters)
            counts = count_letters(word)
            ground, _ = solve([sites[key] for key in letters], spacing)
            fci_monomers = sum(single[key] for key in letters)
            midpoint = sum(num * (lo + hi) / 2 for num, (lo, hi) in zip(counts, table))
            guard = evaluate(counts, Fraction(spacing))
            if (spacing, word) in archived:
                assert abs(ground - archived[spacing, word]) < 1.e-10
            if spacing == 2**70:
                assert guard["status"] == "certified"
                lo, hi = map(float, guard["interval_Eh"])
                assert lo <= ground <= hi
            else:
                assert guard["status"] == "abstained"
            group.append(dict(
                letters=word, spacing_bohr=spacing, full_FCI_Eh=ground,
                isolated_FCI_sum_Eh=fci_monomers, isolated_interval_midpoint_Eh=float(midpoint),
                FCI_sum_minus_full_microEh=1.e6 * (fci_monomers - ground),
                interval_midpoint_minus_full_microEh=1.e6 * (float(midpoint) - ground),
                guard=guard,
            ))
        records.extend(group)
        worst = max(group, key=lambda row: abs(row["interval_midpoint_minus_full_microEh"]))
        summaries.append(dict(
            spacing_bohr=spacing, status_counts=dict(Counter(row["guard"]["status"] for row in group)),
            midpoint_within_one_microEh=sum(abs(row["interval_midpoint_minus_full_microEh"]) <= 1 for row in group),
            worst_abs_midpoint_error_microEh=abs(worst["interval_midpoint_minus_full_microEh"]),
            worst_word=worst["letters"],
        ))
    # A separate input spacing, arithmetic sign convention and charged control.
    charged = next(row for row in records if row["spacing_bohr"] == 270 and row["letters"] == "CCC")
    assert abs(charged["FCI_sum_minus_full_microEh"] + 9259.196873) < 0.001
    return dict(
        description="Binary64 full diagonalization in the six-electron, M_s=0 sector (400 determinants); nuclear repulsion included. Energies in hartree unless indicated.",
        source_revision="38d93c2e737af3ae6abdf83a805d818527fa8153",
        inputs_sha256={name: sha256((limits/name).read_bytes()).hexdigest()
                       for name in ("histogram.py", "mixed.json", "mixed_check.py", "molecular_check.py",
                                    "catalogue_check.py", "catalogue_check.json")},
        environment=dict(python=platform.python_version(), numpy=numpy.__version__,
                         scipy=scipy.__version__, pyscf=pyscf.__version__, threads=lib.num_threads()),
        letter_isolated_FCI_Eh=single, summaries=summaries, records=records)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--discovery", type=Path, required=True, help="Unpacked archive's discovery directory")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    report = json.dumps(replay(args.discovery.resolve()), indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.write_text(report, encoding="utf-8", newline="\n")
    else:
        print(report, end="")

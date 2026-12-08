"""Read independently evaluated outputs from the research archive."""
import json, sys
from pathlib import Path
root=Path(sys.argv[1])/"results"
scores=json.loads((root/"campaign-v3/final/results.json").read_text())["scores"]
means=sorted(s["mean_error_hartree"] for s in scores.values())
assert all(s["total_matvecs"]==42 for s in scores.values())
rows=json.loads((root/"campaign-v4/nitrogen-ceiling.json").read_text())["cases"]
ceiling=[]
for r in rows:
    alternatives=r["alternatives"]
    assert len(alternatives)==2
    best=min(abs((v["ion_total_error_hartree"]-v["neutral_total_error_hartree"])*27.211386245988) for v in alternatives)
    assert abs(best-r["minimum_absolute_gap_error_eV"])<1e-7
    ceiling.append([r["geometry_bohr"],best])
Path("values.json").write_text(json.dumps(dict(ceiling=ceiling,reduction=100*(1-means[0]/means[1])),indent=2))

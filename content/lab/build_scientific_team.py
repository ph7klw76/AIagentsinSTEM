"""Rehearse bounded scientific-team edits with a deterministic solver and external verdicts."""
import argparse
import hashlib
import json
import math
import os
import tempfile
from pathlib import Path

START = {"check_static": False, "extra_review": False}
VALIDATION = (15, 30, 45)
PROTECTED = (55,)
FINAL = (12, 38, 60)
BUDGET = 3  # maximum role calls per case

def read(path):
    return json.loads(path.read_text(encoding="utf8"))

def record(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf8", dir=path.parent, delete=False) as f:
        json.dump(data, f, indent=2)
        temporary = f.name
    os.replace(temporary, path)

def release(root, policy, parent=None):
    snapshot = {"parent": parent, "policy": policy, "solver": "fixture-v1"}
    digest = hashlib.sha256(json.dumps(snapshot, sort_keys=True).encode()).hexdigest()
    path = root / "releases" / (digest + ".json")
    if path.exists():
        if read(path) != snapshot:
            raise ValueError("Damaged release")
    else:
        record(path, snapshot)
    return digest

def solve(angle, policy):
    message = {"value": angle, "unit": "degree", "reference": "horizontal"}
    rad = math.radians(message["value"])
    holds = policy["check_static"] and math.tan(rad) <= .65
    value = 0 if holds else 9.81 * (math.sin(rad) - .30 * math.cos(rad))
    return {"observation": message, "decision": "static" if holds else "sliding",
            "result_m_s2": value, "calls": 2 + int(policy["extra_review"])}

def referee(angle):
    # Independent equilibrium/force balance for 2 kg released from rest.
    theta = math.radians(angle)
    demand, normal = 19.62 * math.sin(theta), 19.62 * math.cos(theta)
    return 0 if demand <= .65 * normal else (demand - .30 * normal) / 2

def evaluate(policy, angles):
    traces = [solve(a, policy) for a in angles]
    correct = [r["calls"] <= BUDGET and math.isclose(r["result_m_s2"], referee(a), abs_tol=1e-8)
               for a, r in zip(angles, traces)]
    return {"correct": sum(correct), "total": len(angles), "covered": len(traces),
            "calls": sum(r["calls"] for r in traces), "within_budget": all(r["calls"] <= BUDGET for r in traces),
            "passes": correct}

def active(root):
    key = read(root / "active.json")["release"]
    return key, read(root / "releases" / (key + ".json"))["policy"]

def rehearse(root):
    if (root / "active.json").exists():
        raise ValueError("Use inspect for this run, or choose a fresh output directory.")
    first = release(root, START)
    record(root / "active.json", {"release": first})
    events = []
    for field, reason in [("check_static", "First divergent decision: regime selection."),
                          ("extra_review", "Test a reviewer on every case.")]:
        parent, before = active(root)
        candidate = {**before, field: True}
        proposal = {"parent": parent, "field": field, "value": True, "reason": reason}
        record(root / "proposals" / (field + ".json"), proposal)
        old, new = [evaluate(p, VALIDATION) for p in (before, candidate)]
        safe = all(not previous or current for previous, current in
                   zip(evaluate(before, PROTECTED)["passes"], evaluate(candidate, PROTECTED)["passes"]))
        promote = new["within_budget"] and new["covered"] == new["total"] and safe and new["correct"] > old["correct"]
        if promote:
            record(root / "active.json", {"release": release(root, candidate, parent)})
        events.append({"field": field, "before": old, "after": new, "protected_pass": safe,
                       "decision": "promote" if promote else "reject", "active": active(root)[0]})
    report = {"baseline_trace": solve(30, START), "referee_m_s2": referee(30), "events": events,
              "final_baseline": evaluate(START, FINAL), "final_active": evaluate(active(root)[1], FINAL)}
    record(root / "report.json", report)
    log = root / "memory" / "run.jsonl"
    log.parent.mkdir(exist_ok=True)
    log.write_text("\n".join(json.dumps(e) for e in [report["baseline_trace"], *events]) + "\n", encoding="utf8")
    return report

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("action", choices=["run", "inspect"])
    ap.add_argument("directory", type=Path)
    args = ap.parse_args()
    if args.action == "run":
        try:
            print(json.dumps(rehearse(args.directory), indent=2))
        except ValueError as exc:
            ap.exit(1, str(exc) + "\n")
    else:
        key, policy = active(args.directory)
        print(json.dumps({"active": key, "policy": policy}, indent=2))


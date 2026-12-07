"""Prepare isolated Codex prompts or independently score the recorded Astra replays."""
import argparse
import json
import math
from pathlib import Path

HERE = Path(__file__).resolve().parent

def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text + "\n", encoding="utf8")

def editor_prompt(record):
    trace = record["developmentTrace"]
    return ("Propose one replacement instruction for skills/solver/SKILL.md. Return JSON with "
            "target, instruction and rationale. Use only the development trace. "
            "Include the equality boundary. Limit the instruction to 65 words. Do not use tools.\n"
            f"Current skill: {record['parentInstruction']}\nTrace: {json.dumps(trace)}")

def prepare_pair(root, record, proposal):
    if proposal.get("target") != "skills/solver/SKILL.md" or not isinstance(proposal.get("instruction"), str) or not proposal["instruction"].strip():
        raise ValueError("Expected a single solver instruction and its authorized target.")
    for arm, skill in (("parent", record["parentInstruction"]), ("candidate", proposal["instruction"])):
        prompt = ("Implement the supplied skill verbatim. No tools or critique. Return JSON only, "
                  'with key "accelerations" and one number per case in order. Round to 3 decimals. '
                  "Each block is released from rest. Gravity is 9.81 m/s². Downhill is positive. "
                  "Cases give degrees from horizontal, static coefficient and kinetic coefficient.\n"
                  f"Skill: {skill}\nCases: {json.dumps(record['cases'])}")
        write(root / arm / "prompt.txt", prompt)
        write(root / arm / "skills/solver/SKILL.md", "# Solver\n\n" + skill)

def score(record, parent, candidate):
    reference = []
    for degrees, static, kinetic in record["cases"]:
        angle = math.radians(degrees)
        demand, normal = 9.81 * math.sin(angle), 9.81 * math.cos(angle)
        holds = demand <= static * normal or math.isclose(demand, static*normal, abs_tol=1e-12)
        reference.append(0.0 if holds else demand - kinetic * normal)
    results = {}
    for arm, reply in (("parent", parent), ("candidate", candidate)):
        values = reply["accelerations"]
        if len(values) != len(reference) or not all(type(v) in (float,int) and math.isfinite(v) for v in values):
            raise ValueError(f"Invalid numerical response from {arm}.")
        passes = [abs(a-b) <= 0.0005 for a,b in zip(values,reference)]
        results[arm] = {"passes": passes, "correct": sum(passes), "total": len(passes)}
    return {"reference": [round(n,3) for n in reference], **results,
            "advance_to_larger_trial": results["candidate"]["correct"] > results["parent"]["correct"] and all(
                not a or b for a,b in zip(results["parent"]["passes"],results["candidate"]["passes"]))}

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("action", choices=("score","prepare","pair"))
    p.add_argument("--record", type=Path, default=HERE/"astra-replay.json")
    p.add_argument("--directory", type=Path, default=Path("trial"))
    p.add_argument("--proposal", type=Path)
    p.add_argument("--parent", type=Path)
    p.add_argument("--candidate", type=Path)
    a = p.parse_args()
    record = read(a.record)
    if a.action == "prepare":
        write(a.directory/"editor"/"prompt.txt", editor_prompt(record))
    elif a.action == "pair":
        prepare_pair(a.directory, record, read(a.proposal) if a.proposal else record["proposal"])
    else:
        if bool(a.parent) != bool(a.candidate):
            p.error("Supply both replay outputs or use both recorded outputs.")
        print(json.dumps(score(record, read(a.parent) if a.parent else record["parentResponse"],
                              read(a.candidate) if a.candidate else record["candidateResponse"]),indent=2))


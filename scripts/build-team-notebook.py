"""Generate the portable build walkthrough notebook from the offline starter."""
import json
from pathlib import Path
base = Path(__file__).resolve().parents[1] / "content/lab"
source = (base / "build_scientific_team.py").read_text(encoding="utf8").split('if __name__ == "__main__":')[0]
def cell(kind, body):
    item = {"cell_type": kind, "metadata": {}, "source": body.splitlines(keepends=True)}
    if kind == "code":
        item.update(execution_count=None, outputs=[])
    return item
cells = [cell("markdown", "# Build a self-evolving scientific team\nRun all cells. Inspect the trace, predict which one-field change survives, then test what persists. The solver and proposals are deterministic teaching fixtures. The final cases are visible for study; a real evaluator must keep them separate."),
         cell("code", source),
         cell("markdown", "## Run the parent and candidate\nThe temporary directory gives each experiment its own release history. What decision first disagrees with the referee?"),
         cell("code", "workspace = tempfile.TemporaryDirectory()\nroot = Path(workspace.name)\nreport = rehearse(root)\nprint(report['baseline_trace'], 'referee:', report['referee_m_s2'])"),
         cell("code", "for event in report['events']:\n    print(event['field'], event['before']['correct'], '→', event['after']['correct'], 'correct;', event['before']['calls'], '→', event['after']['calls'], 'calls:', event['decision'])\nprint('Reloaded policy:', active(root)[1])"),
         cell("markdown", "## Transfer the test\nBefore running the next cell, predict whether the extra reviewer will improve the active policy on new angles. Change the angles. Where do the two releases agree? How would you replace this solver while keeping the referee independent?"),
         cell("code", "angles = (10, 34, 50)\nfor policy in (START, active(root)[1], {**active(root)[1], 'extra_review': True}):\n    print(policy, evaluate(policy, angles))\nassert [x['decision'] for x in report['events']] == ['promote','reject']\nprint('BUILD_REPLAY_COMPLETE')")]
for i, c in enumerate(cells): c["id"] = f"build-{i}"
notebook = dict(cells=cells, metadata={"kernelspec": {"display_name": "Python (Pyodide)", "language":"python","name":"python"}}, nbformat=4, nbformat_minor=5)
(base / "build-scientific-team.ipynb").write_text(json.dumps(notebook,indent=1)+"\n",encoding="utf8")


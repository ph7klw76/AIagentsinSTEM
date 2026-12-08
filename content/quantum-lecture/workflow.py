"""Redraw the two responsive Section 11 schematics with Python's standard library."""

from html import escape
from pathlib import Path
from textwrap import wrap


OUTPUT = Path(__file__).resolve().parents[2] / "web" / "lesson-11"
SPECIALISTS = [
    ("Derive rival methods", [
        ("Quantum mechanics + molecular symmetry", "Identify the state and enumerate allowed orbital spaces."),
        ("Electron correlation + creative discovery", "Propose two mechanisms with different failure signatures."),
        ("Mathematical physics", "Derive the update and the limit where it recovers a known method."),
    ]),
    ("Implement and challenge", [
        ("Computational physics", "Implement both candidates and a conventional control at equal work."),
        ("Scientific criticism", "Specify a wrong-root check and a result that would reject each proposal."),
        ("Literature investigation", "Compare equations and update directions with published methods."),
    ]),
]


def diagram(width):
    mobile = width < 600
    left = 34 if mobile else 74
    right = width - (12 if mobile else 32)
    middle = (left + right) / 2
    rail = 11 if mobile else 24
    pad = 14 if mobile else 24
    body = 15 if mobile else 19
    heading = 19 if mobile else 25
    gap = 26 if mobile else 31
    parts = []

    def box(x, y, w, h, fill, border="none", radius=12):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}" stroke="{border}"/>'

    def label(x, y, value, size, color="#163641", weight=400):
        return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}">{escape(value)}</text>'

    def words(x, y, available, value, size=body, color="#264955", weight=400):
        # Leave room for wide glyphs in the system sans-serif font.
        lines = wrap(value, max(12, int(available / (size * .54))), break_long_words=False)
        step = round(size * 1.38)
        for line in lines:
            parts.append(label(x, y, line, size, color, weight))
            y += step
        return y

    def arrow(path, loop=False):
        color = "#ad531f" if loop else "#326b69"
        marker = "again" if loop else "flow"
        parts.append(f'<path d="{path}" fill="none" stroke="{color}" stroke-width="2.5" marker-end="url(#{marker})"/>')

    def card(y, tag, title, detail, fill="#ffffff", stroke="#abc9c6"):
        slot = len(parts)
        x = left + pad
        usable = right - left - 2 * pad
        parts.append(label(x, y + 25, tag.upper(), 12 if mobile else 14, "#07675f", 700))
        end = words(x, y + 53, usable, title, heading, "#102f39", 700)
        end = words(x, end + 3, usable, detail) + 2
        parts.insert(slot, box(left, y, right-left, end-y, fill, stroke))
        return end

    def connect(y):
        arrow(f"M{middle} {y}v{gap-5}")
        return y + gap

    y = 8
    slot = len(parts)
    hero_x = left + pad
    usable = right - left - 2 * pad
    parts.append(label(hero_x, y + 26, "RESEARCH ORGANIZATION", 12 if mobile else 14, "#a9e8d7", 700))
    end = words(hero_x, y + 58, usable, "One discovery round", 24 if mobile else 33, "#ffffff", 700)
    end = words(hero_x, end + 3, usable, "Ten scientific roles share one frozen model. The physical laws, evaluator, data split and resource limits stay fixed.", body, "#e2f2ee") + 2
    parts.insert(slot, box(left, y, right-left, end-y, "#103944"))
    y = connect(end)
    start = y
    end = card(y, "Coordination", "Choose a bottleneck", "The coordinator reads the accepted release and public failure record, assigns specialists and fixes the budget and decision rule.")
    y = connect(end)

    slot = len(parts)
    parts.append(label(left + pad, y + 26, "SPECIALIST WORK", 12 if mobile else 14, "#07675f", 700))
    inner = right - left - 2 * pad
    col = inner if mobile else (inner - 40) / 2
    top = y + 56
    ends = []
    for index, (title, rows) in enumerate(SPECIALISTS):
        x = left + pad + (0 if mobile else index * (col+40))
        t = words(x, top, col, title, heading, "#103944", 700)
        for role, action in rows:
            t = words(x, t+5, col, role, body, "#10594e", 700)
            t = words(x, t, col, action) + 7
        ends.append(t)
        if mobile:
            top = t + 21
    end = max(ends) + 1
    parts.insert(slot, box(left,y,right-left,end-y,"#f0f8f4","#9bc4ba"))
    if not mobile:
        parts.append(f'<path d="M{middle} {y+48}V{end-19}" stroke="#bad5cc"/>')
    y = connect(end)
    end = card(y, "Independent evaluation", "Score parent and candidate", "A separate evaluator checks state identity, both charge energies, gap error and cost. A custodian scores frozen finalists once on fresh held-out cases.")
    y = connect(end)
    slot = len(parts)
    parts.append(label(left+pad,y+25,"RELEASE DECISION",12 if mobile else 14,"#07675f",700))
    top = y + 54
    ends = []
    for i, (name, detail, color) in enumerate([
        ("Pass the gate", "Version the accepted method or team change with its evidence.", "#11624d"),
        ("Miss the gate", "Keep the parent. Save the rejected proposal and the case that defeated it.", "#8a411b"),
    ]):
        x = left + pad + (0 if mobile else i * (col+40))
        t = words(x,top,col,name,heading,color,700)
        t = words(x,t+2,col,detail)
        ends.append(t)
        if mobile:
            top = t+18
    end = max(ends)+3
    parts.insert(slot,box(left,y,right-left,end-y,"#ffffff","#abc9c6"))
    y = connect(end)
    slot = len(parts)
    parts.append(label(left+pad,y+25,"REFLECTION",12 if mobile else 14,"#90451e",700))
    t = words(left+pad,y+54,usable,"Propose one change for the next test",heading,"#693b23",700)
    t = words(left+pad,t+2,usable,"Revise a skill, a handoff, the team roster or a mathematical method. Record the trigger, expected gain and revert condition.")
    t = words(left+pad,t+7,usable,"Budget left? Replay the change against its parent next round. At the limit, stop and report.",body,"#783a1a",700)
    end=t+2
    parts.insert(slot,box(left,y,right-left,end-y,"#fdf3e8","#d8a67b"))
    arrow(f"M{left} {y+42}H{rail}V{start+40}H{left-5}",loop=True)
    height = end+10
    markers = ''.join(f'<marker id="{key}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6z" fill="{color}"/></marker>' for key,color in [('flow','#326b69'),('again','#ad531f')])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="title desc">
<title id="title">One discovery round in a frozen-model scientific team</title>
<desc id="desc">A coordinator routes a bottleneck to specialists. Independent numerical evaluation leads to acceptance or rejection. Reflection proposes a testable change to skills, handoffs, staffing or methods. The orange arrow returns the evidence to coordination while the budget permits.</desc>
<defs>{markers}</defs>
<rect width="100%" height="100%" fill="#f7faf8"/>
<g font-family="Arial, Helvetica, sans-serif">
''' + '\n'.join(parts) + '\n</g>\n</svg>\n'


if __name__ == "__main__":
    for filename, width in [("discovery-workflow.svg", 960), ("discovery-workflow-mobile.svg", 364)]:
        (OUTPUT / filename).write_text(diagram(width), encoding="utf-8", newline="\n")

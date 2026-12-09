"""Render the Session 12 reading guides using the course's Mistune dependency."""
from html import escape
from pathlib import Path
import re
import mistune

ROOT = Path(__file__).resolve().parents[1]
LESSON = ROOT / "web/lesson-12"
GUIDES = ("prompts", "organization", "reproduce", "project-charter", "novelty", "discovery-prompts",
          "algorithm", "discovery-method")
markdown = mistune.create_markdown(escape=True, plugins=["table", "url"])
for slug in GUIDES:
    source = (LESSON / f"{slug}.md").read_text(encoding="utf-8")
    if slug == "algorithm":
        graph = (LESSON / "algorithm.mmd").read_text(encoding="utf-8").rstrip()
        fence = f"```mermaid\n{graph}\n```"
        if source.count(fence) != 1:
            raise ValueError("The flowchart in algorithm.md must match algorithm.mmd")
        source = source.replace(fence, "![Flowchart of the physical checks, the fixed-order bound "
                                "and the exact-rank decision in sorted coordinates.](algorithm.svg)")
    title = escape(next(line[2:] for line in source.splitlines() if line.startswith("# ")))
    article = markdown(source)
    for page in GUIDES:
        article = re.sub(rf'href="(\./)?{re.escape(page)}\.md([#"][^>]*)', rf'href="\g<1>{page}.html\g<2>', article)
    page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Session 12</title><link rel="icon" href="../favicon.svg"><link rel="stylesheet" href="guides.css"></head>
<body><a class="skip" href="#reading">Skip to reading</a>
<header><nav aria-label="Course"><a href="../">AI Agents in STEM</a><a href="./">Session 12</a></nav></header>
<main id="reading"><p class="series">Session 12 · Research materials</p>{article}</main>
<footer><a href="./">Return to the lesson</a><a href="{slug}.md" download>Download Markdown source</a></footer>
</body></html>"""
    (LESSON / f"{slug}.html").write_text(page + "\n", encoding="utf-8", newline="\n")

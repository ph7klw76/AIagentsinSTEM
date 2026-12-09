"""Build the PDF editions. Uses Pandoc 3.9 and the Typst Python package."""
from pathlib import Path
import os
import re
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parent
local_tools = root / "typeset-tools"
if local_tools.is_dir():
    sys.path.insert(0, str(local_tools))
import typst

local_pandoc = local_tools / "pypandoc/files/pandoc.exe"
pandoc = os.environ.get("PANDOC") or (str(local_pandoc) if local_pandoc.exists() else shutil.which("pandoc"))
if not pandoc:
    raise SystemExit("Set PANDOC to the path of Pandoc 3.9 or later.")

out = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root / "pdf"
out.mkdir(exist_ok=True, parents=True)

def sty(label):
    return r'''
#set document(title: "'''+label+r'''")
#set page(paper: "us-letter", margin: (x: 0.93in, top: 0.88in, bottom: 0.83in),
 header: context if counter(page).get().first() > 1 {
    set text(font: "Libertinus Sans", size: 8.5pt, fill: rgb("#425159"))
    [Molecular ground-state spaces #h(1fr) '''+label+r''']
    v(3pt); line(length: 100%, stroke: 0.4pt + rgb("#acb8bd"))
 },
 footer: context align(right, text(font: "Libertinus Sans",size: 9pt, counter(page).display())))
#set text(font: "Libertinus Serif", size: 11.1pt, lang: "en", fill: rgb("#172027"))
#set par(justify: false, leading: 0.54em, spacing: 0.74em)
#show heading.where(level: 1): it => block(below: 13pt, text(size: 23pt, weight: "bold", it.body))
#show heading.where(level: 2): it => block(above: 14pt, below: 6pt, sticky: true, text(size: 15pt, weight: "bold", it.body))
#show heading.where(level: 3): it => block(above: 10pt, below: 4pt, sticky: true, text(size: 12.4pt, weight: "bold", it.body))
#show link: it => text(fill: rgb("#265b71"),it)
#show raw: set text(size: 8.6pt)
#show math.equation.where(block: true): set block(above: 6pt, below: 7pt)
#let exhibit(im, caption) = block(width: 100%, breakable: false, above: 8pt, below: 9pt)[
  #align(center,image(im,width:100%))
  #v(5pt)
  #set text(size: 9.6pt)
  #set par(leading:0.45em)
  #caption
]
'''

def convert(md):
    md = re.sub(r"\{\\rm\s+([a-zA-Z]+)\}",r"\\mathrm{\1}",md)
    p = subprocess.run([pandoc,"-f","markdown-implicit_figures-smart","-t","typst","--wrap=none"],
                       input=md,text=True,encoding="utf-8",cwd=root,capture_output=True,check=True)
    if p.stderr.strip():
        raise ValueError(p.stderr)
    return p.stdout.replace("times.circle.big", "⨂").replace("times.circle","⊗")

def produce(src, target, label):
    # Attach the entire caption to its illustration to avoid a page break between them.
    body = convert(src)
    pat = r'#box\(image\("figures/(fig[1-4]_[a-z]+)\.png"\)\)\n+(.*?)(?=\n\s*\n|$)'
    body = re.sub(pat,lambda g:'#exhibit("figures/'+g[1]+'.pdf", [\n'+g[2]+'\n])',body,flags=re.S)
    source = root / (target+".typ")
    source.write_text(sty(label)+body, encoding="utf-8")
    typst.compile(str(source), output=str(out/(target+".pdf")),root=str(root))

main=(root/"main.md").read_text(encoding="utf-8")
produce(main,"Manuscript","Research article")
supp="# Supporting information\n\n**Geometry-dependent coordinates and the dimension of shared molecular ground-state spaces**\n\n"
supp+="Derivations and computational evidence for shared electronic spaces and molecular energy prediction. S1–S2 establish the common-space theorems and their Coulomb realization. S3–S5 give interpolation and certification results for nuclear and electric-field coordinates. S6 records the original study design and reproduction instructions. S7 reports the cc-pVTZ transfer tests and audit files.\n\n"
idx=0
for fn in ("rank_si.md","energy_si.md","methods_si.md","transfer_si.md"):
    s=(root/fn).read_text(encoding="utf-8")
    for line in list(s.splitlines()):
        if line.startswith("## "):
            idx+=1
            s=s.replace(line+"\n",f"## S{idx}. "+line[3:]+"\n",1)
    supp+=s+"\n\n"
(root/"supporting.md").write_text(supp,encoding="utf-8")
produce(supp,"Supporting_Information","Supporting information")
if (root/"review.md").exists():
    produce((root/"review.md").read_text(encoding="utf-8"),"Review_and_Revisions","Internal review")

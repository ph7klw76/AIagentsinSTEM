# AI agents in STEM

**Dr Woon Kai Lin** · An interactive course in scientific computing and AI-assisted research.

[Start the course](https://ph7klw76.github.io/AIagentsinSTEM/) · [Open the Python laboratory](https://ph7klw76.github.io/AIagentsinSTEM/lite/lab/index.html?path=stem-evidence.ipynb) · [Reproduce the research](docs/research.md) · [Build the site](docs/maintainers.md)

Learn to check an agent’s scientific claims against calculations, simulations and experiments. In the first eight sections, pause for a prediction in **Watch & Question**, use the feedback to revisit a decision, then test your reasoning in Python. Save your notebook locally to keep your work.

## Course in order

| Section | Open the lesson |
| --- | --- |
| 1 | [AI, solvers and scientific responsibility](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-01) |
| 2 | [Build a reproducible computing environment](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-02) |
| 3 | [Tools, skills and checked agent workflows](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-03) |
| 4 | [Working code can still contain wrong physics](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-04) |
| 5 | [ORCA: access, method and supporting evidence](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-05) |
| 5.1 | [ORCA demonstration: verify before saving the skill](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-05a) |
| 6 | [Circuit design with measurable acceptance criteria](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-06) |
| 6.1 | [Circuit demonstration: a failed requirement is evidence](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-06a) |
| 7 | [Match the model to the physics](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-07) |
| 8 | [Bilayer case study: define the observable](https://ph7klw76.github.io/AIagentsinSTEM/#lesson-08) |
| 9 | [Interactive workshop · 6 November 2026](https://ph7klw76.github.io/AIagentsinSTEM/workshop-09/) |
| 10 | [Breaking symmetry · How a swarm learns from experiments](https://ph7klw76.github.io/AIagentsinSTEM/lesson-10/) |
| 11 | [Self-improving agents for quantum many-body discovery](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/) |
| 12 | [Sorting quantum states · When can molecules share a smaller state space?](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/) |

## Teaching and research materials

| Topic | Start here | Go deeper |
| --- | --- | --- |
| Scientific checks · 1–8 | [Python notebook](content/lab/stem-evidence.ipynb) | [Reference model](content/lab/scientific_model.py) · [Captions](content/captions/) |
| Workshop · 9 | [Watch on YouTube](https://youtu.be/XlVUdMu1Ueg) | [Workshop files](web/workshop-09/) |
| Swarm learning · 10 | [Watch the lecture](https://youtu.be/vynqBpDNjmc) | [Video and data guide](docs/section-10-video.md) |
| Quantum discovery · 11 | [Master prompt](docs/section-11/quantum-master-prompt.md) · [Specialist assignments](docs/section-11/discovery-prompts.md) | [Paper](web/lesson-11/research/paper.pdf) · [Reproduction guide](web/lesson-11/research/REPRODUCIBILITY.md) |
| Sorting quantum states · 12 | [Project brief](web/lesson-12/project-charter.md) · [Algorithm](web/lesson-12/algorithm.md) | [Manuscript](web/lesson-12/evidence/Manuscript.pdf) · [Reproduction guide](web/lesson-12/reproduce.md) |

### Earlier section 11 · Build a self-evolving scientific team

The undergraduate Astra lesson uses friction, pulleys and RC circuits to test changes to agent skills. [Interactive archive](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/archive.html#watch) · [Undergraduate master prompt](docs/section-11/codex-master-prompt.md) · [Examples and benchmarks](docs/section-11/README.md) · [Download the teaching kit](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/section-11-materials.zip)

## Repository map

| Location | Contents |
| --- | --- |
| [web](web/) | Course pages, workshop, research papers and student downloads |
| [content](content/) | [Python labs](content/lab/), subtitles, lecture projects and research data |
| [docs](docs/) | Teaching guides, research prompts and build instructions |
| [course.config.json](course.config.json) | Lesson order, video IDs, chapters and checkpoints for sections 1–8 |
| [scripts](scripts/) · [tests](tests/) | Build tools, H5P export, scientific checks and browser tests |
| [evidence](evidence/) · [Actions](https://github.com/ph7klw76/AIagentsinSTEM/actions/workflows/course.yml) | Recorded checks and deployment history |
| [vendor](vendor/) | Pinned H5P libraries and provenance |

[License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)

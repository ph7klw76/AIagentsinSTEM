# AI agents in STEM

An English course by Dr Woon Kai Lin, produced as an individual. Ten supplied videos are retained in the requested order: **1, 2, 3, 4, 5, 5.1, 6, 6.1, 7, 8**.

The learning path combines one **Watch & Question** player with chapter controls, a pausing concept checkpoint, misconception-specific feedback, a native remediation jump, retry, a two-part Summary and a submit/review screen. Independent practice, a Python laboratory and an unfamiliar transfer task follow the lesson. Static practice has no account-linked grade persistence.

The repository was empty at the initial audit. Existing polished local chapter media, narration and caption sources were reused; unrelated video production work is preserved outside this repository. The active edition uses the supplied YouTube IDs in `course.config.json`. Local remastered upload kits are separate editions and are not public fallbacks.

## Build and check

Use Node 24 and Python 3.12. Commands below are portable; on Windows use `npm.cmd` and your environment's Python executable.

```text
npm ci --ignore-scripts
python -m venv .venv
python -m pip install -r requirements-course.lock.txt
python scripts/execute-notebook.py
npm run build
npm test
node scripts/import-h5p.mjs
python -m jupyterlite_core.app build --contents content/lab --output-dir dist/lite
node scripts/finalize-build.mjs
npm run serve
```

Activate the virtual environment before the Python commands. Visit `http://127.0.0.1:4173/AIagentsinSTEM/`. The exact repository prefix is required and is used throughout the build and browser checks.

`dist/downloads/` contains **20 real native H5P ZIP archives**, each with metadata, parameters and libraries: ten interactive videos and ten independent practice activities. `dist/exports/` contains the corresponding **20 Lumi HTML exports**. The lesson HTML uses the same authored native content and Lumi's exporter, not a replacement custom quiz.

The corrected official H5P.Video **1.6.81** adapter requires H5P core API **1.28**. A host limited to core 1.27 must be upgraded before importing these native packages. The exported HTML bundles its tested core and runtime. Serve YouTube HTML exports over HTTP(S); `file://` may lack the referrer YouTube requires. Standalone independent practice contains no video dependency. Native import was tested through Lumi's open-source H5P server; authenticated LMS import/grade reporting is a separate, untested host operation.

## Editable sources

- `course.config.json`: course order, active/original video IDs, frame counts, chapters, questions, distractor feedback and review targets.
- `scripts/h5p.mjs`: native parameters and genuine Lumi HTML exports, with compatible Summary serialization.
- `web/`: responsive course and origin-validated player bridge. External chapters seek the same H5P instance; readiness supports queued actions.
- `content/captions/`: editable acoustic caption cues, SRT and VTT. Provenance distinguishes recovered canonical cues from ASR-filled gaps.
- `content/lab/scientific_model.py`: SI-unit analytical and independent discrete checks. The notebook embeds this exact model.
- `scripts/prepare-notebook.py`: regenerate the notebook after changing its canonical model.
- `vendor/`: pinned official libraries/core, licenses and per-file provenance/checksums. Normal builds use these frozen archives; they do not fetch mutable upstream code.
- `scripts/media-kit.py` and `scripts/verify-media-sync.py`: local timing-preserving media packaging, loudness, full decode and independent synchronization checks. Full lecture rendering does not run on every Pages push.

The existing Remotion project is `../remotion-studio` in the established local workspace. Its original compositions and production scripts are retained there; follow its `AGENTS.md`, README and installed official skills for visual edits. The current course task stream-copies existing polished video pictures and masters audio; it does not synthesize new speech or change visible lip movements.

## Scientific scope

The executable lab compares a uniform small-strain axial bar's analytical solution with an assembled 1D finite-element equilibrium solve. It independently locates a single-pole amplifier's half-power cutoff and tests gain and bandwidth separately. A clearly labelled synthetic occupancy sequence shows why a small mean is not proof of zero events.

These teaching checks do not validate arbitrary 3D FEM models, ORCA calculations, real amplifier hardware or the recorded GROMACS bilayer. The notebook states its boundary conditions, units, parameter limits and omitted physics. Existing recorded demonstrations retain the qualifications in their source videos.

## Verification and publication

`evidence/` distinguishes local media checks, browser contexts, native imports, desktop/Pyodide computation and public deployment evidence. A previous green run is not evidence for another revision. `tests/learning-path.mjs` exercises real controls, natural timestamp crossing, pause stability, specific feedback, remediation, reset/retry, scoring and all Summary statements.

CI creates ignored synthetic color/silence MP4s to exercise native H5P interactions at the authored timestamps. Those fixtures are **not lecture playback evidence** and never enter Pages or native downloads. Hosted YouTube checks are explicitly **startup-only**; real streaming is checked separately on an accessible network. No timeout is converted into a streaming pass.

The workflow builds and checks feature-branch pull requests and pushes to `main`. Only a checked push to `main` can deploy through the `github-pages` environment and its required approvals. The public build includes exact resource hashes and its source revision. Media masters, voice profiles, weights, caches, environments and credentials are excluded by both ignore rules and a publication allowlist.

For a new upload, keep the original IDs for rollback, verify the actual new URL and decoded playback, update central configuration, regenerate and test both native and HTML exports, then publish the reviewed revision. A local MP4, an HTTP 200 response or a source push does not establish that a new YouTube edition is available.

See [build and media guide](docs/build-and-media.md) and [third-party notices](THIRD_PARTY_NOTICES.md).

## Section 9 — Interactive workshop

[Watch the workshop held on 6 November 2026](https://ph7klw76.github.io/AIagentsinSTEM/workshop-09/). The 26:48 professional edit includes the original voice, existing results, English captions, chapter navigation, review questions, and downloadable reflection notes. Source: `web/workshop-09/`.

Section 9 YouTube source: https://youtu.be/XlVUdMu1Ueg. The uploaded MP4 remains available as a download fallback.

## Section 10

[Breaking symmetry](https://ph7klw76.github.io/AIagentsinSTEM/lesson-10/) pairs the original film and six research animations with two recorded trajectories. Regenerate the graph data using python scripts/extract-swarm-data.py.

## Section 11 · Self-improving agents for quantum many-body discovery

[Research page](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/) · [Paper (PDF)](web/lesson-11/research/paper.pdf) · [Reproduction guide](web/lesson-11/research/REPRODUCIBILITY.md) · [Complete supplement (ZIP)](web/lesson-11/research/davidson-reproduction.zip)

[Watch the 9:34 nitrogen lecture](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/) or [open the video on GitHub](web/lesson-11/nitrogen/nitrogen.mp4). Follow a frozen-model team as it diagnoses a wrong electronic state, tests competing solver updates, and changes course when orbital selection reaches a symmetry limit.

1. Start the campaign with the [original quantum many-body master prompt](docs/section-11/quantum-master-prompt.md).
2. Run the [ten specialist assignments, eight discovery stages and round-to-round reflection prompt](docs/section-11/discovery-prompts.md).
3. Compare your decisions with the [worked nitrogen case](web/lesson-11/nitrogen/notes.md) and [editable lecture sources](content/quantum-lecture/).

![Discovery workflow from specialist assignments through independent evaluation, release decisions and round-to-round skill revision](web/lesson-11/discovery-workflow.svg)

[Open the workflow with its nitrogen example and text description](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/#workflow).

## Session 12 · Sorting quantum states

[Watch the revised Session 12 film](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/#film). Why would even the best 32 directions fail? The film walks through the proof, tests the conditions for transferring it to another molecule and traces the questions that guided the discovery. [Download the captioned MP4](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/media/session12.mp4?v=rank-proof) · [Read the transcript](web/lesson-12/media/transcript.txt)

**What is novel?** We prove when relabeling molecular orbitals changes the minimum size of one reusable electronic state space from exponential to polynomial at the same guaranteed total-energy accuracy. For 32 sufficiently dilute H₂ molecules in STO-3G, fixed site labels require **at least 38,982,644 directions**; sorting by observed bond type requires **exactly 33** at **1 µEh on every allowed geometry**. The lower bound rules out every 32-dimensional sorted space. The proof requires stable fragment charges, a gap and uniformly small total interaction. A general runtime advantage for bonded molecules remains open. [Novelty, prior work and physical limits](web/lesson-12/novelty.md)

### Larger basis sets and different molecules

The shared electronic-space method worked in **cc-pVTZ**, a triple-zeta orbital basis. For each molecule, the solver computes correlated wave functions at a few training geometries. At a new geometry it recalculates the molecular Hamiltonian and finds its lowest energy in the space spanned by those training states. Each molecule supplies its own states.

| Orbital basis | Molecule and calculation | Evidence against full configuration interaction (FCI) in the same basis |
|---|---|---|
| cc-pVTZ | Three-electron He₂⁺, shared electronic space | Five states represented a 10,584-determinant problem. All 64 held bond lengths were within 0.001 µEh of FCI. |
| cc-pVTZ | Four-electron BeH⁺, H₄ and He + H₂, shared electronic spaces | Three to nine anchors per region sufficed on 320/320 fresh geometries. The largest error was 0.195 µEh on near-square H₄. He + H₂ was a new composition. |
| cc-pVQZ | Stretched H₂, scalar energy interpolation | In this larger quadruple-zeta basis, a quartic fit to five FCI energies passed 12/12 held bond lengths with a worst error of about 0.00122 µEh. Electronic wave-function projection in cc-pVQZ remains untested in these benchmarks. |

The exact minimum of 33 directions belongs to the specified dilute STO-3G fragment array. The larger-basis results establish what sufficed at the sampled geometries. [Illustrated course section](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/#basis-transfer) · [Research article §7](web/lesson-12/evidence/Manuscript.pdf) · [Supporting information S7](web/lesson-12/evidence/Supporting_Information.pdf) · [Data and replay instructions](content/session-12/manuscript-revision/#triple-zeta-transfer-revision)

**Which prompts produced the study?** Start with the [original master prompt](web/lesson-12/project-charter.md) and the [verbatim research directions that followed it](web/lesson-12/discovery-prompts.md). The latter document also includes a clearly labeled, copy-ready assignment for a new team. [Reusable role prompts](web/lesson-12/prompts.md) · [Research organization](web/lesson-12/organization.md)

**How does the algorithm work?** Trace one short/stretched input through the orbital permutation, the physical checks and the test for whether a smaller space must fail. [Programmer’s flowchart and pseudocode](web/lesson-12/algorithm.md) · [Editable Mermaid source](web/lesson-12/algorithm.mmd)

**What kind of creativity can we document?** The research record shows a change of question, a connection to quantum source coding and change-point detection, and a proof strengthened after review. It also records a charge-transfer counterexample that limits where the construction works. [Analogies, creative decisions and evidence](web/lesson-12/discovery-method.md)

[Reproduce the experiments](web/lesson-12/reproduce.md) · [Editable video sources](content/session-12/video/)

**Earlier review corrections retained.** The revision distinguishes the certified trimer spacing of 2 raised to the 70th power bohr from a new 270-bohr control, corrects the derivation of an overlap bound and provides the numerical inputs for the field certificates. [Research article (PDF)](web/lesson-12/evidence/Manuscript.pdf) · [Editable article (Word)](web/lesson-12/evidence/Manuscript.docx) · [Supporting information (PDF)](web/lesson-12/evidence/Supporting_Information.pdf) · [Response and reproducible revision files](content/session-12/manuscript-revision/)

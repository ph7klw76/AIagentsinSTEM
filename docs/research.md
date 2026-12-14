# Quantum research guide

[Course index](../README.md) · [Section 11 materials](section-11/README.md) · [Section 12 reproduction instructions](../web/lesson-12/reproduce.md)

Section 11 follows a team testing solver changes against an equal-work baseline. Section 12 asks when a collection of quantum states can share a smaller representation. Each study has its own prompts, evidence and reproduction instructions.

## 11 · Self-improving agents for quantum many-body discovery

[Research page](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/) · [Paper (PDF)](../web/lesson-11/research/paper.pdf) · [Reproduction guide](../web/lesson-11/research/REPRODUCIBILITY.md) · [Complete supplement (ZIP)](../web/lesson-11/research/davidson-reproduction.zip)

[Watch the 9:34 nitrogen lecture](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/) or [open the video on GitHub](../web/lesson-11/nitrogen/nitrogen.mp4). Follow a frozen-model team as it diagnoses a wrong electronic state, tests competing solver updates, and changes course when orbital selection reaches a symmetry limit.

1. Start the campaign with the [original quantum many-body master prompt](../docs/section-11/quantum-master-prompt.md).
2. Run the [ten specialist assignments, eight discovery stages and round-to-round reflection prompt](../docs/section-11/discovery-prompts.md).
3. Compare your decisions with the [worked nitrogen case](../web/lesson-11/nitrogen/notes.md) and [editable lecture sources](../content/quantum-lecture/).

![Discovery workflow from specialist assignments through independent evaluation, release decisions and round-to-round skill revision](../web/lesson-11/discovery-workflow.svg)

[Open the workflow with its nitrogen example and text description](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/#workflow).

## 12 · Sorting quantum states

[Watch the revised Session 12 film](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/#film). Why would even the best 32 directions fail? The film walks through the proof, tests the conditions for transferring it to another molecule and traces the questions that guided the discovery. [Download the captioned MP4](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/media/session12.mp4?v=rank-proof) · [Read the transcript](../web/lesson-12/media/transcript.txt)

**What is novel?** We prove when relabeling molecular orbitals changes the minimum size of one reusable electronic state space from exponential to polynomial at the same guaranteed total-energy accuracy. For 32 sufficiently dilute H₂ molecules in STO-3G, fixed site labels require **at least 38,982,644 directions**; sorting by observed bond type requires **exactly 33** at **1 µEh on every allowed geometry**. The lower bound rules out every 32-dimensional sorted space. The proof requires stable fragment charges, a gap and uniformly small total interaction. A general runtime advantage for bonded molecules remains open. [Novelty, prior work and physical limits](../web/lesson-12/novelty.md)

### Larger basis sets and different molecules

The shared electronic-space method worked in **cc-pVTZ**, a triple-zeta orbital basis. For each molecule, the solver computes correlated wave functions at a few training geometries. At a new geometry it recalculates the molecular Hamiltonian and finds its lowest energy in the space spanned by those training states. Each molecule supplies its own states.

| Orbital basis | Molecule and calculation | Evidence against full configuration interaction (FCI) in the same basis |
|---|---|---|
| cc-pVTZ | Three-electron He₂⁺, shared electronic space | Five states represented a 10,584-determinant problem. All 64 held bond lengths were within 0.001 µEh of FCI. |
| cc-pVTZ | Four-electron BeH⁺, H₄ and He + H₂, shared electronic spaces | Three to nine anchors per region sufficed on 320/320 fresh geometries. The largest error was 0.195 µEh on near-square H₄. He + H₂ was a new composition. |
| cc-pVQZ | Stretched H₂, scalar energy interpolation | In this larger quadruple-zeta basis, a quartic fit to five FCI energies passed 12/12 held bond lengths with a worst error of about 0.00122 µEh. Electronic wave-function projection in cc-pVQZ remains untested in these benchmarks. |

The exact minimum of 33 directions belongs to the specified dilute STO-3G fragment array. The larger-basis results establish what sufficed at the sampled geometries. [Illustrated course section](https://ph7klw76.github.io/AIagentsinSTEM/lesson-12/#basis-transfer) · [Research article §7](../web/lesson-12/evidence/Manuscript.pdf) · [Supporting information S7](../web/lesson-12/evidence/Supporting_Information.pdf) · [Data and replay instructions](../content/session-12/manuscript-revision/#triple-zeta-transfer-revision)

**Which prompts produced the study?** Start with the [original master prompt](../web/lesson-12/project-charter.md) and the [verbatim research directions that followed it](../web/lesson-12/discovery-prompts.md). The latter document also includes a clearly labeled, copy-ready assignment for a new team. [Reusable role prompts](../web/lesson-12/prompts.md) · [Research organization](../web/lesson-12/organization.md)

**How does the algorithm work?** Trace one short/stretched input through the orbital permutation, the physical checks and the test for whether a smaller space must fail. [Programmer’s flowchart and pseudocode](../web/lesson-12/algorithm.md) · [Editable Mermaid source](../web/lesson-12/algorithm.mmd)

**What kind of creativity can we document?** The research record shows a change of question, a connection to quantum source coding and change-point detection, and a proof strengthened after review. It also records a charge-transfer counterexample that limits where the construction works. [Analogies, creative decisions and evidence](../web/lesson-12/discovery-method.md)

[Reproduce the experiments](../web/lesson-12/reproduce.md) · [Editable video sources](../content/session-12/video/)

**Earlier review corrections retained.** The revision distinguishes the certified trimer spacing of 2 raised to the 70th power bohr from a new 270-bohr control, corrects the derivation of an overlap bound and provides the numerical inputs for the field certificates. [Research article (PDF)](../web/lesson-12/evidence/Manuscript.pdf) · [Editable article (Word)](../web/lesson-12/evidence/Manuscript.docx) · [Supporting information (PDF)](../web/lesson-12/evidence/Supporting_Information.pdf) · [Response and reproducible revision files](../content/session-12/manuscript-revision/)

## Proposed Lesson 13 · Ground-state geometry optimization

[Research plan, version 2 (PDF, 14 December 2026)](section-13/ground-state-geometry-optimization-research-plan.pdf)

When should a molecular optimizer reuse a correlated wavefunction, and when should it solve again? A check on H₂ shows why an accurate energy at one geometry can still give a poor estimate of the bond length.

- **Pages 1–2** compare the Lesson 12 evidence with [Orbformer](https://www.nature.com/articles/s41467-026-76604-2) and explain why the reported errors measure different things.
- **Pages 3–4** describe the proposed optimizer, the H₂ spline test and the conditions needed to bound the distance to a local minimum.
- **Pages 5–7** define ten test systems, separate energy and geometry benchmarks, ionization tests for N₂ and controls for evaluating new methods against [existing wavefunction interpolation](https://www.nature.com/articles/s41467-025-57134-9).

The comparison with Orbformer is a planned experiment. Accuracy and speed targets remain open.

# Manuscript revision and verification

[Revised article (PDF)](../../../web/lesson-12/evidence/Manuscript.pdf) · [Editable article (Word)](../../../web/lesson-12/evidence/Manuscript.docx) · [Revised supporting information (PDF)](../../../web/lesson-12/evidence/Supporting_Information.pdf)

## Triple-zeta transfer revision

Article §7 and SI S7 report two tests of shared electronic spaces. Five independent He₂⁺ states reproduced 64 cc-pVTZ energies within 0.001 µEh. On five four-electron panels, one projection procedure with molecule-specific anchors met 1 µEh on 320/320 fresh geometries without direct-FCI fallback. The three-repeat timings favor projection over direct FCI on all five 64-query batches. Other qualifying fits were faster in four of them. The exact minimum of 33 remains the proven STO-3G binary-array result.

| Reproduction package | Contents | SHA-256 |
|---|---|---|
| [Triple-zeta benchmark](../../../web/lesson-12/evidence/Triple_Zeta_Benchmark.zip) | He₂⁺ projected Hamiltonian, 64 FCI references, exterior challenges | `92de30667667789b86ccb50f106cc328d62416900effb2ba9c8e4ea32eeb7526` |
| [Four-electron transfer](../../../web/lesson-12/evidence/Four_Electron_Transfer.zip) | Solver, frozen protocols, initial failure and repair, energies, timings and independent audits | `e47be232bda44eeb86c436c8ccb68811912dcaa813c2fc4c4b4b06e4bf616768` |

Read the [transfer methods and results](transfer_si.md). The [pinned evidence commit](https://github.com/ph7klw76/AIagentsinSTEM/commit/664c030bb8b128af4792da337286ffce4cd3a08d) preserves both archives. To replay the four-electron accuracy audit after extracting the ZIP, run the following from its `four-electron-transfer` folder. For a fresh calculation see its `REPRODUCE.md`; the two commands below rescore the recorded energies.

~~~sh
python evaluation/audit.py --out initial-replay.json
python evaluation/audit_followup.py --out followup-replay.json
~~~

## What changed after scientific review?

| Review finding | Revision and evidence |
|---|---|
| F1. Ternary-trimer spacing, predictor and guard | SI S2 defines the monomer-interval sum, interaction allowance, rounding rule and abstention conditions. We compared direct full configuration interaction with the predictor for every ordered trimer at **32**, **270** and **2 raised to the 70th power** bohr. Only the last spacing passes the guard. At 270 bohr three HeH⁺ ions have a **9,259.197 µEh** error when their isolated numerical energies are summed. Using the midpoints of the archived monomer intervals gives **9,259.227 µEh**. SI S2 identifies which quantity each number measures. [81 rows of results](trimer_replay.json) |
| F2. Access to computational evidence | SI S6 identifies the immutable archive, its SHA-256, software and paths to the model inputs and verification routines. The revision adds inspectable field models and per-cell bounds for all 13 stored matrix pencils. Eight retrospective endpoint models are regenerated from the archived implementation. [Field witnesses](field_witnesses.zip) · [Exporter](export_field_witnesses.py) |
| F3. Strict overlap lower bound | SI S4 distinguishes the consequence of the printed premise, **0.13179² = 0.0173686041**, from the stronger rational lower bound in the code. The rational calculation also supports the previously quoted threshold. The positivity test survives the correction. |
| F4. Target of the field calculation | Section 5 and SI S5 define the certificate for the stored finite-dimensional matrix pencil, including the field and origin conventions. An integral-level bound would additionally require an enclosure for matrix assembly. In unconfined space, a nonzero static field makes the Coulomb Hamiltonian unbounded below. |
| F5 and F10. Root identity, spin sectors and historical speed claims | Sections 4 and 6 and SI S6 distinguish small residuals and repeat-start checks from lowest-root certification. The 18 wins on 20 bonded cases belong to the original solver in its specified block. The repaired solver would require new timings at matched accuracy and in the intended sector. |
| F6 and F7. Scope of the methane test | Figure 2 and §4 retain 20 held geometries. Removing the signed invariant tests what angular information contributes. A conventional fit in the same five-dimensional invariant space gives the same interpolant. Establishing a uniform methane disk error remains open. |
| F8. Panel identity and coordinates | SI S3–S6 distinguish internuclear edge changes in the sampled 6-31G** H₃⁺ panel from radial displacements of the three vertices in the STO-3G disk certificate. The panel descriptions identify bases, parent geometries, coordinate maps and data locations. |
| F9. Interpretation of field timings | Sections 5–6, Figure 3 and SI S6 identify the plotted sums of component medians and observed component ranges. The five pencils are the molecular cases. The article makes no paired end-to-end or population-level timing claim. |
| F11. References and traceability | The revision numbers the central inequalities, completes the cited SI references, corrects the article number for Rath and Booth and corrects the 16-bohr neutral-trimer error to **0.1110 µEh**. |

The exact sorted rank of **33** at 32 sites and the fixed-order lower bound of **38,982,644** are retained at 1 µEh total error for the specified dilute H₂ family. The trimer control measures a scalar energy. The dimension theorem concerns one reusable variational space across a family of geometries.

## Reproduce the results

Download the [immutable original source and data archive](https://raw.githubusercontent.com/ph7klw76/AIagentsinSTEM/e43090cfa0309c9316aa28d9a76f84e0ba8b8472/web/lesson-12/evidence/Source_and_Data.zip). Its SHA-256 is `16101f65d049b1c743ad8a2d40535ca57a9c879fa43565b0ec75325a1e49be35`. The archive contains the original article sources, research commit `38d93c2e737af3ae6abdf83a805d818527fa8153`, an internal file manifest, calculation inputs, matrices, and timing records. The Markdown files beside this guide are the revised manuscript sources. The two editions can be compared directly.

Run these examples from this directory. Place the downloaded ZIP here and extract it into a new directory called `original`. The archived experimental environment and the replay checks are documented in SI S6.

~~~sh
python -m zipfile -e Source_and_Data.zip original
python original/paper/verify_manuscript.py original/discovery
python trimer_replay.py --discovery original/discovery --output trimer-check.json
python export_field_witnesses.py Source_and_Data.zip field-check.zip
~~~

The first scientific check recomputes the finite rank, methane fits and field-cost ratios. The trimer check uses NumPy, SciPy and PySCF to diagonalize all 81 finite matrices. The field exporter uses NumPy and SciPy and verifies its input archive by hash. Floating-point eigensolver results can differ in the last digits across platforms. Inspect the certified bounds and case status as well as numerical agreement. [Trimer program](trimer_replay.py) · [Outward field bounds and witnesses](field_witnesses.zip)

## Rebuild the papers

Use a fresh extraction of the original archive. Copy `main.md`, `rank_si.md`, `energy_si.md`, `methods_si.md`, `transfer_si.md` and `build_paper.py` from this revision to `original/paper/`. Copy the supplied Figure 4 PDF and PNG from this revision’s `figures/` to `original/paper/figures/`, alongside the original figures. Alternatively, with Matplotlib installed and the four-electron ZIP downloaded, run `python plot_transfer.py Four_Electron_Transfer.zip original/paper/figures` to regenerate Figure 4 from the timing and accuracy records. The revised builder assembles S1–S7.

Use Pandoc 3.9 and the Typst Python package 0.15.2 for the PDFs. Put Pandoc on the executable path or set the `PANDOC` environment variable to its executable. The Word builder additionally uses python-docx and lxml. Run from the revision directory and replace the final `--pandoc` argument with the installed executable's path.

~~~sh
python original/paper/build_paper.py rebuilt
python original/paper/word/build_word.py --source original/paper/main.md --output rebuilt/Manuscript.docx --pandoc /path/to/pandoc
~~~

The two current PDFs, the editable Word article, and the Markdown sources are the revision deliverables. The original archive also contains the earlier internal review and that edition's associated production files. [Original publication at its Git revision](https://github.com/ph7klw76/AIagentsinSTEM/tree/e43090cfa0309c9316aa28d9a76f84e0ba8b8472/web/lesson-12/evidence)

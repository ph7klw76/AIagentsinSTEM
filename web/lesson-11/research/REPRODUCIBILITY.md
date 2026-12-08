# Reproducing the fitted Davidson preconditioner study

The supplement is a self-contained replay of the paper. Extract the ZIP before running Python. Run all commands in the extracted top directory, where `requirements-replay.txt` resides. The numerical replay uses local matrices and requires no model, API credential, PySCF installation, or network after NumPy is installed.

## Recompute the numerical findings

Use a clean 64-bit CPython 3.13 environment. The reported replay used CPython 3.13.13 and NumPy 2.5.3. Use a virtual environment if desired.

```sh
python -m pip install -r requirements-replay.txt
python manuscript/reproduce.py --output replay
python -m v3.custodian.audit_result results/campaign-v3
```

The first Python script verifies the archived matrix manifest, seven matrix files, roster, solver freeze and two solver implementations. It rebuilds the spectra from one- and two-electron integrals using an independent Slater–Condon implementation. It then applies the two original solvers, independently counts their calls to the Hamiltonian, recomputes Rayleigh quotients and compares every Ritz energy to the original archive within an absolute tolerance of 2e−12 hartree. BLAS threading is set before importing NumPy. The second command checks the original decision and charge-gap arithmetic.

| Output under replay/ | Use in the paper |
|---|---|
| cases.csv | Table 1, absolute ground-state energies, per-case errors, spectrum cross-checks and work |
| convergence.csv | All 84 Ritz energies and errors underlying Figure 1 |
| summary.json | Mean error, paired improvements, contribution of the largest gain, fixed-geometry gaps, synthetic tests and environment |

Expect seven improvements and a 49.68% reduction in mean absolute error at 42 Hamiltonian applications per arm. The molecular panel is public. Rerunning these cases verifies numerical repeatability. A genuinely prospective evaluation needs a new, independently held roster.

## Reproduce the equation comparisons

```sh
python -m literature.check_diagonal_choice
python -m literature.check_davidson_directions
```

The first command includes an independent ridge solve on a vectorized operator, a pair of matrices with identical reduced Ritz data, and a singular three-dimensional example. The second compares projected lines for ordinary Davidson, full SPAM, one inner diagonal-preconditioned SPAM step, and other published updates. Expected line angles include 5.76818° in the singular example and 5.41384° for full SPAM with the fitted coefficients.

## Repeat the timing experiments

Use a fresh timing directory. Both original timing drivers read the archived selector freeze, recreate the public development suite, warm up the solvers and write new machine-specific timing reports. The historical timing files are retained under results/campaign-v3. Windows and Linux are supported by the original bounded timing workers.

```sh
python -c "from pathlib import Path; from shutil import copy2; p=Path('timing'); p.mkdir(); [copy2(Path('results/campaign-v3')/n,p/n) for n in ('frozen.json','commitment.json')]"
python v3/custodian/timing_public.py timing
python v3/custodian/public_budget_control.py timing
```

Numerical work and the timing protocol should agree. Hardware, BLAS, process scheduling and warm-up affect the wall times. The original and manuscript-repeat timing records are both included. The historical memory reading describes the full scoring process.

## Rebuild the paper and figure

The editable manuscript is manuscript/paper.template.html. The print-ready HTML embeds its vector plot and can also be opened directly. To regenerate from fresh results:

```sh
python manuscript/reproduce.py --output manuscript/replay
python -m pip install matplotlib==3.11.2 weasyprint==68.1
python manuscript/render.py
```

WeasyPrint also needs its operating-system text-layout libraries and fonts. Rendering was checked on Windows using the Anaconda environment. The replay itself does not depend on publishing tools. Platform font substitution can alter pagination. The manuscript records the measured historical and manuscript-repeat timing summaries in the prose.

## Optional regeneration of molecular integrals

The released NPZs contain the matrices, active-space integrals, orbitals and metadata needed for the reported replay. For an independent reconstruction from geometries, use the generator and pinned Linux/PySCF environment described in v3/custodian/README.md. In a separate fresh extraction, reserve the shipped sealed directory as a comparison copy by renaming it before invoking the generator. The generator creates a new sealed directory and refuses to replace an existing one. Compare eigenvalues and symmetry diagnostics against the shipped reference. Archive hashes identify the supplied bytes and may vary with serialization or numerical libraries.

## Provenance

The original selection protocol is v3/PREDECLARATION.md. The original score, commitment, freeze, timing logs and decision records are in results/campaign-v3. The two numerical checks added for the priority review are in literature/. The manuscript uses no invented author list or institutional attribution. Manuscript drafting and the internal mathematical second reading used AI assistance. No external expert certification of priority or independent experimental replication is claimed. SHA256SUMS lists the byte digest of each packaged file other than the checksum list itself.

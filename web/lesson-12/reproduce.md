# Reproduce Session 12

Choose the calculation that matches the question. The classroom lab takes the electronic energies as input and reconstructs the published comparisons. The research replay also checks the interval certificates. Recomputing the electronic energies themselves adds an electronic-structure package.

## 1. Run the classroom lab without installing packages

Download [lab.py](lab.py) and the [compact input](evidence/lab-data.json). Put the input in a folder named **evidence** beside the script. From the folder containing the script, run the following with Python 3.10 or newer.

~~~text
python lab.py
python lab.py --sites 16
python lab.py --sites 229
~~~

The default 32-site run gives the following values. Times in the final five rows come from the recorded experiment on one local CPU.

~~~text
H2, 32 sites: fixed shared rank >= 38,982,644
Sorted shared rank = 33
Methane, 20 held geometries: maximum error (microhartree)
  symmetry fit 0.0164783; radial fit 219.7253953
Field curves, 1,024 queries: stored audited time (ms), Weyl / overlap
  clf      42.99 /   42.86 = 1.003
  h3rad    77.38 /   58.89 = 1.314
  heh      11.69 /   11.79 = 0.992
  h4sq     37.22 /   14.12 = 2.636
  h2ob    246.64 /  248.75 = 0.992
~~~

**Where the checks come from.** The rank routine groups degenerate product probabilities into binomial shells and counts until it has captured sufficient mass. Integer fractions prevent rounding near a shell boundary. A separate bound on the Gram matrix of sorted products determines whether discarding a single direction already exceeds the permitted error. At 16 sites it gives exactly 17 sorted directions. At 229 sites these conservative bounds allow 229 or 230. That change tells you where this particular finite-size proof stops deciding the exact rank.

The methane routine takes the mean and difference of two anchor energies at each nonzero training radius. The mean isolates the angle-independent terms; the difference determines the term that changes sign with the bond distortion. It compares its predictions with all 20 held full-CI energies and the independently archived linear-solve predictions. The two fits use the same five training energies. Each field ratio divides the recorded Weyl time by the endpoint-overlap time at the same continuous accuracy. Values above one favor the endpoint method in that comparison. The three near-unit ratios have measured timing envelopes crossing one.

## 2. Rebuild the compact input and figures

Download [Source_and_Data.zip](evidence/Source_and_Data.zip). From the folder containing lab.py, adjust the archive path to match your download.

~~~text
python lab.py --archive evidence/Source_and_Data.zip
python lab.py --archive evidence/Source_and_Data.zip --export-data evidence/lab-data.json
~~~

The lab reads three members of the included **discovery/** snapshot: **universal/limits/sorting.json**, **transfer/methane_example/results.json**, and **universal/solver/verified_cost.json**. Its conservative spectral constants are documented in the supporting proofs. The compact JSON is a deterministic projection of these records. The following SHA-256 digests identify the released files. The archive's own **MANIFEST.sha256** lists individual members.

~~~text
56ae2a5ae62252cac37a1c2a4c561e18377ae1c70f6f0e13eeaa195f6c9146f7  lab-data.json
16101f65d049b1c743ad8a2d40535ca57a9c879fa43565b0ec75325a1e49be35  Source_and_Data.zip
~~~

Extract the archive. From its top level, reproduce the paper figures with NumPy and Matplotlib.

~~~text
python paper/figures/plot_figures.py --data-root discovery --out regenerated-figures
python paper/verify_manuscript.py discovery
~~~

The source file **paper/figures/captions.md** maps each panel to its raw fields and transformations. For the field figure, whiskers combine observed extrema of separately measured timing components and describe run variability. [Underlying plot values](evidence/plot_data.json)

## 3. Replay the research checks

The snapshot is at Git revision **38d93c2e737af3ae6abdf83a805d818527fa8153**. The sorted-rank improvement to exactly 33 is derived in **paper/rank_si.md**, prepared after that snapshot. The original environment used Python 3.12.13, NumPy 2.5.1, SciPy 1.18.0 and PySCF 2.15.1 for electronic reference regeneration. Run these commands from the extracted **discovery/** directory. Consult each study's README for additional dependencies and its platform-specific build options.

~~~text
python universal/alternate/rank_check.py
python universal/replay.py
python transfer/replay.py --certificates
python low_energy/reproduce.py verify
python transfer/methane_example/methane.py
~~~

The first checks small rational state spaces and the 32-site fixed-order lower bound. The second reconstructs the 13 field certificates on the stored molecular matrices. The third checks the moving-nuclei H₂ and HeH⁺ bond intervals and H₃⁺ distortion disk. The fourth reruns the earlier array comparisons. The final command uses PySCF to recompute the methane energies, including an independent eigensolver start at the largest-error geometry. It prints JSON. Timings can change with hardware and library versions; the research archive includes the reference values and the original raw timing samples.

## How to interpret agreement

The one-microhartree target compares electronic energies for a specified basis, sector and fixed nuclear geometry. The huge separation in the hydrogen-array theorem is a sufficient construction. The methane errors describe sampled distortions on one plane. The electric-field certificates cover their respective one-dimensional paths through stored binary64 Hamiltonians. Forces, spectra, basis convergence and costs for general molecules each require their own experiment.

The relevant precedents include the binary Gram matrix in quantum change-point discrimination, permutation-invariant polynomial fitting of molecular energy surfaces, and certified parameter-dependent eigenvalues. [Sentís et al.](https://doi.org/10.1103/PhysRevLett.117.150502) · [Xie and Bowman](https://doi.org/10.1021/ct9004917) · [Sirković and Kressner](https://doi.org/10.1137/15M1017181)

[Research article](evidence/Manuscript.pdf) · [Mathematical derivations](evidence/Supporting_Information.pdf) · [Master prompts](prompts.md)

## Rebuild the narrated lesson

The video production folder contains the scientific model, narration text, voice configuration, Manim scene, Remotion composition and assembly commands. Chapter boundaries and caption cues follow the measured narration. The course build serves the finished MP4. Re-rendering the lecture is a separate operation. [Editable production sources and instructions](https://github.com/ph7klw76/AIagentsinSTEM/tree/main/content/session-12/video) · [Published chapter and cue timings](media/chapters.json) · [English transcript](media/transcript.txt)

The revised film adds the finite lower-bound proof, the transfer tests and the prompt history. To reproduce the earlier cut, check out revision `75249583c2a049f75ff1757276555a702294dadb` and follow its production instructions. [Earlier film and source at the archived revision](https://github.com/ph7klw76/AIagentsinSTEM/tree/75249583c2a049f75ff1757276555a702294dadb/content/session-12/video)

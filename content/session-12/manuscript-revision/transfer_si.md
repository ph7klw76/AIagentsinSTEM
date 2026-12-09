## Shared electronic spaces in all-electron cc-pVTZ calculations

### Definition of the shared space and finite-sample criterion

For one composition, fix the nuclear ordering, atom-centered orbital labels, electron sector and a physical symmetry convention. Write $S(R)$ for the positive definite atomic-orbital overlap at geometry $R$. The columns of $S(R)^{-1/2}U$ define orthonormal orbitals, where $U$ is an orthogonal matrix held fixed within the chart. An electronic state computed in canonical orbitals at an anchor is rotated into this chart by the induced many-electron transformation. Thus a coefficient at two geometries refers to the same occupation label, even though its orbital functions move with the nuclei. For two electrons of a given spin the transformation on a pair of occupied orbitals is the exterior square of the one-particle rotation. The new molecule receives its own chart and independent anchor states.

Let $Q$ have orthonormal columns spanning the transformed anchor states. At each query the calculation evaluates new one- and two-electron integrals, includes the nuclear repulsion, and returns

$$
\widehat E(R)=\lambda_{\min}\!\left(Q^\dagger H(R)Q\right).
$$

One- and two-particle transition densities between the columns of $Q$ allow each projected matrix element to be obtained by contraction with these integrals [9, main text]. A control applies the full Hamiltonian directly to the same trial vectors. The two constructions represent the same Rayleigh–Ritz calculation in exact arithmetic. Variationality supplies a lower limit of zero on the energy error relative to the lowest eigenvalue in the selected sector. Its magnitude and the identity of the lowest singlet require further evidence. On a finite held set, successful projection with $m$ anchors exhibits a working space of dimension at most $m$ at the observed numerical precision. It leaves both the least possible dimension and the error between held points undetermined.

### Sorted-fragment dimension in a larger basis

Changing from STO-3G to cc-pVTZ leaves the number of sorted binary histograms at $n+1$. The overlap and energy bounds must be established in the new basis. In the notation of S1 let $s$ bound the modulus of the overlap of the two local rays, $\gamma$ lower-bound the decoupled gap in the full allowed charge sector, and $\eta$ upper-bound the total interaction norm uniformly over inputs. A sufficient finite test for the minimum sorted dimension to equal $n+1$ is

$$
2\eta\leq\epsilon
\quad\text{and}\quad
\gamma\,\frac{1-s}{(n+1)(1+s)}-2\eta>\epsilon .
$$

The first inequality makes the sorted product span sufficient. For a space of dimension at most $n$, S1 gives a lost squared projection weight of at least $(1-s)/[(n+1)(1+s)]$ for some product. Multiplying by the gap and allowing a shift of $\eta$ in each minimum gives the second inequality. Section S2 verifies these conditions, including charge stability, for the 32-site STO-3G example. The bonded cc-pVTZ tests below do not determine the array interaction bound.

### Electronic state, held geometries and accuracy

The three-electron He₂⁺ doublet calculation used all 28 spatial cc-pVTZ orbitals and 10,584 determinants at fixed spin projection. Five independent anchor vectors at bond lengths between 1.96 and 2.14 bohr gave a five-dimensional trial space by singular value decomposition. All 64 held bond lengths agreed with numerical FCI to below 0.001 µEh. At three further challenge distances of 1.82, 2.25 and 2.40 bohr the largest absolute error was 0.0247 µEh. A quartic fit to the same five anchor energies missed all three challenges and reached 153.89 µEh error. The comparison isolates a benefit of retaining electronic states on these three queries.

The separate four-electron experiment targeted the lowest singlet total energy with two alpha and two beta electrons in the full spherical cc-pVTZ orbital space. LiH supplied the development geometries. The first BeH⁺ and H₄ campaign contained 256 held geometries. At the exact H₄ square the symmetry library rotated its rectangular subgroup relative to the laboratory axes. At a side of 2.25 bohr the original training energy lay 73.171 mEh above the lowest singlet. The corrected procedure fixed the physical axes and charged an additional solve across all spatial irreducible representations at every exactly square training geometry. Its implementation and follow-up samples were locked before scoring. Four fresh panels replicated earlier domains and a fifth introduced He approaching the perpendicular bisector of H₂, a previously unseen composition.

Each confirmation panel used 60 stratified interior geometries and four exterior challenges, with one normalized coordinate extending 12–20% beyond the training half-width. A separate four-point qualification gate at 0.5 µEh controlled refinement. The held target was 1 µEh absolute total-energy error at every geometry. The counts below are unique anchor geometries used in the final span, exclusive of qualification solves. Thirty prespecified independent singlet solves with all spatial irreducible representations gave a maximum disagreement of $6.45\times10^{-12}$ Eh with the confirmation references. These are numerical root checks. The 64 geometries per panel are distinct samples and the three timing repetitions reuse the same samples.

| Domain | Center and half-width (bohr) | Anchors | Worst error (µEh) |
|:--|:--|--:|--:|
| BeH⁺, equilibrium | Bond 2.48 ± 0.08 | 3 | 0.00260 |
| BeH⁺, stretched | Bond 3.80 ± 0.10 | 3 | 0.00061 |
| H₄, rectangle | Sides 1.45 ± 0.05 and 2.80 ± 0.10 | 9 | 0.00442 |
| H₄, near square | Each side 2.25 ± 0.08, varied independently | 6 | 0.19504 |
| He + H₂ | Bond 1.42 ± 0.07, He–midpoint 3.15 ± 0.16 | 9 | 0.01220 |

Errors are rounded upward. All 320 predictions used the qualified electronic space. Restricted CCSD and CCSD(T) each missed 1 µEh at the first held geometry in all five panels. Their screens stopped at the first miss.

### Computational cost and reproducibility

Each row below covers 64 queries on one CPU thread. Values are medians of three measured component totals in seconds. Each candidate paid the full costs of its own anchors, qualification, failed refinement stages, construction and queries. The reference used for scoring every output is a separate evaluation expense. The direct comparator uses an optimized full-space Hamiltonian action specialized to two electrons of each spin, with warm reuse along the prescribed query order.

| Domain | Projection (s) | Direct FCI (s) | Fastest other qualifying method (s) |
|:--|--:|--:|:--|
| BeH⁺, equilibrium | 12.59 | 70.73 | Two-level Hartree–Fock fit, 8.61 |
| BeH⁺, stretched | 12.87 | 68.95 | Electronic-slope Hermite fit, 9.27 |
| H₄, rectangle | 44.01 | 147.53 | Two-level Hartree–Fock fit, 34.82 |
| H₄, near square | 98.55 | 163.45 | Same-space Hamiltonian action, 122.18 |
| He + H₂ | 16.34 | 51.39 | Energy polynomial, 14.36 |

Direct FCI was fastest for one query on all five panels. At 64 queries, the median of the three paired ratios of direct time to projection time ranged from 1.70 to 5.62 across the panels. Projection won each of the 15 paired comparisons against direct FCI. One additional empty-directory launch per panel timed interpreter startup, imports, training, checkpoint I/O, all 64 predictions and exit. Compared with the corresponding first direct-worker launch, these whole-process ratios ranged from 1.58 to 6.49. On near-square H₄ the independent launch took 103.99 s for projection, 121.69 s for the same-space action control and 164.06 s for direct FCI. The records price sampled local workloads on the stated host. Performance for larger electron counts, complete-basis accuracy and continuum guarantees require separate tests.

The [He₂⁺ archive](https://raw.githubusercontent.com/ph7klw76/AIagentsinSTEM/664c030bb8b128af4792da337286ffce4cd3a08d/web/lesson-12/evidence/Triple_Zeta_Benchmark.zip) includes anchor, held and challenge data. The [four-electron archive](https://raw.githubusercontent.com/ph7klw76/AIagentsinSTEM/664c030bb8b128af4792da337286ffce4cd3a08d/web/lesson-12/evidence/Four_Electron_Transfer.zip) includes frozen inputs, failure records, timings and scoring scripts. REPRODUCE.md describes recalculation and deployment.json records whole-process observations. The [revision guide](https://github.com/ph7klw76/AIagentsinSTEM/tree/main/content/session-12/manuscript-revision) gives checksums, the figure program and build commands.

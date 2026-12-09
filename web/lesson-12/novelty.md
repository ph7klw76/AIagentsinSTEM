# What is novel in Session 12?

**The main contribution is a theorem about the cost of reusing one electronic state space across many molecular geometries.** For a specified family of weakly interacting fragments, we prove that changing how the calculation labels the orbitals changes the required dimension from exponential to polynomial in the number of fragments, at the same guaranteed total-energy accuracy. We give both an upper bound (a space that works) and a lower bound (the size below which some geometry must fail). [Research article, §§2–3](evidence/Manuscript.pdf) · [Proofs, SI §§S1–S2](evidence/Supporting_Information.pdf)

## Why “exactly 33” matters

Imagine 32 hydrogen molecules, each with a short or a stretched bond. There are 33 possible counts of stretched bonds, from zero to 32. Sorting the orbital blocks by bond type gives one reference product state per count. The nuclei stay in place, and the calculation must carry every interaction along with the relabeling. Counting the 33 possibilities shows how to construct a shared space. It leaves an important question open: could clever combinations of just 32 directions still achieve the same accuracy?

| How the calculation labels the orbitals | What the proof establishes for 32 H₂ molecules |
|---|---|
| Keep every site in its original position in the list | **At least 38,982,644** shared directions are necessary. |
| Sort the orbital blocks according to the observed bond types | **Exactly 33** shared directions are necessary and sufficient. |

The lower bound answers the question. The sorted states overlap, so they could in principle be compressed further at some loss of accuracy. The proof bounds the amount of the ground states that **any** 32-dimensional space would miss. The energy gap converts that loss into an energy error exceeding the target on at least one geometry. The error target in both rows is one microhartree (1 µEh) in **total** ground energy for **every** allowed geometry. [Finite calculation and replay instructions](reproduce.md)

## What generalizes, and where the physics enters

For a fixed catalogue of distinct fragment states, the leading exponent in a fixed orbital order is determined by the maximum entropy of their local mixtures. If every site admits the same fixed number of bond types, sorting reduces the optimal dimension to the order of the number of distinct count patterns. For two types, this count is the number of fragments plus one. The finite proof above also determines the exact minimum at the stated example size.

The theorem requires independent local choices, a stable allocation of electrons among fragments, a positive excitation gap, and sufficiently small **total** coupling at the chosen tolerance. The concrete example uses STO-3G, H₂ bonds of 1.40 or 5.00 bohr, and a sufficient interfragment spacing exceeding 10²⁴ bohr at 32 sites. In that extremely dilute regime, summing isolated fragment energies already meets the target cheaply. The dimension theorem quantifies the cost of maintaining one reusable electronic space. Faster solution of general bonded molecules remains an open problem. [Physical assumptions and charge-transfer counterexample](evidence/Supporting_Information.pdf)

## What earlier work had established

Quantum source coding linked entropy to compression. Molecular eigenvector continuation reused electronic states across geometries. Quantum change-point theory used the same matrix of pairwise overlaps that appears in our sorted binary proof. The **candidate novelty** is connecting these ingredients to a worst-geometry variational energy guarantee, proving necessary and sufficient dimension bounds under a specified relabeling, and verifying a molecular class that meets the hypotheses. Priority for this combined result remains open to independent literature review. [Schumacher, quantum coding](https://doi.org/10.1103/PhysRevA.51.2738) · [Rath and Booth, molecular wave-function interpolation](https://doi.org/10.1038/s41467-025-57134-9) · [Sentís et al., quantum change points](https://doi.org/10.1103/PhysRevLett.117.150502)

## The other Session 12 contributions

- **Methane illustrates symmetry transfer.** Five electronic energies predicted 20 additional distortions on one symmetry plane with a maximum error of 0.01648 µEh. A conventional invariant polynomial with the same terms gives the identical fit. The example shows which information the angular coordinate carries. [Methane results](evidence/Manuscript.pdf) · [Prior invariant-polynomial method](https://doi.org/10.1021/ct9004917)
- **Electric fields give a separate certification result.** At 1,024 queries, the audited endpoint method took about 59 versus 77 ms for the H₃ radical and 14 versus 37 ms for stretched H₄ against the orbital-range Weyl control, with a continuous energy guarantee for both. Three other systems had overlapping timing ranges. Conventional point predictors were faster on all five when pointwise accuracy sufficed. [Benchmarks and reproduction](reproduce.md) · [Prior work on certified parametric eigenproblems](https://doi.org/10.1137/15M1017181)
- **The research organization makes the claims auditable.** The original brief, frozen comparisons, failed tests and reviewer revisions let another group reconstruct the decisions. Whether these roles outperform other ways to organize research remains untested. [Discovery prompts](discovery-prompts.md) · [Roles and handoffs](organization.md) · [Internal review](evidence/Review_and_Revisions.pdf)

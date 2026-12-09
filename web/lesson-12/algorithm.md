# A programmer’s guide to the shared-basis algorithm

The input is a **family** of molecular geometries. The output is a bound on the dimension of one electronic trial space that reaches the energy target on **every** member of that family. The same code reports two answers because it compares two ways of identifying electronic coordinates across geometries. Here each of the `n` sites can independently contain a short or stretched H₂ molecule.

## Follow the decisions

```mermaid
flowchart TD
    input["Input: independent short/long H₂ choices, n sites, error ε"]
    guard{"Uniform molecular certificate passes?"}
    stop["Abstain. Record the failed or unverified premise."]
    loss["Compute allowed projection loss δ = (ε + 2η)/γ"]
    fixed["Fixed chart: accumulate binary shell weights to 1 − δ"]
    fixedout["Return a necessary rank lower bound"]
    sort["Sorted chart: permute all orbital blocks and Hamiltonian terms"]
    span["N = n + 1 histogram products give a span of rank at most N"]
    test{"Does κ exceed Nδ?"}
    exact["Yes: sorted rank is exactly N"]
    interval["No: report certified lower and upper bounds"]
    input --> guard
    guard -->|No or unknown| stop
    guard -->|Yes| loss
    loss --> fixed --> fixedout
    loss --> sort --> span --> test
    test -->|Strict inequality holds| exact
    test -->|Otherwise| interval
```

[Open the full-size accessible diagram](algorithm.svg) · [Download the editable Mermaid source](algorithm.mmd)

Read the diagram from top to bottom. First establish the physical premises for the specified family. Only then do the fixed-order and sorted-order rank calculations. The last decision tests whether a particular finite-size lower bound meets a constructive upper bound.

## Contract for the physical input

| Input | What the implementation needs |
|---|---|
| Geometry catalogue and chart | Two distinct normalized local ground states, expressed in the same orbital coefficient coordinates. Each site offers both choices independently. Charge, spin sector, finite basis and units are fixed for each declared problem. |
| Decoupled reference | For every word of choices, the product of its fragment states is the unique ground state of `H₀` in the full target electron sector. Include possible electron transfers when checking this assertion. |
| Excitations and width | A uniform lower bound γ on the energy to excite the decoupled system. The entropy-rate assertion also assumes a spectral width growing at most linearly with `n` and fixed margins as `n` grows. |
| Coupling and target | A uniform upper bound η on the operator norm of `H − H₀`, in hartree. The requested absolute total error ε obeys `2η < ε` and `ε + 2η < γ`. |
| State overlap | For local short/long rays, `s = abs(inner(short, long))`. Use a certified upper endpoint below 1 and appropriate conservative rounding. |

The lab uses the archived molecular certificate for the specific dilute H₂ family. Entering `--sites 32` changes the arithmetic size parameter; it does not compute a new gap or validate a new molecular geometry. For a different molecule, build and check new bounds. If charge stability, a gap, or the small-coupling margin is unknown, return an abstention identifying that premise. For example, H₂ at 5 bohr with HeH⁺ at 4 bohr favors a different charge distribution even in the separated-fragment limit. [Supporting information, S1–S2](evidence/Supporting_Information.pdf)

## Pseudocode

The first part works with molecular data prepared and checked outside the small classroom lab. The section after `delta` mirrors the binary rank calculation in [lab.py](lab.py). Use exact fractions or outward-rounded arithmetic for the ceiling, floor, and strict comparison.

```text
certify_binary_ranks(family, n, eps):
    check n is a positive integer and eps is a positive energy
    proof = verify_family_certificate(family, n)    # includes the charge test
    if proof.missing_or_failed:
        return ABSTAIN(proof.reason)
    gamma, eta, s_hi = proof.gap_lower, proof.coupling_upper, proof.overlap_upper
    if not (0 <= s_hi < 1 and 2*eta < eps and eps + 2*eta < gamma):
        return ABSTAIN("overlap, coupling or gap margin failed")

    delta = (eps + 2*eta) / gamma
    b = conservative_lower_bound_of((1 - s_hi) / 2)
    a = 1 - b
    remaining, fixed_lower = 1 - delta, 0
    for j in 0..n:
        copies = binomial(n, j)
        weight = a**(n-j) * b**j
        if weight == 0: continue
        take = min(copies, ceil(remaining / weight))
        fixed_lower += take
        remaining -= take * weight
        if remaining <= 0: break

    N = n + 1
    kappa = (1 - s_hi) / (1 + s_hi)
    sorted_lower = max(1, N - floor(N * delta / kappa))
    if N * delta < kappa:
        return fixed_lower, EXACT_SORTED_RANK(N)
    return fixed_lower, SORTED_RANK_INTERVAL(sorted_lower, N)
```

**Why sum shell weights?** In an electronic basis made from the normalized sum and difference of the two local states, the equal mixture of short and long has eigenvalues `a = (1+s)/2` and `b = (1−s)/2`. In the equal mixture over every word, a basis direction with `j` difference factors has weight `aⁿ⁻ʲ bʲ`. There are `binomial(n,j)` such directions. A space successful on every input must capture at least `1−δ` of the mixture on average, where `δ = (ε+2η)/γ`. Taking the largest weights first gives a necessary fixed-order rank. Rounding `b` downward makes the weights more concentrated, which preserves a conservative lower bound. This fixed-order count is a lower bound on the energy-constrained rank even though the projection-mass calculation for exact inputs is sharp.

**Where does the exponent come from?** For exact local overlap, the binary entropy `C = −a log₂(a) − b log₂(b)` is the limiting number of bits per site in the logarithm of the optimal fixed-order dimension. For the H₂ example, `C ≈ 0.426886`. Under the uniform assumptions, `log₂(r_fixed)/n → C`. The finite result at 32 sites uses the shell calculation above. Simply rounding `2^(32C)` would ignore the specified error threshold and finite-size correction.

**Why the sorted rank test works.** There are `N = n + 1` possible counts of long bonds. The product vectors for the counts span a space that suffices for every input in sorted coordinates. The overlap of the sorted products for counts `i` and `j` is `s^abs(i−j)` after choosing local phases. These overlaps form a Gram matrix. Its smallest eigenvalue is at least `κ = (1−s)/(1+s)`. Dropping even one direction therefore costs at least `κ/N` in mean missing weight. If `κ/N > δ`, every direction is needed. If the test is inconclusive, the interval in the pseudocode is the justified result. The Gram matrix itself has a prior application to quantum change-point discrimination. [Derivation in S1](evidence/Supporting_Information.pdf) · [Sentís et al.](https://doi.org/10.1103/PhysRevLett.117.150502)

## Trace one geometry through the coordinate transformation

Take `x = [short, long, long, short]`. Stable sorting produces `π = [1, 4, 2, 3]` in one-based site indices. The sorted reference state is `short ⊗ short ⊗ long ⊗ long`. The two long sites give histogram index 2. This index identifies a reference product. A different geometry with index 2 can have different interaction integrals.

```text
perm = stable_argsort(geometry.bond_labels)
orb = expand_to_all_orbitals_in_each_site_block(perm)
one_new[i,j]     = one_old[orb[i], orb[j]]
two_new[i,j,k,l] = two_old[orb[i], orb[j], orb[k], orb[l]]
H_new = assemble_in_the_new_fermion_occupation_order(one_new, two_new, E_nuc)
```

If reindexing determinant coefficients directly, include the sign from restoring canonical fermion creation-operator order. Equivalently the entire matrix in the sorted chart is `U H U†` for the induced coordinate unitary `U`. The nuclear scalar energy travels with its geometry. Ritz minimization in the chosen span uses this geometry-specific Hamiltonian. Sorting only the printed bond labels would leave the old electronic matrix attached to the wrong coordinates.

## Trace the certificate at 32 sites

The published short and stretched H₂ bond lengths are 1.40 and 5.00 bohr. The sufficient **intermolecular spacing** used in this construction is `10¹⁵ × 32⁶ ≈ 1.074 × 10²⁴` bohr. The following numbers concern the complete fixed-nuclei energy in STO-3G.

| Step | Inputs or intermediate values | Result |
|---|---|---|
| Check margins | ε = 0.000001 Eh, η ≤ 0.00000004 Eh, γ ≥ 0.00260 Eh | δ ≤ 0.000415384616. The necessary captured mass is at least 0.99958461538. |
| Sum fixed shells | Conservative `b = 0.08715037`. Shells 0–8 contain 15,033,173 directions and mass 0.998731708448. | Add 23,949,471 of the 28,048,800 directions in shell 9. **Fixed rank ≥ 38,982,644.** |
| Test the sorted space | `s ≤ 0.825699245` gives `κ ≥ 0.0954706836` and `κ/33 ≥ 0.0028930510`. | Losing one direction exceeds the allowed loss. **Sorted rank = 33.** |
| Exercise the other branch | At `n = 229` with the corresponding sufficient spacing, the conservative value of `Nδ/κ` is about 1.00071. | The check gives **229 ≤ sorted rank ≤ 230**. Both are consistent with this bound. |

Run `python lab.py --sites 32` and `python lab.py --sites 229` to exercise both outcomes. The classroom script needs the accompanying `evidence/lab-data.json`; the reproduction guide includes the stronger archive-backed replay. [Reproduction instructions](reproduce.md) · [Plotted measurements](evidence/plot_data.json) · [Research archive](evidence/Source_and_Data.zip)

## Computational interpretation

For a fixed alphabet of `k` letters, count vectors number `binomial(n+k−1,k−1)`. The full theorem gives the sorted shared dimension this order of growth under its premises. The binary Gram test above is a separate finite refinement. Processing the geometry labels can use a linear scan for fixed `k`. The binary shell loop visits at most `n+1` shells and uses exact numbers whose bit lengths grow; even a linear loop count does not measure bit cost. Materializing the Hamiltonian or building and solving a projected electronic problem has its own cost. In the proof’s dilute regime a sum of isolated fragment energies already meets the scalar energy tolerance, and one input-specific product vector gives a valid variational trial. A dimension separation alone cannot establish an end-to-end solver speedup.

The methane invariant fit and the electric-field interval certificate solve different problems. Neither uses this binary sorting program. The [article](evidence/Manuscript.pdf) gives their separate assumptions, baselines, and outcomes.

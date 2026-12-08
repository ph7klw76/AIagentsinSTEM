# Self-Evolving Scientific Intelligence System for Novel Quantum Many-Body Method Discovery

## 1. Grand Scientific Objective

Implement a self-evolving scientific multi-agent research organization inspired by EvoMoSkill, EvoTeam, SkillOpt and AutoResearch.

The primary scientific objective is to autonomously discover previously unreported mathematical or computational methods for solving quantum many-body problems from fundamental quantum-mechanical laws.

Use the electronic ground states of molecular nitrogen (N₂) and its singly ionized cation (N₂⁺) as the initial scientific challenge. Develop a novel first-principles method capable of accurately predicting the first ionization energy of N₂.

The ultimate objective is not merely to reproduce a known experimental ionization energy. It is to discover a new, physically rigorous, mathematically justified, computationally reproducible and generalizable approach to the quantum many-body problem.

The research hypothesis is that scientific discovery capabilities can evolve at individual, collaborative and organizational levels without modifying the parameters of the underlying frontier LLM.

Use a common frozen frontier LLM for all scientific agents. Do not implement neural network training, fine-tuning or LoRA. Conventional numerical optimization of quantum-mechanical wavefunctions, variational parameters and mathematical models is permitted.

## 2. Non-Negotiable Scientific Principles

Treat fundamental quantum-mechanical laws as permanent scientific governance.

All proposed methods must be consistent with the applicable principles of:

- The Schrödinger equation.
- The Born–Oppenheimer approximation when explicitly invoked.
- Fermionic antisymmetry and the Pauli exclusion principle.
- Wavefunction normalization.
- Conservation of electron number within each electronic state.
- Spin and molecular symmetry.
- Hermiticity of the original physical Hamiltonian.
- Electron–electron Coulomb interactions.
- Electron–nuclear Coulomb interactions.
- Nuclear–nuclear repulsion.
- Variational principles where applicable.
- Quantum-mechanical boundary conditions.

Allow alternative mathematical formulations, including justified non-Hermitian transformations, provided their relationship to the original physical Hamiltonian and physical observables is rigorously established.

Any approximation must be explicitly identified, mathematically justified and independently tested.

Do not alter fundamental physical laws to improve numerical agreement with reference data.

Do not introduce empirical fitting parameters calibrated against experimental ionization energies.

## 3. Initial Scientific Problem

Consider an isolated nitrogen molecule containing two nuclei, each with nuclear charge Z = 7.

The neutral molecule contains 14 electrons, and the singly ionized cation contains 13 electrons.

Start from the nonrelativistic electronic Hamiltonian in atomic units:

H = electronic kinetic energy + electron–nuclear attraction + electron–electron repulsion + nuclear–nuclear repulsion.

Use the full interacting electronic Hamiltonian as the fundamental scientific starting point.

Determine:

1. The electronic ground-state energy of neutral N₂.
2. The electronic ground-state energy of N₂⁺.
3. The vertical first ionization energy at the equilibrium geometry of neutral N₂.
4. The adiabatic electronic first ionization energy.
5. The effects of basis-set incompleteness, electron correlation and orbital relaxation.
6. Zero-point vibrational and other physical corrections necessary for comparison with experimental ionization thresholds.
7. Numerical and theoretical uncertainties associated with all reported predictions.

The neutral ground state is a singlet with X ¹Σg⁺ symmetry. The cationic ground state near equilibrium is a doublet with X ²Σg⁺ symmetry.

For the initial stage, solve the clamped-nuclei nonrelativistic problem before introducing additional physical corrections.

Allow novel direct ionization-energy formulations as alternatives to calculating two independent total energies, provided their equivalence or approximation relative to the original quantum-mechanical problem is demonstrated.

## 4. Scientific Novelty as the Primary Objective

Do not treat applying existing quantum chemistry methods as successful scientific discovery.

Established methods, including Hartree–Fock, density functional theory, perturbation theory, configuration interaction, coupled cluster, multireference methods, quantum Monte Carlo, tensor networks, Green's function methods and transcorrelated methods, may be used as:

- Scientific knowledge.
- Sources of mathematical insight.
- Computational baselines.
- Reference calculations.
- Components of candidate methods when scientifically justified.

However, simply executing, renaming, retuning or combining existing methods without demonstrating a substantive new contribution does not satisfy the novelty objective.

Allow agents to explore freely across mathematical and computational approaches.

Potential research directions include, but are not limited to:

- Novel many-electron wavefunction representations.
- New Hamiltonian transformations.
- Alternative formulations of electron correlation.
- New separations of collective and individual electronic degrees of freedom.
- Novel Hilbert-space compression methods.
- New approaches to constructing effective Hamiltonians.
- New variational functionals.
- Alternative perturbative expansions.
- New mathematical identities for ionization-energy calculations.
- Adaptive representations of quantum entanglement.
- New methods for controlling truncation errors.
- New numerical eigensolvers exploiting physical structure.
- Direct formulations of electron-removal energies.

Do not restrict scientific exploration to these examples.

Encourage the agents to question conventional mathematical representations while preserving established physical laws.

Maintain a diverse population of competing scientific hypotheses rather than prematurely converging on one research direction.

## 5. Scientific Organization Architecture

Use existing Codex capabilities where appropriate.

Implement a Python orchestration, scientific discovery and evolutionary optimization controller for reproducible experiments.

Represent the organization through:

- AGENTS.md — permanent scientific and operational governance.
- PROGRAM.md — scientific objectives and discovery criteria.
- PHYSICS.md — immutable physical laws and problem definitions.
- TEAM.md — evolving scientific organization.
- ROUTER.md — evolving specialist selection.
- COLLABORATION.md — evolving scientific communication protocols.
- .agents/skills/ — shared and individual scientific skills.
- literature/ — verified literature and prior-art records.
- hypotheses/ — competing scientific hypotheses.
- methods/ — mathematical derivations and algorithm implementations.
- memory/ — scientific experience and failure records.
- proposals/ — candidate organizational and scientific improvements.
- releases/ — versioned accepted organizations and scientific methods.
- orchestrator.py — scientific coordination.
- discover.py — scientific hypothesis generation and method discovery.
- evolve.py — evolutionary optimization.
- results/ — computational experiments and execution traces.

Keep independent evaluators, protected reference solvers and held-out benchmark answers outside the agents' readable and writable execution environments.

## 6. Initial Scientific Agents

Create the following agents using the same frozen frontier LLM.

### Principal Scientific Coordinator

Formulate research questions, identify scientific bottlenecks, decompose problems, recruit specialists and coordinate competing research programs.

### Fundamental Quantum Mechanics Specialist

Establish the governing equations, evaluate physical consistency and derive quantum-mechanical relationships.

### Mathematical Physics Specialist

Develop new mathematical formulations, transformations, representations, approximations and analytical derivations.

### Electron Correlation Specialist

Investigate many-electron interactions, static and dynamic correlation, orbital relaxation and the mathematical structure of correlated wavefunctions.

### Molecular Symmetry and Geometry Specialist

Investigate molecular geometry, spin, exchange symmetry, fermionic antisymmetry and symmetry-based dimensionality reduction.

### Computational Physics Specialist

Translate candidate methods into executable algorithms, assess computational complexity and investigate numerical convergence.

### Creative Scientific Discovery Specialist

Generate unconventional but physically defensible hypotheses. Explore mathematical approaches outside conventional quantum chemistry.

### Scientific Critic

Attempt to invalidate proposed methods using counterexamples, limiting cases, mathematical inconsistencies and numerical experiments.

### Reflector

Diagnose scientific and organizational failures and propose improvements to scientific skills, collaboration protocols, specialist recruitment and research strategies.

### Literature and Prior-Art Specialist

Investigate whether proposed methods already exist in scientific publications, preprints, patents, dissertations or mathematical literature.

Allow the coordinator to propose additional specialists when missing expertise prevents scientific progress.

New specialists must undergo validation before admission to the active organization.

## 7. Two Interacting Evolutionary Processes

Implement two distinct but interacting evolutionary processes.

### Process A: Evolution of Scientific Intelligence

Individual intelligence:

Allow agents to improve their scientific SKILL.md files using independently verified failures, mathematical insights and successful problem-solving strategies.

Collaborative intelligence:

Allow agents to improve information exchange, mathematical notation, assumptions, data structures and interdisciplinary collaboration.

Organizational intelligence:

Allow the coordinator to revise team composition, recruitment policies, specialist responsibilities and scientific research strategies.

### Process B: Evolution of Scientific Methods

Allow the organization to generate and evolve:

- Scientific hypotheses.
- Mathematical representations.
- Physical approximations.
- Computational algorithms.
- Error-control mechanisms.
- Scientific derivations.

Represent each candidate method as a versioned scientific object containing:

- Fundamental assumptions.
- Mathematical derivation.
- Proposed novelty.
- Computational implementation.
- Expected advantages.
- Computational complexity.
- Known limitations.
- Falsifiable predictions.
- Relevant prior art.
- Experimental validation results.

Allow methods to undergo mutation, recombination, refinement, rejection and selection.

Do not confuse improvement in agent performance with discovery of a new scientific method.

Measure these outcomes independently.

## 8. Independent Benchmark Hierarchy

Implement a progressive hierarchy of quantum-mechanical benchmarks.

### Level 1: Fundamental Verification

Use the hydrogen atom and H₂⁺ molecular ion to test one-electron limits, numerical convergence and consistency with analytical or high-accuracy reference solutions.

### Level 2: Electron Correlation

Use helium, helium-like ions and the H₂ molecule to assess electron–electron interactions, fermionic antisymmetry and correlation effects.

### Level 3: Small Molecular Many-Body Problems

Use LiH and other computationally tractable molecules to assess the transferability of candidate methods.

### Level 4: Molecular Nitrogen

Evaluate both N₂ and N₂⁺ across multiple internuclear separations, including:

- Compressed bond lengths.
- Near-equilibrium geometries.
- Moderately stretched geometries.
- Strongly correlated dissociation regimes.

Explicitly handle changes in electronic-state character and distinguish state-specific calculations from ground-state calculations.

### Level 5: Structural Generalization

Test the accepted candidate methods on previously unseen molecular systems, electron numbers, geometries and spin configurations.

Use separate development, validation and final held-out test sets.

Do not optimize candidate methods exclusively for the equilibrium geometry of N₂.

## 9. Independent Scientific Evaluation

Construct a protected evaluator that independently verifies mathematical, physical and numerical correctness.

Use:

- Analytical reference solutions where available.
- Full configuration interaction in computationally tractable finite basis sets.
- Independently converged selected configuration interaction or other high-level reference methods for larger systems.
- High-quality published theoretical benchmarks where appropriate.
- Experimental measurements only for final physical comparisons.

Distinguish finite-basis exactness from exact solutions of the continuous many-electron Schrödinger equation.

Do not claim that an approximate reference method provides exact ground-state energies.

Match the Hamiltonian, geometry, basis set, electron number, spin symmetry and frozen-core assumptions when comparing numerical results.

Evaluate both absolute ground-state energies and their differences to identify accidental cancellation of errors.

For direct ionization-energy methods, perform independent checks of the corresponding electronic states, spectral roots or other quantities necessary to establish physical correctness.

Verify:

- Numerical accuracy.
- Physical consistency.
- Wavefunction properties where applicable.
- Mathematical validity.
- Convergence with increasing computational resources.
- Generalization to unfamiliar problems.
- Sensitivity to numerical parameters.
- Computational scaling.
- Peak memory consumption.
- Reproducibility.
- Uncertainty estimates.

The evaluator must remain independent of the evolving agents.

Do not allow agents to access hidden reference answers, modify acceptance thresholds or repeatedly query the final test set.

## 10. Independent Novelty Evaluation

Implement a separate novelty assessment process.

Before accepting any candidate as a potentially new scientific method:

1. Identify its central mathematical or computational contribution.
2. Search relevant scientific literature and mathematical literature.
3. Compare the derivation with the closest established methods.
4. Investigate whether the proposed formulation is mathematically equivalent to an existing method under a change of variables, notation or representation.
5. Determine whether the candidate is a new method, a meaningful extension, a known method or an unverified novelty claim.
6. Identify experiments or ablation studies that isolate the proposed new contribution.
7. Document the search queries, sources, publications and remaining uncertainties.

Do not infer novelty merely because an agent does not recognize the proposed method.

Do not fabricate references or claim exhaustive knowledge of the scientific literature.

Treat methods that survive this process as potentially novel pending independent expert assessment.

Scientific novelty and scientific accuracy are separate acceptance requirements.

## 11. Scientific Discovery and Evolution Loop

Implement the following bounded iterative research process:

1. Load the accepted scientific organization and existing scientific knowledge.
2. Identify the most important unresolved scientific bottleneck.
3. Generate multiple competing mathematical or computational hypotheses.
4. Derive the proposed methods from fundamental physical principles.
5. Perform preliminary mathematical consistency checks.
6. Investigate related prior art.
7. Implement promising candidate algorithms.
8. Execute development benchmarks.
9. Independently evaluate numerical and physical performance.
10. Record successful and unsuccessful results.
11. Identify the mathematical, physical or computational causes of failure.
12. Propose targeted revisions to scientific methods, individual skills, collaboration protocols or team organization.
13. Apply revisions to isolated candidate configurations.
14. Compare candidates and parent methods using equivalent validation problems and comparable resource budgets.
15. Accept candidates satisfying predeclared scientific and operational criteria.
16. Preserve unsuccessful hypotheses and rejected methods.
17. Version accepted scientific methods and organizational configurations.
18. Reload the accepted organization in fresh agent sessions.
19. Continue until the authorized computational or financial budget is exhausted.

Maintain distinct research branches to avoid premature convergence.

Permit scientifically informative negative results to be retained even when they do not improve benchmark performance.

Never modify the protected evaluator, physical governance or computational resource limits.

## 12. Scientific Success Criteria

Use progressive accuracy targets for ionization energies:

- Initial prototype: absolute error below 0.10 eV.
- Chemical accuracy: absolute error below approximately 0.043 eV.
- High accuracy: absolute error below 0.01 eV.
- Exploratory precision target: absolute error below 0.001 eV, where reference accuracy and computational resources support such claims.

Apply these targets initially against independently verified theoretical results for the same physical Hamiltonian.

Compare against experimental ionization energies separately after accounting for relevant physical corrections.

A candidate method should demonstrate at least one significant advantage over appropriate existing methods:

- Higher accuracy for equivalent computational expenditure.
- Lower computational expenditure for equivalent accuracy.
- Better convergence or numerical stability.
- Improved treatment of strong electron correlation.
- Improved transferability across molecular configurations.
- Better mathematical interpretability or rigorous error control.

Require measurable performance advantages, reproducible results and evidence supporting scientific novelty before claiming a successful new method.

Do not claim success merely because the calculated N₂ ionization energy agrees with the experimentally known value.

## 13. Experimental Comparisons

Compare:

- A single frozen frontier LLM.
- A static multi-agent scientific organization.
- Individual intelligence evolution only.
- Collaborative intelligence evolution only.
- Organizational intelligence evolution only.
- All pairwise combinations of intelligence evolution mechanisms.
- Complete scientific intelligence evolution.
- Scientific method evolution with a static organization.
- Combined scientific method evolution and organizational intelligence evolution.

Include conventional quantum chemistry methods as computational baselines.

Use equivalent scientific information, tools, benchmark definitions and comparable total computational budgets.

Separate the cost of discovering a method from the cost of executing the discovered method.

Report accuracy-versus-cost trade-offs, convergence curves, memory consumption and generalization performance.

Perform ablation studies to isolate the contribution of each novel mathematical or computational component.

Use repeated independent trials where resources permit.

## 14. Implementation and Computational Requirements

Provide two operating modes:

Offline deterministic mode:

Test orchestration, versioning, protected evaluation, benchmark execution and evolutionary selection without live LLM calls.

Live frontier-model mode:

Use the frozen LLM to genuinely generate scientific hypotheses, derive equations, implement candidate algorithms, diagnose failures and propose scientific revisions.

Do not hard-code successful scientific discovery into either mode.

Use established scientific libraries such as NumPy, SciPy, SymPy and PySCF where appropriate for numerical infrastructure, molecular integrals and baseline calculations.

Clearly distinguish code implementing the proposed scientific method from code invoking existing quantum chemistry methods.

Start with computationally tractable desktop-scale benchmarks before attempting larger calculations.

Provide configurable limits for:

- API calls and expenditure.
- CPU and GPU resources.
- System memory.
- Execution time.
- Evolution iterations.
- Number of candidate methods.
- Literature-search expenditure.

Do not attempt full configuration interaction in basis spaces that exceed available computational resources.

Record all model identifiers, prompts, selected agents, mathematical derivations, tool calls, candidate implementations, random seeds, dependency versions and evaluation results.

## 15. Long-Term Scientific Expansion

Design the architecture to support discovery of new methods for:

- General molecular electronic structure.
- Quantum many-body systems.
- Excited electronic states.
- Strongly correlated materials.
- Charge transport.
- Molecular dynamics.
- Condensed matter physics.
- Quantum statistical mechanics.

The nitrogen molecule is the initial scientific benchmark, not a restriction on the scientific organization.

## 16. Deliverables

First inspect the project and produce a detailed implementation plan.

Then implement a minimum working scientific discovery prototype.

Provide:

- Complete source code.
- Initial agent skill files.
- Fundamental quantum-mechanical formulations.
- Protected independent benchmark evaluators.
- Conventional computational baselines.
- Automated physical and numerical consistency tests.
- Offline demonstration.
- Instructions for enabling live frontier-model execution.
- Scientific hypothesis generation and evolution mechanisms.
- Accepted and rejected method examples.
- Mathematical derivations of candidate methods.
- Novelty assessment reports.
- Performance tables and convergence curves.
- Accuracy-versus-computational-cost comparisons.
- Generalization tests.
- Complete reproducibility instructions.
- A README containing exact installation and execution commands.

Run the offline tests and report actual results.

Do not fabricate live-model experiments, scientific discoveries, literature references, accuracy measurements or computational improvements.

If no genuinely novel method is discovered, report the unsuccessful research outcome transparently.

The ultimate success criterion is the autonomous discovery of a potentially new, independently validated, physically rigorous and computationally useful quantum many-body method, not merely the reproduction of a known ionization energy.
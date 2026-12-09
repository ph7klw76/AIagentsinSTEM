# Master prompts behind the Session 12 discovery

There are three records here: the **original master prompt**, selected **original follow-up instructions** from the research conversation, and a **new, copy-ready prompt** for another team to investigate the shared-space result. The historical instructions show what the researcher asked. The code, proofs and tests establish which answers survived. [Read the novelty claim](novelty.md) · [Download the scientific record](evidence/Source_and_Data.zip)

## 1. Original master prompt

Begin with **Self-Evolving Multi-Agent Quantum Many-Body Discovery System**. It is the full original six-part user prompt, including the overarching goal, scientific roles, discovery cycle, self-improvement, acceptance criteria and protected evaluation. Its central instruction was “Seek deeper mathematical structures, representations, relationships and principles that reduce computational complexity without compromising required physical accuracy.” [Open the complete original master prompt](project-charter.md)

## 2. Original research directions, in chronological order

The following are selected user messages quoted verbatim. Repeated status questions are omitted. These directions changed the class or tightened the evaluation as the campaign progressed.

**Move from isolated fragments to weak interactions**

> Continue the discovery cycles using local CPU. Extend the fragment result to weakly interacting molecules and test whether a fragment-based solver beats the strongest baseline at matched accuracy on fresh holdouts. Triple the CPU times

**Require a concrete bound and stronger baselines**

> Continue the discovery cycles on local CPU. Test the intercell-width bound on a concrete H₂ array, then benchmark a size-consistent fragment solver against optimized MBE2 and direct Lanczos at matched accuracy on larger, fresh holdouts.

> Continue the discovery cycles on local CPU. Test a low-energy intercell bound at realistic spacings, then benchmark the fragment solver against corrected MBE2 and direct Lanczos on fresh five- and six-H₂ arrays at tighter, predefined tolerances.

**Use the failures to design a bonded-molecule test**

> Continue the discovery cycles on local CPU. Use the failures on tightly linked H₂ arrays to develop a solver for bonded molecules, and iterate until it beats the strongest baseline at 1 µEh total error on fresh, diverse holdouts.

**Ask for generality and chemical transfer**

> complete and iterate until it have achieve the Overarching Goal that are COMPLETELY  generalizable.

> how the above work can be generaliable in other molecule or in particularly quantum chemistry problem?

**Ask for proof, criticism and revision**

> based on all above write a scientific manuscripts on the discovery above that can be general-able , achieving the Overarching Goal and its transability to problems in quantum chemistry with examples. Include all mathematics, derivation, proof, figures that are required for most stringent reviewer of high impact journal. Criticize the paper writing and figure presentation and revised it so that it will pass the reviewer of most stringent reviewer.

The request for complete generality was a research objective. The proven outcome is conditional. The tighter proof that the sorted 32-fragment example needs every one of its 33 directions was derived during manuscript preparation. The earlier archived calculation contained a weaker sorted lower bound. [Derivation in SI §S1](evidence/Supporting_Information.pdf) · [Record of the revision](evidence/Review_and_Revisions.pdf)

## 3. Copy-ready master prompt for a fresh investigation

This result-specific prompt was written after the study. It reconstructs a usable research assignment from the original brief and the published evidence. For a prospective test, give the team the block below and the allowed development inputs. Keep the published answers and new reserve cases with the evaluator until the candidate is frozen.

~~~text
Investigate how many electronic directions one reusable linear trial space needs
to predict the ground energy of EVERY member of a molecular fragment family.
Use a fixed total-energy tolerance of 1 microhartree. Also ask how much it costs
to obtain a single energy when the input geometry is known.

Before computing, agree on a local CPU and memory budget. Record the number
of threads, basis, total electron and spin sectors, geometry inputs, orbital
chart, and what preprocessing each solver may do. Give the candidate and its
strongest qualifying baseline comparable budgets. Stop at the budget and
record open questions.

Theory lead: start with hydrogen dimers that independently take one of two
bond lengths. Define the least dimension of one space that meets the target
on every arrangement. Derive how an excitation gap, energy width and total
interfragment coupling control the energy cost of a missed ground-state
component. Compare keeping site labels fixed with a geometry-dependent
permutation of orbital blocks applied to the entire Hamiltonian. Seek both a
construction that succeeds and a bound ruling out smaller spaces. Test which
steps survive for more than two local states or for a different species.

Molecular lead: in STO-3G start with H2 bonds of 1.40 and 5.00 bohr.
Compute local state overlaps; check all relevant charge occupations, the
neutral excitation gap and the norm of the total perturbation. State a
sufficient separation and its units. Try shorter spacings and a mixed-charge
counterexample. Compare with a one-geometry product trial and a monomer
energy sum. Keep variational dimension, coordinate reads and CPU time as
separate observables.

Independent evaluator: lock new inputs, target, reference calculation,
controls and resource accounting before viewing candidate results. Check a
small instance by explicit diagonalization and a finite rank cutoff with
rational or outward-rounded arithmetic. Challenge the lower bound by allowing
arbitrary entangled trial directions. Record failed controls, abstentions,
setup costs and negative results. If known examples guided the derivation,
label them as development or replication.

Referee: identify the closest prior entropy, change-point and molecular
interpolation results. Specify which implication is proved here, every
physical hypothesis it needs, and an input outside the class. Deliver a
theorem or a falsifier, code, exact commands, raw data, provenance and a
claim a second team could independently check. A narrower result is an
acceptable outcome.
~~~

## 4. Reproduce the reported result or test a new claim

**For replication**, download the lab and its compact input, then run the command below from the lab directory. It recomputes the 32-site fixed-order lower bound, checks the finite sorted-rank cutoff, and reconstructs the methane errors from the recorded energies. It also reports the archived field timing comparisons. The full archive includes the independent rational rank check and the molecular interval-verification scripts. [Python lab](lab.py) · [Compact input](evidence/lab-data.json) · [Full replay commands and expected outputs](reproduce.md)

~~~text
python lab.py --sites 32
~~~

**For a new discovery cycle**, choose a new fragment catalogue or spacing range, separate development and reserve inputs, and use the independent evaluator and referee prompts. The campaign's four role templates and coordination rules are available separately. [Reusable role prompts](prompts.md) · [Organization and handoffs](organization.md)

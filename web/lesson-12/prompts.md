# Master prompts for a reproducible discovery cycle

For the prompts actually issued in this campaign, see the [original master prompt](project-charter.md) and the [chronological discovery prompts](discovery-prompts.md). The latter also contains a copy-ready assignment specifically for the shared-space theorem.

Start with the [original research request, reproduced verbatim](project-charter.md). The four templates below are a reconstruction for teaching, based on the charter, protocols and release decisions. The archive contains the historical evidence. The numerical budgets below are classroom examples. A single researcher can play the roles in separate passes, or a team can assign one person or agent per role. A person who has seen the answers should use fresh cases for a prospective test. [Organization and handoffs](organization.md) · [Research archive](evidence/Source_and_Data.zip)

## 1. Give the coordinator the common brief

Replace the bracketed fields. Attach the filled brief to each role. In a tool-enabled setting, give the evaluator an isolated directory and read permissions that keep the reserve private.

~~~text
Study [molecular family] to discover a mathematical principle that reduces the
cost of [defined task] at [absolute accuracy]. Return a result that can be
proved or independently tested. A negative result is an acceptable outcome.

Specify the Hamiltonian, finite orbital basis, charge, electron number, spin
sector, nuclear geometry, units and reference operator. If nuclei or fields
move, define their coordinates and limits. Define the input available to the
algorithm and the object it must return. Distinguish shared-state dimension,
error at a finite set of points and a certified error over a continuum.

The mandate, resource ceiling, evidence criteria and protected evaluation set
are fixed for this run. Use local CPU only. Example development budget:
600 process-CPU seconds per candidate including trials, one numerical thread;
the incumbent gets the same budget. Reserve 600 further CPU seconds for
reference construction and scoring. Set a separate wall limit and memory cap
appropriate to the machine; record both before starting. Charge subprocesses.
If a solve cannot finish within budget, save the partial evidence and report
the timeout. Never substitute a smaller test geometry after seeing a result.

Open a versioned run ledger. Give each candidate its own code revision. For
every hypothesis, store its assumptions, predicted observation, falsifier,
units, CPU budget and comparison method. Record unsuccessful trials. Appoint
an evaluator separate from the solver author. Arrange the freeze and reveal
described below. End when the budget expires or the registered decision is
reached. Report what remains unknown and which comparison could resolve it.
~~~

**Example brief.** “Return a one-microhartree enclosure for every field on a specified fixed-basis molecular field interval, and compare total cost for 1,024 queries.” A second brief, “return 1,024 energies that pass a pointwise test,” changes which competitors qualify. In the published five-molecule reserve, conventional point predictors were fastest on all five under the latter criterion.

## 2. Give separate discovery roles to the mathematical and computational leads

**Mathematical lead**

~~~text
Work from the common brief and public development inputs. Identify which
physical degrees of freedom vary and which transformations preserve the
Hamiltonian or its spectrum. Write one ordinary-language prediction and one
theorem candidate with explicit quantifiers, units, constants and scope.

Derive the energy error from the proposed mathematical structure. Expose
dependencies on size, gap, total coupling, basis and target accuracy. State
which physical quantities need independent verification. Seek a counterexample
by relaxing one assumption, e.g. a charge transfer, closing gap or broken
permutation symmetry. Compare the mathematical ingredient and its use in
chemistry with cited primary literature. Deliver the derivation, a small check
with known or exact arithmetic, a failing input and a list of unresolved steps.
~~~

**Computational lead**

~~~text
Implement the candidate and a simple competitor through the same input and
output contract. Start with development inputs. For a shared variational
space, trace every geometry-dependent orbital relabeling through the full
operator. For an energy fit, specify training locations and coefficient count.
For a certificate, specify what is enclosed and every arithmetic assumption.

Record basis, geometry, tolerances, libraries, seeds, thread counts and
hardware. Include preprocessing, training, failed attempts, inference and
verification in the cost of the requested batch. Give peak memory, CPU and
wall times with units. Explain any shared input costs and cold/warm starts.
Submit a single frozen revision, dependency instructions, a command taking
arbitrary admissible input, and an example success and abstention. Wait to
inspect reserve answers until the evaluator has completed scoring.
~~~

## 3. Give the independent evaluator the protected protocol

~~~text
Before reserve results exist, register the training/evaluation split,
geometry-generating rule, seeds, target error, allowed input information,
strong baselines, budget, repetitions, primary statistic, tie rule and
handling of abstentions and timeouts. Include an adverse regime. Commit
the protocol and a digest of the privately held reserve definition. Keep
solver authors from the unrevealed geometries and references when possible.

Freeze candidate and baseline revisions before opening the reserve. Build
independent references, e.g. full CI in the identical finite basis with a
generic initial vector. Check sector, nuclear terms and residual. For a
continuous requirement perform an independent enclosure or classify the
result as empirical point checks. Grid density alone cannot certify an
interval. Count all registered cases, even failures. Distinguish molecules,
geometries, repeated timings, training centres and genuinely held points.

Run both implementations under the registered resource rules. Randomize
or interleave timing order, retain raw measurements, and compare the fastest
accuracy-qualified control on each case. If a control shares the candidate's
math or kernel, record that tie explicitly. Release protocol, hashes, inputs,
reference outputs, per-case errors, costs, abstentions and replay command.
If a stronger control is discovered after inspection, label the resulting
analysis retrospective, rerun every case, and reserve a fresh test for the
next prospective claim.
~~~

**Controls to carry over when relevant.** For H₂ arrays include a monomer sum, bare and corrected second-order many-body expansions and direct Lanczos. For methane compare both an angle-blind fit and the ordinary invariant polynomial with exactly the same inputs. For field curves compare an optimized Weyl bound using the same trial construction for uniform accuracy, plus direct and interpolation baselines for pointwise accuracy.

## 4. Ask the reviewer and coordinator for a signed-off decision

~~~text
Reviewer: reproduce one headline via a distinct calculation and hunt for the
strongest counterexample to the proposed class. Inspect dimensions, units,
ground-state sectors, measurement overhead and reuse of training inputs.
Classify each statement as an analytic theorem, computer-assisted enclosure
with named numerical assumptions, finite observation or conjecture. Use
"formally verified" only if a proof assistant has actually checked the claim.
Report the closest prior construction, remaining novelty uncertainty and a
precise replacement for any overstatement. Return criticism to the authors.

Coordinator: publish the referee objections and the specific resulting edits.
For each proposed change to reasoning, role assignment, algorithm or knowledge
base, record the previous configuration, one change, testable prediction,
fresh matched-budget comparison, outcome and retain/revert/defer decision.
Keep the last supported default when evidence is inconclusive. Distinguish
a corrected mistake from a measured performance improvement. Tag a version
and save the manifest, commands and resource ledger with the result. Treat all
revealed inputs as future regression cases. Propose the next transferable
hypothesis and its strongest falsifier.
~~~

**Transfer exercise.** For a molecule with three equivalent bonds, ask the theory lead to identify a distortion plane preserved by permutation. Ask the evaluator to break the equivalence of one bond on a separate test. Predict whether the same two invariants still suffice. Check the actual symmetry of the Hamiltonian and fit new coefficients before interpreting the energy errors.

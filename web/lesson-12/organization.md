# How the research team made a generalization testable

A discovery about “other molecules” needs a rule for deciding which molecules qualify. Here the array theorem needs stable fragment charges, a gap to the next electronic state, and small **total** coupling. A methane stretch uses a different test: can three equivalent bonds be permuted without changing the energy? Who checks those conditions matters as much as who proposes the algorithm. [Study and proofs](evidence/Supporting_Information.pdf)

## The people or agents and what they handed over

| Role | Work product | Who checks it? |
| --- | --- | --- |
| Coordinator | One question, a cost ceiling, accuracy target, input contract and a versioned ledger | Evaluator checks that the registered target stays fixed |
| Representation researcher | Competing coordinate choices, a theorem with assumptions, a counterexample and a small exact calculation | Reviewer checks the derivation and sources; evaluator checks the numerical witness |
| Solver developer | Frozen implementation, dependencies, costs and a command that runs on unseen inputs | Evaluator measures it against a frozen baseline |
| Independent evaluator | Protected cases, conventional baselines, reference energies, raw timings, scores and failure records | Coordinator checks provenance; another reader can replay the published results |
| Reviewer | A reproducible objection and an exact change to the paper, plot or claim | Authors revise; coordinator records what remains unresolved |

The archival charter assigned two discovery specialists, an evaluator and a coordinator. Roles changed as the project moved from fragment selection to surfaces and certificates. Manuscript reviewers came from outside the main-text writing role and contributed to their own technical supplements. The sharper sorted-rank proof therefore had an author cross-check plus a separately implemented rational threshold calculation. The workspace was shared; holdout blindness was procedural. Hashes recorded commitments and can reveal later changes. [Charter, protected protocols and source history](evidence/Source_and_Data.zip) · [Critique and revisions](evidence/Review_and_Revisions.pdf)

## Follow one claim through the team

1. **Predict.** If every site independently has a short or long hydrogen bond, one fixed orbital order pays repeatedly for the difference. Sorting the orbital blocks should reduce the shared dimension. The theory lead defined the dimension across all arrangements, the electron sector and the permitted dependence on input geometry.
2. **Try to break the claim.** At a very large separation the interaction can be small, yet the assumed neutral fragments may prefer to exchange an electron. One mixed H₂/HeH⁺ choice lowers the energy by about 11.525 millihartree on transfer. The theorem requires checking charge sectors. In another test, tightly connected H₂ arrays defeated the fragment solver.
3. **Freeze and score.** The evaluator measured total-energy error at fixed tolerances and charged cost to all qualifying solvers. On six fresh five- and six-H₂ arrays, the frozen fragment solver met 1 µEh on two; optimized bare MBE2 was faster on both. Twelve-step direct Lanczos met 0.1 µEh on all six in that experiment.
4. **Keep the surviving conclusion.** Sorting changes the minimum dimension of a reusable space under the theorem's assumptions. At 32 sites in the constructed dilute family it takes 33 directions. A readily available monomer sum already estimates the scalar energy in that regime, so the rank result answers a representation question. The failures remain in the release.

## How to test changes to the organization

For a new experiment, change one feature at a time. Register a prediction before either team sees the test answers. Give both configurations equal development and evaluation budgets, matched tasks and fresh hidden cases. Use multiple repeats, report all failures and retain the incumbent if the evidence is ambiguous. When a run reveals a test answer, use that input as a regression case in subsequent rounds.

| Proposed change | Evidence to collect at equal budget |
| --- | --- |
| Reasoning: add an explicit charge-sector check | Count incorrect product assumptions accepted and valid products rejected |
| Organization: assign a different person to build references | Compare wrong-root detections, reference discrepancies and additional CPU cost |
| Method: replace a field gap estimate with an endpoint certificate | Compare full cost at the same whole-interval tolerance, reporting every molecule |
| Knowledge: give a new team a versioned counterexample catalogue | Count rediscovered failures and correctly predicted failure boundaries on an unseen panel |

These are designs for future controlled tests. In the archived five-field panel, certifying H₃ and stretched H₄ became materially cheaper than the audited Weyl comparator. The nearly tied cases and the faster pointwise predictors show why a change to the **task** must also change the comparison. Generalization means a stated result survives tests on a defined class. Producing a faster solver for every molecule remains open. [Runnable master prompts](prompts.md) · [Reproduction guide](reproduce.md)

# Evolution controller pseudocode

The following Python-style pseudocode is reproduced from section 18 of the supplied course notes. The names describe controller responsibilities. The runnable teaching implementation is [build_scientific_team.py](../../content/lab/build_scientific_team.py).

```python
organization = load_accepted_release()

for epoch in range(max_epochs):
    experience = run_physics_problems(
        organization, development_problems
    )
    failures = identify_failures(experience)
    proposal = reflector.propose_revision(
        organization, failures
    )
    candidate = apply_revision_to_copy(
        organization, proposal
    )
    baseline = evaluate(organization, validation_problems)
    revised = evaluate(candidate, validation_problems)
    if acceptance_rule(baseline, revised):
        organization = promote(candidate)
    record_experiment(epoch, proposal, baseline, revised)
    if budget_exhausted():
        break

freeze(organization)
test_results = evaluate(organization, hidden_test_problems)
```

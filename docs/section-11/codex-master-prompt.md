# Self-Evolving Undergraduate Physics Intelligence System

## Objective

Implement a scientific multi-agent system inspired by EvoMoSkill, EvoTeam, SkillOpt and AutoResearch. The research hypothesis is that scientific intelligence can evolve at individual, collaborative and organizational levels without modifying the parameters of the underlying frontier LLM. Use a common frozen frontier LLM for all agents. Do not implement neural network training, fine-tuning or LoRA.

## Architecture

Use existing Codex capabilities where appropriate. Implement a Python orchestration and evolution controller for reproducible experiments. Represent the scientific organization through the following files:

- AGENTS.md — permanent governance.
- PROGRAM.md — scientific research objectives.
- TEAM.md — evolving team organization.
- ROUTER.md — evolving specialist selection.
- COLLABORATION.md — evolving communication protocols.
- .agents/skills/ — shared and individual scientific skills.
- memory/ — scientific experience and failure records.
- proposals/ — candidate improvements.
- releases/ — versioned accepted organizations.
- orchestrator.py — agent execution and coordination.
- evolve.py — evolutionary optimization.
- results/ — experimental performance and execution traces.

Keep the independent evaluator and hidden reference answers outside the agents’ writable and readable execution environment.

## Initial scientific agents

Create a scientific coordinator, a translational mechanics specialist, a geometry specialist, a rotational mechanics specialist and a reflector responsible for diagnosing failures. All agents must use the same underlying frontier model.

## Three levels of learning

Individual intelligence: Allow agents to propose improvements to their SKILL.md files based on independently verified failures. Use inclined-plane problems as the initial benchmark. Include cases where a block remains stationary because static friction can balance the gravitational force. The agent should learn to distinguish static and kinetic friction.

Collaborative intelligence: Allow agents to propose improvements to information exchange protocols. Include inclined-plane problems where angles are measured from different reference directions. Test cases where the geometry agent must communicate angle values, angular units, reference directions and coordinate conventions to the mechanics agent. Hold individual skills fixed when evaluating collaboration-only improvements.

Organizational intelligence: Allow the coordinator to revise team composition and specialist recruitment policies. Include pulley problems with finite rotational inertia. Test whether recruiting a rotational mechanics specialist improves calculations of acceleration and tension. Hold individual skills and collaboration protocols fixed when evaluating organizational-only improvements.

## Independent physics benchmarks

Implement analytical reference solutions for inclined planes with static and kinetic friction, frictionless pulley systems, massive pulleys with rotational inertia, and geometry and angular-unit conversions. Generate randomized but physically valid problem parameters. Separate development, validation and final held-out test problems. Include numerical generalization and structural generalization tests. Do not expose final test answers or the protected reference solver to the evolving agents.

## Evolution mechanism

Implement a bounded evolutionary loop:

1. Load the accepted scientific organization.
2. Execute development problems.
3. Independently evaluate the results.
4. Record scientific failures and execution traces.
5. Diagnose whether a failure concerns individual skills, collaboration, routing or organization.
6. Propose one targeted revision.
7. Apply the revision to an isolated candidate configuration.
8. Evaluate the parent and candidate on equivalent validation problems.
9. Accept the candidate only if it satisfies predeclared performance and resource criteria.
10. Preserve unsuccessful proposals for future analysis.
11. Version accepted configurations.
12. Reload accepted configurations in fresh agent sessions.
13. Stop when the authorized budget is exhausted.

Prevent agents from modifying the evaluator, hidden test data, permanent governance or computational resource limits.

## Implementation requirements

Provide two operating modes: an offline deterministic mode for testing the software infrastructure, and an opt-in live frontier-model mode in which the LLM genuinely executes tasks, diagnoses failures and proposes revisions. Do not hard-code successful evolution into live mode.

Use structured responses and communication messages. Validate physical units, numerical accuracy, task coverage, scientific assumptions and consistency with governing equations. Provide explicit limits on API calls, expenditure, iterations and execution time. Record the model identifier, selected skills, team members, handoffs, tool calls and evaluation results.

## Experimental comparisons

Compare a single frontier LLM, a static multi-agent team, individual learning only, collaborative learning only, organizational learning only, all pairwise combinations of the learning mechanisms, and the complete self-evolving scientific organization. Use equivalent scientific information, tools and comparable computational budgets. Measure numerical accuracy, physical consistency, task coverage, computational expenditure and generalization. Report unsuccessful experiments as well as successful ones.

## Future extension

Design the architecture so additional scientific skills can later be introduced for electricity and magnetism, thermodynamics, waves and optics, quantum mechanics, mathematical physics and computational physics. Eventually support proposing new specialists when existing agents lack necessary expertise. New specialists must undergo validation before admission to the active organization.

## Deliverables

First inspect the project and produce an implementation plan. Then implement the minimum working prototype. Provide complete source code, initial Markdown skill files, a protected analytical evaluation mechanism, automated tests, offline demonstration, instructions for enabling live frontier-model execution, performance tables and learning curves, accepted and rejected skill revision examples, and a README containing exact installation and execution commands.

Run the offline tests and report the actual results. Do not claim that genuine AI continual learning has been demonstrated unless live-model-generated revisions produce measurable improvements on independent held-out problems. Document all limitations, assumptions and components that have not been tested.

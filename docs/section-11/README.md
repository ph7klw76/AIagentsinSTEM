# Section 11 · Quantum many-body method discovery

[Watch the current lecture](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/). Use the [quantum many-body master prompt](quantum-master-prompt.md) to set up the team. Then use the [discovery prompts](discovery-prompts.md) to run the ten specialists, test hypotheses, revise instructions and start the next round. Compare your decisions with the [worked nitrogen case](../../web/lesson-11/nitrogen/notes.md).

## Earlier undergraduate materials

Start with the [interactive lecture](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/archive.html#watch), [Astra closing demonstration](https://youtu.be/03h5ia_dFg0?t=266), or [complete Codex master prompt](codex-master-prompt.md). The [full undergraduate reading](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/notes.html) contains all 27 topics and the original diagrams.

## Conceptual foundations

| Project | Idea to study | Application in this course |
|---|---|---|
| [EvoTeam](https://github.com/DEEP-JLU/EvoTeam) | Team composition and collaboration can evolve. | Test whether access to a rotational specialist improves specific cases enough to justify the extra calls. |
| [EvoMoSkill](https://github.com/Irving-Feng/EvoMoSkill) | Evolve a collection of reusable skills for a frozen agent. | Route tasks to skills and retain useful procedures across sessions. |
| [SkillOpt](https://github.com/microsoft/SkillOpt) | Optimize explicit skills using feedback from task performance. | Turn a development failure into a proposed solver instruction, then compare it with the parent. |
| [AutoResearch](https://github.com/karpathy/autoresearch) | Use bounded edits, a fixed experiment budget and measured outcomes. | Evaluate one candidate at a time under the same budget and keep a release history. |

The course combines ideas from these projects into a proposed teaching architecture. The downloadable replay is an original, small-scale implementation.

## Architecture and implementation

| Level | Editable artifact | Diagnostic intervention |
|---|---|---|
| Individual | A role’s `SKILL.md` | Keep the observation fixed and replay both solver instructions. |
| Collaborative | `COLLABORATION.md` | Hold the solver fixed. Add the angle reference or time unit to the prior message. |
| Organizational | `TEAM.md` and `ROUTER.md` | Hold the solver and message fixed. Recruit a rotational specialist only for a massive pulley. |

[Project structure, skill revisions, typed handoffs and recruitment](team-protocols.md) · [Recorded Astra proposal and responses](../../content/frozen-lecture/astra-replay.json) · [Release controller](../../content/lab/build_scientific_team.py) · [Evolutionary optimization pseudocode](evolution-pseudocode.md)

## Worked physics examples

- **Static and kinetic friction on an incline.** For a 2 kg block at 30°, gravity demands 9.81 N downhill. The static limit at μₛ = 0.65 is 11.04 N, so a block released from rest stays still. If it is already sliding downhill with μₖ = 0.30, its acceleration is 2.356 m/s². Stating the initial motion changes the answer.
- **Inclined-plane communication.** An angle of 30° from vertical corresponds to 60° above horizontal. Have the observer pass the reference explicitly, then replay an unchanged solver. The interactive diagram lets students change the angle convention.
- **Massive pulley.** A 2 kg block sits on a frictionless 30° incline and a 3 kg mass hangs from the other end. A taut, massless string turns a uniform 2 kg disk without slipping. The disk adds an effective mass of 1 kg. Acceleration falls from 3.924 to 3.270 m/s². The incline-side tension is 16.35 N and the hanging-side tension is 19.62 N. Their difference supplies the torque.
- **RC circuits.** A 5 V step charges an initially uncharged 100 μF capacitor through 10 kΩ. Predict its voltage after one time constant. Here τ = RC = 1 s and V(t) = V∞ + (V₀ − V∞) exp(−t/τ). At 1 s the capacitor reaches 3.161 V. For discharge from 5 V through the same resistor, it reaches 1.839 V and the current reverses. Compare messages reporting `1 s` and `1000 ms` before changing the solver.

[Analytical mechanics functions](../../content/lab/scientific_agent_lab.py) · [RC reference solutions and benchmark runner](../../content/lab/physics_benchmark.py) · [Hands-on mechanics notebook](../../content/lab/frozen-scientific-agents.ipynb)

## Scientific benchmarking

Run `python content/lab/physics_benchmark.py` from the repository root. It prints the solved examples, all eight combinations of the skill, handoff and recruitment switches on the same nine mechanics fixtures, and a three-case circuit transfer check. Compare acceleration error in m/s² and count added calls. For the RC exercise, record error in volts separately. The missing millisecond conversion produces a 1.839 V error at one time constant. The typed handoff fixes that deterministic fixture.

For a live experiment, compare a single solver, a fixed team, and teams with individual, collaborative, organizational and combined edits. Match the model, task order, tool permissions, call or token limits, and stopping criterion. Count failed or unanswered tasks. Track correct answers, dimensional consistency, coverage, cost and regressions for each arm. Repeat with independent sessions or seeds and report paired differences with uncertainty.

Use disjoint development, validation and locked final sets. Test numerical generalization on fresh parameters, structural generalization on withheld pulley geometries or circuit topologies, and cross-domain transfer on a reusable convention such as units and references. Reserve a final split before tuning. The recorded Astra trial establishes one matched result on three cases. It supplies no estimate of population performance. [Benchmark design in the source notes](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/notes.html#recommended-benchmark-design)

## Use the complete master prompt

Open [the standalone master prompt](codex-master-prompt.md) and copy the complete file into Codex. It retains the objective, architecture, roles, three learning mechanisms, independent benchmarks, evolution loop, operating modes, comparisons, extensions and deliverables from section 24 of the supplied notes.


[Apply the team protocol to nitrogen ionization](https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/nitrogen/). The case study includes a narrated experiment, a symmetry prediction and a transfer exercise.

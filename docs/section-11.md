# Section 11 · Scientific learning with a frozen language model

The reading in `web/lesson-11/notes.html` is adapted from the supplied Scientific Agent Lecture Notes. It includes the 20 sections, tables, equations, the two-clock diagram and seminar problems. The paper comparisons refer to separate preprints. The proposed combined system and teaching examples are distinguished from measured material mobility.

The section adds one narrated lecture, three prediction holds and an executable notebook. The separate offline replay is an independent reconstruction from the notes. Its synthetic draws and scores differ from the unseen original companion. All three libraries of data (development, validation and test) have distinct seeded draws. The gate compares paired errors and geometry calls against the same validation cases before scoring the frozen snapshot on the final cases.

The existing sections on checked workflows, model choice and experimental swarm learning are linked at their relevant published players. Section 10 links forward to the comparison with frozen weights.

## Reproduce the edition

- Run `python content/lab/scientific_agent_lab.py --seed 17`. Change `--geometry-budget` to compare recruitment policies.
- The lecture uses the established local stock Kokoro af_heart profile, equivalent to section 10. From the configured voice environment, run `python scripts/swarm_voice.py PATH_TO_PHYSICS_TOOLKIT --lesson 11`. This writes the WAV, captions and 30 fps scene manifest.
- In `content/frozen-lecture/film`, install the locked dependencies with pnpm. Preview with `pnpm preview`, then run `node render.mjs sample` or `node render.mjs full`. Set `CHROME_PATH` for an installed Chrome. This uses Remotion 4.0.540 under the individual producer's eligibility. It renders model-derived diagrams directly. Generated masters are excluded from Git.
- From the repository root, run `python scripts/package-frozen.py OUTPUT_DIRECTORY`. The muxer includes chapter markers, loudness normalization, a full decode check, an upload-specific filename and SHA-256.
- Set the confirmed YouTube ID in `content/frozen-lecture/edition.json` after comparing embedded playback to the master at the coupling bars, handoff replay and paired-error plot. The course build then exports one H5P interactive video with the measured holds and review jumps. Until then the reading, experiment, lab and existing prerequisite videos are available independently.


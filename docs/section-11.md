# Section 11 · Self-evolving scientific intelligence using undergraduate physics

The source reading is the supplied *Undergraduate Physics: Self-Evolving Scientific Intelligence*. The HTML edition preserves all 27 numbered topics, 14 diagrams, equations, example prompts and references. The chapter teaches a proposed research design. The lecture and notebook use analytical solutions and deterministic replay examples. They do not report a live-model experiment.

## Model and replay

The canonical Python implementation is `content/lab/scientific_agent_lab.py`. It uses SI units, downward along the ramp for incline acceleration, and downward for the hanging mass in the pulley case. `web/lesson-11/mechanics.json` contains its results for the browser and film. Regenerate the table with `python content/lab/scientific_agent_lab.py --export web/lesson-11/mechanics.json`. The notebook embeds the same functions and checks the pulley calculation by independent mechanical-energy accounting. The three interventions are tested separately and jointly on the same nine teaching cases.

## Film production and publication

The measured 30 fps schedule in `content/frozen-lecture/timing.json` drives chapters, subtitles and H5P pause/review targets. The course reuses the local stock Kokoro af_heart voice. These are new checkpoints for an undergraduate lecture; the graduate draft was never a released edition.

1. Run `python scripts/swarm_voice.py PATH_TO_PHYSICS_TOOLKIT --lesson 11` with the local toolkit's configured voice environment.
2. Install the locked dependencies under `content/frozen-lecture/film` with pnpm. Use `pnpm preview`, then `node render.mjs sample` and `node render.mjs full`. The individual producer uses Remotion 4.0.540. Set `CHROME_PATH` if needed.
3. Run `python scripts/package-frozen.py OUTPUT_DIRECTORY` to create the chaptered 1080p upload master, narration WAV, SRT/VTT, thumbnail, description and verification report. The delivery encode is 720p. Video masters and render caches remain outside Git.
4. The Pages edition serves the finished 720p video to the H5P player. The full-size HTML export and native download use the same timeline. To publish a YouTube edition, confirm its ID and actual playback against the master before setting `youtubeId` in `content/frozen-lecture/edition.json`. Rebuild and exercise all checkpoints.


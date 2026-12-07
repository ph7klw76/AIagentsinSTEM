# Section 11 · How to build self-evolving scientific intelligence

The film follows a frozen team from trace collection through diagnosis, candidate replay, release and fresh-session reload. The small mechanics example makes one failure independently checkable. The full undergraduate reading retains its 27 topics, 14 diagrams, equations and research references.

## Run the experiment

Download `content/lab/build_scientific_team.py` and run `python build_scientific_team.py run demo` in its directory. Inspect with `python build_scientific_team.py inspect demo`. Choose a fresh directory for each run. The report records one accepted and one rejected proposal, a protected fixture and a final split. Readable fixtures and predetermined proposals make this an offline teaching implementation. A live experiment requires an isolated referee, controlled model and tool access, private test cases, repeated trials and uncertainty estimates.

Regenerate the build notebook with `python scripts/build-team-notebook.py`. Recreate `example-report.json` by running the starter and copying its report into `content/frozen-lecture/`. The build copies it to the published interactive exercise. The optional mechanics notebook and companion film explore three kinds of error in more depth.

## Reproduce the lecture

1. Run `python scripts/swarm_voice.py PATH_TO_PHYSICS_TOOLKIT --lesson 11` in the configured local Kokoro environment. The measured 30 fps timeline drives subtitles, chapters and H5P holds.
2. Install the locked film dependencies with pnpm in `content/frozen-lecture/film`. Use `pnpm preview` for the editable composition. Run `node render.mjs` with Chrome and FFmpeg installed. Set `CHROME_PATH` and `FFMPEG_BINARY` when they are outside the search path. The renderer samples the 24 animated frames of each beat, holds the last frame for its scripted duration, then concatenates the edits.
3. From the repository root run `python scripts/package-frozen.py OUTPUT_DIRECTORY` to mux and decode the H.264/AAC 1080p master and its 720p Pages delivery. The upload kit includes a WAV, SRT/VTT, thumbnail, chapters, quiz entries and checksums.
4. Run `npm run build`, `npm test` and `node scripts/import-h5p.mjs`. After deployment run `node scripts/check-swarm-player.mjs https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/ --section11` for real playback, question pauses, feedback, replay and retries on desktop and phone. Until a matching YouTube upload has been verified, the Pages video powers the player.


## Recorded Astra closing experiment

Chapters eight and nine document one real GPT-6.2 Astra proposal and paired, fresh-context solver calls. Reproduce the independent score with `python content/lab/astra_replay.py score --record content/frozen-lecture/astra-replay.json`. The player links to the portable kit, including instructions for a new Codex run. All seven earlier chapter boundaries and three prediction pauses are preserved.

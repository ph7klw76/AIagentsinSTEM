# Maintaining AI agents in STEM

[Course index](../README.md) · [Build workflow](../.github/workflows/course.yml) · [Media preparation](build-and-media.md)

## Build and check

Use Node 24 and Python 3.12. Run these commands from the repository root. On Windows, use `npm.cmd` if PowerShell blocks the npm script.

```text
python -m venv .venv
```

Activate the environment with `.venv\Scripts\Activate.ps1` in PowerShell or `source .venv/bin/activate` in a POSIX shell. Then run the build in order.

```text
npm ci --ignore-scripts
python -m pip install -r requirements-course.lock.txt
python web/lesson-12/lab.py
python web/lesson-12/lab.py --archive web/lesson-12/evidence/Source_and_Data.zip
python scripts/execute-notebook.py
npm run build
npm test
node scripts/import-h5p.mjs
python -m jupyterlite_core.app build --contents content/lab --output-dir dist/lite
node scripts/finalize-build.mjs
npm run serve
```

Visit `http://127.0.0.1:4173/AIagentsinSTEM/`. The exact repository prefix is required and is used throughout the build and browser checks.

The core lessons produce ten interactive videos and ten practice activities. Additional lessons supply their own exports. Find native H5P packages in `dist/downloads/` and standalone Lumi HTML in `dist/exports/`.

The corrected official H5P.Video **1.6.81** adapter requires H5P core API **1.28**. A host limited to core 1.27 must be upgraded before importing these native packages. The exported HTML bundles its tested core and runtime. Serve YouTube HTML exports over HTTP(S); `file://` may lack the referrer YouTube requires. Standalone independent practice contains no video dependency. Native import was tested through Lumi's open-source H5P server; authenticated LMS import/grade reporting is a separate, untested host operation.

## Editable sources

- `course.config.json`: course order, active/original video IDs, frame counts, chapters, questions, distractor feedback and review targets.
- `scripts/h5p.mjs`: native parameters and genuine Lumi HTML exports, with compatible Summary serialization.
- `web/`: responsive course and origin-validated player bridge. External chapters seek the same H5P instance; readiness supports queued actions.
- `content/captions/`: editable acoustic caption cues, SRT and VTT. Provenance distinguishes recovered canonical cues from ASR-filled gaps.
- `content/lab/scientific_model.py`: SI-unit analytical and independent discrete checks. The notebook embeds this exact model.
- `scripts/prepare-notebook.py`: regenerate the notebook after changing its canonical model.
- `vendor/`: pinned official libraries/core, licenses and per-file provenance/checksums. Normal builds use these frozen archives; they do not fetch mutable upstream code.
- `scripts/media-kit.py` and `scripts/verify-media-sync.py`: local timing-preserving media packaging, loudness, full decode and independent synchronization checks. Full lecture rendering does not run on every Pages push.

For later lectures, follow the [swarm video guide](section-10-video.md), [archived Astra production guide](section-11.md), [nitrogen sources](../content/quantum-lecture/) and [section 12 video sources](../content/session-12/video/).

## Scientific scope

The executable lab compares a uniform small-strain axial bar's analytical solution with an assembled 1D finite-element equilibrium solve. It independently locates a single-pole amplifier's half-power cutoff and tests gain and bandwidth separately. A clearly labelled synthetic occupancy sequence shows why a small mean is not proof of zero events.

These teaching checks do not validate arbitrary 3D FEM models, ORCA calculations, real amplifier hardware or the recorded GROMACS bilayer. The notebook states its boundary conditions, units, parameter limits and omitted physics. Existing recorded demonstrations retain the qualifications in their source videos.

## Verification and publication

`evidence/` distinguishes local media checks, browser contexts, native imports, desktop/Pyodide computation and public deployment evidence. A previous green run is not evidence for another revision. `tests/learning-path.mjs` exercises real controls, natural timestamp crossing, pause stability, specific feedback, remediation, reset/retry, scoring and all Summary statements.

CI creates ignored synthetic color/silence MP4s to exercise native H5P interactions at the authored timestamps. Those fixtures are **not lecture playback evidence** and never enter Pages or native downloads. Hosted YouTube checks are explicitly **startup-only**; real streaming is checked separately on an accessible network. No timeout is converted into a streaming pass.

The workflow builds and checks feature-branch pull requests and pushes to `main`. Only a checked push to `main` can deploy through the `github-pages` environment and its required approvals. The public build includes exact resource hashes and its source revision. Media masters, voice profiles, weights, caches, environments and credentials are excluded by both ignore rules and a publication allowlist.

For a new upload, keep the original IDs for rollback, verify the actual new URL and decoded playback, update central configuration, regenerate and test both native and HTML exports, then publish the reviewed revision. A local MP4, an HTTP 200 response or a source push does not establish that a new YouTube edition is available.

See [build and media guide](../docs/build-and-media.md) and [third-party notices](../THIRD_PARTY_NOTICES.md).

# How a swarm learns from experiments

The 5:41 narrated lecture uses sections of three MIT LAMM research animations, schematic illustrations of deformation and projection, and the released 128-agent stress-error series. It reserves the round-48 result until after the third prediction. The individual and shared memory diagram illustrates a projection in two dimensions. The trajectories come from simulated crystals.

## Rebuild the film

Use Python with Pillow (Segoe UI or DejaVu Sans) and FFmpeg on PATH. The pinned upstream clips are downloaded with SHA-256 verification. The supplied lossless stock-voice narration and measured timeline are sufficient to render the film without a GPU or speech-model download.

```sh
python scripts/swarm-assets.py
python scripts/swarm_video.py
```

The MP4, captions, thumbnail, license and chaptered YouTube description are written to `.local/swarm/upload/`. The complete render is excluded from source control. To revise the narration, edit `content/swarm-lecture/script.json` and run `python scripts/swarm_voice.py PATH_TO_PHYSICS_COURSE_TOOLKIT` from the toolkit’s configured Kokoro environment. It regenerates the WAV, frame timings and caption files. Export the refreshed narration using `ffmpeg -y -i .local/swarm/narration.wav -sample_fmt s16 content/swarm-lecture/narration.flac` and rebuild the film.

## Publish and check

The Pages workflow renders the MP4 while the YouTube ID is pending. The section embeds one native H5P Interactive Video. The same three question times, explanation jumps and chapter marks are derived from the measured scene boundaries. A separate original film and full research clips are available below it.

Upload the master and English SRT to YouTube Studio and enable embedding. Confirm playback and compare the duration and distinctive frames at 1:35 (discovery network), 2:55 (projection), and 4:30 (held-out error). Put the verified ID in `content/swarm-lecture/edition.json`. Rebuilding switches the player and downloadable H5P activity to YouTube. The website build and native-package import checks run in GitHub Actions.

The verified YouTube upload is [How an AI Swarm Learns](https://youtu.be/vynqBpDNjmc). For either edition, run `node scripts/check-swarm-player.mjs SECTION_10_PAGE_URL` with Playwright Chromium installed, or supply a local browser path through `CHROME_PATH`. It exercises every pause, incorrect answer, feedback, review, retry and correct answer at two viewport widths.


# Rebuilding the Session 12 lecture

The revised 12:10.70 lecture uses an original script, eleven illustrated chapters, a locally synthesized stock narrator and optional English captions. The distribution file is [session12.mp4](../../../web/lesson-12/media/session12.mp4). [Read the transcript](../../../web/lesson-12/media/transcript.txt) or inspect the [measured chapter and cue times](../../../web/lesson-12/media/chapters.json). An individual chapter can be revised by changing its spoken cues in story.json and illustrations in Lecture.jsx and DiscoveryDiagrams.jsx. [Original 6:19 edition with its recorded provenance](https://github.com/ph7klw76/AIagentsinSTEM/tree/784864b9fe78e9f647517bef0807e1d76e4dd59b/content/session-12/video) · [Original distribution MP4 at that commit](https://github.com/ph7klw76/AIagentsinSTEM/blob/784864b9fe78e9f647517bef0807e1d76e4dd59b/web/lesson-12/media/session12.mp4).

## What the images mean

* The first row shows four positions, each admitting either of two bond lengths. The middle two labels exchange places in the lower row. Moving a drawing represents a permutation of computational coordinates. The molecular geometry, integrals and physical energy are unchanged by relabeling.
* The two-level probability bars have energies 0 and 4 in illustrative units. Their mean for excited-state probability 1/4 is exactly 1. For the gap picture, Manim draws the true unit direction, the projected direction and the orthogonal residual at a common scale. The squared residual fraction is the squared sine of the angle. In a two-level model the penalty is exactly the gap times this fraction. It is a lower bound in a multilevel system.
* The fixed-order bound is computed by summing binomial eigenvalue shells until they contain the required ground-state mass. The sorted-rank check uses the lower Gram eigenvalue bound and the specified physical gap and interaction margins. The 32-fragment statement is about one shared linear space at every allowed geometry. Its sufficient spacing is above 10²⁴ bohr.
* The methane bars draw the oppositely signed patterns (2, −1, −1) and (−2, 1, 1), in arbitrary common displacement units. Their RMS changes match and their signed products differ. The plotted test error maxima are drawn from the archived finite-basis methane calculation. The small field cartoon draws the lower eigenvalue of the two-level matrix with diagonal (−1,1) and off-diagonal t. The adjacent molecular timing comparison uses the archived complete, outward-audited costs. The [Session 12 evidence and numerical replay](../../../web/lesson-12/reproduce.html) provide the primary sources and checks for the molecular results.

## Where the proof and the prompts enter the film

At 2:14 the video introduces the two weights (1+s)/2 and (1−s)/2 of an equal local mixture and the base-two entropy of those weights. This connects quantum source coding to the leading fixed-order log dimension. At 4:27 the lesson gives the upper and lower arguments for 33. The sorted binary products have overlaps s to the power |i−j|. The least Gram eigenvalue is at least κ=(1−s)/(1+s). If a rank-32 space tried to accommodate 33 equally weighted products, it would discard at least κ/33 on average. The rigorous molecular endpoints give κ/33 > 0.002893 and an energy-permitted loss < 0.000416. The admissible shared space may include entangled vectors. This proof uses prior change-point matrix structure to answer an energy question. [Schumacher, Quantum coding](https://doi.org/10.1103/PhysRevA.51.2738) · [Sentís et al., Quantum Change Point](https://doi.org/10.1103/PhysRevLett.117.150502) · [Full derivations, SI S1–S2](../../../web/lesson-12/evidence/Supporting_Information.pdf)

At 6:07.8 the film tests how the result transfers. It enumerates the fifteen histograms of four sites with three labels, shows the guard conditions and contrasts a mixed-charge failure with a verified dilute H₂/HeH⁺ example. At 9:36.4 the recorded charter, subsequent matched-baseline instruction and retrospective copy-ready prompt are identified separately. A programmatic decision tree routes a failed charge check to a new physical model, a lost timing comparison to a narrower claim, and a surviving bound to prior-art and proof review. The examples describe recorded scientific decisions. [Historical and reusable prompts](../../../web/lesson-12/discovery-prompts.md) · [Roles, handoffs and evidence](../../../web/lesson-12/organization.md)

## Production environment

Use Python 3.12, Node 24, a local headless Chrome or Chromium, and FFmpeg with libx264 and AAC. This edition used Manim 0.22.1 (Cairo camera), Remotion 4.0.539, React 19.2.3, Kokoro-ONNX 0.6.1, ONNX Runtime 1.31.1 on CPU and FFmpeg 9.0.2. The final media audit used PyAV 19.0.2, NumPy and Pillow. The same source can use separately activated Python environments for narration, Manim and verification. Install the system libraries for Manim/Pango required by your platform. LaTeX is optional for these camera frames. The reduced render timeline has 650 keyframes. The encoder reuses the final keyframe of each reveal during the rest of the corresponding measured utterance.

From this video source directory:

~~~sh
# In your narration environment
python -m pip install -r requirements-voice.txt
# In your visual and verification environment
python -m pip install "manim==0.22.1" "av==19.0.2" numpy pillow
# Install the versioned JavaScript dependencies here, or use REMOTION_MODULES
# to point to an existing matching node_modules directory.
npm install
~~~

Download the following two files into a directory called models. The narrator checks both SHA-256 values before starting. The voice is the previously used American English preset am_michael at speed 1.03. Stock synthesis uses no speaker recording. The checked snapshots and software are available from the model and ONNX projects. [Kokoro model card and Apache-2.0 license](https://huggingface.co/hexgrad/Kokoro-82M) · [ONNX model and voice release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1)

| File | SHA-256 |
|---|---|
| [kokoro-v1.0.onnx](https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/kokoro-v1.0.onnx) | beb0d1848dee9a49da392cc3df26958d46cfa35d321edf434f52949153f0df3a |
| [voices-v1.0.bin](https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/voices-v1.0.bin) | bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d |

Use an ignored cache path for WAVs, uncompressed pictures and browser bundles. A rebuild writes into the chosen media output directory. Set CHROME_BINARY to the actual browser executable, or allow the configured renderer to use its installed default browser. The commands below use relative paths from this directory.

~~~sh
python model.py --output figures-model.json
python narrate.py --models models --cache .local --out ../../../web/lesson-12/media
python projection.py --cache .local
node capture.cjs .local
python assemble.py --ffmpeg ffmpeg --cache .local --out ../../../web/lesson-12/media
python audit.py --ffmpeg ffmpeg --cache .local --out ../../../web/lesson-12/media
~~~

capture.cjs seeks the actual Remotion Player to each frame in headless Chromium. A second supported path renders the same composition from the native Remotion headless renderer: replace the capture command with node render.cjs .local. Use a fresh frames directory when switching renderers. The first edition was exercised with both renderers. The revised edition used the Player route for the final render and for checks of the label sizes and encoded frames. The separate FFmpeg pass aligns each reveal with its measured narration group, includes the English text track and chapter markers, and writes the poster from a decoded video frame. A stock FFprobe executable may be supplied with --ffprobe if preferred to PyAV. Remotion has its own license for rendering and use. [Remotion license](https://www.remotion.dev/license)

## Verification

media-check.json records the SHA-256 of the served edition, video and audio durations, frame count, full decode, channel loudness and true peak. sync-check.json records eleven image comparisons against the render source and eleven cross-correlations of delivered audio against the narration WAV. The test also checks the time order and canonical words of all 168 caption cues. Timing uses measured PCM sample offsets. One 1.2-second reveal is drawn per narration group, followed by a visual hold. The revised edition adds 351.35 seconds. Chapter boundaries and all downstream captions were regenerated from measured speech; the original first three chapters retain their timings.

The delivered file has 14,614 frames at 20 fps, English mono AAC and eleven embedded chapters. The mastering and full-decode checks record integrated loudness and true peak in media-check.json. All 1,657 canonical words appear, in order, in the timed captions. Distinctive comparison frames include the Gram matrix at 297.75 s, the incompatible missing-weight bars at 348.75 s, the physical mixed-species check at 440.20 s and the evaluator's branch diagram at 651.25 s. These are measured video seconds. The poster is extracted from the finished video at 297.75 s. The web page also supplies the caption track for players without embedded subtitle support.

For an optional independent speech-recognition check, run check_speech.py with --ffmpeg, --out and --models pointing to an installed Systran/faster-whisper-base snapshot. It transcribes six selected passages from the encoded soundtrack with faster-whisper 1.2.1 on CPU. Canonical captions are available even if an automatic recognizer mishears a chemical term.

The byte hash authenticates this edition. Rendering with different browser builds, platform fonts, codecs or speech libraries can alter bytes and sometimes timing. Rebuild the WAV, captions, chapter file and video together when changing speech. The exact rational rank and two-level checks remain independently reproducible in model.py.

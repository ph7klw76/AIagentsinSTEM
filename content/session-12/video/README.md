# Rebuilding the Session 12 lecture

The 6:19 lecture uses an original script, seven illustrated chapters, a locally synthesized stock narrator and optional English captions. The distribution file is [session12.mp4](../../../web/lesson-12/media/session12.mp4). [Read the transcript](../../../web/lesson-12/media/transcript.txt) or inspect the [measured chapter and cue times](../../../web/lesson-12/media/chapters.json). An individual chapter can be revised by changing its spoken cues in story.json and illustrations in Lecture.jsx.

## What the images mean

* The first row shows four positions, each admitting either of two bond lengths. The middle two labels exchange places in the lower row. Moving a drawing represents a permutation of computational coordinates. The molecular geometry, integrals and physical energy are unchanged by relabeling.
* The two-level probability bars have energies 0 and 4 in illustrative units. Their mean for excited-state probability 1/4 is exactly 1. For the gap picture, Manim draws the true unit direction, the projected direction and the orthogonal residual at a common scale. The squared residual fraction is the squared sine of the angle. In a two-level model the penalty is exactly the gap times this fraction. It is a lower bound in a multilevel system.
* The fixed-order bound is computed by summing binomial eigenvalue shells until they contain the required ground-state mass. The sorted-rank check uses the lower Gram eigenvalue bound and the specified physical gap and interaction margins. The 32-fragment statement is about one shared linear space at every allowed geometry. Its sufficient spacing is above 10²⁴ bohr.
* The methane bars draw the oppositely signed patterns (2, −1, −1) and (−2, 1, 1), in arbitrary common displacement units. Their RMS changes match and their signed products differ. The plotted test error maxima are drawn from the archived finite-basis methane calculation. The small field cartoon draws the lower eigenvalue of the two-level matrix with diagonal (−1,1) and off-diagonal t. The adjacent molecular timing comparison uses the archived complete, outward-audited costs. The [Session 12 evidence and numerical replay](../../../web/lesson-12/reproduce.html) provide the primary sources and checks for the molecular results.

## Production environment

Use Python 3.12, Node 24, a local headless Chrome or Chromium, and FFmpeg with libx264 and AAC. This edition used Manim 0.22.1 (Cairo camera), Remotion 4.0.539, React 19.2.3, Kokoro-ONNX 0.6.1, ONNX Runtime 1.31.1 on CPU and FFmpeg 9.0.2. The final media audit used PyAV 19.0.2, NumPy and Pillow. The same source can use separately activated Python environments for narration, Manim and verification. Install the system libraries for Manim/Pango required by your platform. LaTeX is optional for these camera frames. The reduced render timeline has 390 keyframes. The encoder reuses the final keyframe of each reveal during the rest of the corresponding measured utterance.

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

capture.cjs seeks the actual Remotion Player to each frame in headless Chromium. A second supported path renders the same composition from the native Remotion headless renderer: replace the capture command with node render.cjs .local. Use a fresh frames directory when switching renderers. Both rendering paths were exercised. The final font sizes, labels and encoded delivery were checked through the Player route. The separate FFmpeg pass aligns each reveal with its measured narration group, includes the English text track and chapter markers, and writes the poster from a decoded video frame. A stock FFprobe executable may be supplied with --ffprobe if preferred to PyAV. Remotion has its own license for rendering and use. [Remotion license](https://www.remotion.dev/license)

## Verification

media-check.json records the SHA-256 of the served edition, video and audio durations, frame count, full decode, channel loudness and true peak. sync-check.json records seven image comparisons against the render source and seven cross-correlations of delivered audio against the narration WAV. The test also checks the time order and canonical words of all 87 caption cues. Timing uses measured PCM sample offsets. One 1.2-second reveal is drawn per narration group, followed by a visual hold. This is the initial Session 12 timeline.

The delivered file has 7,587 frames at 20 fps, English mono AAC and seven chapters. Integrated loudness is −16.31 LUFS and true peak is −1.03 dBTP. Independent speech-recognition spot checks at 0, 61.55, 225.20 and 295.50 seconds recovered the hydrogen example, probability argument, methane sign change and the four quoted field timings. Small grammatical transcription differences occurred. Caption text comes from the spoken script. The web page provides its own accessible caption track for players without embedded subtitle support.

The byte hash authenticates this edition. Rendering with different browser builds, platform fonts, codecs or speech libraries can alter bytes and sometimes timing. Rebuild the WAV, captions, chapter file and video together when changing speech. The exact rational rank and two-level checks remain independently reproducible in model.py.

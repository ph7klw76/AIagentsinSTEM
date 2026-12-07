import fs from 'node:fs/promises';
import {html, writeActivity} from './h5p.mjs';

export async function readSwarmLesson() {
  const read = async name => JSON.parse(await fs.readFile('content/swarm-lecture/' + name + '.json', 'utf8'));
  const [script, timing, edition] = await Promise.all(['script', 'timing', 'edition'].map(read));
  const chapters = timing.scenes.map(scene => ({time: scene.start / timing.fps, label: scene.title}));
  const questions = script.questions.map(q => ({
    id: q.id, prompt: q.prompt, answers: q.answers,
    time: Math.ceil(timing.scenes[q.scene].hold / timing.fps) + 0.2,
    review: chapters[q.scene].time
  }));
  return {
    id: '10', order: '10', title: script.title, frames: timing.frames,
    outcome: 'Predict how a stress law is tested, how individual agents retain experience, and what another round can do to held-out error.',
    youtubeId: edition.youtubeId,
    mediaUrl: edition.youtubeId ? undefined : 'https://ph7klw76.github.io/AIagentsinSTEM/lesson-10/swarm.mp4',
    captionUrl: 'https://ph7klw76.github.io/AIagentsinSTEM/lesson-10/swarm.vtt',
    chapters, questions, question: questions[0]
  };
}

export async function buildSwarm(context, output, {localMediaUrl} = {}) {
  const lesson = await readSwarmLesson();
  const page = output + '/lesson-10/index.html';
  await fs.copyFile('content/swarm-lecture/Research_LICENSE.txt', output + '/lesson-10/Research_LICENSE.txt');
  const source = await fs.readFile(page, 'utf8');
  let section = '';
  if (localMediaUrl || lesson.mediaUrl || lesson.youtubeId) {
    if (lesson.youtubeId && !/^[a-zA-Z0-9_-]{11}$/.test(lesson.youtubeId)) throw Error('Invalid section 10 YouTube ID');
    if (localMediaUrl) lesson.captionUrl = new URL('swarm.vtt',localMediaUrl).href;
    await writeActivity(lesson, context, {prefix: output, localMediaUrl});
    const original = lesson.youtubeId ? '<a href="https://youtu.be/' + lesson.youtubeId + '">Watch on YouTube</a> · ' : '';
    const download = localMediaUrl ? '' : ' · <a href="../downloads/lesson-10.h5p" download>Download the H5P activity</a>';
    section = '<h2>' + html(lesson.title) + '</h2><p>Watch the simulated crystals deform and follow a shared measurement into a stress law. The lecture pauses for three predictions.</p>' +
      '<iframe id="swarm-player" src="../exports/lesson-10.html" title="How a swarm learns from experiments, with three prediction questions" allow="fullscreen; encrypted-media" allowfullscreen></iframe>' +
      '<p>' + original + '<a href="../exports/lesson-10.html">Open the full-size interactive lecture</a> · <a href="swarm.srt" download>Download English captions</a>' + download + '</p><p>Research animations by Markus J. Buehler and MIT LAMM, excerpted and slowed for this lecture. <a href="Research_LICENSE.txt">Research footage license</a>.</p>';
  }
  await fs.writeFile(page, source.replace('<!-- swarm-lecture -->', section));
}


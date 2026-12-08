import fs from 'node:fs/promises';
import {writeActivity} from './h5p.mjs';

export async function buildQuantum(context, output) {
  for (const name of ['quantum-master-prompt.md', 'discovery-prompts.md']) {
    await fs.copyFile('docs/section-11/' + name, output + '/lesson-11/' + name);
  }
  const timeline = JSON.parse(await fs.readFile('content/quantum-lecture/timeline.json', 'utf8'));
  const predict = timeline.find(scene => scene.key === 'original4');
  const question = {
    id: 'nitrogen-rank-two',
    time: predict.start / 30 + predict.speechSeconds + 0.5,
    review: predict.start / 30,
    windowSeconds: 3,
    prompt: 'Which rank-two choices preserve both axial and inversion symmetry in this five-orbital parent?',
    answers: [
      {text:'Either complete π pair can be retained.', correct:true, feedback:'Each π doublet transforms together. The two doublets have distinct inversion parity.'},
      {text:'Any two of the five orbitals may be retained.', correct:false, feedback:'Selecting a single member of a π pair breaks axial symmetry. Count whole irreducible blocks.'},
      {text:'A σ orbital and one member of either π pair may be retained.', correct:false, feedback:'The lone σ orbital cannot supply a second singlet. Splitting the π pair changes the symmetry.'}
    ]
  };
  const base = 'https://ph7klw76.github.io/AIagentsinSTEM/lesson-11/nitrogen/';
  const activity = {embeddedChapters:true,id:'11',order:'11',title:'How a scientific team improves from one round to the next',
    frames:timeline.at(-1).start + timeline.at(-1).frames,
    chapters:timeline.map(s=>({time:s.start/30,label:s.title})),question,questions:[question],
    mediaUrl:base+'nitrogen.mp4',captionUrl:base+'nitrogen.vtt',
    outcome:'Follow an autonomous discovery round, trace a revised agent instruction into the next experiment, and test the limits of nitrogen orbital selection.'
  };
  await writeActivity(activity,context,{prefix:output});
  await writeActivity({...activity,id:'11-nitrogen'},context,{prefix:output});
}

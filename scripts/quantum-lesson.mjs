import fs from 'node:fs/promises';
import {writeActivity} from './h5p.mjs';

export async function buildQuantum(context, output) {
  const timeline = JSON.parse(await fs.readFile('content/quantum-lecture/timeline.json', 'utf8'));
  const predict = timeline[4];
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
  await writeActivity({embeddedChapters:true,id:'11-nitrogen',order:'11',title:'When should a quantum research team change its hypothesis?',
    frames:timeline.at(-1).start + timeline.at(-1).frames,
    chapters:timeline.map(s=>({time:s.start/30,label:s.title})),question,questions:[question],
    mediaUrl:base+'nitrogen.mp4',captionUrl:base+'nitrogen.vtt',
    outcome:'Predict the symmetry-allowed orbital spaces and test whether a new ranking can improve the nitrogen gap.'
  },context,{prefix:output});
}

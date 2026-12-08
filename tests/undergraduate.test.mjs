import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import AdmZip from 'adm-zip';
import {frozenLesson} from '../scripts/frozen-lesson.mjs';

test('Section 11 serves the nitrogen activity and both complete research prompts', async () => {
 const lesson = await fs.readFile('dist/lesson-11/index.html', 'utf8');
 assert.ok(lesson.includes('src="../exports/lesson-11.html"'));
 for (const file of ['paper.pdf', 'paper.html', 'davidson-reproduction.zip', 'reproduce.html',
  'REPRODUCIBILITY.md', 'cases.csv', 'convergence.csv', 'summary.json', 'convergence.svg']) {
  const asset = 'lesson-11/research/' + file;
  assert.ok(lesson.includes('="research/' + file + '"'), file);
  assert.deepEqual(await fs.readFile('dist/' + asset), await fs.readFile('web/' + asset));
 }
 for (const diagram of ['discovery-workflow.svg', 'discovery-workflow-mobile.svg']) {
  assert.ok(lesson.includes('="' + diagram + '"'));
  assert.equal(await fs.readFile('dist/lesson-11/' + diagram, 'utf8'),
   await fs.readFile('web/lesson-11/' + diagram, 'utf8'));
 }
 for (const name of ['quantum-master-prompt.md', 'discovery-prompts.md']) {
  assert.ok(lesson.includes('href="' + name + '"'));
  assert.equal(await fs.readFile('dist/lesson-11/' + name, 'utf8'),
   await fs.readFile('docs/section-11/' + name, 'utf8'));
 }
 const activity = JSON.parse(new AdmZip('dist/downloads/lesson-11.h5p').readAsText('content/content.json')).interactiveVideo;
 assert.ok(activity.video.files[0].path.endsWith('/lesson-11/nitrogen/nitrogen.mp4'));
 assert.equal(activity.assets.bookmarks.length, 22);
});

test('undergraduate force cases and three prediction holds match the delivered edition',async()=>{
 const data=JSON.parse(await fs.readFile('web/lesson-11/mechanics.json','utf8'));
 for(const row of data.ramp){
  const angle=row.theta*Math.PI/180;
  assert.equal(row.regime==='static',Math.tan(angle)<=.65);
  assert.ok(Math.abs(row.demand-row.friction-2*row.a)<1e-10);
 }
 for(const row of data.pulley){
  assert.ok(Math.abs(19.62-(5+row.disk_mass/2)*row.a)<1e-10);
  assert.ok(Math.abs(row.T2-row.T1-row.disk_mass*row.a/2)<1e-10);
 }
 assert.ok(Math.abs(data.angles[1].a-7.515)<.001);
 const lesson=await frozenLesson();
 const iv=JSON.parse(new AdmZip('dist/downloads/lesson-11-archive.h5p').readAsText('content/content.json')).interactiveVideo;
 assert.equal(iv.video.files[0].path,lesson.mediaUrl||'https://www.youtube.com/watch?v='+lesson.youtubeId);
 assert.equal(iv.assets.bookmarks.length,lesson.chapters.length);
 const timing=JSON.parse(await fs.readFile('content/frozen-lecture/timing.json','utf8'));
 assert.equal(iv.assets.interactions.length,3);
 for(const [i,q] of iv.assets.interactions.entries()){
  const scene=timing.scenes[lesson.questions[i].scene];
  assert.equal(q.pause,true);
  assert.ok(q.duration.from>=scene.hold/30 && q.adaptivity.correct.seekTo<scene.end/30);
  assert.equal(q.adaptivity.wrong.seekTo,scene.start/30);
 }
});


test('Astra replay kit reproduces the blind trial and preserves earlier quiz pauses',async()=>{
 const {execFileSync}=await import('node:child_process');
 const zip=new AdmZip('dist/lesson-11/astra-skill-replay.zip');
 const record=JSON.parse(zip.readAsText('astra-replay.json'));
 assert.equal(record.model,'gpt-6.2-astra');
 assert.equal(record.proposal.target,'skills/solver/SKILL.md');
 assert.equal(zip.readAsText('astra_replay.py'),await fs.readFile('content/lab/astra_replay.py','utf8'));
 const report=JSON.parse(execFileSync('python',['content/lab/astra_replay.py','score','--record','content/frozen-lecture/astra-replay.json'],{encoding:'utf8'}));
 assert.deepEqual(report.parent.passes,[false,true,false]);
 assert.deepEqual(report.candidate.passes,[true,true,true]);
 const lesson=await frozenLesson();
 assert.deepEqual(lesson.questions.map(q=>q.time),[34.2,111.2,182.2]);
 assert.equal(lesson.chapters[7].time,266.2);
 assert.equal(lesson.chapters[8].label,'Test the Astra edit');
});

test('section 11 materials ship the complete prompt, executable references and eight ablations',async()=>{
 const zip=new AdmZip('dist/lesson-11/section-11-materials.zip');
 const prompt=await fs.readFile('docs/section-11/codex-master-prompt.md','utf8');
 assert.equal(zip.readAsText('docs/section-11/codex-master-prompt.md'),prompt);
 assert.equal(await fs.readFile('dist/lesson-11/codex-master-prompt.md','utf8'),prompt);
 const {execFileSync}=await import('node:child_process');
 const report=JSON.parse(execFileSync('python',['content/lab/physics_benchmark.py'],{encoding:'utf8'}));
 assert.equal(report.ablations.length,8);
 assert.equal(report.ablations[7].mean_absolute_error_m_s2,0);
 assert.equal(report.rc_handoff_transfer.True.correct,3);
 assert.equal(report.rc_handoff_transfer.False.correct,2);
 for(const path of ['docs/section-11/evolution-pseudocode.md','docs/section-11/team-protocols.md','content/lab/physics_benchmark.py','docs/section-11/skill-revisions/candidate/skills/solver/SKILL.md'])assert.ok(zip.getEntry(path),path);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import AdmZip from 'adm-zip';
import {readSwarmLesson} from '../scripts/swarm-lesson.mjs';

test('all swarm predictions pause inside measured silence before their answer scenes',async()=>{
 const lesson=await readSwarmLesson();
 const timing=JSON.parse(await fs.readFile('content/swarm-lecture/timing.json','utf8'));
 const zip=new AdmZip('dist/downloads/lesson-10.h5p');
 const iv=JSON.parse(zip.readAsText('content/content.json')).interactiveVideo;
 assert.equal(iv.assets.interactions.length,3);
 assert.equal(lesson.chapters.length,8);
 assert.ok(lesson.frames/30<720);
 assert.equal(iv.video.files[0].path,lesson.mediaUrl || 'https://www.youtube.com/watch?v='+lesson.youtubeId);
 for(const [i,interaction] of iv.assets.interactions.entries()){
  const scene=timing.scenes[[1,3,5][i]];
  assert.equal(interaction.pause,true);
  assert.ok(interaction.duration.from>=scene.hold/30);
  assert.ok(interaction.adaptivity.correct.seekTo<scene.end/30);
  assert.equal(interaction.adaptivity.wrong.seekTo,scene.start/30);
  assert.equal(interaction.action.params.answers.filter(a=>a.correct).length,1);
 }
 const page=await fs.readFile('dist/lesson-10/index.html','utf8');
 assert.ok(page.includes('src="../exports/lesson-10.html"'));
 assert.ok(page.includes('href="../downloads/lesson-10.h5p"'));
});


import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {expect} from '@playwright/test';
import {readSwarmLesson} from './swarm-lesson.mjs';

import {frozenLesson} from './frozen-lesson.mjs';
const section11=process.argv.includes('--section11');
const standalone=process.argv.includes('--standalone');
const lesson = section11 ? await frozenLesson() : await readSwarmLesson();
const url = process.argv[2];
if (!url) throw Error('Supply the URL of the lesson to exercise.');
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
try {
 for (const width of [1280,390]) {
  const page = await browser.newPage({viewport:{width,height:860}});
  // During CI, test the artifact that is about to deploy under its repository subpath.
  if (process.env.SWARM_LOCAL_ARTIFACT==='1' && lesson.mediaUrl) {
   const site=new URL(url);
   if(site.hostname!=='127.0.0.1') throw Error('Expected a local staging site');
   for(const source of [lesson.mediaUrl,lesson.captionUrl]) {
    const destination=new URL(new URL(source).pathname,site.origin).href;
    await page.route(source,route=>route.fulfill({status:307,headers:{location:destination,'access-control-allow-origin':'*'}}));
   }
  }
  await page.goto(url, {waitUntil:'domcontentloaded'});
  const player = standalone ? page : page.frameLocator(section11 ? '#frozen-player' : '#swarm-player');
  const root = player.locator('body');
  await player.getByRole('button',{name:'Play (k)',exact:true}).click();
  const video = lesson.youtubeId && !process.argv.includes('--local-media')
    ? player.frameLocator('iframe[id^="h5p-youtube-"]').locator('video').first()
    : player.locator('video');
  const state=()=>video.evaluate(v=>({time:v.currentTime,paused:v.paused,width:v.videoWidth,duration:v.duration}));
  await expect.poll(async()=>(await state()).time,{timeout:30000}).toBeGreaterThan(0);
  assert.ok(Math.abs((await state()).duration-lesson.frames/30)<1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
  const atCheckpoint=(v,q)=>v.paused && v.time>=q.time-.3 && v.time<=q.time+(q.windowSeconds??.8);
  const crossCheckpoint=async q=>{
   const start=q.time-2.5;
   await root.evaluate((el,from)=>{
    const iv=el.ownerDocument.defaultView.H5P.instances[0];iv.pause();iv.seek(from);
   },start);
   await expect.poll(async()=>{const v=await state();return v.paused && Math.abs(v.time-start)<0.7;},{timeout:12000}).toBe(true);
   await player.getByRole('button',{name:'Play (k)',exact:true}).press('Enter');
   await expect.poll(async()=>atCheckpoint(await state(),q),{timeout:45000,message:'Pause at '+q.id}).toBe(true);
  };
  for (const q of lesson.questions) {
   await crossCheckpoint(q);
   const right = q.answers.find(a=>a.correct);
   const wrong = q.answers.find(a=>!a.correct);
   const choose = a => player.getByRole('radio',{name:a.text});
   const check = player.getByRole('button',{name:/^Check the answers/});
   for (let n=0;n<60 && !await choose(right).isVisible();n++) {
    const launch=player.getByRole('button',{name:'Multiple Choice',exact:true});
    if(await launch.isVisible()) await launch.press('Enter');
    await page.waitForTimeout(200);
   }
   // The narrow player can expose the quiz through its accessible launcher.
   await choose(right).waitFor({timeout:5000});
   const actual=await state();
   assert.ok(actual.width>=240 && atCheckpoint(actual,q), JSON.stringify(actual));
   await choose(wrong).check();
   await check.click();
   await player.getByText(wrong.feedback,{exact:true}).waitFor();
   await player.getByRole('button',{name:/Review the explanation/}).click();
   await expect.poll(async()=>Math.abs((await state()).time-q.review),{timeout:10000}).toBeLessThan(3);
   await crossCheckpoint(q);
   const launcher=player.getByRole('button',{name:'Multiple Choice',exact:true});
   for(let n=0;n<60 && !await choose(right).isVisible();n++){
    if(await launcher.isVisible())await launcher.press('Enter');
    await page.waitForTimeout(200);
   }
   await choose(right).check();
   await check.click();
   await player.getByText('You got 1 out of 1 points',{exact:true}).waitFor();
   await player.getByRole('button',{name:/Continue with video/}).click();
   console.log(width,q.id,actual.time.toFixed(2),'s: pause, feedback, review, retry, 1/1');
  }
  if(section11){
   await root.evaluate((el,duration)=>{const iv=el.ownerDocument.defaultView.H5P.instances[0];iv.seek(duration-5);iv.play();},lesson.frames/30);
   await player.locator('.h5p-interaction.h5p-end-summary').press('Enter');
   await player.getByRole('radio',{name:lesson.question.answers.find(a=>a.correct).text,exact:true}).check();
   await player.getByRole('radio',{name:'Preserve inputs, versions, assumptions and outputs so another scientist can check the claim.',exact:true}).check();
   await player.getByRole('button',{name:/Continue$/}).click();
   console.log(width,'Summary passed');
  }
  await page.close();
 }
} finally {await browser.close();}


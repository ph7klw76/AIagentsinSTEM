import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readSwarmLesson} from './swarm-lesson.mjs';

const lesson = await readSwarmLesson();
const url = process.argv[2];
if (!url) throw Error('Supply the URL of the section 10 page to exercise.');
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
try {
 for (const width of [1280,390]) {
  const page = await browser.newPage({viewport:{width,height:860}});
  // During CI, test the artifact that is about to deploy under its repository subpath.
  if (process.env.SWARM_LOCAL_ARTIFACT==='1') {
   const site=new URL(url);
   if(site.hostname!=='127.0.0.1') throw Error('Expected a local staging site');
   for(const source of [lesson.mediaUrl,lesson.captionUrl]) {
    const destination=new URL(new URL(source).pathname,site.origin).href;
    await page.route(source,route=>route.fulfill({status:307,headers:{location:destination,'access-control-allow-origin':'*'}}));
   }
  }
  await page.goto(url, {waitUntil:'domcontentloaded'});
  const player = page.frameLocator('#swarm-player');
  const root = player.locator('body');
  await player.getByRole('button',{name:'Play (k)',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('#swarm-player')?.contentDocument?.querySelector('video')?.currentTime>0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
  const crossCheckpoint=async q=>{
   const start=q.time-2.5;
   await root.evaluate((el,from)=>{
    const iv=el.ownerDocument.defaultView.H5P.instances[0];iv.pause();iv.seek(from);
   },start);
   await page.waitForFunction(from=>{
    const v=document.querySelector('#swarm-player').contentDocument.querySelector('video');
    return v.paused && !v.seeking && Math.abs(v.currentTime-from)<0.2;
   },start);
   await player.getByRole('button',{name:'Play (k)',exact:true}).press('Enter');
   await page.waitForFunction(at=>{
    const v=document.querySelector('#swarm-player').contentDocument.querySelector('video');
    return v.paused && Math.abs(v.currentTime-at)<0.8;
   },q.time,{timeout:8000});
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
   await page.waitForFunction(()=>document.querySelector('#swarm-player').contentDocument.querySelector('video').paused,undefined,{timeout:2500});
   const actual=await root.evaluate(el=>{
    const video=el.ownerDocument.querySelector('video');
    return {paused:video.paused,time:video.currentTime,width:video.videoWidth};
   });
   assert.ok(actual.paused && actual.width===1920 && Math.abs(actual.time-q.time)<0.8, JSON.stringify(actual));
   await choose(wrong).check();
   await check.click();
   await player.getByText(wrong.feedback,{exact:true}).waitFor();
   await player.getByRole('button',{name:/Review the explanation/}).click();
   await page.waitForFunction(({target})=>{
    const media=document.querySelector('#swarm-player').contentDocument.querySelector('video');
    return Math.abs(media.currentTime-target)<3;
   },{target:q.review});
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
  await page.close();
 }
} finally {await browser.close();}


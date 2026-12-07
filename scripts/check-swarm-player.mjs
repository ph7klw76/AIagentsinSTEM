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
  await page.goto(url, {waitUntil:'domcontentloaded'});
  const player = page.frameLocator('#swarm-player');
  const root = player.locator('body');
  await player.getByRole('button',{name:'Play (k)',exact:true}).waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
  for (const q of lesson.questions) {
   await root.evaluate((el,time)=>{
    const iv=el.ownerDocument.defaultView.H5P.instances[0];
    iv.seek(time-1.6);
    iv.play();
   },q.time);
   const right = q.answers.find(a=>a.correct);
   const wrong = q.answers.find(a=>!a.correct);
   const choose = a => player.getByRole('radio',{name:a.text,exact:true});
   const check = player.getByRole('button',{name:/^Check the answers/});
   for (let n=0;n<60 && !await choose(right).isVisible();n++) {
    const launch=player.getByRole('button',{name:'Multiple Choice',exact:true});
    if(await launch.isVisible()) await launch.press('Enter');
    await page.waitForTimeout(200);
   }
   await choose(right).waitFor({timeout:5000});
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
   await root.evaluate((el,time)=>{
    const iv=el.ownerDocument.defaultView.H5P.instances[0];iv.seek(time-1.6);iv.play();
   },q.time);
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


// Run from the course root. Give the deployed lesson URL to test the public site.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {pipeline} from 'node:stream';

const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve('web');
const prefix = '/AIagentsinSTEM/';
const sha = buffer => crypto.createHash('sha256').update(buffer).digest('hex');
const verifiedMedia = JSON.parse(fs.readFileSync('content/session-12/video/media-check.json','utf8'));
const types = {html:'text/html',css:'text/css',js:'text/javascript',mp4:'video/mp4',
  vtt:'text/vtt',json:'application/json',jpg:'image/jpeg',svg:'image/svg+xml',png:'image/png',
  txt:'text/plain',pdf:'application/pdf',py:'text/plain',zip:'application/zip'};
let server, browser;
const evidence = {contexts:[], documents:[], byteChecks:{}};
try {
  let url = process.argv[2];
  if (!url) {
    server = http.createServer((req,res) => {
      const route = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if (!route.startsWith(prefix)) {res.writeHead(404).end(); return;}
      const file = path.resolve(root,route.slice(prefix.length)+(route.endsWith('/')?'index.html':''));
      if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404).end(); return;
      }
      const size=fs.statSync(file).size;
      const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
      const start=match?Number(match[1]):0;
      const end=match&&match[2]?Math.min(size-1,Number(match[2])):size-1;
      if (start>end || start>=size) {res.writeHead(416).end(); return;}
      const headers={'Content-Type':types[path.extname(file).slice(1)]||'application/octet-stream',
        'Content-Length':end-start+1,'Accept-Ranges':'bytes'};
      if (match) headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
      res.writeHead(match?206:200,headers);
      if (req.method==='HEAD') res.end(); else pipeline(fs.createReadStream(file,{start,end}),res,()=>{});
    });
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    url='http://127.0.0.1:'+server.address().port+prefix+'lesson-12/';
  }
  if (!url.endsWith('/')) url+='/';
  evidence.url=url;
  browser=await chromium.launch({headless:true,
    ...(process.env.CHROME_BINARY?{executablePath:process.env.CHROME_BINARY}:{}),
    args:['--autoplay-policy=no-user-gesture-required']});
  for (const viewport of [{width:1280,height:840},{width:390,height:844}]) {
    const page=await browser.newPage({viewport});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    assert.equal(response.status(),200);
    assert.equal(await page.locator('h1').count(),1);
    await page.locator('#sites button').first().waitFor({state:'visible'});
    const layout=await page.evaluate(()=>({vw:innerWidth,width:document.documentElement.scrollWidth}));
    assert(layout.width<=layout.vw+1,JSON.stringify(layout));
    await page.locator('#weight').press('End');
    assert.match(await page.locator('#mix-formula strong').innerText(),/^10[.,]00/);
    await page.locator('#reset').click();
    const sites=page.locator('#sites button'); assert.equal(await sites.count(),4);
    const read=page.locator('#sorting-output');
    const original=await read.innerText(); await sites.first().click();
    assert.notEqual(await read.innerText(),original);
    await page.locator('#reset').click(); assert.equal(await read.innerText(),original);
    const video=page.locator('video');
    await video.evaluate(async v=>{v.muted=true;await v.play();});
    await page.waitForFunction(()=>document.querySelector('video').currentTime>1,{},{timeout:30000});
    const media=await video.evaluate(v=>({duration:v.duration, width:v.videoWidth,height:v.videoHeight,
      frames:v.getVideoPlaybackQuality().totalVideoFrames,source:v.currentSrc}));
    assert(Math.abs(media.duration-verifiedMedia.durationSeconds)<0.1&&media.width===verifiedMedia.width&&media.frames>0);
    const chapters=JSON.parse(fs.readFileSync(path.join(root,'lesson-12/media/chapters.json'),'utf8'));
    const chapterButtons=page.locator('#chapter-list button');
    assert.equal(await chapterButtons.count(),chapters.length);
    const revisedChapters=['information','exact-rank','guards','prompts'].map(id=>{
      const chapter=chapters.find(c=>c.id===id);
      assert(chapter,'Missing chapter: '+id);
      return chapter;
    });
    for(const chapter of revisedChapters){
      await chapterButtons.filter({hasText:chapter.title}).click();
      await page.waitForFunction(start=>Math.abs(document.querySelector('video').currentTime-start)<2,
        chapter.start,{timeout:10000});
    }
    const frames=[];
    for (const chapter of revisedChapters.filter(c=>['exact-rank','prompts'].includes(c.id))) {
      const cue=chapter.cues.at(-2);
      const seconds=Math.floor((cue.start+cue.end)/2);
      const frame=await video.evaluate(async (v,seconds)=>{
        v.pause(); const done=new Promise(r=>v.addEventListener('seeked',r,{once:true}));
        v.currentTime=seconds;await done;
        const c=document.createElement('canvas'); c.width=160;c.height=90;
        c.getContext('2d').drawImage(v,0,0,160,90);return c.toDataURL('image/png');
      },seconds);
      frames.push({chapter:chapter.id,seconds,sha256:sha(Buffer.from(frame.split(',')[1],'base64'))});
    }
    assert.notEqual(frames[0].sha256,frames[1].sha256);
    const captions=await video.evaluate(v=>({count:v.textTracks[0]?.cues?.length,lang:v.textTracks[0]?.language}));
    assert(captions.count>=10&&captions.lang==='en');
    assert.deepEqual(errors,[]);
    evidence.contexts.push({viewport,media,frames,captions,chapterSeeks:revisedChapters.map(c=>c.id)});
    if(process.env.CHECK_SCREENSHOTS){
      fs.mkdirSync(process.env.CHECK_SCREENSHOTS,{recursive:true});await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:path.join(process.env.CHECK_SCREENSHOTS,'course-'+viewport.width+'.png')});
    }
    await page.goto(new URL('algorithm.html',url).href);
    const diagram=page.locator('main img[src="algorithm.svg"]');
    assert(await diagram.isVisible());
    assert(await diagram.evaluate(el=>el.complete&&el.naturalWidth>0));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Flowchart guide overflows viewport');
    if(process.env.CHECK_SCREENSHOTS) await diagram.screenshot({path:path.join(process.env.CHECK_SCREENSHOTS,'diagram-'+viewport.width+'.png')});
    await page.close();
  }
  const ctx=await browser.newContext();
  const home=await ctx.request.get(new URL('../',url).href);assert.equal(home.status(),200);
  assert.match(await home.text(),/href=["'](?:\.\/)?lesson-12\/["']/);
  for(const doc of ['prompts','organization','reproduce','project-charter','novelty','discovery-prompts','algorithm','discovery-method']){
    const resp=await ctx.request.get(new URL(doc+'.html',url).href);assert.equal(resp.status(),200);
    assert.match(await resp.text(),/<h1>/);evidence.documents.push(doc);
  }
  for(const file of ['media/session12.mp4','media/session12.vtt','media/chapters.json','media/transcript.txt','media/poster.jpg',
                      'algorithm.mmd','algorithm.svg','lab.py','evidence/Source_and_Data.zip','evidence/Manuscript.pdf',
                      'evidence/Manuscript.docx','evidence/Supporting_Information.pdf',
                      'evidence/Triple_Zeta_Benchmark.zip','evidence/Four_Electron_Transfer.zip']){
    const href=new URL(file.startsWith('media/')?file+'?v=rank-proof':file,url).href;
    const resp=await ctx.request.get(href,{timeout:120000});assert.equal(resp.status(),200);
    const downloaded=await resp.body();
    const expected=fs.readFileSync(path.join(root,'lesson-12',file));
    // Git normalizes text assets to LF and retains the exact binary bytes.
    const binary=!/\.(py|vtt|json|txt|mmd|svg)$/.test(file);
    const digest=b=>sha(binary?b:Buffer.from(b.toString('utf8').replaceAll('\r\n','\n')));
    assert.equal(digest(downloaded),digest(expected),file);evidence.byteChecks[file]=digest(downloaded);
    if(file==='media/session12.mp4') assert.equal(sha(downloaded),verifiedMedia.sha256);
  }
  console.log(JSON.stringify(evidence,null,2));
} finally {
  if(browser) await browser.close();
  if(server) await new Promise(r=>server.close(r));
}

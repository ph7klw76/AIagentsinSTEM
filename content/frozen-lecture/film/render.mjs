import path from 'node:path';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderMedia} from '@remotion/renderer';
const here=path.dirname(fileURLToPath(import.meta.url));
const out=path.resolve(here,'../../../.local/frozen');
const t=JSON.parse(await fs.readFile(path.resolve(here,'../timing.json'),'utf8'));
const beats=t.scenes.flatMap(s=>{
 const c=t.cues.filter(c=>c.start>=s.start&&c.start<s.end);
 return [s.start,c[Math.max(1,Math.floor(c.length/3))].start,c[Math.max(2,Math.floor(2*c.length/3))].start];
});
const url=await bundle({entryPoint:path.join(here,'lecture.tsx'),outDir:path.join(out,'bundle')});
const exe=process.env.CHROME_PATH;
const browser=await openBrowser('chrome',{browserExecutable:exe});
try{
 const args={serveUrl:url,puppeteerInstance:browser,browserExecutable:exe};
 const composition=await selectComposition({...args,id:'AnimatedBeats'});
 await renderMedia({...args,composition,concurrency:4,codec:'h264',crf:15,pixelFormat:'yuv420p',colorSpace:'bt709',muted:true,outputLocation:path.join(out,'animated-beats.mp4')});
}finally{await browser.close({silent:true});}
function ff(args){
 const r=spawnSync(process.env.FFMPEG_BINARY||'ffmpeg',['-loglevel','error','-y',...args],{cwd:out,stdio:'inherit'});
 if(r.status!==0)throw Error('FFmpeg failed: '+(r.error||r.status));
}
for(const [i,start] of beats.entries()){
 const frames=(beats[i+1]??t.frames)-start;
 ff(['-i','animated-beats.mp4','-vf',`trim=start_frame=${i*24}:end_frame=${(i+1)*24},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=${frames-24}`,'-frames:v',String(frames),'-c:v','libx264','-threads','4','-preset','veryfast','-crf','18','part-'+i+'.mp4']);
}
await fs.writeFile(path.join(out,'parts.txt'),beats.map((_,i)=>"file 'part-"+i+".mp4'").join('\n'));
ff(['-f','concat','-safe','0','-i','parts.txt','-c','copy','build-full.mp4']);


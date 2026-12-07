import fs from 'node:fs/promises';
import {writeActivity} from './h5p.mjs';

export async function frozenLesson(){
 const read=async name=>JSON.parse(await fs.readFile('content/frozen-lecture/'+name+'.json','utf8'));
 const [script,timing,edition]=await Promise.all(['script','timing','edition'].map(read));
 if(edition.youtubeId!==null && !/^[A-Za-z0-9_-]{11}$/.test(edition.youtubeId))throw Error('Invalid section 11 video ID');
 const chapters=timing.scenes.map(s=>({time:s.start/timing.fps,label:s.title}));
 const questions=script.questions.map(q=>({...q,time:Math.ceil(timing.scenes[q.scene].hold/timing.fps)+0.2,review:chapters[q.scene].time}));
 return {id:'11',order:'11',title:script.title,frames:timing.frames,chapters,questions,question:questions[0],youtubeId:edition.youtubeId,
 outcome:'Predict the effect of coupling fluctuations, diagnose a handoff and select an independent test of transfer.'};
}

export async function buildFrozen(context,output,{localMediaUrl}={}){
 const lesson=await frozenLesson();
 const dir=output+'/lesson-11';
 await fs.cp('web/lesson-11',dir,{recursive:true});
 for(const name of ['frozen-scientific-agents.ipynb','scientific_agent_lab.py'])await fs.copyFile('content/lab/'+name,dir+'/'+name);
 const page=await fs.readFile(dir+'/index.html','utf8');
 let watch;
 if(localMediaUrl || lesson.youtubeId){
  if(localMediaUrl)lesson.captionUrl=new URL('frozen.vtt',localMediaUrl).href;
  await writeActivity(lesson,context,{prefix:output,localMediaUrl});
  watch='<h2>Watch &amp; Question</h2><p>What can a frozen scientific agent learn? Predict, replay and choose a test as you watch the narrated lecture.</p><iframe id="frozen-player" src="../exports/lesson-11.html" title="Section 11 interactive lecture" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><p><a href="../exports/lesson-11.html">Open the full-size player and chapters</a> · <a href="frozen.srt" download>English captions</a>';
  if(lesson.youtubeId)watch+=' · <a href="https://youtu.be/'+lesson.youtubeId+'">Watch on YouTube</a> · <a href="../downloads/lesson-11.h5p" download>Download H5P</a>';
  watch+='</p>';
 }else{
  await writeActivity(lesson,context,{prefix:output,practice:true});
  watch='<h2>Watch &amp; Question</h2><p>Start with the section 3 video on tools and procedures. Then use the molecular handoff above to decide which inputs a recipient must retain.</p><a class="button" href="../exports/lesson-03.html">Watch the prerequisite with questions</a> <a href="../exports/lesson-11-practice.html">Check your coupling prediction</a>';
 }
 await fs.writeFile(dir+'/index.html',page.replace('<!-- frozen-watch -->',watch));
}


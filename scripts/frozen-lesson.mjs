import fs from 'node:fs/promises';
import AdmZip from 'adm-zip';
import {html,writeActivity} from './h5p.mjs';

export async function frozenLesson(){
 const read=async name=>JSON.parse(await fs.readFile('content/frozen-lecture/'+name+'.json','utf8'));
 const [script,timing,edition]=await Promise.all(['script','timing','edition'].map(read));
 if(edition.youtubeId!==null && !/^[A-Za-z0-9_-]{11}$/.test(edition.youtubeId))throw Error('Invalid section 11 video ID');
 const chapters=timing.scenes.map(s=>({time:s.start/timing.fps,label:s.title}));
 const questions=script.questions.map(q=>({...q,time:Math.ceil(timing.scenes[q.scene].hold/timing.fps)+0.2,review:chapters[q.scene].time,windowSeconds:2.5}));
 return {id:'11-archive',order:'11',title:script.title,frames:timing.frames,chapters,questions,question:questions[0],youtubeId:edition.youtubeId,
 pagesVideoUrl:edition.pagesVideoUrl,mediaUrl:edition.youtubeId?undefined:edition.pagesVideoUrl,captionUrl:new URL('frozen.vtt',edition.pagesVideoUrl).href,
 outcome:'Trace a failure, replay two proposed edits and reload the accepted policy.'};
}

export async function buildFrozen(context,output,{localMediaUrl}={}){
 const lesson=await frozenLesson(),dir=output+'/lesson-11';
 await fs.cp('web/lesson-11',dir,{recursive:true});
 await fs.copyFile('content/frozen-lecture/example-report.json',dir+'/example-report.json');
 for(const name of ['frozen-scientific-agents.ipynb','scientific_agent_lab.py','build_scientific_team.py','build-scientific-team.ipynb'])await fs.copyFile('content/lab/'+name,dir+'/'+name);
 const kit=new AdmZip();
 for(const [source,name] of [['content/frozen-lecture/astra-guide.md','README.md'],['content/frozen-lecture/astra-replay.json','astra-replay.json'],['content/lab/astra_replay.py','astra_replay.py']]){
  kit.addFile(name,await fs.readFile(source));
 }
 await fs.writeFile(dir+'/astra-skill-replay.zip',kit.toBuffer());
 await fs.copyFile('content/frozen-lecture/astra-replay.json',dir+'/astra-replay.json');
 if(localMediaUrl)lesson.captionUrl=new URL('frozen.vtt',localMediaUrl).href;
 await writeActivity(lesson,context,{prefix:output,localMediaUrl});
 if(lesson.youtubeId)await writeActivity({...lesson,id:'11-course',youtubeId:null,mediaUrl:lesson.pagesVideoUrl},context,{prefix:output});
 const alternative=lesson.youtubeId?' · <a href="../exports/lesson-11-course.html">Course-hosted interactive player</a>':'';
 const url=lesson.youtubeId?'https://youtu.be/'+lesson.youtubeId:'build-scientific-intelligence-720p.mp4';
 const watch='<h2>Watch &amp; Question</h2><p>Follow a runnable scientific team from its first trace to a retained release. Predict the trust boundary, the smallest useful edit and the outcome of a costlier proposal.</p><iframe id="frozen-player" src="../exports/lesson-11-archive.html" title="Section 11 interactive system-building lecture" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><p><a href="../exports/lesson-11-archive.html">Full-size interactive player and chapters</a> · <a href="'+url+'">'+(lesson.youtubeId?'Watch on YouTube':'Play the lecture directly')+'</a> · <a href="frozen.srt" download>English captions</a> · <a href="../downloads/lesson-11-archive.h5p" download>Download H5P</a>'+alternative+'</p>';
 const materials=new AdmZip();
 materials.addLocalFolder('docs/section-11','docs/section-11');
 for(const name of ['astra-replay.json','astra-guide.md'])materials.addLocalFile('content/frozen-lecture/'+name,'content/frozen-lecture');
 for(const name of ['physics_benchmark.py','scientific_agent_lab.py','build_scientific_team.py','astra_replay.py','frozen-scientific-agents.ipynb','build-scientific-team.ipynb'])materials.addLocalFile('content/lab/'+name,'content/lab');
 await fs.writeFile(dir+'/section-11-materials.zip',materials.toBuffer());
 const prompt=await fs.readFile('docs/section-11/codex-master-prompt.md','utf8');
 await fs.writeFile(dir+'/codex-master-prompt.md',prompt);
 const page=await fs.readFile(dir+'/archive.html','utf8');
 await fs.writeFile(dir+'/archive.html',page.replace('<!-- frozen-watch -->',watch).replace('<!-- complete-prompt -->',()=>html(prompt)));
}


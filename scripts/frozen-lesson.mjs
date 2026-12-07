import fs from 'node:fs/promises';
import {writeActivity} from './h5p.mjs';

export async function frozenLesson(){
 const read=async name=>JSON.parse(await fs.readFile('content/frozen-lecture/'+name+'.json','utf8'));
 const [script,timing,edition]=await Promise.all(['script','timing','edition'].map(read));
 if(edition.youtubeId!==null && !/^[A-Za-z0-9_-]{11}$/.test(edition.youtubeId))throw Error('Invalid section 11 video ID');
 const chapters=timing.scenes.map(s=>({time:s.start/timing.fps,label:s.title}));
 const questions=script.questions.map(q=>({...q,time:Math.ceil(timing.scenes[q.scene].hold/timing.fps)+0.2,review:chapters[q.scene].time}));
 return {id:'11',order:'11',title:script.title,frames:timing.frames,chapters,questions,question:questions[0],youtubeId:edition.youtubeId,
 mediaUrl:edition.youtubeId?undefined:edition.pagesVideoUrl,captionUrl:new URL('frozen.vtt',edition.pagesVideoUrl).href,
 outcome:'Choose the friction regime, replay an angle handoff and test the torque needed to spin a pulley.'};
}

export async function buildFrozen(context,output,{localMediaUrl}={}){
 const lesson=await frozenLesson(),dir=output+'/lesson-11';
 await fs.cp('web/lesson-11',dir,{recursive:true});
 for(const name of ['frozen-scientific-agents.ipynb','scientific_agent_lab.py'])await fs.copyFile('content/lab/'+name,dir+'/'+name);
 if(localMediaUrl)lesson.captionUrl=new URL('frozen.vtt',localMediaUrl).href;
 await writeActivity(lesson,context,{prefix:output,localMediaUrl});
 const url=lesson.youtubeId?'https://youtu.be/'+lesson.youtubeId:'undergraduate-mechanics-720p.mp4';
 const watch='<h2>Watch &amp; Question</h2><p>Follow the block, angle and rotating disk through three decisions. The narrated lecture pauses before each answer.</p><iframe id="frozen-player" src="../exports/lesson-11.html" title="Section 11 interactive mechanics lecture" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe><p><a href="../exports/lesson-11.html">Full-size interactive player and chapters</a> · <a href="'+url+'">'+(lesson.youtubeId?'Watch on YouTube':'Play the lecture directly')+'</a> · <a href="frozen.srt" download>English captions</a> · <a href="../downloads/lesson-11.h5p" download>Download H5P</a></p>';
 const page=await fs.readFile(dir+'/index.html','utf8');
 await fs.writeFile(dir+'/index.html',page.replace('<!-- frozen-watch -->',watch));
}


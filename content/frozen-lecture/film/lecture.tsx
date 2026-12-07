import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';
import timing from '../timing.json';
import data from '../../../web/lesson-11/mechanics.json';
const light='#f7f3e9',mint='#82e4c1',amber='#ffca81',blue='#95c5f1';
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
function text(x:number,y:number,s:string,size=43,color=light){return <text x={x} y={y} fontFamily="Segoe UI, Arial" fontSize={size} fill={color}>{s}</text>}
function Ramp({deg,travel=0}:{deg:number,travel?:number}){
 return <g transform="translate(145 735)"><path d="M-25 0 H895" stroke={blue} strokeWidth="4"/><g transform={'rotate('+(-deg)+')'}><path d="M0 0 H830" stroke={light} strokeWidth="11"/><rect x={420-travel} y="-76" width="100" height="70" rx="8" fill={mint}/></g></g>
}
function Wheel({turn}:{turn:number}){
 const ds=turn*Math.PI/180*76, dx=ds*Math.cos(Math.PI/6),dy=-ds*.5;
 return <g><path d="M80 830 L600 530 L600 830 Z" fill="#294d58"/><path d={'M'+(335+dx)+' '+(667+dy)+' L633 495 A76 76 0 0 1 748 561 V'+(746+ds)} fill="none" stroke={light} strokeWidth="7"/><g transform={'rotate('+turn+' 672 561)'}><circle cx="672" cy="561" r="76" fill="#244455" stroke={mint} strokeWidth="7"/><line x1="603" x2="741" y1="561" y2="561" stroke={amber} strokeWidth="7"/></g><g transform={'translate('+dx+' '+dy+')'}><rect x="279" y="641" width="105" height="66" fill={blue} transform="rotate(-30 335 670)"/></g><rect x="703" y={744+ds} width="90" height="82" rx="4" fill={amber}/>{text(220,832,'2 kg')}{text(812,815,'3 kg')}</g>
}
function Lecture(){
 const f=useCurrentFrame(),i=timing.scenes.findIndex(s=>f<s.end),s=timing.scenes[i],local=f-s.start,length=s.end-s.start;
 const d=i===1?30+Math.round(16*clamp((local/length-.42)*4)):30,r=data.ramp[d],post=local/length>.44;
 const p=data.pulley[4];
 return <AbsoluteFill style={{background:'#102533'}}><svg viewBox="0 0 1920 1080">
 {text(105,100,'AI AGENTS IN STEM    /    UNDERGRADUATE PHYSICS',32,mint)}
 {text(100,223,s.title,85)}
 {i<4?<Ramp deg={i===3&&post?60:d} travel={i===1&&d>34?Math.min(180,(d-34)**2):i===2||i===3?100*clamp(local/length):0}/>:<Wheel turn={37*clamp(local/150)**2}/>}
 {i===0&&<g>{text(1030,420,'A block released from rest',50)}{text(1030,520,'Mass   2 kg')}{text(1030,600,'Ramp   30° above horizontal')}{text(1030,680,'μₛ   0.65      μₖ   0.30',45,amber)}</g>}
 {i===1&&<g>{text(1030,385,'Required friction',42,blue)}<rect x="1030" y="418" height="40" width={r.demand*34} fill={blue}/>{text(1030,531,'Static friction limit',42,amber)}<rect x="1030" y="565" width={r.capacity*34} height="40" fill={amber}/>{text(1030,701,d+'°    '+r.regime+'    a = '+r.a.toFixed(2)+' m/s²',39,mint)}</g>}
 {i===2&&<g>{text(1030,425,'Message from geometry',44,blue)}{text(1030,567,'“Angle = 30°”',76)}{text(1030,705,'What reference is missing?',45,amber)}</g>}
 {i===3&&<g>{text(1030,418,post?'30° from vertical':'30° above horizontal',55,mint)}{text(1030,551,'Angle above floor   '+(post?'60°':'30°'))}{text(1030,676,'a = '+data.angles[post?1:0].a.toFixed(3)+' m/s²',62,amber)}</g>}
 {i===4&&<g>{text(1020,402,'Uniform disk   2 kg',54,mint)}{text(1020,526,'Taut string · no slip')}{text(1020,630,'Which side pulls harder?',51,amber)}</g>}
 {i===5&&<g>{text(1030,379,'Include rotational inertia',48,mint)}{text(1030,490,'a = '+p.a.toFixed(2)+' m/s²',59)}{text(1030,590,'Incline side   '+p.T1.toFixed(2)+' N')}{text(1030,683,'Hanging side   '+p.T2.toFixed(2)+' N',46,amber)}</g>}
 <line x1="100" x2="1820" y1="893" y2="893" stroke="#5c7786" strokeWidth="2"/>
 {text(100,975,['Predict the regime before choosing a friction law.','Compare the force needed with the force available.','The block is already sliding downhill.','Change the message. Keep the solver fixed.','The hanging mass descends as the disk spins up.','Test retained changes on fresh cases at the same budget.'][i],42,blue)}
 </svg></AbsoluteFill>
}
registerRoot(()=> <Composition id="FrozenScientificAgent" component={Lecture} durationInFrames={timing.frames} fps={30} width={1920} height={1080}/>);


import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame,interpolate} from 'remotion';
import timing from '../timing.json';
import script from '../script.json';
import cases from '../../../web/lesson-11/pairs.json';

const green='#77e3c0', gold='#ffc174', white='#f6f3eb', blue='#8bbbe7';
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
function Label({x,y,children,size=42,color=white}:{x:number,y:number,children:React.ReactNode,size?:number,color?:string}){
 return <text x={x} y={y} fill={color} fontSize={size} fontFamily="Segoe UI,Arial,sans-serif">{children}</text>
}
function Panel({x,y,w,title,sub,color=green}:{x:number,y:number,w:number,title:string,sub:string,color?:string}){
 return <g><rect x={x} y={y} width={w} height={182} rx="15" fill="#172e3e" stroke={color} strokeWidth="3"/><Label x={x+26} y={y+72} size={46} color={color}>{title}</Label><Label x={x+26} y={y+133} size={34}>{sub}</Label></g>
}
const watch=['Track the two couplings in each message.','Compare squared couplings in meV².','Keep the recipient and procedure fixed.','Trace which artifact would change.','Track what a new case can inherit.','A positive difference favors the candidate.'];
function Picture({i,f}:{i:number,f:number}){
 const step=clamp(f/100),tr=cases[10];
 if(i===0)return <g>{[[10,30],[20,20]].map((values,k)=><g key={k}><Label x={100} y={350+k*220}>Pair {k?'B':'A'}</Label><line x1="360" y1={340+k*220} x2="1150" y2={340+k*220} stroke="#597485" strokeWidth="5"/>{values.map((v,j)=><g key={j}><circle cx={360+(20+(v-20)*step)*23} cy={320+k*220+j*40} r={21} fill={j?gold:green}/></g>)}<Label x={1210} y={350+k*220}>{values.join(' and ')} meV</Label></g>)}<Label x={360} y={758} color={green}>Both messages report a mean of 20 meV.</Label></g>;
 if(i===1)return <g>{[['Square the mean',tr.squared_mean],['Mean of squares',tr.mean_square]].map(([l,v],k)=><g key={k}><Label x={100} y={365+k*176}>{l}</Label><rect x="570" y={321+k*176} width={Number(v)*1.9*step} height="68" fill={k?green:gold}/><Label x={590+Number(v)*1.9} y={371+k*176}>{v}</Label></g>)}<Label x={100} y={765} color={green}>500 − 400 = 100 meV² of variance</Label></g>;
 if(i===2)return <g><Panel x={100} y={295} w={620} title="Message A" sub="Mean only · 20 meV"/><Panel x={100} y={535} w={620} title="Message B" sub="Both samples · equal weights" color={gold}/><path d="M730 380 L945 495 L730 620" stroke={blue} strokeWidth="7" fill="none"/><circle cx={740+208*step} cy={383+110*step} r="13" fill={green}/><Panel x={986} y={408} w={710} title="Same transport procedure" sub="Compare the two outputs"/></g>;
 if(i===3)return <g>{[['Individual','Which operation?','Procedure'],['Collaboration','What must be sent?','Handoff rule'],['Organization','Who gets recruited?','Eligible roster']].map(([t,s,v],k)=><g key={k} opacity={.35+.65*clamp((f-k*65)/45)}><Panel x={100+k*566} y={358} w={526} title={t} sub={s} color={[green,gold,blue][k]}/><Label x={126+k*566} y={650}>{v}</Label></g>)}</g>;
 if(i===4)return <g><Panel x={100} y={280} w={740} title="Within one case" sub="Request → calculate → check"/><Panel x={990} y={280} w={740} title="Between cases" sub="Propose → replay → validate" color={gold}/><path d="M830 540 C900 640 990 640 1060 540" fill="none" stroke={blue} strokeWidth="6"/><Label x={125} y={765}>What evidence should select the next snapshot?</Label></g>;
 return <g><Label x={100} y={300} color={blue}>Compound</Label><Label x={460} y={300} color={blue}>Change in absolute log error</Label>{[.20,-.02,.26,-.02].map((v,k)=><g key={k}><Label x={150} y={402+k*96}> {k+1}</Label><rect x={v<0?740+v*2000*step:740} y={363+k*96} width={Math.abs(v)*2000*step} height="47" fill={v<0?gold:green}/><Label x={1370} y={403+k*96}>{v.toFixed(2)}</Label></g>)}<line x1="740" x2="740" y1="335" y2="725" stroke={white} strokeWidth="2"/><Label x={95} y={815} color={green}>Mean gain   +0.105 log units</Label></g>
}
function Lesson(){
 const frame=useCurrentFrame(), i=timing.scenes.findIndex(s=>frame<s.end),s=timing.scenes[i], q=script.questions.find(q=>q.scene===i);
 return <AbsoluteFill style={{background:'#102231',color:white,fontFamily:'Segoe UI,Arial,sans-serif'}}><svg viewBox="0 0 1920 1080" width="1920" height="1080"><Label x={100} y={91} size={31} color={green}>AI AGENTS IN STEM     /     SECTION 11</Label><Label x={98} y={214} size={78}>{s.title}</Label><Picture i={i} f={frame-s.start}/><line x1="100" x2="1810" y1="880" y2="880" stroke="#527185" strokeWidth="2"/><Label x={100} y={953} size={39} color={frame>=s.hold&&q?gold:blue}>{frame>=s.hold&&q?'Pause and commit to a prediction.':watch[i]}</Label></svg></AbsoluteFill>;
}
registerRoot(()=> <Composition id="FrozenScientificAgent" component={Lesson} durationInFrames={timing.frames} fps={30} width={1920} height={1080}/>);


import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';
import timing from '../timing.json';
import report from '../example-report.json';
import astra from '../astra-replay.json';
const ink='#f1efe5', sea='#81e2bf', gold='#ffd193', ice='#9bc9f1', grey='#a6b8c2';
const stageTitles=[
 ['Two clocks, one frozen model','A decision becomes a trace','Who controls the answer key?'],
 ['Run the starter','Open the first release','Write the team contracts'],
 ['Observer → solver','Compare against the referee','Find the first divergent decision'],
 ['Change one field','Keep the parent intact','Match the edit to the error'],
 ['Same cases, same ceiling','Read the paired scores','Would you pay for another reviewer?'],
 ['Record both decisions','Move the active pointer','Reload from a fresh process'],
 ['Open the final audit','Read the transfer result','Connect a real model'],
 ['Start a read-only Astra session','Give the editor one failure','Save the candidate skill'],
 ['Two fresh contexts','Independent scoring','Decide the next experiment']
];
const short=(s:string)=>s.slice(0,10);
const beats=timing.scenes.flatMap((s,i)=>{
 const cues=timing.cues.filter(c=>c.start>=s.start&&c.start<s.end);
 return [s.start,cues[Math.max(1,Math.floor(cues.length/3))].start,cues[Math.max(2,Math.floor(2*cues.length/3))].start].map((start,k)=>({start,i,k}));
});
function txt(x:number,y:number,value:string,size=42,color=ink,mono=false){return <text x={x} y={y} fill={color} fontSize={size} fontFamily={mono?'Consolas, monospace':'Segoe UI, Arial'}>{value}</text>}
function row(y:number,a:string,b:string,active:boolean){return <g><rect x="95" y={y-52} width="1710" height="86" rx="13" fill={active?'#234752':'#182e3d'}/>{txt(134,y,a,39,active?sea:grey,true)}{txt(790,y,b,40)}</g>}
function diagram(labels:string[],sub:string[],active:number,p:number){return <g>{labels.map((v,k)=><g key={v}><rect x={98+572*k} y="391" width="462" height="208" rx="22" fill={k===active?'#254d54':'#192f40'} stroke={k===active?sea:'#496072'} strokeWidth="4"/>{txt(130+k*572,480,v,48,k===active?sea:ink)}{txt(130+k*572,547,sub[k],32,grey)}{k<2&&<path d={'M'+(576+572*k)+' 496 h72 l-18 -14 m18 14 l-18 14'} fill="none" stroke={ice} strokeWidth="6"/>}</g>)}<circle cx={118+572*active+370*p} cy="604" r="9" fill={gold}/></g>}
function bars(title:string,a:number,b:number,max:number,unit:string,p:number){return <g>{txt(102,410,title,42,grey)}{[a,b].map((v,k)=><g key={k}>{txt(104,535+k*142,k?'Candidate':'Parent',45)}<rect x="415" y={481+k*142} width={1000} height="66" rx="8" fill="#203a48"/><rect x="415" y={481+k*142} width={v/max*1000*p} height="66" rx="8" fill={k?sea:ice}/>{txt(1460,535+k*142,String(v)+unit,51)}</g>)}</g>}
const notes=[
 ['Within a case: use a pinned model and allowed tools.','Between cases: propose, test, retain, reload.','Predict what must stay outside the editable workspace.'],
 ['python build_scientific_team.py run demo','demo/releases/ stores the parent policy as a snapshot.','The starter represents the three editable rules as fields.'],
 ['A single case makes the trace easy to inspect.','The answer key is owned by the evaluator.','Predict which one-field edit would test your diagnosis.'],
 ['Write the reason and parent ID beside the candidate.','A matched replay can now attribute the change.','Replay with the other two mechanisms held fixed.'],
 ['Budget: at most three role calls per case.','Every attempted or missed case counts in the denominator.','The reviewer proposal changes cost while accuracy stays tied.'],
 ['Both decisions remain visible in the run log.','Only a passing candidate receives an active release.','python build_scientific_team.py inspect demo'],
 ['Selection is complete before reading these cases.','Small fixtures demonstrate the method; estimate uncertainty on larger trials.','Pin model, tools, costs and evaluation; repeat across independent runs.'],
 ['In Codex: select GPT-6.2 Astra and open the editor prompt.','Request target, replacement instruction and rationale as JSON.','Keep the original skill available for the control run.'],
 ['Each solver receives only its own skill and the same three cases.','Tolerance: 0.0005 m/s².  The 45° case tests equality.','Cost: one editor call, one call per arm. Repeat on a larger blind set.']
];
function Panel({i,k,p}:{i:number,k:number,p:number}){
 const fix=report.events[0],rev=report.events[1]; 
 if(i===7){
  if(k===0)return diagram(['TRACE','ASTRA','PROPOSAL'],['one development case',astra.model,'one replacement'],1,p);
  if(k===1)return <>{row(448,'current skill','Always use sliding friction.',true)}{row(562,'development trace','Solver: 2.356  /  Referee: 0.000 m/s²',true)}{row(676,'editor scope','Only the solver skill file',false)}</>;
  return <>{row(448,'target',astra.proposal.target,true)}{row(562,'at or below limit','Hold equilibrium.',true)}{row(676,'above limit','Apply sliding friction.',true)}</>;
 }
 if(i===8){
  if(k===0)return diagram(['PARENT','REFEREE','CANDIDATE'],['original skill','answer key stays here','edited skill'],1,p);
  if(k===1)return <>{row(448,'Case     /     degrees','20°                 38°                 45°',false)}{row(562,'original   ·   m/s²',astra.parentResponse.accelerations.map(n=>n.toFixed(3)).join('              '),false)}{row(676,'edited      ·   m/s²',astra.candidateResponse.accelerations.map(n=>n.toFixed(3)).join('              '),true)}</>;
  return bars('Recorded Astra responses · independently scored cases',1,3,3,' / 3',p);
 }

 if(i===0)return diagram(k===2?['TEAM','TRACE','EVALUATOR']:['RUN CASE','PROPOSE','REPLAY'],k===2?['editable procedures','recorded evidence','separate permissions']:['fast clock','slow clock','slow clock'],k,p);
 if(i===1){const r=k===2?[['AGENTS.md / PROGRAM.md','Governance and budget'],['TEAM.md / ROUTER.md','Roles and routing'],['COLLABORATION.md / skills/','Messages and local procedures']]:[['demo/releases/','Content-addressed snapshots'],['demo/proposals/','One edit and its rationale'],['demo/memory/run.jsonl','Trace and release decisions']];return <>{r.map(([a,b],j)=><React.Fragment key={a}>{row(450+j*111,a,b,j===k)}</React.Fragment>)}</>}
 if(i===2){const t=report.baseline_trace;return <>{row(448,'observation',t.observation.value+'° from '+t.observation.reference,k===0)}{row(562,'solver → sliding',t.result_m_s2.toFixed(3)+' m/s²',k===1)}{row(676,'independent force balance','0.000 m/s²  ·  block stays still',k===2)}</>}
 if(i===3)return k<2?<>{row(446,'parent / check_static','false',k===0)}{row(560,'candidate / check_static','true',k===1)}{row(674,'extra_review','false  ·  held fixed',false)}</>:diagram(['SKILL','HANDOFF','ROSTER'],['a wrong decision','a lost reference','missing expertise'],0,p);
 if(i===4)return k===0?diagram(['PARENT','SAME CASES','CANDIDATE'],['current policy','15°   30°   45°','one proposed edit'],1,p):k===1?bars('Correct answers on validation fixtures',fix.before.correct,fix.after.correct,3,' / 3',p):bars('Role calls with the extra reviewer · both score 3 / 3',rev.before.calls,rev.after.calls,9,' calls',p);
 if(i===5)return <>{row(447,'check_static',fix.decision.toUpperCase()+'   ·   1 / 3 → 3 / 3',k===0)}{row(561,'extra_review',rev.decision.toUpperCase()+'   ·   6 → 9 calls',k===0)}{row(675,'active.json',short(fix.active)+'…   →   check_static = true',k>0)}</>;
 return k===1?bars('Correct answers on fresh fixtures',report.final_baseline.correct,report.final_active.correct,3,' / 3',p):k===0?diagram(['SELECT','SEAL RELEASE','AUDIT'],['validation split','persist the winner','12°   38°   60°'],2,p):diagram(['ADAPTER','REPEAT','REPORT'],['pinned model','independent trials','effect and cost'],2,p);
}
function Film({packed=false}:{packed?:boolean}){
 const frame=useCurrentFrame();
 const n=packed?Math.floor(frame/24):beats.findLastIndex(b=>b.start<=frame);
 const {i,k,start}=beats[n],age=packed?frame%24:frame-start,p=Math.min(1,(age+1)/24);
 return <AbsoluteFill style={{background:'#102330'}}><svg viewBox="0 0 1920 1080">
 {txt(95,94,'AI AGENTS IN STEM     /     SYSTEMS WORKSHOP',32,sea)}
 {txt(95,200,timing.scenes[i].title,76)}
 {txt(98,290,stageTitles[i][k],47,ice)}
 <g opacity={.55+.45*p} transform={'translate(0 '+(1-p)*12+')'}><Panel i={i} k={k} p={p}/></g>
 <path d="M98 790 H1822" stroke="#405766" strokeWidth="2"/>
 {txt(98,871,notes[i][k],35,k===1?ink:gold,i===1&&k===0||i===5&&k===2)}
 {timing.scenes.slice(0,i<7?7:9).map((s,j)=><rect key={s.start} x={100+j*(i<7?247:191)} y="975" width={i<7?221:173} height="8" fill={j<=i?sea:'#314956'}/>)}
 </svg></AbsoluteFill>
}
registerRoot(()=> <><Composition id="FrozenScientificAgent" component={Film} durationInFrames={timing.frames} fps={30} width={1920} height={1080}/><Composition id="AnimatedBeats" component={Film} defaultProps={{packed:true}} durationInFrames={beats.length*24} fps={30} width={1920} height={1080}/></>);


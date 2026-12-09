import React from 'react';
import {AbsoluteFill,Composition,Img,registerRoot,staticFile,useCurrentFrame} from 'remotion';
import story from './story.json';
import values from './figures-model.json';
import {diagrams as discoveryDiagrams,headings as discoveryHeadings,notes as discoveryNotes} from './DiscoveryDiagrams.jsx';

const paper='#F7F4EB',ink='#183B41',teal='#176F74',rust='#AB522F',muted='#53696A',line='#B9C9BF',cream='#E9E5D8';
const font='DejaVu Sans, Arial, sans-serif';
const serif='Georgia,DejaVu Serif,serif';
const beats=story.flatMap((s,i)=>s.cues.map((_,j)=>[i,j]));
const formula=[
 [['A short bond or a long bond','Each pair of nuclei defines one hydrogen molecule.'],['2 × 2 × 2 × 2 = 16','Four independent choices give sixteen ordered arrangements.'],['Count the long bonds','Follow the two middle fragments as their labels exchange places.'],['Same count: two long','All six words with two long bonds map to this one sorted pattern.']],
 [['Two possible energies','Each bar is a measurement outcome. Its length gives its probability.'],['0.75 × 0 + 0.25 × 4 = 1','One energy unit is the mean over many identical preparations.'],['Ē = Σ pᵢ Eᵢ','pᵢ is the probability of energy Eᵢ. Add all the contributions.'],['Etrial ≥ Eground','The lowest energy is the smallest mean attainable by any normalized state.']],
 [['A library of trial patterns','The line represents a trial space. The true state may point outside it.'],['d = 1 − captured weight','Project the ground-state arrow onto the trial line and square the length fraction.'],['ΔE ≥ gap × d','With gap = 2 and d = 0.01, the energy penalty is at least 0.02.'],['Small error ⇒ small d','A gap turns a bound on allowable energy error into a requirement on the state.']],
 [['Two bonds, two states','Similar electronic patterns have larger overlap s. Identical patterns have s = 1.'],['log₂ r ≈ 0.427 n','The exponent describes the leading rate as the number of independent fragments grows.'],['0, 1, …, 32 long bonds','A single sorted representative exists for each possible count at this size.'],['1 µEh = 10⁻⁶ Eh','r counts independent directions in one reusable variational space.'],['Spacing > 10²⁴ bohr','This sufficient construction is exceptionally dilute. A direct monomer sum already meets the energy target.']],
 [['CH₄ · three moving bonds','One C–H bond and all bond angles stay fixed. The other three changes sum to zero.'],['u = (δ₁² + δ₂² + δ₃²) / 3','The two opposite distortion patterns have equal mean squared change.'],['v = δ₁ δ₂ δ₃','Multiplying the signed changes distinguishes the two patterns while respecting all relabelings.'],['1, u, v, u², uv','Five coefficients multiply the five symmetry-allowed terms through displacement degree five.'],['20 test geometries','Largest absolute errors with the same five reference energies. An equivalent invariant fit ties.']],
 [['H(t) = H₀ + tV','t controls the field along one direction. V tells how the energy operator changes.'],['Point checks vs. an interval','The molecular verifier uses a lower bound on the first excited level to enclose the ground energy between anchors.'],['1,024 field predictions','Complete costs include the anchors, the queries and the separate outward verification.'],['Two clear gains in five','The three other timing ranges cross parity. The cheapest point predictor wins when a uniform certificate is unnecessary.']],
 [['Proposal → protected test','A separate evaluator freezes the molecules and acceptance conditions before seeing results.'],['Compare at the same error','Include all overheads. A charge-transfer failure is evidence to record, even at wide separation.'],['Which changes keep E fixed?','Test symmetry for local distortions; test charge, gap and interaction strength for separated fragments.'],['Reproduce the evidence','Recompute the rank, refit the methane anchors and inspect the five field cases. Use a fresh holdout for the next idea.']]
];
const names=['The pattern puzzle','Reading a quantum energy','The energy cost of a mismatch','What sorting saves','A symmetry inside methane','Certifying a field scan','How to transfer the result'];
const idLabel=['HYDROGEN ARRAY','TWO-LEVEL MODEL','PROJECTION','SHARED SPACE','BOND DISTORTION','ELECTRIC FIELD','RESEARCH DESIGN'];
const txt=(x,y,s,{size=25,fill=ink,weight=400,anchor='start',family=font,...other}={})=>
 <text x={x} y={y} fontFamily={family} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor} {...other}>{s}</text>;
const rule=(x1,y1,x2,y2,col=line,width=2,dash)=> <line {...{x1,y1,x2,y2}} stroke={col} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round"/>;
function atom(x,y,r,color){return <g><circle cx={x} cy={y} r={r} fill={color}/><circle cx={x-r*.27} cy={y-r*.29} r={r*.21} fill="white" opacity=".45"/></g>;}
function hpair(x,y,isLong){
 const gap=isLong?52:31, color=isLong?rust:teal;
 return <g>{rule(x-gap/2,y,x+gap/2,y,color,4)}{atom(x-gap/2,y,13,color)}{atom(x+gap/2,y,13,color)}</g>;
}
function Puzzle({j,t}){
 const xs=[88,247,406,565], types=[0,1,0,1];
 return <g>{txt(22,36,'FOUR H₂ MOLECULES',{size:18,weight:700,fill:muted})}
 {xs.map((x,k)=><g key={k}>{hpair(x,108,types[k])}{txt(x,163,types[k]?'Long':'Short',{size:22,anchor:'middle'})}</g>)}
 {rule(22,194,630,194)}{txt(22,238,j<2?'INDEPENDENT CHOICES':'THE SAME WORD AFTER SORTING',{size:18,weight:700,fill:muted})}
 {j<2?xs.map((x,k)=><g key={k} opacity={j===0?.48:Math.min(1,t*4-k*.5+.25)}>{txt(x,312,'2',{size:60,anchor:'middle',family:serif})}{k<3?txt(x+80,307,'×',{size:37,anchor:'middle',fill:muted}):null}</g>):
 xs.map((x,k)=>{const to=[0,2,1,3][k],f=j===2?t:1;return <g key={k}>{hpair(x+(xs[to]-x)*f,305+(k===1?-26:k===2?26:0)*Math.sin(Math.PI*f),types[k])}</g>})}</g>;
}
function State({j,t}){return <g>{txt(22,36,'OUTCOMES OF AN ENERGY MEASUREMENT',{size:18,weight:700,fill:muted})}
 {[[0,.75,teal],[4,.25,rust]].map(([e,p,c],i)=><g key={e}>{txt(25,109+i*104,e+' units',{size:24})}<rect x="150" y={81+i*104} width="348" height="38" rx="4" fill={cream}/><rect x="150" y={81+i*104} width={348*p*(j===0?.15+.85*t:1)} height="38" rx="4" fill={c}/>{txt(525,111+i*104,Math.round(p*100)+'%',{size:27,weight:700})}</g>)}
 {rule(26,261,625,261)}{txt(26,325,j===0?'Probability sets the bar length':j===3?'Lowest possible mean: 0 units':'Weighted mean: 1 unit',{size:34,family:serif,fill:teal})}</g>;}
function Gap({j,step}){return <g>{txt(22,35,'SCHEMATIC IN A TWO-DIMENSIONAL STATE SPACE',{size:17,weight:700,fill:muted})}
 <image href={staticFile('gap-'+j+'-'+step+'.png')} x="8" y="56" width="636" height="265"/>
 {rule(28,326,61,326,teal,6)}{txt(73,333,'True ground state',{size:20})}{rule(316,326,349,326,rust,6)}{txt(361,333,'Captured projection',{size:20})}</g>;}
function Sorting({j,t}){if(j<2){return <g>{txt(22,36,'ELECTRONIC PATTERNS IN A COMMON CHART',{size:17,weight:700,fill:muted})}
 {rule(80,271,474,271,teal,7)}{rule(80,271,407,49+(1-t)*18,rust,7)}{atom(80,271,7,ink)}
 {txt(375,315,'Short-bond state',{size:22,fill:teal})}{txt(422,70,'Long-bond state',{size:21,fill:rust})}
 {txt(120,230,'s ≈ '+values.overlap.toFixed(3),{size:29,family:serif})}</g>;}
 if(j===2){return <g>{txt(22,36,'HISTOGRAM OF SORTED BONDS',{size:18,weight:700,fill:muted})}
 {[0,1,2,32].map((k,i)=><g key={k}>{txt(25,96+i*69,k+' long',{size:22})}{Array.from({length:Math.min(14,Math.floor(3+t*12))},(_,d)=><rect key={d} x={159+d*32} y={72+i*69} width="23" height="23" rx="11" fill={i===3||d>=14-k?rust:teal}/>)}{txt(613,94+i*69,'…',{size:25,fill:muted})}</g>)}</g>;}
 return <g>{txt(22,34,'32 H₂ MOLECULES  /  1 µEh TARGET',{size:18,weight:700,fill:muted})}
 {txt(24,94,'Fixed orbital order',{size:23})}{txt(22,165,'≥ '+values.rank.toLocaleString('en-US'),{family:serif,size:64,fill:rust})}
 {rule(24,199,623,199)}{txt(24,245,'Orbitals sorted by bond type',{size:23})}{txt(22,317,String(values.sorted),{family:serif,size:66,fill:teal})}
 {txt(116,307,'shared dimensions',{size:23,fill:muted})}</g>;}
function Methane({j,t}){if(j===4){return <g>{txt(22,36,'LARGEST ABSOLUTE ERROR',{size:18,weight:700,fill:muted})}
 {txt(22,100,'Radius alone',{size:25})}{txt(22,164,values.methane.radial.toFixed(2)+' µEh',{size:58,family:serif,fill:rust})}
 {rule(22,196,620,196)}{txt(22,242,'Radius and signed product',{size:25})}{txt(22,312,values.methane.invariant.toFixed(5)+' µEh',{size:58,family:serif,fill:teal})}</g>;}
 if(j===0){const cx=318,cy=190, ends=[[318,62],[128,230],[466,268],[368,310]];return <g>{txt(22,36,'CARBON WITH FOUR HYDROGEN NEIGHBOURS',{size:17,weight:700,fill:muted})}
 {ends.map(([x,y],k)=><g key={k}>{rule(cx,cy,x,y,k===0?muted:teal,k===0?3:5,k===0?'6 4':undefined)}{atom(x,y,19,k===0?muted:teal)}{txt(x+(k===1?-42:27),y+7,k===0?'fixed':'H',{size:21,fill:k===0?muted:teal})}</g>)}{atom(cx,cy,31,ink)}{txt(cx,cy+9,'C',{size:25,fill:'white',anchor:'middle'})}</g>;}
 return <g>{txt(22,36,'TWO OPPOSITE THREE-BOND DISTORTIONS',{size:17,weight:700,fill:muted})}
 {['A','B'].map((s,i)=>{const x=60+i*316,zero=201;return <g key={s}>{txt(x,84,'Pattern '+s,{size:22})}
 {rule(x,zero,x+228,zero,muted,2)}{values.methane.example[i].map((v,k)=>{const size=Math.abs(v)*(45+(j===1?7*t:7)),xp=x+25+k*70;
 return <g key={k}><rect x={xp} y={v>0?zero-size:zero} width="35" height={size} rx="3" fill={v>0?teal:rust}/>{txt(xp+18,326,'δ'+['₁','₂','₃'][k],{size:20,anchor:'middle'})}</g>})}{j>=2?txt(x+104,362,i?'v < 0':'v > 0',{anchor:'middle',size:27,fill:ink,family:serif}):null}</g>})}</g>;}
function Field({j,t}){if(j<2){const px=i=>80+497*(i+1)/2,py=i=>98+330*(Math.sqrt(1+i*i)-1);
 let pts=Array.from({length:1+Math.floor(80*(j===0?t:1))},(_,k)=>{const a=-1+k/40;return px(a)+','+py(a)}).join(' ');
 return <g>{txt(22,36,'ILLUSTRATIVE TWO-LEVEL FIELD SCAN',{size:18,weight:700,fill:muted})}{rule(62,288,610,288,muted,2)}{rule(67,288,67,63,muted,2)}
 <polyline points={pts} fill="none" stroke={teal} strokeWidth="5"/>{(j===1?[-1,-.5,0,.5,1]:[-1,0,1]).map((v,k)=><circle key={k} cx={px(v)} cy={py(v)} r="7" fill={rust}/>)}
 {txt(84,328,'−1',{size:21})}{txt(322,328,'0',{size:21})}{txt(565,328,'+1',{size:21})}{txt(305,350,'Field t',{size:19,fill:muted})}{txt(83,78,'Ground energy',{size:19,fill:muted})}</g>;}
 return <g>{txt(22,35,'AUDITED TOTAL COST IN MILLISECONDS',{size:17,weight:700,fill:muted})}
 {values.field.map(([name,o,w],i)=><g key={name}>{txt(22,88+i*125,name,{size:23,weight:700})}
 {[[w,rust],[o,teal]].map(([v,c],k)=><g key={k}><rect x="23" y={103+i*125+k*33} width={v*5.8*(j===2?.4+.6*t:1)} height="20" fill={c}/>{txt(34+v*5.8*(j===2?.4+.6*t:1),121+i*125+k*33,v.toFixed(1),{size:20})}</g>)}</g>)}
 {rule(24,329,54,329,rust,7)}{txt(65,335,'Orbital Weyl',{size:20})}{rule(278,329,308,329,teal,7)}{txt(318,335,'Endpoint overlap',{size:20})}</g>;}
function Transfer({j,t}){let labels=['Propose a mathematical rule','Seal the cases and tolerance','Run rivals and record failures','Check a new molecular class'];
 return <g>{txt(22,35,'A REPRODUCIBLE DISCOVERY CYCLE',{size:18,weight:700,fill:muted})}
 {labels.map((s,i)=><g key={s} opacity={i<=j+1?1:.57}>{i<3?rule(45,90+i*73,45,153+i*73,line,3):null}<circle cx="45" cy={87+i*73} r="14" fill={j===i?teal:paper} stroke={i===j?teal:muted} strokeWidth="2"/>
 {i===j?<circle cx="45" cy={87+i*73} r={3+4*t} fill="white"/>:null}{txt(81,96+i*73,s,{size:25,fill:i===j?teal:ink,weight:i===j?700:400})}</g>)}</g>;}
const diagrams=[Puzzle,State,Gap,Sorting,Methane,Field,Transfer];
export function Lecture(){
 const frame=useCurrentFrame(),beat=Math.floor(frame/13),step=frame%13,[chapter,j]=beats[beat],sm=step/12;
 const id=story[chapter].id;
 const i=['puzzle','state','gap','sorting','methane','field','transfer'].indexOf(id);
 const Diagram=discoveryDiagrams[id]||diagrams[i];
 const [heading,subject]=discoveryHeadings[id]||[names[i],idLabel[i]];
 const t=sm*sm*(3-2*sm),[equation,note]=(discoveryNotes[id]||formula[i])[j];
 return <AbsoluteFill style={{background:paper,fontFamily:font,color:ink,padding:'49px 62px',boxSizing:'border-box'}}>
 <div style={{display:'flex',alignItems:'center',gap:22,fontSize:18,letterSpacing:2,fontWeight:700,color:teal}}>
 <span>AI AGENTS IN STEM</span><span style={{width:42,height:2,background:teal}}/><span>SESSION 12</span>
 <span style={{marginLeft:'auto',color:muted,letterSpacing:1}}>{subject}</span></div>
 <h1 style={{fontFamily:serif,fontSize:59,fontWeight:500,letterSpacing:-2.4,lineHeight:1.09,margin:'30px 0 25px'}}>{heading}</h1>
 <div style={{height:2,background:line}}/>
 <div style={{display:'grid',gridTemplateColumns:'650px 1fr',gap:35,alignItems:'center',flex:'1 1 0',minHeight:0}}>
 <svg viewBox="0 0 660 368" width="650" height="368"><Diagram j={j} step={step} t={t}/></svg>
 <div style={{borderLeft:'3px solid '+line,padding:'4px 0 5px 29px',minHeight:216,display:'flex',flexDirection:'column',justifyContent:'center'}}>
 <div style={{fontSize:i===4&&j===1?31:equation.length>27?33:39,lineHeight:1.18,fontFamily:serif,fontWeight:600,letterSpacing:-.7,color:teal}}>{i===1&&j===3?<span>E<sub>trial</sub> ≥ E<sub>ground</sub></span>:equation}</div>
 <div style={{fontSize:23,lineHeight:1.48,marginTop:22,color:ink}}>{note}</div></div></div>
 <div style={{display:'flex',gap:9,alignItems:'center',height:27}}>{story.map((s,k)=><div key={s.id} style={{height:4,background:k===chapter?teal:line,width:k===chapter?60:30}}/>)}
 <span style={{marginLeft:'auto',fontSize:17,letterSpacing:.8,color:muted}}>Chapter {chapter+1} of {story.length}</span></div></AbsoluteFill>;
}
registerRoot(()=> <Composition id="Session12" component={Lecture} durationInFrames={beats.length*13} fps={20} width={1280} height={720}/>);

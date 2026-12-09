import React from 'react';
import numbers from './figures-model.json';

const ink='#183B41',teal='#176F74',rust='#AB522F',muted='#53696A',rule='#B9C9BF',cream='#E9E5D8',paper='#F7F4EB';
const sans='DejaVu Sans, Arial, sans-serif',serif='Georgia,DejaVu Serif,serif';
const text=(x,y,value,size=24,color=ink,extra={})=><text x={x} y={y} fill={color} fontFamily={sans} fontSize={size} {...extra}>{value}</text>;
const head=label=>text(20,29,label,17,muted,{fontWeight:700,letterSpacing:.7});
const line=(x1,y1,x2,y2,c=rule,w=2,extra={})=><line {...{x1,y1,x2,y2}} stroke={c} strokeWidth={w} strokeLinecap="round" {...extra}/>;
const big=(x,y,v,c=teal,sz=45)=>text(x,y,v,sz,c,{fontFamily:serif,fontWeight:600});
const node=(x,y,w,h,label,fill=paper,stroke=rule,sz=20)=><g>
  <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={stroke} strokeWidth="2"/>
  {text(x+w/2,y+h/2+7,label,sz,ink,{textAnchor:'middle',fontWeight:600})}</g>;
const notes={
  information:[
    ['A library of possible states','Coding theory studies the directions needed to represent the weight of a quantum source. An energy guarantee converts that question into one about molecular approximation.'],
    ['0 bits → 1 bit','Mix two patterns with equal prior weights. Their overlap controls how much independent information the mixture contains.'],
    ['C = −Σ pᵢ log₂ pᵢ','Here pᵢ are eigenvalues of the optimal local state mixture. This information entropy measures representational variety. The calculation specifies no temperature.'],
    ['A type is a list of counts','These three ordered inputs all have two short bonds and one long bond. Sorting gives each the same word.']
  ],
  'exact-rank':[
    ['Upper bound: r ≤ 33','One reference product for each count spans all sorted products. Could 32 arbitrary linear directions still satisfy the error tolerance?'],
    ['Kᵢⱼ = s raised to |i − j|','Two sorted products have exactly |i − j| mismatched sites. Each mismatch contributes the same overlap s to their product.'],
    ['The Gram matrix','Entry i, j is an inner product. Equal separations between count labels give equal overlaps, so values repeat along each diagonal.'],
    ['κ = (1 − s) / (1 + s)','The Fourier weight is smallest at θ = π. Every unit vector in the Gram quadratic form therefore has weight at least κ.'],
    ['At least κ/33 is lost','The 33 products contribute equally. If a shared space omits even one direction, its average missed weight is at least the weakest Gram weight divided by 33.'],
    ['r ≥ 33 and r ≤ 33','Allowed loss ≤ (ε + 2η) / γ ≤ (1.08 × 10⁻⁶) / 0.00260 < 0.000416. An average above this budget guarantees a failure.']
  ],
  guards:[
    ['For k fixed letters','N = (n+k−1)! / [n! (k−1)!] histograms on n sites. Under the stated assumptions the sorted dimension has this same polynomial order as n grows.'],
    ['Check the entire sector','ε is the total target, η bounds the full interaction norm, and γ is the decoupled excitation gap. Include ionic and spin competitors.'],
    ['An electron can move','At infinite separation, H₂ at 5 bohr plus HeH⁺ at 4 bohr already prefers occupations (1,3) over (2,2).'],
    ['Test another physical model','Geometry alone cannot guarantee stable fragment charges. A new partition or a symmetry of the whole molecule requires a fresh check.'],
    ['A mixed family that passes','The species at each site is given. With equal numbers of the two species, their fixed-order entropy rates average to about 0.33699 bits per fragment.']
  ],
  prompts:[
    ['Original master prompt','“Seek deeper mathematical structures, representations, relationships and principles that reduce computational complexity without compromising required physical accuracy.”'],
    ['Original follow-up','“…beats the strongest baseline at matched accuracy on fresh holdouts.” The same tolerance and all setup costs apply to both solvers.'],
    ['Reframe the question','The theory lead prices reuse of one electronic space. The molecular lead tests whether the mathematical premises hold in the chosen basis and electron sector.'],
    ['Copy-ready research prompt','“Seek both a construction that succeeds and a bound ruling out smaller spaces.” This new prompt reconstructs an assignment for a fresh team.'],
    ['Creativity you can check','The ledger, failed cases, prior work and revised proof document the reframing. A fresh team can rerun those decisions and replace assumptions that fail.']
  ]
};
export const headings={
  information:['From information to geometry','SOURCE CODING'],
  'exact-rank':['Why exactly 33?','PROOF AT 32 SITES'],
  guards:['What transfers to other molecules?','PHYSICAL CONDITIONS'],
  prompts:['How the research changed course','PROMPTS & ROLES']
};
export {notes};
function bars(x,y,w,weights,t){
 let cum=0;
 return <g><rect x={x} y={y} width={w} height="30" rx="4" fill={cream}/>
 {weights.map((v,i)=>{let start=cum;cum+=v;return <rect key={i} x={x+start*w} y={y} width={v*w*t} height="30" fill={i===0?teal:rust}/>;})}</g>;
}
function word(tokens,x,y,t=1,spacing=56){
 return tokens.map((v,k)=><g key={k} opacity={Math.max(.15,Math.min(1,t*6-k*.32))}>
  <circle cx={x+k*spacing} cy={y} r="18" fill={v==='S'?teal:rust}/>
  {text(x+k*spacing,y+7,v,19,'white',{textAnchor:'middle',fontWeight:700})}</g>);
}
function Information({j,t}){
 if(j===3)return <g>{head('THREE ORDERED WORDS  /  ONE HISTOGRAM')}{['SSL','SLS','LSS'].map((w,i)=><g key={w}>
   {word([...w],52,102+i*85,1)}{line(200,102+i*85,297,185,rule,2)}</g>)}{node(298,155,315,65,'2 short + 1 long',cream,teal,25)}</g>;
 if(j===2)return <g>{head('EIGENVALUES OF THE LOCAL H₂ MIXTURE')}{bars(28,111,590,numbers.mixtureWeights,.35+.65*t)}
   {text(28,186,'Dominant weight',23)}{big(28,248,(100*numbers.mixtureWeights[0]).toFixed(2)+'%',teal)}
   {text(353,186,'Second weight',23)}{big(353,248,(100*numbers.mixtureWeights[1]).toFixed(2)+'%',rust)}
   {line(28,277,620,277)}{text(28,329,'Entropy ≈ '+numbers.rate.toFixed(3)+' bits per fragment',24,muted)}</g>;
 return <g>{head('EQUAL MIXTURE OF TWO PURE STATES')}
   {text(25,91,'Identical local states',25)}{bars(26,110,410,[1,0],.4+.6*t)}{text(473,137,'0 bits',28,teal)}
   {text(25,202,'Orthogonal local states',25)}{bars(26,221,410,[.5,.5],.4+.6*t)}{text(473,248,'1 bit',28,rust)}
   {line(28,280,620,280)}{text(28,333,j===0?'Quantum source coding · Schumacher (1995)':'For the H₂ example the two patterns overlap.',21,muted)}</g>;
}
function Exact({j,t}){
 const cap=numbers.overlapCap;
 if(j===0)return <g>{head('ONE REFERENCE FOR EACH LONG-BOND COUNT')}{Array.from({length:33},(_,i)=>{
   const x=46+(i%11)*55,y=94+Math.floor(i/11)*74;return <g key={i} opacity={Math.min(1,.13+t*2-i/46)}>
   <circle cx={x} cy={y} r="20" fill={teal}/>{text(x,y+7,i,17,'white',{textAnchor:'middle'})}</g>;})}
   {line(25,281,622,281)}{text(25,333,'The count ranges from 0 to 32.',24,muted)}</g>;
 if(j===1)return <g>{head('THE SHORT–LONG BOUNDARY MOVES TWO SITES')}
   {text(22,117,'2 long',23)}{word([...'SSSSLL'],167,109,1,75)}
   {text(22,207,'4 long',23)}{word([...'SSLLLL'],167,200,.45+.55*t,75)}
   {[2,3].map(k=><rect key={k} x={143+k*75} y="77" width="49" height="154" rx="9" fill="none" stroke={rust} strokeWidth="2" strokeDasharray="6 4"/>)}
   {line(27,257,622,257)}{text(25,320,'Overlap = 1 × 1 × s × s × 1 × 1 = s²',27,teal)}</g>;
 if(j===2)return <g>{head('TOP-LEFT CORNER OF THE 33 × 33 GRAM MATRIX')}
   {Array.from({length:6},(_,i)=>Array.from({length:6},(_,k)=>{
     const v=cap**Math.abs(i-k),x=94+k*69,y=61+i*43;
     return <g key={i+'-'+k}><rect x={x} y={y} width="63" height="38" rx="2" fill={teal} opacity={.13+.83*v*v}/>
     {text(x+32,y+25,v===1?'1':v.toFixed(2),17,v>.60?'white':ink,{textAnchor:'middle'})}</g>;}))}
   {text(55,351,'Same overlap table in Sentís et al., Quantum Change Point (2016).',18,muted)}</g>;
 if(j===3){
   const xs=a=>67+a/Math.PI*520,ys=v=>259-92*(Math.log10(v)+1);
   const ysamp=a=>(1-cap*cap)/(1-2*cap*Math.cos(a)+cap*cap);
   const points=Array.from({length:Math.floor(100*(.3+.7*t))+1},(_,k)=>{const a=Math.PI*k/100;return xs(a)+','+ys(ysamp(a));}).join(' ');
   return <g>{head('THE LOWEST FOURIER WEIGHT BOUNDS EVERY DIRECTION')}
    {[.1,1,10].map(v=><g key={v}>{line(66,ys(v),594,ys(v))}{text(57,ys(v)+7,v,17,muted,{textAnchor:'end'})}</g>)}
    <polyline points={points} fill="none" stroke={teal} strokeWidth="5"/>
    <circle cx={xs(Math.PI)} cy={ys(ysamp(Math.PI))} r="7" fill={rust}/>
    {text(59,292,'0',18,muted)}{text(574,292,'π',20,muted)}{text(96,331,'Angle θ · vertical scale is logarithmic',21,muted)}
    {text(297,193,'Minimum ≈ '+numbers.gramFloor.toFixed(5),21,rust)}</g>;
 }
 const m=numbers.minMeanLoss*100, b=numbers.lossBudget*100;
 return <g>{head('MISSED GROUND-STATE WEIGHT  /  PERCENT')}
   {text(28,93,'If one direction is missing, at least',23)}
   <rect x="28" y="111" width={510*(j===4?.35+.65*t:1)} height="35" fill={rust}/>{text(28,180,'≥ '+m.toFixed(4)+'%  (average)',28,rust)}
   {j===5?<g>{text(28,235,'A successful geometry may lose at most',23)}
   <rect x="28" y="252" width={510*b/m*(.3+.7*t)} height="35" fill={teal}/>{text(28,331,'< '+(Math.ceil(b*10000)/10000).toFixed(4)+'%  (each geometry)',27,teal)}</g>:
   <g>{line(29,227,614,227)}{text(29,287,'κ / 33  >  0.09547 / 33',31,ink)}{text(29,332,'Overlap bound: s ≤ 0.825699245',21,muted)}</g>}</g>;
}
function Guards({j,t}){
 if(j===0)return <g>{head('FOUR SITES, THREE AVAILABLE LETTERS')}{Array.from({length:5},(_,a)=>Array.from({length:5-a},(_,b)=>{
  const x=32+b*84+a*40,y=77+a*51;return <g key={a+'-'+b}><rect x={x} y={y} width="72" height="36" rx="6" fill={cream}/>
  {text(x+36,y+25,[a,b,4-a-b].join(','),17,teal,{textAnchor:'middle'})}</g>;}))}
  {text(465,130,'Ordered',23)}{big(465,178,'81',rust)}
  {text(465,235,'Sorted',23)}{big(465,284,'15',teal)}
  {text(28,350,'Triples count letters A, B and C; each sums to four.',20,muted)}</g>;
 if(j===1)return <g>{head('SUFFICIENT CONDITIONS FOR TRANSFER')}
   {['Every local choice is independently allowed','Stable ground occupation and a positive gap γ','Whole-array coupling obeys ‖H − H⁰‖ ≤ η','2η < ε  and  ε + 2η < γ'].map((s,i)=><g key={s}>
    <circle cx="37" cy={82+i*62} r="9" fill={i<1+3*t?teal:rule}/>{text(61,90+62*i,s,22)}</g>)}
   {text(23,344,'The fixed-order entropy theorem also bounds spectral width.',19,muted)}</g>;
 if(j===2)return <g>{head('ISOLATED H₂ + HeH⁺  /  ELECTRON OCCUPATIONS')}
   {node(22,62,254,71,'H₂   2 electrons',cream,rule,22)}{node(347,62,265,71,'HeH⁺   2 electrons',cream,rule,22)}
   {text(89,188,'One electron moves from H₂ to HeH⁺',24,rust)}
   {line(82,211,537,211,rust,3)}<polygon points="537,203 554,211 537,219" fill={rust}/>
   {node(22,241,254,62,'1 electron',paper,teal,23)}{node(347,241,265,62,'3 electrons',paper,teal,23)}
   {text(60,349,'E(1,3) − E(2,2) ≈ −11.525 mEh',27,teal)}</g>;
 if(j===4)return <g>{head('CHECKED DILUTE FAMILY  /  EQUAL KNOWN COUNTS')}
   {text(23,97,'H₂',34,teal,{fontWeight:700})}{text(156,95,'1.40 or 5.00 bohr',25)}{text(23,164,'HeH⁺',34,rust,{fontWeight:700})}{text(156,162,'1.46 or 3.00 bohr',25)}
   {line(24,201,619,201)}{big(23,270,'0.33699 bits / site',teal,40)}
   {text(25,327,'Charge margins, excitation gap and coupling checked.',21,muted)}</g>;
 return <g>{head('THE CHARGE TEST DECIDES THE NEXT EXPERIMENT')}
   {node(140,59,355,58,'Assumed fragment charges?',cream,rule,22)}
   {line(298,118,143,175)}{line(333,118,488,175)}
   {node(21,178,263,65,'Stable',paper,teal,24)}{node(347,178,272,65,'Transfer lowers E',paper,rust,22)}
   {text(29,289,'Test gap and coupling.',20,teal)}{text(346,289,'Repartition or solve',20,rust)}{text(346,321,'the whole molecule.',20,rust)}</g>;
}
function Prompts({j,t}){
 if(j===0)return <g>{head('ORIGINAL CHARTER  /  BEFORE THE EXPERIMENT')}
   {big(28,100,'1. Define the question',ink,35)}{text(29,148,'Observable: total ground energy',23)}
   {big(28,215,'2. Protect the score',ink,35)}{text(29,262,'Target: error ≤ one microhartree',23)}
   {line(25,293,625,293)}{text(28,337,'Coordinator records assumptions, budgets and decisions.',20,muted)}</g>;
 if(j===1)return <g>{head('SIX FRESH FIVE- AND SIX-H₂ ARRAYS')}
   {Array.from({length:6},(_,k)=><g key={k}><circle cx={66+k*98} cy="136" r="32" fill={k<2?teal:cream} stroke={k<2?teal:rule} strokeWidth="2"/>
      {text(66+k*98,144,k<2?'✓':'×',25,k<2?'white':muted,{textAnchor:'middle'})}</g>)}
   {text(24,227,'2 / 6 at 1 µEh for the frozen fragment solver',26,ink)}
   {text(25,277,'Optimized two-body expansion was faster on both.',21,rust)}
   {text(25,335,'A failed speed claim stayed in the record.',21,muted)}</g>;
 if(j===2)return <g>{head('THREE EXISTING IDEAS MEET ONE ENERGY TASK')}
   {['Gap → energy penalty','Entropy → fixed-order dimension','Histograms → sorted product count'].map((x,k)=><g key={x}>
    {node(22,58+k*66,355,48,x,paper,rule,18)}{line(377,84+k*66,428,167,teal,2)}</g>)}
   {node(425,123,201,85,'Shared space',cream,teal,22)}{text(20,319,'Compare the two coordinates on exactly the same inputs.',21,muted)}</g>;
 if(j===3)return <g>{head('RECONSTRUCTED PROMPT  /  FOR A NEW TEAM')}
   {['Theory: prove upper and lower bounds','Chemistry: compute overlap, charge and gap','Developer: freeze implementation and costs','Evaluator: lock unseen cases and baselines'].map((s,k)=><g key={s}>
    {line(45,71+k*70,45,111+k*70,rule,2)}<circle cx="45" cy={78+k*70} r="9" fill={k<=t*4?teal:rule}/>{text(70,88+k*70,s,22)}</g>)}</g>;
 return <g>{head('BRANCH ON THE OUTCOME, KEEP EVERY RESULT')}
   {node(159,46,332,45,'Claim and frozen method',cream,teal,19)}
   {line(325,91,325,124,teal,2)}{node(159,124,332,47,'Independent tests',paper,teal,20)}
   {[104,325,546].map((x,k)=><g key={x}>{line(325,171,x,218,rule,2)}{node(x-95,220,190,50,['Charge fails','Rival wins','Bounds pass'][k],paper,k===2?teal:rust,18)}</g>)}
   {text(104,302,'Change model',19,rust,{textAnchor:'middle'})}{text(325,302,'Narrow claim',19,rust,{textAnchor:'middle'})}{text(546,302,'Referee checks',19,teal,{textAnchor:'middle'})}
   {text(315,351,'Versioned record → next preregistered test',20,muted,{textAnchor:'middle'})}</g>;
}
export const diagrams={information:Information,'exact-rank':Exact,guards:Guards,prompts:Prompts};

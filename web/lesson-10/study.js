const get = id => document.getElementById(id);
const lecture = get('swarm-player');
if (lecture) addEventListener('message', event => {
 const message=event.data;
 if (event.origin===location.origin && event.source===lecture.contentWindow &&
     message?.channel==='stem-h5p-v1' && message.lesson==='10' && message.kind==='resize' &&
     Number.isFinite(message.height) && message.height>100 && message.height<4000)
   lecture.style.height=message.height+'px';
});
const clips = [
 ['Anim_CoEvolution_128Agent_48Round','128 agents · specialization across 48 rounds','Compare changes in role preferences with the spread of personal weight updates.'],
 ['Anim_SwarmWorld_Network_128Agent_48Round','128 agents · discovery network','Follow connections among agents and the tools or laws that others reuse.'],
 ['Anim_CoEvolution_256Agent_32Round','256 agents · specialization across 32 rounds','Look for persistent differences after the agents begin with the same weights.'],
 ['Anim_SwarmWorld_Network_256Agent_32Round','256 agents · discovery network','Compare how the network changes with the corresponding 128-agent run.'],
 ['Anim_128Agent_10Round_Traits_and_LoRA_Weights','128 agents · early ten-round run','Observe the early separation of behavioral traits and low-rank adapters.'],
 ['Anim_64Agent_Traits_and_LoRA_Weights','64 agents · traits and adapters','Compare behavioral specialization with the recorded weight-space structure.']
];
clips.forEach(([,title], i) => get('clip').add(new Option(title,i)));
function selectClip() {
 const [file,title,note]=clips[get('clip').selectedIndex];
 const url='https://raw.githubusercontent.com/lamm-mit/ByTheirOwnMaking/b836571a2bbf051ddf8eecdd878cc4b29fba0b8e/figures/'+file+'.mp4';
 get('research-video').src=url;
 get('research-video').setAttribute('aria-label',title);
 get('clip-note').textContent=note;
 get('clip-link').href=url;
}
get('clip').onchange=selectClip;
selectClip();
get('load-film').onclick=()=>{
 const frame=document.createElement('iframe');
 frame.src='https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7535472404668743680';
 frame.title='Breaking Symmetry by Markus J. Buehler';frame.allowFullscreen=true;
 get('film').replaceChildren(frame);get('load-film').hidden=true;
};

async function setup() {
 const response=await fetch('runs.csv');if(!response.ok)throw Error('Trajectory unavailable');
 const runs={128:[],256:[]};
 for(const row of (await response.text()).trim().split(/\r?\n/).slice(1)){
  const [agents,round,error,observed]=row.split(',').map(Number);
  runs[agents].push({round,error,observed});
 }
 const px=r=>50+r*8.4,py=e=>165-e*18;
 function draw(){
  const series=runs[get('size').value];get('round').max=series.length-1;
  const {round,error,observed}=series[Number(get('round').value)];
  const points=series.map(d=>px(d.round)+','+py(d.error)).join(' ');
  get('plot').innerHTML=`<path d="M50 25V165H454" fill="none" stroke="#687979"/><text x="12" y="18">Stress error (GPa)</text>
   ${[0,2,4,6].map(t=>`<text x="34" y="${py(t)+4}">${t}</text>`).join('')}
   ${[0,16,32,48].map(t=>`<text text-anchor="middle" x="${px(t)}" y="186">${t}</text>`).join('')}
   <text text-anchor="middle" x="250" y="204">Experiment round</text>
   <polyline points="${points}" fill="none" stroke="#086d66" stroke-width="2.5"/>
   <circle cx="${px(round)}" cy="${py(error)}" r="5" fill="#994611"/>`;
  get('at').value=round;
  get('reading').textContent=`Round ${round} · ${error.toFixed(4)} GPa mean absolute error · ${observed} observed supercells.`;
  get('round').setAttribute('aria-valuetext',get('reading').textContent);
 }
 get('guess').disabled=false;
 get('guess').onchange=()=>{get('reveal').disabled=!get('guess').value;};
 get('reveal').onclick=()=>{
  const data=runs[128];get('feedback').textContent=(get('guess').value==='higher'?'Correct. ':'Compare the two checkpoints. ')+`Error rises from ${data[32].error.toFixed(4)} GPa at round 32 to ${data[48].error.toFixed(4)} GPa at round 48. Later experiments can change the selected law and its held-out error.`;
  get('results').hidden=false;get('reveal').disabled=get('guess').disabled=true;get('size').value='128';get('round').max=48;get('round').value=48;draw();get('round').focus({preventScroll:true});
 };
 get('size').onchange=()=>{get('round').value=0;draw();};get('round').oninput=draw;
 get('retry').onclick=()=>{get('results').hidden=true;get('results').querySelector('details').open=false;get('guess').value='';get('guess').disabled=false;get('reveal').disabled=true;get('guess').focus();};
}
setup().catch(()=>{get('data-status').textContent='The graph could not load. Reload this page or open the CSV below.';});

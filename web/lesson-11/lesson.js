const get=id=>document.getElementById(id);
const form=get('guess'),slider=get('spread');
const player=get('frozen-player');
if(player) addEventListener('message',e=>{
 const d=e.data;
 if(e.origin===location.origin && e.source===player.contentWindow && d?.channel==='stem-h5p-v1' && d.lesson==='11' && d.kind==='resize' && Number.isFinite(d.height) && d.height>100 && d.height<4000)player.style.height=d.height+'px';
});
let cases;
function update(){
 const c=cases[Number(slider.value)];
 get('amount').textContent=c.spread+' meV';
 get('samples').textContent='Received samples: '+c.samples.join(' and ')+' meV. Mean: 20 meV.';
 const g=get('chart').getContext('2d');g.clearRect(0,0,600,290);g.font='24px system-ui';
 for(const [i,[label,value,color]] of [['Square of mean',c.squared_mean,'#ffd096'],['Mean of squares',c.mean_square,'#8be3be']].entries()){
  const y=45+i*105;g.fillStyle='#fff';g.fillText(label,10,y);g.fillStyle=color;g.fillRect(10,y+15,value/800*455,32);g.fillText(String(value),24+value/800*455,y+42);
 }
 g.fillStyle='#c6d8db';g.fillText('Common scale: 0 to 800 meV²',10,268);
 get('readout').textContent='Square of mean: '+c.squared_mean+' meV². Mean of squares: '+c.mean_square+' meV². Shortfall: '+(100*c.relative_shortfall).toFixed(1)+'%.';
}
async function setup(){
 const r=await fetch('pairs.json');if(!r.ok)throw Error('data unavailable');cases=await r.json();form.querySelector('button').disabled=false;
 form.onsubmit=e=>{e.preventDefault();const choice=new FormData(form).get('prediction');get('feedback').textContent=choice==='spread'?'Yes. The larger coupling contributes disproportionately when squared.':'Compare the squared samples: 100 and 900 average to 500, while two copies of 400 average to 400.';slider.value=10;update();get('result').hidden=false;};
 slider.oninput=update;
 get('retry').onclick=()=>{form.reset();get('result').hidden=true;get('result').querySelector('details').open=false;form.querySelector('input').focus();};
}
setup().catch(()=>{const p=document.createElement('p');p.textContent='The sample data could not load. Reload to retry, or open the Python laboratory.';form.after(p);});


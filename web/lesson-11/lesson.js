const el=id=>document.getElementById(id);
const config={
 ramp:{setup:'Release a 2 kg block from rest on a 30° ramp. The static and kinetic friction coefficients are 0.65 and 0.30. Take downhill as positive.',q:'What happens at release?',answers:['It slides immediately.','It stays at rest.'],correct:1,why:'Static friction can supply the 9.81 N required at 30°.',label:'Angle above horizontal',max:60,start:30,hint:'Raise the incline from 33° to 34°. Track the force required and the maximum available.',eq:'At rest, compare mg sin θ with μₛmg cos θ. If the required force is within the limit, friction balances it. Once the block slips downhill, a = g(sin θ − μₖ cos θ).'},
 angles:{setup:'A block is already sliding downhill, μₖ = 0.20. Geometry reports “30 degrees”. Compare the same number referenced to the floor or to the vertical.',q:'Which reference gives the larger downhill acceleration?',answers:['30° from horizontal.','30° from vertical.'],correct:1,why:'Thirty degrees from vertical describes a steeper ramp, 60° above the floor.',label:'Message reference',max:1,start:0,hint:'Switch between the two interpretations. The force solver and friction coefficient stay fixed.',eq:'For an angle φ measured from vertical, use θ = 90° − φ. With downhill positive and the block sliding downhill, a = g(sin θ − μₖ cos θ).'},
 pulley:{setup:'A 2 kg block on a frictionless 30° ramp is joined to a hanging 3 kg mass. Compare massless and uniform-disk pulleys. The string is taut, massless and does not slip; the axle is frictionless.',q:'When a massive disk speeds up, which tension is greater?',answers:['Hanging side.','Incline side.','The two are equal.'],correct:0,why:'The tension difference supplies the torque that accelerates the disk.',label:'Disk mass',max:12,start:4,hint:'Reduce the disk mass to zero. Watch the tensions approach each other as acceleration increases.',eq:'With the hanging mass moving down, a = (m₂g − m₁g sin θ)/(m₁ + m₂ + I/R²). For the disk I/R² = M/2. T₂ − T₁ = (M/2)a.'}
};
let data;
const key=()=>el('case').value;
const player=el('frozen-player');
if(player)addEventListener('message',e=>{const d=e.data;if(e.origin===location.origin&&e.source===player.contentWindow&&d?.channel==='stem-h5p-v1'&&d.lesson==='11'&&d.kind==='resize'&&Number.isFinite(d.height)&&d.height>100&&d.height<4000)player.style.height=d.height+'px';});
function reset(){
 const c=config[key()];el('setup').textContent=c.setup;el('question').textContent=c.q;el('choices').replaceChildren();
 c.answers.forEach((a,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='prediction';input.value=i;input.required=true;label.append(input,' '+a);el('choices').append(label)});
 el('result').hidden=true;el('result').querySelector('details').open=false;el('parameter').max=c.max;el('parameter').value=c.start;
 el('parameter-name').textContent=c.label;el('direction').textContent=c.hint;el('equation').textContent=c.eq;
}
function update(){
 const k=key(),n=+el('parameter').value,v=data[k][n],g=el('chart').getContext('2d');
 const bars=k==='pulley'?[['Incline tension',v.T1],['Hanging tension',v.T2]]:[['Downhill weight',v.demand],['Friction',k==='ramp'?v.capacity:v.friction]];
 if(k==='ramp')bars[1][0]='Static limit';
 el('amount').textContent=k==='pulley'?v.disk_mass+' kg':k==='angles'?(n?'From vertical':'From horizontal'):n+'°';
 el('readout').textContent=(k==='pulley'?'Hanging mass downward':v.theta+'° above horizontal · '+v.regime)+' · a = '+v.a.toFixed(3)+' m/s². '+bars.map(([a,b])=>a+' '+b.toFixed(2)+' N').join('; ')+'.';
 g.clearRect(0,0,630,300);g.lineWidth=4;g.strokeStyle='#dbf1ed';g.fillStyle='#8be3be';
 if(k!=='pulley'){const t=v.theta*Math.PI/180;g.save();g.translate(20,220);g.rotate(-t);g.beginPath();g.moveTo(0,0);g.lineTo(204,0);g.stroke();g.fillRect(85,-28,33,26);g.restore();}
 else{g.beginPath();g.moveTo(16,220);g.lineTo(143,140);g.lineTo(143,220);g.stroke();g.beginPath();g.arc(155,115,29,0,2*Math.PI);g.fillStyle="rgba(139,227,190,"+(v.disk_mass/7)+")";g.fill();g.stroke();g.fillStyle="#8be3be";g.beginPath();g.moveTo(70,176);g.lineTo(140,91);g.moveTo(184,115);g.lineTo(184,212);g.stroke();g.fillRect(166,210,35,34);g.fillRect(60,166,30,25);}
 g.font='25px system-ui';bars.forEach(([label,value],i)=>{const y=65+i*97;g.fillStyle='#fff';g.fillText(label,242,y);g.fillStyle=i?'#ffce8c':'#8be3be';g.fillRect(242,y+14,value/30*350,26)});
 g.fillStyle='#dbece7';g.font='21px system-ui';g.fillText('Force scale: 0–30 N',242,256);
}
el('case').onchange=reset;el('retry').onclick=()=>{reset();el('choices').querySelector('input')?.focus()};el('parameter').oninput=update;
el('guess').onsubmit=e=>{e.preventDefault();const c=config[key()],choice=Number(new FormData(e.target).get('prediction'));el('feedback').textContent=(choice===c.correct?'Yes. ':'Check the comparison. ')+c.why;el('result').hidden=false;update()};
reset();fetch('mechanics.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(rows=>{data=rows;el('guess').querySelector('button').disabled=false}).catch(()=>el('setup').append(' Model data could not load. Reload or use the downloadable lab.'));


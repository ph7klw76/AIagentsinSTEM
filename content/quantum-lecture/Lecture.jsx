import React from 'react';
import {AbsoluteFill,Composition,Img,useCurrentFrame,registerRoot,staticFile} from 'remotion';
import lesson from './lesson.json';
import values from './values.json';

const panels=[
 ['Research team','Frozen model','Change skills and methods','Independent numerical referee'],
 ['At neutral geometry','IEᵥ = U₊(R₀) − U₀(R₀)','At separate minima','IEₐ = U₊(R₊) − U₀(R₀)'],
 ['Pilot · N₂⁺ at 2.25 bohr','Correct total spin','Ground-state fidelity ≈ 7 × 10⁻⁹','Test overlap with the ground-state subspace'],
 ['Mean absolute solver error','64.39 → 32.40 μEh',values.reduction.toFixed(2)+'% reduction','Seven cases · matched projected Hamiltonians'],
 ['Even π pair','●   ●','Odd π pair   ●   ●','Odd σ singlet   ●'],
 [],
 ['Mean gap error · 3 fresh N₂ geometries','0.50301 eV   bare space','0.07607 eV   ordinary correction','0.08486 eV   charge-weighted correction'],
 ['Same fitted coefficients','5.4138°   full SPAM','≈ 0°   single inner Davidson step','Question of priority: the coefficient fit'],
 ['¹⁴N₂ · rotationless threshold','15.61928 eV   predicted','15.58072 eV   measured','Difference   +0.03856 eV'],
 ['Reflection prompt','Show both charge-state errors.','Name the simplest matched control.','What would make you abandon the idea?']
];
function Frame() { const i=useCurrentFrame();
 const data=lesson.scenes[i];
 return <AbsoluteFill style={{background:'#f4f1e8',color:'#102e39',fontFamily:'Arial',padding:'70px 110px'}}>
 <div style={{fontSize:29,letterSpacing:3,color:'#256a62'}}>AI AGENTS IN STEM　 /　 SECTION 11</div>
 <h1 style={{fontSize:78,margin:'36px 0 14px'}}>{data.title}</h1>
 <div style={{fontSize:42,marginBottom:43}}>{data.display}</div>
 <div style={{background:'#102e39',color:'white',borderRadius:24,padding:'45px 65px',flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:30}}>
 {i===5?<><div style={{fontSize:35}}>Smallest achievable gap error at each bond length</div><Img style={{width:'82%',height:410,objectFit:'contain'}} src={staticFile('ceiling.png')}/></>:panels[i].map((s,j)=><div key={j} style={{fontSize:j===0?34:54,color:j===0?'#72d5c2':'white'}}>{s}</div>)}</div>
 <div style={{fontSize:25,marginTop:22}}>Molecular nitrogen　 /　 Quantum many-body method discovery</div></AbsoluteFill>
}
registerRoot(()=> <Composition id="Nitrogen" component={Frame} width={1920} height={1080} fps={30} durationInFrames={10} defaultProps={{i:0}}/>);


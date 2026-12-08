import React from 'react';
import {AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import lesson from './lesson.json';
import values from './values.json';

const ink='#102e39', paper='#f5f2e9', teal='#13786e', amber='#ffe2a2';
const stages=['Find a bottleneck','Propose rivals','Derive and implement','Score independently','Check prior art','Diagnose the failure','Freeze a decision','Repeat or stop'];
const stageByScene=[0,0,0,0,1,5,7,2,3,6,4,0,1,3,2,3,5,2,3,6,4,7];
const observations={
  original0:'A frozen team changes the instructions it reads.',
  loop:'At the next round, reload the recorded decision.',
  original1:'N₂: singlet, 14 electrons    •    N₂⁺: doublet, 13 electrons',
  contract:'Fresh geometries stay with the custodian until freeze.',
  branches:'Independent discriminator: overlap with the reference ground space.',
  original2:'A small residual identifies an eigenstate. Check which one.',
  memory:'Recipient: computational physicist, before both runs start.',
  derive:'Same Hamiltonian • same initial vector • same work cap',
  original3:'Tiny dense matrices: the fitted variant took 3.45× longer.',
  gate:'Archive the losing proposal with its cost and rejection condition.',
  original7:'Open priority question: how were the coefficients recovered?',
  bottleneck:'Next experiment: hold the solver fixed and change the space.',
  selectors:'Deliverable: a projector and signed errors for both charges.',
  diagnosis:'Next handoff: count the distinct choices before tuning scores.',
  original4:'How many distinct rank-two spaces can you form?',
  original5:'At three of four distances, both available choices miss 0.043 eV.',
  four:'Test old and revised teams with equal information and budgets.',
  cost:'The two corrected policies receive the same parent work.',
  original6:'Decision: keep the ordinary correction for this comparison.',
  release:'Stop at the cap. A fresh test needs a new protocol and new cases.',
  original8:'A retrospective threshold comparison leaves uncertainty open.',
  original9:'Carry the failed hypothesis and its falsifier into the next round.'
};
function Cards({s,beat}){
  if(s.key==='loop')return <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20}}>{stages.map((t,j)=><div key={t} style={{background:(beat?j>=4:j<4)?'#23545b':'#183d47',padding:27,borderRadius:14,minHeight:135}}><div style={{fontSize:28,color:amber}}>0{j+1}</div><div style={{fontSize:37,marginTop:12}}>{t}</div></div>)}</div>;
  if(s.key==='original5')return <Img style={{maxWidth:'100%',height:350,objectFit:'contain'}} src={staticFile('ceiling.png')}/>;
  if(s.key==='original3')return <div><div style={{fontSize:32,color:'#a6d9ce'}}>Mean absolute solver error · μEh</div>{[['HF-seeded Davidson',64.39],['Fitted diagonal',32.40]].map(([l,v],j)=><div key={l} style={{display:'flex',alignItems:'center',gap:25,marginTop:34,fontSize:39}}><div style={{width:390}}>{l}</div><div style={{height:42,width:v*8.5,background:j?'#71dcc5':amber}}/>{v.toFixed(2)}</div>)}{beat&&<div style={{color:amber,fontSize:36,marginTop:34}}>{values.reduction.toFixed(2)}% lower error at six actions per case</div>}</div>;
  return <div style={{display:'flex',flexDirection:'column',gap:22}}>{s.cards.map((card,j)=><div key={card} style={{borderLeft:'7px solid '+(j===beat?amber:'#679a9d'),padding:'19px 28px',background:j===beat?'#244b53':'#183943',fontSize:48,lineHeight:1.18,fontWeight:j===beat?600:400}}>{card}</div>)}</div>;
}
function Frame(){
 const f=useCurrentFrame(), i=Math.floor(f/2), beat=f%2, s=lesson.scenes[i];
 return <AbsoluteFill style={{background:paper,color:ink,fontFamily:'Arial',padding:'54px 94px'}}>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:29,letterSpacing:2,color:teal}}><span>AI AGENTS IN STEM　 /　 SECTION 11</span><span>{s.stage.toUpperCase()}</span></div>
 <h1 style={{fontSize:74,lineHeight:1.08,margin:'28px 0 12px'}}>{s.title}</h1>
 <div style={{fontSize:38,marginBottom:28}}>{s.display}</div>
 <div style={{background:ink,color:'white',padding:'36px 56px',borderRadius:22,height:482,display:'flex',flexDirection:'column',justifyContent:'center'}}><Cards s={s} beat={beat}/></div>
 <div style={{fontSize:34,height:76,display:'flex',alignItems:'center',color:teal,opacity:beat?1:0}}>{observations[s.key]}</div>
 <div style={{borderTop:'2px solid #b6c8bd',paddingTop:17,display:'flex',gap:18,alignItems:'center',fontSize:28}}><b>Discovery loop</b><span> / </span><span>{stages[stageByScene[i]]}</span><div style={{display:'flex',marginLeft:'auto',gap:7}}>{stages.map((s,j)=><div key={s} style={{background:j===stageByScene[i]?teal:'#cdd9d0',width:38,height:10}}/>)}</div></div></AbsoluteFill>;
}
registerRoot(()=> <Composition id="Nitrogen" component={Frame} width={1920} height={1080} fps={30} durationInFrames={2*lesson.scenes.length}/>);


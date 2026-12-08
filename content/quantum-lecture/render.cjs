const path=require('node:path'),fs=require('node:fs');
const modules=process.env.REMOTION_MODULES||path.join(process.cwd(),'node_modules');
const load=id=>require(require.resolve(id,{paths:[modules]}));
(async()=>{
 const url=await load('@remotion/bundler').bundle({entryPoint:path.resolve('Lecture.jsx'),publicDir:path.resolve('graphics'),webpackOverride:cfg=>({...cfg,resolve:{...cfg.resolve,modules:[modules,...(cfg.resolve.modules||["node_modules"])]}})});
 const api=load('@remotion/renderer'),browserExecutable=process.env.CHROME_BINARY;
 const browser=await api.openBrowser('chrome',{browserExecutable});
 try {const comp=await api.selectComposition({serveUrl:url,id:'Nitrogen',browserExecutable,puppeteerInstance:browser});
 for(let i=0;i<comp.durationInFrames;i++) await api.renderStill({composition:comp,serveUrl:url,frame:i,puppeteerInstance:browser,browserExecutable,output:'frame-'+i+'.png'});
 }finally{await browser.close({silent:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});

// This composition renders animated video beat keyframes. FFmpeg later holds each
// beat on the measured narration clock. The compact timeline avoids rerendering holds.
const fs=require('node:fs');
const path=require('node:path');
const modules=process.env.REMOTION_MODULES || path.join(__dirname,'node_modules');
const load=id=>require(require.resolve(id,{paths:[modules]}));
const cache=process.argv[2] && path.resolve(process.argv[2]);
if (!cache) throw new Error('Usage: node render.cjs CACHE');
async function main() {
  const out=path.join(cache,'frames'); fs.mkdirSync(out,{recursive:true});
  console.log('Loading local Remotion runtime');
  const bundler=load('@remotion/bundler'), api=load('@remotion/renderer');
  console.log('Bundling lecture composition');
  const url=await bundler.bundle({entryPoint:path.join(__dirname,'Lecture.jsx'),
    publicDir:path.join(cache,'graphics'),outDir:path.join(cache,'bundle'),enableCaching:false,
    onProgress:n=>{if ((Math.round(n)%25)===0) console.log('Bundle',n);},
    webpackOverride:cfg=>({...cfg,resolve:{...cfg.resolve,modules:[modules,...(cfg.resolve.modules||['node_modules'])]}})});
  const browserExecutable=process.env.CHROME_BINARY||undefined;
  console.log('Starting headless browser');
  const browser=await api.openBrowser('chrome',{browserExecutable});
  try{
    const opts={serveUrl:url,browserExecutable,puppeteerInstance:browser};
    const composition=await api.selectComposition({...opts,id:'Session12'});
    await api.renderFrames({...opts,composition,outputDir:out,imageFormat:'png',concurrency:3,
      onStart:()=>console.log('Rendering',composition.durationInFrames,'scientific frames'),
      onFrameUpdate:n=>{if(n%65===0) console.log(n)}});
  }finally{await browser.close({silent:true});}
}
main().catch(err=>{console.error(err);process.exitCode=1;});

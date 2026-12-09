// Render the same Composition through Remotion Player. This alternate renderer
// avoids bundling the entire editing Studio on slower Windows filesystems.
const path=require('node:path'),fs=require('node:fs'),http=require('node:http');
const mods=process.env.REMOTION_MODULES||path.join(__dirname,'node_modules');
const toolmods=process.env.PLAYWRIGHT_MODULES||mods;
const load=(id,from)=>require(require.resolve(id,{paths:[from]}));
const cache=path.resolve(process.argv[2]);
const story=require('./story.json');
const count=13*story.reduce((n,c)=>n+c.cues.length,0);
async function main(){
  const out=path.join(cache,'frames');fs.mkdirSync(out,{recursive:true});
  const esbuild=load('esbuild',mods),pw=load('playwright',toolmods);
  const entry=[
    "import React,{useRef} from 'react';import {createRoot,flushSync} from 'react-dom/client';",
    "import {Player} from '@remotion/player';import {Lecture} from './Lecture.jsx';",
    "const ref=React.createRef();",
    "createRoot(document.getElementById('root')).render(React.createElement(Player,{ref,component:Lecture,compositionWidth:1280,compositionHeight:720,fps:20,durationInFrames:"+count+",style:{width:1280,height:720},controls:false}));",
    "window.doFrame=async (frame)=>{while(!ref.current) await new Promise(r=>setTimeout(r,10));ref.current.seekTo(frame);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));};"
  ].join("\n").replace('{createRoot,flushSync}','{createRoot}');
  console.log('Building the Remotion Player composition');
  const build=await esbuild.build({stdin:{contents:entry,resolveDir:__dirname,loader:'jsx'},bundle:true,
    nodePaths:[mods],define:{'process.env.NODE_ENV':'"production"'},write:false,
    outfile:'lecture.js',loader:{'.json':'json'},logLevel:'warning'});
  const body=build.outputFiles[0].contents;
  const server=http.createServer((req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1');
    if(url.pathname.endsWith('.js')){res.setHeader('Content-Type','text/javascript');res.end(body);return;}
    if(/gap-\d-\d+\.png$/.test(url.pathname)){
      res.setHeader('Content-Type','image/png');res.end(fs.readFileSync(path.join(cache,'graphics',path.basename(url.pathname)))); return;}
    res.setHeader('Content-Type','text/html');res.end('<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box} html,body,#root{margin:0;width:1280px;height:720px;overflow:hidden}</style><div id="root"></div><script src="/lecture.js"></script>');
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const browser=await pw.chromium.launch({executablePath:process.env.CHROME_BINARY||undefined,headless:true});
  try{
    console.log('Capturing',count,'frames from Remotion Player');
    const pages=await Promise.all([0,1,2].map(async ()=>{
      const p=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
      p.on('pageerror',console.error);
      await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForFunction(()=>typeof window.doFrame==='function');return p;
    }));
    await Promise.all(pages.map(async(page,idx)=>{
      for(let i=idx;i<count;i+=pages.length){
        await page.evaluate(f=>window.doFrame(f),i);
        // Wait for the requested Manim image. SVG <image> has no .decode().
        if(i>=104&&i<156){
          const ref=await page.locator('svg image').getAttribute('href');
          await page.evaluate(async src=>{let image=new Image();image.src=src;await image.decode();await new Promise(r=>requestAnimationFrame(r));},ref);
        }
        await page.screenshot({path:path.join(out,'element-'+String(i).padStart(3,'0')+'.png')});
        if(i%65===0) console.log('Frame',i);
      }
    }));
  }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});

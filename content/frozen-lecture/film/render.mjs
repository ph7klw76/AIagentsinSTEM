import path from 'node:path';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill,renderMedia} from '@remotion/renderer';
const here=path.dirname(fileURLToPath(import.meta.url));
const out=path.resolve(here,'../../../.local/frozen');
const serveUrl=await bundle({entryPoint:path.join(here,'lecture.tsx'),outDir:path.join(out,'bundle')});
const executable=process.env.CHROME_PATH;
const browser=await openBrowser('chrome',{browserExecutable:executable});
try{
 const args={serveUrl,puppeteerInstance:browser,browserExecutable:executable};
 const composition=await selectComposition({...args,id:'FrozenScientificAgent'});
 await renderStill({...args,composition,frame:1250,output:path.join(out,'thumbnail.png')});
 const mode=process.argv[2] || 'full';
 await renderMedia({...args,composition,frameRange:mode==='sample'?[1150,1299]:undefined,concurrency:4,codec:'h264',crf:18,pixelFormat:'yuv420p',colorSpace:'bt709',muted:true,outputLocation:path.join(out,'mechanics-'+mode+'.mp4')});
}finally{await browser.close({silent:true});}


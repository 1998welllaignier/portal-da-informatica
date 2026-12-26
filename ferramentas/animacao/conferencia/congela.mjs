// congela.mjs <index.html> <parte 0-1> <parte 0-1>: acha trecho parado (>= 0,35 s) antes de gravar
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const b = await chromium.launch({args:['--allow-file-access-from-files']}); const p = await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+require('path').resolve(process.argv[2])); await p.waitForFunction('window.__ready',null,{timeout:20000});
const r = await p.evaluate(async([A,B])=>{ const c=document.querySelector('canvas'), W=640,H=360,o=new OffscreenCanvas(W,H),x=o.getContext('2d',{willReadFrequently:true}); let ref=null,t0=0; const out=[];
 for(let i=Math.floor(DEMO.duration*10*A);i<DEMO.duration*10*B;i++){ const t=i/10; await renderAt(t); x.drawImage(c,0,0,W,H); const d=x.getImageData(0,0,W,H).data; let s=0; if(ref){ for(let k=0;k<d.length;k+=4) s+=Math.abs(d[k]-ref[k])+Math.abs(d[k+1]-ref[k+1])+Math.abs(d[k+2]-ref[k+2]); s/=(W*H*3*255);} if(!ref||s>0.0005){ if(ref&&t-t0>0.35) out.push(t0.toFixed(1)+'–'+t.toFixed(1)); ref=d; t0=t; } } return out; },[+process.argv[3],+process.argv[4]]);
console.log(process.argv[3], r.length?r.join('  '):'nada parado'); await b.close();

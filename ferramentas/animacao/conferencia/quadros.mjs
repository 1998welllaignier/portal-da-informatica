// quadros.mjs <index.html> <saida.jpg> <colunas> t1 t2 ...  → quadros tirados direto do código (sem gravar), em grade
// folha do vídeo inteiro antes de gravar: node quadros.mjs $V/index.html folha.jpg 5 $(python3 -c "print(*[round(i*1.72,2) for i in range(40)])")
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright'); import fs from 'fs'; import path from 'path';
const [,, html, saida, col, ...ts] = process.argv; const b = await chromium.launch({args:['--allow-file-access-from-files']}); const p = await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve(html)); await p.waitForFunction('window.__ready',null,{timeout:30000});
const u = await p.evaluate(async([T,n])=>{ const c=document.querySelector('canvas'),o=document.createElement('canvas'),w=Math.round(2700/n),h=Math.round(w*9/16); o.width=w*n; o.height=h*Math.ceil(T.length/n); const x=o.getContext('2d'); for(let i=0;i<T.length;i++){ await renderAt(T[i]); x.drawImage(c,(i%n)*w,Math.floor(i/n)*h,w,h);} return o.toDataURL('image/jpeg',.9); },[ts.map(Number),+col]);
fs.writeFileSync(saida,Buffer.from(u.split(',')[1],'base64')); await b.close();

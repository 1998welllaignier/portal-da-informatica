// varre.mjs <index.html>: percorre o vídeo todo e lista erro de código e palavra marcada que não existe
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const b = await chromium.launch({args:['--allow-file-access-from-files']});
const p = await b.newPage(); const erros=new Set(); p.on('pageerror',e=>erros.add('pageerror '+e.message)); p.on('console',m=>{ if(m.type()!=='log') erros.add(m.text().slice(0,200)); });
await p.goto('file://'+require('path').resolve(process.argv[2]),{waitUntil:'load'}); await p.waitForFunction('window.__ready',null,{timeout:20000});
const r = await p.evaluate(async()=>{ const out=[]; for(let t=0;t<DEMO.duration;t+=.25){ try{ await renderAt(t); }catch(e){ out.push(t.toFixed(2)+': '+e.message); if(out.length>15) break; } } return {out, faltou: window.__faltou||[], dur: DEMO.duration}; });
console.log(JSON.stringify(r,null,1)); console.log([...erros].slice(0,15).join('\n')); await b.close();

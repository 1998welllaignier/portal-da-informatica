/* 🔎 GABARITO MUDOU? (27/12/2026) — depois de trocar alternativas, mostra cada pergunta em que a CERTA ficou diferente da versão antiga (git), para conferir uma a uma.
   Uso: node ferramentas/auditoria/gabarito_mudou.js <commit-antigo> <bimestre 1 a 4> [ano: 2027] */
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
process.chdir(path.join(__dirname,'../..'));
const lim=x=>String(x).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const carrega=(src)=>{const A={};const P={registrarConteudo(){},registrarAtividades:(i,d)=>A[i]=d,atividades:A};new Function('window','PORTAL',src)({PORTAL:P},P);return A};
const base=process.argv[2],bim=process.argv[3];
const pega=A=>{const o={};for(const id in A)for(const m in A[id])for(const n in A[id][m])if(Array.isArray(A[id][m][n]))A[id][m][n].forEach(a=>(a.perguntas||[]).forEach(p=>{if(!p.opcoes)return;const k=m+'.'+n+'|'+lim(p.p);(o[k]=o[k]||[]).push([lim(p.opcoes[p.certo]),p.opcoes.map(lim).filter((_,i)=>i!==p.certo)])}));return o};
for(const s of [6,7,8,9])for(const t of ['','-trilha']){const f=`dados/atividades/informatica-${s}ano-${process.argv[4]||2027}-${bim}bim${t}.js`;let v;try{v=pega(carrega(execSync(`git show ${base}:${f}`,{maxBuffer:1e8}).toString()))}catch(e){console.log(f,e.message.slice(0,80));continue}
 const n=pega(carrega(fs.readFileSync(f,'utf8')));for(const k in n)n[k].forEach(([c,o],i)=>{const a=(v[k]||[])[i];if(a&&a[0]!==c)console.log(`${s}${t?'T':''} ${k.split('|')[0]} ${k.split('|')[1].slice(0,70)} || ERA: ${a[0]} || É: ${c} || outras: ${o.join(' / ')}`)})}

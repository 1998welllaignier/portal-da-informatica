#!/usr/bin/env node
/* 🔎 QUALIDADE DAS PERGUNTAS (27/12/2026) — uso: node ferramentas/auditoria/qualidade_perguntas.js 2027-1bim [--tudo]
   Aponta, missão por missão: SEM-PORQUÊ (pergunta sem "why") · FRASE-SEM-PORQUÊ (✔/✘ do Fechamento sem explicação) · CERTA-COMPRIDA (a certa é bem maior que as outras e entrega a resposta) ·
   2-OPÇÕES (frase falsa do Fechamento em que só sobra uma opção) · REPETIDA (a mesma pergunta volta na mesma missão) ·
   SEGUIDAS (3 ou mais tarefas de marcar uma depois da outra) · SEM-BÔNUS (missão da turma sem ⭐ Bônus relâmpago). Sai com erro se houver aviso. */
global.window = global; const A = {}, fs = require("fs"), path = require("path"), D = path.join(__dirname, "../../dados/atividades");
global.PORTAL = { registrarConteudo() {}, registrarAtividades: (i, d) => A[i] = d, atividades: A };
const filtro = process.argv.slice(2).find(a => !a.startsWith("--")) || "2027", tudo = process.argv.includes("--tudo");
fs.readdirSync(D).filter(f => f.includes(filtro)).forEach(f => require(path.join(D, f)));
const lim = s => String(s).replace(/<[^>]+>/g, "").trim(), norm = s => lim(s).toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, ""), av = {}, poe = (t, x) => (av[t] = av[t] || []).push(x);
for (const id in A) for (const m in A[id]) { const o = A[id][m], on = id.replace("informatica-", "") + " " + m, vistos = [];
  for (const e of ["lembra", "pratica", "basico", "desafio", "turbo", "aplicar", "bonus"]) { const l = o[e] || [];
    l.forEach((a, i) => (a.perguntas || []).forEach(p => { if (!p.opcoes) return; const T = p.opcoes.map(x => lim(x).length), c = T[p.certo], out = Math.max(...T.filter((_, k) => k !== p.certo));
      if (!p.why) poe("SEM-PORQUÊ", `${on} ${e}/${i + 1} · ${lim(p.p)}`); if (c > out * 1.5 && c - out > 12) poe("CERTA-COMPRIDA", `${on} ${e}/${i + 1} · ${lim(p.opcoes[p.certo])}`);
      if (/^m\d/.test(m)) { const k = norm(p.p), n = k.replace(/[^0-9]/g, ""); if (vistos.some(v => v.k === k && v.op === String(p.opcoes))) poe("REPETIDA", `${on} ${e}/${i + 1} · ${lim(p.p)}`); vistos.push({ k, n, op: String(p.opcoes) }); } }));
    if (["basico", "desafio", "turbo"].includes(e)) { let r = 0; l.forEach(a => { if (a.tipo === "relembre") { r = 0; return; } r = a.tipo === "escolha" ? r + 1 : 0; if (r === 3) poe("SEGUIDAS", `${on} ${e}`); }); } }
  (o.vf || []).forEach((x, i) => { if (!x.why && !(x.corrigir && !/trilha/.test(id))) poe("FRASE-SEM-PORQUÊ", `${on} frase ${i + 1}`); if (x.corrigir && x.corrigir.opcoes.length < 3) poe("2-OPÇÕES", `${on} · ${x.corrigir.trecho}`); });
  if (/^m\d/.test(m) && !/trilha/.test(id) && !(o.bonus || []).length) poe("SEM-BÔNUS", on); }
let n = 0; for (const t in av) { n += av[t].length; console.log(`\n── ${t} (${av[t].length})`); av[t].slice(0, tudo ? 1e9 : 12).forEach(x => console.log("  " + x)); if (!tudo && av[t].length > 12) console.log("  … (--tudo mostra o resto)"); }
console.log(`\n====== ${n} aviso(s) em ${Object.keys(A).length} apostila(s) ======`); process.exit(n ? 1 : 0);

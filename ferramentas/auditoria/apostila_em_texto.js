#!/usr/bin/env node
/* ============================================================
   📄 APOSTILA EM TEXTO (23/12/2026, 🎬) — para a leitura de revisão.
   Escreve, em texto corrido, TUDO o que o aluno vê de uma apostila além do texto da fontes/*.md:
   cada atividade de cada missão (pergunta, opções, qual está marcada como CERTA, pares, ordem certa, categorias…),
   o V ou F (com o gabarito) e a prova do bimestre (com a certa descoberta pela impressão digital).
   Uso: node ferramentas/auditoria/apostila_em_texto.js <id-da-apostila> > saida.txt
   ============================================================ */
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.join(__dirname, "../.."), aid = process.argv[2];
const P = { conteudo: {}, atividades: {}, provas: {}, registrarConteudo: (i, d) => P.conteudo[i] = d, registrarAtividades: (i, d) => P.atividades[i] = d, registrarProva: (i, d) => P.provas[i] = d };
const ctx = { PORTAL: P, window: { PORTAL: P } }; vm.createContext(ctx);
for (const d of ["conteudo", "atividades", "provas"]) { const f = path.join(RAIZ, "dados", d, aid + ".js"); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, "utf8"), ctx); }
const hash = require(path.join(RAIZ, "js", "prova-hash.js"));
const L = s => String(s == null ? "" : s).replace(/<br\s*\/?>/g, " / ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const C = P.conteudo[aid] || { missoes: [] }, A = P.atividades[aid] || {}, out = [];
const w = s => out.push(s);
const atividade = (at, onde) => {
  w(`\n  [${onde}] (${at.tipo}) ${L(at.titulo || "")}`); if (at.enunciado) w(`    enunciado: ${L(at.enunciado)}`); if (at.texto) w(`    texto: ${L(at.texto)}`);
  if (at.tipo === "escolha") (at.perguntas || []).forEach((q, k) => { w(`    P${k + 1}: ${L(q.p)}`); (q.opcoes || []).forEach((o, j) => w(`       ${j === q.certo ? "✅" : "  "} ${L(o.t || o)}`)); });
  else if (at.tipo === "ligar") (at.pares || []).forEach(p => w(`    • ${L(p.a)}  ⟷  ${L(p.b)}`));
  else if (at.tipo === "ordenar") (at.itens || []).forEach((x, i) => w(`    ${i + 1}. ${L(x.t || x)}`));
  else if (at.tipo === "classificar") { if (at.categorias) w(`    categorias: ${at.categorias.map(c => L(c.nome || c.t || c)).join(" | ")}`); (at.itens || []).forEach(x => w(`    • ${L(x.t || x[0] || x)} → ${L(x.cat != null ? (at.categorias[x.cat] && (at.categorias[x.cat].nome || at.categorias[x.cat])) || x.cat : x.c || x[1] || "")}`)); }
  else if (at.tipo === "completar") w(`    ${JSON.stringify(at.frases || at.lacunas || at.texto || at).slice(0, 1500)}`);
  else { const resto = Object.assign({}, at); ["tipo", "titulo", "enunciado", "texto", "explicacao", "robo", "bit", "dica"].forEach(k => delete resto[k]); w(`    dados: ${L(JSON.stringify(resto)).slice(0, 1800)}`); }
  if (at.explicacao) w(`    explicação: ${L(at.explicacao)}`);
};
w(`######## ${aid} · ${L(C.titulo || "")}`);
for (const m of C.missoes || []) {
  w(`\n================ ${m.id} · ${L(m.titulo)} ================`);
  const Am = A[m.id] || {};
  for (const [grupo, lista] of Object.entries(Am)) if (Array.isArray(lista)) {
    if (grupo === "vf") { w(`\n  [V ou F]`); lista.forEach((q, i) => w(`    ${q.v ? "V" : "F"} · ${L((m.vf || [])[i] && ((m.vf[i].t || m.vf[i].p || m.vf[i])))}${q.corr ? "  (correção: " + L(JSON.stringify(q.corr)) + ")" : ""}`)); continue; }
    lista.forEach((at, i) => at && at.tipo && atividade(at, `${m.id}.${grupo}[${i}]`));
  }
}
const pv = P.provas[aid];
if (pv) { w(`\n================ PROVA DO BIMESTRE ================`);
  (pv.questoes || []).forEach(q => { const certa = (q.opcoes || []).find(o => hash(aid, q.id, o) === q.h); w(`  [${q.id}] ${L(q.p)}`); (q.opcoes || []).forEach(o => w(`     ${o === certa ? "✅" : "  "} ${L(o)}`)); if (!certa) w("     ⚠️ nenhuma opção bate com a impressão digital"); }); }
console.log(out.join("\n"));

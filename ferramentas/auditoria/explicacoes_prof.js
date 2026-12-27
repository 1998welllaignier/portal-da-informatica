/* 💬 EXPLICAÇÕES DO PROFESSOR (27/12/2026) — confere dados/explicacoes-prof.js com as Perguntas rápidas de 2027:
   mesma quantidade de itens, mesma letra (V ou F) e a mesma frase certa. O arquivo é editado à mão (não há gerador): mudou uma Pergunta rápida, mude lá também e rode isto.
   Uso: node ferramentas/auditoria/explicacoes_prof.js   (certo = 0 diferenças) */
const fs = require("fs"), path = require("path");
process.chdir(path.join(__dirname, "../.."));
const A = {}, P = { registrarConteudo() {}, registrarAtividades: (i, d) => A[i] = d, atividades: A }, w = { PORTAL: P };
const roda = f => new Function("window", "PORTAL", fs.readFileSync(f, "utf8"))(w, P);
roda("dados/explicacoes-prof.js");
fs.readdirSync("dados/atividades").filter(f => /-2027-\dbim/.test(f)).forEach(f => roda("dados/atividades/" + f));
const n = s => String(s).replace(/<[^>]+>/g, "").replace(/[“”"]/g, "").toLowerCase().trim();
let itens = 0, dif = 0;
const erro = (...x) => { dif++; console.log("✗", ...x); };
for (const id in A) for (const m in A[id]) {
  const vf = A[id][m] && A[id][m].vf; if (!Array.isArray(vf)) continue;
  const ex = ((P.explicProf[id] || {}).vf || {})[m];
  if (!ex || ex.length !== vf.length) { erro(id, m, "quantidade", ex ? ex.length : 0, "≠", vf.length); continue; }
  vf.forEach((q, i) => {
    itens++;
    if ((ex[i][0] === "V") !== q.v) erro(id, m, i + 1, "letra", ex[i]);
    if (/o certo é “/.test(ex[i]) && q.corrigir && !n(ex[i]).includes("o certo é " + n(q.corrigir.certo))) erro(id, m, i + 1, "frase certa", ex[i], "≠", q.corrigir.certo);
  });
}
console.log(`${itens} itens, ${dif} diferenças`); process.exit(dif ? 1 : 0);

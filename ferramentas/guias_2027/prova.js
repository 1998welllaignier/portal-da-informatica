/* 📘 Conta as questões do banco da prova de 2027 (por missão e por tipo) para o guia. Uso: node ferramentas/guias_2027/prova.js 1 */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..", ".."), b = process.argv[2] || "1"; let X;
global.PORTAL = { registrarProva: (id, o) => { X = o; } }; const out = {};
for (const s of [6, 7, 8, 9]) { eval(fs.readFileSync(path.join(R, `dados/provas/informatica-${s}ano-2027-${b}bim.js`), "utf8")); const q = X.questoes, ms = [...new Set(q.map(x => x.m))];
  const n = ms.map(m => q.filter(x => x.m === m).length);
  out[s] = { total: q.length, min: Math.min(...n), max: Math.max(...n), me: q.filter(x => x.tipo === "me").length, vf: q.filter(x => x.tipo === "vf").length, ms: ms.length }; }
for (const s of [6, 7, 8, 9]) { eval(fs.readFileSync(path.join(R, `dados/provas/informatica-${s}ano-2027-${b}bim-trilha.js`), "utf8")); const q = X.questoes, ms = [...new Set(q.map(x => x.m))];
  const f = t => { const n = ms.map(m => q.filter(x => x.m === m && x.tipo === t).length); return [Math.min(...n), Math.max(...n)]; };
  out[s].trilha = { me: f("me"), vf: f("vf"), alt: Math.max(...q.filter(x => x.tipo === "me").map(x => x.opcoes.length)) }; }
fs.mkdirSync("/tmp/guias", { recursive: true }); fs.writeFileSync(`/tmp/guias/prova-${b}.json`, JSON.stringify(out)); console.log(out);

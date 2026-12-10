/* 📘 Conta as questões do banco da prova de 2027 (por missão e por tipo) para o guia. Uso: node ferramentas/guias_2027/prova.js 1 */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..", ".."), b = process.argv[2] || "1"; let X;
global.PORTAL = { registrarProva: (id, o) => { X = o; } }; const out = {};
for (const s of [6, 7, 8, 9]) { eval(fs.readFileSync(path.join(R, `dados/provas/informatica-${s}ano-2027-${b}bim.js`), "utf8")); const q = X.questoes, ms = [...new Set(q.map(x => x.m))];
  out[s] = { total: q.length, por: q.length / ms.length, me: q.filter(x => x.tipo === "me").length / ms.length, vf: q.filter(x => x.tipo === "vf").length / ms.length, ms: ms.length }; }
fs.mkdirSync("/tmp/guias", { recursive: true }); fs.writeFileSync(`/tmp/guias/prova-${b}.json`, JSON.stringify(out)); console.log(out);

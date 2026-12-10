// 📝 Extrai os textos de apostilas (fontes/*.md + dados/atividades/*.js + dados/provas/*.js) em JSON,
// para o verificar_portugues.py conferir. Uso: node extrai.js <pasta do portal> <id da apostila> [...]
const fs = require("fs"), path = require("path");
const raiz = process.argv[2], ids = process.argv.slice(3);

function textosAtividades(arq) {
  const A = {}; global.window = global;
  global.PORTAL = { atividades: A, registrarConteudo() {}, registrarAtividades: (i, a) => (A[i] = a) };
  try { delete require.cache[require.resolve(arq)]; require(arq); } catch (e) { console.error("⚠️", arq, e.message); return []; }
  const out = [];
  (function walk(v, onde) {
    if (typeof v === "string") out.push([onde, v]);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, onde));
    else if (v && typeof v === "object") for (const k in v) { if (/^(id|tipo|img|svg|src|icone|cor|som|chave|aid)$/i.test(k)) continue; walk(v[k], onde || k); }
  })(A, "");
  return out;
}
function limpaMd(t) {
  return t.replace(/```[\s\S]*?```/g, " ").replace(/`[^`]*`/g, " ").replace(/https?:\/\/\S+/g, " ").replace(/<[^>]+>/g, " ");
}
const out = [];
for (const id of ids) {
  const f = path.join(raiz, "fontes", id + ".md");
  if (fs.existsSync(f)) limpaMd(fs.readFileSync(f, "utf8")).split(/\n/).forEach((l, i) => out.push([id + ".md:" + (i + 1), l]));
  const a = path.join(raiz, "dados/atividades", id + ".js");
  if (fs.existsSync(a)) textosAtividades(a).forEach(([o, s]) => out.push([id + ".js[" + o + "]", s]));
  const pv = path.join(raiz, "dados/provas", id + ".js");
  if (fs.existsSync(pv)) { const t = fs.readFileSync(pv, "utf8"); (t.match(/"p":"(?:[^"\\]|\\.)*"/g) || []).forEach(m => out.push([id + ".prova", JSON.parse(m.slice(4))])); }
}
process.stdout.write(JSON.stringify(out));

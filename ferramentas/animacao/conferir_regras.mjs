// 📏 CONFERIDOR DAS REGRAS DO CARDÁPIO (20/12/2026, pedido do professor: "não precisar ficar relembrando em cada conversa")
//   node conferir_regras.mjs <pasta_do_video>
// Lê o cenas.js e o index.html e confere as regras da seção 5.7 (efeitos) e 5.4 (personagem) do docs/CARDAPIO-ANIMACAO.md
// e do docs/PADRAO-VIDEOS-2D.md que dá para conferir no código. O montar.sh roda isto ANTES de gravar:
// ❌ reprova (nada é gravado) · ⚠️ avisa (o diretor confere e explica no relatório).
import fs from "node:fs";
import path from "node:path";
const pasta = process.argv[2];
const js = fs.readFileSync(path.join(pasta, "cenas.js"), "utf8");
const html = fs.readFileSync(path.join(pasta, "index.html"), "utf8");
const conta = nome => (js.match(new RegExp("(?<![\\w.])" + nome + "\\(", "g")) || []).length;
let erros = 0, avisos = 0;
const ruim = s => { console.log("❌ " + s); erros++; }, aviso = s => { console.log("⚠️ " + s); avisos++; }, bom = s => console.log("✅ " + s);

// --- sempre ---
const grao = +((html.match(/grao:\s*([\d.]+)/) || [])[1] || 0);
grao > 0 && grao <= .08 ? bom(`granulado ${grao}`) : ruim(`granulado (VIDEO.grao) deve existir e ficar entre .01 e .08 (está ${grao})`);
conta("brilho") > 0 ? bom(`glow no que é falado (${conta("brilho")} usos)`) : ruim("nenhum brilho(): o que está sendo falado precisa brilhar");
conta("camCamada") > 0 ? bom(`parallax (${conta("camCamada")})`) : aviso("sem camCamada (parallax) nas cenas com cenário");

// --- limites da seção 5.7 ---
const lim = [["pullback", 2], ["matchCut", 2], ["glitch", 2]];
for (const [e, n] of lim) { const c = conta(e); c <= n ? bom(`${e}: ${c} (limite ${n})`) : ruim(`${e}: ${c} usos, o limite é ${n} por vídeo`); }
const tm = conta("letraJanela"); tm === 1 ? bom("track matte na abertura (1)") : ruim(`track matte (letraJanela): ${tm}; tem de ser exatamente 1, na palavra-chave da abertura`);
conta("palavraMascara") > 0 ? bom(`mask reveal nos conceitos (${conta("palavraMascara")})`) : ruim("nenhum palavraMascara: toda palavra-conceito entra com mask reveal");
if (conta("comRastro") + conta("riscosVelocidade") === 0) aviso("sem motion blur: se algo viaja rápido no vídeo (voa, desce, corre), use comRastro/riscosVelocidade");
if (conta("textoNaFala") === 0) aviso("sem split text na cena: lista de 3+ itens que vira título (T5/T13) pede textoNaFala");
if (conta("holofote") === 0) aviso("sem holofote: detalhe entre muitos, número ou alerta pedem holofote");
const gl = [...js.matchAll(/glitch\(t,\s*[^,]+,\s*([\d.]+)/g)].map(m => +m[1]); if (gl.some(d => d > .3)) ruim("glitch com mais de 0,3 s");
if (conta("glitch") > 0 && !/"glitch"\]/.test(js)) ruim("glitch na tela sem o som \"glitch\" em sons()");

// --- personagem presente (5.4 e PADRAO-VIDEOS-2D: bonequinho na maioria das cenas; verificador antigo reprovava < 30%) ---
const blocos = js.split(/CENAS\[\d+\]\s*=/).slice(1);
const nomes = [...js.matchAll(/const (\w+) = \([^)]*\) => pers\(/g)].map(m => m[1]).concat(["pers", "personagem"]);
const comP = blocos.filter(b => nomes.some(n => new RegExp("(?<![\\w.])" + n + "\\(").test(b))).length;
const pct = blocos.length ? Math.round(100 * comP / blocos.length) : 0;
pct >= 30 ? bom(`personagem em ${comP} de ${blocos.length} cenas (${pct}%)`) : ruim(`personagem em só ${comP} de ${blocos.length} cenas (${pct}%): o mínimo é 30% (o ideal, a maioria)`);

// --- som em toda cena ---
const semSom = blocos.filter(b => !/sons\(\)\s*\{\s*return\s*\[\s*\[/.test(b) && !/sons\(\)\s*\{\s*const s = \[/.test(b)).length;
semSom === 0 ? bom("toda cena tem sons()") : aviso(`${semSom} cena(s) sem sons(): toda ação visível tem um som`);

// --- vídeo reaproveitável: nada de ano, bimestre ou turma escritos na tela ---
const telaTxt = [...js.matchAll(/(?:txt|palavra|palavraMascara|pilula|balao)\(\s*["'`]([^"'`]+)["'`]/g)].map(m => m[1]);
const datado = telaTxt.filter(s => /\b20\d\d\b|bimestre|\bbim\.|turma [AB]/i.test(s));
datado.length ? ruim("texto datado na tela (vídeo precisa ser reaproveitável): " + datado.join(" | ")) : bom("nenhum ano, bimestre ou turma na tela");

// --- selo: só o do núcleo (sem "W", aprovado em 20/12/2026) ---
/"W"/.test(js) && /Welington/.test(js) ? aviso("parece haver um selo desenhado na cena; o selo é só o do nucleo.js (sem o W)") : bom("selo só o do núcleo");

console.log(erros ? `\n⛔ ${erros} regra(s) quebrada(s): corrija antes de gravar.` : `\n✅ regras do cardápio conferidas (${avisos} aviso(s) para o diretor olhar).`);
process.exit(erros ? 1 : 0);

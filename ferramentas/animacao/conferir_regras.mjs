// 📏 CONFERIDOR DAS REGRAS DO CARDÁPIO (20/12/2026, pedido do professor: "não precisar ficar relembrando em cada conversa")
//   node conferir_regras.mjs <pasta_do_video>
// Lê o cenas.js e o index.html e confere as regras da seção 5.7 (efeitos) e 5.4 (personagem) do docs/CARDAPIO-ANIMACAO.md
// e do docs/PADRAO-VIDEOS-2D.md que dá para conferir no código. O montar.sh roda isto ANTES de gravar:
// ❌ reprova (nada é gravado) · ⚠️ avisa (o diretor confere e explica no relatório).
import fs from "node:fs";
import path from "node:path";
const pasta = process.argv[2];
// lê todos os cenas*.js que o index.html carrega (vídeos com as cenas em mais de um arquivo, ex.: cenas.js + cenas2.js)
const js = fs.readdirSync(pasta).filter(f => /^cenas\d*\.js$/.test(f)).sort().map(f => fs.readFileSync(path.join(pasta, f), "utf8")).join("\n");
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

// --- personagem presente (CARDÁPIO 4.1 e regra 29 do PADRAO-VIDEOS-2D: o personagem fixo aparece em pelo menos METADE das cenas) ---
// em ordem de cena (as cenas podem estar espalhadas em cenas.js + cenas2.js fora de ordem)
const blocos = (() => { const idx = [...js.matchAll(/CENAS\[(\d+)\]\s*=/g)].map(m => +m[1]), partes = js.split(/CENAS\[\d+\]\s*=/).slice(1); return idx.map((n, i) => [n, partes[i]]).sort((a, b) => a[0] - b[0]).map(x => x[1]); })();
const nomes = [...js.matchAll(/const (\w+) = \([^)]*\) => (?:pers|personagem)\(/g)].map(m => m[1]).concat(["pers", "personagem"]);
// funções auxiliares que desenham o personagem (ex.: function laraCidade(...) { ... lara(...) })
for (const [, nome, corpo] of js.matchAll(/function (\w+)\([^)]*\)\s*\{([^\n]*)/g)) if (nomes.some(n => new RegExp("(?<![\\w.])" + n + "\\(").test(corpo))) nomes.push(nome);
const comP = blocos.filter(b => nomes.some(n => new RegExp("(?<![\\w.])" + n + "\\(").test(b))).length;
const pct = blocos.length ? Math.round(100 * comP / blocos.length) : 0;
pct >= 50 ? bom(`personagem em ${comP} de ${blocos.length} cenas (${pct}%)`) : ruim(`personagem em só ${comP} de ${blocos.length} cenas (${pct}%): o mínimo é a metade (regra 29)`);

// --- mão com um dedo só em pé (regra 28) ---
/👆|☝/.test(js) ? ruim("emoji de um dedo só em pé (👆/☝): use 👉 ou a mão de desenho apontando de lado (regra 28)") : bom("nenhuma mão com um dedo só em pé");

// --- transições (regra 33): toda troca de cenário precisa de transição do próprio meio ---
const RE_FUNDO = /\b(fundo\w*|patio|sala|quarto|telaGrandeFundo|salaAula|estudio|salaTV|estacao|museu)\(t/;
const fundoDe = b => { const m = b.match(RE_FUNDO); if (m) return m[1]; // cena que desenha por uma função auxiliar (ex.: cenaSinais(4, t))
  for (const [, nome] of b.matchAll(/(\w+)\(\s*\d+\s*,\s*t\b/g)) { const i = js.indexOf("function " + nome + "("); if (i < 0) continue; const corpo = js.slice(i, js.indexOf("\nfunction ", i + 10) > 0 ? js.indexOf("\nfunction ", i + 10) : i + 4000); const f = corpo.match(RE_FUNDO); if (f) return f[1]; }
  return "?"; };
const fundos = blocos.map(fundoDe);
// 25/12/2026: a cena pode trocar de cenário por dentro (mergulho na tela). O que vale é: com que fundo a anterior TERMINA e com qual a próxima COMEÇA.
const fundosFim = blocos.map((b, i) => { const L = [...b.matchAll(new RegExp(RE_FUNDO.source, "g"))]; return L.length ? L[L.length - 1][1] : fundos[i]; });
const mapaT = (js.match(/comTransicoes\(CENAS,\s*\{([^}]*)\}/) || [, ""])[1], comMapa = new Set([...mapaT.matchAll(/(\d+)\s*:/g)].map(m => +m[1]));
let trocas = 0, comTrans = 0; for (let i = 1; i < fundos.length; i++) if (fundos[i] !== fundosFim[i - 1]) { trocas++; if (comMapa.has(i) || /\b(cortinaDiagonal|iris|wipe|matchCut|clarao)\(/.test(blocos[i])) comTrans++; }
const tiposT = [...mapaT.matchAll(/:\s*"([\w-]+)"/g)].map(m => m[1]); if (tiposT.some((x, i) => i && x === tiposT[i - 1])) ruim("transição do mesmo tipo duas vezes seguidas (o rodízio é obrigatório)");
if (process.env.DEBUG_T) console.log("fundos", fundos.map((f, i) => i + ":" + f).join(" "));
comTrans === trocas ? bom(`transição em todas as ${trocas} trocas de cenário`) : ruim(`${trocas - comTrans} de ${trocas} trocas de cenário sem transição (corte seco): use transicao/cortinaDiagonal/iris/wipe/matchCut (regra 33)`);

// --- som em toda cena ---
const semSom = blocos.filter(b => !/sons\(\)\s*\{\s*return\s*\[\s*\[/.test(b) && !/sons\(\)\s*\{\s*const s = \[/.test(b)).length;
semSom === 0 ? bom("toda cena tem sons()") : aviso(`${semSom} cena(s) sem sons(): toda ação visível tem um som`);

// --- vídeo reaproveitável: nada de ano, bimestre ou turma escritos na tela ---
const telaTxt = [...js.matchAll(/(?:txt|palavra|palavraMascara|pilula|balao)\(\s*["'`]([^"'`]+)["'`]/g)].map(m => m[1]);
const datado = telaTxt.filter(s => /\b20\d\d\b|bimestre|\bbim\.|turma [AB]/i.test(s));
datado.length ? ruim("texto datado na tela (vídeo precisa ser reaproveitável): " + datado.join(" | ")) : bom("nenhum ano, bimestre ou turma na tela");

// --- nome do personagem na legenda (regra 47; 25/12/2026, professor: "não deve acontecer novamente") ---
// A voz lê "Cauã" (como soa), mas na tela o nome é sempre "Kauã": cada cena que fala o nome precisa da troca ["Cauã", "Kauã"].
const arqFalas = path.join(pasta, "falas.txt");
const cenasCaua = fs.existsSync(arqFalas) ? fs.readFileSync(arqFalas, "utf8").split(/\n\s*\n/).filter(f => /Cauã/.test(f)).length : 0;
const trocasCaua = (html.match(/\[\s*["']Cauã["']\s*,\s*["']Kauã["']\s*\]/g) || []).length;
if (cenasCaua && /6ano-b[2-4]/.test(path.resolve(process.argv[2] || ""))) ruim("o menino do 6º ano, do 2º bimestre em diante, é o Bruno (regra 46b)");
if (/2027-6ano-b[2-4]/.test(path.resolve(process.argv[2] || "")) && !/2027-6ano-b2-m1/.test(path.resolve(process.argv[2] || "")) && fs.existsSync(arqFalas) && /Miguel/.test(fs.readFileSync(arqFalas, "utf8"))) ruim("o menino do 6º ano é o Bruno; Miguel ficou só no vídeo da Missão 1 do 2º bimestre (regra 46b)");
if (trocasCaua < cenasCaua) ruim(`"Cauã" em ${cenasCaua} cena(s) do falas.txt e só ${trocasCaua} troca(s) ["Cauã", "Kauã"] em VIDEO.trocas (index.html): a legenda sairia com o nome errado (regra 47)`);
else if (cenasCaua) bom(`legenda escreve "Kauã" nas ${cenasCaua} cena(s)`);
if (telaTxt.some(x => /Cauã/.test(x))) ruim('texto de tela com "Cauã": na tela o nome é sempre "Kauã" (regra 47)');

// --- selo: só o do núcleo (sem "W", aprovado em 20/12/2026) ---
/"W"/.test(js) && /Welington/.test(js) ? aviso("parece haver um selo desenhado na cena; o selo é só o do nucleo.js (sem o W)") : bom("selo só o do núcleo");

console.log(erros ? `\n⛔ ${erros} regra(s) quebrada(s): corrija antes de gravar.` : `\n✅ regras do cardápio conferidas (${avisos} aviso(s) para o diretor olhar).`);
process.exit(erros ? 1 : 0);

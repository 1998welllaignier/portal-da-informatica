/* 📸 Levantamento de TODAS as telas (17/12/2026, pedido do professor): foto de hoje no PC (1366x768) e no celular (390x844),
   com a turma simulada (nomes inventados). Não muda nada no portal: só fotografa.
   Uso (servidor de teste numa porta própria):
     (cd ferramentas/aula-simulada && node servidor.js 8795 &) ; SIM_URL=http://localhost:8795 OUT=/tmp/lev/ node ferramentas/levantamento/fotos-telas.js
   SO=id1,id2 fotografa só essas telas. Sai em OUT: <id>-pc.png e <id>-cel.png + telas.json (lista com grupo, nome e se deu certo). */
const { chromium } = require("playwright"); const T = require("../aula-simulada/turma.js"); const fs = require("fs");
const OUT = process.env.OUT || "/tmp/lev/"; fs.mkdirSync(OUT, { recursive: true });
const AP = "informatica-9ano-4bim", MI = "m3", VPS = { pc: { width: 1366, height: 768 }, cel: { width: 390, height: 844 } };
const SEM_AULA = { "config/geral": { modoAula: false, salaEspera: false }, "config/hoje_9A": null };
const espera = ms => new Promise(r => setTimeout(r, ms));
// ---- como abrir cada tipo de tela ----
async function aluno(b, vp, hash, semente, tema) {
  await T.semear(semente === undefined ? SEM_AULA : semente);
  const p = await T.aluno(b, 0, vp); await p.evaluate(t => localStorage.setItem("pp-tema", t), tema || "nenhum");
  if (hash) { await p.goto(T.BASE + "/" + hash); } await p.reload(); await espera(3500); await fechaAvisos(p); return p;
}
async function prof(b, vp, hash, semente) { await T.semear(semente || {});
  const p = await T.pagina(b, "prof", vp); await p.addInitScript(() => { try { localStorage.setItem("pp-tema", "nenhum"); } catch (e) {} });
  await p.goto(T.BASE + "/" + hash); await espera(4500); await T.fecharJanelas(p); return p; }
async function solto(b, vp, url, tema) { const p = await T.pagina(b, "aluno", vp); await p.addInitScript(t => { try { localStorage.setItem("pp-tema", t); } catch (e) {} }, tema || "nenhum");
  await p.goto(T.BASE + "/" + url); await espera(3000); await fechaAvisos(p); return p; }
async function fechaAvisos(p) { await p.evaluate(() => { [...document.querySelectorAll("button")].filter(x => /OK, entendi|Entendi|Fechar|Li e aprendi/.test(x.textContent) && x.offsetParent).slice(0, 2).forEach(x => x.click());
  document.querySelectorAll(".tm-faixa .tm-x, .tm-faixa button").forEach(x => x.click()); }).catch(() => {}); await espera(400); }
async function botao(p, sel, ms) { await p.locator(sel).first().click({ timeout: 5000 }).catch(() => {}); await espera(ms || 2500); }
// janela nova (impressões que abrem em outra aba)
async function popup(p, sel) { const [w] = await Promise.all([p.context().waitForEvent("page", { timeout: 9000 }).catch(() => null), p.locator(sel).first().click({ timeout: 5000 }).catch(() => {})]);
  if (!w) return p; await w.evaluate(() => { window.print = () => {}; }).catch(() => {}); await espera(2500); w.setViewportSize(p.viewportSize()).catch(() => {}); return w; }
async function jogo(b, vp, id) { const p = await aluno(b, vp, "#/apostilas");
  await p.evaluate(id => { const d = document.createElement("div"); d.id = "lev-jogo"; d.style.cssText = "position:fixed;inset:0;z-index:9999;background:#fff;overflow:auto";
    document.body.appendChild(d); window.PORTAL.jogosEspera.abrir(d, { todos: true, turma: "9A", serie: "9", recordes: {}, ganhar() {}, abrirJogo: id, telaCheia: false }); }, id);
  await espera(1500); await botao(p, "#lev-jogo [data-x=jogar]", 3000); return p; }
// ---- a lista das telas ----
async function semCadeado(b, vp, hash) { const p = await T.pagina(b, "aluno", vp);
  await p.addInitScript(() => { try { localStorage.setItem("pp-tema", "nenhum"); sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "9", turma: "9A", modo: "sozinho", nomes: ["Ana Teste Souza"], apelidos: [""], avatares: [{ tipo: "f" }], teste: true, entrou: Date.now() })); } catch (e) {} });
  await p.goto(T.BASE + "/" + hash); await espera(3500); await fechaAvisos(p); return p; }
const M = (id, nome, pg) => ({ id: "missao-" + id, g: "Aluno · missão", nome, f: (b, vp) => semCadeado(b, vp, `#/missao/${AP}/${MI}/${pg}`) });
const TELAS = [
  { id: "inicio", g: "Página inicial", nome: "Página inicial do portal (escolha da fase)", f: (b, vp) => solto(b, vp, "#/") },
  { id: "entrar", g: "Página inicial", nome: "Entrar: turma e código", f: (b, vp) => solto(b, vp, "#/serie/9") },
  { id: "sobre", g: "Página inicial", nome: "Privacidade e progresso (sobre)", f: (b, vp) => solto(b, vp, "#/sobre") },
  { id: "area-prof", g: "Página inicial", nome: "Área do professor", f: (b, vp) => solto(b, vp, "#/professor") },
  { id: "apostilas", g: "Aluno", nome: "Minhas apostilas", f: (b, vp) => aluno(b, vp, "#/apostilas") },
  { id: "lista-missoes", g: "Aluno", nome: "Lista de missões da apostila", f: (b, vp) => aluno(b, vp, "#/apostila/" + AP) },
  M("lembra", "🔁 Lembra?", "lembra"), M("comecar", "💡 Para começar", "comecar"), M("pratica", "🎮 Mão na massa", "pratica"), M("basico", "🟢 Básico", "basico"),
  M("desafio", "🟡 Desafio", "desafio"), M("turbo", "🔴 Turbo", "turbo"), M("bonus", "⭐ Bônus relâmpago", "bonus"), M("lab", "♾️ Laboratório sem fim", "lab"),
  M("onde", "🌎 Onde eu uso isso?", "onde"), M("fechar", "🏁 Fechamento (Perguntas rápidas)", "fechar"), M("termos", "📖 O que significa? + Álbum", "termos"), M("relatorio", "📋 Resumo do que fiz", "relatorio"),
  { id: "espera", g: "Aluno", nome: "🚦 Sala de espera", f: (b, vp) => aluno(b, vp, "#/espera", {}) },
  { id: "praca", g: "Aluno", nome: "🎲 Praça das Mesas (Mesinhas)", f: async (b, vp) => { const p = await aluno(b, vp, "#/espera", {}); await botao(p, "[data-op=praca]"); return p; } },
  ...[["grande", "Mesa grande"], ["coreto", "Coreto"]].map(([a, n]) => ({ id: "praca-" + a, g: "Aluno", nome: "🎲 Praça das Mesas › " + n, f: async (b, vp) => { const p = await aluno(b, vp, "#/espera", {}); await botao(p, "[data-op=praca]"); await botao(p, `[data-aba=${a}]`, 2000); return p; } })),
  { id: "sala-jogos", g: "Aluno", nome: "🎮 Sala de jogos", f: (b, vp) => aluno(b, vp, "#/jogos") },
  { id: "boletim", g: "Aluno", nome: "📊 Meu boletim", f: (b, vp) => aluno(b, vp, "#/boletim") },
  { id: "casa", g: "Aluno", nome: "🏠 Estudo em casa", f: (b, vp) => aluno(b, vp, "#/casa") },
  { id: "historia", g: "Aluno", nome: "🎬 História da missão (vídeo)", f: (b, vp) => aluno(b, vp, `#/historia/${AP}/${MI}`) },
  { id: "trilhas", g: "Aluno", nome: "👣 Trilhas Passo a Passo", f: (b, vp) => aluno(b, vp, "#/trilhas") },
  { id: "prova", g: "Aluno", nome: "📝 Prova no portal", f: (b, vp) => aluno(b, vp, "#/prova/" + AP, Object.assign({}, SEM_AULA, { "config/prova_9A": { aberta: true, dia: T.hoje(), aid: AP, missoes: ["m1", "m2", "m3"] } })) },
  { id: "apresentar", g: "Aluno", nome: "🎬 Modo apresentação (projetor)", f: (b, vp) => aluno(b, vp, `#/apresentar/${AP}/${MI}`) },
  { id: "telao", g: "Aluno", nome: "📺 Telão da aula ao vivo (2 telas)", f: (b, vp) => prof(b, vp, "#/telao/9A") },
  { id: "explorador", g: "Aluno", nome: "🧭 Modo Explorador (Santos Dumont)", f: (b, vp) => solto(b, vp, "#/explorar/santos-dumont") },
  // painel
  ...[["p-aula", "🎤 Aula (roteiro da aula)", "#/painel/aula/9A"], ["p-turmas", "🏫 Turmas", "#/painel"], ["p-turma", "🏫 Turma 9º A (alunos e códigos)", "#/painel/turma/9A"],
    ["p-chamada", "📒 Diário › Chamada", "#/painel/diario/9A/chamada"], ["p-frequencia", "📒 Diário › Frequência", "#/painel/diario/9A/frequencia"],
    ["p-boletim", "📒 Diário › Boletim", "#/painel/diario/9A/boletim"], ["p-registro", "📒 Diário › Registro", "#/painel/diario/9A/registro"], ["p-lembretes", "📒 Diário › Meus recados", "#/painel/diario/9A/lembretes"],
    ["p-panorama", "🗺️ Panorama", "#/painel/panorama"], ["p-prova", "📝 Prova", "#/painel/prova/9A"], ["p-importar", "⚙️ Configurar › 📥 Importar alunos", "#/painel/importar"],
    ["p-ano", "⚙️ Configurar › 📅 Ano letivo", "#/painel/ano"], ["p-horarios", "⚙️ Configurar › 🗓️ Horários (novo)", "#/painel/horarios"], ["p-ajustes", "⚙️ Configurar › 🎛️ Ajustes da aula", "#/painel/ajustes"],
    ["p-relatorio", "📄 Relatório do aluno", "#/painel/relatorio/sim1"]].map(([id, nome, h]) => ({ id, g: "Painel", nome, f: (b, vp) => prof(b, vp, h) })),
  ...[["d-iniciar", "▶️ Iniciar aula", "[data-hj=ini]"], ["d-remarcar", "📆 Remarcar", "#pp-remarcar"], ["d-finalizar", "🏁 Finalizar aula", "#pp-fim"], ["d-vivo", "🔴 Ao vivo", "#pp-vivo"],
    ["d-busca", "🔎 Procurar aluno", "#pp-busca"], ["d-semana", "📅 Minha semana", "#pp-semana"], ["d-codigos", "🔑 Códigos", "#pp-cod"], ["d-horarios", "🕘 Horários da sala", "#pp-hor"],
    ["d-avisos", "🔔 Avisos", "#pp-sino"], ["d-tema", "🎨 Tema do portal", "#cfg-tema"]].map(([id, nome, sel]) => ({ id, g: "Painel · janelas", nome,
    f: async (b, vp) => { const p = await prof(b, vp, id === "d-tema" ? "#/painel/importar" : "#/painel/aula/9A", id === "d-iniciar" ? { "config/hoje_9A": { dia: "" } } : null); await botao(p, sel, 3000); return p; } })),
  ...[["t-placar", "🏆 Placar (projetor)", "#/painel/placar/9A"], ["t-avaltela", "📝 Aula avaliativa (projetor)", "#/painel/avaltela/9A"], ["t-pracatela", "🎲 Praça (projetor)", "#/painel/pracatela/9A"],
    ["t-provatela", "📝 Prova (projetor)", "#/painel/provatela/9A"]].map(([id, nome, h]) => ({ id, g: "Painel · projetor", nome, f: (b, vp) => prof(b, vp, h) })),
  // material e cartaz
  { id: "material", g: "Material", nome: "📚 O que se aprende aqui (material.html)", f: (b, vp) => solto(b, vp, "material.html") },
  { id: "ilustrada", g: "Material", nome: "🖍️ Apostila ilustrada (9º ano)", f: (b, vp) => solto(b, vp, "fontes/ilustradas/9/index.html") },
  { id: "cartaz", g: "Cartaz", nome: "📋 Cartaz de entrada (cartaz.html)", f: (b, vp) => solto(b, vp, "cartaz.html") },
  // impressões
  { id: "i-apostila", g: "Impressões", nome: "🖨️ Apostila para imprimir", f: (b, vp) => aluno(b, vp, "#/imprimir/" + AP) },
  { id: "i-horarios", g: "Impressões", nome: "🖨️ Folha dos horários", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/aula/9A");
    await p.evaluate(() => { const P = window.PORTAL, ts = P.catalogo.series.flatMap(s => s.turmas.map(t => ({ ...t, serie: s }))); document.open(); document.write(P.horariosImpressao.html(ts, "cor")); document.close(); }); await espera(800); return p; } },
  { id: "i-cartoes", g: "Impressões", nome: "🖨️ Cartões com os códigos", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/turma/9A"); await botao(p, "#cart", 2000); return popup(p, "#imp-cart"); } },
  { id: "i-folha", g: "Impressões", nome: "🖨️ Folha da turma com os códigos", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/turma/9A"); await botao(p, "#cart", 2000); return popup(p, "#imp-folha"); } },
  { id: "i-boletim", g: "Impressões", nome: "🖨️ Boletim em PDF", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/diario/9A/boletim"); return popup(p, "#pdf-bol"); } },
  { id: "i-certificado", g: "Impressões", nome: "🖨️ Boletim com certificado", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/diario/9A/boletim"); return popup(p, "#cert-cor"); } },
  { id: "i-relatorio", g: "Impressões", nome: "🖨️ Relatório do aluno (impresso)", f: async (b, vp) => { const p = await prof(b, vp, "#/painel/relatorio/sim1"); await p.emulateMedia({ media: "print" }); return p; } },
  // temas
  ...["natal", "carnaval", "pascoa", "indigenas", "curionopolis", "junina", "folclore", "patria", "criancas", "professor", "saci", "consciencia", "padroeira", "byte"].map(t => ({ id: "tema-" + t, g: "Temas", nome: "🎨 Tema " + t,
    f: (b, vp) => aluno(b, vp, "#/apostila/" + AP, SEM_AULA, t) }))
];
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }), so = process.env.SO ? process.env.SO.split(",") : null, res = [];
  const lista = TELAS.concat((process.env.JOGOS || "1") === "1" ? JOGOS_IDS().map(([id, nome]) => ({ id: "jogo-" + id, g: "Jogos", nome: "🎮 " + nome, f: (bb, vp) => jogo(bb, vp, id) })) : []);
  for (const t of lista) { if (so && !so.includes(t.id)) continue; const r = { id: t.id, g: t.g, nome: t.nome, ok: {} };
    for (const [k, vp] of Object.entries(VPS)) { let p = null;
      try { p = await t.f(b, vp); await p.screenshot({ path: OUT + t.id + "-" + k + ".png" }); r.ok[k] = !(p.erros || []).length; r["erros_" + k] = (p.erros || []).slice(0, 2); }
      catch (e) { r.ok[k] = false; r["falha_" + k] = String(e.message || e).slice(0, 160); }
      try { if (p) await p.context().close(); } catch (e) {} }
    res.push(r); console.log(r.id, JSON.stringify(r.ok)); fs.writeFileSync(OUT + "telas.json", JSON.stringify(res, null, 1)); }
  await b.close(); })();
function JOGOS_IDS() { return [["alvo", "Acerte o alvo"], ["palavra", "Digite a palavra"], ["arquivo", "Arquivo na pasta certa"], ["tecla", "Ache a tecla"], ["chuva-letras", "Chuva de Letras"],
  ["atalho-relampago", "Atalho Relâmpago"], ["monte-pc", "Peça no lugar certo"], ["senha-forte", "Senha forte ou fraca?"], ["golpe-ou-verdade", "Golpe ou confiável?"], ["robo-labirinto", "Robô no labirinto"],
  ["binario", "Binário relâmpago"], ["memoria", "Memória dos ícones"], ["corta-virus", "Corta-Vírus"], ["corrida-cabo", "Corrida no Cabo"], ["voo-wifi", "Voo do Wi-Fi"], ["cobrinha", "Cobrinha dos Dados"],
  ["bloco-a-bloco", "Bloco a Bloco"], ["combina-icones", "Combina Ícones"], ["2048-bytes", "2048 dos Bytes"], ["quebra-spam", "Quebra-Spam"], ["bolhas-pixels", "Bolhas de Pixels"], ["acerta-bug", "Acerta o Bug"],
  ["atravessa-rede", "Atravessa a Rede"], ["labirinto-antivirus", "Labirinto Antivírus"], ["byte-aventura", "Byte: a Aventura"]]; }

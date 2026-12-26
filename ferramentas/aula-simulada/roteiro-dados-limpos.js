/* 🧪 Roteiro (26/12/2026, varredura A74): 🧼 o que o aluno grava no computador dele nunca vira comando na tela do professor.
   Põe um comando inofensivo em todos os campos dos registros de um aluno e abre as telas do painel. A 1ª volta é sem a limpeza (prova que o teste pega). */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const X = '<img src=x onerror="window.__rodou=(window.__rodou||0)+1">', hj = T.hoje(), ap = "informatica-9ano-4bim", id = "sim2", base = { alunoId: id, turma: "9A" };
const mau = { [`progresso/${id}_${ap}_m3`]: { ...base, aid: ap, mid: "m3", unidade: X, ano: X, leitura: [X, X], basico: [X, X], basicoAprov: X, basicoLimiar: X, desafio: [X, X], turbo: [X, X], revisao: [X, X], basicoOk: true, xp: X, vis: { [X]: X }, dupla: [X],
    atv: JSON.stringify({ ["m3-b1" + X]: { status: X, tentativas: X, chutes: X, resp: X, quando: X } }).replace(/</g, "\\u003c"), dias: { [hj]: Date.now(), [X]: X }, basicoOkEm: { [hj]: X }, atualizado: X },
  [`progresso/${id}_tela`]: { ...base, tipo: "tela", saidas: { [hj]: X } }, [`progresso/${id}_blocos`]: { ...base, tipo: "blocos", erros: { [hj]: { [X]: X } } },
  [`progresso/${id}_entrada`]: { ...base, tipo: "entrada", dias: { [hj]: Date.now() }, pc: X }, [`progresso/${id}_sessao`]: { ...base, tipo: "sessao", ping: Date.now(), pc: X, tentativas: X, bloqueio: { em: Date.now(), pc: X, pcDono: X } },
  [`progresso/${id}_provavivo`]: { ...base, tipo: "provavivo", dia: hj, nq: X, atual: X, respondidas: X, saidas: X, alarmes: X }, [`progresso/${id}_avatar`]: { ...base, tipo: "avatar", sexo: "m", sexoPor: X, sexoEm: X },
  [`provas/${id}_${ap}_1`]: { ...base, aid: ap, tentativa: 1, dia: hj, nq: X, qs: [X, X], respostas: { [X]: X }, saidas: X, alarmes: X, enviadaEm: X } };
const TELAS = ["turma/9A", "aula/9A", "prova/9A", "diario/9A/chamada", "relatorio/9A/" + id, "panorama", "placar/9A"];
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const volta = async limpa => { const doc = await (async () => { await T.semear(); const p = await T.professor(b, "#/painel"); const d = await p.evaluate(() => window.PORTAL.docProva("9A")); await p.context().close(); return d; })();
    await T.semear({ ...mau, ["config/" + doc]: { aberta: true, dia: hj, abertaEm: Date.now(), ate: Date.now() + 40 * 60000, nq: 10, nqTrilha: 6, missoes: ["m1"], recuperacao: [], tres: [], recAtv: [] } });
    const p = await T.pagina(b, "prof"); if (!limpa) await p.route("**/js/guarda.js*", async r => { const x = await r.fetch(); r.fulfill({ body: (await x.text()).replace("/^(progresso|provas|sessoes|exp_)/", "/^nada/"), contentType: "application/javascript" }); });
    const rodou = []; for (const t of limpa ? TELAS : TELAS.slice(0, 3)) { await p.goto("about:blank"); await p.goto(T.BASE + "/#/painel/" + t); await p.waitForTimeout(4500); await T.fecharJanelas(p); const n = await p.evaluate(() => window.__rodou || 0), tx = (await p.locator("#app, main").first().innerText().catch(() => "")).length; if (n) rodou.push(t); if (limpa) conf(!n && tx > 80, "#/painel/" + t + ": nada rodou, e a tela abriu (" + tx + " letras)"); }
    if (limpa) { const cru = await p.evaluate(async i => { const P = window.PORTAL, d = await P.nuvem.db().collection("progresso").doc(i).get(); return [P.guarda.cru(d).basico[0], d.data().basico[0]]; }, id + "_" + ap + "_m3"); conf(cru[0] === X && !/</.test(cru[1]), "a 💾 cópia de segurança guarda o que veio, sem mexer"); conf(P0(p), "sem erros de JavaScript " + JSON.stringify(p.erros).slice(0, 300)); }
    await p.context().close(); return rodou; }, P0 = p => !p.erros.length;
  const sem = await volta(false); conf(sem.length > 0, "sem a limpeza o comando rodaria em: " + sem.join(", ")); await volta(true);
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })().catch(e => { console.log("❌ quebrou " + String(e).slice(0, 500)); process.exit(1); });

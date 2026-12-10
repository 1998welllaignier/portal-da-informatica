/* 🧪 Roteiro: 🌟 Modo Helena no 9º ano de 2027, 1º bimestre (09/12/2026).
   Sozinha: cada missão (m1 a m8 e a Revisão) abre a "Trilha da <nome>" e todas as cartas são respondidas certo até o fim.
   Em dupla: a carta da vez aparece na etapa de tarefas. Aluno comum: nada muda. Prints em /tmp/hz9-*.png. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const AID = process.env.HZ_AID || "informatica-9ano-2027-1bim";   // HZ_AID=informatica-9ano-2027-2bim (3bim, 4bim) testa os outros bimestres
const AL = [{ id: "hz1", nome: "Helena Teste Lima", codigo: "2001" }, { id: "hz2", nome: "Isa Teste Rocha", codigo: "2002" }, { id: "hz3", nome: "Caio Teste Melo", codigo: "2003" }];
function seed() {
  const s = {}, d = T.hoje();
  AL.forEach(a => { s["alunos/" + a.id] = { nome: a.nome, turma: "9B", codigo: a.codigo, ativo: true, modoHelena: a.id === "hz1" }; s["acessos/9B_" + a.codigo] = { alunoId: a.id, turma: "9B", ativo: true }; });
  s["config/geral"] = { modoAula: true, salaEspera: false };
  s["config/hoje_9B"] = { dia: d, iniciadaDia: d, espera: false, largadaEm: Date.now() - 60000, aid: AID, mid: "m5", titulo: "Missão 5", travar: false, fixo: true };
  s["config/liberar_9B"] = { helena: { hz1: true }, alunos: { hz1: Date.now() + 3 * 3600e3, hz2: Date.now() + 3 * 3600e3, hz3: Date.now() + 3 * 3600e3 } };
  return s;
}
async function entrar(b, ids) {
  const pg = await T.pagina(b, "aluno"); await pg.goto(T.BASE + "/");
  const als = ids.map(i => AL[i]);
  await pg.evaluate(als => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "9", turma: "9B", modo: als.length > 1 ? "dupla" : "sozinho", nuvem: true, alunoIds: als.map(a => a.id), nomes: als.map(a => a.nome), apelidos: als.map(() => ""), avatares: als.map(() => ({ tipo: "m" })), entrou: Date.now() })), als);
  await pg.evaluate(async als => { const N = window.PORTAL.nuvem; for (let i = 0; i < als.length; i++) { const app = N.app(i); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously(); } }, als).catch(() => {});
  return pg;
}
// responde certo a carta que está na tela (procura a carta pelo texto da pergunta)
async function responder(pg, mid) {
  if (await pg.locator(".hz-pausa button").count()) { await pg.locator(".hz-pausa button").click(); await pg.waitForTimeout(500); return "pausa"; }
  if (await pg.locator(".hz-contou").count()) { await pg.locator(".hz-contou").click(); await pg.waitForTimeout(2600); return "contou"; }
  const perg = (await pg.locator(".hz-perg").first().innerText().catch(() => "")).trim();
  if (!perg) return "";
  const c = await pg.evaluate(([aid, mid, perg]) => window.PORTAL.helena.cartas(aid, mid).find(c => perg.includes(c.pergunta.slice(0, 25))), [AID, mid, perg]);
  if (!c) return "sem-carta:" + perg.slice(0, 40);
  const toca = async t => pg.locator(".hz-op:not([disabled])", { hasText: t }).first().click();
  if (c.tipo === "simnao") await toca(c.certo ? "SIM" : "NÃO");
  else if (c.tipo === "imagem") await toca(c.opcoes[c.certo].txt);
  else if (c.tipo === "ordem") for (const it of c.itens) { await toca(it.txt); await pg.waitForTimeout(200); }
  await pg.waitForTimeout(3800);
  return c.id;
}
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear(seed());
  const res = { solo: {} };
  // dupla: carta da vez na etapa de tarefas
  const du = await entrar(b, [0, 1]);
  await du.goto(T.BASE + `/#/missao/${AID}/m5/comecar`); await du.reload(); await du.waitForTimeout(3000);
  await du.evaluate(aid => { location.hash = `#/missao/${aid}/m5/pratica`; }, AID); await du.waitForTimeout(3000);
  res.dupla_carta = await du.locator(".hz-carta").count();
  res.dupla_texto = (await du.locator(".hz-carta").first().innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 160);
  await du.screenshot({ path: "/tmp/hz9-dupla.png" });
  res.dupla_erros = du.erros;
  const so = await entrar(b, [0]);
  for (const mid of ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "rv"]) {
    await so.goto(T.BASE + `/#/missao/${AID}/${mid}/basico`); await so.reload(); await so.waitForTimeout(3500);
    const r = { tela: await so.locator(".hz-solo").count(), feitas: [] };
    if (mid === "m1") await so.screenshot({ path: "/tmp/hz9-solo-m1.png" });
    for (let k = 0; k < 12; k++) { if (await so.locator(".hz-final").count()) break; const x = await responder(so, mid); if (!x) break; r.feitas.push(x);
      if (mid === "m5" && k === 0) await so.screenshot({ path: "/tmp/hz9-solo-m5.png" }); }
    r.final = await so.locator(".hz-final").count();
    r.cartas = await so.evaluate(([aid, mid]) => window.PORTAL.helena.cartas(aid, mid).length, [AID, mid]);
    if (mid === "m8") await so.screenshot({ path: "/tmp/hz9-solo-final.png" });
    res.solo[mid] = r;
  }
  res.solo_erros = so.erros;
  // aluno comum: nada muda
  const co = await entrar(b, [2]);
  await co.goto(T.BASE + `/#/missao/${AID}/m5/basico`); await co.reload(); await co.waitForTimeout(3500);
  res.comum_carta = await co.locator(".hz-carta, .hz-solo").count(); res.comum_atv = await co.locator(".atv").count();
  console.log(JSON.stringify(res, null, 1));
  const ok = Object.values(res.solo).every(r => r.tela && r.final) && res.dupla_carta > 0 && res.comum_carta === 0 && res.comum_atv > 0;
  console.log(ok ? "✅ Modo Helena ok: " + AID : "❌ falhou");
  await b.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });

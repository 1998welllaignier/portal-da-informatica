/* 🧪 Roteiro (24/12/2026, decisão do professor: “para valer, todos têm que fazer a mesma coisa no mesmo dia”): no placar da aula,
   a missão vale só o que o aluno fez HOJE. Tarefas de ontem não contam; o ♾️ laboratório conta só o que ganhou hoje (xpIni).
   A barra ⚡ da missão continua com o total. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear(); const pg = await T.pagina(b, "aluno"); await pg.goto(T.BASE + "/");
  await pg.waitForFunction(() => window.PORTAL && window.PORTAL.podio && window.PORTAL.carregarApostila, { timeout: 60000 });
  const R = await pg.evaluate(async hoje => { const P = window.PORTAL, aid = P.catalogo ? null : null;
    const ap = (P.catalogo || window.PORTAL_CATALOGO || {}).apostilas, id = "informatica-9ano-2027-1bim"; await P.carregarApostila(id);
    const mid = P.conteudo[id].missoes.find(m => /^m\d/.test(m.id)).id, mm = P.montarMissao(id, mid);
    const ids = []; mm.pages.forEach(p => (p.atividades || []).forEach(at => { const Tp = (P.tipos || {})[at.tipo] || {}; if (!Tp.semStatus && !at.opcional) ids.push(at.id); }));
    const ontem = Date.now() - 86400000, ag = Date.now(), meio = Math.floor(ids.length / 2), tudo = {}, soOntem = {}, soHoje = {};
    ids.forEach((k, i) => { const st = { status: "certo", tentativas: 0, quando: i < meio ? ontem : ag }; tudo[k] = st; (i < meio ? soOntem : soHoje)[k] = st; });
    const comLab = Object.assign({}, tudo, { [mid + "-lab"]: { ac: 20, xp: 200, xpIni: { dia: hoje, xp: 120 } } }), labVelho = Object.assign({}, tudo, { [mid + "-lab"]: { ac: 20, xp: 200, xpIni: { dia: "2000-01-01", xp: 0 } } });
    const x = (a, d) => P.podio.xpDoDia(id, mid, a, d || hoje);
    return { total: P.podio.xpDoc(id, mid, tudo), hojeEsperado: P.podio.xpDoc(id, mid, soHoje), doDia: x(tudo), soOntem: x(soOntem), labHoje: x(comLab) - x(tudo), labVelho: x(labVelho) - x(tudo) };
  }, T.hoje());
  const C = { soOhojeConta: R.doDia === R.hojeEsperado && R.doDia < R.total, ontemNaoConta: R.soOntem === 0, labSoOdeHoje: R.labHoje === 80 && R.labVelho === 0 };
  const ok = Object.values(C).every(Boolean); console.log(JSON.stringify({ R, C, erros: pg.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

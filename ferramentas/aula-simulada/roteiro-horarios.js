/* 🧪 Roteiro (17/12/2026): 🗓️ Editor de horários (⚙️ Configurar › 🗓️ Horários; js/horarios.js).
   O professor abre a aba, vê as 15 turmas (sem a 🧪 de teste), provoca as linhas vermelhas (fim antes do começo, horário
   que bate), cria a turma nova 6º D, tira o 9º B, passa o 9º A para a sexta 10h–11h30 e salva valendo a partir de AMANHÃ.
   Confere: o que foi gravado (config/horarios), que HOJE nada mudou (turma, Diário de 2026, trava), que amanhã vale o novo,
   o 📥 Importar com a turma nova, a 🖨️ folha do horário novo, a 🧪 turma de teste fora, o computador do aluno pegando o
   horário novo sozinho, o horário valendo HOJE (▶️ "vai dar aula agora?", 🔒 trava, 🚦 sala de espera, Diário e Panorama
   sem erro com a turma tirada) e o ⭐ Voltar ao horário de antes. Fotos no PC (1366x768) e no celular (390x844). */
const { chromium } = require("playwright"); const T = require("./turma.js");
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const hoje = T.hoje(), am = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return iso(d); })(), R = {}, OUT = process.env.FOTOS || "/tmp";
  await T.semear({ "config/horarios": null, "config/remarcadas": { itens: {} } });
  const pr = await T.professor(b, "#/painel/horarios"); await pr.waitForTimeout(2500);
  await pr.evaluate(() => { window.PORTAL.confirmar = async () => true; });
  R.aba = await pr.locator('a.pp-mis.atual[href="#/painel/horarios"]').count();
  R.linhas = await pr.locator("#hr-tb tr").count();
  R.semTeste = await pr.locator('#hr-tb tr[data-id="9T"]').count();
  await pr.screenshot({ path: OUT + "/hr-pc-antes.png", fullPage: true });
  // 🔴 fim antes do começo
  await pr.locator('#hr-tb tr[data-id="9A"] [data-c="fim"]').fill("13:00"); await pr.locator('#hr-tb tr[data-id="9A"] [data-c="fim"]').dispatchEvent("change"); await pr.waitForTimeout(200);
  R.fimAntes = await pr.locator('#hr-tb tr[data-id="9A"].bate').count();
  // 🔴 horário que bate (8º A no mesmo horário do 8º B)
  await pr.locator('#hr-tb tr[data-id="8A"] [data-c="ini"]').fill("15:00"); await pr.locator('#hr-tb tr[data-id="8A"] [data-c="ini"]').dispatchEvent("change"); await pr.waitForTimeout(200);
  R.bate = await pr.locator('#hr-tb tr[data-id="8A"].bate').count() + await pr.locator('#hr-tb tr[data-id="8B"].bate').count();
  R.avisoBate = /problema/.test(await pr.locator("#hr-av").innerText());
  await pr.locator("#hr-desf").click(); await pr.waitForTimeout(200);
  R.desfez = await pr.locator("#hr-tb tr.bate").count();
  // 🆕 turma nova, 🗑️ tirar, sexta-feira e o 9º A mudado
  await pr.locator('[data-dia][value="5"]').check(); await pr.waitForTimeout(150);
  await pr.locator("#hr-nova").click(); await pr.selectOption("#hr-ns", "6"); await pr.selectOption("#hr-nl", "D"); await pr.locator("#hr-nok").click(); await pr.waitForTimeout(200);
  R.nova = await pr.locator('#hr-tb tr[data-id="6D"]').count();
  await pr.locator('#hr-tb tr[data-id="9B"] [data-tira]').click(); await pr.waitForTimeout(400);
  R.tirou = await pr.locator('#hr-tb tr[data-id="9B"]').count() === 0 && /9º B/.test(await pr.locator("#hr-av").innerText());
  await pr.selectOption('#hr-tb tr[data-id="9A"] [data-c="dia"]', "5"); await pr.waitForTimeout(150);
  await pr.locator('#hr-tb tr[data-id="9A"] [data-c="ini"]').fill("10:00"); await pr.locator('#hr-tb tr[data-id="9A"] [data-c="ini"]').dispatchEvent("change"); await pr.waitForTimeout(150);
  R.fimAndou = await pr.locator('#hr-tb tr[data-id="9A"] [data-c="fim"]').inputValue();   // o fim anda junto (mantém 1h15)
  await pr.locator('#hr-tb tr[data-id="9A"] [data-c="fim"]').fill("11:30"); await pr.locator('#hr-tb tr[data-id="9A"] [data-c="fim"]').dispatchEvent("change"); await pr.waitForTimeout(150);
  R.duracao = await pr.locator('#hr-tb tr[data-id="9A"] .pp-hr-dur').innerText();
  await pr.fill("#hr-desde", am); await pr.locator("#hr-desde").dispatchEvent("change");
  await pr.screenshot({ path: OUT + "/hr-pc-editando.png", fullPage: true });
  await pr.locator("#hr-salvar").click(); await pr.waitForTimeout(2000);
  R.msg = (await pr.locator("#hr-msg").innerText().catch(() => "")).replace(/\s+/g, " ");
  const l1 = await T.loja(), H1 = l1["config/horarios"] || {}, v1 = (H1.versoes || [])[0] || {};
  R.gravou = { n: (H1.versoes || []).length, desde: v1.desde, a9: (v1.turmas || {})["9A"], tem6D: !!(v1.turmas || {})["6D"], tem9B: !!(v1.turmas || {})["9B"], tem9T: !!(v1.turmas || {})["9T"], dias: v1.dias };
  // 🕘 hoje nada mudou; amanhã vale o novo; Diário de 2026 igual; 🧪 de fora
  R.consulta = await pr.evaluate(([h, a]) => { const H = window.PORTAL.horarios, P = window.PORTAL;
    return { hoje9A: H.naData("9A", h), am9A: H.naData("9A", a), am9B: H.naData("9B", a), hoje9B: H.naData("9B", h), nov9A: H.naData("9A", "2026-11-30"),
      turma9A: P.turma("9A").aula, am6D: H.naData("6D", a), hoje6D: H.naData("6D", h), am9T: H.naData("9T", a), dur: H.dur({ aula: H.naData("9A", a) }),
      trava30: P.trava.noHorario(P.turma("9A"), new Date("2026-11-30T13:40:00").getTime()) }; }, [hoje, am]);
  // 📥 Importar alunos: a turma nova já aparece
  await pr.goto(T.BASE + "/#/painel/importar"); await pr.waitForTimeout(2500); await T.fecharJanelas(pr);
  R.importar6D = await pr.locator('#tt option[value="6D"]').count();
  // 🖨️ folha do horário novo
  R.folha = await pr.evaluate(a => { const P = window.PORTAL, ts = P.catalogo.series.flatMap(s => s.turmas.map(t => ({ ...t, serie: s }))).map(t => P.horarios.turmaNaData(t, a)).filter(t => t.aula && t.aula.dia > 0);
    const h = P.horariosImpressao.html(ts, "cor", a); return { novo: /6º D/.test(h), semB: !/9º B/.test(h), ate: /até 11h30/.test(h), data: h.includes(a.split("-").reverse().join("/")) }; }, am);
  // 👦 o computador do aluno pega o horário novo sozinho
  const al = await T.aluno(b, 0); await al.waitForTimeout(2500);
  R.aluno = await al.evaluate(a => { const H = window.PORTAL.horarios; return { am9A: H.naData("9A", a), guardou: !!localStorage.getItem("portal:horarios") }; }, am);
  // 📅 o horário valendo HOJE: o 9º A com aula agora (começou há 5 min, 1h30), o resto fora de hoje
  const ag = new Date(), ini = String(Math.max(0, ag.getHours() - (ag.getMinutes() < 5 ? 1 : 0))).padStart(2, "0") + ":" + String(ag.getMinutes() < 5 ? 55 + ag.getMinutes() : ag.getMinutes() - 5).padStart(2, "0");
  const dHoje = ag.getDay(), fimH = (() => { const [h, m] = ini.split(":").map(Number), x = Math.min(23 * 60 + 59, h * 60 + m + 90); return String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0"); })();
  await pr.evaluate(async ([h, d, i, f]) => { const H = window.PORTAL.horarios, ts = H.editaveis(h);
    Object.keys(ts).forEach(k => { if (ts[k].dia === d) ts[k].dia = d === 1 ? 2 : 1; }); delete ts["9B"]; ts["9A"] = { dia: d, ini: i, fim: f };
    await H.salvar(h, ts, d >= 1 && d <= 5 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, d]); }, [hoje, dHoje, ini, fimH]); await pr.waitForTimeout(2000);   // espera a gravação chegar à nuvem antes de ler · sábado/domingo: o teste põe o dia de hoje na lista (o editor só oferece seg–sex)
  await T.semear({ "config/horarios": (await T.loja())["config/horarios"], "config/hoje_9A": { dia: "" }, "config/remarcadas": { itens: {} } });
  const p2 = await T.pagina(b, "prof"); await p2.goto(T.BASE + "/#/painel/turma/9A"); await p2.waitForTimeout(6000);
  R.perguntou = await p2.locator("#ini-sim").count();
  R.hojeVale = await p2.evaluate(h => { const P = window.PORTAL; return { aula: P.turma("9A").aula, noHorario: P.trava.noHorario(P.turma("9A"), Date.now()), tirada9B: !!P.turma("9B").tirada, nov9B: P.horarios.naData("9B", "2026-11-30") }; }, hoje);
  await T.fecharJanelas(p2);
  const a2 = await T.aluno(b, 1); await a2.waitForTimeout(3000); await a2.goto(T.BASE + "/#/apostilas"); await a2.waitForTimeout(4000);
  R.alunoLobby = /espera/.test(a2.url()) || (await a2.locator("text=Sala de espera").count()) > 0;
  // 📒 Diário e 🗺️ Panorama da turma tirada abrem sem erro (alunos, notas e Diário guardados)
  await p2.goto(T.BASE + "/#/painel/diario/9B"); await p2.waitForTimeout(4000); await T.fecharJanelas(p2);
  R.diario9B = await p2.locator(".painel").count();
  await p2.goto(T.BASE + "/#/painel/panorama"); await p2.waitForTimeout(5000); await T.fecharJanelas(p2);
  R.panorama = await p2.locator(".painel").count();
  // ⭐ voltar ao horário de antes
  await p2.goto(T.BASE + "/#/painel/horarios"); await p2.waitForTimeout(3000); await T.fecharJanelas(p2);
  await p2.evaluate(() => { window.PORTAL.confirmar = async () => true; });
  R.temVoltar = await p2.locator("#hr-voltar").count();
  await p2.locator("#hr-voltar").click(); await p2.waitForTimeout(2500);
  const l3 = await T.loja(), v3 = ((l3["config/horarios"] || {}).versoes || [])[0] || {};
  R.voltou = { desde: v3.desde, a9: (v3.turmas || {})["9A"] };
  // 📱 celular
  const cel = await T.professor(b, "#/painel/horarios", { width: 390, height: 844 }); await cel.waitForTimeout(2500);
  R.celLargura = await cel.evaluate(() => document.documentElement.scrollWidth);
  await cel.screenshot({ path: OUT + "/hr-celular.png", fullPage: true });
  R.CONFERE = {
    abaNova: R.aba === 1, quinzeTurmas: R.linhas === 15, testeFora: R.semTeste === 0,
    vermelhoFimAntes: R.fimAntes === 1, vermelhoBate: R.bate === 2 && R.avisoBate, desfazer: R.desfez === 0,
    fimAndaJunto: R.fimAndou === "11:15", duracao: /1h30/.test(R.duracao), turmaNova: R.nova === 1, tirarTurma: R.tirou,
    salvou: /amanh|Até lá/.test(R.msg) || /vale a partir/.test(R.msg),
    gravou: R.gravou.n === 1 && R.gravou.desde === am && R.gravou.a9 && R.gravou.a9.dia === 5 && R.gravou.a9.fim === "11:30" && R.gravou.tem6D && !R.gravou.tem9B && !R.gravou.tem9T,
    hojeNadaMuda: R.consulta.hoje9A.dia === 1 && R.consulta.hoje9A.ini === "13:30" && R.consulta.turma9A.dia === 1 && !!R.consulta.hoje9B && !R.consulta.hoje6D,
    amanhaValeNovo: R.consulta.am9A.dia === 5 && R.consulta.am9A.ini === "10:00" && R.consulta.am9B === null && !!R.consulta.am6D && R.consulta.dur === 90,
    diario2026Igual: R.consulta.nov9A.dia === 1 && R.consulta.nov9A.ini === "13:30" && R.consulta.trava30 === true,
    turmaTesteFora: R.consulta.am9T && R.consulta.am9T.dia === 5 && R.consulta.am9T.ini === "14:00",
    importarTurmaNova: R.importar6D === 1,
    folhaNova: R.folha.novo && R.folha.semB && R.folha.ate && R.folha.data,
    alunoPegaSozinho: R.aluno.am9A && R.aluno.am9A.dia === 5 && R.aluno.guardou,
    hojeVaiDarAula: R.perguntou === 1, hojeTrava: R.hojeVale.noHorario === true && R.hojeVale.aula.ini === ini,
    hojeSalaDeEspera: R.alunoLobby === true, tiradaGuardada: R.hojeVale.tirada9B && R.hojeVale.nov9B.dia === 1,
    diarioPanoramaAbrem: R.diario9B > 0 && R.panorama > 0,
    voltarAoDeAntes: R.temVoltar === 1 && R.voltou.desde === am && R.voltou.a9.dia === 5,
    celularSemRolarDeLado: R.celLargura <= 392,
    semErroJs: !pr.erros.length && !p2.erros.length && !al.erros.length && !a2.erros.length && !cel.erros.length
  };
  console.log(R);
  console.log("erros", pr.erros, p2.erros, al.erros, a2.erros, cel.erros);
  await b.close();
})();

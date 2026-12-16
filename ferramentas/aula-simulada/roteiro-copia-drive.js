/* 🧪 Roteiro (15/12/2026): ☁️🤖 Cópia de segurança no Google Drive, com o Google e o Drive SIMULADOS (nada sai da máquina).
   Confere: 🤖 automática — o painel abre com a cópia vencida, o 🔔 diz "Hoje tem cópia… no seu primeiro toque", a
   permissão do Google NÃO é pedida antes do toque (o navegador bloquearia) e é pedida DENTRO do toque; vão 2 arquivos
   para a pasta (o completo compactado .json.gz, que descompacta e tem os alunos, e a planilha .xlsx), com as marcas da
   cópia; a 🧹 faxina deixa as 4 mais recentes + a última de cada bimestre e manda as outras para a lixeira; prof/copia
   guarda destino, pasta e "auto"; ☁️ botão "Salvar no Drive agora" na caixa (reaproveita a permissão, sem pedir de
   novo); 🤖 desligada nos 🎛️ Ajustes → nada é pedido nem enviado; sem o ID do cliente Google → só "Fazer a cópia agora". */
const { chromium } = require("playwright"); const T = require("./turma.js"); const zlib = require("zlib");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const R = {}, DIA = 864e5, iso = ms => new Date(ms).toISOString();
  // ☁️ Drive simulado: arquivos { id, name, parents, appProperties, trashed, mimeType, bytes }
  let drive = {}, seq = 0, auth = [];
  const semearDrive = () => { drive = { p1: { id: "p1", name: "Cópias do Portal da Informática", mimeType: "application/vnd.google-apps.folder", parents: [], appProperties: { portal: "pasta-copias" }, trashed: false } };
    // 6 cópias antigas (2 arquivos cada): 2 do 3º bimestre e 4 do 4º
    [["2026-08-20", "2026-3"], ["2026-09-10", "2026-3"], ["2026-10-01", "2026-4"], ["2026-10-20", "2026-4"], ["2026-11-10", "2026-4"], ["2026-12-01", "2026-4"]].forEach(([d, per]) =>
      ["completo", "planilha"].forEach(tp => { const id = "v" + (++seq); drive[id] = { id, name: `Copia-Portal-${d}_10h00-${tp}`, parents: ["p1"], trashed: false, appProperties: { portal: "copia", copia: d + "_10h00", em: d + "T13:00:00.000Z", periodo: per, tipo: tp } }; })); };
  const rotaDrive = async route => { const rq = route.request(), u = new URL(rq.url()), m = rq.method(); auth.push(rq.headers().authorization || "");
    const json = (o, st) => route.fulfill({ status: st || 200, contentType: "application/json", body: JSON.stringify(o) });
    let mm;
    if (m === "POST" && u.pathname === "/upload/drive/v3/files") {
      const buf = rq.postDataBuffer(), txt = buf.toString("latin1"), bnd = /boundary=(\S+)/.exec(rq.headers()["content-type"])[1];
      const p1 = txt.indexOf("\r\n\r\n") + 4, e1 = txt.indexOf("\r\n--" + bnd, p1), meta = JSON.parse(Buffer.from(txt.slice(p1, e1), "latin1").toString("utf8"));
      const p2 = txt.indexOf("\r\n\r\n", e1) + 4, e2 = txt.lastIndexOf("\r\n--" + bnd + "--");
      const id = "n" + (++seq); drive[id] = Object.assign({ id, trashed: false, bytes: buf.subarray(p2, e2) }, meta); return json({ id, name: meta.name, size: String(e2 - p2) }); }
    if (m === "POST" && u.pathname === "/drive/v3/files") { const meta = JSON.parse(rq.postData()); const id = "f" + (++seq); drive[id] = Object.assign({ id, trashed: false, parents: [] }, meta); return json({ id }); }
    if (m === "GET" && u.pathname === "/drive/v3/files") { const q = u.searchParams.get("q"), pid = /'([^']+)' in parents/.exec(q)[1];
      return json({ files: Object.values(drive).filter(f => (f.parents || []).includes(pid) && !f.trashed && (f.appProperties || {}).portal === "copia").map(f => ({ id: f.id, name: f.name, appProperties: f.appProperties })) }); }
    if ((mm = /^\/drive\/v3\/files\/([^/]+)$/.exec(u.pathname))) { const f = drive[decodeURIComponent(mm[1])]; if (!f) return json({ error: "nao" }, 404);
      if (m === "GET") return json({ id: f.id, trashed: f.trashed }); if (m === "PATCH") { Object.assign(f, JSON.parse(rq.postData())); return json({ id: f.id }); } }
    return json({ error: "rota simulada desconhecida " + m + " " + u.pathname }, 400); };
  // 🔑 Google simulado: conta os pedidos de permissão e se vieram dentro de um toque (navigator.userActivation)
  const googleSim = () => { window.__pedidos = []; window.google = { accounts: { oauth2: { initTokenClient: cfg => ({ callback: cfg.callback,
    requestAccessToken(o) { window.__pedidos.push({ gesto: navigator.userActivation ? navigator.userActivation.isActive : null, prompt: o && o.prompt }); const t = this; setTimeout(() => t.callback({ access_token: "tok-teste", expires_in: 3600 }), 80); } }) } } }; };
  const prof = async (hash, extraGeral) => { const pg = await T.pagina(b, "prof"); await pg.context().addInitScript(googleSim);
    await pg.context().route("https://www.googleapis.com/**", rotaDrive); await pg.context().route("https://accounts.google.com/**", r => r.fulfill({ body: "", contentType: "application/javascript" }));
    await pg.goto(T.BASE + "/" + hash); return pg; };
  const geral = aj => ({ modoAula: true, salaEspera: true, copiaDrive: { cliente: "cliente-teste.apps.googleusercontent.com" }, ajustes: aj || {} });
  const base = { "prof/diario/turmas/9A/aulas/2026-12-03": { presencas: { sim1: "P", sim2: "F" }, encontro: "Missão 2", registro: "Registro teste." }, "config/hoje_9A": { dia: "" } };

  // 1) 🤖 automática no 1º toque
  semearDrive(); await T.semear(Object.assign({}, base, { "config/geral": geral(), "prof/copia": { ultimaEm: Date.now() - 10 * DIA, pastaId: "p1", destino: "drive" } }));
  let pg = await prof("#/painel"); await pg.waitForTimeout(5500);
  R.aviso = await pg.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.innerText).join(" | "));
  R.pedidosAntes = await pg.evaluate(() => window.__pedidos.length);
  const nAntes = Object.keys(drive).length;
  await pg.locator("#av-todos").click().catch(() => {}); if (!await pg.locator("#av-todos").count()) await pg.locator("body").click({ position: { x: 5, y: 300 } });
  for (let k = 0; k < 80 && Object.keys(drive).length < nAntes + 2; k++) await pg.waitForTimeout(250);
  await pg.waitForTimeout(2500);
  R.pedidos = await pg.evaluate(() => window.__pedidos);
  R.toast = await pg.evaluate(() => [...document.querySelectorAll(".toast, #toast, [class*=toast]")].map(x => x.innerText).join(" | "));
  const novos = Object.values(drive).filter(f => /^n/.test(f.id));
  R.novos = novos.map(f => ({ name: f.name, parents: f.parents, ap: f.appProperties, kb: Math.round((f.bytes || []).length / 1024) }));
  const gzf = novos.find(f => /\.json\.gz$/.test(f.name)); try { const J = JSON.parse(zlib.gunzipSync(gzf.bytes).toString("utf8")); R.gzAlunos = Object.keys(J.colecoes.alunos || {}).length; } catch (e) { R.gzErro = String(e); }
  const xl = novos.find(f => /\.xlsx$/.test(f.name)); R.xlsxZip = !!xl && xl.bytes[0] === 0x50 && xl.bytes[1] === 0x4b;
  const vivos = Object.values(drive).filter(f => (f.appProperties || {}).portal === "copia" && !f.trashed);
  R.conjuntosVivos = [...new Set(vivos.map(f => f.appProperties.copia))].sort();
  R.lixeira = Object.values(drive).filter(f => f.trashed).map(f => f.appProperties.copia).sort();
  R.auth = [...new Set(auth)]; R.profCopia = (await T.loja())["prof/copia"];
  const erros1 = pg.erros.slice();
  // 2) ☁️ botão na caixa (mesma aba: a permissão ainda vale, não pede de novo)
  await T.fecharJanelas(pg); await pg.goto(T.BASE + "/#/painel/ano"); await pg.waitForTimeout(3500); await T.fecharJanelas(pg);
  R.caixa = (await pg.locator("#copia").innerText()).replace(/\s+/g, " ");
  await pg.locator("#copia").screenshot({ path: "/tmp/copia-drive-caixa.png" }).catch(() => {});
  const n2 = Object.values(drive).filter(f => /^n/.test(f.id)).length;
  await pg.locator("#cp-drive").click();
  for (let k = 0; k < 80 && Object.values(drive).filter(f => /^n/.test(f.id)).length < n2 + 2; k++) await pg.waitForTimeout(250);
  await pg.waitForTimeout(1500);
  R.msgBotao = await pg.locator(".pp-caixa-msg").innerText().catch(() => "");
  R.pedidosDepoisBotao = await pg.evaluate(() => window.__pedidos.length);
  R.enviadosBotao = Object.values(drive).filter(f => /^n/.test(f.id)).length - n2;
  const erros2 = pg.erros.slice(); await pg.context().close();
  // 3) 🤖 desligada nos Ajustes: nada é pedido nem enviado
  semearDrive(); await T.semear(Object.assign({}, base, { "config/geral": geral({ copiaAuto: false }), "prof/copia": { ultimaEm: Date.now() - 10 * DIA, pastaId: "p1" } }));
  pg = await prof("#/painel"); await pg.waitForTimeout(5000);
  R.avisoDesligada = await pg.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.innerText).join(" | "));
  await pg.locator("#av-todos").click().catch(() => {}); await pg.waitForTimeout(4000);
  R.desligadaPedidos = await pg.evaluate(() => window.__pedidos.length); R.desligadaEnviou = Object.values(drive).some(f => /^n/.test(f.id));
  const erros3 = pg.erros.slice(); await pg.context().close();
  // 4) sem o ID do cliente Google: caixa só com "Fazer a cópia agora" (baixar), sem pedir nada
  await T.semear(Object.assign({}, base, { "prof/copia": { ultimaEm: Date.now() - 10 * DIA } }));
  pg = await prof("#/painel/ano"); await pg.waitForTimeout(4500); await T.fecharJanelas(pg);
  R.semCliente = { drive: await pg.locator("#cp-drive").count(), baixar: await pg.locator("#cp-fazer").innerText().catch(() => ""), pedidos: await pg.evaluate(() => window.__pedidos.length) };
  const erros4 = pg.erros.slice();
  console.log(JSON.stringify(R, null, 1).slice(0, 5000));
  console.log("CONFERE", {
    avisoAutomatica: /Hoje tem cópia de segurança.*primeiro toque.*Google Drive/.test(R.aviso),
    naoPedeAntesDoToque: R.pedidosAntes === 0,
    pedeNoToque: R.pedidos.length === 1 && R.pedidos[0].gesto === true && R.pedidos[0].prompt === "",
    doisArquivosNaPasta: R.novos.length === 2 && R.novos.every(f => f.parents[0] === "p1" && f.ap.portal === "copia" && f.ap.periodo === "2026-4"),
    completoCompactado: R.gzAlunos === 5, planilhaXlsx: R.xlsxZip,
    faxina4MaisBimestre: R.conjuntosVivos.length === 5 && R.conjuntosVivos.includes("2026-09-10_10h00") && !R.conjuntosVivos.includes("2026-08-20_10h00") && !R.conjuntosVivos.includes("2026-10-01_10h00"),
    lixeira: R.lixeira.length === 4,
    comPermissao: R.auth.every(a => a === "Bearer tok-teste"),
    profCopiaDrive: !!R.profCopia && R.profCopia.destino === "drive" && R.profCopia.pastaId === "p1" && R.profCopia.auto === true && Date.now() - R.profCopia.ultimaEm < 6e5,
    toastSalvo: /Cópia semanal salva no Drive/.test(R.toast),
    caixaDrive: /Automática ligada/.test(R.caixa) && /abrir a pasta/.test(R.caixa) && /automática no Drive/.test(R.caixa),
    botaoSalvaSemPedirDeNovo: R.enviadosBotao === 2 && R.pedidosDepoisBotao === 1 && /salva no seu Google Drive/.test(R.msgBotao),
    desligadaNaoFazNada: R.desligadaPedidos === 0 && !R.desligadaEnviou && /Faça em ⚙️ Configurar/.test(R.avisoDesligada),
    semClienteSoBaixar: R.semCliente.drive === 0 && /Fazer a cópia agora/.test(R.semCliente.baixar) && R.semCliente.pedidos === 0 });
  console.log("erros", erros1, erros2, erros3, erros4); await b.close(); })();

/* ♿ AUDITORIA DE ACESSIBILIDADE (30/12/2026): em cada tela mede contraste (WCAG AA: 4,5; letra grande: 3), o que só funciona com o mouse,
   botões e campos sem nome e o foco do teclado (Tab): aparece? some para fora da tela?
   Uso (com o servidor da aula simulada ligado): SIM_URL=http://localhost:8921 OUT=/pasta/ TELAS=missao CEL=1 node ferramentas/acessibilidade/auditoria.js */
const path = require("path"), { chromium } = require("playwright"), T = require(path.join(__dirname, "../aula-simulada/turma.js"));
const AP = process.env.AP || "informatica-9ano-2027-2bim", M = process.env.MIS || "m3", OUT = process.env.OUT || "/tmp/", CEL = !!process.env.CEL;
const TELAS = [["inicio", "fora", "#/"], ["apostila", "aluno", `#/apostila/${AP}`],
  ...["comecar", "termos", "onde", "lembra", "pratica", "basico", "desafio", "turbo", "bonus", "relatorio"].map(p => ["missao-" + p, p === "comecar" ? "aluno" : "livre", `#/missao/${AP}/${M}/${p}`]),
  ["espera", "aluno", "#/espera"], ["jogos", "aluno", "#/jogos"], ["boletim", "aluno", "#/boletim"], ["painel", "prof", "#/painel"], ["painel-aula", "prof", "#/painel/aula/9A"], ["painel-config", "prof", "#/painel/config"]];
const MEDE = () => {
  const n = c => (c.match(/[\d.]+/g) || []).map(Number);
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return e.getClientRects().length && r.width > 1 && r.height > 1 && s.visibility !== "hidden" && +s.opacity > .1; };
  const nome = e => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const textos = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
  while (t = w.nextNode()) { const e = t.parentElement; if (!e || !/[A-Za-zÀ-ú0-9]/.test(t.nodeValue) || e.closest("svg,script,style,[disabled],[aria-disabled=true],canvas") || !vis(e)) continue;
    const g = document.createRange(); g.selectNodeContents(t); const r = g.getClientRects()[0], s = getComputedStyle(e), px = parseFloat(s.fontSize); if (!r || r.width < 3) continue;
    let op = 1; for (let b = e; b; b = b.parentElement) op *= +getComputedStyle(b).opacity; const cor = n(s.webkitTextFillColor || s.color); cor[3] = (cor[3] == null ? 1 : cor[3]) * op;
    textos.push({ op: +op.toFixed(2), k: nome(e) + " " + s.color, cor, x: r.left + scrollX, y: r.top + scrollY, l: r.width, a: r.height, min: px >= 24 || (px >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5, ex: t.nodeValue.trim().slice(0, 45) }); }
  const FOC = "a[href],button,input,select,textarea,summary,[tabindex],label,iframe,video,audio,[contenteditable]", mouse = {};
  document.querySelectorAll("body *").forEach(e => { if (getComputedStyle(e).cursor !== "pointer" || !vis(e) || e.closest("[disabled],svg *")) return; if (e.parentElement && getComputedStyle(e.parentElement).cursor === "pointer") return;
    if (e.closest(FOC) || e.querySelector(FOC)) return; mouse[nome(e)] = (e.textContent || "").trim().slice(0, 40); });
  const sem = []; document.querySelectorAll("button,a[href],input:not([type=hidden]),select,textarea").forEach(e => { if (!vis(e)) return; const x = e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || e.title || (e.textContent || "").trim() || (e.labels && e.labels.length && e.labels[0].textContent.trim()) || e.placeholder || (e.type === "submit" && e.value) || (e.querySelector && e.querySelector("img[alt]:not([alt=''])")); if (!x) sem.push(nome(e)); });
  return { textos, mouse, sem: [...new Set(sem)] };
};
const FOCO = () => { const e = document.activeElement; if (!e || e === document.body) return null; const s = getComputedStyle(e), r = e.getBoundingClientRect(); let alvo = e;
  const lig = x => { const c = getComputedStyle(x); return (c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== "none"; };
  const lbl = e.closest("label") || e.nextElementSibling; const ve = lig(e) || (lbl && lig(lbl)); const cx = r.left + r.width / 2, cy = r.top + r.height / 2, em = document.elementFromPoint(cx, cy);
  return { n: e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : ""), t: (e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 30), ve, fora: r.width < 2 || cy < 0 || cy > innerHeight || cx < 0 || cx > innerWidth, coberto: !!em && !e.contains(em) && !em.contains(e) && !(e.labels && [...e.labels].some(l => l.contains(em))) }; };
/* aluno de mentira sem a sequência obrigatória: abre qualquer etapa da missão */
const livre = async (b, vp) => { const p = await T.aluno(b, 1, vp); await p.evaluate(() => { const k = "portalJK:sessao", s = JSON.parse(sessionStorage.getItem(k)); s.nuvem = false; sessionStorage.setItem(k, JSON.stringify(s)); }); await p.reload(); return p; };
/* contraste de verdade: tira a foto da tela com as letras transparentes e compara a cor da letra com o fundo que ficou embaixo dela */
const PIXEL = async ({ url, textos }) => { const L = v => { const f = v.slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const im = new Image(); im.src = url; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0); const cont = {};
  textos.forEach(t => { const rs = [], w = Math.max(1, Math.min(t.l, 600)), h = Math.max(1, t.a), X = Math.round(t.x), Y = Math.round(t.y); if (X < 0 || Y < 0 || X + w > c.width || Y + h > c.height) return; const d = x.getImageData(X, Y, Math.floor(w), Math.floor(h)).data, N = d.length / 4;
    for (let i = 0; i < N; i += Math.max(1, Math.floor(N / 160))) { const f = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], k = t.cor, a = L([0, 1, 2].map(j => k[j] * k[3] + f[j] * (1 - k[3]))), b = L(f); rs.push([(Math.max(a, b) + .05) / (Math.min(a, b) + .05), f]); }
    rs.sort((a, b) => a[0] - b[0]); const [r, f] = rs[Math.floor(rs.length * .15)]; if (r < t.min) (cont[t.k] = cont[t.k] || { r: +r.toFixed(2), op: t.op, n: 0, ex: t.ex, f: f.join(",") }).n++; });
  return cont; };
(async () => { const b = await chromium.launch(), lab = await (await b.newContext()).newPage(), vp = CEL ? { width: 390, height: 844 } : { width: 1366, height: 768 }, tot = {}; await T.semear({ "config/geral": { modoAula: true, salaEspera: false }, "config/hoje_9A": { dia: T.hoje(), iniciadaDia: T.hoje(), iniciadaEm: Date.now(), espera: false, largadaEm: Date.now(), aid: AP, mid: M, titulo: "Missão", travar: false, fixo: true } });
  const quer = process.env.TELAS ? new RegExp(process.env.TELAS) : /./, pgs = {};
  for (const [id, papel, hash] of TELAS) { if (!quer.test(id)) continue;
    const pg = pgs[papel] = pgs[papel] || (papel === "aluno" ? await T.aluno(b, 0, vp) : papel === "livre" ? await livre(b, vp) : papel === "prof" ? await T.professor(b, "#/painel", vp) : await T.pagina(b, "aluno", vp));
    await pg.emulateMedia({ reducedMotion: "reduce" }); await pg.goto(T.BASE + "/" + hash); await pg.waitForTimeout(2200); await pg.evaluate(() => document.querySelectorAll(".cx-bl-ok").forEach(b => b.click())); if (papel !== "fora") await T.fecharJanelas(pg);
    await pg.screenshot({ path: OUT + (CEL ? "cel-" : "pc-") + id + ".png" });
    const an = await pg.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" }); await pg.evaluate(() => document.querySelectorAll("body *").forEach(e => { const p = getComputedStyle(e).position; if (p === "sticky") e.style.setProperty("position", "relative", "important"); if (p === "fixed" && !e.closest("dialog")) { e.dataset.fx = 1; e.style.setProperty("display", "none", "important"); } })); await pg.waitForTimeout(150); const m = await pg.evaluate(MEDE), foco = [], st = await pg.addStyleTag({ content: "*,*::before,*::after{animation:none!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}" });
    m.cont = await lab.evaluate(PIXEL, { url: "data:image/png;base64," + (await pg.screenshot({ fullPage: true, scale: "css" })).toString("base64"), textos: m.textos }); await st.evaluate(e => e.remove()); await an.evaluate(e => e.remove()); await pg.reload(); await pg.waitForTimeout(2000); if (papel !== "fora") await T.fecharJanelas(pg); await pg.evaluate(() => document.querySelectorAll(".cx-bl-ok").forEach(b => b.click())); let nulos = 0; await pg.evaluate(() => { scrollTo(0, 0); if (document.activeElement) document.activeElement.blur(); });
    for (let i = 0; i < 45 && nulos < 2; i++) { await pg.keyboard.press("Tab"); await pg.waitForTimeout(25); const f = await pg.evaluate(FOCO); if (!f) nulos++; else foco.push(f); }
    const ruim = [...new Set(foco.filter(f => !f.ve || f.fora || f.coberto).map(f => `${f.n} “${f.t}”${f.ve ? "" : " SEM-FOCO"}${f.fora ? " FORA" : ""}${f.coberto ? " COBERTO" : ""}`))];
    console.log(`\n== ${CEL ? "📱" : "🖥️"} ${id} · erros ${pg.erros.length} · ordem: ${foco.slice(0, 5).map(f => f.t || f.n).join(" › ")}`); pg.erros.splice(0).forEach(e => console.log("  ERRO", e));
    Object.entries(m.cont).sort((a, c) => a[1].r - c[1].r).forEach(([k, v]) => { console.log(`  contraste ${v.r} ${k} em ${v.f} ×${v.n}${v.op < 1 ? " opacidade " + v.op : ""} “${v.ex}”`); });
    Object.entries(m.mouse).forEach(([k, v]) => console.log(`  só-mouse ${k} “${v}”`)); m.sem.forEach(k => console.log("  sem-nome", k)); ruim.forEach(k => console.log("  foco", k)); }
  await b.close(); })();

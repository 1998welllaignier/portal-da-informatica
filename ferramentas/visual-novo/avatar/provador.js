/* as três telas de amostra: provador(el, ideia). Só amostra: não grava nada. */
const provador = (() => {
  const { sin, cos, PI, abs, max, min, exp, round } = Math, B = BONECO;
  const G = {
    voce: ["Você", null, "pele"], cabelo: ["Cabelo", [["careca", "Careca"], ["curto", "Curto"], ["espetado", "Espetado"], ["cacheado", "Cacheado"], ["black", "Black power"], ["longo", "Longo"], ["coque", "Coque"], ["trancas", "Tranças"], ["moicano", "Moicano"], ["topete", "Para trás"]], "corCabelo", [-140, -425, 280, 260]],
    blusa: ["Blusa", [["uniforme", "Uniforme"], ["lisa", "Lisa"], ["listras", "Listras"], ["faixa", "Faixa"], ["futebol", "Futebol"], ["regata", "Regata"], ["polo", "Polo"], ["floral", "Florida"]], "cor1", [-125, -225, 250, 262]],
    calca: ["Calça", [["calca", "Calça"], ["bermuda", "Bermuda"], ["saia", "Saia"]], "corCalca", [-125, -70, 250, 255]],
    cabeca: ["Na cabeça", [["nenhum", "Nada"], ["bone", "Boné"], ["tras", "Aba para trás"], ["fone", "Fone"], ["coroa", "Coroa"]], "corBone", [-150, -445, 300, 280]],
    oculos: ["Óculos", [["nenhum", "Sem"], ["redondo", "Redondo"], ["quadrado", "Quadrado"], ["escuro", "Escuro"]], null, [-140, -425, 280, 260]],
    mao: ["Na mão", [["nenhum", "Nada"], ["bola", "Bola"], ["livro", "Livro"], ["microfone", "Microfone"]], null, [-70, -180, 270, 250]] };
  const POSES = [["parado", "Tranquilo"], ["tchau", "Tchauzinho"], ["campeao", "Campeão"], ["heroi", "Herói"], ["uau", "Uau!"], ["danca", "Dancinha"]];
  const PRONTOS = [["Uniforme da escola", { blusa: "uniforme", calca: "calca", corCalca: 6, cabeca: "nenhum", oculos: "nenhum", mao: "nenhum" }], ["Craque", { blusa: "futebol", cor1: 3, cor2: 10, calca: "bermuda", corCalca: 10, cabeca: "nenhum", oculos: "nenhum", mao: "bola" }], ["Estrela", { blusa: "faixa", cor1: 8, cor2: 2, calca: "saia", corCalca: 7, cabeca: "coroa", oculos: "nenhum", mao: "microfone" }], ["Leitura", { blusa: "polo", cor1: 4, calca: "calca", corCalca: 9, cabeca: "nenhum", oculos: "redondo", mao: "livro" }], ["Games", { blusa: "listras", cor1: 9, cor2: 7, calca: "bermuda", corCalca: 6, cabeca: "fone", oculos: "nenhum", mao: "nenhum" }]];
  const NOME_COR = ["vermelho", "laranja", "amarelo", "verde", "verde-água", "azul", "azul-escuro", "roxo", "rosa", "preto", "branco", "cinza"], NOME_CAB = ["preto", "castanho-escuro", "castanho", "loiro", "branco", "ruivo", "roxo", "azul"];
  const cores = campo => campo === "pele" ? B.PELE : campo === "corCabelo" ? B.CAB : B.COR;
  const nomeCor = (campo, i) => campo === "pele" ? `Tom de pele ${i + 1}` : `Cor ${(campo === "corCabelo" ? NOME_CAB : NOME_COR)[i]}`;
  const calmo = () => provador.calmo || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seta = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4L7 12L15 20" : "M9 4L17 12L9 20"}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* o palco: um canvas que só trabalha quando algo se mexe */
  function palco(cv, a, o) {
    const S = { th: o.th || 0, alvo: null, vel: 0, auto: o.auto && !calmo(), t0: performance.now(), rea: null, pose: o.pose || "parado", arrasta: null, vivo: true, fps: 0, lag: 0, ate: 0, det: o.det ? 1 : 0, lento: 0, nit: 1, ped: o.pedestal !== false };
    const g = cv.getContext("2d"), brilhos = [], base = {}; let W = 0, H = 0, dpr = 1, raf = 0, ult = 0, qs = [], esp = 0;
    const mede = () => { const r = cv.getBoundingClientRect(); dpr = min(devicePixelRatio || 1, 1.5) * S.nit; W = r.width; H = r.height; const w = round(W * dpr), h = round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
    const nomeLado = () => ["de frente", "virando", "de perfil", "quase de costas", "de costas", "quase de costas", "de perfil", "virando"][round((((S.th % (2 * PI)) + 2 * PI) % (2 * PI)) / (PI / 4)) % 8];
    function quadro(agora) { raf = 0; if (!cv.isConnected) { S.vivo = false; return; }
      const dt = min(.05, (agora - (ult || agora)) / 1000); ult = agora; const t = (agora - S.t0) / 1000; let mexe = false;
      if (S.arrasta) mexe = true;
      else if (S.alvo != null) { const d = S.alvo - S.th, k = 1 - exp(-dt * (S.rapido || 7)); const antes = S.th; S.th += d * k; S.vel = (S.th - antes) / (dt || .016); mexe = true; if (abs(d) < .004) { S.th = S.alvo; S.alvo = null; S.vel = 0; S.rapido = 0; if (o.aoParar) o.aoParar(); } }
      else if (abs(S.vel) > .06 && !S.auto) { S.th += S.vel * dt; S.vel *= exp(-dt * 2.6); mexe = true; if (abs(S.vel) <= .06) { S.vel = 0; if (o.aoParar) o.aoParar(); } }
      else if (S.auto && agora > S.ate) { S.vel += (.5 - S.vel) * min(1, dt * 3); S.th += S.vel * dt; mexe = true; }
      S.lag += (min(1.1, max(-1.1, -S.vel * .22)) - S.lag) * min(1, dt * 7);
      const p = { det: S.det, th: S.th, t, lag: S.lag, pedestal: S.ped, pose: S.pose, ox: S.arrasta ? min(1, max(-1, S.vel * .3)) : .5 * sin(t * .7), dy: 0, sx: 1, sy: 1, feliz: 0, incl: calmo() ? 0 : .025 * sin(t * 1.3) };
      const ph = t % 3.7; p.olho = !calmo() && ph < .16 ? abs(ph - .08) / .08 : 1; if (!calmo()) p.sy = 1 + .007 * sin(t * 2.6);
      if (S.rea) { const u = (agora - S.rea.t0) / 1000; if (u > 1.25) S.rea = null; else { mexe = true; p.feliz = 1; if (!calmo()) { if (u < .12) { p.sy *= 1 - .9 * u; p.sx = 1 + .6 * u; } else if (u < .62) { const k = (u - .12) / .5; p.dy = -64 * sin(k * PI); p.sy *= 1 + .07 * sin(k * PI); } else if (u < .9) { const k = (u - .62) / .28; p.sy *= 1 - .09 * sin(k * PI); p.sx = 1 + .06 * sin(k * PI); } if (S.rea.pose && u > .1) p.pose = S.rea.pose; } } }
      if (p.pose !== "parado" && !calmo()) mexe = true;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); const alt = S.ped ? 700 : 640, e = min(H / alt, W / (o.larg || 400)) * dpr; g.setTransform(e, 0, 0, e, W * dpr / 2, H * dpr - (S.ped ? 246 : 184) * e);
      if (S.ped) { const k = e.toFixed(3) + cv.width + cv.height; if (base.k !== k) { base.k = k; const c2 = base.c = document.createElement("canvas"); c2.width = cv.width; c2.height = cv.height; const g2 = c2.getContext("2d"); g2.setTransform(e, 0, 0, e, W * dpr / 2, H * dpr - 246 * e); B.pinta(g2, a, { pedestal: 1, soBase: 1 }); } g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base.c, 0, 0); g.restore(); p.semBase = 1; }
      B.pinta(g, a, p);
      for (let i = brilhos.length - 1; i >= 0; i--) { const q = brilhos[i], u = (agora - q.t0) / 900; if (u > 1) { brilhos.splice(i, 1); continue; } mexe = true; if (u < 0) continue; const r = q.r * sin(u * PI), x = q.x + q.vx * u, y = q.y + q.vy * u; g.fillStyle = q.c; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .34 : r, an = k * PI / 4; g.lineTo(x + rr * sin(an), y - rr * cos(an)); } g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = "#14213d"; g.stroke(); }
      cv.setAttribute("aria-valuenow", round(((S.th * 57.3 % 360) + 360) % 360)); cv.setAttribute("aria-valuetext", nomeLado());
      if (mexe) { qs.push(agora); while (qs.length && qs[0] < agora - 1000) qs.shift(); if (qs.length > 8) S.fps = round((qs.length - 1) * 1000 / (agora - qs[0])); if (o.fps) o.fps(S.fps); if (qs.length > 8 && agora - qs[0] > 700) { S.lento = S.fps < 50 ? S.lento + dt : 0; if (S.lento > .8) { S.lento = 0; qs = []; if (S.nit > .62) { S.nit = max(.6, S.nit - .2); mede(); } else if (S.det && S.fps < 30) { S.det = 0; if (o.aoSimplificar) o.aoSimplificar(); } } } raf = requestAnimationFrame(quadro); }
      else { qs = []; ult = 0; if (!calmo()) { clearTimeout(esp); esp = setTimeout(acorda, ph > 3.45 || ph < .2 ? 33 : 110); } } }   // parado: ~9 quadros por segundo, só para piscar e respirar
    function acorda() { if (!raf && S.vivo && !document.hidden) raf = requestAnimationFrame(quadro); }
    new ResizeObserver(() => { mede(); acorda(); }).observe(cv); document.addEventListener("visibilitychange", acorda);
    const frente = () => { S.alvo = round(S.th / (2 * PI)) * 2 * PI; };
    const F = { S, acorda, pinta: acorda, gira: n => { S.ate = performance.now() + 5000; if (S.auto) F.auto(false); S.vel = 0; const base = S.alvo != null ? S.alvo : S.th; S.alvo = round(base / (PI / 4) + n) * PI / 4; if (calmo()) { S.th = S.alvo; S.alvo = null; } acorda(); },
      auto: v => { S.auto = v && !calmo(); if (!v) S.vel = 0; if (o.aoAuto) o.aoAuto(S.auto); acorda(); },
      reage: (volta, pose) => { S.ate = performance.now() + 4200; S.rea = { t0: performance.now(), pose }; S.vel = 0; frente(); if (volta && !calmo()) { S.alvo += 2 * PI; S.rapido = 5.5; } if (calmo()) { S.th = S.alvo; S.alvo = null; }
        else for (let i = 0; i < 9; i++) { const l = i % 2 ? 1 : -1; brilhos.push({ t0: performance.now() + i * 45, x: l * (90 + (i * 37) % 70), y: -330 + (i * 83) % 420, vx: l * 40, vy: -50, r: 15 + (i * 7) % 13, c: ["#ffd54a", "#ffffff", "#7ef0dc"][i % 3] }); } acorda(); } };
    if (o.arrasta !== false) {
      const zona = o.zona || cv;
      zona.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; zona.setPointerCapture(e.pointerId); S.arrasta = { x: e.clientX, th: S.th, t: performance.now(), ux: e.clientX }; S.alvo = null; S.vel = 0; if (S.auto) F.auto(false); zona.classList.add("pega"); acorda(); });
      zona.addEventListener("pointermove", e => { const d = S.arrasta; if (!d) return; const n = performance.now(); S.th = d.th + (e.clientX - d.x) * .0115; const v = (e.clientX - d.ux) * .0115 / max(.008, (n - d.t) / 1000); S.vel = S.vel * .6 + v * .4; d.ux = e.clientX; d.t = n; acorda(); });
      const solta = () => { if (!S.arrasta) return; if (performance.now() - S.arrasta.t > 90) S.vel = 0; S.vel = min(9, max(-9, S.vel)); if (calmo()) S.vel = 0; S.arrasta = null; zona.classList.remove("pega"); acorda(); }; zona.addEventListener("pointerup", solta); zona.addEventListener("pointercancel", solta);
      cv.addEventListener("keydown", e => { const n = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (n) { e.preventDefault(); F.gira(n); } if (e.key === "Home") { e.preventDefault(); F.gira(0); S.alvo = 0; } }); }
    mede(); acorda(); return F; }

  const topo = `<div class="pv-topo"><h3>Monte o seu avatar, <b>Lia</b>!</h3><div class="pv-tempo" title="O tempo na tela é o mesmo de hoje"><span>141 s</span><i><b></b></i></div><button type="button" class="pv-b pv-leve" data-r="mesmo">Usar o da última vez</button><button type="button" class="pv-b pv-leve" data-r="uni">Uniforme da escola</button></div>`;
  const pronto = `<button type="button" class="pv-b pv-ok" data-r="ok">Pronto! Salvar o meu avatar</button>`;
  const INI = () => ({ tipo: "f", pele: 5, cabelo: "cacheado", corCabelo: 0, blusa: "uniforme", cor1: 7, cor2: 2, calca: "calca", corCalca: 6, cabeca: "nenhum", corBone: 0, oculos: "nenhum", mao: "nenhum", numero: 10 });
  const bolinhas = (campo, a) => `<div class="pv-cores" role="group" aria-label="${campo === "pele" ? "Cor da pele" : "Cores"}">${cores(campo).map((c, i) => `<button type="button" data-k="${campo}" data-v="${i}" style="--c:${c}" aria-label="${nomeCor(campo, i)}" aria-pressed="${a[campo] === i}"></button>`).join("")}</div>`;
  const mini = (a, k, v, vb) => { const x = Object.assign({}, a, { [k]: v }); if (k === "cabelo" || k === "oculos") x.cabeca = "nenhum"; return B.svg(x, { th: k === "mao" ? 0 : -.32 }, vb, null, null, " "); };

  function fundoPronto(cx) { const v = cx.querySelector(":scope > svg"); if (!v) return; const r = cx.getBoundingClientRect(), w = r.width | 0, h = r.height | 0; if (!w || !h) return; const im = new Image(), x = v.cloneNode(true); x.setAttribute("xmlns", "http://www.w3.org/2000/svg"); x.setAttribute("width", w); x.setAttribute("height", h);
    im.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.className = "pv-fundo"; c.getContext("2d").drawImage(im, 0, 0, w, h); const a = cx.querySelector(".pv-fundo"); if (a) a.remove(); cx.prepend(c); v.style.display = "none"; }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(x.outerHTML); }
  function provador(el, ideia, op) { op = op || {}; const a = Object.assign(INI(), op.avatar); let P, avisoT;
    el.className = "pv pv" + ideia; const diz = s => { const q = el.querySelector(".pv-diz"); q.textContent = s; clearTimeout(avisoT); avisoT = setTimeout(() => { q.textContent = ""; }, 2600); };
    const comuns = e => { const r = e.target.closest("[data-r]"); if (!r) return; const k = r.dataset.r;
      if (k === "uni") { Object.assign(a, PRONTOS[0][1]); tudo(); P.reage(true, "tchau"); diz("Uniforme vestido!"); } if (k === "mesmo") { Object.assign(a, INI()); tudo(); P.reage(false, "tchau"); diz("Este é o da última vez."); } if (k === "ok") { P.reage(false, "campeao"); diz("Avatar pronto! (amostra: nada foi gravado)"); } if (k === "e") P.gira(-1); if (k === "d") P.gira(1); if (k === "auto") P.auto(!P.S.auto); };
    let tudo = () => {};

    if (ideia === 1) { let aba = op.aba || "cabelo";
      el.innerHTML = `${topo}<div class="pv-palco">${CENARIOS.palco[1]}<canvas tabindex="0" role="slider" aria-label="Avatar no pedestal. Arraste ou use as setas para girar" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"></canvas><div class="pv-gira"><button type="button" data-r="e" aria-label="Girar para um lado">${seta(-1)}</button><button type="button" data-r="auto" class="pv-auto" aria-pressed="false">Girar sozinho</button><button type="button" data-r="d" aria-label="Girar para o outro lado">${seta(1)}</button></div></div>
        <div class="pv-lado"><div class="pv-abas" role="tablist" aria-label="Partes do avatar">${Object.keys(G).map(k => `<button type="button" role="tab" data-aba="${k}">${G[k][0]}</button>`).join("")}</div><div class="pv-ops" role="tabpanel"></div></div><div class="pv-pe"><span class="pv-diz" role="status"></span>${pronto}</div>`;
      const ops = el.querySelector(".pv-ops");
      tudo = () => { const q = G[aba]; el.querySelectorAll("[data-aba]").forEach(b => { b.setAttribute("aria-selected", b.dataset.aba === aba); b.tabIndex = b.dataset.aba === aba ? 0 : -1; });
        const cor = aba === "blusa" && a.blusa === "uniforme" || aba === "blusa" && a.blusa === "floral" && 0 || aba === "cabelo" && a.cabelo === "careca" || aba === "cabeca" && !/bone|tras/.test(a.cabeca) ? null : q[2];
        ops.innerHTML = aba === "voce" ? `<p class="pv-t">Cor da pele</p><div class="pv-grade">${B.PELE.map((c, i) => `<button type="button" class="pv-m" data-k="pele" data-v="${i}" aria-label="${nomeCor("pele", i)}" aria-pressed="${a.pele === i}">${mini(a, "pele", i, [-125, -405, 250, 232])}</button>`).join("")}</div>`
          : `<div class="pv-grade">${q[1].map(([v, n]) => `<button type="button" class="pv-m" data-k="${aba}" data-v="${v}" aria-pressed="${a[aba] === v}">${mini(a, aba, v, q[3])}<span>${n}</span></button>`).join("")}</div>` + (cor ? `<p class="pv-t">Cor</p>${bolinhas(cor, a)}` : "") + (aba === "blusa" && /listras|faixa|futebol/.test(a.blusa) ? `<p class="pv-t">Detalhe</p>${bolinhas("cor2", a)}` : ""); };
      P = palco(el.querySelector("canvas:not(.pv-fundo)"), a, { zona: el.querySelector(".pv-palco"), auto: op.auto !== false, th: op.th, fps: op.fps, det: op.det, aoSimplificar: op.aoSimplificar, aoAuto: v => { const b = el.querySelector(".pv-auto"); b.setAttribute("aria-pressed", v); b.textContent = v ? "Parar de girar" : "Girar sozinho"; } });
      { const b = el.querySelector(".pv-auto"); b.setAttribute("aria-pressed", P.S.auto); b.textContent = P.S.auto ? "Parar de girar" : "Girar sozinho"; }
      el.onclick = e => { comuns(e); const t = e.target.closest("[data-aba]"), m = e.target.closest("[data-k]"); if (t) { aba = t.dataset.aba; tudo(); }
        if (m) { const k = m.dataset.k, v = m.dataset.v; a[k] = /^\d+$/.test(v) ? +v : v; if (k === "blusa" && v === "futebol" && a.cor2 === a.cor1) a.cor2 = 10; const s = `[data-k="${k}"][data-v="${v}"]`; tudo(); const nb = el.querySelector(s); if (nb) nb.focus({ preventScroll: true }); P.reage(/blusa|cor1|cor2/.test(k), { calca: "danca", cabeca: "uau", mao: "campeao", blusa: "heroi", oculos: "heroi" }[k] || null); } };
      { const cx = el.querySelector(".pv-palco"); new ResizeObserver(() => fundoPronto(cx)).observe(cx); }
      el.querySelector(".pv-abas").onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const L = Object.keys(G); aba = L[(L.indexOf(aba) + n + L.length) % L.length]; tudo(); el.querySelector(`[data-aba="${aba}"]`).focus(); };
      tudo(); }

    if (ideia === 2) { const L = ["cabeca", "cabelo", "oculos", "blusa", "calca"]; let sel = op.sel || "cabelo";
      el.innerHTML = `${topo}<div class="pv-esp"><div class="pv-col pv-setas" data-l="-1">${L.map(k => `<button type="button" data-p="${k}" data-n="-1" aria-label="${G[k][0]}: anterior">${seta(-1)}</button>`).join("")}</div>
        <div class="pv-espelho"><div class="pv-vidro"><canvas aria-hidden="true"></canvas><small>de frente</small></div><div class="pv-vidro pv-tras"><div class="pv-costas"></div><small>de costas</small></div></div>
        <div class="pv-col pv-setas">${L.map(k => `<button type="button" data-p="${k}" data-n="1" aria-label="${G[k][0]}: próximo">${seta(1)}</button>`).join("")}</div></div>
        <div class="pv-lado"><div class="pv-lista">${L.map(k => `<button type="button" data-sel="${k}"><b>${G[k][0]}</b><span></span></button>`).join("")}</div><div class="pv-ops"></div></div><div class="pv-pe"><span class="pv-diz" role="status"></span>${pronto}</div>`;
      tudo = () => { L.forEach(k => { const b = el.querySelector(`[data-sel="${k}"]`), i = G[k][1].findIndex(q => q[0] === a[k]); b.setAttribute("aria-pressed", k === sel); b.lastChild.textContent = `${G[k][1][i][1]} · ${i + 1} de ${G[k][1].length}`; }); el.querySelectorAll("[data-p]").forEach(b => b.classList.toggle("on", b.dataset.p === sel));
        const c = G[sel][2]; el.querySelector(".pv-ops").innerHTML = `<p class="pv-t">Cor da pele</p>${bolinhas("pele", a)}${c && !(sel === "blusa" && a.blusa === "uniforme") && !(sel === "cabeca" && !/bone|tras/.test(a.cabeca)) ? `<p class="pv-t">Cor: ${G[sel][0].toLowerCase()}</p>${bolinhas(c, a)}` : ""}`; el.querySelector(".pv-costas").innerHTML = B.svg(a, { th: PI }, [-170, -450, 340, 640]); if (P) P.acorda(); };
      P = palco(el.querySelector("canvas"), a, { auto: false, pedestal: false, arrasta: false, larg: 330, fps: op.fps });
      el.onclick = e => { comuns(e); const s = e.target.closest("[data-sel]"), q = e.target.closest("[data-p]"), m = e.target.closest("[data-k]"); if (s) { sel = s.dataset.sel; tudo(); }
        if (q) { sel = q.dataset.p; const O = G[sel][1], i = O.findIndex(x => x[0] === a[sel]); a[sel] = O[(i + +q.dataset.n + O.length) % O.length][0]; tudo(); P.reage(false); }
        if (m) { a[m.dataset.k] = +m.dataset.v; tudo(); const nb = el.querySelector(`[data-k="${m.dataset.k}"][data-v="${m.dataset.v}"]`); if (nb) nb.focus({ preventScroll: true }); P.reage(false); } };
      tudo(); }

    if (ideia === 3) { let cen = op.cen || "serra", pose = op.pose || "tchau", passo = op.passo || 2;
      el.innerHTML = `${topo}<div class="pv-palco"><div class="pv-cen"></div><canvas aria-hidden="true"></canvas><button type="button" class="pv-b pv-leve pv-de-novo" data-x="1">Ver a entrada de novo</button></div>
        <div class="pv-lado"><div class="pv-abas" role="tablist" aria-label="Passos">${["1. Visual", "2. Cenário", "3. Entrada"].map((n, i) => `<button type="button" role="tab" data-passo="${i + 1}">${n}</button>`).join("")}</div><div class="pv-ops"></div><div class="pv-onde"><figure><div class="pv-lobby"></div><figcaption>Na sala de espera</figcaption></figure><figure><div class="pv-podio"></div><figcaption>No pódio</figcaption></figure></div></div><div class="pv-pe"><span class="pv-diz" role="status"></span>${pronto}</div>`;
      const cv = el.querySelector("canvas"), entra = () => { cv.classList.remove("entra"); void cv.offsetWidth; if (!calmo()) cv.classList.add("entra"); P.reage(false, pose); };
      tudo = () => { el.querySelectorAll("[data-passo]").forEach(b => b.setAttribute("aria-selected", +b.dataset.passo === passo)); el.querySelector(".pv-cen").innerHTML = CENARIOS[cen][1]; if (P) { P.S.pose = pose; P.acorda(); }
        el.querySelector(".pv-ops").innerHTML = passo === 1 ? `<div class="pv-grade">${PRONTOS.map(([n, x], i) => `<button type="button" class="pv-m" data-pr="${i}">${B.svg(Object.assign({}, a, x), {}, [-150, -450, 300, 640])}<span>${n}</span></button>`).join("")}</div><p class="pv-t">Cor da pele</p>${bolinhas("pele", a)}` : passo === 2 ? `<div class="pv-grade pv-larga">${Object.keys(CENARIOS).map(k => `<button type="button" class="pv-m" data-cen="${k}" aria-pressed="${k === cen}">${CENARIOS[k][1]}<span>${CENARIOS[k][0]}</span></button>`).join("")}</div>` : `<div class="pv-grade">${POSES.map(([k, n]) => `<button type="button" class="pv-m" data-pose="${k}" aria-pressed="${k === pose}">${B.svg(a, { pose: k, feliz: k === "parado" ? 0 : 1 }, [-190, -470, 380, 480])}<span>${n}</span></button>`).join("")}</div>`;
        const eu = (vb, x) => B.svg(x || a, { pose, feliz: 1 }, vb || [-190, -470, 380, 660]);
        el.querySelector(".pv-lobby").innerHTML = CENARIOS[cen][1] + eu(); el.querySelector(".pv-podio").innerHTML = CENARIOS[cen][1] + `<div class="pv-deg"><i>${B.svg({ tipo: "m", pele: 2, cabelo: "topete", corCabelo: 2, blusa: "lisa", cor1: 5 }, { pose: "parado" }, [-150, -450, 300, 640])}<b>2</b></i><i>${eu()}<b>1</b></i><i>${B.svg({ pele: 0, cabelo: "trancas", corCabelo: 5, blusa: "listras", cor1: 2, cor2: 4 }, { pose: "parado" }, [-150, -450, 300, 640])}<b>3</b></i></div>`; };
      P = palco(cv, a, { auto: false, pedestal: false, arrasta: false, pose, fps: op.fps });
      el.onclick = e => { comuns(e); const q = s => e.target.closest(`[data-${s}]`); let b; if (b = q("passo")) { passo = +b.dataset.passo; tudo(); } if (b = q("pr")) { Object.assign(a, PRONTOS[+b.dataset.pr][1]); tudo(); P.reage(false, pose); } if (b = q("cen")) { cen = b.dataset.cen; tudo(); el.querySelector(`[data-cen="${cen}"]`).focus({ preventScroll: true }); entra(); } if (b = q("pose")) { pose = b.dataset.pose; tudo(); el.querySelector(`[data-pose="${pose}"]`).focus({ preventScroll: true }); entra(); } if (b = q("k")) { a[b.dataset.k] = +b.dataset.v; tudo(); P.reage(false); } if (q("x")) entra(); };
      tudo(); }
    return { a, P, tudo }; }
  provador.calmo = false; return provador;
})();

/* ============================================================
   🎭 MONTE O SEU AVATAR: PALCO GIRATÓRIO (31/12/2026, ideia 1 aprovada pelo professor) — Prof. Welington Laignier
   O boneco (js/boneco.js) fica grande num pedestal: gira arrastando, pelas setas ou pelo teclado, e reage quando troca de peça.
   Cada opção é uma miniatura do próprio avatar. Tudo cabe numa tela só (feito para 1279 × 585, o notebook do professor).
   - As opções e o que fica guardado são os mesmos de antes (js/podio.js › OPC, PROF, ESCOLA, IDEIAS): só o desenho e a tela mudaram.
   - Quem monta pela primeira vez escolhe na ordem: menino/menina → pele → cabelo; depois abrem as outras abas.
   - Leve: em computador lento o palco baixa a nitidez e, abaixo de 30 quadros por segundo, troca o traço detalhado pelo simples.
   - "Reduzir movimento": não gira sozinho, não pula, vira de uma vez.
   Teste: ferramentas/aula-simulada/roteiro-avatar.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {}, B = P.boneco; if (!B) return;
  const { sin, PI, abs, max, min, exp, round } = Math;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calmo = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const CORTINA = `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="800" height="600" fill="#2b1a6b"/><path d="M250 0L90 600H470L330 0ZM550 0L710 600H330L470 0Z" fill="#6d56d8" opacity=".45"/><path d="M340 0L230 600H570L460 0Z" fill="#a896ff" opacity=".35"/><path d="M0 0H150Q170 260 60 600H0ZM800 0H650Q630 260 740 600H800Z" fill="#c2334d" stroke="#14213d" stroke-width="7"/><path d="M50 0Q74 300 22 600M100 0Q120 300 44 600M750 0Q726 300 778 600M700 0Q680 300 756 600" stroke="#8f1f38" stroke-width="7" fill="none"/><path d="M0 0H800V46Q750 86 700 46Q650 86 600 46Q550 86 500 46Q450 86 400 46Q350 86 300 46Q250 86 200 46Q150 86 100 46Q50 86 0 46Z" fill="#e8553f" stroke="#14213d" stroke-width="7"/><path d="M0 500H800V600H0Z" fill="#1d1149"/></svg>`;
  const seta = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 4L7 12L15 20" : "M9 4L17 12L9 20"}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  /* ---------- o palco: um canvas que só trabalha quando algo se mexe ----------
     ver() devolve { a: avatar, tema } a cada quadro; zona = onde o dedo ou o mouse arrasta */
  function palco(cv, zona, ver, o) {
    const S = { th: 0, alvo: null, vel: 0, auto: !!o.auto && !calmo(), t0: performance.now(), rea: null, arrasta: null, vivo: true, fps: 0, lag: 0, ate: 0, det: 1, lento: 0, nit: 1, rapido: 0 };
    const g = cv.getContext("2d"), brilhos = [], base = {}; let W = 0, H = 0, dpr = 1, raf = 0, ult = 0, qs = [], esp = 0;
    const mede = () => { const r = cv.getBoundingClientRect(); dpr = min(devicePixelRatio || 1, 1.5) * (S.par ? 1 : S.nit); W = r.width; H = r.height; const w = round(W * dpr), h = round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
    const lado = () => ["de frente", "virando", "de perfil", "quase de costas", "de costas", "quase de costas", "de perfil", "virando"][round((((S.th % (2 * PI)) + 2 * PI) % (2 * PI)) / (PI / 4)) % 8];
    function quadro(agora) { raf = 0; if (!cv.isConnected) { S.vivo = false; document.removeEventListener("visibilitychange", acorda); return; }
      const dt = min(.05, (agora - (ult || agora)) / 1000); ult = agora; const t = (agora - S.t0) / 1000, manso = calmo(); let mexe = false;
      if (S.arrasta) mexe = true;
      else if (S.alvo != null) { const d = S.alvo - S.th, antes = S.th; S.th += d * (1 - exp(-dt * (S.rapido || 7))); S.vel = (S.th - antes) / (dt || .016); mexe = true; if (abs(d) < .004) { S.th = S.alvo; S.alvo = null; S.vel = 0; S.rapido = 0; } }
      else if (abs(S.vel) > .06 && !S.auto) { S.th += S.vel * dt; S.vel *= exp(-dt * 2.6); mexe = true; if (abs(S.vel) <= .06) S.vel = 0; }
      else if (S.auto && agora > S.ate) { S.vel += (.5 - S.vel) * min(1, dt * 3); S.th += S.vel * dt; mexe = true; }
      S.lag += (min(1.1, max(-1.1, -S.vel * .22)) - S.lag) * min(1, dt * 7);
      const p = { det: S.det, th: S.th, t, lag: S.lag, pedestal: 1, semBase: 1, pose: "parado", ox: S.arrasta ? min(1, max(-1, S.vel * .3)) : manso ? 0 : .5 * sin(t * .7), dy: 0, sx: 1, sy: manso ? 1 : 1 + .007 * sin(t * 2.6), feliz: 0, incl: manso ? 0 : .025 * sin(t * 1.3) }, ph = t % 3.7; p.olho = !manso && ph < .16 ? abs(ph - .08) / .08 : 1;
      if (S.rea) { const u = (agora - S.rea.t0) / 1000; if (u > 1.25) S.rea = null; else { mexe = true; p.feliz = 1; if (!manso) { if (u < .12) { p.sy *= 1 - .9 * u; p.sx = 1 + .6 * u; } else if (u < .62) { const k = (u - .12) / .5; p.dy = -64 * sin(k * PI); p.sy *= 1 + .07 * sin(k * PI); } else if (u < .9) { const k = (u - .62) / .28; p.sy *= 1 - .09 * sin(k * PI); p.sx = 1 + .06 * sin(k * PI); } if (S.rea.pose && u > .1) p.pose = S.rea.pose; } } }
      if (S.par !== !mexe) { S.par = !mexe; if (S.nit < 1) mede(); }   // parado, a imagem volta à nitidez inteira
      const e = min(H / 745, W / 400) * dpr, x = ver(); p.tema = x.tema; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
      { const k = e.toFixed(3) + "x" + cv.width + "x" + cv.height; if (base.k !== k) { base.k = k; const c2 = base.c = document.createElement("canvas"); c2.width = max(1, cv.width); c2.height = max(1, cv.height); const g2 = c2.getContext("2d"); g2.setTransform(e, 0, 0, e, W * dpr / 2, H * dpr - 246 * e); B.pinta(g2, x.a, { pedestal: 1, soBase: 1 }); } g.drawImage(base.c, 0, 0); }   // o pedestal não muda no giro: fica pronto uma vez
      g.setTransform(e, 0, 0, e, W * dpr / 2, H * dpr - 246 * e); B.pinta(g, x.a, p);
      for (let i = brilhos.length - 1; i >= 0; i--) { const q = brilhos[i], u = (agora - q.t0) / 900; if (u > 1) { brilhos.splice(i, 1); continue; } mexe = true; if (u < 0) continue; const r = q.r * sin(u * PI), bx = q.x + q.vx * u, by = q.y - 50 * u; g.fillStyle = q.c; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .34 : r, an = k * PI / 4; g.lineTo(bx + rr * sin(an), by - rr * Math.cos(an)); } g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = "#14213d"; g.stroke(); }
      const lb = lado(); if (cv._lado !== lb) { cv._lado = lb; cv.setAttribute("aria-valuetext", lb); cv.setAttribute("aria-valuenow", round(((S.th * 57.3 % 360) + 360) % 360)); }
      if (mexe) { qs.push(agora); while (qs.length && qs[0] < agora - 1000) qs.shift(); if (qs.length > 8) S.fps = round((qs.length - 1) * 1000 / (agora - qs[0]));
        if (qs.length > 8 && agora - qs[0] > 700) { S.lento = S.fps < 50 ? S.lento + dt : 0; if (S.lento > .8) { S.lento = 0; qs = []; if (S.nit > .62) { S.nit = max(.6, S.nit - .2); mede(); } else if (S.det && S.fps < 30) S.det = 0; } }
        raf = requestAnimationFrame(quadro); }
      else { qs = []; ult = 0; if (!manso) { clearTimeout(esp); esp = setTimeout(acorda, ph > 3.45 || ph < .2 ? 33 : 110); } } }   // parado: uns 9 quadros por segundo, só para piscar e respirar
    function acorda() { if (!raf && S.vivo && !document.hidden) raf = requestAnimationFrame(quadro); }
    new ResizeObserver(() => { mede(); acorda(); }).observe(cv); document.addEventListener("visibilitychange", acorda);
    const F = { S, acorda,
      gira: n => { S.ate = performance.now() + 5000; if (S.auto) F.auto(false); S.vel = 0; S.alvo = round((S.alvo != null ? S.alvo : S.th) / (PI / 4) + n) * PI / 4; if (calmo()) { S.th = S.alvo; S.alvo = null; } acorda(); },
      frente: () => { S.ate = performance.now() + 4200; S.vel = 0; S.alvo = round(S.th / (2 * PI)) * 2 * PI; if (calmo()) { S.th = S.alvo; S.alvo = null; } acorda(); },
      auto: v => { S.auto = v && !calmo(); if (!S.auto) S.vel = 0; S.ate = 0; if (o.aoAuto) o.aoAuto(S.auto); acorda(); },
      reage: (volta, pose) => { F.frente(); S.rea = { t0: performance.now(), pose }; if (calmo()) return; if (volta) { S.alvo += 2 * PI; S.rapido = 5.5; }
        for (let i = 0; i < 9; i++) { const l = i % 2 ? 1 : -1; brilhos.push({ t0: performance.now() + i * 45, x: l * (90 + (i * 37) % 70), y: -330 + (i * 83) % 420, vx: l * 40, r: 15 + (i * 7) % 13, c: ["#ffd54a", "#ffffff", "#7ef0dc"][i % 3] }); } } };
    zona.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; try { zona.setPointerCapture(e.pointerId); } catch (x) {} S.arrasta = { x: e.clientX, th: S.th, t: performance.now(), ux: e.clientX }; S.alvo = null; S.vel = 0; if (S.auto) F.auto(false); zona.classList.add("pega"); acorda(); });
    zona.addEventListener("pointermove", e => { const d = S.arrasta; if (!d) return; const n = performance.now(); S.th = d.th + (e.clientX - d.x) * .0115; S.vel = S.vel * .6 + (e.clientX - d.ux) * .0115 / max(.008, (n - d.t) / 1000) * .4; d.ux = e.clientX; d.t = n; acorda(); });
    const solta = () => { if (!S.arrasta) return; S.vel = calmo() || performance.now() - S.arrasta.t > 90 ? 0 : min(9, max(-9, S.vel)); S.arrasta = null; zona.classList.remove("pega"); acorda(); }; zona.addEventListener("pointerup", solta); zona.addEventListener("pointercancel", solta);
    cv.addEventListener("keydown", e => { const n = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (n) { e.preventDefault(); F.gira(n); } else if (e.key === "Home") { e.preventDefault(); if (S.auto) F.auto(false); F.frente(); } });
    mede(); acorda(); return F;
  }
  /* a cortina vira imagem pronta: o navegador redesenhava o SVG inteiro a cada quadro do giro */
  function fundoPronto(cx) { const v = cx.querySelector(":scope > svg"); if (!v) return; const r = cx.getBoundingClientRect(), w = r.width | 0, h = r.height | 0; if (!w || !h || cx._f === w + "x" + h) return; cx._f = w + "x" + h; const im = new Image(), x = v.cloneNode(true); x.removeAttribute("style"); x.setAttribute("xmlns", "http://www.w3.org/2000/svg"); x.setAttribute("width", w); x.setAttribute("height", h);
    im.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.className = "av2-fundo"; c.getContext("2d").drawImage(im, 0, 0, w, h); const a = cx.querySelector(".av2-fundo"); if (a) a.remove(); cx.prepend(c); v.style.display = "none"; }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(x.outerHTML); }

  const NOME_COR = ["vermelho", "laranja", "amarelo", "verde", "verde-água", "azul", "azul-escuro", "roxo", "rosa", "preto", "branco", "cinza"], NOME_CAB = ["preto", "castanho-escuro", "castanho", "loiro", "branco", "ruivo", "roxo", "azul"];
  const V = { rosto: [-150, -455, 300, 293], cabeca: [-165, -490, 330, 330], tronco: [-130, -225, 260, 262], pernas: [-125, -60, 250, 245], mao: [-162, -240, 380, 330], todo: [-205, -495, 410, 680] };
  const REACAO = { calca: "danca", roupa: "heroi", cabeca: "uau", rosto: "tchau", mao: "campeao", prof: "campeao" };

  /* editor com cronômetro. D = opções e regras (js/podio.js). Resolve com { avatar, salvo } */
  function editor(mount, op, D) {
    const { nome, dupla, espera, sexo } = op; let anterior = op.anterior;
    return new Promise(resolve0 => {
      const resolve = v => resolve0(sexo && v && v.avatar ? Object.assign({}, v, { avatar: Object.assign({}, v.avatar, { tipo: sexo }) }) : v);   // 👦👧 27/11/2026: já respondeu menino/menina: vale sempre essa resposta
      if (sexo && anterior) anterior = Object.assign({}, anterior, { tipo: sexo });
      const segundos = op.segundos || 240, fim = Date.now() + segundos * 1000; let a = D.norm(anterior), acabou = false, mexeu = false;
      const fez = { tipo: !!(anterior && anterior.tipo), pele: !!anterior, cabelo: !!anterior }; if (sexo) { a.tipo = sexo; fez.tipo = true; }
      const livre = () => fez.tipo && fez.pele && fez.cabelo, tema = P.temaEnfeite ? P.temaEnfeite() : "", ac = P.temaAcessorio && P.temaAcessorio();
      const tx = s => s % 60 ? `${Math.floor(s / 60) ? Math.floor(s / 60) + " min e " : ""}${s % 60} segundos` : (s / 60 === 1 ? "1 minuto" : s / 60 + " minutos");
      const regra = espera ? [`🚦 Monte com calma, até a 🏁 largada. <b>Depois, o avatar não muda durante a aula.</b>`, `${anterior ? "Se você não mexer em nada, fica com o avatar da última vez." : "Se você não montar, o portal sorteia um avatar com o uniforme de Curionópolis."} ${P.ajustes.v("avatarPt") ? `Ao salvar pela primeira vez hoje, você ganha <b>+${P.ajustes.v("avatarPt")} pontos</b>.` : ""}`]
        : [`${dupla ? `👥 <b>Vez ${dupla.vez} de 2.</b> ` : ""}⏱️ Você tem <b>${tx(segundos)}</b>. <b>🔒 Depois de entrar, não muda durante a aula.</b>`, `${dupla ? (dupla.vez === 1 ? `Primeiro ${esc(nome)} monta o avatar; depois é a vez de <b>${esc(dupla.outro)}</b>. ` : `Agora é a vez de <b>${esc(nome)}</b>. `) : ""}Se o tempo acabar${dupla && dupla.vez === 1 ? " (aí passa para o colega)" : ""}, ${anterior ? "vale o que você escolheu; se não mexer em nada, fica o da última vez" : "fica do jeito que estiver"}.`];
      if (ac) regra[1] += ` ${ac[0]} <b>${esc(((P.temaNome && P.temaNome(P.tema)) || "Data comemorativa").replace(/!*$/, "!"))}</b> Quem fica sem ${ac[2]} ganha o <b>${ac[1]}</b>. Se você escolher ${ac[2]}, fica o que você escolheu. Quando a data acabar, o enfeite sai sozinho.`;
      const ABAS = { voce: "🙂 Você", cabelo: "💇 Cabelo", blusa: "👕 Blusa", calca: "👖 Calça", roupa: "🧥 Por cima", cabeca: "🧢 Cabeça", rosto: "👓 Rosto", mao: "✋ Na mão", prof: "💼 Profissões" }; let aba = livre() ? "cabelo" : "voce";
      const el = mount(`<section class="tela av-tela av2-tela${espera ? " av-espera" : ""}"><div class="av2">
        <div class="av2-topo"><h1>🧍 Monte o seu avatar${nome ? `, <span>${esc(nome)}</span>` : ""}!</h1><div class="av-tempo">⏱️ <span class="av-s" id="av-s">${segundos}</span>s<i><b class="av-b" id="av-b"></b></i></div>
          <button type="button" class="av2-b" id="av-pula" ${anterior ? "" : "disabled hidden"}>😎 Usar o mesmo da última vez</button><button type="button" class="av2-b" id="av-uni">🏫 Usar o uniforme de Curionópolis</button></div>
        <details class="av2-regra"><summary><span>${regra[0]}</span> <u>ler as regras</u></summary><p>${regra[1]} O avatar aparece no placar e no pódio da aula.</p></details>
        <div class="av2-palco">${CORTINA}<canvas tabindex="0" role="slider" aria-label="Seu avatar no pedestal. Arraste ou use as setas do teclado para girar" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"></canvas>
          <div class="av2-gira"><button type="button" data-g="-1" aria-label="Girar para um lado">${seta(-1)}</button><button type="button" class="av2-auto" aria-pressed="false">Girar sozinho</button><button type="button" data-g="1" aria-label="Girar para o outro lado">${seta(1)}</button></div></div>
        <div class="av2-lado"><div class="av2-abas" role="tablist" aria-label="Partes do avatar">${Object.keys(ABAS).map(k => `<button type="button" role="tab" data-aba="${k}">${ABAS[k]}</button>`).join("")}</div><div class="av2-ops" role="tabpanel"></div></div>
        <div class="av2-pe"><p class="av-proximo" aria-live="polite"></p>${ac ? `<button type="button" class="av2-b" id="av-enf"></button>` : ""}<button type="button" class="av2-b av2-ok" id="av-ok">✔ Pronto! Salvar o meu avatar</button></div></div></section>`);
      /* cabe na tela: a altura vem do lugar em que a tela começa (barra do portal, sala de espera); bem embaixo, a página rola até ela */
      const cx2 = el.querySelector(".av2"), cabe = () => { if (!cx2.isConnected) return removeEventListener("resize", cabe); const y = cx2.getBoundingClientRect().top + scrollY, cel = innerWidth <= 760, alto = y > innerHeight * .4; cx2.style.height = cel ? "auto" : Math.max(440, Math.min(760, innerHeight - (alto ? 70 : y) - 12)) + "px"; return alto; };
      if (cabe()) setTimeout(() => { if (cx2.isConnected) cx2.scrollIntoView({ block: "end", behavior: calmo() ? "auto" : "smooth" }); }, 60); else scrollTo(0, 0); addEventListener("resize", cabe);
      const ops = el.querySelector(".av2-ops"), semCabeca = x => Object.assign({}, x, { chapeu: "nenhum", bone: "nenhum" });
      const mini = (m, vb, nm, k, v, on, enf) => `<button type="button" class="av2-m" data-k="${k}" data-v="${esc(v)}" aria-pressed="${!!on}">${B.svg(Object.assign({}, a, m), { th: -.32, tema: enf ? tema : "" }, vb, null, null, " ")}<span>${esc(nm)}</span></button>`;
      const limpo = s => s.replace(/^[^\p{L}0-9]+/u, ""), grade = (h, cls) => `<div class="av2-g ${cls || ""}">${h}</div>`, tit = t => `<p class="av2-t">${t}</p>`;
      const lista = (campo, vb, m) => grade(D.OPC[campo].map(([v, r]) => mini(Object.assign({}, m, { [campo]: v }), vb, limpo(r), campo, v, fez[campo] === false ? false : a[campo] === v)).join(""));
      const cores = (campo, t) => { const L = campo === "pele" ? D.PELE : campo === "corCabelo" ? D.CAB : D.COR, N = campo === "corCabelo" ? NOME_CAB : NOME_COR; return `<div class="av2-c" role="group" aria-label="${esc(t)}"><b>${t}</b>${L.map((c, i) => `<button type="button" data-k="${campo}" data-v="${i}" style="--c:${c}" title="${N[i]}" aria-label="${esc(t)}: ${N[i]}" aria-pressed="${(campo !== "corCabelo" || fez.cabelo) && a[campo] === i}"></button>`).join("")}</div>`; };
      const SEM = { chapeu: "nenhum", bone: "nenhum" };
      const TELA = {
        voce: () => (sexo ? "" : `<div class="av-q" data-q="tipo">${tit("Masculino ou feminino")}${grade(D.OPC.tipo.map(([v, r]) => mini(Object.assign({}, SEM, { tipo: v }), V.rosto, r, "tipo", v, fez.tipo && a.tipo === v)).join(""), "duas")}</div>`) + (fez.tipo ? tit("Cor da pele") + grade(D.PELE.map((c, i) => mini(Object.assign({}, SEM, { pele: i }), V.rosto, "Tom " + (i + 1), "pele", i, fez.pele && a.pele === i)).join("")) : ""),
        cabelo: () => lista("cabelo", V.rosto, Object.assign({ rosto: "nenhum" }, SEM)) + (a.cabelo === "careca" ? "" : cores("corCabelo", "Cor")),
        blusa: () => (a.roupa !== "nenhuma" ? `<p class="av2-nota">🧥 Você está com ${esc(limpo(D.OPC.roupa.find(x => x[0] === a.roupa)[1]).toLowerCase())} por cima. A miniatura mostra a blusa sem ela.</p>` : "") + lista("blusa", V.tronco, { roupa: "nenhuma", objeto: "nenhum" })
          + (a.blusa === "uniforme" ? "" : cores("cor1", "Cor")) + (/listras|faixa|futebol/.test(a.blusa) ? cores("cor2", "Detalhe") : "")
          + (a.blusa === "futebol" ? cores("corCalcao", "Calção") + cores("corMeiao", "Meião") + cores("corChuteira", "Chuteira") + `<label class="av2-num">Número da camisa <input type="number" id="av-num" min="0" max="99" value="${a.numero}"></label>` + tit("Modelo da camisa") + lista("estilo", V.tronco, { roupa: "nenhuma", objeto: "nenhum" }) + tit("Times prontos: toque para vestir") + grade(D.IDEIAS.map(([r, x], i) => mini(Object.assign({ roupa: "nenhuma", objeto: "nenhum" }, x, { blusa: "futebol" }), V.todo, r, "time", i)).join("")) : ""),
        calca: () => a.blusa === "futebol" ? `<p class="av2-nota">⚽ Com a camisa de futebol, o calção, o meião e a chuteira ficam na aba 👕 Blusa.</p>` : a.roupa === "macacao" ? `<p class="av2-nota">👖 O macacão já vem com a calça. Mude a cor na aba 🧥 Por cima.</p>` : lista("calca", V.pernas, a.roupa === "batina" || a.roupa === "jaleco" || a.roupa === "avental" ? { roupa: "nenhuma", objeto: "nenhum" } : { objeto: "nenhum" }) + cores("corCalca", "Cor"),
        roupa: () => lista("roupa", V.todo, { objeto: "nenhum" }) + (/terno|macacao|farda/.test(a.roupa) ? cores("corRoupa", "Cor") : ""),
        cabeca: () => { const x = a.chapeu !== "nenhum" ? a.chapeu : a.bone !== "nenhum" ? "bone:" + a.bone : "nenhum"; return grade([mini(SEM, V.cabeca, "Nada", "cabeca", "nenhum", x === "nenhum", 1), mini({ chapeu: "nenhum", bone: "frente" }, V.cabeca, "Boné", "cabeca", "bone:frente", x === "bone:frente"), mini({ chapeu: "nenhum", bone: "tras" }, V.cabeca, "Aba para trás", "cabeca", "bone:tras", x === "bone:tras")].concat(D.OPC.chapeu.slice(1).map(([v, r]) => mini({ chapeu: v, bone: "nenhum" }, V.cabeca, r, "cabeca", v, x === v))).join("")) + (/^bone/.test(x) ? cores("corBone", "Cor") : /quepe|boina/.test(x) ? cores("corRoupa", "Cor") : ""); },
        rosto: () => tit("Óculos") + lista("oculos", V.rosto, Object.assign({ rosto: "nenhum" }, SEM)) + tit("No rosto") + lista("rosto", V.rosto, Object.assign({ oculos: "nenhum" }, SEM)),
        mao: () => lista("objeto", V.mao, {}),
        prof: () => tit("Profissões: toque para vestir; depois mude o que quiser") + grade(D.PROF.map(([r, x], i) => mini(Object.assign({}, D.LIMPA, { oculos: "nenhum" }, x), V.todo, limpo(r), "prof", i)).join("")) + tit("Personagens da Escola JK") + grade(D.ESCOLA.map(([r, x], i) => mini(Object.assign({}, D.LIMPA, { oculos: "nenhum" }, x, sexo ? { tipo: sexo } : {}), V.todo, limpo(r), "escola", i)).join("")) };
      const pode = k => k === "voce" || (k === "cabelo" ? fez.tipo && fez.pele : livre());
      const R = palco(el.querySelector(".av2-palco canvas"), el.querySelector(".av2-palco"), () => aba === "cabelo" ? { a: semCabeca(a), tema: "" } : { a, tema }, { auto: true, aoAuto: v => autoTxt(v) });   // 🎅 na aba Cabelo, o chapéu e o gorro da data saem para o cabelo aparecer; voltam nas outras abas
      const bA = el.querySelector(".av2-auto"), autoTxt = v => { if (!bA) return; bA.setAttribute("aria-pressed", v); bA.textContent = v ? "Parar de girar" : "Girar sozinho"; }; autoTxt(R.S.auto); if (calmo()) bA.hidden = true;
      { const cx = el.querySelector(".av2-palco"); try { new ResizeObserver(() => fundoPronto(cx)).observe(cx); } catch (e) { fundoPronto(cx); } }
      const pinta = subir => { const y = ops.scrollTop, x = ops.querySelector(".av2-g") ? [...ops.querySelectorAll(".av2-g")].map(q => q.scrollLeft) : [];
        el.querySelectorAll("[data-aba]").forEach(b => { const k = b.dataset.aba, on = k === aba; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; b.disabled = !pode(k); }); ops.innerHTML = TELA[aba](); if (!subir) { ops.scrollTop = y; ops.querySelectorAll(".av2-g").forEach((q, i) => { q.scrollLeft = x[i] || 0; }); } else ops.scrollTop = 0;
        const tinha = !(a.chapeu === "nenhum" && a.bone === "nenhum") || (tema && tema !== "mascara" && !a.semEnfeite);
        el.querySelector(".av-proximo").innerHTML = !fez.tipo ? "👆 Comece aqui: toque em <b>Masculino</b> ou <b>Feminino</b>." : !fez.pele ? "👆 Agora escolha a <b>cor da pele</b>." : !fez.cabelo ? "👆 Agora escolha o <b>cabelo</b>. Depois abrem as roupas e tudo o mais!" : aba === "cabelo" && tinha ? "O que você usa na cabeça volta quando sair desta aba." : "";
        el.querySelector("#av-uni").disabled = !(livre() || anterior); el.querySelector("#av-ok").disabled = !livre(); R.acorda();
        const nm = ops.querySelector("#av-num"); if (nm) nm.oninput = e => { mexeu = true; a.numero = Math.max(0, Math.min(99, +e.target.value || 0)); R.acorda(); }; };
      const abrir = k => { if (!pode(k)) return; aba = k; pinta(true); const b = el.querySelector(`[data-aba="${k}"]`); if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest" }); if (k !== "prof") R.frente(); };
      const escolher = (k, v) => { mexeu = true; let volta = false; const n = /^\d+$/.test(v) ? +v : v, primeira = !livre();
        if (k === "prof" || k === "escola") { Object.assign(a, D.LIMPA, { oculos: "nenhum" }, (k === "prof" ? D.PROF : D.ESCOLA)[n][1]); if (sexo) a.tipo = sexo; volta = true; }
        else if (k === "time") { Object.assign(a, D.IDEIAS[n][1], { blusa: "futebol", roupa: "nenhuma" }); volta = true; }
        else if (k === "cabeca") { const bo = /^bone:(.+)/.exec(v); a.chapeu = bo ? "nenhum" : v; a.bone = bo ? bo[1] : "nenhum"; }
        else { a[k] = n; if (k in fez) fez[k] = true; if (k === "corCabelo") fez.cabelo = true; if (k === "blusa") { volta = true; if (n === "futebol" && a.cor1 === 10 && a.cor2 === 6) { a.cor1 = 3; a.cor2 = 10; } } if (k === "roupa" || k === "estilo" || k === "cor1" || k === "cor2") volta = k !== "cor1" && k !== "cor2"; }
        if (primeira && aba === "voce" && fez.tipo && fez.pele) { aba = "cabelo"; pinta(true); const f = ops.querySelector("button"); if (f) f.focus({ preventScroll: true }); } else { pinta(); const f = ops.querySelector(`[data-k="${k}"][data-v="${CSS.escape(String(v))}"]`); if (f) f.focus({ preventScroll: true }); }
        R.reage(volta, volta ? "heroi" : REACAO[aba] || null); };
      const sair = v => { if (acabou) return; acabou = true; clearInterval(iv); resolve(v); };
      el.addEventListener("click", e => { const t = e.target.closest("[data-aba]"), m = e.target.closest("[data-k]"), g = e.target.closest("[data-g]"); if (t) abrir(t.dataset.aba); else if (m) escolher(m.dataset.k, m.dataset.v); else if (g) R.gira(+g.dataset.g); else if (e.target.closest(".av2-auto")) R.auto(!R.S.auto); });
      el.querySelector(".av2-abas").addEventListener("keydown", e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const L = Object.keys(ABAS).filter(pode); abrir(L[(L.indexOf(aba) + n + L.length) % L.length]); el.querySelector(`[data-aba="${aba}"]`).focus(); });
      const enf = el.querySelector("#av-enf"); if (enf) { const rot = () => { enf.textContent = a.semEnfeite ? `${ac[0]} Pôr o ${ac[1]}` : `${ac[0]} Tirar o ${ac[1]}`; }; rot(); enf.onclick = () => { mexeu = true; a.semEnfeite = !a.semEnfeite; if (aba === "cabelo" && livre()) aba = "cabeca"; rot(); pinta(); R.reage(false, "uau"); }; }   // 🎅 02/12/2026: o enfeite da data é opcional
      el.querySelector("#av-ok").onclick = () => { if (livre()) sair({ avatar: a, salvo: true }); };
      el.querySelector("#av-pula").onclick = () => { if (anterior) sair({ avatar: D.norm(anterior), salvo: false }); };
      // 🏫 uniforme da escola: mantém o jeitinho do aluno (masculino/feminino, pele, cabelo, óculos) e veste o uniforme
      el.querySelector("#av-uni").onclick = () => { if (!livre() && !anterior) return; const b = anterior ? D.norm(anterior) : a; sair({ avatar: Object.assign({}, D.PADRAO, { tipo: a.tipo || b.tipo, pele: fez.pele ? a.pele : b.pele, cabelo: fez.cabelo ? a.cabelo : b.cabelo, corCabelo: fez.cabelo ? a.corCabelo : b.corCabelo, oculos: b.oculos }), salvo: true }); };
      const iv = setInterval(() => {
        const r = espera && espera.parar && espera.parar() ? 0 : Math.max(0, Math.ceil((fim - Date.now()) / 1000));
        el.querySelectorAll(".av-s").forEach(x => { x.textContent = r; }); el.querySelectorAll(".av-b").forEach(x => { x.style.width = (100 * r / segundos) + "%"; }); el.querySelectorAll(".av-tempo").forEach(x => x.classList.toggle("fim", r <= 10));
        if (r <= 0) { P.toast && P.toast(espera ? "🏁 A aula vai começar!" : "⏰ Acabou o tempo!");
          if (mexeu && livre()) sair({ avatar: a, salvo: true });   // mexeu em alguma coisa: salva do jeitinho que está
          else if (anterior) sair({ avatar: D.norm(anterior), salvo: false });   // não mexeu em nada: o da última vez
          else { const s = D.sortear(fez.tipo ? a.tipo : null); if (fez.pele) s.pele = a.pele; if (fez.cabelo) { s.cabelo = a.cabelo; s.corCabelo = a.corCabelo; } sair({ avatar: s, salvo: true }); } }
      }, 250);
      pinta(true);
    });
  }
  P.avatarTela = { editor, palco };
})();

/* 🎲 MESAS DA PRAÇA, Etapa 3 (08/12/2026): 🃏 Jogo da memória, ⚫ Damas e 🚢 Batalha naval. Plano em docs/LOBBY-MULTIJOGADOR.md
   Cada jogo traz as REGRAS (rodam no painel do professor, o "servidor": js/juntos.js) e o DESENHO (tela do aluno e projetor: js/praca.js).
   Para pôr um jogo novo de dupla, basta acrescentar um item em JG com as mesmas peças:
     mesa            = o cartão da mesa (nome, ícone, duração, filtros, como joga)
     novo(m, s)      = começa a partida (s = parte secreta, que só o servidor vê)
     jogar(m, de, mv, s) → null (jogada que não vale) | { vez, extra } (segue) | { fim: quem venceu ou null, mot }
     tempo(m, s)     = o tempo acabou: null (só passa a vez) | { fim, mot }
     acabou(m, s)    = antes de apagar a parte secreta (ex.: mostrar as frotas)
     tela / ligar / faixa / marca / info / sub / mini / estado = o que aparece para o aluno, no projetor e no painel
   ⚠️ Firestore não aceita lista dentro de lista: tabuleiro é lista simples; frota é texto ("0.1.2.3|20.28.36|…"). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const embaralhar = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zeros = n => Array(n).fill(0), outroDe = (m, id) => id === m.a ? m.b : m.a, lado = (m, id) => id === m.a ? 1 : 2, seg = n => Array.from({ length: n }, (_, i) => i);

  /* ================= 🃏 JOGO DA MEMÓRIA: a peça de um lado, o que ela faz do outro ================= */
  const PARES = {
    mouse: ["🖱️", "Mouse", "Move a setinha e clica"], teclado: ["⌨️", "Teclado", "Digita letras e números"], monitor: ["🖥️", "Monitor", "Mostra as imagens"],
    impressora: ["🖨️", "Impressora", "Passa o arquivo para o papel"], fone: ["🎧", "Fone", "Toca o som só para você"], microfone: ["🎤", "Microfone", "Capta a sua voz"],
    camera: ["📷", "Câmera", "Tira fotos"], bateria: ["🔋", "Bateria", "Guarda energia elétrica"], pasta: ["📁", "Pasta", "Organiza os arquivos"],
    lixeira: ["🗑️", "Lixeira", "Guarda o que foi excluído"], senha: ["🔒", "Senha", "Protege a sua conta"], wifi: ["📶", "Wi-Fi", "Liga à rede sem usar fio"],
    salvar: ["💾", "Salvar", "Grava o seu trabalho"], lupa: ["🔍", "Pesquisar", "Procura o que você quer"]
  };
  const MEM_VER = 3500;   // quanto tempo as duas cartas diferentes ficam à mostra
  const memoria = {
    mesa: { id: "memoria", nome: "Jogo da memória", da: "do Jogo da memória", no: "no Jogo da memória", ic: "🃏", dur: "⏳ 5 min", tipo: ["longo", "contra"],
      como: [["🃏👆", "Na sua vez, vire <b>2 cartas</b>, uma de cada vez."], ["🖱️ = 💬", "O par é a <b>peça</b> e <b>o que ela faz</b>. Ex.: 🖱️ Mouse e “Move a setinha e clica”."], ["🔁", "Achou o par? Ele é seu e você <b>joga de novo</b>. Não achou? Guarde na memória onde as cartas estão!"]] },
    sabia: "A <b>memória RAM</b> do computador guarda só o que está sendo usado agora e se esvazia quando ele é desligado. Quem guarda os seus arquivos mesmo sem energia é o <b>SSD</b> ou o <b>HD</b>.",
    novo(m, s) { const ks = embaralhar(Object.keys(PARES)).slice(0, 8); s.d = embaralhar(ks.flatMap(k => [k + ":a", k + ":b"]));
      m.tab = zeros(16); m.cart = Array(16).fill(""); m.ab = []; m.jn = 0; m.placar = { [m.a]: 0, [m.b]: 0 }; },
    jogar(m, de, mv, s) { const i = +mv; if (m.vez !== de || !Number.isInteger(i) || i < 0 || i > 15 || m.tab[i]) return null;
      if (m.ab.length === 2) m.ab = [];
      if (m.ab.some(x => x.i === i)) return null;
      m.ab = m.ab.concat({ i, c: s.d[i] }); m.jn++; m.par = null;
      if (m.ab.length === 1) return { vez: de };
      const [x, y] = m.ab, k = x.c.split(":")[0];
      if (k !== y.c.split(":")[0]) return { vez: outroDe(m, de), extra: MEM_VER };
      [x, y].forEach(z => { m.tab[z.i] = lado(m, de); m.cart[z.i] = z.c; }); m.ab = []; m.placar[de]++; m.par = { k, de };
      if (m.tab.every(Boolean)) { const A = m.placar[m.a], B = m.placar[m.b]; return { fim: A === B ? null : A > B ? m.a : m.b, mot: A === B ? "memempate" : "pares" }; }
      return { vez: de }; },
    tempo(m) { m.ab = []; return null; },
    faixa: (m) => m.ab.length === 1 ? "Agora ache o par desta carta" : "Vire uma carta",
    info: (m, id) => `Pares: <b>${m.placar[id] || 0}</b>`,
    sub: (m, eu) => `Pares: ${m.placar[eu] || 0} × ${m.placar[outroDe(m, eu)] || 0}`,
    estado: m => `pares ${m.placar[m.a]} × ${m.placar[m.b]}`,
    tela(m, u) {
      // as 2 cartas diferentes ficam viradas por 3,5 s e depois voltam sozinhas (cada tela conta o seu tempo)
      const dif = m.ab.length === 2; if (dif && u.mem.jn !== m.jn) { u.mem.jn = m.jn; u.mem.ate = Date.now() + MEM_VER; setTimeout(u.repintar, MEM_VER + 60); }
      const nova = m.ab.length && u.mem.anim !== m.jn ? m.ab[m.ab.length - 1].i : -1; u.mem.anim = m.jn;   // só a carta que acabou de virar se mexe
      const ver = !dif || Date.now() < u.mem.ate, abertas = {}; if (ver) m.ab.forEach(x => { abertas[x.i] = x.c; });
      const face = c => { const [k, f] = c.split(":"), p = PARES[k]; return f === "a" ? `<span class="mm-ic">${p[0]}</span><b>${p[1]}</b>` : `<span class="mm-tx">${p[2]}</span>`; };
      const pr = m.par && PARES[m.par.k];
      return `<div class="mm-tab">${m.tab.map((v, i) => { const c = v ? m.cart[i] : abertas[i]; return `<button type="button" class="mm-c${c ? " vir" : ""}${i === nova ? " nova" : ""}${v ? " d" + v : ""}${dif && abertas[i] ? " dif" : ""}" data-mv="${i}" ${!m.fim && m.vez === u.eu && !c ? "" : "disabled"} aria-label="carta ${i + 1}${c ? "" : ", virada para baixo"}">${c ? face(c) : `<span class="mm-v">?</span>`}</button>`; }).join("")}</div>
        <p class="mj-rec" aria-live="polite">${pr ? `✅ ${m.par.de === u.eu ? "Par seu" : "Par de " + u.esc(u.nOutro)}: ${pr[0]} <b>${pr[1]}</b> = ${pr[2].toLowerCase()}` : dif && ver ? "❌ Não é par. Guarde onde as cartas estão!" : "O par é a peça e o que ela faz."}</p>`; },
    mini: m => `<div class="mm-mini">${m.tab.map(v => `<i class="${v ? "d" + v : ""}"></i>`).join("")}</div>`
  };

  /* ================= ⚫ DAMAS (regras brasileiras, 64 casas) =================
     tab: 0 vazia · 1 pedra de a · 2 pedra de b · 3 dama de a · 4 dama de b. Quem é "a" começa embaixo (linhas 5 a 7) e sobe.
     Captura obrigatória, para a frente e para trás; se houver mais de um jeito, vale o que captura MAIS peças (lei da maioria);
     dama anda quantas casas quiser; a pedra só vira dama se PARAR na última linha; as peças capturadas saem no fim do lance. */
  const dono = v => v ? (v - 1) % 2 + 1 : 0, DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const cs = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8 ? r * 8 + c : -1;
  function saltos(t, i, v, cap) {   // capturas possíveis da peça v parada em i (cap = já capturadas neste lance)
    const r = i >> 3, c = i & 7, l = [], k = dono(v);
    DIAG.forEach(([dr, dc]) => { let n = 1, p = cs(r + dr, c + dc);
      if (v > 2) while (p >= 0 && !t[p]) { n++; p = cs(r + dr * n, c + dc * n); }
      if (p < 0 || !t[p] || dono(t[p]) === k || cap.includes(p)) return;
      for (let q = n + 1; ; q++) { const x = cs(r + dr * q, c + dc * q); if (x < 0 || t[x]) break; l.push({ para: x, come: p }); if (v <= 2) break; } });
    return l; }
  function maior(t, i, v, cap) { let mx = 0; saltos(t, i, v, cap).forEach(s => { mx = Math.max(mx, 1 + maior(t, s.para, v, cap.concat(s.come))); }); return mx; }
  function lances(m, k) {   // todas as jogadas que valem agora para o lado k: [{ de, para, come? }]
    const cap = m.cap || [], caps = [], simples = []; let mx = 0;
    seg(64).forEach(i => { const v = m.tab[i]; if (dono(v) !== k || (m.seg != null && m.seg !== i)) return;
      const t = m.tab.slice(); t[i] = 0;   // a casa de onde ela saiu fica livre durante o lance
      saltos(t, i, v, cap).forEach(s => { const n = 1 + maior(t, s.para, v, cap.concat(s.come)); mx = Math.max(mx, n); caps.push({ de: i, para: s.para, come: s.come, n }); });
      if (m.seg != null) return; const r = i >> 3, c = i & 7;
      DIAG.forEach(([dr, dc]) => { if (v <= 2 && dr !== (k === 1 ? -1 : 1)) return; for (let q = 1; ; q++) { const x = cs(r + dr * q, c + dc * q); if (x < 0 || m.tab[x]) break; simples.push({ de: i, para: x }); if (v <= 2) break; } }); });
    return caps.length ? caps.filter(x => x.n === mx) : simples; }
  function fecharLance(m, k) { m.cap.forEach(p => { m.tab[p] = 0; }); m.cap = []; const i = m.seg != null ? m.seg : m.ult; m.seg = null;
    if (i != null && m.tab[i] === k && (i >> 3) === (k === 1 ? 0 : 7)) m.tab[i] = k + 2; }
  const conta = (m, k) => m.tab.filter(v => dono(v) === k).length;
  const damas = {
    mesa: { id: "damas", nome: "Damas", da: "de Damas", no: "nas Damas", ic: "🔴👑", dur: "⏳ 10 min", tipo: ["longo", "contra"],
      como: [["↗️", "A pedra anda <b>1 casa na diagonal</b>, para a frente. Toque na sua pedra e depois na casa <b>verde</b>."], ["⚔️", "<b>Capturar é obrigatório:</b> pule por cima da pedra do colega. Se der para capturar mais, continue pulando; vale o caminho que captura <b>mais peças</b>."], ["👑", "Parou na última linha? A pedra vira <b>dama</b> e anda quantas casas quiser. Vence quem capturar todas as peças ou deixar o colega <b>sem jogada</b>."]] },
    sabia: "Em 2007, depois de 18 anos de trabalho com dezenas de <b>computadores</b>, uma equipe da Universidade de Alberta, no Canadá, provou que as damas inglesas (parecidas com as nossas) <b>terminam empatadas</b> se ninguém errar.",
    novo(m) { m.tab = seg(64).map(i => ((i >> 3) + (i & 7)) % 2 === 0 ? 0 : (i >> 3) < 3 ? 2 : (i >> 3) > 4 ? 1 : 0); m.cap = []; m.seg = null; m.quieto = 0; m.ult = null; m.deu = null; },
    jogar(m, de, mv) { if (m.vez !== de) return null; const k = lado(m, de), o = outroDe(m, de), [d, p] = String(mv).split("-").map(Number), l = lances(m, k).find(x => x.de === d && x.para === p); if (!l) return null;
      const v = m.tab[d]; m.tab[d] = 0; m.tab[p] = v; m.ult = p; m.deu = d;
      if (l.come != null) { m.cap = m.cap.concat(l.come); m.quieto = 0; m.seg = p; if (l.n > 1) return { vez: de }; }
      else m.quieto = v > 2 ? m.quieto + 1 : 0;
      fecharLance(m, k);
      if (!conta(m, 3 - k)) return { fim: de, mot: "pecas" };
      if (!lances(m, 3 - k).length) return { fim: de, mot: "preso" };
      if (m.quieto >= 20) return { fim: null, mot: "sofdamas" };
      return { vez: o }; },
    tempo(m) { const k = lado(m, m.vez), q = m.vez; if (m.seg == null) return null; fecharLance(m, k);   // parou no meio das capturas: vale o que já capturou
      if (!conta(m, 3 - k)) return { fim: q, mot: "pecas" }; if (!lances(m, 3 - k).length) return { fim: q, mot: "preso" }; return null; },
    marca: c => c === "a" ? "🔴 " : "🟡 ",
    faixa(m, eu) { const l = lances(m, lado(m, eu)); return m.seg != null ? "Continue capturando!" : l[0] && l[0].come != null ? "⚔️ Você precisa capturar" : "Toque numa pedra sua"; },
    info: (m, id) => `Peças: <b>${conta(m, lado(m, id))}</b>`,
    sub: (m, eu, g) => m.fim.mot === "pecas" ? (g ? "Você capturou todas as peças!" : "Todas as suas peças foram capturadas.") : m.fim.mot === "preso" ? (g ? "O colega ficou sem jogada!" : "Você ficou sem jogada.") : "Foram 20 jogadas seguidas só com damas, sem capturar.",
    estado: m => `${conta(m, 1)} × ${conta(m, 2)} peças`,
    tela(m, u) { const k = lado(m, u.eu), minha = !m.fim && m.vez === u.eu, ls = minha ? lances(m, k) : [], des = new Set(ls.map(x => x.de));
      if (m.seg != null && minha) u.mem.sel = m.seg; else if (des.size === 1) u.mem.sel = [...des][0]; else if (!des.has(u.mem.sel)) u.mem.sel = null;
      const sel = minha ? u.mem.sel : null, alvos = new Set(ls.filter(x => x.de === sel).map(x => x.para));
      const ordem = k === 1 ? seg(64) : seg(64).reverse();   // cada um vê as suas pedras embaixo
      return `<div class="dm-tab">${ordem.map(i => { const v = m.tab[i], esc = ((i >> 3) + (i & 7)) % 2, al = alvos.has(i), pode = des.has(i);
        if (!esc) return `<i class="dm-cl"></i>`;
        return `<button type="button" class="dm-es${al ? " alvo" : ""}${sel === i ? " sel" : ""}${m.ult === i || m.deu === i ? " ult" : ""}" data-i="${i}" ${al || pode ? "" : "disabled"} aria-label="casa ${(i >> 3) + 1}, ${(i & 7) + 1}${v ? (dono(v) === k ? ", sua " : ", do colega: ") + (v > 2 ? "dama" : "pedra") : al ? ", pode ir" : ""}">${v ? `<span class="dm-p p${dono(v)}${pode ? " pode" : ""}${(m.cap || []).includes(i) ? " cap" : ""}">${v > 2 ? "👑" : ""}</span>` : ""}</button>`; }).join("")}</div>`; },
    ligar(b, m, u) { b.querySelectorAll(".dm-es").forEach(x => x.onclick = () => { const i = +x.dataset.i;
      if (x.classList.contains("alvo")) { const s = u.mem.sel; b.querySelectorAll(".dm-es").forEach(z => { z.disabled = true; }); x.classList.add("enviando"); return u.enviar(s + "-" + i); }
      u.mem.sel = i; u.repintar(); }); },
    mini: m => `<div class="dm-mini">${m.tab.map((v, i) => `<i class="${((i >> 3) + (i & 7)) % 2 ? "e" : ""}">${v ? `<b class="p${dono(v)}${v > 2 ? " k" : ""}"></b>` : ""}</i>`).join("")}</div>`
  };

  /* ================= 🚢 BATALHA NAVAL (mar de 8 × 8, coordenadas como na planilha) =================
     Frota: 1 navio de 4, 1 de 3 e 2 de 2 casas; os navios não se encostam. A frota viaja só no pedido do próprio aluno e fica com o servidor.
     tiros[id] = os tiros que o mar de id recebeu: 0 nada · 1 água · 2 acertou · 3 navio afundado */
  const NAVIOS = [4, 3, 2, 2], COL = "ABCDEFGH", coord = i => COL[i & 7] + ((i >> 3) + 1);
  const viz = i => { const l = []; for (let r = -1; r < 2; r++) for (let c = -1; c < 2; c++) { const x = cs((i >> 3) + r, (i & 7) + c); if (x >= 0) l.push(x); } return l; };
  const lerFrota = tx => String(tx || "").split("|").map(n => n.split(".").map(Number));
  function frotaVale(tx) { if (!/^[\d.|]{10,60}$/.test(String(tx))) return false; const f = lerFrota(tx); if (f.length !== NAVIOS.length) return false; const usada = new Set();
    return f.every((n, k) => { if (n.length !== NAVIOS[k] || n.some(i => !(i >= 0 && i < 64))) return false; const p = n[1] - n[0];
      if (!(p === 8 || p === 1) || n.some((i, j) => j && i - n[j - 1] !== p) || (p === 1 && (n[0] >> 3) !== (n[n.length - 1] >> 3))) return false;
      if (n.some(i => viz(i).some(x => usada.has(x)))) return false; n.forEach(i => usada.add(i)); return true; }); }
  function sortearFrota() { for (;;) { const f = [], us = new Set(); let ok = true;
    for (const t of NAVIOS) { let n = null; for (let v = 0; v < 200 && !n; v++) { const d = Math.random() < .5, r = Math.floor(Math.random() * (d ? 8 : 9 - t)), c = Math.floor(Math.random() * (d ? 9 - t : 8)), x = seg(t).map(q => cs(r + (d ? 0 : q), c + (d ? q : 0)));
      if (!x.some(i => viz(i).some(y => us.has(y)))) n = x; } if (!n) { ok = false; break; } n.forEach(i => us.add(i)); f.push(n); }
    if (ok) return f.map(n => n.join(".")).join("|"); } }
  const mar = (cls, tiros, frota, opc) => { const nv = {}, o = opc || {};   // cada casa do navio sabe se é proa, meio ou popa, deitado (h) ou em pé (v)
    if (frota) lerFrota(frota).forEach(n => n.forEach((i, k) => { nv[i] = " nav " + (n[1] - n[0] === 1 ? "h" : "v") + (k ? k === n.length - 1 ? " popa" : "" : " proa"); }));
    return `<div class="bn-mar ${cls}"><i></i>${COL.split("").map(l => `<i class="bn-r">${l}</i>`).join("")}${seg(64).map(i => { const t = tiros[i], cl = `bn-c${nv[i] || ""}${t ? " t" + t : ""}${o.ult === i ? " ult" : ""}`, tx = t === 1 ? "•" : t === 2 ? "💥" : t === 3 ? "🔥" : "";
      return (i & 7 ? "" : `<i class="bn-r">${(i >> 3) + 1}</i>`) + (o.atira ? `<button type="button" class="${cl}" data-mv="${i}" ${t || !o.vez ? "disabled" : ""} aria-label="${coord(i)}${t === 1 ? ", água" : t ? ", navio atingido" : ""}">${tx}</button>` : `<i class="${cl}">${tx}</i>`); }).join("")}</div>`; };
  const MONTAR = 40;   // segundos para escolher a frota
  const naval = {
    mesa: { id: "naval", nome: "Batalha naval", da: "da Batalha naval", no: "na Batalha naval", ic: "🚢💥", dur: "⏳ 8 min", tipo: ["longo", "contra"],
      como: [["🚢🎲", "Sorteie a posição dos seus <b>4 navios</b> até gostar e toque em <b>Pronto</b>. O colega não vê a sua frota."], ["🎯", "Na sua vez, atire numa casa do mar do colega. Cada casa tem uma coordenada: a <b>letra da coluna</b> e o <b>número da linha</b>, como B4."], ["💥", "Acertou? <b>Atire de novo!</b> Deu água? É a vez do colega. Vence quem afundar a frota toda. Os navios nunca se encostam."]] },
    sabia: "A coordenada da Batalha naval funciona como o endereço de uma célula na <b>planilha</b>: <b>B4</b> é a coluna B, linha 4. Quem joga bem aqui já sabe achar qualquer célula!",
    novo(m, s, agora) { m.fase = "montar"; m.vez = null; m.prazo = agora + MONTAR * 1000; m.pronto = {}; m.tiros = { [m.a]: zeros(64), [m.b]: zeros(64) }; m.nav = { [m.a]: NAVIOS.length, [m.b]: NAVIOS.length }; void s; },
    jogar(m, de, mv, s) {
      if (m.fase === "montar") { if (m.pronto[de] || !frotaVale(mv)) return null; s[de] = String(mv); m.pronto[de] = 1; if (!m.pronto[outroDe(m, de)]) return { vez: null, mantem: true }; m.fase = "jogo"; return { vez: m.a }; }
      const i = +mv, o = outroDe(m, de), t = m.tiros[o]; if (m.vez !== de || !Number.isInteger(i) || i < 0 || i > 63 || t[i] || typeof mv === "string" && !/^\d+$/.test(mv)) return null;
      const n = lerFrota(s[o]).find(x => x.includes(i)); m.ultT = { de, i, r: n ? 2 : 1 };
      if (!n) { t[i] = 1; return { vez: o }; }
      t[i] = 2; if (n.every(x => t[x])) { n.forEach(x => { t[x] = 3; }); n.forEach(x => viz(x).forEach(y => { if (!t[y]) t[y] = 1; })); m.nav[o]--; m.ultT.r = 3; m.ultT.n = n.length; }   // em volta de navio afundado só tem água
      return m.nav[o] ? { vez: de } : { fim: de, mot: "frota" }; },
    tempo(m) { if (m.fase !== "montar") return null; const p = [m.a, m.b].filter(id => m.pronto[id]); return { fim: p[0] || null, mot: "atraso" }; },
    acabou(m, s) { if (s && s[m.a] && s[m.b]) m.frotas = { [m.a]: s[m.a], [m.b]: s[m.b] }; },
    minha: (m, eu) => m.fase === "montar" ? !m.pronto[eu] : m.vez === eu,
    faixaToda: (m, eu, nO) => m.fase !== "montar" ? null : m.pronto[eu] ? `⏳ Frota pronta! Esperando <b>${nO}</b> terminar…` : "🚢 <b>Escolha a posição da sua frota</b>",
    faixa: () => "Atire no mar do colega",
    info: (m, id) => `Navios: <b>${m.nav[id]}</b> de ${NAVIOS.length}`,
    sub: (m, eu, g) => m.fim.mot === "frota" ? (g ? "Você afundou a frota toda!" : "A sua frota foi afundada.") : m.fim.venc ? (g ? "O colega não escolheu a frota a tempo." : "Você não escolheu a frota a tempo.") : "Ninguém escolheu a frota a tempo.",
    estado: m => m.fase === "montar" ? "escolhendo as frotas" : `navios ${m.nav[m.a]} × ${m.nav[m.b]}`,
    chave: m => "praca:frota:" + m.id,
    tela(m, u) { const o = u.outro; let f = u.mem.frota; if (!f) { try { f = sessionStorage.getItem(naval.chave(m)); } catch (e) {} u.mem.frota = f = f || (m.fase === "montar" ? sortearFrota() : ""); try { sessionStorage.setItem(naval.chave(m), f); } catch (e) {} }
      if (m.fase === "montar") return `<div class="bn-montar">${mar("g", zeros(64), f)}<div class="bn-lado"><p><b>A sua frota:</b><br>1 navio de 4 casas, 1 de 3 e 2 de 2.</p>${m.pronto[u.eu] ? `<p class="bn-ok">✅ Frota pronta!</p>` : `<button type="button" class="btn btn-sec bn-sorteia">🎲 Sortear outra posição</button><button type="button" class="btn btn-ok bn-pronto">✔ Pronto!</button>`}<p class="bn-dica">🤫 O colega não vê onde estão os seus navios.</p></div></div>`;
      const t = m.ultT, eu = t && t.de === u.eu, rec = !t ? "🎯 Escolha uma casa e atire!" : `${eu ? "Você atirou" : u.esc(u.nOutro) + " atirou"} em <b>${coord(t.i)}</b>: ${t.r === 1 ? "🌊 água!" : t.r === 2 ? "💥 acertou!" : `🔥 afundou um navio de ${t.n} casas!`}`;
      return `<div class="bn-jogo"><div><p class="bn-t">🎯 Mar de ${u.esc(u.nOutro)}</p>${mar("g", m.tiros[o], m.frotas && m.frotas[o], { atira: true, vez: !m.fim && m.vez === u.eu, ult: eu ? t.i : -1 })}</div><div><p class="bn-t">🚢 O seu mar</p>${mar("p", m.tiros[u.eu], f, { ult: t && !eu ? t.i : -1 })}</div></div><p class="mj-rec" aria-live="polite">${rec}</p>`; },
    ligar(b, m, u) { const s = b.querySelector(".bn-sorteia"), p = b.querySelector(".bn-pronto"); if (!s) return;
      s.onclick = () => { u.mem.frota = sortearFrota(); try { sessionStorage.setItem(naval.chave(m), u.mem.frota); } catch (e) {} u.repintar(); };
      const manda = () => { if (u.mem.mandou) return; u.mem.mandou = true; u.enviar(u.mem.frota); };
      if (u.mem.mandou) { s.disabled = p.disabled = true; p.textContent = "⏳ Enviando…"; }
      p.onclick = () => { manda(); s.disabled = p.disabled = true; p.textContent = "⏳ Enviando…"; };
      // faltando 6 s, a frota que está na tela vai sozinha (ninguém perde a partida por não ter tocado em Pronto)
      if (!u.mem.auto) u.mem.auto = setTimeout(() => { if (b.isConnected) manda(); }, Math.max(0, m.prazo - P.relogio.agora() - 6000)); },
    mini: m => `<div class="bn-minis">${[m.a, m.b].map(id => `<div class="bn-mini">${m.tiros[id].map(t => `<i class="${t ? "t" + t : ""}"></i>`).join("")}</div>`).join("")}</div>`
  };

  P.mesasJogos = { memoria, damas, naval };
  P.mesasJogos._t = { lances, frotaVale, sortearFrota, PARES };   // para os testes
  Object.defineProperty(P.mesasJogos, "_t", { enumerable: false });
})();

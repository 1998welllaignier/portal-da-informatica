/* 🧍 BONECO QUE GIRA (amostra, fora do portal). Um desenho só, no traço dos personagens dos vídeos:
   desenho(avatar, {th, t, pose...}) devolve uma lista de formas; svg() faz a imagem parada; pinta() desenha num <canvas>.
   th = giro em radianos: 0 de frente, π/2 de perfil, π de costas. Cada peça tem lugar em volta do corpo, por isso aparece e some sozinha. */
const BONECO = (() => {
  const { sin, cos, PI, hypot, max, min, abs } = Math, RAD = PI / 180;
  const NAVY = "#14213d", HY = -292, R = 92;
  const PELE = ["#fde3cf", "#f6cfa8", "#e3a878", "#c98a58", "#93592b", "#5e3a1f"];
  const COR = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#0d9488", "#3b82f6", "#1e3a8a", "#a855f7", "#ec4899", "#111827", "#ffffff", "#9ca3af"];
  const CAB = ["#1c1208", "#4a2c15", "#8b5a2b", "#d9a95b", "#e5e7eb", "#b91c1c", "#7c3aed", "#2563eb"];
  /* rosto: bochecha e boca escolhidas para cada tom de pele (contraste conferido em conferir.js) */
  const BOCHECHA = ["#f58f8f", "#ee7f78", "#cf5f52", "#a84a35", "#c9714f", "#a85a3c"];
  const LABIO = ["#7a1f2b", "#7a1f2b", "#6b1a22", "#4f1116", "#2f080b", "#1c0506"];
  const n1 = v => Math.round(v * 10) / 10, clamp = (v, a, b) => max(a, min(b, v));
  const tom = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const PADRAO = { tipo: "f", pele: 4, cabelo: "cacheado", corCabelo: 0, blusa: "uniforme", cor1: 7, cor2: 2, calca: "calca", corCalca: 6, cabeca: "nenhum", corBone: 0, oculos: "nenhum", mao: "nenhum", numero: 10 };
  /* poses: [ombro, cotovelo] do braço direito e do esquerdo da tela */
  const POSES = {
    parado: t => [[.24, -.2], [.24, -.2]], tchau: t => [[2.3, .42 + .28 * sin(t * 9)], [.24, -.2]], campeao: t => [[2.55 + .1 * sin(t * 8), .3], [2.55 - .1 * sin(t * 8), .3]],
    heroi: () => [[.8, -1.95], [.8, -1.95]], uau: t => [[.46, 2.15 + .05 * sin(t * 9)], [.52, 1.95]], danca: t => [[1.5 + .9 * sin(t * 6), .5 * sin(t * 6)], [1.5 - .9 * sin(t * 6), -.5 * sin(t * 6)]] };
  const tab = (u, T) => { for (let i = 1; i < T.length; i++) if (u <= T[i][0]) { const [a, b] = T[i - 1], [c, d] = T[i], k = (u - a) / (c - a || 1), s = k * k * (3 - 2 * k); return b + (d - b) * s; } return T[T.length - 1][1]; };
  /* linha do cabelo: altura (graus) para cada lado da cabeça (0 = testa, 90 = orelha, 180 = nuca) */
  const LINHA = {
    curto: u => tab(u, [[0, 36], [50, 36], [70, 10], [84, 0], [100, -4], [120, -32], [180, -38]]) + (u < 52 ? 9 * abs(sin(u * .075 + .4)) - 4 : 0),
    longo: u => tab(u, [[0, 44], [24, 34], [60, 20], [76, -10], [100, -26], [180, -30]]),
    alto: u => tab(u, [[0, 46], [40, 44], [66, 26], [82, 2], [100, -6], [122, -32], [180, -38]]),
    preso: u => tab(u, [[0, 42], [50, 38], [74, 16], [90, 12], [108, 0], [130, -22], [180, -28]]) };
  function desenho(a0, o) {
    const a = Object.assign({}, PADRAO, a0), O = [], t = o.t || 0, th = o.th || 0, f = th - .47 * sin(th), S = sin(th), C = cos(th);
    const p = (d, fill, st, lw, al) => O.push({ d, f: fill, s: st, w: lw, a: al }), dentro = (d, fn) => { O.push({ clip: d }); fn(); O.push({ fim: 1 }); }, gira = (x, y, r, sx, sy, fn) => { O.push({ tr: [x, y, r, sx, sy] }); fn(); O.push({ fim: 1 }); };
    const el = (x, y, rx, ry) => `M${n1(x - rx)} ${n1(y)}a${n1(rx)} ${n1(ry)} 0 1 0 ${n1(2 * rx)} 0a${n1(rx)} ${n1(ry)} 0 1 0 ${n1(-2 * rx)} 0Z`;
    const poli = P => "M" + P.map(q => n1(q[0]) + " " + n1(q[1])).join("L") + "Z", lin = P => "M" + P.map(q => n1(q[0]) + " " + n1(q[1])).join("L");
    const corpo = (x, z) => [x * C + z * S, z * C - x * S];                                  // ponto do corpo (de lado, para a frente) → [x na tela, perto/longe]
    const cab = (lon, lat, r) => { const v = lon * RAD + f, k = r * cos(lat * RAD); return [k * sin(v), HY - r * sin(lat * RAD), k * cos(v), cos(v)]; };
    const memb = (P, cor, lw) => { const d = lin(P); p(d, null, NAVY, lw + 10); p(d, null, cor, lw); p(lin(P.map(q => [q[0] - lw * .2, q[1] - lw * .06])), null, "#fff", lw * .16, .2); };
    const pele = PELE[a.pele] || PELE[2], cc = CAB[a.corCabelo] || CAB[0], c1 = COR[a.cor1], c2 = COR[a.cor2], cl = COR[a.corCalca], cb = COR[a.corBone];
    const uni = a.blusa === "uniforme", fut = a.blusa === "futebol", AZ = "#1e2f6b", base = uni ? "#ffffff" : c1, manga = uni ? AZ : c1;
    const pose = (POSES[o.pose] || POSES.parado)(t), feliz = o.feliz || 0, DT = !!o.det;   // det: boneco grande, com mais detalhes
    const escuro = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 70; }, fio = escuro(cc) ? tom(cc, .2) : tom(cc, -.22), luzC = escuro(cc) ? tom(cc, .32) : tom(cc, .28), DOB = "rgba(11,22,54,.34)";

    const partes = [];                                                                       // [profundidade, desenha]
    /* pernas e tênis */
    const pernas = () => [-1, 1].map(l => ({ l, z: corpo(l * 31, 0)[1] })).sort((q, w) => q.z - w.z).forEach(({ l }) => {
      const X = corpo(l * 31, 0)[0], X2 = corpo(l * 35, 0)[0], sx = X2 + 15 * S, hw = hypot(30 * C, 42 * S);
      if (a.calca === "calca") memb([[X, 0], [X2, 142]], cl, 42);
      else { memb([[X, 0], [X2, 142]], pele, 32); if (a.calca === "bermuda") { const d = lin([[X, 0], [X + (X2 - X) * .5, 58]]); p(d, null, NAVY, 58); p(d, null, cl, 48); } }
      const d = `M${n1(sx - hw)} 168V${152}Q${n1(sx - hw)} 134 ${n1(sx)} 134Q${n1(sx + hw)} 134 ${n1(sx + hw)} 152V168Z`; p(d, "#fff", NAVY, 5);
      p(`M${n1(sx - hw + 3)} 164H${n1(sx + hw - 3)}`, null, "#e8553f", 6);
      if (DT) { if (C > -.25) { const lx = sx + 12 * S, lw = 9 * max(.35, abs(C) * .6 + .4); p(`M${n1(lx - lw)} 140L${n1(lx + lw)} 144M${n1(lx + lw)} 140L${n1(lx - lw)} 144M${n1(lx - lw)} 149H${n1(lx + lw)}`, null, "#475569", 3); } p(`M${n1(sx - hw + 5)} 157H${n1(sx + hw - 5)}`, null, "#94a3b8", 2.5);
        if (a.calca === "calca") p(`M${n1(X2 - 20)} 128Q${n1(X2)} 134 ${n1(X2 + 20)} 128M${n1(X2 - 18)} 74Q${n1(X2 - 6)} 80 ${n1(X2 + 2)} 76M${n1(X2 + 18)} 84Q${n1(X2 + 8)} 90 ${n1(X2 - 1)} 87`, null, DOB, 3.5);
        else p(`M${n1(X2 - 8)} 92Q${n1(X2)} 97 ${n1(X2 + 8)} 92`, null, tom(pele, -.35), 3); } });
    /* tronco: um cilindro oval, largo de frente e fino de perfil */
    const W = hypot(80 * C, 52 * S), kx = W / 80, T = `M${n1(-W)} 20L${n1(-W * .95)} -140Q${n1(-W)} -178 ${n1(-W * .5)} -182H${n1(W * .5)}Q${n1(W)} -178 ${n1(W * .95)} -140L${n1(W)} 20Z`;
    const cil = lon => { const v = lon * RAD + th; return [W * sin(v), cos(v)]; };
    const faixaV = (l0, l1, cor) => { const P = [], Q = []; for (let i = 0; i <= 4; i++) { const [x, z] = cil(l0 + (l1 - l0) * i / 4); if (z > -.02) P.push(x); } if (P.length > 1) p(`M${n1(P[0])} -186H${n1(P[P.length - 1])}V24H${n1(P[0])}Z`, cor); };
    const tronco = () => {
      if (a.calca === "saia") { const w = W * 1.02; p(`M${n1(-w * .9)} -4H${n1(w * .9)}L${n1(w * 1.28 + (o.lag || 0) * 12)} 74Q${n1((o.lag || 0) * 12)} 88 ${n1(-w * 1.28 + (o.lag || 0) * 12)} 74Z`, cl, NAVY, 5); [-40, -14, 14, 40].forEach(q => p(`M${n1(q * kx)} 26L${n1(q * kx * 1.35)} 74`, null, NAVY, 3, .3)); }
      else p(`M${n1(-W * .92)} -6H${n1(W * .92)}V24Q0 38 ${n1(-W * .92)} 24Z`, cl, NAVY, 5);
      p(T, base);
      dentro(T, () => {
        if (uni) { p(`M-90 -118H90V-70H-90Z`, AZ); [["#facc15", -138], ["#22c55e", -131], ["#ef4444", -124]].forEach(([c, y]) => p(`M-90 ${y}H90`, null, c, 7)); const [x, z] = cil(30); if (z > .1) { p(`M${n1(x - 17 * z)} -108H${n1(x + 17 * z)}V-82H${n1(x - 17 * z)}Z`, "#fff"); p(`M${n1(x - 11 * z)} -102H${n1(x + 11 * z)}V-88H${n1(x - 11 * z)}Z`, "#3b82f6"); } }
        if (a.blusa === "listras") for (let q = 0; q < 360; q += 40) faixaV(q - 9, q + 9, c2);
        if (fut) for (let q = 20; q < 360; q += 40) faixaV(q - 10, q + 10, c2);
        if (a.blusa === "faixa") for (const s of [0, 180]) { const A = [], B = []; for (let i = 0; i <= 10; i++) { const lon = s ? 270 - 180 * i / 10 : -90 + 180 * i / 10, [x, z] = cil(lon); if (z > -.01) { const y = -176 + 190 * i / 10; A.push([x, y - 22]); B.unshift([x, y + 22]); } } if (A.length > 1) p(poli(A.concat(B)), c2); }
        if (a.blusa === "floral") [[0, -30], [45, -120], [-45, -90], [90, -40], [-90, -150], [135, -110], [180, -50], [-135, -20], [20, -160], [160, -160], [-20, -60], [70, -160], [-70, -20]].forEach(([l, y], i) => { const [x, z] = cil(l); if (z > .15) { const c = ["#f472b6", "#facc15", "#ffffff"][i % 3]; for (let k = 0; k < 5; k++) p(el(x + 9 * z * cos(k * 1.257), y + 9 * sin(k * 1.257), 7 * z, 7), c); p(el(x, y, 5 * z, 5), "#f97316"); } });
        if (fut) for (const s of [0, 180]) { const [x, z] = cil(s); if (z > .12) O.push({ tx: String(a.numero), x: n1(x), y: -52, sx: z, tam: 78 }); }
        p(`M${n1(W * .42)} -190H${n1(W + 8)}V30H${n1(W * .56)}Q${n1(W * .3)} -80 ${n1(W * .42)} -190Z`, "#0b1636", null, 0, .17);
        p(`M${n1(-W * .72)} -160L${n1(-W * .74)} 0`, null, "#fff", 9, .28);
        if (DT) { const claro = base === "#ffffff" || base === "#facc15" ? "rgba(11,22,54,.26)" : DOB, bal = (o.lag || 0) * 9;
          p(`M${n1(-W)} -112Q${n1(-W * .72)} -104 ${n1(-W * .5)} -88M${n1(W)} -108Q${n1(W * .74)} -100 ${n1(W * .56)} -80M${n1(-W)} -34Q${n1(-W * .6)} -22 ${n1(-W * .3 + bal)} -28M${n1(W)} -44Q${n1(W * .66)} -30 ${n1(W * .34 + bal)} -34M${n1(-W * .2 + bal)} -8Q${n1(W * .1)} -2 ${n1(W * .36 + bal)} -10`, null, claro, 3.6);
          let cst = ""; for (let x = -W + 4; x < W - 6; x += 12) cst += `M${n1(x)} 7h6`; p(cst, null, base === "#ffffff" ? "#94a3b8" : tom(base, -.35), 2.6);
          if (/lisa|polo/.test(a.blusa)) { const [x, z] = cil(30); if (z > .15) { p(`M${n1(x - 17 * z)} -112H${n1(x + 17 * z)}V-84Q${n1(x)} -74 ${n1(x - 17 * z)} -84Z`, tom(base, -.09), tom(base, -.38), 3); p(`M${n1(x - 13 * z)} -106H${n1(x + 13 * z)}`, null, tom(base, -.38), 2); } } }
      });
      /* gola */
      if (C > .08) { const g = a.blusa === "regata" ? 1.35 : 1, x0 = cil(0)[0] * .5, h = 27 * g * max(C, .35); p(`M${n1(x0 - h)} -183L${n1(x0 + W * .28 * S)} ${-150 + (g > 1 ? 14 : 0)}L${n1(x0 + h)} -183Z`, pele, NAVY, 4.5); if (uni || a.blusa === "polo" || fut) dentro(T, () => p(`M${n1(x0 - h - 6)} -183L${n1(x0 + W * .28 * S)} -145L${n1(x0 + h + 6)} -183`, null, uni ? AZ : fut ? c2 : tom(c1 === "#ffffff" ? "#cbd5e1" : c1, -.3), 9)); }
      else p(`M${n1(-W * .4)} -181Q0 -170 ${n1(W * .4)} -181`, null, uni ? AZ : tom(base, -.2), 9);
      p(T, null, NAVY, 5);
    };
    /* braços: ombro, cotovelo e mão no espaço, por isso giram junto */
    const braco = l => { const [b1, b2] = pose[l > 0 ? 0 : 1], L = 84, x0 = l * 78, y0 = -160, x1 = x0 + l * sin(b1) * L, y1 = y0 + cos(b1) * L, x2 = x1 + l * sin(b1 + b2) * L, y2 = y1 + cos(b1 + b2) * L, fz = o.pose === "danca" ? 10 : 0;
      const A = [corpo(x0, 0), corpo(x1, 8 + fz), corpo(x2, 22 + fz)], z = (A[0][1] * 2 + A[1][1]) / 3;
      return { z, alto: b1 > 1.2, f: () => { memb([[A[1][0], y1], [A[2][0], y2]], pele, 30); const m = [A[2][0], y2];
        if (a.blusa === "regata") memb([[A[0][0], y0], [A[1][0], y1]], pele, 32); else { memb([[A[0][0], y0], [A[1][0], y1]], manga, 42);
          if (DT) { const dx = A[1][0] - A[0][0], dy = y1 - y0, m = hypot(dx, dy) || 1, nx = -dy / m * 20, ny = dx / m * 20, q = k => [A[0][0] + dx * k, y0 + dy * k], u = q(1.06), v = q(.6), cm = manga === "#ffffff" ? "#94a3b8" : tom(manga, -.4);
            p(`M${n1(u[0] - nx)} ${n1(u[1] - ny)}L${n1(u[0] + nx)} ${n1(u[1] + ny)}`, null, cm, 3.4); p(`M${n1(v[0] + nx)} ${n1(v[1] + ny)}Q${n1(v[0] + dx * .1)} ${n1(v[1] + dy * .1)} ${n1(v[0] - nx * .2)} ${n1(v[1] - ny * .2)}`, null, DOB, 3.2); } }
        if (l > 0 && a.mao !== "nenhum") objeto(m[0], m[1]); if (DT) mao(m[0], m[1], Math.atan2(y2 - y1, A[2][0] - A[1][0]), l * (C < 0 ? -1 : 1), b1 > 1.2 && a.mao === "nenhum"); else p(el(m[0], m[1], 21, 21), pele, NAVY, 4.5); } }; };
    const mao = (x, y, an, lado, aberta) => { const F = [], ab = aberta ? .36 : .23, cp = aberta ? 34 : 33; for (let i = 0; i < 4; i++) { const q = an + (i - 1.5) * ab, r = cp - abs(i - 1.4) * 4; F.push([[x + cos(q) * 6, y + sin(q) * 6], [x + cos(q) * r, y + sin(q) * r]]); }
      const pg = an + lado * (aberta ? 1.2 : 1.02), tr = aberta ? 27 : 25; F.push([[x, y], [x + cos(pg) * tr, y + sin(pg) * tr]]);
      p(F.map(lin).join(""), null, NAVY, 20); p(el(x, y, 16, 16), pele, NAVY, 9); p(F.slice(0, 4).map(lin).join(""), null, pele, 11);
      const sp = []; for (let i = 0; i < 3; i++) { const q = an + (i - 1) * ab; sp.push([[x + cos(q) * 16, y + sin(q) * 16], [x + cos(q) * (cp - 4), y + sin(q) * (cp - 4)]]); } p(sp.map(lin).join(""), null, tom(pele, -.42), 2.6);
      p(lin(F[4]), null, pele, 12); p(el(x, y, 15, 15), pele); p(el(x - 4, y - 6, 6, 4), "#fff", null, 0, .16); };
    const objeto = (x, y) => { if (a.mao === "bola") { p(el(x + 4, y + 26, 34, 34), "#fff", NAVY, 5); p(poli([0, 1, 2, 3, 4].map(i => [x + 4 + 13 * sin(i * 1.257 + th), y + 26 - 13 * cos(i * 1.257 + th)])), NAVY); }
      if (a.mao === "livro") { const w = max(9, 34 * abs(C) + 6); p(`M${n1(x - w)} ${n1(y - 30)}H${n1(x + w)}V${n1(y + 44)}H${n1(x - w)}Z`, "#e8553f", NAVY, 5); p(`M${n1(x - w * .5)} ${n1(y - 14)}H${n1(x + w * .5)}`, null, "#fff", 6); }
      if (a.mao === "microfone") { p(`M${n1(x)} ${n1(y + 30)}V${n1(y - 26)}`, null, NAVY, 18); p(`M${n1(x)} ${n1(y + 28)}V${n1(y - 26)}`, null, "#475569", 10); p(el(x, y - 40, 19, 19), "#cbd5e1", NAVY, 5); } };
    /* cabeça */
    const chapeu = a.cabeca !== "nenhum" && a.cabeca !== "fone" && a.cabeca !== "coroa";
    const calota = (h, r, sob) => { const P = []; for (let v = -90; v <= 90; v += 6) { let lon = v - f / RAD; lon = ((lon + 180) % 360 + 360) % 360 - 180; const lat = h(abs(lon), lon) * RAD; P.push([r * cos(lat) * sin(v * RAD), HY - r * sin(lat)]); }
      const l0 = Math.atan2(HY - P[P.length - 1][1], P[P.length - 1][0]), l1 = Math.atan2(HY - P[0][1], P[0][0]), fimA = l1 < 0 ? l1 + 2 * PI : l1; for (let i = 0; i <= 18; i++) { const k = l0 + (fimA - l0) * i / 18; P.push([(r + (sob || 0) * sin(k)) * cos(k), HY - (r + (sob || 0) * max(0, sin(k))) * sin(k)]); } return poli(P); };
    const bolas = L => L.map(([lon, lat, dist, r]) => { const q = cab(lon, lat, dist); return { z: q[2], d: el(q[0], q[1], r, r), c: [q[0], q[1], r, lon] }; });
    const pontas = L => L.map(([lon, lat, comp, larg]) => { const q = cab(lon, lat, 90), e = cab(lon, lat, 90 + comp), dx = e[0] - q[0], dy = e[1] - q[1], m = hypot(dx, dy) || 1, nx = -dy / m * larg, ny = dx / m * larg, tx = e[0], ty = e[1] - (m < 20 ? 0 : 6);
      return { z: q[2], d: `M${n1(q[0] - nx)} ${n1(q[1] - ny)}Q${n1(q[0] - nx * .7 + dx * .5)} ${n1(q[1] - ny * .7 + dy * .5)} ${n1(tx)} ${n1(ty)}Q${n1(q[0] + nx * .7 + dx * .5)} ${n1(q[1] + ny * .7 + dy * .5)} ${n1(q[0] + nx)} ${n1(q[1] + ny)}Z` }; });
    const lag = o.lag || 0;
    const lencol = (frente, y1) => { const L = []; let q = null; for (let l = 74; l <= 286; l += 4) { const v = l * RAD + f, x = 104 * sin(v), z = 92 * cos(v); if (frente ? z > 0 : z <= 0) { if (!q) L.push(q = [x, x]); q[0] = min(q[0], x); q[1] = max(q[1], x); } else q = null; } return L.filter(q => q[1] - q[0] > (frente ? 12 : 8)).map(([x0, x1]) => mecha(x0, x1, y1)); };
    const mecha = (x0, x1, y1) => { const m = (x0 + x1) / 2, h = (x1 - x0) / 2, b = lag * 30, e = x => m + (x - m) * 1.08 + b; return `M${n1(x0)} ${HY - 6}C${n1(x0 - 4)} -230 ${n1(e(x0))} -190 ${n1(e(x0))} ${y1 - 8}Q${n1(e(m - h * .5))} ${y1 + 16} ${n1(e(m))} ${y1 - 2}Q${n1(e(m + h * .5))} ${y1 + 16} ${n1(e(x1))} ${y1 - 8}C${n1(e(x1))} -190 ${n1(x1 + 4)} -230 ${n1(x1)} ${HY - 6}Z`; };
    const cabelo = { atras: [], frente: [], linha: null, r: 97, sob: 0 }, H = a.cabelo;
    const cachos = [], trc = []; const poe = L => L.forEach(q => { (q.z < -4 ? cabelo.atras : cabelo.frente).push(q.c ? { b: 1, d: q.d, g: el(q.c[0], q.c[1], q.c[2] + 5, q.c[2] + 5) } : q.d); if (DT && q.c && q.z >= -4 && H !== "moicano") cachos.push(q.c); });
    if (H !== "careca" && H !== "moicano") { cabelo.linha = H === "longo" ? LINHA.longo : H === "topete" ? LINHA.alto : H === "coque" || H === "trancas" ? LINHA.preso : LINHA.curto; if (H === "topete") cabelo.sob = 16; }
    if (!chapeu) {
      if (H === "espetado") { poe(pontas([[0, 46, 34, 20], [40, 44, 36, 20], [-40, 44, 36, 20], [0, 88, 48, 26], [30, 66, 46, 24], [-30, 66, 46, 24], [90, 40, 40, 24], [-90, 40, 40, 24], [90, 66, 46, 24], [-90, 66, 46, 24], [135, 44, 40, 24], [-135, 44, 40, 24], [180, 40, 40, 24], [180, 66, 46, 24], [150, 8, 30, 22], [-150, 8, 30, 22], [180, -10, 26, 20]])); }
      if (H === "moicano") {   // a raiz segue o alto da cabeça, da testa à nuca; cada ponta nasce dessa faixa
        const faixa = [], q0 = (g, dx, r) => { const y = sin(g * RAD) * r, z = cos(g * RAD) * r; return [dx * cos(f) + z * sin(f), HY - y, z * cos(f) - dx * sin(f)]; };
        for (let g = 46; g <= 192; g += 9) { const q = q0(g, 0, 88); faixa.push({ z: q[2], d: el(q[0], q[1], 15, 15), c: [q[0], q[1], 15, g] }); } poe(faixa);
        poe([[50, 44], [66, 58], [84, 66], [102, 66], [120, 60], [138, 52], [156, 44], [174, 36], [190, 28]].map(([g, c]) => { const a1 = q0(g - 11, 0, 88), a2 = q0(g + 11, 0, 88), e = q0(g + 5, 0, 88 + c), l1 = q0(g, -11, 88), l2 = q0(g, 11, 88), P = [a1, l1, a2, l2, e], m = [P.reduce((u, x) => u + x[0], 0) / 5, P.reduce((u, x) => u + x[1], 0) / 5];
          /* contorno convexo da base com a ponta: tem corpo de frente, de lado e de costas */ const L = P.slice().sort((x, y) => x[0] - y[0] || x[1] - y[1]), cr = (o1, x, y) => (x[0] - o1[0]) * (y[1] - o1[1]) - (x[1] - o1[1]) * (y[0] - o1[0]), casco = K => { const r = []; K.forEach(x => { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], x) <= 0) r.pop(); r.push(x); }); r.pop(); return r; };
          return { z: a1[2] * .5 + a2[2] * .5 + 1, d: poli(casco(L).concat(casco(L.slice().reverse()))) }; })); }
      if (H === "coque") poe(bolas([[180, 74, 122, 36]]));
    }
    if (H === "cacheado") { const L = []; [[34, 8], [58, 7], [84, 1]].forEach(([lat, n]) => { for (let i = 0; i < n; i++) { const lon = i * 360 / n + (lat === 58 ? 26 : 0); if (!(chapeu && lat > 40)) L.push([lon, lat - (abs(lon - 180) < 100 && lat === 34 ? 12 : 0), 90, 27]); } }); [110, 150, 180, 210, 250].forEach(l => L.push([l, -12, 88, 25])); poe(bolas(L)); }
    if (H === "black") { const L = []; for (let l = -75; l <= 75; l += 15) L.push([l, 42 - abs(l) * abs(l) / 330, 88, 15 + (l / 15 & 1) * 2]); for (let i = 0; i < 12; i++) L.push([i * 30, i < 3 || i > 9 ? 44 : 14, 104, 38]); for (let i = 0; i < 9; i++) if (!chapeu) L.push([i * 40, 50, 110, 40]); [90, 120, 150, 180, 210, 240, 270].forEach(l => L.push([l, -14, 98, 32])); if (!chapeu) L.push([0, 90, 106, 46]); poe(bolas(L)); }
    if (H === "trancas") [[100, 1], [-100, -1]].forEach(([lon, l]) => { const q = cab(lon, -20, 98), L = []; for (let i = 0; i < 5; i++) L.push({ z: q[2], d: el(q[0] + lag * i * i * 2.2 + (abs(cos(f)) * l * 4), HY + 40 + i * 25, 16 - i * .8, 16) }); L.nos = L.map(x => 0); if (DT && q[2] > -30) for (let i = 0; i < 5; i++) { const x = q[0] + lag * i * i * 2.2 + (abs(cos(f)) * l * 4), y = HY + 40 + i * 25; trc.push(`M${n1(x - 11)} ${n1(y - 7)}Q${n1(x)} ${n1(y + 3)} ${n1(x)} ${n1(y + 9)}M${n1(x + 11)} ${n1(y - 7)}Q${n1(x + 1)} ${n1(y + 3)} ${n1(x)} ${n1(y + 9)}`); } L.fim = [q[0] + lag * 40 + abs(cos(f)) * l * 4, HY + 164, q[2]]; poe(L); cabelo["lac" + l] = L.fim; });
    const juntos = (L, cor) => { if (!L.length) return; const bo = L.filter(q => q.b), ou = L.filter(q => !q.b);   // bolas: círculo maior por baixo em vez de contorno (bem mais leve)
      if (bo.length) p(bo.map(q => q.g).join(""), NAVY); if (ou.length) p(ou.join(""), null, NAVY, 10); if (bo.length) p(bo.map(q => q.d).join(""), cor); ou.forEach(d => p(d, cor)); };
    const orelhas = z => [-1, 1].forEach(l => { const q = cab(l * 92, -4, 92); if ((q[2] > 6) === z) { p(el(q[0], q[1], z ? 15 : 14, 19), pele, NAVY, 5); if (z) p(`M${n1(q[0] + 4)} ${n1(q[1] - 8)}Q${n1(q[0] - 9)} ${n1(q[1])} ${n1(q[0] + 3)} ${n1(q[1] + 8)}`, null, tom(pele, -.35), 4); } });
    /* fios, cachos e tranças: só no boneco grande */
    const fios = () => { let d = "", lz = "";
      if (cabelo.linha && !chapeu && !/cacheado|black/.test(H)) for (let lon = -180; lon < 180; lon += 15) { const v = lon * RAD + f; if (cos(v) < .16) continue; const h = cabelo.linha(abs(lon)), P = [], fim = H === "coque" ? 74 : 80; for (let k = 0; k <= 4; k++) { const la = h + 4 + (fim - h - 4) * k / 4 - (lon % 30 ? 8 * k / 4 : 0), q = cab(lon + 5 * sin(k * 1.3 + lon), la, 97 + cabelo.sob * sin(la * RAD)); P.push(q); } d += lin(P); }
      if (H === "longo") for (let lon = 84; lon <= 276; lon += 14) { const v = lon * RAD + f; if (cos(v) < .1) continue; const x = 104 * sin(v), b = lag * 30; d += `M${n1(x * .96)} ${HY + 26}C${n1(x)} -230 ${n1(x * 1.06 + b)} -190 ${n1(x * 1.05 + b)} ${-128 - (lon % 28 ? 12 : 0)}`; }
      if (H === "espetado" || H === "moicano") { const ps = H === "moicano" ? [[0, 58, 34], [0, 74, 44], [180, 84, 48], [180, 66, 46], [180, 48, 40], [180, 30, 32], [180, 12, 24]] : [[0, 50, 22], [35, 48, 24], [-35, 48, 24], [90, 44, 28], [-90, 44, 28], [180, 44, 28], [135, 46, 26], [-135, 46, 26], [30, 68, 34], [-30, 68, 34]]; ps.forEach(([l, la, c]) => { const q = cab(l, la, 92), e = cab(l, la, 92 + c); if (q[3] > .1 || la > 60) lz += `M${n1(q[0])} ${n1(q[1])}L${n1(e[0])} ${n1(e[1])}`; }); }
      const arco = (x, y, r0, r1, q0, q1, n) => { let u = ""; const st = (q1 - q0) / n; for (let k = 0; k < n; k++) { const a0 = q0 + st * k, a1 = a0 + st, am = a0 + st / 2, ra = r0 + (r1 - r0) * k / n, rb = r0 + (r1 - r0) * (k + 1) / n, rm = (ra + rb) / 2 / cos(st / 2); u += (k ? "" : `M${n1(x + cos(a0) * ra)} ${n1(y + sin(a0) * ra)}`) + `Q${n1(x + cos(am) * rm)} ${n1(y + sin(am) * rm)} ${n1(x + cos(a1) * rb)} ${n1(y + sin(a1) * rb)}`; } return u; };
      cachos.forEach(([x, y, r, l], i) => { if (r < 16) return; const g = (i * 47 + l) * RAD, m = r > 20 ? arco(x, y, r * .62, r * .3, g, g + 4.7, 4) : arco(x, y, r * .72, r * .4, g, g + 3.6, 3); if (i % 2) d += m; else lz += m; if (i % 3 !== 1 && r > 20) d += arco(x, y, r * .84, r * .84, g + 2.6, g + 4.6, 2); });
      if (trc.length) p(trc.join(""), null, fio, 3.4); if (d) p(d, null, fio, 2.8); if (lz) p(lz, null, luzC, 3); };
    const cabecaAtras = () => {
      if (H === "longo") { lencol(false, -112).forEach(d => { p(d, null, NAVY, 10); p(d, tom(cc, -.18)); }); }
      juntos(cabelo.atras, tom(cc, -.18)); };
    const cabeca = () => gira(0, -205, (o.incl || 0), 1, 1, () => {
      p(`M-20 -216H20V-180Q0 -170 -20 -180Z`, tom(pele, -.16));
      if (a.cabeca === "bone" || a.cabeca === "tras") aba(false); if (a.cabeca === "gorro") pompom(false);
      orelhas(false);
      const nz = cab(0, -12, 96), narizF = nz[3] > -.2 && abs(sin(f)) > .45; if (narizF) p(el(nz[0], nz[1], 13, 11), pele, NAVY, 5);
      const cr = el(0, HY, R, R); p(cr, pele, NAVY, 5); if (narizF) p(el(nz[0] - 2 * Math.sign(nz[0]), nz[1], 11, 8.5), pele);
      dentro(cr, () => { O.push({ d: `M-120 -420H120V-180H-120Z` + el(-20, HY - 14, 101, 101), f: "#0b1636", a: .15, eo: 1 }); p(el(-40, HY - 38, 26, 16), "#fff", null, 0, .16);
        if (DT && cabelo.linha) { const h = cabelo.linha || LINHA.curto; p(calota(u => h(u) - 8, 93, 0), "#0b1636", null, 0, .2); if (H === "longo" || H === "black") p(el(0, HY + 88, 60, 16), "#0b1636", null, 0, .1); }
        rosto(); });
      if (H === "longo") { lencol(true, -112).forEach(d => { p(d, null, NAVY, 10); p(d, cc); }); if (cos(f) < 0) p(`M${n1(-60 + 40 * -S)} -250Q${n1(-62 + 40 * -S)} -190 ${n1(-56 + 40 * -S)} -140`, null, "#fff", 6, .16); }
      const L = cabelo.frente.slice(); if (cabelo.linha) L.push(calota(cabelo.linha, cabelo.r, cabelo.sob)); juntos(L, cc);
      if (L.length && !chapeu && H !== "moicano") { if (!(DT && /cacheado|black/.test(H))) p(lin([-62, -50, -38, -26].map(v => [84 * cos(56 * RAD) * sin(v * RAD) * 1.5, HY - (84 + cabelo.sob) * sin(56 * RAD) - 3 * cos(v * RAD)])), null, "#fff", 9, a.corCabelo === 4 ? .7 : .3); if (H === "topete") [-.5, 0, .5].forEach(k => p(`M${n1(k * 70 + 30 * sin(f))} ${n1(HY - 60)}Q${n1(k * 60)} ${n1(HY - 90)} ${n1(k * 50 - 36 * sin(f))} ${n1(HY - 98)}`, null, tom(cc, .25), 4, .7)); }
      if (DT) fios(); if (H === "trancas") [1, -1].forEach(l => { const q = cabelo["lac" + l]; if (q[2] > -4 || C > 0) p(el(q[0], q[1], 11, 9), c2, NAVY, 4.5); });
      if (H !== "longo" && !(H === "black") && !(H === "cacheado")) orelhas(true);
      oculos(); topo();
    });
    const rosto = () => {
      const ox = clamp((o.ox || 0) * 8, -8, 8), oy = clamp((o.oy || 0) * 6, -6, 6), pis = o.olho == null ? 1 : o.olho;
      [-1, 1].forEach(l => { const q = cab(l * 39, -22, R); if (q[3] > .06) p(el(q[0], q[1], 17 * q[3], 11), BOCHECHA[a.pele], null, 0, .8); });
      [-1, 1].forEach(l => { const q = cab(l * 21.7, 1, R), c = q[3]; if (c < .1) return; const rx = 21 * c, ry = 25, x = q[0], y = q[1];
        if (feliz > .5) { p(`M${n1(x - 17 * c)} ${n1(y + 6)}Q${n1(x)} ${n1(y - 22)} ${n1(x + 17 * c)} ${n1(y + 6)}`, null, a.pele > 4 ? "#0c0402" : NAVY, 8); }
        else { const e = el(x, y, rx, max(1.6, ry * pis)); p(e, "#fff", NAVY, 4.5); if (pis > .25) dentro(e, () => { p(el(x + ox * c, y + oy, 14 * c, 14.5), "#6b3f1d"); p(el(x + ox * c, y + oy, 9.5 * c, 10), "#120a06"); if (DT) { p(`M${n1(x + (ox - 10) * c)} ${n1(y + oy + 5)}Q${n1(x + ox * c)} ${n1(y + oy + 15)} ${n1(x + (ox + 10) * c)} ${n1(y + oy + 5)}`, null, "#c98a4b", 4, .8); p(el(x + (ox - 5) * c, y + oy + 6, 2.4 * c, 2.6), "#fff", null, 0, .85); } p(el(x + (ox + 5) * c, y + oy - 6, (DT ? 5.2 : 4.4) * c, DT ? 5.6 : 4.6), "#fff"); if (DT) p(`M${n1(x - rx)} ${n1(y - ry * pis)}H${n1(x + rx)}V${n1(y - ry * pis * .52)}Q${n1(x)} ${n1(y - ry * pis * .82)} ${n1(x - rx)} ${n1(y - ry * pis * .52)}Z`, "#0b1636", null, 0, .16); });
          if (a.tipo === "f") p(`M${n1(x + l * 17 * c)} ${n1(y - 15 * pis)}l${n1(l * 10 * c)} -8M${n1(x + l * 20 * c)} ${n1(y - 7 * pis)}l${n1(l * 10 * c)} -4`, null, NAVY, 4.5); }
        const sb = -37 - 6 * feliz, sc = a.corCabelo > 2 ? tom(cc, -.45) : a.pele > 3 ? "#120804" : tom(cc, -.1); p(`M${n1(x - 17 * c)} ${n1(y + sb + 3)}Q${n1(x)} ${n1(y + sb - 6)} ${n1(x + 17 * c)} ${n1(y + sb + 2)}`, null, sc, 7.5); });
      const nq = cab(0, -14, R); if (nq[3] > .3) p(`M${n1(nq[0] - 7 * nq[3])} ${n1(nq[1] - 2)}Q${n1(nq[0])} ${n1(nq[1] + 7)} ${n1(nq[0] + 7 * nq[3])} ${n1(nq[1] - 2)}`, null, tom(pele, a.pele > 3 ? -.5 : -.32), 4.5);
      const m = cab(0, -31, R), c = m[3]; if (c > .1) { const w = 27 * c, h = 20 + 12 * feliz, x = m[0], y = m[1] - 3, d = `M${n1(x - w)} ${n1(y)}Q${n1(x)} ${n1(y + 5)} ${n1(x + w)} ${n1(y)}Q${n1(x + w * .75)} ${n1(y + h)} ${n1(x)} ${n1(y + h)}Q${n1(x - w * .75)} ${n1(y + h)} ${n1(x - w)} ${n1(y)}Z`;
        p(d, LABIO[a.pele], LABIO[a.pele], 5); dentro(d, () => { p(el(x, y + h + 1, w * .6, 9), "#ff8b9d"); p(`M${n1(x - w)} ${n1(y - 3)}H${n1(x + w)}V${n1(y + 9)}H${n1(x - w)}Z`, "#fff"); }); } };
    const oculos = () => { if (a.oculos === "nenhum") return; const esc = a.oculos === "escuro", q2 = a.oculos === "quadrado", cor = "#111827";
      [-1, 1].forEach(l => { const q = cab(l * 21.7, 1, 95), c = q[3], or = cab(l * 90, 4, 95), bd = cab(l * 42, 3, 97); if (or[3] > -.35 && bd[3] > .05) p(lin([[bd[0], bd[1]], [or[0], or[1]]]), null, cor, 6); if (c < .12) return; const rx = 29 * c, d = q2 ? `M${n1(q[0] - rx)} ${n1(q[1] - 24)}H${n1(q[0] + rx)}V${n1(q[1] + 24)}H${n1(q[0] - rx)}Z` : el(q[0], q[1], rx, 28); p(d, esc ? "#0f172a" : "#dbeafe", null, 0, esc ? .92 : .25); p(d, null, cor, 6.5); if (esc) p(`M${n1(q[0] - rx * .5)} ${n1(q[1] - 12)}L${n1(q[0] - rx * .1)} ${n1(q[1] - 16)}`, null, "#fff", 5, .7); }); const b = cab(0, 5, 96); if (b[3] > .3) p(`M${n1(b[0] - 7 * b[3])} ${n1(b[1])}H${n1(b[0] + 7 * b[3])}`, null, cor, 6.5); };
    const aba = fr => { const q = cab(a.cabeca === "tras" ? 180 : 0, 18, 104); if ((q[2] > 0) !== fr) return; const v = f + (a.cabeca === "tras" ? PI : 0), hw = hypot(66 * cos(v), 44 * sin(v)); p(el(q[0] + 20 * sin(v), q[1] + 2, hw, 13), tom(cb, -.18), NAVY, 5); };
    const pompom = fr => { const q = cab(100, 34, 128); if ((q[2] > 0) !== fr) return; const d = `M${n1(-30 * cos(f))} ${HY - 108}Q${n1(q[0] * .7)} ${HY - 140} ${n1(q[0] + 10)} ${n1(q[1])}L${n1(q[0] * .72)} ${n1(q[1] + 10)}Z`; p(d, "#dc2626", NAVY, 5); p(el(q[0] + 2 + lag * 14, q[1] + 6, 20, 20), "#fff", NAVY, 5); };
    const topo = () => {
      if (a.cabeca === "bone" || a.cabeca === "tras") { p(calota(() => 20, 103, 6), cb, NAVY, 5); p(`M${n1(-60)} ${HY - 62}Q-44 ${HY - 92} -14 ${HY - 98}`, null, "#fff", 8, .3); [0, 90, 180, 270].forEach(l => { const A = []; for (let k = 24; k <= 88; k += 16) { const q = cab(l + 45, k, 105); if (q[3] > .05) A.push(q); } if (A.length > 2) p(lin(A), null, tom(cb, -.3), 3.5); }); p(el(0, HY - 109, 11, 6), tom(cb, -.18), NAVY, 4); aba(true); }
      if (a.cabeca === "gorro") { p(calota(() => 24, 101, 14), "#dc2626", NAVY, 5); const A = [], B = []; for (let v = -90; v <= 90; v += 15) { A.push([108 * cos(20 * RAD) * sin(v * RAD), HY - 108 * sin(18 * RAD) + 3 * sin(v)]); B.unshift([106 * cos(34 * RAD) * sin(v * RAD) * 1.08, HY - 106 * sin(38 * RAD)]); } p(poli(A.concat(B)), "#fff", NAVY, 5); pompom(true); }
      if (a.cabeca === "coroa") { const P = [], Y = y => HY - 88 - y; for (let v = -90; v <= 90; v += 15) P.push([62 * sin(v * RAD), Y(0) + 9 * cos(v * RAD)]); for (let i = 0; i <= 8; i++) { const v = 90 - i * 22.5; P.push([64 * sin(v * RAD), Y(i % 2 ? 26 : 52) + 4 * cos(v * RAD)]); } p(poli(P), "#facc15", NAVY, 5); [0, 72, 144, 216, 288].forEach((l, i) => { const v = l * RAD + th; if (cos(v) > .1) p(el(60 * sin(v), Y(12) + 8 * cos(v), 7 * cos(v), 7), ["#ef4444", "#3b82f6", "#22c55e", "#ec4899", "#a855f7"][i], NAVY, 3); }); }
      if (a.cabeca === "fone") { const k = max(.2, abs(cos(f))); p(`M${n1(-100 * k)} ${HY - 10}C${n1(-104 * k)} ${HY - 144} ${n1(104 * k)} ${HY - 144} ${n1(100 * k)} ${HY - 10}`, null, NAVY, 22); p(`M${n1(-100 * k)} ${HY - 10}C${n1(-104 * k)} ${HY - 144} ${n1(104 * k)} ${HY - 144} ${n1(100 * k)} ${HY - 10}`, null, "#7c5cf0", 12); [-1, 1].forEach(l => { const q = cab(l * 90, 0, 100); if (q[2] > -30) p(el(q[0], q[1] + 4, 16 + 14 * max(0, q[3]), 30), "#7c5cf0", NAVY, 5); }); } };

    /* monta na ordem: de trás para a frente */
    const B = [braco(-1), braco(1)];
    if (o.pedestal) pedestal(); if (o.soBase) return O;
    gira(0, 170 + (o.dy || 0), o.rot || 0, o.sx || 1, o.sy || 1, () => gira(0, -170, 0, 1, 1, () => {
      cabecaAtras(); B.filter(b => b.z < -14).forEach(b => b.f()); pernas(); tronco();
      const costas = C < 0; B.filter(b => b.z >= -14 && costas && !b.alto).forEach(b => b.f()); if (H === "trancas" && a.cabelo) { /* tranças ficam por cima da roupa */ }
      cabeca(); B.filter(b => b.z >= -14 && !(costas && !b.alto)).forEach(b => b.f()); }));
    function pedestal() { const y = 186, lz = o.luz || "#ffd54a"; if (!o.semBase) { p(`M-168 ${y}V${y + 34}A168 34 0 0 0 168 ${y + 34}V${y}Z`, "#3b2a8c", NAVY, 6); p(el(0, y, 168, 34), "#6d56d8", NAVY, 6); p(el(0, y - 3, 138, 25), "#8b78ee"); } if (o.soBase) return;
      let rs = ""; for (let i = 0; i < 12; i++) { const v = i * PI / 6 + th; rs += lin([[96 * sin(v), y - 3 + 17 * cos(v)], [130 * sin(v), y - 3 + 23 * cos(v)]]); if (cos(v) > .05) p(el(164 * sin(v), y + 20 + 32 * cos(v), 9 * max(.3, cos(v)), 9), lz, NAVY, 3.5); }
      p(rs, null, "#c9c0f7", 5); p(el(10, y - 2, 58 + W * .5 + (o.dy || 0) * .25, 15), "#1b1147", null, 0, .38); }
    return O;
  }
  const esc = s => String(s).replace(/[&<>]/g, "");
  let nid = 0;
  /** imagem parada. vb = recorte [x, y, largura, altura] */
  function svg(a, o, vb, w, h, rot) { let s = "", pilha = [];
    desenho(a, Object.assign({ t: 1 }, o)).forEach(q => { if (q.clip) { const id = "bc" + (++nid); s += `<clipPath id="${id}"><path d="${q.clip}"/></clipPath><g clip-path="url(#${id})">`; } else if (q.tr) s += `<g transform="translate(${n1(q.tr[0])} ${n1(q.tr[1])}) rotate(${n1(q.tr[2] * 57.3)}) scale(${q.tr[3]} ${q.tr[4]})${q.tr[0] === 0 && q.tr[1] === -205 ? " translate(0 205)" : ""}">`; else if (q.fim) s += "</g>";
      else if (q.tx) s += `<text transform="translate(${q.x} ${q.y}) scale(${n1(q.sx * 10) / 10} 1)" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${q.tam}" fill="#fff" stroke="${NAVY}" stroke-width="9" paint-order="stroke">${esc(q.tx)}</text>`;
      else s += `<path d="${q.d}" fill="${q.f || "none"}"${q.s ? ` stroke="${q.s}" stroke-width="${n1(q.w)}" stroke-linecap="round" stroke-linejoin="round"` : ""}${q.a != null ? ` opacity="${q.a}"` : ""}${q.eo ? ` fill-rule="evenodd"` : ""}/>`; });
    vb = vb || [-190, -450, 380, 640]; return `<svg viewBox="${vb.join(" ")}"${w ? ` width="${w}"` : ""}${h ? ` height="${h}"` : ""} role="img" aria-label="${esc(rot || "Avatar")}">${s}</svg>`; }
  /** desenha num canvas já posicionado (g = contexto 2d) */
  function pinta(g, a, o) { g.lineCap = "round"; g.lineJoin = "round";
    for (const q of desenho(a, o)) { if (q.clip) { g.save(); g.clip(new Path2D(q.clip)); } else if (q.tr) { g.save(); g.translate(q.tr[0], q.tr[1]); g.rotate(q.tr[2]); g.scale(q.tr[3], q.tr[4]); if (q.tr[1] === -205) g.translate(0, 205); } else if (q.fim) g.restore();
      else if (q.tx) { g.save(); g.translate(q.x, q.y); g.scale(q.sx, 1); g.font = `900 ${q.tam}px "Arial Black",Arial,sans-serif`; g.textAlign = "center"; g.lineWidth = 9; g.strokeStyle = NAVY; g.strokeText(q.tx, 0, 0); g.fillStyle = "#fff"; g.fillText(q.tx, 0, 0); g.restore(); }
      else { const d = new Path2D(q.d); if (q.a != null) g.globalAlpha = q.a; if (q.f) { g.fillStyle = q.f; g.fill(d, q.eo ? "evenodd" : "nonzero"); } if (q.s) { g.strokeStyle = q.s; g.lineWidth = q.w; g.stroke(d); } if (q.a != null) g.globalAlpha = 1; } } }
  return { desenho, svg, pinta, PELE, COR, CAB, BOCHECHA, LABIO, PADRAO, POSES };
})();

/* ============================================================
   ✋ MÃOS NO TECLADO (01/01/2027; pedido do professor: mão bonita, com capricho) — Prof. Welington Laignier
   Mão vista de cima, na posição de digitar: palma arredondada, dedos grossos e curvos de tamanhos diferentes, polegar na barra de
   espaço, unhas suaves e manga do uniforme. O tom da pele vem do avatar do aluno; o contorno é o mesmo do avatar.
   DIGMAOS.mao(g, x, y, lado, { pele, pontas, polegar })
     x, y    = meio da linha onde os dedos nascem; lado: 1 = mão esquerda, -1 = mão direita (o espelho)
     pontas  = [mínimo, anelar, médio, indicador], cada uma [x, y, aperto de 0 a 1] na cena; polegar = [x, y, aperto]
   Só a ponta pedida muda de lugar: os outros dedos ficam quietos.
   ============================================================ */
(function () {
  "use strict";
  const NAVY = "#14213d", AZ = "#1e2f6b", { hypot, PI, max, min } = Math;
  const nu = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, k) => { const p = nu(a), q = nu(b); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  /* onde cada dedo nasce (mínimo → indicador) e a grossura de cada um */
  const NASCE = [[-61, 15], [-21, 2], [20, -2], [59, 4]], GROSSO = [.86, .97, 1, .98], CONT = 4;
  /* grossura ao longo do dedo: nasce largo, engrossa um pouco na junta e afina até a ponta redonda */
  const sua = (a, b, k) => { k = max(0, min(1, k)); return a + (b - a) * k * k * (3 - 2 * k); };
  const grossura = s => sua(24, 18.9, s / .34) + 1.1 * Math.exp(-Math.pow((s - .5) / .13, 2)) - sua(0, 2.3, (s - .5) / .5);
  const meio = (B, M, P, s) => { const u = 1 - s; return [u * u * B[0] + 2 * u * s * M[0] + s * s * P[0], u * u * B[1] + 2 * u * s * M[1] + s * s * P[1]]; };
  /* contorno de um dedo que vai de B até P, com a curva puxada por M */
  function dedo(B, M, P, f, perfil) {
    const N = 22, E = [], D = []; let u = [0, -1];
    for (let i = 0; i <= N; i++) { const s = i / N, c = meio(B, M, P, s), d = meio(B, M, P, min(1, s + .02)), a = meio(B, M, P, max(0, s - .02)), m = hypot(d[0] - a[0], d[1] - a[1]) || 1; u = [(d[0] - a[0]) / m, (d[1] - a[1]) / m]; const r = (perfil || grossura)(s) * f; E.push([c[0] + u[1] * r, c[1] - u[0] * r]); D.push([c[0] - u[1] * r, c[1] + u[0] * r]); }
    const r = (perfil || grossura)(1) * f, p = new Path2D(), ang = Math.atan2(u[1], u[0]); p.moveTo(E[0][0], E[0][1]); E.forEach(q => p.lineTo(q[0], q[1])); p.arc(P[0], P[1], r, ang - PI / 2, ang + PI / 2); D.reverse().forEach(q => p.lineTo(q[0], q[1])); p.closePath(); const b = new Path2D(), D2 = D, n0 = 8; b.moveTo(E[n0][0], E[n0][1]); E.slice(n0).forEach(q => b.lineTo(q[0], q[1])); b.arc(P[0], P[1], r, ang - PI / 2, ang + PI / 2); D2.slice(0, N + 1 - n0).forEach(q => b.lineTo(q[0], q[1])); return { p, b, u, r, B, M, P, f };
  }
  const PALMA = new Path2D("M-84 24C-85 6 -66 -8 -40 -6C-28 -18 -6 -20 4 -14C16 -22 40 -20 46 -10C64 -10 84 -4 85 14C86 34 90 48 84 70C78 92 52 104 47 122L47 150L-47 150L-47 122C-50 104 -72 88 -78 62C-82 50 -83 38 -84 24Z");
  const MANGA = new Path2D("M-57 136C-30 128 30 128 57 136L72 200L-72 200Z"), PUNHO = new Path2D("M-61 124C-30 115 30 115 61 124Q66 126 65 132L63 143Q62 148 56 147C28 139 -28 139 -56 147Q-62 148 -63 143L-65 132Q-66 126 -61 124Z");
  const grossoP = s => 24 - 7 * s;   // o polegar: largo na palma, mais fino na ponta
  function mao(g, x, y, lado, o) {
    const pele = o.pele || "#c98a58", sombra = mix(pele, "#4a1f12", .3), luz = mix(pele, "#ffffff", .34), unha = mix(mix(pele, "#ffd9d2", .62), "#ffffff", .16), loc = p => [(p[0] - x) * lado, p[1] - y, p[2] || 0];
    g.save(); g.translate(x, y); g.scale(lado, 1); g.lineJoin = g.lineCap = "round";
    const T = o.pontas.map(loc), D = T.map((P, i) => { const B = NASCE[i], alt = B[1] - P[1], lad = .44 * max(0, 1 - Math.abs(P[0] - B[0]) / max(40, alt) * .9), M = [(B[0] + P[0]) / 2 + (P[0] - B[0]) * lad - (i - 1.4) * .8, B[1] - alt * .56]; return Object.assign(dedo(B, M, [P[0], P[1] + P[2] * 2], GROSSO[i]), { sobe: o.pontas[i][3] || 0 }); });
    const pq = loc(o.polegar), pol = dedo([46, 84], [92, 58], [pq[0], pq[1] + pq[2] * 2], 1, grossoP), todos = [pol].concat(D);
    /* sombra no teclado: some quando o dedo encosta na tecla */
    g.fillStyle = "rgba(20,33,61,.2)"; g.save(); g.translate(5 * lado, 9); g.fill(PALMA); todos.forEach(d => g.fill(d.p)); g.restore();
    g.strokeStyle = NAVY; g.lineWidth = CONT * 2; g.stroke(PALMA); todos.forEach(d => g.stroke(d.p));
    const cor = g.createLinearGradient(0, 40, 0, 130); cor.addColorStop(0, pele); cor.addColorStop(1, mix(pele, "#4a1f12", .24)); g.fillStyle = cor; g.fill(PALMA); todos.forEach(d => g.fill(d.p));
    const dobra = (d, s, l, c) => { const p = meio(d.B, d.M, d.P, s), a = Math.atan2(d.u[1], d.u[0]) + PI / 2; g.save(); g.translate(p[0], p[1]); g.rotate(a); g.strokeStyle = sombra; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-l, c); g.quadraticCurveTo(0, -c, l, c); g.stroke(); g.restore(); };
    const poeUnha = (d, kw) => { const w = d.r * kw, h = d.r * .62, a = Math.atan2(d.u[1], d.u[0]) + PI / 2; g.save(); g.translate(d.P[0], d.P[1]); g.rotate(a); g.translate(0, -d.r * .2); g.beginPath(); g.moveTo(-w, h * .6); g.bezierCurveTo(-w * 1.05, -h * .6, -w * .7, -h * 1.1, 0, -h * 1.15); g.bezierCurveTo(w * .7, -h * 1.1, w * 1.05, -h * .6, w, h * .6); g.quadraticCurveTo(0, h * 1.45, -w, h * .6); g.closePath(); g.fillStyle = unha; g.fill(); g.strokeStyle = sombra; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-w * .45, h * .2); g.lineTo(-w * .42, -h * .45); g.stroke(); g.restore(); };
    /* os nós da mão e a dobra do polegar */
    g.strokeStyle = sombra; g.lineWidth = 2.4; g.globalAlpha = .75; NASCE.forEach(([a, b]) => { g.beginPath(); g.moveTo(a - 9, b + 11); g.quadraticCurveTo(a, b + 17, a + 9, b + 11); g.stroke(); }); g.beginPath(); g.moveTo(68, 30); g.quadraticCurveTo(62, 50, 44, 62); g.stroke(); g.globalAlpha = 1; dobra(pol, .58, 9, 2); poeUnha(pol, .56);
    /* dedo por dedo: contorno, pele, luz, dobrinhas e unha; o que se mexe é desenhado por último e fica por cima dos vizinhos */
    D.slice().sort((a, b) => a.sobe - b.sobe).forEach(d => { const s1 = meio(d.B, d.M, d.P, .2), s2 = meio(d.B, d.M, d.P, .7), m = meio(d.B, d.M, d.P, .45), comp = hypot(d.P[0] - d.B[0], d.P[1] - d.B[1]);
      g.strokeStyle = NAVY; g.lineWidth = CONT * 2; g.stroke(d.b); g.fillStyle = cor; g.fill(d.p); g.strokeStyle = luz; g.globalAlpha = .34; g.lineWidth = 8 * d.f; g.beginPath(); g.moveTo(s1[0] - 6, s1[1]); g.quadraticCurveTo(m[0] - 7, m[1], s2[0] - 6, s2[1]); g.stroke(); g.globalAlpha = 1;
      if (comp > 58) { dobra(d, .47, 8 * d.f, 1.6); dobra(d, .55, 6.5 * d.f, 1.6); dobra(d, .82, 5.5 * d.f, 1.2); } poeUnha(d, .58); });
    /* manga do uniforme, com o punho branco */
    g.strokeStyle = NAVY; g.lineWidth = CONT * 2; g.stroke(MANGA); g.fillStyle = AZ; g.fill(MANGA); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-30, 150); g.quadraticCurveTo(-36, 170, -38, 196); g.stroke(); g.strokeStyle = NAVY; g.lineWidth = CONT * 2; g.stroke(PUNHO); g.fillStyle = "#ffffff"; g.fill(PUNHO); g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.beginPath(); g.moveTo(-58, 137); g.quadraticCurveTo(0, 125, 58, 137); g.stroke();
    g.restore();
  }
  window.DIGMAOS = { mao, mix };
})();

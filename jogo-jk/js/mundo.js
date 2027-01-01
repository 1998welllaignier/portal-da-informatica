/* ============================================================
   🚶 MUNDO: andar, bater nas paredes, achar caminho e câmera. Não desenha nada (vale igual para as duas vistas).
   ============================================================ */
window.JK_MUNDO = P => {
  const cena = JK_PECAS.montar(P), S = cena.solidos, L = P.limites, R = .27;
  /* empurra o círculo (o aluno) para fora das caixas; assim ele desliza pelas paredes em vez de travar */
  function livre(o) { for (let v = 0; v < 3; v++) { let bateu = false; for (const s of S) { const px = Math.max(s.x0, Math.min(o.x, s.x1)), pz = Math.max(s.z0, Math.min(o.z, s.z1)); let dx = o.x - px, dz = o.z - pz; const d2 = dx * dx + dz * dz; if (d2 >= R * R) continue; bateu = true;
      if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (R - d) / d; o.x += dx * k; o.z += dz * k; } else { const e = [o.x - s.x0, s.x1 - o.x, o.z - s.z0, s.z1 - o.z], m = Math.min(...e), i = e.indexOf(m); if (i === 0) o.x = s.x0 - R; else if (i === 1) o.x = s.x1 + R; else if (i === 2) o.z = s.z0 - R; else o.z = s.z1 + R; } } if (!bateu) break; }
    o.x = Math.max(L.x0 + .4, Math.min(L.x1 - .4, o.x)); o.z = Math.max(L.z0 + .4, Math.min(L.z1 - .4, o.z)); }
  function andar(o, dx, dz) { const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .12)); for (let i = 0; i < n; i++) { o.x += dx / n; o.z += dz / n; livre(o); } }
  /* caminho automático (botão "Me leve até lá"): malha de 40 cm */
  const rede = (G, folga) => {
  const NX = Math.ceil((L.x1 - L.x0) / G), NZ = Math.ceil((L.z1 - L.z0) / G), oc = new Uint8Array(NX * NZ);
  for (const s of S) for (let i = Math.max(0, Math.floor((s.x0 - R - L.x0) / G)); i <= Math.min(NX - 1, Math.floor((s.x1 + R - L.x0) / G)); i++) for (let j = Math.max(0, Math.floor((s.z0 - R - L.z0) / G)); j <= Math.min(NZ - 1, Math.floor((s.z1 + R - L.z0) / G)); j++) { const x = L.x0 + (i + .5) * G, z = L.z0 + (j + .5) * G, px = Math.max(s.x0, Math.min(x, s.x1)), pz = Math.max(s.z0, Math.min(z, s.z1)); if (Math.hypot(x - px, z - pz) < R + folga) oc[j * NX + i] = 1; }
  const cel = (x, z) => [Math.max(0, Math.min(NX - 1, Math.floor((x - L.x0) / G))), Math.max(0, Math.min(NZ - 1, Math.floor((z - L.z0) / G)))];
  /* casa livre mais perto; do mesmo lado da parede, se houver */
  const doLado = (n, l) => lugar(L.x0 + (n % NX + .5) * G, L.z0 + (((n / NX) | 0) + .5) * G) === l;
  function solta(x, z) { const [a, b] = cel(x, z), l = lugar(x, z); let m = null, md = 1e9, reserva = null, rd = 1e9; for (let r = 0; r < 2.8 / G && !m; r++) for (let i = a - r; i <= a + r; i++) for (let j = b - r; j <= b + r; j++) { if (i < 0 || j < 0 || i >= NX || j >= NZ || oc[j * NX + i]) continue; const d = Math.hypot(i - a, j - b); if (doLado(j * NX + i, l)) { if (d < md) { md = d; m = [i, j]; } } else if (d < rd) { rd = d; reserva = [i, j]; } } return m || reserva; }
  return function caminho(x0, z0, x1, z1) { const A = solta(x0, z0), B = solta(x1, z1); if (!A || !B) return null; const ini = A[1] * NX + A[0], fim0 = B[1] * NX + B[0], g = new Float32Array(NX * NZ).fill(1e9), de = new Int32Array(NX * NZ).fill(-1), fila = [[0, ini]]; g[ini] = 0;
    const sobe = i => { while (i) { const p = (i - 1) >> 1; if (fila[p][0] <= fila[i][0]) break; [fila[p], fila[i]] = [fila[i], fila[p]]; i = p; } }, tira = () => { const t = fila[0], u = fila.pop(); if (fila.length) { fila[0] = u; let i = 0; for (;;) { let m = i, a = 2 * i + 1; if (a < fila.length && fila[a][0] < fila[m][0]) m = a; if (a + 1 < fila.length && fila[a + 1][0] < fila[m][0]) m = a + 1; if (m === i) break; [fila[m], fila[i]] = [fila[i], fila[m]]; i = m; } } return t; };
    while (fila.length) { const [, c] = tira(); if (c === fim0) break; const i = c % NX, j = (c / NX) | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = i + a, y = j + b; if ((!a && !b) || x < 0 || y < 0 || x >= NX || y >= NZ) continue; const n = y * NX + x; if (oc[n] || (a && b && (oc[j * NX + x] || oc[y * NX + i]))) continue; const k = g[c] + (a && b ? 1.414 : 1); if (k < g[n] - 1e-4) { g[n] = k; de[n] = c; fila.push([k + Math.hypot(x - B[0], y - B[1]), n]); sobe(fila.length - 1); } } }
    let fim = fim0; if (de[fim] < 0 && fim !== ini) { /* lugar apertado (entre fileiras): para no ponto mais perto que dá, até 2,4 m */ const l = lugar(x1, z1); let m = 2.4 / G; fim = -1; for (let n = 0; n < NX * NZ; n++) if (g[n] < 1e9) { const d = Math.hypot(n % NX - B[0], ((n / NX) | 0) - B[1]); if (d < m && doLado(n, l)) { m = d; fim = n; } } if (fim < 0) return null; } const T = []; for (let c = fim; c >= 0; c = de[c]) T.unshift([L.x0 + (c % NX + .5) * G, L.z0 + (((c / NX) | 0) + .5) * G]);
    const reta = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .15); for (let i = 1; i < n; i++) { const [u, v] = cel(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); if (oc[v * NX + u]) return false; } return true; };
    const r = [T[0]]; let k = 0; while (k < T.length - 1) { let m = k + 1; for (let n = Math.min(T.length - 1, k + 16 / G); n > m; n--) if (reta(T[k], T[n])) { m = n; break; } r.push(T[m]); k = m; } return r.slice(1); }
  };
  /* se a malha larga não passa (salinhas cheias de móveis), tenta uma bem fina, montada só quando precisa */
  const larga = rede(.4, .03); let fina = null;
  const caminho = (a, b, c, d) => larga(a, b, c, d) || (fina = fina || rede(.1, .005))(a, b, c, d);
  /* câmera: até onde dá para recuar sem atravessar parede (ao ar livre pode passar por cima dela; dentro da sala, não, senão a parede tampa o aluno) */
  /* pilares e copas: a câmera não pode parar dentro deles (a tela ficaria toda escura) */
  const redondos = P.coisas.flatMap(c => { const k = c.k || 1; return ["pilar", "poste2", "poste", "posteAlto"].includes(c.t) ? [{ x: c.x, y: 0, z: c.z, r: .42, poste: 1 }] : c.t === "arvore" ? [{ x: c.x, y: 3.35 * k, z: c.z, r: 1.45 * k }, { x: c.x + .55 * k, y: 3.8 * k, z: c.z + .2, r: 1.05 * k }, { x: c.x - .5 * k, y: 3.8 * k, z: c.z - .15, r: 1.1 * k }] : []; });
  const altos = S.filter(s => s.alt > 1.8);
  /* tudo o que é grande e passa da altura do peito (teto, telhado, andar de cima, armário, caixa d'água) segura a câmera: ela para antes de entrar */
  const volumes = cena.formas.concat(cena.fora || []).map(f => { if (f.so2 || f.em) return null; let q; if (f.t === "forro") q = [f.x0, f.y, f.z0, f.x1, f.y + .3, f.z1];
      else if (f.t === "cx") { const m = [f.w, f.h, f.d].sort((a, b) => b - a); if (m[1] < .3) return null; q = [f.x - f.w / 2, f.y, f.z - f.d / 2, f.x + f.w / 2, f.y + f.h, f.z + f.d / 2]; }
      else if (f.t === "cil" && f.r > .25) { const k = f.r * .9; q = [f.x - k, f.y, f.z - k, f.x + k, f.y + f.h, f.z + k]; }
      else if (f.t === "pano") { const k = i => f.V.map(v => v[i]), a = [0, 1, 2].map(i => Math.min(...k(i))), b = [0, 1, 2].map(i => Math.max(...k(i))), m = [0, 1, 2].map(i => b[i] - a[i]).sort((u, v) => v - u); if (m[1] < .4 || m[2] > 1.3) return null; q = [...a, ...b]; } else return null;
      return q[4] > 1.25 && q.every(Number.isFinite) ? q : null; }).filter(Boolean);
  let pertoK = "", pertoV = [];
  function bate(x, y, z, dx, dy, dz, D) { const k = Math.round(x) + "," + Math.round(z); if (k !== pertoK) { pertoK = k; pertoV = volumes.filter(q => q[0] < x + 7 && q[3] > x - 7 && q[2] < z + 7 && q[5] > z - 7); } const o = [x, y, z], d = [dx, dy, dz], g = .17; let m = D;
    for (const q of pertoV) { if (x > q[0] - g && x < q[3] + g && y > q[1] - g && y < q[4] + g && z > q[2] - g && z < q[5] + g) continue; let a = 0, b = m; for (let i = 0; i < 3 && a <= b; i++) { const u = q[i] - g - o[i], v = q[i + 3] + g - o[i]; if (Math.abs(d[i]) < 1e-6) { if (u > 0 || v < 0) b = -1; continue; } const t0 = Math.min(u / d[i], v / d[i]), t1 = Math.max(u / d[i], v / d[i]); if (t0 > a) a = t0; if (t1 < b) b = t1; } if (a <= b && a < m) m = a; } return m; }
  /* escolhe a inclinação: a pedida, ou a mais próxima dela que deixe ver o aluno de longe */
  function mira(x, y, z, cy, p0, D, dentro, bom) { let mp = p0, mn = -1; for (const s of [0, .09, -.09, .18, -.18, .27, -.27, .36, .45, .54, .63, .72]) { const p = p0 + s; if (p < .06 || p > 1.05) continue; const r = recuo(x, y, z, cy, p, D, dentro), n = Math.min(r, bom) - Math.abs(s) * .9; if (n > mn) { mn = n; mp = p; } if (!s && r >= bom) break; } return mp; }
  function recuo(x, y, z, cy, p, D, dentro) { const dx = Math.sin(cy) * Math.cos(p), dz = Math.cos(cy) * Math.cos(p), dy = Math.sin(p); let m = D; if (dentro) { const q = .25; m = Math.min(D, Math.max(0, dx > 1e-6 ? (dentro.x1 - q - x) / dx : dx < -1e-6 ? (dentro.x0 + q - x) / dx : D), Math.max(0, dz > 1e-6 ? (dentro.z1 - q - z) / dz : dz < -1e-6 ? (dentro.z0 + q - z) / dz : D)); } for (const s of altos) { let a = 0, b = D; for (const [o, d, i, f] of [[x, dx, s.x0 - .12, s.x1 + .12], [z, dz, s.z0 - .12, s.z1 + .12]]) { if (Math.abs(d) < 1e-6) { if (o < i || o > f) { a = 1e9; break; } continue; } let t0 = (i - o) / d, t1 = (f - o) / d; if (t0 > t1) [t0, t1] = [t1, t0]; if (t0 > a) a = t0; if (t1 < b) b = t1; if (a > b) { a = 1e9; break; } } if (a < m && (dentro || y + dy * a < s.alt + .15)) m = a; }
    m = bate(x, y, z, dx, dy, dz, m);
    for (const c of P.cobertos || []) if (dy > 0 && Math.hypot(x - c.x, z - c.z) < c.r) m = Math.min(m, Math.max(.6, (c.alt - y) / dy));
    const dentroDe = t => { const cx = x + dx * t, cy = y + dy * t, cz = z + dz * t; return redondos.some(o => Math.hypot(cx - o.x, cy - o.y, cz - o.z) < o.r || (o.poste && Math.hypot(cx - o.x, cz - o.z) < o.r)); }; for (let i = 0; i < 40 && m > .5 && dentroDe(m - .12); i++) m -= .1; return m; }
  const lugar = (x, z) => P.lugares.find(l => x >= l.x0 && x <= l.x1 && z >= l.z0 && z <= l.z1);
  /* altura do chão em cada ponto */
  const H = P.chao, em = (q, x, z) => x >= q[0] && z >= q[1] && x <= q[2] && z <= q[3];
  function piso(x, z) { if (!H || H.altos.some(q => em(q, x, z))) return 0; for (const [e, a, b, c0, c1, h0, h1] of H.rampas) { const u = e === "x" ? x : z, v = e === "x" ? z : x; if (v >= c0 && v <= c1 && u >= Math.min(a, b) && u <= Math.max(a, b)) return h0 + (h1 - h0) * (u - a) / (b - a); } for (const [x0, x1, z0, z1] of H.degraus) if (x >= x0 && x <= x1 && z >= z0 && z <= z1) return H.fora * (Math.floor((z - z0) / (z1 - z0) * 3) + 1) / 4; return H.fora; }
  return { cena, piso, andar, livre, caminho, recuo, mira, lugar };
};

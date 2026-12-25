/* 🎞️ VINHETA "A FÁBRICA", toda em 3D (pedido do professor em 25/12/2026, 10 s)
   Um braço aperta o botão LIGAR e a fábrica acorda: luzes, engrenagens e a esteira. A MISSÃO desce pendurada em correntes; quatro
   braços robóticos pegam as letras do título na esteira e encaixam uma a uma no letreiro (com faísca); trazem a série e a placa do
   professor; as lâmpadas do letreiro acendem correndo, dois canhões soltam confete e tudo vira luz. */
import { THREE, VN, DUR, NOME, cl, seg, lerp, eio, eout, back, quica, hash, batida, Z, toon, COR, FESTA, M, luzM, caixa, cil, letras3, titulo3, alturas, placa, tecla, rato, monitor, chip, pendrive, confete3, S, cam, sol, U, sombras, iniciar } from '../base3d/base.js';
const LIGA = .55, T0 = 2.25, JAN = 3.25, YE = -5.75, ZE = 2, ZL = -.1; /* esteira: altura e profundidade; ZL = profundidade das letras no letreiro */
const topo = letras3('PORTAL DA INFORMÁTICA', COR.branco, .72, .2), mis = letras3(VN.missao.toUpperCase(), COR.ciano, 1.35, .42), tit = titulo3(VN.titulo.toUpperCase(), 17), serie = placa(VN.serie, 3.1, 1.06, .42, COR.branco, COR.navy, .6), prof = placa(NOME, 8.6, 1.16, .42, COR.amarelo, COR.navy, .64), A = alturas(tit);
for (const k in A) A[k] += .55; A.serie -= .1; A.prof -= .1; /* a esteira ocupa o pé da tela */
const G = new THREE.Group(); S.add(G);

/* ---------- o galpão ---------- */
for (let i = -5; i <= 5; i++) for (let j = -2; j <= 2; j++) M(caixa(5.4, 5.4, .5, .12), toon((i + j) % 2 ? '#31417a' : '#2b3a70'), i * 5.5, j * 5.5, -8, G);
M(caixa(70, .5, 30, .1), toon('#232d57'), 0, -8.6, 0, G);
const janelas = [-1, 1].flatMap(l => [0, 1].map(k => { const g = new THREE.Group(); g.position.set(l * (13.6 - k * .2), k ? -1.4 : 3.9, -7.5); M(caixa(3.6, 3.6, .3, .1), toon(COR.chumbo), 0, 0, 0, g); g.v = luzM(caixa(3, 3, .2, .06), '#7dd3fc', .25, 0, 0, .12, g); for (const h of [0, 1]) M(h ? caixa(.18, 3, .1) : caixa(3, .18, .1), toon(COR.chumbo), 0, 0, .28, g); G.add(g); return g; }));
for (const [y, cor] of [[7.3, COR.laranja], [6.5, COR.aco]]) { const c = M(cil(.28, .28, 60, 20), toon(cor), 0, y, -6.6, G); c.rotation.z = Math.PI / 2; for (let i = -4; i <= 4; i++) { const a = M(cil(.4, .4, .35, 20), toon(COR.chumbo), i * 5.1 + 1, y, -6.6, G); a.rotation.z = Math.PI / 2; } }
function engrenagem(R, dentes, cor) { const s = new THREE.Shape(), n = dentes * 4; for (let i = 0; i <= n; i++) { const a = (i + .5) / n * Math.PI * 2, q = (i % 4 < 2) ? R : R * .82; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  for (let f = 0; f < 5; f++) { const h = new THREE.Path(), a = f / 5 * Math.PI * 2; h.absarc(Math.cos(a) * R * .48, Math.sin(a) * R * .48, R * .17, 0, Math.PI * 2); s.holes.push(h); }
  const g = new THREE.Group(); M(new THREE.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 18 }), toon(cor), 0, 0, 0, g); const e = M(cil(R * .2, R * .2, .9, 24), toon(COR.aco), 0, 0, .3, g); e.rotation.x = Math.PI / 2; return g; }
const eng = [[-10.4, 1.2, 2.5, 12, COR.amarelo, 1], [-13.4, -2.6, 2.0, 10, COR.rosa, -1.25], [10.6, 1.0, 2.5, 12, COR.ciano, -1], [13.6, -2.8, 2.0, 10, COR.laranja, 1.25], [-9.6, 5.6, 1.6, 8, COR.roxo, -1.5], [9.8, 5.5, 1.6, 8, COR.verde, 1.5]].map(([x, y, R, n, c, v]) => { const g = engrenagem(R, n, c); g.position.set(x, y, -5.6); g.v = v; G.add(g); return g; });
const sirenes = [-1, 1].map(l => { const g = new THREE.Group(); g.position.set(l * 11.6, YE + 3.05, .2); M(cil(.62, .7, .3), toon(COR.navy), 0, 0, 0, g); g.v = luzM(new THREE.SphereGeometry(.52, 28, 16, 0, 7, 0, Math.PI / 2), COR.laranja, .2, 0, .14, 0, g); M(cil(.12, .12, 3, 14), toon(COR.aco), 0, -1.6, 0, g); G.add(g); return g; });

/* ---------- esteira ---------- */
M(caixa(60, .5, 2.7, .2), toon('#3d4c80'), 0, YE - .3, ZE, G); M(caixa(60, .42, .3, .1), toon(COR.amarelo), 0, YE - .42, ZE + 1.5, G);
const riscas = []; for (let i = 0; i < 26; i++) riscas.push(M(caixa(.28, .08, 2.5, .03), toon('#5b6cab'), 0, YE - .02, ZE, G));
const listras = []; for (let i = 0; i < 26; i++) { const m = M(caixa(.7, .3, .06, .02), toon(COR.navy), 0, YE - .42, ZE + 1.65, G); listras.push(m); }
for (let i = -4; i <= 4; i++) M(caixa(.7, 3, .7, .1), toon(COR.chumbo), i * 6.4, YE - 2.1, ZE, G);

/* ---------- letreiro ---------- */
const LW = Math.max(tit.larg + 1.7, 12), LT = A.tit + tit.meia + tit.size * .16 + .3, LB = A.tit - tit.meia - .32, LH = LT - LB, LY = (LT + LB) / 2;
M(caixa(LW, LH, .4, .15), toon('#141c3a'), 0, LY, -.8, G); for (const s of [-1, 1]) { M(caixa(LW + .5, .3, .6, .1), toon(COR.rosa), 0, LY + s * LH / 2, -.7, G); M(caixa(.3, LH + .5, .6, .1), toon(COR.rosa), s * LW / 2, LY, -.7, G); M(caixa(.5, 12, .4, .1), toon(COR.chumbo), s * LW * .36, LY - 6 - LH / 2, -1.6, G); }
const lamp = []; { const passo = .78, nx = Math.round(LW / passo), ny = Math.max(2, Math.round(LH / passo)); const poe = (x, y) => lamp.push(luzM(new THREE.SphereGeometry(.13, 14, 10), '#fff3b0', .2, x, y, -.34, G));
  for (let i = 0; i < nx; i++) poe(-LW / 2 + i * LW / nx, LT); for (let i = 0; i < ny; i++) poe(LW / 2, LT - i * LH / ny); for (let i = 0; i < nx; i++) poe(LW / 2 - i * LW / nx, LB); for (let i = 0; i < ny; i++) poe(-LW / 2, LB + i * LH / ny); lamp.forEach(l => { l.semLinha = false; }); }

/* ---------- placa de neon do portal e a missão pendurada ---------- */
const NEO = new THREE.Group(); G.add(NEO); NEO.position.set(0, A.topo + .27, .95); topo.position.set(0, -.26, .25); NEO.add(topo); const nw = topo.larg + 1.1; M(caixa(nw, 1.24, .3, .2), toon('#1a2347'), 0, 0, 0, NEO);
const neon = [-1, 1].map(s => luzM(caixa(nw - .3, .08, .1, .03), COR.rosa, 1, 0, s * .5, .2, NEO)); for (const s of [-1, 1]) M(cil(.08, .08, 6, 10), toon(COR.aco), s * nw * .4, 3.5, -.1, NEO);
const MIS = new THREE.Group(); G.add(MIS); MIS.add(mis); M(caixa(mis.larg + .9, .22, .3, .08), toon(COR.aco), 0, -.16, 0, MIS);
for (const s of [-1, 1]) for (let i = 0; i < 26; i++) { const e = M(new THREE.TorusGeometry(.13, .045, 6, 12), toon(COR.aco), s * (mis.larg / 2 + .28), .1 + i * .24, 0, MIS); e.scale.y = 1.35; e.rotation.y = i % 2 ? Math.PI / 2 : 0; }

/* ---------- braços ---------- */
const L = 5.9, YB = -9.2; /* comprimento de cada parte e altura do ombro (fora da tela) */
function braco(k) { const g = new THREE.Group(); G.add(g); g.position.z = 3.5 + (k % 2) * 1.0; g.lado = k < 2 ? 1 : -1; const pc = (l, e, p) => { const q = new THREE.Group(); M(caixa(l, L, p, .2), toon(COR.laranja), 0, L / 2, 0, q); M(caixa(l * .45, L * .6, p + .12, .06), toon(COR.navy), 0, L / 2, 0, q); g.add(q); return q; };
  g.p1 = pc(.95, 0, .6); g.p2 = pc(.72, 0, .46); const junta = (R, c) => { const j = M(cil(R, R, .85, 28), toon(c), 0, 0, 0, g); j.rotation.x = Math.PI / 2; return j; }; g.j1 = junta(.68, COR.amarelo); g.j2 = junta(.5, COR.amarelo);
  g.pist = M(cil(.15, .15, 1, 16), toon(COR.aco), 0, 0, 0, g); g.pist.rotation.x = Math.PI / 2; g.vent = M(cil(.3, .5, .3, 28), toon(COR.navy), 0, 0, 0, g); g.vent.rotation.x = -Math.PI / 2; return g; }
/** põe a ventosa em (x, y) encostando na profundidade z (cinemática inversa de duas partes) */
function pose(b, x, y, z) { const bx = x + b.lado * -2.6, dx = x - bx, dy = y - YB, d = Math.min(Math.hypot(dx, dy), 2 * L - .02), a = Math.atan2(dy, dx), c = Math.acos(d / (2 * L)), a1 = a + b.lado * c, ex = bx + Math.cos(a1) * L, ey = YB + Math.sin(a1) * L, a2 = Math.atan2(y - ey, x - ex);
  b.p1.position.set(bx, YB, 0); b.p1.rotation.z = a1 - Math.PI / 2; b.p2.position.set(ex, ey, .1); b.p2.rotation.z = a2 - Math.PI / 2; b.j1.position.set(ex, ey, .05); b.j2.position.set(x, y, .05); const comp = Math.max(.1, b.position.z - z - .3); b.pist.scale.y = comp; b.pist.position.set(x, y, -comp / 2); b.vent.position.set(x, y, -comp - .12); }
const bracos = [0, 1, 2, 3].map(braco);
/* divide as letras em 4 setores (da esquerda para a direita), para os braços nunca se cruzarem */
const ord = tit.letras.slice().sort((a, b) => a.x0 - b.x0), porBraco = Math.ceil(ord.length / 4), per = JAN / porBraco, meiaL = tit.size * .36, itens = [];
ord.forEach((p, i) => { p.b = Math.min(3, Math.floor(i * 4 / ord.length)); });
bracos.forEach((b, k) => { b.jobs = ord.filter(p => p.b === k).sort((p, q) => p.linha - q.linha || p.x0 - q.x0).map((p, j) => { const tg = T0 + (j + .38 + k * .22) * per, tp = tg + per * .42; return { o: p, x: p.x0, dy: meiaL, zf: tit.size * .17, tg, tp, xp: p.x0, yp: A.tit + p.y0, zp: ZL, yb: YE + .04, larg: p.larg + .2 }; }); });
G.add(tit, serie, prof); tit.letras.forEach(p => { tit.remove(p); G.add(p); });
const jS = { o: serie, x: 3.4, dy: 0, zf: .22, tg: 5.78, tp: 6.12, xp: 0, yp: A.serie, zp: .1, yb: YE + .58, larg: 3.3 }, jP = l => ({ o: l < 0 ? prof : null, x: l * 3.2, dx: l * 3.2, dy: 0, zf: .22, tg: 6.3, tp: 6.72, xp: l * 3.2, yp: A.prof, zp: .1, yb: YE + .62, larg: 8.8 });
bracos[2].jobs.push(jS); bracos[0].jobs.push(jP(-1)); bracos[3].jobs.push(jP(1));
const todos = bracos.flatMap(b => b.jobs).filter(j => j.o).map(j => ({ j, x: j.x - (j.dx || 0) }));
/* fila da esteira sem ninguém em cima de ninguém: na ordem em que cada peça é esperada, empurra o mínimo para caber (o braço
   vai buscar um pouco para o lado); a velocidade é a menor em que ninguém precisa andar mais de 1,9 */
let V = 6; for (; V < 12; V += .1) { const f = todos.map(q => ({ q, c0: q.x - V * q.j.tg, l: q.j.larg + .12 })).sort((a, b) => a.c0 - b.c0); f.forEach(e => { e.c = e.c0; });
  for (let n = 0; n < 400; n++) for (let i = 1; i < f.length; i++) { const falta = (f[i].l + f[i - 1].l) / 2 - (f[i].c - f[i - 1].c); if (falta > 0) { f[i].c += falta / 2 + 1e-3; f[i - 1].c -= falta / 2 + 1e-3; } }
  f.forEach(e => { e.q.d = e.c - e.c0; }); if (Math.max(...f.map(e => Math.abs(e.q.d))) < 1.9) break; }
todos.forEach(q => { q.j.x += q.d; q.x += q.d; if (q.j.o === prof) bracos[3].jobs[bracos[3].jobs.length - 1].x += q.d; });
/* outros produtos na esteira: antes e depois das letras */
{ const cs = todos.map(q => q.x - V * q.j.tg), hi = Math.max(...cs) + 2.6, lo = Math.min(...cs) - 6.6, fz = [() => tecla('A', COR.rosa), rato, chip, () => tecla('7', COR.ciano), pendrive, monitor, () => tecla('K', COR.amarelo)];
  for (let i = 0; i < 20; i++) { const frente = i < 8, k = frente ? i % 7 : [0, 1, 3, 2, 6][i % 5] /* depois da placa do professor, só peça baixa: nada passa na frente do nome */, o = fz[k](), e = [1.15, 1.35, .62, 1.15, .95, .72, 1.15][k]; o.scale.setScalar(e); if (k === 2 || k === 4) o.rotation.set(-.25, -.3, 0); else o.rotation.set(k === 5 ? 0 : .35, k === 5 ? .25 : -.5, 0); o.c = frente ? hi + i * 2.7 : lo - (i - 8) * 3.6; o.yb = YE + [.36, .16, .75, .36, .72, .98, .36][k]; G.add(o); itens.push(o); } }
/* faíscas do encaixe */
const fa = []; bracos.forEach(b => b.jobs.forEach(j => { if (j.dx) return; for (let i = 0; i < 6; i++) { const m = luzM(new THREE.BoxGeometry(.09, .42, .09), i % 2 ? COR.amarelo : '#ffffff', 1, 0, 0, 0, G); m.semLinha = true; m.j = j; m.a = i / 6 * Math.PI * 2 + .4; fa.push(m); } }));

/* ---------- botão LIGAR ---------- */
const CON = new THREE.Group(); G.add(CON); CON.position.set(-10.8, -4.9, 5.2); M(caixa(2.7, 3.4, 1.3, .2), toon(COR.chumbo), 0, -1.75, 0, CON); const pl = placa('LIGAR', 1.9, .6, .14, COR.navy, '#ffffff', .4, .1); pl.position.set(0, -.85, .7); CON.add(pl);
const pb = new THREE.Group(); pb.position.set(0, .02, 0); CON.add(pb); M(cil(.86, .95, .24), toon(COR.navy), 0, 0, 0, pb); const botao = luzM(cil(.62, .66, .42), COR.rosa, .2, 0, .3, 0, pb);
const conf = confete3(G, 130, { z: 2 }); sombras(17, 1, 60);

const suave = k => k * k * (3 - 2 * k);
function mao(b, t) { /* onde está a ventosa: descanso → pega → encaixa → pega → … → descanso */
  const J = b.jobs, q0 = J[0], q9 = J[J.length - 1], P = [[q0.tg - .55, q0.x, -8.6, ZE + 1]]; J.forEach(j => { P.push([j.tg - .03, j.x, j.yb + j.dy, ZE + j.zf], [j.tg + .02, j.x, j.yb + j.dy, ZE + j.zf], [j.tp, j.xp, j.yp + j.dy, j.zp + j.zf], [j.tp + .03, j.xp, j.yp + j.dy, j.zp + j.zf]); }); P.push([q9.tp + .5, q9.xp * 1.3, -10.5, ZE + 1]);
  if (t <= P[0][0]) return P[0].slice(1); for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const a = P[i - 1], c = P[i], k = suave(seg(t, a[0], c[0])); return [1, 2, 3].map(n => lerp(a[n], c[n], k)); } return P[P.length - 1].slice(1); }
function monta(t) {
  const on = seg(t, LIGA, LIGA + .06), tb = Math.max(t, LIGA + .1), u = tb - LIGA, pisca = t < LIGA ? 0 : t < LIGA + .5 ? (Math.sin(t * 55) > -.2 ? 1 : .35) : 1;
  U.escuro.value = lerp(.5, 0, pisca * on); U.estrelas.value = 0; U.halo.value = .2; amb_(on * pisca);
  const k = eio(seg(t, .72, 2.15)), f = eio(seg(t, 2.2, DUR)), fim = eio(seg(t, DUR - .8, DUR)), tr = todos.reduce((s, q) => s + batida(t, q.j.tp, .1), 0) * Math.sin(t * 90) * .018 + batida(t, 1.93, .22) * Math.sin(t * 80) * .08;
  cam.position.set(lerp(lerp(-10.2, -3.2, k), lerp(-1.6, 1.4, f), k), lerp(-2.6, .55, k) + tr, lerp(lerp(14.6, 11.6, eout(seg(t, 0, .75))), lerp(19.9, 18.9, f), k) - fim * 3); cam.lookAt(lerp(-10.8, 0, k), lerp(-4.7, 0, k) + tr, lerp(5, 0, k)); cam.fov = 42;
  sol.position.set(lerp(-7, 5, eio(seg(t, 6.5, 9.5))), 11, 15); sol.target.position.set(0, 0, 0);
  eng.forEach(e => { e.rotation.z = u * e.v * 1.1; }); janelas.forEach((j, i) => { j.v.brilho = .12 + .1 * Math.sin(t * 2 + i); }); sirenes.forEach((s, i) => { s.v.brilho = t < LIGA ? .05 : .25 + .75 * Math.max(0, Math.sin(t * 7 + i * Math.PI)); });
  const mod = (x, m) => ((x % m) + m) % m; riscas.forEach((m, i) => { m.position.x = mod(i * 1.6 + tb * V, 41.6) - 20.8; }); listras.forEach((m, i) => { m.position.x = mod(i * 1.6 + tb * V, 41.6) - 20.8; });
  itens.forEach((o, i) => { o.position.set(o.c + V * tb, o.yb + Math.abs(Math.sin(tb * 9 + i)) * .03, ZE); });
  { const ap = t < LIGA ? eio(seg(t, .05, LIGA)) : 1 - eio(seg(t, .7, 1.15)); botao.position.y = lerp(.3, .14, t < LIGA ? seg(t, LIGA - .07, LIGA) : 1 - seg(t, .7, .85) * .4); botao.brilho = on ? .9 : .35 + .3 * Math.sin(t * 16); dedo.position.set(-10.8, lerp(-1.1, -4.4, ap), 5.2); dedo.visible = t < 1.2; }
  { const e = t < 1.05 ? 0 : t < 1.5 ? (Math.sin(t * 60) > 0 ? 1 : .15) : 1; neon.forEach(n => { n.brilho = e * (.75 + .25 * Math.sin(t * 5)); n.m1.color.set(e > .5 ? COR.rosa : '#5a2a48'); }); topo.letras.forEach((p, i) => p.scale.setScalar(back(seg(t, 1.05 + i * .02, 1.4 + i * .02)) + Z)); }
  { const q = seg(t, 1.5, 2.55); MIS.position.set(0, lerp(9, A.mis, quica(q)), .1); MIS.rotation.z = Math.sin(t * 5.5) * .07 * Math.exp(-(t - 1.9) * .9) * seg(t, 1.5, 1.9) + Math.sin(t * 1.7) * .008; }
  bracos.forEach(b => { const w = mao(b, t); b.visible = w[1] > -9.5 && t > b.jobs[0].tg - .6; if (b.visible) pose(b, w[0], w[1], w[2]);
    b.jobs.forEach(j => { if (!j.o) return; const o = j.o, dx = j.dx || 0, v = seg(t, 6.9, 7.5);
      if (t < j.tg) o.position.set(j.x - dx - V * (j.tg - tb), j.yb, ZE); else if (t < j.tp) o.position.set(w[0] - dx, w[1] - j.dy, w[2] - j.zf); else o.position.set(j.xp - dx, j.yp + (o.x0 !== undefined ? Math.sin(t * 2.6 - o.x0 * .5) * .05 * v : 0), j.zp);
      const p = batida(t, j.tp, .22), onda = o.x0 !== undefined ? batida(t, 7.1 + (o.x0 + 9) * .035, .3) * .12 : 0; o.scale.setScalar(1 + p * .14 + onda); }); });
  fa.forEach(m => { const s = seg(t, m.j.tp, m.j.tp + .3); m.visible = s > 0 && s < 1; const q = .5 + eout(s) * 1.5; m.position.set(m.j.xp - 0 + Math.cos(m.a) * q, m.j.yp + m.j.dy + Math.sin(m.a) * q, .6); m.rotation.z = m.a - Math.PI / 2; m.scale.set(1 - s, 1 - s, 1); });
  const fe = seg(t, 6.72, 6.9); lamp.forEach((l, i) => { const c = Math.sin(i * Math.PI / 2 - t * 9) > 0 ? 1 : .15, b = fe ? c : t > LIGA ? .12 : 0; l.brilho = b; l.m1.color.set(b > .5 ? '#fff3b0' : '#b98a2f'); });
  conf(t - 6.78); U.clarao.value = Math.max(batida(t, 6.74, .3) * .3, Math.pow(seg(t, DUR - .5, DUR), 2.2));
}
import { amb } from '../base3d/base.js';
function amb_(k) { amb.intensity = lerp(.75, 1.05, k); sol.intensity = lerp(1.1, 2.1, k); }
const dedo = new THREE.Group(); G.add(dedo); { M(cil(.3, .3, .5), toon(COR.navy), 0, .25, 0, dedo); M(cil(.2, .2, 1.4), toon(COR.aco), 0, 1.1, 0, dedo); M(caixa(1.1, 6, 1.1, .2), toon(COR.laranja), 0, 4.6, 0, dedo); }
const sons = [[LIGA - .05, 'click'], [LIGA + .05, 'zum'], [.9, 'whoosh'], [1.5, 'desce'], [1.9, 'pop'], [jS.tp, 'pop'], [6.72, 'pop'], [6.8, 'ding'], [9.4, 'sino'], ...todos.filter(q => q.j.o.x0 !== undefined).map(q => [q.j.tp, 'tec'])];
iniciar(monta, sons);

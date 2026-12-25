/* 🎞️ VINHETA "O CUBO", toda em 3D (pedido do professor em 25/12/2026, 10 s), a mais elegante das três
   64 cubinhos chegam voando e montam um cubo num pedestal de luz. Ele gira, com preparo e freio, e cada face mostra uma parte:
   o portal, a missão, a série e o professor. Aí ele se abre: as faces dobram como uma caixa, a luz sai de dentro, os textos voam
   para o lugar e as letras do título saltam do miolo. Um cubo de neon gira atrás e, no fim, os cubinhos viram confete e tudo vira luz. */
import { THREE, VN, DUR, NOME, seg, lerp, eio, eout, ein, back, hash, batida, Z, toon, basico, COR, FESTA, M, luzM, caixa, cil, letras3, titulo3, alturas, placa, confete3, S, cam, sol, U, sombras, iniciar } from '../base3d/base.js';
const topo = letras3('PORTAL DA INFORMÁTICA', COR.branco, .72, .2), mis = letras3(VN.missao.toUpperCase(), COR.ciano, 1.35, .42), tit = titulo3(VN.titulo.toUpperCase(), 17.6), serie = placa(VN.serie, 3.1, 1.06, .42, COR.branco, COR.navy, .6), prof = placa(NOME, 8.6, 1.16, .42, COR.amarelo, COR.navy, .64), A = alturas(tit);
const G = new THREE.Group(); S.add(G); const LADO = 5.2, m2 = LADO / 2, PI = Math.PI;

/* ---------- pedestal e aros de luz ---------- */
const PED = new THREE.Group(); G.add(PED); PED.position.y = -5.2; [[7.2, .5, '#2b3a70'], [6.0, .55, '#31417a'], [4.8, .55, '#3b4d8f']].forEach(([R, h, c], i) => M(cil(R, R + .15, h, 80), toon(c), 0, i * .5, 0, PED));
const aros = [[7.25, 0, COR.roxo], [6.05, .5, COR.rosa], [4.85, 1.0, COR.ciano]].map(([R, y, c], i) => { const a = luzM(new THREE.TorusGeometry(R, .09, 10, 100), c, .8, 0, y + .2, 0, PED); a.rotation.x = PI / 2; return a; });

/* ---------- 4×4×4 cubinhos que montam o cubo ---------- */
const CUB = new THREE.Group(); G.add(CUB); const mini = [], q = LADO / 4, CORES = [COR.azul, COR.roxo, COR.ciano, COR.rosa];
for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) { if (x % 3 && y % 3 && z % 3) continue; const i = mini.length, m = M(caixa(q * .97, q * .97, q * .97, .12), toon(CORES[Math.floor(hash(i + 5) * 4)]), 0, 0, 0, CUB);
  m.u = { x: (x - 1.5) * q, y: (y - 1.5) * q, z: (z - 1.5) * q, t0: .05 + y * .16 + hash(i) * .28, a: hash(i + 30) * PI * 2, d: 13 + hash(i + 60) * 8, h: (hash(i + 90) - .3) * 14, g: (hash(i + 120) - .5) * 9 }; mini.push(m); }

/* ---------- as seis faces, com dobradiça (a frente fica para baixo, como uma caixa que se abre) ---------- */
const CX = new THREE.Group(); G.add(CX);
function face(cor, borda) { const f = new THREE.Group(); M(caixa(LADO, LADO, .22, .1), toon(cor), 0, 0, 0, f); const s = LADO - .5; for (const l of [-1, 1]) { luzM(caixa(s, .09, .08, .02), borda, .7, 0, l * s / 2, .13, f); luzM(caixa(.09, s, .08, .02), borda, .7, l * s / 2, 0, .13, f); } return f; }
function dobra(f, eixo) { const d = new THREE.Group(); d.add(f); CX.add(d); d.f = f; d.eixo = eixo; return d; }
const AZ = '#2f4fc4', F = { frente: dobra(face(AZ, COR.ciano)), dir: dobra(face('#5b2fb0', COR.rosa)), tras: dobra(face('#c0368a', COR.amarelo)), esq: dobra(face('#0f7f96', COR.branco)), cima: dobra(face('#4a66dd', COR.ciano)), baixo: dobra(face('#26345c', COR.rosa)) };
/* cada lateral dobra pela aresta de baixo; a tampa vai junto com a de trás */
[['frente', 0], ['dir', PI / 2], ['tras', PI], ['esq', -PI / 2]].forEach(([k, a]) => { const d = F[k]; d.rotation.order = 'YXZ'; d.rotation.y = a; d.position.set(Math.sin(a) * m2, -m2, Math.cos(a) * m2); d.f.position.set(0, m2, 0); });
F.tras.f.add(F.cima); F.cima.position.set(0, m2, 0); F.cima.f.position.set(0, m2, 0); F.baixo.f.rotation.x = PI / 2; F.baixo.position.y = -m2;
const miolo = luzM(new THREE.SphereGeometry(1.5, 32, 24), '#fff3b0', 1, 0, 0, 0, CX); 

/* o que aparece em cada face, na ordem do giro */
const icone = new THREE.Group(); { M(caixa(2.5, 1.6, .2, .1), toon('#334155'), 0, .5, 0, icone); luzM(caixa(2.2, 1.3, .06, .04), '#38bdf8', .15, 0, .5, .11, icone); M(caixa(.35, .5, .14, .04), toon(COR.aco), 0, -.45, 0, icone); M(caixa(1.2, .12, .4, .05), toon(COR.aco), 0, -.7, .05, icone); const p = new THREE.Shape(); p.moveTo(-.28, -.36); p.lineTo(.4, 0); p.lineTo(-.28, .36); p.closePath(); M(new THREE.ExtrudeGeometry(p, { depth: .1, bevelEnabled: false }), toon(COR.amarelo), 0, .5, .15, icone); }
const VOA = [ /* objeto, ângulo da face, tamanho na face, altura na face, destino, quando sai */
  { o: topo, a: 0, e: 0, y: 0, dest: [0, A.topo, 0], t: 4.6 }, { o: mis, a: PI / 2, e: Math.min(1, (LADO - 1.1) / mis.larg), y: -.35, dest: [0, A.mis, 0], t: 4.72 },
  { o: serie, a: PI, e: 1.28, y: 0, dest: [0, A.serie, .4], t: 5.6 }, { o: prof, a: -PI / 2, e: (LADO - .7) / 8.6, y: 0, dest: [0, A.prof, .4], t: 6.08 } ];
VOA.forEach(v => G.add(v.o)); const nomeP = placa(['PORTAL DA', 'INFORMÁTICA'], LADO - .7, 1.5, .06, AZ, '#ffffff', .57, .02); nomeP.position.set(0, -1.75, 0); nomeP.corpo.idDe = F.frente.f.children[0]; icone.add(nomeP); G.add(icone, tit);

/* ---------- cubo de neon que gira atrás do texto ---------- */
const NE = new THREE.Group(); G.add(NE); const NL = 21, vn = [];
for (let e = 0; e < 3; e++) for (const a of [-1, 1]) for (const b of [-1, 1]) { const d = [.24, .24, .24]; d[e] = NL + .24; const p = [0, 0, 0]; p[(e + 1) % 3] = a * NL / 2; p[(e + 2) % 3] = b * NL / 2; const m = luzM(new THREE.BoxGeometry(...d), [COR.ciano, COR.rosa, COR.roxo][e], .75, ...p, NE); m.semLinha = true; m.e = e; vn.push(m); }
for (let i = 0; i < 8; i++) { const m = M(caixa(1.7, 1.7, 1.7, .25), toon(FESTA[1 + i % 6]), (i & 1 ? 1 : -1) * NL / 2, (i & 2 ? 1 : -1) * NL / 2, (i & 4 ? 1 : -1) * NL / 2, NE); m.castShadow = false; vn.push(m); }
const solta = []; for (let i = 0; i < 16; i++) { const l = i % 2 ? 1 : -1, m = M(caixa(1, 1, 1, .15), toon(FESTA[i % 7]), 0, 0, 0, G); m.castShadow = false; m.u = { x: l * (10.4 + hash(i + 7) * 3), y: -6 + (i >> 1) * 1.65 + hash(i + 17), z: -5 + hash(i + 27) * 5, e: .45 + hash(i + 37) * .75, i }; solta.push(m); }
const conf = confete3(G, 130, { cubos: true, z: -4 }), nL = tit.letras.length, JAN = 1.05, tL = i => 4.75 + i * JAN / Math.max(1, nL - 1); sombras(12, 1, 60);

/* giros com preparo e freio: 1 face a cada 0,62 s */
const GIROS = [1.95, 2.6, 3.25, 3.9]; const giro = t => GIROS.reduce((s, t0) => { const k = seg(t, t0 - .1, t0 + .42); return s + (k <= 0 ? 0 : k < .2 ? -.06 * Math.sin(k / .2 * PI) : back((k - .2) / .8, 1.2)); }, 0) * -PI / 2;
const ABRE = 4.42;
function monta(t) {
  const g = giro(t), sobe = eio(seg(t, 1.35, 1.8)), ab = seg(t, ABRE, ABRE + .75), k = eio(seg(t, ABRE, ABRE + 1.1)), f = eio(seg(t, 5.2, DUR)), fim = eio(seg(t, DUR - .8, DUR)), pul = GIROS.reduce((s, t0) => s + Math.sin(seg(t, t0, t0 + .42) * PI), 0) * .35, yC = -.6 + sobe * .5 + pul + Math.sin(t * 2.4) * .06 * sobe;
  U.halo.value = lerp(.35, .55, k) + batida(t, ABRE + .1, .7) * .7; U.raios.value = lerp(.25, .9, k); U.estrelas.value = 1; U.centro.value.set(.5, lerp(.48, .5, k));
  cam.fov = 42; const yaw = lerp(lerp(1.0, .3, eio(seg(t, 0, 1.75))), lerp(-.07, .07, f), k), dist = lerp(lerp(20, 13.4, eio(seg(t, .2, 1.8))), lerp(19.4, 18.4, f) - fim * 3, k), alt = lerp(lerp(5.5, 2.6, eio(seg(t, 0, 1.8))), .2, k); cam.position.set(Math.sin(yaw) * dist, alt, Math.cos(yaw) * dist); cam.lookAt(0, lerp(-.75, 0, k), 0);
  sol.position.set(lerp(-6, 7, eio(seg(t, 6.6, 9.6))), 11, 12); sol.target.position.set(0, 0, 0);
  PED.position.y = -5.2 - ein(seg(t, ABRE + .1, ABRE + 1)) * 9; PED.visible = t < ABRE + 1; aros.forEach((a, i) => { a.brilho = .35 + .55 * Math.max(0, Math.sin(t * 5 - i * 1.2)); });
  /* cubinhos → cubo */
  const cheio = t > 1.42; CUB.visible = t < 1.5; CUB.position.y = yC; if (CUB.visible) mini.forEach(m => { const d = m.u, e = eout(seg(t, d.t0, d.t0 + .62)), v = 1 - e, a = d.a + v * 2.2; m.position.set(d.x + Math.cos(a) * d.d * v, d.y + d.h * v, d.z + Math.sin(a) * d.d * v); m.rotation.set(d.g * v, d.g * 1.3 * v, 0); m.scale.setScalar(lerp(.55, 1, e) * (1 - .06 * batida(t, 1.3, .15))); });
  /* faces: entram crescendo por cima dos cubinhos, giram e se abrem */
  const nasc = back(seg(t, 1.36, 1.72), 1.4); CX.visible = t > 1.36 && t < ABRE + 1.5; CX.position.set(0, yC, 0); CX.rotation.y = g; CX.scale.setScalar(lerp(1.0, 1.03, nasc));
  const cai = ein(seg(t, ABRE + .55, ABRE + 1.45)), dob = (n, m) => back(seg(t, ABRE + n, ABRE + n + .5), .9) * PI / 2 * m; F.frente.rotation.x = dob(.0, 1); F.dir.rotation.x = dob(.08, 1); F.esq.rotation.x = dob(.08, 1); F.tras.rotation.x = dob(.16, 1); F.cima.rotation.x = -PI / 2 + dob(.02, .95); CX.position.y -= cai * 14; CX.rotation.x = 0;
  for (const n in F) F[n].f.children.forEach(m => { if (m.brilho !== undefined) m.brilho = .55 + .3 * Math.sin(t * 6); }); miolo.scale.setScalar(ab > 0 ? eout(seg(t, ABRE, ABRE + .3)) * (1 - eio(seg(t, ABRE + .3, ABRE + .75))) + Z : Z);
  /* textos: primeiro presos na face, depois voam para o lugar */
  const preso = (o, a, e, y, z) => { const b = a + g; o.position.set(Math.sin(b) * (m2 + z), yC + y, Math.cos(b) * (m2 + z)); o.rotation.set(0, b, 0); o.scale.setScalar(e * nasc + Z); o.visible = t > 1.36 && Math.cos(b) > -.2; };
  VOA.forEach((v, i) => { const e = seg(t, v.t, v.t + .6), h = v.o; preso(h, v.a, v.e, v.y, .24);
    if (t > ABRE) { { const c = eout(e); h.visible = e > 0; h.position.set(0, lerp(yC, v.dest[1], c) + Math.sin(e * PI) * .5, lerp(0, v.dest[2], c) + Math.sin(e * PI) * 4); h.rotation.set(lerp(-PI, 0, back(e, 1.2)), 0, 0); h.scale.setScalar(lerp(.1, 1, back(e, 1.4))); } }
    if (t > v.t + .6) { h.position.y += Math.sin(t * 1.5 + i) * .04 * seg(t, v.t + .6, v.t + 1.2); h.rotation.y = Math.sin(t * 1.1 + i) * .05 * seg(t, v.t + .6, v.t + 1.2); } });
  preso(icone, 0, 1, .75, .16); if (t > ABRE) { const c = seg(t, ABRE, ABRE + .22); icone.visible = c < 1; icone.scale.setScalar(1 - ein(c) + Z); }
  tit.position.y = A.tit; tit.letras.forEach((p, i) => { const e = seg(t, tL(i), tL(i) + .6), c = eout(e), v = seg(t, 6.4, 7.1), s = Math.sin(e * PI); p.visible = e > 0; p.position.set(lerp(0, p.x0, c), lerp(-A.tit, p.y0, c) + s * 1.6 + Math.sin(t * 2.3 - i * .42) * .06 * v, s * 5); p.rotation.set(lerp(PI * 1.5, 0, back(e, 1.2)), lerp((i % 2 ? 1 : -1) * 2.5, 0, c) + Math.sin(t * 1.7 + i * .4) * .04 * v, 0); p.scale.setScalar(lerp(.12, 1, c) * (1 + .1 * batida(t, 7.1 + i * .03, .3))); });
  /* cubo de neon e cubinhos soltos */
  { const e = back(seg(t, 5.5, 6.5), 1.2); NE.visible = t > 5.5; NE.position.set(0, 0, -21); NE.rotation.set(.42 + Math.sin(t * .5) * .12, t * .42, .2); NE.scale.setScalar(e + Z); vn.forEach(m => { if (m.e !== undefined) m.brilho = .4 + .3 * Math.sin(t * 3 + m.e * 2); }); }
  solta.forEach(m => { const d = m.u, e = back(seg(t, 5.0 + d.i * .05, 5.7 + d.i * .05)); m.visible = e > 0; m.position.set(d.x * lerp(.2, 1, e), d.y * lerp(.2, 1, e) + Math.sin(t * 1.2 + d.i) * .35, d.z); m.rotation.set(t * .7 + d.i, t * .9 + d.i * 2, 0); m.scale.setScalar(d.e * e + Z); });
  conf(t - 6.75); U.clarao.value = Math.max(Math.pow(1 - seg(t, 0, .25), 2) * .5, batida(t, ABRE + .12, .45) * .85, Math.pow(seg(t, DUR - .5, DUR), 2.2));
}
const sons = [[.05, 'zum'], [.2, 'whoosh'], [1.36, 'pop'], ...GIROS.map(x => [x, 'whoosh']), ...GIROS.map(x => [x + .38, 'tec']), [ABRE, 'voa'], [5.0, 'pop'], [5.6, 'pop'], [6.08, 'whoosh'], [6.75, 'ding'], [9.4, 'sino']]; for (let i = 0; i < nL; i += 2) sons.push([tL(i) + .4, 'tec']);
iniciar(monta, sons);

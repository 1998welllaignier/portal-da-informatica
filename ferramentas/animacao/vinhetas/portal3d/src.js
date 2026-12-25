/* 🎞️ VINHETA "O PORTAL", toda em 3D (pedido do professor em 25/12/2026: "chique, top, padrão Tabajara", 10 s)
   0–2,8 s: voo por um túnel de aros de luz, com teclas, mouses, monitores, chips e pen drives passando, até um anel-portal; clarão.
   2,8–10 s: do outro lado, a MISSÃO cai e quica, as letras do título giram e se encaixam uma a uma, entram a série e o nome do
   professor, dois canhões de confete, a luz varre as letras e, no fim, tudo vira luz. */
import { THREE, VN, DUR, NOME, seg, lerp, eio, eout, back, quica, hash, batida, Z, toon, basico, COR, FESTA, M, luzM, caixa, letras3, titulo3, alturas, placa, tecla, rato, monitor, chip, pendrive, confete3, S, cam, sol, U, iniciar } from '../base3d/base.js';
const TP = 2.8, FUNDO = -78;

function redemoinho() { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'), R = 512;
  const gr = c.createRadialGradient(R, R, 0, R, R, R); [[0, '#fff7cc'], [.14, '#ffd84d'], [.4, '#7c3aed'], [.8, '#1e3a8a'], [1, '#0b1437']].forEach(p => gr.addColorStop(...p)); c.fillStyle = gr; c.fillRect(0, 0, 1024, 1024);
  const cores = ['#22d3ee', '#ff5fb0', '#ffd84d', '#a78bfa', '#ffffff']; c.lineCap = 'round'; c.globalAlpha = .55;
  for (let b = 0; b < 10; b++) { c.strokeStyle = cores[b % 5]; for (let k = 0; k < 3; k++) { c.lineWidth = 22 - k * 6; c.beginPath(); for (let i = 0; i <= 120; i++) { const v = i / 120, a = b / 10 * Math.PI * 2 + v * 4.2 + k * .05, q = 40 + v * 460; c.lineTo(R + Math.cos(a) * q, R + Math.sin(a) * q); } c.stroke(); } }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; }
const redTx = redemoinho();
function portal(R, tubo) { const g = new THREE.Group(); M(new THREE.TorusGeometry(R, tubo, 24, 140), toon(COR.amarelo), 0, 0, 0, g); M(new THREE.TorusGeometry(R - tubo * 1.1, tubo * .28, 12, 140), toon(COR.laranja), 0, 0, tubo * .2, g); g.luzes = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = luzM(caixa(tubo * .62, tubo * .62, tubo * .5, .08), i % 2 ? COR.ciano : COR.rosa, .5, Math.cos(a) * R, Math.sin(a) * R, tubo * .82, g); b.rotation.z = a; g.luzes.push(b); }
  g.disco = M(new THREE.CircleGeometry(R - tubo * .9, 96), basico({ map: redTx }), 0, 0, -.05, g); g.disco.brilho = .22; return g; }

/* ---------- túnel ---------- */
const TUN = new THREE.Group(); S.add(TUN); const itens = [], aros = [], riscos = [], LET = 'PORTALINFORMATICA';
for (let i = 0; i < 74; i++) { const tipo = [0, 1, 0, 2, 0, 3, 4, 0][i % 8], o = tipo === 0 ? tecla(LET[i % LET.length], FESTA[i % 7]) : [null, rato, monitor, chip, pendrive][tipo]();
  o.scale.setScalar([1.15, 1.25, .8, .72, 1.05][tipo]); o.u = { z: -5 - i * .96, a: i * 2.39996, rad: 3.1 + hash(i + 70) * 2.6, vx: (hash(i) - .5) * 3, vy: (hash(i + 9) - .5) * 3.4, ph: hash(i + 3) * 6 }; TUN.add(o); itens.push(o); }
for (let i = 0; i < 12; i++) { const a = luzM(new THREE.TorusGeometry(7.4, .1, 8, 6), [COR.ciano, COR.rosa, COR.roxo, COR.amarelo][i % 4], .9, 0, 0, -4 - i * 6.2, TUN); a.semLinha = true; aros.push(a); }
for (let i = 0; i < 60; i++) { const a = hash(i + 800) * Math.PI * 2, q = 4.6 + hash(i + 820) * 2.6, m = luzM(new THREE.BoxGeometry(.04, .04, 3.4), [COR.branco, COR.ciano, COR.rosa][i % 3], .6, Math.cos(a) * q, Math.sin(a) * q, -hash(i + 840) * 74, TUN); m.semLinha = true; riscos.push(m); }
const pT = portal(4.6, .55); pT.position.z = FUNDO; TUN.add(pT);

/* ---------- palco ---------- */
const PAL = new THREE.Group(); S.add(PAL); const pG = portal(10, .72); pG.position.set(0, 0, -9); PAL.add(pG);
const soltos = [[monitor, -11.6, 4.1, 1.05], [() => tecla('A', COR.rosa), -12.2, -.6, 1.35], [rato, -11, -4.6, 1.6], [chip, 11.8, 4.2, .95], [pendrive, 12, -.4, 1.35], [() => tecla('7', COR.ciano), 11, -4.7, 1.35]].map(([f, x, y, e], i) => { const o = f(); o.u = { x, y, e, i }; PAL.add(o); return o; });
const topo = letras3('PORTAL DA INFORMÁTICA', COR.branco, .72, .2), mis = letras3(VN.missao.toUpperCase(), COR.ciano, 1.35, .42), tit = titulo3(VN.titulo.toUpperCase(), 17.2), serie = placa(VN.serie, 3.1, 1.06, .42, COR.branco, COR.navy, .6), prof = placa(NOME, 8.6, 1.16, .42, COR.amarelo, COR.navy, .64), A = alturas(tit);
PAL.add(topo, mis, tit, serie, prof); const conf = confete3(PAL, 130), nL = tit.letras.length, JAN = 1.5, tL = i => 3.95 + i * JAN / Math.max(1, nL - 1);

function monta(t) {
  const tun = t < TP; TUN.visible = tun; PAL.visible = !tun;
  if (tun) {
    const k = t / TP, z = lerp(1, FUNDO + .6, k * .62 + .38 * k * k * k); cam.fov = lerp(62, 78, k * k); cam.up.set(Math.sin(t * .9) * .16, 1, 0); cam.position.set(Math.sin(t * 1.5) * .5, Math.cos(t * 1.3) * .35, z); cam.lookAt(0, 0, z - 14);
    itens.forEach(o => { const d = o.u, a = d.a + t * .5; o.position.set(Math.cos(a) * d.rad, Math.sin(a) * d.rad * .82, d.z); o.rotation.set(d.ph + t * d.vx, d.ph * 1.3 + t * d.vy, t * .4); o.visible = d.z < z - .8; });
    aros.forEach((a, i) => { a.rotation.z = t * (i % 2 ? .5 : -.5) + i * .3; }); riscos.forEach(m => { m.visible = m.position.z < z - 3; }); pT.rotation.z = t * .35; pT.disco.rotation.z = -t * 2.4;
    sol.position.set(-6, 8, z + 6); sol.target.position.set(0, 0, z - 8); U.clarao.value = Math.max(Math.pow(1 - seg(t, 0, .3), 2) * .9, Math.pow(seg(t, TP - .3, TP), 2) * 1.05); U.halo.value = .35; U.raios.value = .5; return;
  }
  const u = t - TP, k = eio(seg(t, TP, DUR)), tr = batida(t, 3.42, .3) * Math.sin(t * 70) * .1, yaw = lerp(-.1, .08, k), dist = lerp(19.8, 18.3, k) - eio(seg(t, DUR - .8, DUR)) * 3 + ein2(1 - seg(t, TP, TP + .7)) * -9;
  cam.fov = 42; cam.up.set(0, 1, 0); cam.position.set(Math.sin(yaw) * dist, .25 + Math.sin(u * .9) * .25 + tr, Math.cos(yaw) * dist); cam.lookAt(0, tr * .6, 0);
  pG.rotation.z = u * .15; pG.disco.rotation.z = -u * 1.05; pG.disco.material.color.setScalar(lerp(1, .36, eio(seg(t, 3.7, 4.4)))); pG.disco.brilho = lerp(.22, .05, seg(t, 3.7, 4.4)); pG.luzes.forEach((b, i) => { b.brilho = .25 + .75 * Math.max(0, Math.sin(u * 5 - i * Math.PI / 4)); });
  soltos.forEach(o => { const d = o.u, e = back(seg(t, 3.1 + d.i * .12, 3.8 + d.i * .12)); o.position.set(d.x * lerp(1.5, 1, e), d.y + Math.sin(u * 1.3 + d.i * 1.7) * .35, -2.5); o.rotation.set(.45 + Math.sin(u * .9 + d.i) * .35, Math.sin(u * .7 + d.i * 2) * .7 + (d.x < 0 ? .4 : -.4), Math.sin(u * .8 + d.i) * .25); o.scale.setScalar(d.e * e + Z); });
  topo.position.set(0, A.topo + Math.sin(u * 1.4) * .05, 0); topo.letras.forEach((p, i) => { const e = back(seg(t, TP + .1 + i * .018, TP + .5 + i * .018)); p.scale.setScalar(e + Z); });
  { const q = seg(t, 3.12, 4.0), sq = batida(t, 3.42, .14) * .28; mis.visible = q > 0; mis.position.set(0, lerp(10, A.mis, quica(q)), .5); mis.rotation.y = Math.sin(u * 1.1) * .05; mis.scale.set(1 + sq * .5, 1 - sq, 1); }
  tit.position.y = A.tit; tit.letras.forEach((p, i) => { const e = seg(t, tL(i), tL(i) + .5), v = seg(t, 5.9, 6.7); p.visible = e > 0; p.rotation.set(lerp(-Math.PI * 1.1, 0, back(e, 1.4)), Math.sin(u * 1.7 + i * .4) * .05 * v, 0); p.position.y = p.y0 + lerp(2.2, 0, eout(e)) + Math.sin(u * 2.3 - i * .42) * .07 * v; p.position.z = lerp(5, 0, eout(e)); p.scale.setScalar(lerp(.5, 1, eout(e)) * (1 + .1 * batida(t, 7.2 + i * .03, .3))); });
  { const e = back(seg(t, 5.6, 6.05)); serie.scale.setScalar(e + Z); serie.position.set(0, A.serie + Math.sin(u * 1.6) * .04, .4); serie.rotation.y = Math.sin(u * 1.2) * .1; }
  { const e = seg(t, 6.0, 6.7); prof.visible = e > 0; prof.position.set(0, A.prof + Math.sin(u * 1.5 + 1) * .04, .4); prof.rotation.set(lerp(Math.PI, 0, back(e, 1.3)), Math.sin(u * 1.1 + .6) * .06, 0); prof.scale.setScalar(lerp(.4, 1, eout(e))); }
  conf(t - 6.75); const ls = seg(t, 6.6, 9.6); sol.position.set(lerp(-9, 10, eio(ls)), lerp(9, 7, ls), 11); sol.target.position.set(0, 0, 0);
  U.clarao.value = Math.max(Math.pow(1 - seg(t, TP, TP + .5), 2) * 1.05, Math.pow(seg(t, DUR - .5, DUR), 2.2)); U.halo.value = .45; U.raios.value = lerp(.3, 1, seg(t, 5.8, 7));
}
function ein2(k) { return k * k; }
const sons = [[.05, 'zum'], [.35, 'whoosh'], [1.4, 'whoosh'], [2.45, 'voa'], [3.12, 'desce'], [3.42, 'pop'], [5.6, 'pop'], [6.0, 'whoosh'], [6.75, 'ding'], [9.4, 'sino']]; for (let i = 0; i < nL; i += 2) sons.push([tL(i) + .3, 'tec']);
iniciar(monta, sons);

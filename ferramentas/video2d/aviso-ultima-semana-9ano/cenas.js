const CENAS = [
 { chip: "📢 AVISO", fala: F0, sfx: [[.1, "sino"], [em(F0, "última"), "alerta"]],
   draw(t, D) { const ul = em(F0, "última"); g.save(); camera(t, [[0, 640, 330, .9], [ul, 800, 380, 1.05]]); salaInfo(t); profW(lerp(-150, 640, out(cl(t / 1.4))), 600, 1.35, t, { braco: t > .9 ? -2.6 + Math.sin(t * 9) * .25 : -.3, fala: t > .3 && t < D - .8 }); calendario(1010, 400, .9, t, 1, 0); g.restore();
     if (t > ul) palavra("NOSSA ÚLTIMA SEMANA DE INFORMÁTICA", 640, 150, seg(t, ul, ul + .4), 44); } },
 { chip: "📢 MAIS ESPECIAL", fala: F1, sfx: [[.1, "pop"], [em(F1, "especial"), "ding"], [em(F1, "Ensino"), "festa"]],
   draw(t, D) { const es = em(F1, "especial"), en = em(F1, "Ensino"); g.save(); camera(t, [[0, 640, 360, 1]]); patio(t); g.restore(); vinheta(.3);
     const deg = ["6º", "7º", "8º", "9º"]; deg.forEach((d, i) => { const x = 300 + i * 220, y = 560 - i * 70, k = seg(t, .2 + i * .25, .6 + i * .25); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = i === 3 ? "#facc15" : "#fff"; g.strokeStyle = CONT; g.lineWidth = 5; rr(x - 100, y, 200, 720 - y, 10); g.fill(); g.stroke(); g.fillStyle = CONT; g.font = `900 40px ${F}`; g.textAlign = "center"; g.fillText(d, x, y + 50); g.restore(); });
     const q = cl((t - .4) / 2.4), sx = lerp(300, 960, q), sy = lerp(560, 350, q); boneco({ x: sx, y: sy, s: .55, camisa: "#2563eb", perna: Math.sin(t * 10) * (q < 1 ? 1 : 0), braco: q >= 1 ? -2.7 : -.3, bracoE: q >= 1 ? 2.7 : .3, pisca: pisca(t) });
     if (t > en) { palavra("A ÚLTIMA DO ENSINO FUNDAMENTAL!", 640, 150, seg(t, en, en + .4), 46); confete(t, en); } else if (t > es) palavra("AINDA MAIS ESPECIAL", 640, 150, seg(t, es, es + .4), 50); } },
 { chip: "📢 HOJE", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "aula"), "pop"], [em(F2, "atividade"), "pop"], [em(F2, "mostrem"), "festa"]],
   draw(t, D) { const au = em(F2, "aula"), at = em(F2, "atividade"), mo = em(F2, "mostrem"); g.save(); camera(t, [[0, 640, 360, 1]]); salaInfo(t); g.restore(); g.fillStyle = "rgba(10,16,36,.35)"; g.fillRect(0, 0, W, H);
     palavra("HOJE É UM DIA ESPECIAL!", 640, 120, seg(t, 0, .4), 54); cartao(380, 330, seg(t, au, au + .4), "📘", "AULA ESPECIAL", "#2563eb"); cartao(900, 330, seg(t, at, at + .4), "📝", "ATIVIDADE AVALIATIVA", "#dc2626");
     profW(140, 690, .95, t, { braco: t > mo ? -2.7 : -1.4, fala: t < D - .8 }); if (t > mo) placaShow("💪 MOSTREM TUDO O QUE APRENDERAM!", 640, 530, seg(t, mo, mo + .4), "#facc15"); } },
 { chip: "📢 OBRIGADO, 9º ANO", fala: F3, sfx: [[.1, "pop"], [em(F3, "crescer"), "pop"], [em(F3, "ajudar"), "ding"], [em(F3, "tecnologia"), "whoosh"], [em(F3, "forem") + .4, "voa"]],
   draw(t, D) { const cr = em(F3, "crescer"), aj = em(F3, "ajudar"), te = em(F3, "tecnologia"), fo = em(F3, "forem"); g.save(); camera(t, [[0, 640, 330, .95], [te, 640, 360, 1]]); patio(t);
     for (let i = 0; i < 10; i++) aluno(i, t, 0, 0, 0); profW(1180, 620, .74, t, { braco: -1.6, olhar: -1, fala: t < D - .8 });
     if (t > cr) for (let i = 0; i < 8; i++) { const k = ((t - cr) * .5 + i / 8) % 1; emo("💛", 150 + i * 140, 470 - k * 260, 26 * (1 - k) + 6); }
     if (t > te) ["💻", "📱", "🌐", "🤖", "🎮"].forEach((e, i) => { const k = cl((t - te - i * .2) / 1.6); if (k > 0) emo(e, 200 + i * 220, 480 - out(k) * 300, 46); });
     g.restore(); if (t > aj && t < te) palavra("CRESCER, APRENDER E AJUDAR", 640, 150, seg(t, aj - .6, aj - .2), 46); if (t > te) palavra("A TECNOLOGIA VAI COM VOCÊS!", 640, 150, seg(t, te, te + .4), 50); } },
 { chip: "", fala: F4, sfx: [[.1, "sino"], [em(F4, "Obrigado"), "pop"], [em(F4, "agora") - .6, "voa"], [em(F4, "agora"), "festa"], [em(F4, "formatura"), "festa"]],
   draw(t, D) { const ag = em(F4, "agora"), fm = em(F4, "formatura"), lev = seg(t, .2, 1), cap = seg(t, .9, 1.9), tv = ag - .2, voa = cl((t - tv) / Math.max(1.2, D - tv - .2));
     const sobe = io2(cl((t - tv - .3) / Math.max(.8, D - tv - .6))); g.save(); camera(t, [[0, 640, 360, 1], [D, 640, 360, 1]]); CAM.y = lerp(360, -1100, sobe); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(640, 360); g.translate(-640, -CAM.y); patio(t);
     const cabecas = []; for (let i = 0; i < 10; i++) cabecas.push(aluno(i, t, lev, cap, t > tv ? voa : 0)); profW(1180, 620, .74, t, { braco: t > tv && voa < .3 ? -2.9 : -2.6, bracoE: 2.6, capelo: cap });
     cabecas.forEach(([hx, hy, s], i) => capeloVoando(hx, hy, s, t, t > tv ? voa : 0, i));
     [[300, -700, "#facc15"], [900, -900, "#f472b6"], [620, -1150, "#60a5fa"], [1050, -1300, "#4ade80"]].forEach(([x, y, c], i) => fogos(t, tv + .6 + i * .35, x, y, c)); g.restore();
     if (t > tv) confete(t, tv); if (t > fm - .3) palavra("RUMO À FORMATURA! 🎓", 640, 330, seg(t, fm - .3, fm + .2), 70); } }
];

#!/usr/bin/env node
/* ============================================================
   🤖 ALUNO ROBÔ — varredura das atividades (23/12/2026, 🎬 Materiais e vídeos)
   Pedido do professor: "uma varredura completa de todas as apostilas para ver se está tudo certo, se tem algum erro",
   no estilo da varredura que joga cada jogo. Aqui o robô FAZ cada atividade no portal de verdade:
     1. monta a atividade como o aluno vê (sem erro no console);
     2. aperta o 🔑 Resolver do professor e depois o ✔ Verificar → tem de dar "certo"
        (se não der, o gabarito e o conferidor estão brigando);
     3. começa do zero e aperta ✔ Verificar → NÃO pode dar "certo" (atividade que já vem resolvida);
     4. numa tela de celular (360 px) a atividade não pode vazar para o lado;
     5. conferências dos dados (escolha com a certa dentro da lista e sem opção repetida, ligar sem par repetido,
        relembre apontando para uma atividade que existe…).
   Uso:  python3 -m http.server 8765   (na raiz do portal)
         node ferramentas/auditoria/aluno_robo.js [filtro-do-id]      (padrão: as apostilas 2027 do 3º e do 4º bim.)
   Saída: uma linha por problema e o resumo; JSON completo em /tmp/aluno_robo.json (ou ROBO_JSON).
   ============================================================ */
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.PORTAL_URL || "http://localhost:8765/";
const filtro = process.argv[2] || "2027-(3|4)bim";
(async () => {
  const ids = fs.readdirSync(__dirname + "/../../dados/atividades").filter(f => new RegExp(filtro).test(f)).map(f => f.replace(/\.js$/, ""));
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const errosPagina = []; pg.on("pageerror", e => errosPagina.push(e.message));
  await pg.goto(BASE); await pg.waitForFunction(() => window.PORTAL && window.PORTAL.tipos && window.PORTAL.carregarApostila, { timeout: 60000 });
  const todos = [];
  for (const aid of ids) {
    const r = await pg.evaluate(async aid => {
      const P = window.PORTAL; await P.carregarApostila(aid);
      const A = P.atividades[aid] || {}, out = [];
      const norm = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "").trim().toLowerCase();
      const ctx = () => ({ st: {}, salvar() {}, errou(m) { this.res = "errou"; this.msg = m; }, feedback(k, m) { this.fb = m; }, concluir(s, m) { this.res = s; this.msg = m; }, el: (() => { const x = document.createElement("div"); x.innerHTML = '<button data-a="verificar"></button>'; return x; })() });   // com o botão ✔ Verificar, como no portal
      const caixa = document.createElement("div"); caixa.style.cssText = "width:360px;position:absolute;left:0;top:0;background:#fff"; document.body.appendChild(caixa);
      for (const [mid, m] of Object.entries(A)) for (const [grupo, lista] of Object.entries(m)) if (Array.isArray(lista)) for (const [i, at] of lista.entries()) {
        if (!at || !at.tipo) continue; const onde = `${mid}.${grupo}[${i}]`, prob = (g, t) => out.push({ aid, onde, tipo: at.tipo, g, t, titulo: at.titulo || at.p || at.t || "" });
        const opiniao = at.tipo === "escolha" && (at.perguntas || []).length && at.perguntas.every(q => q.certo == null || q.certo < 0);   // "a missão de que mais gostei": qualquer resposta vale
        // ---- conferências dos dados ----
        if (at.tipo === "escolha") (at.perguntas || []).forEach((q, k) => { const op = q.opcoes || [], c = q.certo;
          if (op.length < 2) prob("❌", `pergunta ${k + 1} com menos de 2 opções`); else if (!opiniao && (typeof c !== "number" || c < 0 || c >= op.length)) prob("❌", `pergunta ${k + 1}: a certa está fora da lista`);
          const vistos = new Set(); op.forEach(o => { const t = norm(o.t || o); if (vistos.has(t)) prob("❌", `pergunta ${k + 1}: opção repetida "${t}"`); vistos.add(t); });
          if (!(at.perguntas || []).length) prob("❌", "escolha sem perguntas"); });
        if (at.tipo === "ligar") { const pares = at.pares || []; const e = new Set(), d = new Set(); pares.forEach(p => { const a = norm(p[0] || p.a), z = norm(p[1] || p.b); if (e.has(a)) prob("❌", "lado esquerdo repetido: " + a); if (d.has(z)) prob("⚠️", "lado direito repetido (duas ligações certas iguais): " + z); e.add(a); d.add(z); }); }
        if (at.tipo === "relembre") { const mm = A[at.de]; if (!mm) prob("❌", "relembre aponta para missão que não existe: " + at.de); }
        // ---- o robô faz a atividade ----
        const T = P.tipos[at.tipo]; if (!T) { if (at.tipo !== "relembre") prob("❌", "tipo que não existe no portal"); continue; }
        if (!T.render) continue;
        try {
          caixa.innerHTML = ""; const c1 = ctx(); T.render(caixa, at, c1);
          if (caixa.scrollWidth > caixa.clientWidth + 4) prob("⚠️", `no celular (360 px) vaza ${caixa.scrollWidth - caixa.clientWidth}px para o lado`);
          if (c1.verificar) { await c1.verificar(); if (c1.res === "certo" && !/info|autoavaliacao/.test(at.tipo)) prob("❌", "começando do zero, o Verificar já dá CERTO (atividade já vem resolvida)"); }
          const div2 = document.createElement("div"); document.body.appendChild(div2); const c2 = ctx(); T.render(div2, at, c2);
          if (opiniao) { (c2.st.esc = c2.st.esc || {}), at.perguntas.forEach((q, k) => { c2.st.esc[k] = 0; }); await c2.verificar(); if (!/certo|feito|enviado/.test(c2.res)) prob("❌", `opinião: escolher uma opção não conclui (${c2.res || "nada"}: ${String(c2.msg || "").slice(0, 100)})`); }
          else if (c2.resolver) { c2.resolver(); if (c2.verificar) { await c2.verificar(); if (c2.res !== "certo") prob("❌", `depois do Resolver, o Verificar NÃO dá certo (${c2.res || "nada"}: ${String(c2.msg || "").replace(/<[^>]+>/g, "").slice(0, 140)})`); } }
          div2.remove();
        } catch (e) { prob("❌", "erro ao montar/fazer: " + e.message.slice(0, 160)); }
      }
      caixa.remove();
      const n = Object.values(A).reduce((s, m) => s + Object.values(m).filter(Array.isArray).reduce((a, l) => a + l.filter(x => x && x.tipo).length, 0), 0);
      return { aid, n, out };
    }, aid);
    todos.push(r); console.log(`${r.aid}: ${r.n} atividades · ❌ ${r.out.filter(x => x.g === "❌").length} · ⚠️ ${r.out.filter(x => x.g === "⚠️").length}`);
    r.out.forEach(x => console.log(`   ${x.g} ${x.onde} (${x.tipo}) ${x.t}  «${String(x.titulo).replace(/<[^>]+>/g, "").slice(0, 70)}»`));
  }
  fs.writeFileSync(process.env.ROBO_JSON || "/tmp/aluno_robo.json", JSON.stringify(todos, null, 1));
  const N = todos.reduce((s, r) => s + r.n, 0), E = todos.reduce((s, r) => s + r.out.filter(x => x.g === "❌").length, 0), A2 = todos.reduce((s, r) => s + r.out.filter(x => x.g === "⚠️").length, 0);
  console.log(`\n🤖 ${ids.length} apostilas · ${N} atividades feitas · ❌ ${E} · ⚠️ ${A2} · erros da página: ${errosPagina.length}`); errosPagina.slice(0, 5).forEach(e => console.log("   página: " + e.slice(0, 200)));
  await b.close();
})();

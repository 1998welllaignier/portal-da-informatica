/* ============================================================
   SIMULAÇÕES INTERATIVAS ("Mão na massa")
   Tipos de atividade com correção automática, usados no início das
   missões da JK e no Modo Explorador.
   mensagens · cesar · grafo · bolha · adivinhe · permissoes ·
   medidor_senha · lampadas · bits · rota
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL, T = P.tipos;
  const { esc, md, shuffle } = P.util;

  /* ---------- 1. MENSAGENS: celular de mentira, aluno decide em cada mensagem ---------- */
  T.mensagens = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.r = st.r || {};
      const bts = at.botoes || [{ id: "G", rot: "🚩 Golpe" }, { id: "S", rot: "✅ Segura" }];
      const draw = () => {
        c.innerHTML = `<div class="sim-cel"><div class="sim-cel-top">${esc(at.app || "💬 Mensagens")}</div><div class="sim-cel-msgs">${at.itens.map((m, i) => {
          const r = st.r[i], ok = r && r === m.c;
          return `<div class="sim-msg ${r ? (ok ? "ok" : "erro") : ""}">${m.de === "" ? "" : `<div class="sim-de">${esc(m.de || "Desconhecido")}</div>`}<div class="sim-txt">${md(m.t)}</div>
            ${r ? `<div class="sim-fb">${ok ? "✔ Isso!" : "✖ Olhe de novo!"} ${m.why ? md(m.why) : ""}</div>` : ""}
            ${ok ? "" : `<div class="sim-bts">${bts.map(b => `<button type="button" data-i="${i}" data-b="${b.id}">${esc(b.rot)}</button>`).join("")}</div>`}</div>`; }).join("")}</div></div>`;
        c.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
          st.r[b.dataset.i] = b.dataset.b; if (b.dataset.b !== at.itens[b.dataset.i].c) st.tentativas = (st.tentativas || 0) + 1;
          ctx.salvar(); draw();
          if (at.itens.every((m, i) => st.r[i] === m.c) && !st.status) ctx.concluir("certo", at.okMsg || "Você acertou todas!");
        });
      };
      draw();
    }
  };

  /* ---------- 2. CESAR: roleta para cifrar/decifrar ---------- */
  T.sim_cesar = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.k = st.k || 0;
      const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const des = (t, k) => t.replace(/[A-Z]/g, ch => AB[(AB.indexOf(ch) - k + 26) % 26]);
      const draw = () => {
        const k = st.k, claro = des(at.cifrada, k), certo = claro === at.resposta;
        c.innerHTML = `<div class="sim-cesar"><p class="sim-cesar-msg">🔐 Mensagem secreta: <strong>${esc(at.cifrada)}</strong></p>
          <div class="sim-roleta"><button type="button" data-d="-1" aria-label="Diminuir chave">◀</button><span>Chave <strong>${k}</strong></span><button type="button" data-d="1" aria-label="Aumentar chave">▶</button></div>
          <div class="sim-fitas"><div>${[...AB].map(l => `<span>${l}</span>`).join("")}</div><div class="cif">${[...AB].map((l, i) => `<span>${AB[(i + k) % 26]}</span>`).join("")}</div></div>
          <p class="sim-legenda">Linha de cima: letra normal · linha de baixo: letra cifrada (andou ${k} casa${k === 1 ? "" : "s"})</p>
          <p class="sim-cesar-res ${certo ? "ok" : ""}">Decifrando: <strong>${esc(claro)}</strong>${certo ? " 🎉" : ""}</p></div>`;
        c.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { st.k = (st.k + +b.dataset.d + 26) % 26; ctx.salvar(); draw(); if (des(at.cifrada, st.k) === at.resposta && !st.status) ctx.concluir("certo", `Você achou a chave ${st.k}!`); });
      };
      draw();
    }
  };

  /* ---------- 3. GRAFO: clicar nos lugares para montar o caminho mais curto ---------- */
  T.sim_grafo = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.cam = st.cam || [at.inicio];
      const V = at.vertices, E = at.arestas;
      const peso = (a, b) => { const e = E.find(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a)); return e ? e[2] : null; };
      const total = () => st.cam.slice(1).reduce((s, v, i) => s + peso(st.cam[i], v), 0);
      const draw = () => {
        const ult = st.cam[st.cam.length - 1];
        const naCam = (a, b) => st.cam.some((v, i) => i && ((st.cam[i - 1] === a && v === b) || (st.cam[i - 1] === b && v === a)));
        c.innerHTML = `<div class="sim-grafo"><svg viewBox="0 0 400 260" role="img" aria-label="Mapa com lugares e ruas">
          ${E.map(([a, b, w]) => { const A = V[a], B = V[b]; return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" class="${naCam(a, b) ? "cam" : ""}"/><text x="${(A.x + B.x) / 2}" y="${(A.y + B.y) / 2 - 6}" class="peso">${w}</text>`; }).join("")}
          ${Object.entries(V).map(([id, v]) => `<g class="v ${st.cam.includes(id) ? "no" : ""} ${id === ult ? "ult" : ""} ${peso(ult, id) !== null && !st.cam.includes(id) ? "pode" : ""}" data-v="${id}" tabindex="0" role="button" aria-label="${esc(v.nome)}"><circle cx="${v.x}" cy="${v.y}" r="24"/><text x="${v.x}" y="${v.y + 6}" class="ic">${v.ic}</text><text x="${v.x}" y="${v.y + 42}" class="nm">${esc(v.nome)}</text></g>`).join("")}
        </svg><p class="sim-legenda">Caminho: <strong>${st.cam.map(v => V[v].nome).join(" → ")}</strong> · Soma: <strong>${total()}</strong> ${esc(at.unidade || "")} <button type="button" class="btn btn-link btn-peq" data-limpar>↺ Recomeçar</button></p></div>`;
        c.querySelectorAll("[data-v]").forEach(g => { const f = () => { const v = g.dataset.v; const u = st.cam[st.cam.length - 1]; if (peso(u, v) === null || st.cam.includes(v)) return; st.cam.push(v); ctx.salvar(); draw(); }; g.onclick = f; g.onkeydown = e => { if (e.key === "Enter") f(); }; });
        c.querySelector("[data-limpar]").onclick = () => { st.cam = [at.inicio]; ctx.salvar(); draw(); };
      };
      ctx.resolver = () => { if (at.solucao) { st.cam = at.solucao.slice(); ctx.salvar(); draw(); } };
      ctx.verificar = () => {
        if (st.cam[st.cam.length - 1] !== at.fim) return ctx.errou(`O caminho ainda não chegou em ${V[at.fim].nome}.`);
        if (total() > at.menor) return ctx.errou(`Chegou! Mas a soma deu ${total()}. Existe um caminho com soma menor. Lembre: mais paradas não quer dizer mais longe.`);
        ctx.concluir("certo", `Caminho mais curto: soma ${total()}! É assim que o aplicativo de mapas escolhe a rota.`);
      };
      draw();
    }
  };

  /* ---------- 4. BOLHA: ordenar trocando vizinhos ---------- */
  T.sim_bolha = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.v = st.v || at.valores.slice(); st.trocas = st.trocas || 0;
      const cmp = (a, b) => typeof a === "number" ? a - b : String(a).localeCompare(String(b), "pt");
      const ok = () => st.v.every((x, i) => !i || cmp(st.v[i - 1], x) <= 0);
      const draw = () => {
        c.innerHTML = `<div class="sim-bolha"><div class="sim-cartas">${st.v.map((x, i) => `<span class="sim-carta">${esc(x)}</span>${i < st.v.length - 1 ? `<button type="button" class="sim-troca" data-i="${i}" aria-label="Trocar ${esc(x)} e ${esc(st.v[i + 1])}">⇄</button>` : ""}`).join("")}</div>
          <p class="sim-legenda">Trocas feitas: <strong>${st.trocas}</strong> ${ok() ? "· ✔ Em ordem!" : ""} <button type="button" class="btn btn-link btn-peq" data-limpar>↺ Recomeçar</button></p></div>`;
        c.querySelectorAll(".sim-troca").forEach(b => b.onclick = () => { const i = +b.dataset.i; [st.v[i], st.v[i + 1]] = [st.v[i + 1], st.v[i]]; st.trocas++; ctx.salvar(); draw(); if (ok() && !st.status) ctx.concluir("certo", `Ordenado com ${st.trocas} trocas!`); });
        c.querySelector("[data-limpar]").onclick = () => { st.v = at.valores.slice(); st.trocas = 0; ctx.salvar(); draw(); };
      };
      draw();
    }
  };

  /* ---------- 5. ADIVINHE: busca binária ---------- */
  T.sim_adivinhe = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st, max = at.max || 100;
      if (!st.alvo || st.alvo > max) { st.alvo = 1 + Math.floor(Math.random() * max); st.chutes = []; }
      const draw = () => {
        const acertou = st.chutes.includes(st.alvo);
        let lo = 1, hi = max; st.chutes.forEach(x => { if (x < st.alvo) lo = Math.max(lo, x + 1); if (x > st.alvo) hi = Math.min(hi, x - 1); });
        c.innerHTML = `<div class="sim-adiv"><p>Pensei num número de <strong>1 a ${max}</strong>. Chute sempre o <strong>meio</strong> do que sobrou!</p>
          <div class="sim-faixa"><span>Pode ser de <strong>${lo}</strong> a <strong>${hi}</strong></span></div>
          ${acertou ? "" : at.botoes ? `<div class="sim-nums">${Array.from({ length: max }, (_, k) => k + 1).map(n => `<button type="button" class="sim-num" data-n="${n}" ${n < lo || n > hi || st.chutes.includes(n) ? "disabled" : ""}>${n}</button>`).join("")}</div>` : `<div class="ex-busca"><input type="number" min="1" max="${max}" id="chute" placeholder="Seu chute" inputmode="numeric"><button type="button" class="btn btn-ok" id="ch">Chutar</button></div>`}
          <ol class="sim-chutes">${st.chutes.map(x => `<li>${x} → ${x === st.alvo ? "🎉 acertou!" : x < st.alvo ? "⬆️ é maior" : "⬇️ é menor"}</li>`).join("")}</ol>
          ${acertou ? `<button type="button" class="btn btn-link" data-nov>↺ Jogar de novo</button>` : ""}</div>`;
        const inp = c.querySelector("#chute");
        c.querySelectorAll("[data-n]").forEach(b => b.onclick = () => chutar(+b.dataset.n));
        if (inp) { const go = () => chutar(parseInt(inp.value, 10)); c.querySelector("#ch").onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); }; }
        function chutar(x) { if (!(x >= 1 && x <= max)) return; st.chutes.push(x); ctx.salvar(); draw();
          if (x === st.alvo && !st.status) { const n = st.chutes.length; ctx.concluir("certo", n <= (at.meta || 7) ? `Acertou em ${n} chutes. Isso é busca binária! 🚀` : `Acertou em ${n} chutes. Dica: chutando sempre o meio, dá para acertar em até ${at.meta || 7}.`); } }
        const nv = c.querySelector("[data-nov]"); if (nv) nv.onclick = () => { st.alvo = 0; T.sim_adivinhe.render(c, at, ctx); };
      };
      draw();
    }
  };

  /* ---------- 6. PERMISSÕES: celular de mentira, permitir ou negar ---------- */
  T.permissoes = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.r = st.r || {};
      const draw = () => {
        c.innerHTML = `<div class="sim-cel"><div class="sim-cel-top">⚙️ Instalando aplicativos</div><div class="sim-cel-msgs">${at.itens.map((p, i) => {
          const r = st.r[i], ok = r && r === p.c;
          return `<div class="sim-msg sim-perm ${r ? (ok ? "ok" : "erro") : ""}"><div class="sim-de">${p.ic} ${esc(p.app)}</div><div class="sim-txt">quer acessar: <strong>${esc(p.pede)}</strong></div>
            ${r ? `<div class="sim-fb">${ok ? "✔" : "✖ Pense: o aplicativo precisa mesmo disso?"} ${p.why ? md(p.why) : ""}</div>` : ""}
            ${ok ? "" : `<div class="sim-bts"><button type="button" data-i="${i}" data-b="S">✅ Permitir</button><button type="button" data-i="${i}" data-b="N">⛔ Negar</button></div>`}</div>`; }).join("")}</div></div>`;
        c.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { st.r[b.dataset.i] = b.dataset.b; ctx.salvar(); draw(); if (at.itens.every((p, i) => st.r[i] === p.c) && !st.status) ctx.concluir("certo", "Você protegeu os seus dados! Só permita o que o aplicativo realmente precisa."); });
      };
      draw();
    }
  };

  /* ---------- 7. MEDIDOR DE SENHA ---------- */
  T.medidor_senha = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st;
      c.innerHTML = `<div class="sim-senha"><p class="aviso-senha">⚠️ Invente uma senha de mentira. <strong>Nunca</strong> digite a sua senha de verdade.</p>
        <input type="text" id="sx" autocomplete="off" spellcheck="false" placeholder="Digite uma senha inventada" aria-label="Senha inventada">
        <div class="sim-medidor"><span></span></div><p class="sim-forca"></p><ul class="sim-reqs"></ul></div>`;
      const inp = c.querySelector("#sx"), bar = c.querySelector(".sim-medidor span"), fz = c.querySelector(".sim-forca"), rq = c.querySelector(".sim-reqs");
      const mn = +at.min || 8, R = [[mn + " caracteres ou mais", s => s.length >= mn],   /* 🔐 19/12/2026: mínimo pela atividade (`min`), padrão 8 */ ["letra maiúscula", s => /[A-Z]/.test(s)], ["letra minúscula", s => /[a-z]/.test(s)], ["número", s => /\d/.test(s)], ["símbolo (! @ # $ …)", s => /[^A-Za-z0-9]/.test(s)], ["sem sequências fáceis (123, abc, senha)", s => s.length > 0 && !/123|abc|senha|qwe|111|000/i.test(s)]];
      const upd = () => {
        const s = inp.value, n = R.filter(r => r[1](s)).length;
        const nv = [["Muito fraca", "#dc2626"], ["Muito fraca", "#dc2626"], ["Fraca", "#f97316"], ["Fraca", "#f97316"], ["Média", "#eab308"], ["Forte", "#22c55e"], ["Muito forte 💪", "#16a34a"]][n];
        bar.style.width = (n / 6 * 100) + "%"; bar.style.background = nv[1]; fz.textContent = s ? "Força: " + nv[0] : "";
        rq.innerHTML = R.map(r => `<li class="${r[1](s) ? "ok" : ""}">${r[1](s) ? "✔" : "○"} ${r[0]}</li>`).join("");
        if (n === 6 && !st.status) { st.forte = true; ctx.concluir("certo", "Senha muito forte! Agora você sabe montar uma. (Não use esta de verdade: ela já apareceu na tela.)"); }
      };
      inp.oninput = upd; upd();
      if (st.status) fz.textContent = "✔ Você já montou uma senha muito forte.";
    }
  };

  /* ---------- 8. LÂMPADAS: E / OU com interruptores ---------- */
  T.lampadas = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.f = st.f || 0; st.s = st.s || [false, false];
      const draw = () => {
        const fase = at.fases[st.f];
        if (!fase) { c.innerHTML = `<p class="sim-legenda">🎉 Todas as lâmpadas certas!</p>`; return; }
        const [a, b] = st.s, acesa = fase.op === "E" ? a && b : fase.op === "OU" ? a || b : !a;
        c.innerHTML = `<div class="sim-lamp"><p class="sim-fase">Fase ${st.f + 1} de ${at.fases.length}: ${md(fase.pede)}</p>
          <div class="sim-circ"><button type="button" class="sim-int ${a ? "on" : ""}" data-k="0">A<br>${a ? "LIGADO" : "desligado"}</button>
          ${fase.op !== "NAO" ? `<span class="sim-op">${fase.op}</span><button type="button" class="sim-int ${b ? "on" : ""}" data-k="1">B<br>${b ? "LIGADO" : "desligado"}</button>` : `<span class="sim-op">NÃO</span>`}
          <span class="sim-seta">→</span><span class="sim-bulbo ${acesa ? "acesa" : ""}">💡</span></div>
          <button type="button" class="btn btn-ok" data-ok>Pronto!</button></div>`;
        c.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { st.s[+x.dataset.k] = !st.s[+x.dataset.k]; ctx.salvar(); draw(); });
        c.querySelector("[data-ok]").onclick = () => {
          const certo = fase.quer(st.s[0], st.s[1]);
          if (!certo) { ctx.errou(fase.dica || "Ainda não. Olhe de novo o que a fase pede."); return; }
          ctx.feedback("ok", "Isso! " + (fase.why || ""));
          st.f++; st.s = [false, false]; ctx.salvar();
          if (st.f >= at.fases.length) ctx.concluir("certo", "Você dominou o E, o OU e o NÃO!"); else draw();
        };
      };
      draw();
    }
  };

  /* ---------- 8b. BITS: acender lâmpadas (1) e apagar (0) para formar um número ---------- */
  T.bits = {
    auto: true,
    render(c, at, ctx) {
      const val = at.valores || [8, 4, 2, 1];
      const st = ctx.st; st.f = st.f || 0; st.s = st.s && st.s.length === val.length ? st.s : val.map(() => false);
      const draw = () => {
        const fase = at.fases[st.f];
        if (!fase) { c.innerHTML = `<p class="sim-legenda">🎉 Todos os números certos!</p>`; return; }
        const soma = val.reduce((t, v, i) => t + (st.s[i] ? v : 0), 0);
        c.innerHTML = `<div class="sim-lamp"><p class="sim-fase">Fase ${st.f + 1} de ${at.fases.length}: ${md(fase.pede)}</p>
          <div class="sim-circ sim-bits">${val.map((v, i) => `<button type="button" class="sim-int ${st.s[i] ? "on" : ""}" data-k="${i}" aria-pressed="${st.s[i]}" aria-label="Lâmpada que vale ${v}: ${st.s[i] ? "acesa, bit 1" : "apagada, bit 0"}"><span class="sim-bulbo ${st.s[i] ? "acesa" : ""}" aria-hidden="true">💡</span><br>vale ${v}<br><b>${st.s[i] ? 1 : 0}</b></button>`).join("")}</div>
          <p class="sim-legenda">Bits: <strong>${st.s.map(x => x ? 1 : 0).join("")}</strong> · Soma das lâmpadas acesas: <strong>${soma}</strong></p>
          <button type="button" class="btn btn-ok" data-ok>Pronto!</button></div>`;
        c.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { st.s[+x.dataset.k] = !st.s[+x.dataset.k]; ctx.salvar(); draw(); });
        c.querySelector("[data-ok]").onclick = () => {
          if (soma !== fase.alvo) { ctx.errou(fase.dica || `A soma está ${soma}. Precisa dar ${fase.alvo}: acenda e apague lâmpadas até somar ${fase.alvo}.`); return; }
          ctx.feedback("ok", "Isso! " + (fase.why || `${fase.alvo} em bits é ${st.s.map(x => x ? 1 : 0).join("")}.`));
          st.f++; st.s = val.map(() => false); ctx.salvar();
          if (st.f >= at.fases.length) ctx.concluir("certo", at.okMsg || "Você escreveu números só com 0 e 1, como o computador!"); else draw();
        };
      };
      ctx.resolver = () => { st.f = at.fases.length; ctx.salvar(); draw(); };
      draw();
    },
    imprimir(at) { const val = at.valores || [8, 4, 2, 1]; return `<p>Lâmpadas que valem ${val.join(", ")}. Acesa = 1, apagada = 0.</p><table class="imp-t"><tr><th>Número</th><th>Bits</th></tr>${at.fases.map(f => `<tr><td>${f.alvo}</td><td></td></tr>`).join("")}</table>`; }
  };

  /* ---------- 9. ROTA: clicar nas etapas na ordem certa ---------- */
  T.rota = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.n = st.n || 0;
      const ord = st.ord = st.ord || shuffle(at.etapas.map((_, i) => i));
      const draw = () => {
        c.innerHTML = `<div class="sim-rota"><div class="sim-trilha">${at.etapas.slice(0, st.n).map(e => `<span class="sim-pass">${e.ic} ${esc(e.t)}</span>`).join('<span class="sim-seta">→</span>')}${st.n < at.etapas.length ? `<span class="sim-seta">→</span><span class="sim-vaz">?</span>` : " 🎉"}</div>
          <div class="sim-opcoes">${ord.filter(i => i >= st.n).map(i => `<button type="button" class="sim-et" data-i="${i}">${at.etapas[i].ic} ${esc(at.etapas[i].t)}</button>`).join("")}</div></div>`;
        c.querySelectorAll(".sim-et").forEach(b => b.onclick = () => {
          const i = +b.dataset.i;
          if (i === st.n) { st.n++; ctx.salvar(); ctx.feedback("", ""); draw(); if (st.n === at.etapas.length && !st.status) ctx.concluir("certo", at.okMsg || "Caminho completo!"); }
          else { st.tentativas = (st.tentativas || 0) + 1; ctx.salvar(); b.classList.add("errou"); setTimeout(() => b.classList.remove("errou"), 500); ctx.feedback("erro", "Essa etapa vem depois. " + (at.etapas[st.n].dica || "")); }
        });
      };
      draw();
    }
  };

  /* ---------- 🔌 CABO: o aluno liga um cabo (CAT5, CAT5e, CAT6) num aparelho e vê no monitor a velocidade
     da conexão. Velocidade = a menor entre o cabo e o aparelho (a parte mais lenta manda). Depois responde.
     spec: cabos [{id,nome,cor,max,info}], equip [{id,nome,max,info}], perguntas [{p,opcoes,certo,why}], minTestes ---------- */
  const mbps = n => n >= 1000 ? `${n.toLocaleString("pt-BR")} Mbps <small>(${n / 1000} Gbps)</small>` : `${n} Mbps`;
  T.cabo = {
    auto: true,
    render(c, at, ctx) {
      const st = ctx.st; st.t = st.t || {}; st.esc = st.esc || {};
      let cabo = null, eq = st.eq || at.equip[0].id, anim = 0, marcas = {}, robo = "";
      const minT = at.minTestes || 3;
      const draw = () => {
        const E = at.equip.find(x => x.id === eq), C = at.cabos.find(x => x.id === cabo);
        const v = C ? Math.min(C.max, E.max) : 0, quem = C ? (C.max < E.max ? "o cabo" : E.max < C.max ? "o aparelho" : "os dois (empate)") : "";
        const testes = Object.keys(st.t).length;
        c.innerHTML = `<div class="sim-cabo">
          <div class="cb-banc">
            <div class="cb-gaveta"><b>1. Escolha o cabo</b>${at.cabos.map(k => `<button type="button" class="cb-cabo ${cabo === k.id ? "on" : ""}" data-c="${k.id}" style="--cor:${k.cor}"><span class="cb-fio"></span><span class="cb-rj"></span><strong>${esc(k.nome)}</strong></button>`).join("")}</div>
            <div class="cb-pc"><div class="cb-mon ${C ? (anim ? "lig" : "ok") : ""}">${!C ? `<span class="cb-off">🖥️ Sem cabo<br><small>escolha um cabo para ligar</small></span>`
              : anim ? `<span class="cb-con">🔌 Conectando…</span>`
              : `<span class="cb-st">✅ Rede conectada</span><span class="cb-vel">${mbps(v)}</span><span class="cb-quem">Quem limitou: <b>${quem}</b></span>`}</div><div class="cb-pe"></div>
              ${C ? `<svg class="cb-linha ${anim ? "anim" : ""}" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10 C30 0 70 20 100 10" stroke="${C.cor}" stroke-width="5" fill="none"/>${anim ? "" : '<circle r="3" fill="#facc15"><animateMotion dur="1s" repeatCount="indefinite" path="M0 10 C30 0 70 20 100 10"/></circle>'}</svg>` : ""}</div>
            <div class="cb-eqs"><b>2. Ligado em</b>${at.equip.map(x => `<label class="cb-eq ${eq === x.id ? "on" : ""}"><input type="radio" name="${at.id}-eq" value="${x.id}" ${eq === x.id ? "checked" : ""}> ${esc(x.nome)}<small>${md(x.info || "")}</small></label>`).join("")}</div>
          </div>
          ${C && !anim ? `<p class="cb-expl">O cabo <b>${esc(C.nome)}</b> aguenta até ${mbps(C.max)}; ${esc(E.nome.toLowerCase())} vai até ${mbps(E.max)}. A conexão fica na velocidade da parte mais lenta: <b>${mbps(v)}</b>.</p>` : ""}
          <p class="cb-robo"><button type="button" class="btn btn-sec btn-peq" id="${at.id}-robo">🤖 Me ajuda, robô!</button> <span>${robo ? md(robo) : ""}</span></p>
          <p class="cb-cont">🧪 Testes feitos: <b>${testes}</b>${testes < minT ? ` · faça pelo menos ${minT} combinações diferentes para liberar as perguntas` : " · perguntas liberadas 👇"}</p>
          ${testes >= minT ? `<div class="cb-pergs"><b>3. Responda</b>${at.perguntas.map((q, i) => `<fieldset class="esc-q ${marcas[i] || ""}"><legend>${md(q.p)}</legend>
            ${P.util.ordemDe(at.id + "-q" + i, q.opcoes).map(k => [q.opcoes[k], k]).map(([o, k]) => `<label class="esc-op"><input type="radio" name="${at.id}-q${i}" value="${k}" ${st.esc[i] === k ? "checked" : ""}> ${md(o)}</label>`).join("")}
            ${marcas[i] === "certo" && q.why ? `<small class="why">${md(q.why)}</small>` : ""}${marcas[i] ? `<span class="marca">${marcas[i] === "certo" ? "✔" : "✖"}</span>` : ""}</fieldset>`).join("")}</div>` : ""}
        </div>`;
        c.querySelectorAll(".cb-cabo").forEach(b => b.onclick = () => { cabo = b.dataset.c; anim = 1; draw(); setTimeout(() => { anim = 0; st.t[cabo + "|" + eq] = 1; ctx.salvar(); draw(); }, 900); });
        c.querySelectorAll(`input[name="${at.id}-eq"]`).forEach(x => x.onchange = () => { eq = st.eq = x.value; if (cabo) { anim = 1; draw(); setTimeout(() => { anim = 0; st.t[cabo + "|" + eq] = 1; ctx.salvar(); draw(); }, 900); } else draw(); });
        // 🤖 o robô não dá a resposta: liga sozinho a combinação da 1ª pergunta ainda não acertada e o aluno lê o monitor
        c.querySelector(`#${at.id}-robo`).onclick = () => {
          const i = at.perguntas.findIndex((q, k) => q.teste && marcas[k] !== "certo"), q = at.perguntas[i];
          if (!q) { robo = "Teste as combinações na bancada: escolha um cabo, depois o aparelho, e olhe o número no monitor. 😉"; draw(); return; }
          cabo = q.teste[0]; eq = st.eq = q.teste[1]; anim = 1;
          robo = `Olha só: liguei o <b>${esc(at.cabos.find(k => k.id === cabo).nome)}</b> no <b>${esc(at.equip.find(x => x.id === eq).nome.toLowerCase())}</b> para a pergunta ${i + 1}. Leia o número no monitor! 👀`;
          draw(); setTimeout(() => { anim = 0; st.t[cabo + "|" + eq] = 1; ctx.salvar(); draw(); }, 900);
        };
        c.querySelectorAll(`.cb-pergs input`).forEach(x => x.onchange = () => { const i = +x.name.split("-q").pop(); st.esc[i] = +x.value; delete marcas[i]; ctx.salvar(); });
      };
      ctx.verificar = () => {
        if (Object.keys(st.t).length < minT) { ctx.feedback("info", `Primeiro teste na bancada: faça pelo menos ${minT} combinações de cabo e aparelho.`); return; }
        if (at.perguntas.some((_, i) => st.esc[i] === undefined)) { ctx.feedback("info", "Responda todas as perguntas."); return; }
        marcas = {}; let err = 0;
        at.perguntas.forEach((q, i) => { const ok = st.esc[i] === q.certo; marcas[i] = ok ? "certo" : "errado"; if (!ok) err++; });
        draw();
        err ? ctx.errou(`${err} resposta${err > 1 ? "s" : ""} para rever (✖). Dica: teste a combinação na bancada e olhe o monitor.`) : ctx.concluir("certo", at.okMsg || "Certo!");
      };
      ctx.resolver = () => { at.cabos.forEach(k => at.equip.forEach(x => { st.t[k.id + "|" + x.id] = 1; })); at.perguntas.forEach((q, i) => { st.esc[i] = q.certo; marcas[i] = "certo"; }); draw(); };
      draw();
    },
    imprimir(at) {
      return `<table class="imp-tab"><tr><th>Cabo</th>${at.equip.map(x => `<th>${esc(x.nome)}</th>`).join("")}</tr>${at.cabos.map(k => `<tr><td>${esc(k.nome)}</td>${at.equip.map(() => "<td></td>").join("")}</tr>`).join("")}</table>`
        + at.perguntas.map(q => `<p>${md(q.p)}</p><ul class="imp-op">${P.util.ordemDe("imp" + q.p, q.opcoes).map(k => q.opcoes[k]).map(o => `<li>☐ ${md(o)}</li>`).join("")}</ul>`).join("");
    }
  };
})();

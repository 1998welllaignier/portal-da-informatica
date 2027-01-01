/* ============================================================
   🏆 PÓDIO DA AULA + 🧍 AVATAR DO ALUNO — Prof. Welington Laignier
   - Avatar: o aluno monta o bonequinho logo depois de digitar o código (com tempo).
     Fica em progresso/<alunoId>_avatar (o aluno só grava o próprio documento).
   - Pontos do pódio: só para a festa da aula. NÃO são nota e não vão para o boletim.
     Cada atividade da missão do dia vale pontos (Mão na massa 60, Básico 100, Desafio 150,
     Turbo 200); errar e pedir dica diminuem. Os pontos do placar = XP da missão + sala de espera + leitura guiada (24/11/2026); a rapidez só desempata.
     O total vira uma nota de 0 a 1000 sobre o máximo possível da apostila do aluno,
     por isso a Trilha 👣 (com menos atividades) disputa em pé de igualdade.
   - O pódio final fica em config/podio_<turma> (o professor grava ao finalizar a aula).
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ======================= 🧍 AVATAR ======================= */
  const PELE = ["#fde3cf", "#f6cfa8", "#e3a878", "#c98a58", "#93592b", "#5e3a1f"];
  const COR = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#0d9488", "#3b82f6", "#1e3a8a", "#a855f7", "#ec4899", "#111827", "#ffffff", "#9ca3af"];
  const CAB = ["#15151b", "#4a2c15", "#8b5a2b", "#d9a95b", "#e5e7eb", "#b91c1c", "#7c3aed", "#2563eb"];
  const OPC = {
    tipo: [["m", "Masculino"], ["f", "Feminino"]],
    cabelo: [["careca", "Careca"], ["curto", "Curto"], ["espetado", "Espetado"], ["cacheado", "Cacheado"], ["black", "Black power"], ["longo", "Longo"], ["coque", "Coque"], ["trancas", "Tranças"], ["moicano", "Moicano"], ["topete", "Penteado para trás"]],
    blusa: [["uniforme", "Uniforme da escola"], ["lisa", "Lisa"], ["listras", "Listras"], ["faixa", "Faixa"], ["futebol", "⚽ Camisa de futebol"], ["regata", "Regata"], ["polo", "Polo (com gola)"], ["floral", "Florida"]],
    calca: [["calca", "Calça"], ["bermuda", "Bermuda"], ["saia", "Saia"]],
    bone: [["nenhum", "Sem boné"], ["frente", "Boné"], ["tras", "Aba para trás"]],
    estilo: [["lisa", "Lisa"], ["vertical", "Listras em pé"], ["horizontal", "Listras deitadas"], ["faixa", "Faixa"], ["metade", "Metade e metade"], ["gola", "Gola e mangas"]],
    roupa: [["nenhuma", "Nada por cima"], ["jaleco", "Jaleco"], ["terno", "Terno e gravata"], ["macacao", "Macacão"], ["colete", "Colete refletivo"], ["avental", "Avental"], ["bombeiro", "Roupa de bombeiro"], ["farda", "Farda"], ["astronauta", "Roupa de astronauta"], ["batina", "Batina de padre"]],
    chapeu: [["nenhum", "Nada"], ["capacete", "Capacete de obra"], ["chef", "Chapéu de chef"], ["quepe", "Quepe"], ["bombeiro", "Capacete de bombeiro"], ["palha", "Chapéu de palha"], ["boina", "Boina"], ["fone", "Fone de ouvido"], ["astronauta", "Capacete espacial"], ["cartola", "Cartola"], ["detetive", "Chapéu de detetive"], ["peruca", "Peruca colorida"], ["mergulho", "Máscara de mergulho"], ["coroa", "Coroa"], ["pirata", "Chapéu de pirata"]],
    rosto: [["nenhum", "Nada"], ["nariz", "Nariz de palhaço"], ["bigode", "Bigode"], ["mascara", "Máscara cirúrgica"], ["tapaolho", "Tapa-olho"], ["barba", "Barba"]],
    objeto: [["nenhum", "Nada"], ["biblia", "Bíblia"], ["bolsa", "Bolsa transversal"], ["estetoscopio", "Estetoscópio"], ["livro", "Livro"], ["prancheta", "Prancheta"], ["planta", "Planta da obra"], ["maleta", "Maleta"], ["notebook", "Notebook"], ["chave", "Chave inglesa"], ["pincel", "Pincel"], ["microfone", "Microfone"], ["tubo", "Tubo de ensaio"], ["colher", "Colher de madeira"], ["bola", "Bola"], ["violao", "Violão"], ["mangueira", "Mangueira"], ["regador", "Regador"], ["pa", "Pá"], ["tijolo", "Colher e tijolo"], ["varinha", "Varinha mágica"], ["lupa", "Lupa"], ["boia", "Boia"], ["vara", "Kit de pesca"], ["vassoura", "Vassoura"], ["pao", "Pão"], ["bolo", "Bolo"], ["camera", "Câmera"], ["carta", "Carta"], ["balao", "Balões"], ["pizza", "Pizza"]],
    oculos: [["nenhum", "Sem óculos"], ["redondo", "Redondo"], ["quadrado", "Quadrado"], ["escuro", "Escuro"], ["fino", "Fino de aro claro"]]
  };
  // ideias de uniformes (combinações de cores e modelos; sem escudos nem nomes de times)
  const IDEIAS = [
    ["Listras em pé preto e branco", { estilo: "vertical", cor1: 9, cor2: 10, corCalcao: 9, corMeiao: 9, corChuteira: 2, numero: 9 }],
    ["Listras deitadas vermelho e preto", { estilo: "horizontal", cor1: 0, cor2: 9, corCalcao: 10, corMeiao: 0, corChuteira: 9, numero: 10 }],
    ["Amarela com detalhe verde", { estilo: "lisa", cor1: 2, cor2: 3, corCalcao: 6, corMeiao: 10, corChuteira: 3, numero: 10 }],
    ["Metade verde, metade branca", { estilo: "metade", cor1: 3, cor2: 10, corCalcao: 10, corMeiao: 3, corChuteira: 9, numero: 7 }],
    ["Branca com gola e mangas pretas", { estilo: "gola", cor1: 10, cor2: 9, corCalcao: 9, corMeiao: 10, corChuteira: 9, numero: 1 }],
    ["Branca com faixa azul", { estilo: "faixa", cor1: 10, cor2: 6, corCalcao: 6, corMeiao: 10, corChuteira: 5, numero: 5 }],
    ["Listras em pé verde e branco", { estilo: "vertical", cor1: 3, cor2: 10, corCalcao: 10, corMeiao: 3, corChuteira: 10, numero: 11 }],
    ["Azul com listras deitadas brancas", { estilo: "horizontal", cor1: 5, cor2: 10, corCalcao: 6, corMeiao: 5, corChuteira: 1, numero: 8 }],
    ["Vermelha lisa", { estilo: "lisa", cor1: 0, cor2: 10, corCalcao: 10, corMeiao: 0, corChuteira: 10, numero: 3 }],
    ["Preta com faixa branca", { estilo: "faixa", cor1: 9, cor2: 10, corCalcao: 9, corMeiao: 9, corChuteira: 0, numero: 4 }],
    ["Roxa com gola amarela", { estilo: "gola", cor1: 7, cor2: 2, corCalcao: 7, corMeiao: 2, corChuteira: 7, numero: 6 }],
    ["Metade azul, metade vermelha", { estilo: "metade", cor1: 6, cor2: 0, corCalcao: 6, corMeiao: 0, corChuteira: 2, numero: 2 }]
  ];
  // 💼 profissões (o aluno toca e o bonequinho veste; depois pode mudar tudo)
  const LIMPA = { roupa: "nenhuma", chapeu: "nenhum", objeto: "nenhum", rosto: "nenhum", bone: "nenhum", cinto: false, colar: false };
  const PROF = [
    ["⛪ Padre", { blusa: "lisa", cor1: 9, calca: "calca", corCalca: 9, roupa: "batina", objeto: "biblia" }],   // ⛪ 28/11/2026: pedido do professor (um aluno do 6º ano sonha ser padre)
    ["🩺 Médica(o)", { blusa: "lisa", cor1: 5, calca: "calca", corCalca: 6, roupa: "jaleco", objeto: "estetoscopio" }],
    ["💉 Enfermeira(o)", { blusa: "lisa", cor1: 4, calca: "calca", corCalca: 4, objeto: "prancheta", rosto: "mascara" }],
    ["🦷 Dentista", { blusa: "lisa", cor1: 5, calca: "calca", corCalca: 10, roupa: "jaleco", rosto: "mascara" }],
    ["🐶 Veterinária(o)", { blusa: "lisa", cor1: 3, calca: "calca", corCalca: 3, roupa: "jaleco", objeto: "estetoscopio" }],
    ["📚 Professor(a)", { blusa: "lisa", cor1: 7, calca: "calca", corCalca: 9, objeto: "livro", oculos: "quadrado" }],
    ["👷 Engenheira(o)", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 6, roupa: "colete", chapeu: "capacete", objeto: "planta" }],
    ["🧱 Pedreiro(a)", { blusa: "regata", cor1: 11, calca: "bermuda", corCalca: 6, chapeu: "capacete", objeto: "tijolo" }],
    ["⚖️ Advogada(o)", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 9, roupa: "terno", corRoupa: 9, objeto: "maleta" }],
    ["💻 Programador(a)", { blusa: "lisa", cor1: 9, calca: "calca", corCalca: 6, chapeu: "fone", objeto: "notebook" }],
    ["👨‍🍳 Chef de cozinha", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 9, roupa: "avental", chapeu: "chef", objeto: "colher" }],
    ["🍕 Pizzaiolo(a)", { blusa: "lisa", cor1: 0, calca: "calca", corCalca: 9, roupa: "avental", chapeu: "chef", objeto: "pizza", rosto: "bigode" }],
    ["🥖 Padeiro(a)", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 11, roupa: "avental", chapeu: "chef", objeto: "pao" }],
    ["🎂 Confeiteira(o)", { blusa: "lisa", cor1: 8, calca: "calca", corCalca: 10, roupa: "avental", chapeu: "chef", objeto: "bolo" }],
    ["🚒 Bombeira(o)", { blusa: "lisa", cor1: 0, calca: "calca", corCalca: 9, roupa: "bombeiro", chapeu: "bombeiro", objeto: "mangueira" }],
    ["👮 Policial", { blusa: "lisa", cor1: 6, calca: "calca", corCalca: 6, roupa: "farda", corRoupa: 6, chapeu: "quepe", corRoupa2: 6 }],
    ["✈️ Piloto de avião", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 6, roupa: "terno", corRoupa: 6, chapeu: "quepe", oculos: "escuro" }],
    ["🚀 Astronauta", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 10, roupa: "astronauta", chapeu: "astronauta" }],
    ["🔬 Cientista", { blusa: "lisa", cor1: 7, calca: "calca", corCalca: 9, roupa: "jaleco", objeto: "tubo", oculos: "redondo" }],
    ["🔧 Mecânico(a)", { blusa: "lisa", cor1: 11, roupa: "macacao", corRoupa: 5, bone: "tras", corBone: 0, objeto: "chave" }],
    ["🌾 Agricultor(a)", { blusa: "listras", cor1: 0, cor2: 10, roupa: "macacao", corRoupa: 6, chapeu: "palha", objeto: "regador" }],
    ["🎨 Artista", { blusa: "listras", cor1: 10, cor2: 9, calca: "calca", corCalca: 9, roupa: "avental", chapeu: "boina", corRoupa: 0, objeto: "pincel" }],
    ["🎤 Cantor(a)", { blusa: "lisa", cor1: 8, calca: "calca", corCalca: 9, objeto: "microfone", oculos: "escuro" }],
    ["🎸 Músico(a)", { blusa: "lisa", cor1: 9, calca: "calca", corCalca: 6, objeto: "violao" }],
    ["🎥 Youtuber", { blusa: "lisa", cor1: 0, calca: "bermuda", corCalca: 9, bone: "tras", corBone: 9, objeto: "camera" }],
    ["📬 Carteiro(a)", { blusa: "lisa", cor1: 2, calca: "calca", corCalca: 6, bone: "frente", corBone: 6, objeto: "carta" }],
    ["🧹 Agente de limpeza", { blusa: "lisa", cor1: 1, calca: "calca", corCalca: 1, roupa: "colete", bone: "frente", corBone: 1, objeto: "vassoura" }],
    ["🏖️ Salva-vidas", { blusa: "regata", cor1: 0, calca: "bermuda", corCalca: 0, objeto: "boia", oculos: "escuro" }],
    ["🎣 Pescador(a)", { blusa: "lisa", cor1: 4, calca: "bermuda", corCalca: 11, chapeu: "palha", objeto: "vara" }],
    ["🤿 Mergulhador(a)", { blusa: "regata", cor1: 9, calca: "bermuda", corCalca: 9, chapeu: "mergulho" }],
    ["⚰️ Coveiro(a)", { blusa: "lisa", cor1: 9, calca: "calca", corCalca: 9, roupa: "macacao", corRoupa: 11, chapeu: "palha", objeto: "pa" }],
    ["🤡 Palhaço(a)", { blusa: "listras", cor1: 2, cor2: 0, calca: "calca", corCalca: 5, chapeu: "peruca", rosto: "nariz", objeto: "balao" }],
    ["🎩 Mágico(a)", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 9, roupa: "terno", corRoupa: 9, chapeu: "cartola", objeto: "varinha", rosto: "bigode" }],
    ["🕵️ Detetive", { blusa: "lisa", cor1: 10, calca: "calca", corCalca: 11, roupa: "terno", corRoupa: 11, chapeu: "detetive", objeto: "lupa", rosto: "bigode" }],
    ["🏴‍☠️ Pirata", { blusa: "listras", cor1: 10, cor2: 0, calca: "bermuda", corCalca: 9, chapeu: "pirata", rosto: "tapaolho", objeto: "nenhum" }],
    ["👑 Rei ou rainha", { blusa: "lisa", cor1: 7, calca: "calca", corCalca: 7, chapeu: "coroa", objeto: "varinha" }]
  ];
  /* 🏫 PERSONAGENS DA ESCOLA JK (28/11/2026, pedido do professor; a partir das fotos que ele mandou, usadas só como referência
     e não guardadas): a equipe da escola como "fantasia" do avatar. Mais personagens podem entrar depois. */
  const ESCOLA = [
    ["👨‍🏫 Prof. Welington", { tipo: "m", pele: 1, cabelo: "topete", corCabelo: 0, rosto: "barba", blusa: "lisa", cor1: 10, calca: "calca", corCalca: 6, objeto: "notebook" }],
    ["👩‍💼 Diretora Geane", { tipo: "f", pele: 3, cabelo: "longo", corCabelo: 0, oculos: "fino", blusa: "regata", cor1: 8, calca: "bermuda", corCalca: 8, cinto: true }],
    ["📋 Coordenadora Marcileia", { tipo: "f", pele: 3, cabelo: "longo", corCabelo: 0, blusa: "polo", cor1: 10, calca: "calca", corCalca: 6, cinto: true }],
    ["👓 Coordenadora Célia", { tipo: "f", pele: 3, cabelo: "longo", corCabelo: 0, oculos: "quadrado", blusa: "regata", cor1: 9, calca: "calca", corCalca: 9, colar: true }],   // foto atual (28/11): óculos de armação preta, blusa preta sem manga, colar com medalha dourada
    ["🗂️ Secretária Railena", { tipo: "f", pele: 4, cabelo: "longo", corCabelo: 0, blusa: "lisa", cor1: 9, calca: "calca", corCalca: 11, objeto: "bolsa" }],
    ["🕶️ Tia Marckeily", { tipo: "f", pele: 2, cabelo: "longo", corCabelo: 0, blusa: "regata", cor1: 9, calca: "bermuda", corCalca: 5, oculos: "escuro" }]
  ];
  const PADRAO = { pele: 2, cabelo: "curto", corCabelo: 1, blusa: "uniforme", cor1: 10, cor2: 6, numero: 10, calca: "calca", corCalca: 6, estilo: "vertical", corCalcao: 10, corMeiao: 10, corChuteira: 9, bone: "nenhum", corBone: 0, roupa: "nenhuma", corRoupa: 9, chapeu: "nenhum", objeto: "nenhum", rosto: "nenhum", oculos: "nenhum" };
  const norm = a => { const x = Object.assign({}, PADRAO, a || {}); if (x.blusa === "time") x.blusa = "futebol"; return x; };
  /* 🧍 31/12/2026: o desenho mora em js/boneco.js (gira, e é o mesmo na sala de espera, no pódio e nos jogos); a tela de montar, em js/avatar-tela.js.
     Aqui ficam as opções e as regras. O que o aluno já tinha guardado continua valendo, campo por campo. */
  function svg(a0, px, busto) {
    const w = px || 120, x = norm(a0), tema = P.temaEnfeite ? P.temaEnfeite() : "", livre = x.chapeu === "nenhum" && x.bone === "nenhum", tchau = !!(a0 && a0.acena);
    /* o quadro só abre espaço em cima para quem precisa dele; assim o boneco aparece o maior possível */
    const topo = tema === "festa" && livre && !x.semEnfeite ? -512 : /^(cartola|chef)$/.test(x.chapeu) || (x.cabelo === "black" && /^(fone|astronauta|mergulho|coroa)$/.test(x.chapeu)) ? -482 : livre && /^(black|coque|moicano|espetado)$/.test(x.cabelo) ? -456 : /^(peruca|pirata|coroa|boina|mergulho)$/.test(x.chapeu) ? -444 : -428, alt = 176 - topo, larg = alt * 120 / 170, lado = -142 - topo;
    return P.boneco.svg(x, { tema, pose: tchau ? "tchau" : "parado" }, busto ? [-lado / 2, topo, lado, lado] : [-larg / 2 + (x.objeto === "vara" ? 18 : 0), topo, larg, alt], w, busto ? w : Math.round(w * 170 / 120), "Avatar", "avatar-svg" + (busto ? " busto" : ""));
  }
  const editor = (mount, op) => P.avatarTela.editor(mount, op, { PELE, COR, CAB, OPC, IDEIAS, PROF, ESCOLA, LIMPA, PADRAO, norm, sortear });

  /* depois do código: cada aluno da sessão monta o avatar (dupla: um de cada vez) */
  async function fluxoLogin(mount, infos, segundos) {
    const N = P.nuvem; if (!N || !N.app) return [];
    const usados = [];
    for (let i = 0; i < infos.length; i++) {
      const x = infos[i], ref = N.app(i).db.collection("progresso").doc(x.alunoId + "_avatar");
      let anterior = null, usadoEm = null; try { const sn = await ref.get(); if (sn.exists) { anterior = sn.data().avatar || null; usadoEm = sn.data().usadoEm || null; } } catch (e) {}
      const hoje = new Date().toLocaleDateString("sv-SE");
      const sexo = await garantirUm(i, x.alunoId, (x.nome || "").split(" ")[0], x.turma || P.sess.get().turma);   // 👦👧 obrigatório, uma vez só
      if (sexo && anterior && anterior.tipo !== sexo) anterior = Object.assign({}, anterior, { tipo: sexo });
      // 🔒 já entrou hoje: o avatar não muda durante a aula
      if (anterior && usadoEm === hoje) { usados.push(norm(anterior)); if (P.avisoLidoAluno) await P.avisoLidoAluno([{ id: "avatar-dia-" + hoje, ic: "🔒", titulo: "Você já montou o avatar hoje", texto: `${(x.nome || "").split(" ")[0]}, o avatar fica assim até o fim do dia. Na próxima aula você pode mudar.` }], P.sess.get()); continue; }
      const pn = y => (y.nome || "").split(" ")[0], du = infos.length > 1;
      if (du && i > 0) P.toast && P.toast(`👥 Agora é a vez de ${pn(x)} montar o avatar!`);
      const r = await editor(mount, { nome: pn(x), anterior, sexo, segundos: du ? Math.round(segundos / 2) : segundos,  /* 4 minutos: sozinho, tudo; dupla, 2 para cada um */ dupla: du ? { vez: i + 1, outro: pn(infos[1 - i]) } : null });
      usados.push(r.avatar);
      try { await ref.set(Object.assign({ alunoId: x.alunoId, turma: x.turma || P.sess.get().turma, tipo: "avatar", usadoEm: hoje }, r.salvo ? { avatar: r.avatar, atualizado: Date.now() } : {}), { merge: true }); } catch (e) { console.warn("avatar", e); }
    }
    return usados;
  }
  /* avatares da sessão (para a barra de cima): guarda na sessão; se não tiver, busca uma vez na nuvem */
  let buscando = false;
  async function daSessao(s, aoTer) {
    if (!s || !s.nuvem || !s.alunoIds || (s.avatares && s.avatares.length === s.alunoIds.length) || buscando) return;
    const N = P.nuvem; if (!N || !N.app) return; buscando = true;
    try { const avs = await Promise.all(s.alunoIds.map((id, i) => N.app(i).db.collection("progresso").doc(id + "_avatar").get().then(sn => sn.exists ? sn.data().avatar : null).catch(() => null)));
      const ss = P.sess.get(); if (ss && ss.entrou === s.entrou) { P.sess.set(Object.assign({}, ss, { avatares: avs })); aoTer && aoTer(); } } finally { buscando = false; }
  }

  /* ======================= 🏆 PONTOS ======================= */
  const BASE0 = { lembra: 50, onde: 60, fechar: 60, chefao: 200 }, baseDe = id => P.ajustes.pesos()[id] || BASE0[id], BONUS = 300, XP_BONUS = 150;
  /* 🌀 modelo em espiral: ♾️ Laboratório sem fim e 🃏 página do álbum completa (+50).
     26/11/2026: o laboratório guarda o próprio XP (lab.xp: sem teto, com combo e voltas; na Trilha até +150).
     Antes era +10 por acerto até +150: quem ainda não tem lab.xp continua com essa conta. */
  function extrasEspiral(mm, mid, atv) { if (!mm || !mm.espiral) return 0; const lab = (atv || {})[mid + "-lab"], alb = (atv || {})[mid + "-termos"];
    const xLab = lab ? (lab.xp != null ? Math.max(0, +lab.xp || 0) : Math.min(150, (lab.ac || 0) * 10)) : 0;
    return xLab + (alb && alb.status ? 50 : 0); }
  /* ⭐ Bônus relâmpago: XP a mais por cima (até +150, além dos 1000) e a medalha ⭐ quando o aluno faz todas as tarefas do bônus */
  function bonusDe(mm, atv) {
    const pg = mm.pages.find(x => x.id === "bonus"); if (!pg) return { xp: 0, ok: false };
    const lst = (pg.atividades || []).filter(at => !((P.tipos || {})[at.tipo] || {}).semStatus); if (!lst.length) return { xp: 0, ok: false };
    let raw = 0, n = 0; lst.forEach(at => { const st = (atv || {})[at.id]; if (!st || !st.status) return; n++;
      raw += fator(st); });
    return { xp: Math.round(XP_BONUS * raw / lst.length), ok: n === lst.length };
  }
  /* 🏆 pontos do placar e do pódio = XP da missão (a barra que o aluno vê) + 🚦 sala de espera + 📖 leitura guiada (24/11/2026). Histórico (18/11/2026: antes o placar
     tinha outra escala, com o bônus de rapidez somado, e o aluno via números diferentes). A rapidez agora só DESEMPATA:
     com o mesmo XP, fica na frente quem concluiu o Básico primeiro. */
  function pontosDoc(p, entradaTs, hoje) {
    if (!p || !p.aid || !p.mid || !P.montarMissao || !P.conteudo[p.aid]) return null;
    let mm; try { mm = P.montarMissao(p.aid, p.mid); } catch (e) { return null; }
    let atv = {}; try { atv = typeof p.atv === "string" ? JSON.parse(p.atv) : (p.atv || {}); } catch (e) {}
    const okEm = (p.basicoOkEm || {})[hoje];
    // 🏆 26/11/2026: se o aluno gravou o XP que a barra dele mostra (p.xp), vale esse número: o placar fica igual ao computador do aluno
    //    (mesmo na 🔁 Revisão, em que a missão do aluno tem só as missões que a turma estudou). Documento antigo: calcula aqui.
    return { pontos: xpDoDia(p.aid, p.mid, atv, hoje, xpDe(p, atv)), okB: !!p.basicoOk, okEm: okEm || null, bonusOk: bonusDe(mm, atv).ok };
  }
  // ⚡ XP da missão (0 a 1000, + até 150 do ⭐ Bônus relâmpago): é a base do placar e do pódio (somam-se a sala de espera e a leitura guiada)
  /* 🎲 Contra o chute (20/11/2026, pedido do professor): nas tarefas novas (st.r2), acertou de 1ª = pontos inteiros,
     na 2ª tentativa = metade, da 3ª em diante = zero (pode continuar para aprender). Antes era -12% por erro (mínimo 30%). */
  function fator(st) {
    let f = st.status === "certo" ? 1 : st.status === "ajuda" ? .6 : st.status === "enviado" ? .8 : .5;
    if (st.r2) { const t = st.tentativas || 0; f *= t === 0 ? 1 : t === 1 ? .5 : 0; f -= .15 * (st.dicas || 0) + (st.viuResolucao ? .2 : 0); return Math.max(0, Math.min(1, f)); }
    f -= .12 * (st.tentativas || 0) + .15 * (st.dicas || 0) + (st.viuResolucao ? .2 : 0); return Math.max(.3, Math.min(1, f));
  }
  /* 🔥 sequência: a cada 3 tarefas seguidas certas de primeira (sem dica), +20 XP (até +100 por missão) */
  function sequencia(atv) {
    const l = Object.values(atv || {}).filter(st => st && st.r2 && st.status && st.quando).sort((a, b) => a.quando - b.quando);
    let atual = 0, bonus = 0; l.forEach(st => { if (st.status === "certo" && !(st.tentativas || 0) && !(st.dicas || 0)) { atual++; if (atual % 3 === 0) bonus += 20; } else atual = 0; });
    return { atual, bonus: Math.min(100, bonus) };
  }
  /* 🏆 24/12/2026 (decisão do professor: “para valer, todos têm que fazer a mesma coisa no mesmo dia”): no placar da aula, a missão
     vale só o que o aluno fez HOJE. Cada tarefa guarda quando foi feita (st.quando); o XP de hoje = XP da missão − o que ela já
     valia só com as tarefas de antes de hoje. A barra ⚡ da missão continua mostrando o total (o progresso dele na missão). */
  const diaDe = ts => { const d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function antesDeHoje(atv, hoje) { const o = {}; Object.entries(atv || {}).forEach(([k, st]) => {
      // ♾️ laboratório: o total soma todos os dias; vale o que ele tinha no começo de hoje (xpIni)
      if (/-lab$/.test(k) && st) { o[k] = st.xpIni && st.xpIni.dia === hoje ? Object.assign({}, st, { xp: st.xpIni.xp }) : st; return; }
      if (!(st && st.quando && diaDe(st.quando) === hoje)) o[k] = st; }); return o; }
  function xpDoDia(aid, mid, atv, hoje, total) { const t = total != null ? total : xpDoc(aid, mid, atv); return Math.max(0, t - xpDoc(aid, mid, antesDeHoje(atv, hoje))); }
  function xpDe(p, atv) { return p && typeof p.xp === "number" && isFinite(p.xp) && p.xp >= 0 ? Math.round(p.xp) : xpDoc(p.aid, p.mid, atv); }
  /* 🧾 26/11/2026 (pedido do professor): de onde vem cada ponto da barra do aluno. A soma das partes é SEMPRE o xpDoc
     (o roteiro-pontos-sync confere). */
  function xpPartes(aid, mid, atv) {
    const z = { tarefas: 0, bonus: 0, sequencia: 0, lab: 0, album: 0, helena: 0, total: 0 };
    if (!P.montarMissao || !P.conteudo[aid]) return z;
    let mm; try { mm = P.montarMissao(aid, mid); } catch (e) { return z; }
    let max = 0, raw = 0;
    mm.pages.forEach(pg => { const base = baseDe(pg.id); if (!base) return;
      (pg.atividades || []).forEach(at => { const T = (P.tipos || {})[at.tipo] || {}; if (T.semStatus || at.opcional) return;
        max += base; const st = (atv || {})[at.id]; if (!st || !st.status) return; raw += base * fator(st); }); });
    z.tarefas = max ? Math.round(1000 * raw / max) : 0; z.bonus = bonusDe(mm, atv).xp; z.sequencia = sequencia(atv).bonus;
    if (mm.espiral) { const lab = (atv || {})[mid + "-lab"], alb = (atv || {})[mid + "-termos"];
      z.lab = lab ? (lab.xp != null ? Math.max(0, +lab.xp || 0) : Math.min(150, (lab.ac || 0) * 10)) : 0; z.album = alb && alb.status ? 50 : 0; }
    z.helena = P.helena ? P.helena.extras(mid, atv, aid) : 0;
    z.total = z.tarefas + z.bonus + z.sequencia + z.lab + z.album + z.helena; return z;
  }
  function xpDoc(aid, mid, atv) {
    if (!P.montarMissao || !P.conteudo[aid]) return 0;
    let mm; try { mm = P.montarMissao(aid, mid); } catch (e) { return 0; }
    let max = 0, raw = 0;
    mm.pages.forEach(pg => { const base = baseDe(pg.id); if (!base) return;
      (pg.atividades || []).forEach(at => { const T = (P.tipos || {})[at.tipo] || {}; if (T.semStatus || at.opcional) return;
        max += base; const st = (atv || {})[at.id]; if (!st || !st.status) return;
        raw += base * fator(st); }); });
    return (max ? Math.round(1000 * raw / max) : 0) + bonusDe(mm, atv).xp + sequencia(atv).bonus + extrasEspiral(mm, mid, atv) + (P.helena ? P.helena.extras(mid, atv, aid) : 0);   // 🌟 Vez da Helena (25/11/2026)
  }
  /* ⭐ XP da 📖 leitura guiada de HOJE, por turma (24/11/2026: antes era um valor solto da página, que só existia se a
     Aula ao vivo estivesse aberta naquela aba; o painel ao vivo e o placar chegavam a posições diferentes). Agora toda tela
     que mostra pontos ouve o registro da Aula ao vivo da turma (config/palco_<turma>.xp) por esta função. */
  const bonusT = {}, ouvintesB = {};
  function setBonus(turma, dia, porId) { bonusT[turma] = { dia, porId: Object.assign({}, porId || {}) }; }
  /* 🏆 24/12/2026: com a turma, lê só o palco_ da turma da aula (o mapa xp já traz os visitantes). Antes somava todas as turmas
     que a janela tinha ouvido: com turmas juntas a leitura contava 2× no Ao vivo e no pódio (1× no placar do projetor). */
  function bonusHoje(hoje, turma) { const r = {}; (turma ? [bonusT[turma]].filter(Boolean) : Object.values(bonusT)).forEach(b => { if (b.dia === hoje) Object.entries(b.porId).forEach(([k, v]) => { r[k] = (r[k] || 0) + (+v || 0); }); }); return r; }
  function ouvirBonus(turma, aoMudar) {
    if (!turma || !P.nuvem || !P.nuvem.app) return () => {};
    let o = ouvintesB[turma];
    if (!o) { o = ouvintesB[turma] = { cbs: new Set(), un: null };
      try { o.un = P.nuvem.app(0).db.collection("config").doc("palco_" + turma).onSnapshot(sn => { const d = sn.exists ? sn.data() : null;
        if (d && d.dia) setBonus(turma, d.dia, d.xp); o.cbs.forEach(f => { try { f(); } catch (e) {} }); }, () => {}); } catch (e) {} }
    if (aoMudar) o.cbs.add(aoMudar);
    return () => { if (aoMudar) o.cbs.delete(aoMudar); };
  }
  const nomeCurto = n => { const p = String(n || "").trim().split(/\s+/); return p.length > 1 ? p[0] + " " + p[p.length - 1][0] + "." : p[0] || "?"; };
  /* ranking da missão do dia. alunos = cadastro da turma; prog = documentos de progresso da turma */
  function ranking(alunos, prog, mid, hoje, turma) {
    const porId = {}; alunos.forEach(a => { porId[a.id] = a; });
    const ent = {}, av = {}; prog.forEach(p => { if (p.tipo === "entrada" && p.dias && p.dias[hoje]) ent[p.alunoId] = p.dias[hoje]; if (p.tipo === "avatar") av[p.alunoId] = p.avatar; });
    // 🚦 Sala de espera (20/11/2026): quem entra cedo e espera no lugar sai na frente (aquecimento sem teto desde 28/11/2026 + avatar 10)
    const esp = {}; prog.forEach(p => { if (p.tipo === "espera" && p.dia === hoje) esp[p.alunoId] = (p.pontos || 0) + Math.min(20, p.avatarBonus || 0); });
    const docs = {}; prog.forEach(p => { if (p.mid === mid && p.dias && p.dias[hoje] && porId[p.alunoId]) { const o = docs[p.alunoId]; if (!o || (p.atualizado || 0) > (o.atualizado || 0)) docs[p.alunoId] = p; } });
    const B = bonusHoje(hoje, turma);
    const vistos = new Set(), out = [];
    Object.keys(ent).concat(Object.keys(docs)).forEach(id => {
      if (vistos.has(id) || !porId[id]) return;
      const p = docs[id], par = ((p && p.dupla) || []).filter(x => porId[x]), ids = [id].concat(par);
      ids.forEach(x => vistos.add(x));
      const r = (p && pontosDoc(p, Math.min(...ids.map(x => ent[x] || Infinity).filter(isFinite)) || ent[id], hoje)) || { pontos: 0, okB: false, okEm: null };
      const pEsp = Math.max(0, ...ids.map(x => esp[x] || 0)), pLei = ids.reduce((t, x) => t + ((B && B[x]) || 0), 0), pe = pEsp + pLei;   // 🚦 sala de espera + 📖 leitura guiada (leu em voz alta / acertou a pergunta relâmpago)
      out.push({ ids, nomes: ids.map(x => nomeCurto(porId[x].nome)), avatares: ids.map(x => av[x] || null), pontos: r.pontos + pe, espera: pe, missao: r.pontos, pEsp, pLei, okB: r.okB, okEm: r.okEm, bonusOk: !!r.bonusOk, trilha: ids.some(x => porId[x].trilha), ult: p ? p.atualizado || 0 : 0 });
    });
    out.sort((x, y) => y.pontos - x.pontos || (x.okEm || 9e15) - (y.okEm || 9e15) || x.nomes[0].localeCompare(y.nomes[0], "pt-BR"));
    out.forEach((e, i) => { e.pos = i > 0 && out[i - 1].pontos === e.pontos && out[i - 1].okEm === e.okEm ? out[i - 1].pos : i + 1; });
    out.mid = mid;
    return out;
  }

  /* ======================= 👑 rei da sala ======================= */
  // coroinha que flutua perto do avatar de quem está em 1º lugar (não fica encaixada na cabeça)
  function coroa(px) {
    return `<svg class="coroa" viewBox="0 0 40 30" width="${px}" height="${Math.round(px * .75)}" aria-hidden="true"><path d="M3 26 L5 9 L13 17 L20 4 L27 17 L35 9 L37 26 Z" fill="#facc15" stroke="#a16207" stroke-width="1.6" stroke-linejoin="round"/><rect x="3" y="23" width="34" height="5" rx="1.5" fill="#eab308" stroke="#a16207" stroke-width="1.2"/><circle cx="20" cy="4" r="2.6" fill="#ef4444"/><circle cx="5" cy="9" r="2.1" fill="#3b82f6"/><circle cx="35" cy="9" r="2.1" fill="#22c55e"/><circle cx="20" cy="18" r="2.4" fill="#ef4444"/><circle cx="11" cy="21" r="1.4" fill="#fff"/><circle cx="29" cy="21" r="1.4" fill="#fff"/></svg>`;
  }
  // reis = quem está em 1º lugar com pontos (empate no 1º lugar: todos ganham a coroa)
  const reis = rk => rk.filter(e => e.pos === 1 && e.pontos > 0);
  // "Rei" ou "Rainha" pelo avatar (masculino/feminino que o próprio aluno escolheu); dupla: "Reis"/"Rainhas"
  function tituloRei(avs) { const f = (avs || []).map(a => !!(a && a.tipo === "f")), n = f.length || 1, todas = f.length && f.every(Boolean);
    return n > 1 ? (todas ? "Rainhas da sala" : "Reis da sala") : (todas ? "Rainha da sala" : "Rei da sala"); }

  /* ======================= 🎉 telas do placar/pódio ======================= */
  const MED = ["🥇", "🥈", "🥉"];
  function linhaPlacar(e, i) {
    return `<div class="pl-lin ${e.pontos && e.pos <= 3 ? "top top" + e.pos : ""}" data-k="${esc(e.ids.join("+"))}" style="top:${i * 4.6}rem">
      <span class="pl-pos">${!e.pontos ? "–" : e.pos <= 3 ? MED[e.pos - 1] : e.pos + "º"}</span><span class="pl-av${e.rei ? " rei" : ""}">${e.rei ? coroa(38) : ""}${e.avatares.map(a => svg(a, 54, true)).join("")}</span>
      <span class="pl-nome">${e.nomes.map(esc).join(" & ")}${e.trilha ? " 👣" : ""}${e.rei ? ` <small class="pl-rei">👑 ${tituloRei(e.avatares)}</small>` : ""}${e.okB ? ` <small class="pl-ok">✔ Básico</small>` : ""}${e.bonusOk ? ` <small class="pl-ok pl-bonus" title="Fez o Bônus relâmpago">⭐ Bônus</small>` : ""}</span>
      <span class="pl-pts">${e.pontos}<small> pts</small></span></div>`;
  }
  function podioHTML(rk) {
    const top = [1, 0, 2].map(i => rk[i]).map((e, k) => { if (!e) return `<div class="pd-col vazio"></div>`; const lug = [2, 1, 3][k];
      return `<div class="pd-col l${lug}" style="--d:${[1.4, 2.8, 0][k]}s"><div class="pd-av">${e.avatares.map(a => svg(a, lug === 1 ? 120 : 96)).join("")}</div>
        <div class="pd-nome">${e.nomes.map(esc).join(" & ")}</div><div class="pd-pts">${e.pontos} pts</div><div class="pd-bloco">${MED[lug - 1]}<b>${lug}º</b></div></div>`; }).join("");
    const resto = rk.slice(3);
    return `<div class="pd-palco">${top}</div>${resto.length ? `<div class="pd-resto">${resto.map(e => `<span class="pd-r"><b>${e.pos}º</b> ${e.avatares.map(a => svg(a, 34, true)).join("")} ${e.nomes.map(esc).join(" & ")} · ${e.pontos}</span>`).join("")}</div>` : ""}`;
  }
  // atraso = segundos até começar (no pódio do projetor espera o 1º lugar aparecer)
  function confete(raiz, atraso) {
    const cores = ["#facc15", "#f97316", "#22c55e", "#3b82f6", "#ec4899", "#a855f7"], a0 = atraso == null ? 3 : atraso;
    for (let i = 0; i < 120; i++) { const c = document.createElement("i"); c.className = "pd-conf"; c.style.cssText = `left:${Math.random() * 100}%;background:${cores[i % 6]};animation-delay:${a0 + Math.random() * 2.5}s;animation-duration:${2.5 + Math.random() * 2}s;transform:rotate(${Math.random() * 360}deg)`; raiz.appendChild(c); }
  }

  /* 🎲 avatar sorteado com o uniforme de Curionópolis (quem não montou nenhum na 🚦 Sala de espera) */
  /* 👦👧 MENINO OU MENINA (27/11/2026, aprovado pelo professor): pergunta OBRIGATÓRIA, uma vez só, antes do avatar.
     Antes, quem não montava o avatar ganhava menino/menina SORTEADO, e o portal podia tratar uma menina como "Rei" ou "maestro".
     Fica em progresso/<id>_avatar.sexo ("m"/"f", com sexoEm e sexoPor). O professor corrige na ficha do aluno: a correção vai para
     config/liberar_<turma>.sexoProf.<id> (o painel não pode gravar no progresso do aluno; o aluno lê e aplica sozinho). */
  function perguntarSexo(nome) {
    return new Promise(res => {
      const d = document.createElement("div"); d.className = "sx-cobre"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Você é menino ou menina?");
      d.innerHTML = `<div class="sx-cx"><p class="sx-ola">👋 Olá${nome ? ", " + esc(nome) : ""}! Antes de montar o seu avatar:</p><h1>Você é menino ou menina?</h1>
        <p class="sx-sub">O portal usa isso para falar com você do jeito certo (por exemplo, <b>Rei</b> ou <b>Rainha</b> da sala).</p>
        <div class="sx-ops"><button type="button" class="sx-op m" data-v="m"><span class="sx-ic">👦</span>Menino</button><button type="button" class="sx-op f" data-v="f"><span class="sx-ic">👧</span>Menina</button></div>
        <p class="sx-aviso">⚠️ <b>Escolha com atenção:</b> depois de escolher, <b>não dá para mudar</b> por aqui.</p></div>`;
      document.body.appendChild(d); setTimeout(() => { const b = d.querySelector(".sx-op"); b && b.focus(); }, 50);
      d.querySelectorAll(".sx-op").forEach(b => b.onclick = () => { d.remove(); res(b.dataset.v); });
    });
  }
  const sxFila = {};   // um aluno não recebe a pergunta duas vezes ao mesmo tempo
  function garantirUm(i, id, nome, turma) {
    if (!id || !P.nuvem || !P.nuvem.app) return Promise.resolve(null);
    if (sxFila[id]) return sxFila[id];
    return (sxFila[id] = (async () => {
      const app = P.nuvem.app(i), ref = app.db.collection("progresso").doc(id + "_avatar");
      let x = {}, prof = null;
      try { const sn = await ref.get(); x = sn.exists ? sn.data() : {}; } catch (e) {}
      try { const lb = await app.db.collection("config").doc("liberar_" + turma).get(); prof = ((lb.exists && lb.data().sexoProf) || {})[id] || null; } catch (e) {}
      let v = prof === "m" || prof === "f" ? prof : (x.sexo === "m" || x.sexo === "f" ? x.sexo : null), por = prof ? "professor" : x.sexoPor || "aluno";
      if (!v) { v = await perguntarSexo(nome); por = "aluno"; }
      if (x.sexo !== v || (x.avatar && x.avatar.tipo !== v)) {
        const o = { alunoId: id, turma, tipo: "avatar", sexo: v, sexoPor: por, sexoEm: x.sexo === v ? (x.sexoEm || Date.now()) : Date.now() };
        if (x.avatar) o.avatar = Object.assign({}, x.avatar, { tipo: v });
        try { await ref.set(o, { merge: true }); } catch (e) { console.warn("sexo", e); }
        const ss = P.sess && P.sess.get(); if (ss && ss.avatares && ss.avatares[i] && (ss.alunoIds || [])[i] === id) { const avs = ss.avatares.slice(); avs[i] = Object.assign({}, avs[i], { tipo: v }); P.sess.set(Object.assign({}, ss, { avatares: avs })); }
      }
      return v;
    })().finally(() => { setTimeout(() => { delete sxFila[id]; }, 1500); }));
  }
  // todos os alunos da sessão (dupla: um de cada vez). Chamado ao abrir o portal, para quem entrou antes de existir a pergunta.
  async function garantirSexo(s) {
    if (!s || !s.nuvem || s.prof || !(s.alunoIds || []).length) return;
    for (let i = 0; i < s.alunoIds.length; i++) await garantirUm(i, s.alunoIds[i], String((s.nomes || [])[i] || "").split(" ")[0], s.turma);
  }
  function sortear(sexo) { const n = k => Math.floor(Math.random() * k);
    return Object.assign({}, PADRAO, { tipo: sexo === "m" || sexo === "f" ? sexo : OPC.tipo[n(2)][0], pele: n(PELE.length), cabelo: OPC.cabelo[n(OPC.cabelo.length)][0], corCabelo: n(4) }); }
  P.avatar = { OPC, PROF, IDEIAS, ESCOLA, svg, editor, fluxoLogin, daSessao, PADRAO, sortear, garantirSexo, garantirUm, perguntarSexo };
  P.podio = { setBonus, ouvirBonus, ranking, pontosDoc, xpDoc, xpDe, xpDoDia, xpPartes, sequencia, linhaPlacar, podioHTML, confete, nomeCurto, MED, coroa, reis, tituloRei };
})();

/* 🖥️ MONTE O PC — jogo cooperativo de dupla na 🎲 Praça das Mesas (Etapa 3 do lobby multijogador, 05/12/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
   Mundo: a bancada da oficina do Byte. Chega um cliente com uma encomenda; a dupla monta o computador junta, uma peça por vez.
   Os dois jogam do MESMO lado: ou o PC liga (ganham juntos), ou o tempo da bancada acaba.
   - Cada aluno recebe metade das peças na sua 🖐️ mão: ninguém consegue montar sozinho.
   - Existe uma ORDEM LÓGICA (o gabinete antes da placa-mãe, a placa-mãe antes do processador...). Peça no lugar errado ou fora de
     hora não entra: aparece a explicação do porquê e a vez passa.
   - As peças "pegadinha" não servem para a encomenda: o certo é pô-las na 📦 caixa de devolução.
   Este arquivo tem as REGRAS (usadas pelo "servidor", o painel do professor, em js/juntos.js) e a TELA da bancada (usada em js/praca.js).
   Pedagogia (docs/PADRAO-DE-QUALIDADE.md): toda peça e toda sigla explicadas em português simples, com desenho e setas;
   palavra explicada (toque no termo e abre o significado); 💡 Você sabia? só com fatos conferidos (fontes no fim do arquivo).
   BNCC Computação: EF05CO05 (identificar os componentes principais de um computador: entrada/saída, processadores e armazenamento)
   e EF15CO06 (conhecer os componentes básicos de dispositivos computacionais e o princípio de funcionamento), retomadas nos anos finais. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const K = "#1c1f22";   // contorno do Estilo B (preto)

  /* ---------------- 📖 palavras explicadas (o aluno toca no termo e abre o significado) ---------------- */
  const TERMOS = {
    cpu: { rot: "CPU (processador)", img: "processador", def: "<b>CPU</b> é a sigla, em inglês, de <i>Central Processing Unit</i>: <b>Unidade Central de Processamento</b>. É o <b>processador</b>, o “cérebro” do computador: ele faz as contas e segue, uma por uma, as instruções dos programas." },
    ram: { rot: "RAM (memória RAM)", img: "memoria ram", def: "<b>RAM</b> é a sigla, em inglês, de <i>Random Access Memory</i>: <b>memória de acesso aleatório</b>. É a memória de trabalho: guarda o que está sendo usado <b>agora</b> (o jogo aberto, o texto que você digita). Quando o computador desliga, ela <b>apaga tudo</b>." },
    ssd: { rot: "SSD", img: "ssd", def: "<b>SSD</b> é a sigla, em inglês, de <i>Solid State Drive</i>: <b>unidade de estado sólido</b>. Guarda os arquivos e os programas <b>mesmo com o computador desligado</b>. Não tem nenhuma parte que gira: usa chips, por isso é rápido e silencioso." },
    hd: { rot: "HD (disco rígido)", img: "hd", def: "<b>HD</b> é a sigla, em inglês, de <i>Hard Disk</i>: <b>disco rígido</b>. Também guarda arquivos com o computador desligado, mas usa um disco que gira lá dentro. É mais lento que o SSD." },
    gpu: { rot: "GPU (placa de vídeo)", def: "<b>GPU</b> é a sigla, em inglês, de <i>Graphics Processing Unit</i>: <b>Unidade de Processamento Gráfico</b>. É o processador da <b>placa de vídeo</b>, especialista em desenhar as imagens: jogos em 3D, vídeos e efeitos." },
    placamae: { rot: "Placa-mãe", img: "placa-mae", def: "A <b>placa-mãe</b> é a placa grande de circuitos onde <b>todas as peças se ligam</b>. Ela leva a energia e as informações de uma peça para a outra, como as ruas de uma cidade." },
    gabinete: { rot: "Gabinete", img: "gabinete", def: "O <b>gabinete</b> é a caixa do computador. Ele <b>segura e protege</b> as peças e tem aberturas para o ar entrar e sair." },
    cooler: { rot: "Cooler", def: "<b>Cooler</b> é uma palavra em inglês que quer dizer <b>resfriador</b>. É o ventilador com aletas de metal que fica em cima do processador e <b>tira o calor</b> dele." },
    soquete: { rot: "Soquete", def: "O <b>soquete</b> é o encaixe quadrado da placa-mãe onde o processador é colocado." },
    watt: { rot: "W (watt)", def: "<b>W</b> é o símbolo de <b>watt</b>, a unidade que mede a potência, isto é, quanta energia elétrica um aparelho consegue usar ou entregar. Uma fonte de 650 W aguenta mais peças ligadas do que uma de 200 W." },
    gb: { rot: "GB (gigabyte)", def: "<b>GB</b> é o símbolo de <b>gigabyte</b>, uma medida de tamanho de memória: cerca de 1 bilhão de bytes. Quanto mais GB, mais coisas cabem." },
    tb: { rot: "TB (terabyte)", def: "<b>TB</b> é o símbolo de <b>terabyte</b>: mil gigabytes. Um SSD de 1 TB guarda muitos jogos, fotos e vídeos." },
    mb: { rot: "MB (megabyte)", def: "<b>MB</b> é o símbolo de <b>megabyte</b>: cerca de 1 milhão de bytes. Mil MB formam 1 GB." },
    pasta: { rot: "Pasta térmica", def: "A <b>pasta térmica</b> é uma pastinha cinza que se passa numa camada fina entre o processador e o cooler. Ela preenche os buraquinhos entre os dois metais e ajuda o <b>calor a passar</b> para o cooler." }
  };

  /* ---------------- 🔩 as peças ---------------- */
  // base = o tipo de peça (decide o desenho, o lugar e a ordem); lugar = onde se solta na bancada
  const LUGARES = { base: "o tapete do gabinete", placa: "o lugar da placa-mãe", fonte: "o lugar da fonte (embaixo, no gabinete)", soquete: "o soquete do processador (no meio da placa-mãe)", ram: "os encaixes da memória (ao lado do soquete)", armaz: "o encaixe do SSD (na placa-mãe)", video: "o encaixe comprido da placa de vídeo" };
  const LUGARES_EM = { base: "no tapete do gabinete", placa: "no lugar da placa-mãe", fonte: "no lugar da fonte (embaixo, no gabinete)", soquete: "no soquete do processador (no meio da placa-mãe)", ram: "nos encaixes da memória (ao lado do soquete)", armaz: "no encaixe do SSD (na placa-mãe)", video: "no encaixe comprido da placa de vídeo" };
  const LUGAR_DE = { gabinete: "base", placamae: "placa", fonte: "fonte", cpu: "soquete", pasta: "soquete", cooler: "soquete", ram: "ram", ssd: "armaz", gpu: "video" };
  const BASES = {
    gabinete: { nome: "Gabinete", termo: "gabinete", oque: "A caixa do computador.", serve: "Segura e protege todas as peças e deixa o ar circular.", onde: "É a primeira peça: vai no tapete da bancada, e as outras peças ficam dentro dele.", curto: "guarda e protege todas as peças" },
    placamae: { nome: "Placa-mãe", termo: "placamae", oque: "A placa grande de circuitos onde tudo se liga.", serve: "Liga as peças umas às outras: leva energia e informação de uma para a outra.", onde: "Fica presa dentro do gabinete. Processador, memória, SSD e placa de vídeo encaixam NELA.", curto: "liga todas as peças entre si" },
    fonte: { nome: "Fonte de energia", termo: "watt", oque: "A caixa que recebe a energia da tomada.", serve: "Transforma a energia da tomada na energia que as peças usam e a distribui pelos cabos.", onde: "Fica embaixo, dentro do gabinete.", curto: "dá energia para as peças" },
    cpu: { nome: "Processador (CPU)", termo: "cpu", oque: "O “cérebro” do computador.", serve: "Faz as contas e segue as instruções dos programas, bilhões de vezes por segundo.", onde: "Encaixa no soquete, o quadrado do meio da placa-mãe.", curto: "faz as contas e segue os programas" },
    pasta: { nome: "Pasta térmica", termo: "pasta", oque: "Uma pastinha cinza que conduz calor.", serve: "Ajuda o calor do processador a passar para o cooler.", onde: "Uma camada fina em cima do processador, antes do cooler.", curto: "ajuda o calor a passar para o cooler" },
    cooler: { nome: "Cooler", termo: "cooler", oque: "O ventilador com aletas de metal.", serve: "Tira o calor do processador. Sem ele, o processador esquenta demais e o PC desliga.", onde: "Fica em cima do processador.", curto: "esfria o processador" },
    ram: { nome: "Memória RAM", termo: "ram", oque: "O “pente” de memória de trabalho.", serve: "Guarda o que está sendo usado agora. Mais memória = mais programas abertos sem travar.", onde: "Encaixa em pé nos encaixes compridos ao lado do soquete.", curto: "guarda o que está sendo usado agora" },
    ssd: { nome: "SSD", termo: "ssd", oque: "A peça que guarda os arquivos.", serve: "Guarda o sistema, os programas e os seus arquivos, mesmo com o PC desligado.", onde: "Encaixa deitado na placa-mãe, abaixo do soquete.", curto: "guarda os arquivos, mesmo desligado" },
    gpu: { nome: "Placa de vídeo (GPU)", termo: "gpu", oque: "A placa que desenha as imagens.", serve: "Tem um processador próprio, a GPU, que desenha jogos em 3D e ajuda a editar vídeos.", onde: "Encaixa no encaixe comprido da placa-mãe, embaixo.", curto: "desenha as imagens dos jogos e vídeos" }
  };
  // as peças de cada encomenda (as variações mudam o nome e o detalhe) e as pegadinhas
  const PECAS = {
    gabinete: { base: "gabinete" }, placamae: { base: "placamae" },
    fonte400: { base: "fonte", nome: "Fonte de energia (400 W)" }, fonte650: { base: "fonte", nome: "Fonte de energia (650 W)" },
    cpuint: { base: "cpu", nome: "Processador com vídeo integrado", extra: "Este modelo já tem um pedaço que cuida das imagens, o vídeo integrado: para a escola, não precisa de placa de vídeo." },
    cpu: { base: "cpu", nome: "Processador (CPU)" },
    pasta: { base: "pasta" }, cooler: { base: "cooler" },
    ram8: { base: "ram", nome: "Memória RAM (8 GB)" }, ram16: { base: "ram", nome: "Memória RAM (16 GB)" }, ram32: { base: "ram", nome: "Memória RAM (32 GB)" },
    ssd500: { base: "ssd", nome: "SSD (500 GB)" }, ssd1: { base: "ssd", nome: "SSD (1 TB)" },
    gpu: { base: "gpu", nome: "Placa de vídeo (GPU)" },
    // 🎭 pegadinhas: parecem úteis, mas não servem para esta encomenda (motivo explicado)
    gpugamer: { base: "gpu", nome: "Placa de vídeo para jogos pesados", trap: "Para a escola (pesquisas, trabalhos e videoaulas), o vídeo integrado do processador dá conta. Uma placa de vídeo para jogos pesados deixaria o PC muito mais caro, sem necessidade." },
    fontefraca: { base: "fonte", nome: "Fonte fraquinha (200 W)", trap: "A placa de vídeo para jogos usa muita energia. Uma fonte de só 200 W não aguenta tudo ligado: o PC pode desligar sozinho no meio do jogo. A certa é a de 650 W." },
    rampouca: { base: "ram", nome: "Memória RAM (4 GB)", trap: "Editar vídeo usa muita memória ao mesmo tempo. Com só 4 GB, o programa fica travando. Para esta encomenda, a certa é a de 32 GB." },
    ramnote: { base: "ram", nome: "Memória de notebook", curta: 1, trap: "O pente de memória de notebook é mais curto e tem o encaixe em outra posição: ele não entra no lugar da memória de um PC de mesa." },
    disquete: { base: "disquete", nome: "Disquete", trap: "O disquete guardava só 1,44 MB, e as placas-mães de hoje nem trazem mais onde ligar o leitor de disquete. Quem guarda os arquivos neste PC é o SSD." }
  };
  const ENCOMENDAS = {
    escola: { ic: "🏫", nome: "PC para a escola", cliente: "Dona Rosa, diretora de uma escola", fala: "Preciso de um computador para os alunos pesquisarem, digitarem trabalhos e assistirem às videoaulas.", pecas: ["gabinete", "placamae", "fonte400", "cpuint", "cooler", "ram8", "ssd500"], trap: "gpugamer" },
    jogos: { ic: "🎮", nome: "PC para jogos", cliente: "Lia, que adora jogar com os amigos", fala: "Quero um computador para jogos com gráficos bonitos, rodando liso, sem travar!", pecas: ["gabinete", "placamae", "fonte650", "cpu", "cooler", "ram16", "ssd1", "gpu"], trap: "fontefraca" },
    video: { ic: "🎬", nome: "PC para editar vídeos", cliente: "Téo, que faz vídeos para a internet", fala: "Preciso de um computador que edite os meus vídeos sem travar e que guarde muitos arquivos grandes.", pecas: ["gabinete", "placamae", "fonte650", "cpu", "cooler", "ram32", "ssd1", "gpu"], trap: "rampouca" }
  };
  const GERAIS = ["ramnote", "disquete"];
  const DIF = { facil: { nome: "Fácil", min: 5, traps: 0, pasta: false, brilho: true }, normal: { nome: "Normal", min: 4, traps: 2, pasta: false, brilho: false }, dificil: { nome: "Difícil", min: 3, traps: 3, pasta: true, brilho: false } };
  // ordem lógica: o que precisa estar montado antes (e a explicação curta de cada falta)
  const PRECISA = { placamae: ["gabinete"], fonte: ["gabinete"], cpu: ["placamae"], pasta: ["cpu"], cooler: ["cpu"], ram: ["placamae"], ssd: ["placamae"], gpu: ["placamae"] };
  const POR_QUE = {
    gabinete: "Primeiro vem o gabinete: as outras peças ficam presas dentro dele.",
    placamae: "A placa-mãe vem antes: esta peça encaixa NELA.",
    cpu: "O processador vem antes: esta peça vai em cima dele.",
    pasta: "Antes do cooler, falta a pasta térmica em cima do processador: ela ajuda o calor a passar."
  };
  const def = k => { const p = PECAS[k] || {}, b = BASES[p.base] || { nome: p.nome || k }; return Object.assign({ k }, b, p, { nome: p.nome || b.nome, lugar: LUGAR_DE[p.base] || null }); };
  const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------------- ⚙️ REGRAS (o servidor usa) ---------------- */
  // 🧪 o jogo vale para esta turma? (padrão do controle "Onde": ver CFG_PADRAO em js/juntos.js)
  function ehTeste(turma) { return ((P.catalogo && P.catalogo.series) || []).some(s => (s.turmas || []).some(t => t.id === turma && t.teste)); }
  function liberado(cfg, turma) { const c = cfg || {}; return !!((c.jogos || {}).montepc !== false && (c.mpcOnde === "todas" || ehTeste(turma))); }
  // monta a partida: sorteia a encomenda, divide as peças em duas mãos (quem começa recebe o gabinete, para a bancada andar)
  function nova(m, dif) {
    const d = DIF[dif] ? dif : "normal", D = DIF[d], ek = embaralhar(Object.keys(ENCOMENDAS))[0], E = ENCOMENDAS[ek];
    let ks = E.pecas.slice(); if (D.pasta) ks.splice(ks.indexOf("cooler"), 0, "pasta");
    const traps = D.traps ? [E.trap].concat(embaralhar(GERAIS)).slice(0, D.traps) : [];
    const it = {}; ks.concat(traps).forEach((k, i) => { it["p" + i] = k; });
    const ids = Object.keys(it), gab = ids.find(i => it[i] === "gabinete"), resto = embaralhar(ids.filter(i => i !== gab));
    const mao = { [m.a]: [gab], [m.b]: [] }; resto.forEach((i, n) => mao[n % 2 ? m.a : m.b].push(i));
    Object.assign(m, { enc: ek, dif: d, it, mao, pc: {}, cx: [], nec: ks.length, erros: 0, ok: 0, msg: null, fimEm: Date.now() + D.min * 60000 });
    return m;
  }
  const montadas = m => Object.keys(m.pc || {}).length;
  const faltam = m => Object.values(m.it || {}).filter(k => !PECAS[k].trap).length - montadas(m);
  // confere uma jogada: { t: "por", p: peça, l: lugar } · { t: "devolver", p } · { t: "passar" }. Devolve { ok, txt, base }.
  function conferir(m, de, mv) {
    mv = mv || {};
    if (mv.t === "passar") return { ok: true, passou: 1, txt: "passou a vez." };
    const mao = (m.mao || {})[de] || [], k = m.it[mv.p];
    if (!k || !mao.includes(mv.p)) return null;                                   // peça que não é da mão dele: ignora
    const d = def(k);
    if (mv.t === "devolver") return d.trap ? { ok: true, dev: 1, txt: `devolveu <b>${esc(d.nome)}</b> na 📦 caixa. Boa! ${esc(d.trap)}` }
      : { ok: false, txt: `<b>${esc(d.nome)}</b> faz falta neste PC, porque ${esc(d.curto)}. Não vai para a caixa de devolução!` };
    if (mv.t !== "por" || !LUGARES[mv.l]) return null;
    if (d.trap) return { ok: false, txt: `<b>${esc(d.nome)}</b> não serve para esta encomenda. ${esc(d.trap)} Ponha na 📦 caixa de devolução.` };
    if (mv.l !== d.lugar) return { ok: false, txt: `Lugar errado: este é ${esc(LUGARES[mv.l])}. <b>${esc(d.nome)}</b> vai ${esc(LUGARES_EM[d.lugar])}.` };
    let pre = (PRECISA[d.base] || []).slice(); if (d.base === "cooler" && Object.values(m.it).includes("pasta")) pre.push("pasta");
    const falta = pre.find(b => !m.pc[b]);
    if (falta) return { ok: false, txt: `Ainda não dá para pôr <b>${esc(d.nome)}</b>. ${POR_QUE[falta] || ""}` };
    return { ok: true, base: d.base, txt: `pôs <b>${esc(d.nome)}</b> no lugar: ${esc(d.curto)}.` };
  }
  // aplica a jogada já conferida (o servidor chama). Devolve true quando o PC ficou completo.
  function aplicar(m, de, mv, r) {
    if (r.ok && r.base) { m.pc[r.base] = mv.p; m.mao[de] = m.mao[de].filter(x => x !== mv.p); m.ok++; }
    else if (r.ok && r.dev) { m.cx.push(mv.p); m.mao[de] = m.mao[de].filter(x => x !== mv.p); m.ok++; }
    else if (!r.ok) m.erros++;
    m.msg = { de, ok: !!r.ok, passou: !!r.passou, txt: r.txt, p: mv.p || null, l: mv.l || null, em: Date.now() };
    return faltam(m) <= 0;
  }
  // de quem é a vez agora: passa para o colega; se a mão dele estiver vazia, continua com quem ainda tem peças
  function proxVez(m, de) { const outro = de === m.a ? m.b : m.a; return (m.mao[outro] || []).length ? outro : (m.mao[de] || []).length ? de : outro; }

  /* ---------------- 🎨 DESENHOS (Estilo B: contorno preto, cores vivas, sombra sólida) ---------------- */
  const caixa = (x, y, w, h, cor, rx, sw) => `<rect x="${x + 4}" y="${y + 4}" width="${w}" height="${h}" rx="${rx || 6}" fill="${K}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 6}" fill="${cor}" stroke="${K}" stroke-width="${sw || 3}"/>`;
  const dentes = (x, y, n, passo, cor) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * passo}" y="${y}" width="${passo * .6}" height="7" fill="${cor || "#f2c14e"}" stroke="${K}" stroke-width="1"/>`).join("");
  const helice = (cx, cy, r) => `<g class="mpc-giro" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#334155" stroke="${K}" stroke-width="3"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${cx} ${cy} q${r * .2} ${-r * .75} ${r * .8} ${-r * .55} q${-r * .2} ${r * .35} ${-r * .8} ${r * .55}z" fill="#94a3b8" stroke="${K}" stroke-width="1.5" transform="rotate(${a} ${cx} ${cy})"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="${r * .22}" fill="#e2e8f0" stroke="${K}" stroke-width="2"/></g>`;
  // cada desenho tem o seu tamanho natural (vb) e as setas da ficha (pontos e legendas)
  const DES = {
    gabinete: { vb: [150, 170], svg: () => caixa(20, 8, 110, 150, "#64748b", 10) + `<rect x="30" y="18" width="90" height="12" rx="3" fill="#0f172a" stroke="${K}" stroke-width="2"/><circle cx="75" cy="52" r="10" fill="#22c55e" stroke="${K}" stroke-width="3"/><path d="M71 49 a5 5 0 1 0 8 0 M75 45 v6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="38" y="${80 + i * 11}" width="74" height="5" rx="2" fill="#334155"/>`).join("")}<rect x="40" y="70" width="20" height="5" rx="2" fill="#0ea5e9" stroke="${K}" stroke-width="1"/>`,
      setas: [[75, 52, "botão de ligar"], [75, 110, "aberturas para o ar"]] },
    placamae: { vb: [200, 160], svg: () => caixa(8, 8, 180, 140, "#15803d", 6) + `<path d="M20 30 h40 v20 M150 20 v40 h20 M30 120 h50 v-15 M120 135 v-20 h50" stroke="#86efac" stroke-width="2" fill="none" opacity=".8"/><rect x="62" y="26" width="46" height="46" rx="3" fill="#a3a3a3" stroke="${K}" stroke-width="3"/><rect x="70" y="34" width="30" height="30" fill="#d4d4d4" stroke="${K}" stroke-width="1.5"/><rect x="125" y="20" width="10" height="80" rx="2" fill="#0f172a" stroke="${K}" stroke-width="2"/><rect x="141" y="20" width="10" height="80" rx="2" fill="#0f172a" stroke="${K}" stroke-width="2"/><rect x="40" y="84" width="70" height="10" rx="2" fill="#1e293b" stroke="${K}" stroke-width="2"/><rect x="24" y="112" width="140" height="12" rx="2" fill="#0f172a" stroke="${K}" stroke-width="2"/><rect x="16" y="40" width="16" height="22" fill="#cbd5e1" stroke="${K}" stroke-width="2"/>`,
      setas: [[85, 49, "soquete (processador)"], [138, 60, "encaixes da memória"], [94, 118, "encaixe da placa de vídeo"]] },
    fonte: { vb: [150, 100], svg: () => caixa(10, 10, 120, 76, "#1f2937", 8) + `<circle cx="55" cy="48" r="28" fill="#111827" stroke="${K}" stroke-width="3"/>${[-18, -9, 0, 9, 18].map(o => `<path d="M${55 + o} 22 v52" stroke="#6b7280" stroke-width="2"/>`).join("")}<rect x="94" y="22" width="26" height="18" rx="3" fill="#0f172a" stroke="#9ca3af" stroke-width="2"/><text x="107" y="68" font-family="Inter,Arial" font-size="13" font-weight="900" fill="#facc15" text-anchor="middle">W</text><path d="M130 60 c12 0 12 20 4 30 M130 70 c8 2 6 18 0 24" stroke="#f59e0b" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      setas: [[107, 31, "cabo da tomada"], [134, 82, "cabos para as peças"]] },
    cpu: { vb: [100, 100], svg: () => caixa(12, 12, 74, 74, "#16a34a", 4) + `<rect x="20" y="20" width="58" height="58" rx="3" fill="#d1d5db" stroke="${K}" stroke-width="2.5"/><path d="M22 76 l8 -8 v8z" fill="#facc15" stroke="${K}" stroke-width="1"/><text x="49" y="54" font-family="'JetBrains Mono',Consolas,monospace" font-size="15" font-weight="900" fill="${K}" text-anchor="middle">CPU</text>`,
      setas: [[49, 50, "o chip que faz as contas"], [26, 72, "marca do lado certo"]] },
    pasta: { vb: [120, 70], svg: () => `<rect x="14" y="22" width="70" height="20" rx="6" fill="${K}" transform="translate(3 3)"/><rect x="14" y="22" width="70" height="20" rx="6" fill="#e5e7eb" stroke="${K}" stroke-width="3"/><path d="M84 28 h16 l10 4 l-10 4 h-16z" fill="#cbd5e1" stroke="${K}" stroke-width="2.5"/><rect x="2" y="26" width="14" height="12" rx="2" fill="#94a3b8" stroke="${K}" stroke-width="2"/><ellipse cx="100" cy="56" rx="12" ry="6" fill="#9ca3af" stroke="${K}" stroke-width="2"/><text x="48" y="37" font-family="Inter,Arial" font-size="9" font-weight="800" fill="${K}" text-anchor="middle">PASTA</text>`,
      setas: [[100, 56, "uma gotinha basta"]] },
    cooler: { vb: [110, 110], svg: () => caixa(10, 10, 88, 88, "#475569", 10) + helice(54, 54, 36), setas: [[54, 54, "ventilador que gira"], [16, 90, "aletas de metal"]] },
    ram: { vb: [170, 46], svg: c => { const w = c && c.curta ? 104 : 156; return caixa(6, 4, w, 30, "#0f766e", 3) + Array.from({ length: c && c.curta ? 4 : 7 }, (_, i) => `<rect x="${14 + i * 20}" y="9" width="14" height="14" fill="#111827" stroke="${K}" stroke-width="1"/>`).join("") + dentes(10, 32, Math.floor((w - 8) / 6), 6) + `<rect x="${c && c.curta ? 40 : 82}" y="31" width="5" height="10" fill="#fff"/>`; },
      setas: [[40, 16, "chips de memória"], [60, 36, "contatos dourados"]] },
    ssd: { vb: [150, 40], svg: () => caixa(6, 6, 134, 24, "#1e3a8a", 3) + `<rect x="30" y="10" width="34" height="16" fill="#111827" stroke="${K}" stroke-width="1"/><rect x="70" y="10" width="34" height="16" fill="#111827" stroke="${K}" stroke-width="1"/><rect x="110" y="12" width="18" height="12" fill="#e5e7eb" stroke="${K}" stroke-width="1"/><text x="47" y="22" font-family="Inter,Arial" font-size="8" font-weight="800" fill="#fff" text-anchor="middle">SSD</text>` + Array.from({ length: 5 }, (_, i) => `<rect x="8" y="${9 + i * 4}" width="6" height="2.5" fill="#f2c14e"/>`).join(""),
      setas: [[47, 18, "chips que guardam"], [11, 18, "contatos (encaixe)"]] },
    gpu: { vb: [210, 80], svg: () => caixa(14, 6, 186, 52, "#111827", 8) + `<rect x="4" y="4" width="10" height="66" fill="#9ca3af" stroke="${K}" stroke-width="2"/>` + helice(66, 32, 21) + helice(148, 32, 21) + dentes(46, 60, 20, 6) + `<path d="M104 14 h12 M104 50 h12" stroke="#ef4444" stroke-width="3"/>`,
      setas: [[66, 32, "ventoinhas"], [100, 64, "contatos do encaixe"]] },
    disquete: { vb: [80, 80], svg: () => caixa(8, 8, 62, 62, "#1d4ed8", 4) + `<rect x="22" y="10" width="34" height="20" fill="#cbd5e1" stroke="${K}" stroke-width="2"/><rect x="42" y="13" width="8" height="14" fill="#1d4ed8"/><rect x="18" y="40" width="42" height="26" rx="2" fill="#fff" stroke="${K}" stroke-width="2"/><text x="39" y="57" font-family="Inter,Arial" font-size="9" font-weight="800" fill="${K}" text-anchor="middle">1,44 MB</text>`, setas: [[39, 53, "só 1,44 MB"]] }
  };
  function desenho(k, w, h, cls) {
    const d = def(k), D = DES[d.base] || DES.disquete, [vw, vh] = D.vb;
    return `<svg class="${cls || ""}" viewBox="0 0 ${vw + 6} ${vh + 6}" width="${w || ""}" height="${h || ""}" role="img" aria-label="${esc(d.nome)}" preserveAspectRatio="xMidYMid meet">${D.svg({ curta: d.curta })}</svg>`;
  }
  // a memória fica EM PÉ na placa-mãe: o mesmo desenho, girado
  function desenhoEmPe(k) { const d = def(k), [vw, vh] = DES.ram.vb; return `<svg viewBox="0 0 ${vh + 6} ${vw + 6}" role="img" aria-label="${esc(d.nome)}" preserveAspectRatio="xMidYMid meet"><g transform="translate(${vh + 6} 0) rotate(90)">${DES.ram.svg({ curta: d.curta })}</g></svg>`; }
  // desenho com setas e legendas (a "ficha" da peça): a peça no meio, as legendas em volta, cada uma com a sua seta
  function desenhoSetas(k) {
    const d = def(k), D = DES[d.base] || DES.disquete, [vw, vh] = D.vb, W = 360, H = 200, s = Math.min(200 / vw, 120 / vh), ox = (W - vw * s) / 2, oy = 40;
    const lado = (i, n) => i % 2 ? 1 : -1;
    const setas = (D.setas || []).map(([x, y, t], i, a) => { const px = ox + x * s, py = oy + y * s, ld = lado(i, a.length), lx = ld < 0 ? 8 : W - 8, ly = 30 + Math.floor(i / 2) * 78 + (i % 2) * 22, tx = ld < 0 ? 8 : W - 8;
      const bx = ld < 0 ? lx : lx - 112;
      return `<rect x="${bx}" y="${ly - 14}" width="112" height="22" rx="7" fill="#fff" stroke="${K}" stroke-width="2"/><text x="${bx + 56}" y="${ly + 1}" font-family="Inter,Arial" font-size="10.5" font-weight="800" fill="#1d4ed8" text-anchor="middle">${esc(t)}</text>
        <path d="M${ld < 0 ? bx + 112 : bx} ${ly - 3} Q${(px + (ld < 0 ? bx + 112 : bx)) / 2} ${ly - 3} ${px} ${py}" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#mpc-pta)"/>`; void tx; }).join("");
    return `<svg class="mpc-ficha-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(d.nome)}, com setas explicando as partes"><defs><marker id="mpc-pta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#dc2626"/></marker></defs>
      <g transform="translate(${ox} ${oy}) scale(${s})">${D.svg({ curta: d.curta })}</g>${setas}</svg>`;
  }

  /* ---------------- 🧰 a BANCADA: o gabinete aberto visto de lado, com o "tapete" mostrando onde vai cada peça ---------------- */
  // lugares em % da bancada (x, y, largura, altura) — servem para soltar as peças (alvo) e para desenhá-las
  const ALVOS = { base: [3, 3, 94, 94], placa: [27, 6, 62, 64], fonte: [6, 76, 38, 19], soquete: [47, 15, 13, 19], ram: [64, 12, 9, 37], armaz: [34, 40, 24, 7], video: [30, 51, 54, 15] };
  const ROT = { base: "Gabinete", placa: "Placa-mãe", fonte: "Fonte", soquete: "Processador · cooler", ram: "Memória", armaz: "SSD", video: "Placa de vídeo" };
  function bancada(m, o) {
    o = o || {}; const pc = m.pc || {}, tem = b => !!pc[b], peca = b => pc[b] ? m.it[pc[b]] : null;
    const pos = l => { const [x, y, w, h] = ALVOS[l]; return `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; };
    const img = (b, l, gira) => peca(b) ? `<div class="mpc-posta mpc-${b}" style="${pos(l)}">${gira ? `<div class="mpc-gira">${desenho(peca(b))}</div>` : desenho(peca(b))}</div>` : "";
    const brilha = l => o.brilho && o.sel && def(o.sel.k).lugar === l && !o.sel.trap && conferir(m, o.eu, { t: "por", p: o.sel.p, l }).ok;
    // lugar já ocupado: a moldura some (continua dando para tentar soltar ali e receber a explicação)
    const cheio = l => ({ base: tem("gabinete"), placa: tem("placamae"), fonte: tem("fonte"), soquete: tem("cooler"), ram: tem("ram"), armaz: tem("ssd"), video: tem("gpu") })[l];
    const alvo = l => `<button type="button" class="mpc-alvo${brilha(l) ? " brilha" : ""}${o.ult && o.ult === l ? " ult" : ""}${cheio(l) ? " cheio" : ""}" data-l="${l}" style="${pos(l)}" aria-label="Soltar em: ${esc(ROT[l])}"><span>${esc(ROT[l])}</span></button>`;
    // a ordem das camadas: gabinete → placa e fonte → processador → pasta → cooler; memória, SSD e vídeo na placa
    return `<div class="mpc-banc${tem("gabinete") ? " com-gab" : ""}${o.ligado ? " ligado" : ""}">
      ${tem("gabinete") ? `<div class="mpc-gab"><i class="mpc-gab-luz"></i></div>` : ""}
      ${tem("placamae") ? `<div class="mpc-posta mpc-placamae" style="${pos("placa")}">${desenho(peca("placamae"))}</div>` : ""}
      ${img("fonte", "fonte")}${img("cpu", "soquete")}${tem("pasta") && !tem("cooler") ? `<div class="mpc-posta mpc-pasta-gota" style="${pos("soquete")}"><i></i></div>` : ""}${img("cooler", "soquete", 0)}
      ${peca("ram") ? `<div class="mpc-posta mpc-ram" style="${pos("ram")}">${desenhoEmPe(peca("ram"))}</div>` : ""}${img("ssd", "armaz")}${img("gpu", "video")}
      ${tem("gabinete") ? ["placa", "fonte", "soquete", "ram", "armaz", "video"].map(alvo).join("") : alvo("base")}
      ${o.ligado ? `<div class="mpc-tela-liga"><b>💻</b><span>Olá!</span></div>` : ""}</div>`;
  }
  // as cartas da mão (minhas: arrastáveis; do colega: só para ver)
  function mao(m, id, minha, o) {
    o = o || {}; const ps = (m.mao || {})[id] || [];
    return `<div class="mpc-mao${minha ? " minha" : ""}">${ps.map(p => { const k = m.it[p], d = def(k); return `<button type="button" class="mpc-carta${o.sel && o.sel.p === p ? " sel" : ""}${minha ? "" : " dele"}" data-p="${esc(p)}" ${minha ? "" : 'tabindex="-1"'} aria-label="${esc(d.nome)}">${desenho(k)}<b>${esc(d.nome)}</b></button>`; }).join("") || `<p class="mpc-vazia">${minha ? "✅ Você já usou todas as suas peças!" : "✅ Sem peças"}</p>`}</div>`;
  }
  // texto com as palavras explicadas viram botõezinhos (palavra pontilhada que abre o significado)
  const ACHAR = [["placa-mãe", "placamae"], ["Placa-mãe", "placamae"], ["CPU", "cpu"], ["RAM", "ram"], ["SSD", "ssd"], ["GPU", "gpu"], ["Cooler", "cooler"], ["cooler", "cooler"], ["soquete", "soquete"], ["Pasta térmica", "pasta"], ["pasta térmica", "pasta"], ["Gabinete", "gabinete"], ["gabinete", "gabinete"], [" W", "watt"], ["GB", "gb"], ["TB", "tb"], ["MB", "mb"]];
  function comTermos(html) {
    const usados = new Set(); let s = String(html);
    ACHAR.forEach(([pal, t]) => { if (usados.has(t)) return; const i = s.indexOf(pal); if (i < 0) return;
      // não mexe dentro de tags
      const antes = s.slice(0, i); if (antes.lastIndexOf("<") > antes.lastIndexOf(">")) return;
      const p2 = pal.trim(), ini = i + pal.indexOf(p2); usados.add(t);
      s = s.slice(0, ini) + `<button type="button" class="termo-link mpc-termo" data-t="${t}">${p2}</button>` + s.slice(ini + p2.length); });
    return s;
  }
  // 📄 a ficha da peça: desenho com setas + o que é / para que serve / onde fica (e o motivo, se for pegadinha)
  function ficha(k) {
    const d = def(k);
    return `<div class="mpc-ficha"><h4>${desenho(k, 34, 26)} ${esc(d.nome)}</h4>${desenhoSetas(k)}
      <p><b>O que é:</b> ${comTermos(esc(d.oque))}</p><p><b>Para que serve:</b> ${comTermos(esc(d.serve))}</p>${d.extra ? `<p>${comTermos(esc(d.extra))}</p>` : ""}<p><b>Onde fica:</b> ${comTermos(esc(d.onde))}</p>
      ${d.termo && TERMOS[d.termo] ? `<p class="mpc-sig"><button type="button" class="termo-link mpc-termo" data-t="${d.termo}">📖 ${esc(TERMOS[d.termo].rot)}: o que significa?</button></p>` : ""}</div>`;
  }
  // janela do significado (dentro da tela da praça: uma <dialog> tiraria a praça da tela cheia)
  function abrirTermo(sobre, t) {
    const x = TERMOS[t]; if (!x || !sobre) return;
    const div = document.createElement("div"); div.className = "pr-tut-wrap mpc-termo-wrap";
    div.innerHTML = `<div class="pr-veu"></div><div class="pr-tut mpc-termo-dlg" role="dialog" aria-label="O que significa"><div class="pr-tut-topo"><h2>📖 ${esc(x.rot)}</h2><button type="button" class="btn btn-sec btn-peq mpc-x">✕ Fechar</button></div>
      ${x.img && P.termoImg ? P.termoImg(x.img) : ""}<p class="modal-def">${x.def}</p></div>`;
    sobre.appendChild(div); const f = () => div.remove(); div.querySelector(".mpc-x").onclick = f; div.querySelector(".pr-veu").onclick = f;
  }
  function ligarTermos(raiz, sobre) { raiz.querySelectorAll(".mpc-termo").forEach(b => b.onclick = ev => { ev.stopPropagation(); abrirTermo(sobre, b.dataset.t); }); }

  /* ---------------- 🖐️ a tela da partida (praca.js chama; quem manda é o servidor) ---------------- */
  // ctx: { eu, nOutro, jogar(mv), sobre, estado: { sel } }  — devolve nada; o arrastar fica ligado aqui
  let arrastando = false;
  function pintar(box, m, ctx) {
    const eu = ctx.eu, outro = m.a === eu ? m.b : m.a, E = ENCOMENDAS[m.enc] || {}, D = DIF[m.dif] || DIF.normal, S = ctx.estado, minhaVez = !m.fim && m.vez === eu;
    if (S.sel && !((m.mao[eu] || []).includes(S.sel.p))) S.sel = null;
    const resta = Math.max(0, Math.ceil(((m.fimEm || 0) - Date.now()) / 1000)), mm = Math.floor(resta / 60), ss = String(resta % 60).padStart(2, "0");
    const msg = m.msg ? `<p class="mpc-msg ${m.msg.ok ? (m.msg.passou ? "neutra" : "boa") : "erro"}">${m.msg.ok ? (m.msg.passou ? "⏭" : "✅") : "❌"} <b>${esc(m.msg.de === eu ? "Você" : ctx.nOutro)}</b> ${m.msg.ok ? m.msg.txt : `tentou, mas não entrou. ${m.msg.txt}`}${m.msg.ok ? "" : " <i>A vez passou.</i>"}</p>` : `<p class="mpc-msg neutra">🤖 <b>Byte:</b> leiam a encomenda e comecem pelo <b>gabinete</b>. Toque numa peça para ver o que ela é.</p>`;
    box.innerHTML = `<div class="mpc${minhaVez ? " minha-vez" : ""}">
      <div class="mpc-enc"><span class="mpc-enc-ic">${E.ic || "🖥️"}</span><div><b>Encomenda: ${esc(E.nome || "")}</b><small>${esc(E.cliente || "")}: “${esc(E.fala || "")}”</small></div>
        <div class="mpc-cont"><span title="Peças montadas">🔩 <b>${montadas(m)}</b> de ${m.nec}</span><span class="mpc-relogio${resta <= 30 ? " pouco" : ""}" title="Tempo da bancada">⏰ <b>${mm}:${ss}</b></span><span class="pr-selo roxo">${esc(D.nome)}</span></div></div>
      ${msg}
      <div class="mpc-meio"><div class="mpc-banc-wrap">${bancada(m, { eu, sel: S.sel, brilho: D.brilho && minhaVez, ult: m.msg && m.msg.ok && m.msg.l })}
          <button type="button" class="mpc-caixa" data-cx="1" aria-label="Caixa de devolução">📦<b>Caixa de devolução</b><small>${(m.cx || []).length ? (m.cx || []).map(p => esc(def(m.it[p]).nome)).join(" · ") : "para as peças que não servem"}</small></button></div>
        <aside class="mpc-lado">${S.sel || S.ver ? ficha(S.sel ? S.sel.k : S.ver) : `<div class="mpc-ficha vazia"><p>👆 <b>Toque numa peça</b> da sua mão para ver o que ela é, para que serve e onde fica.</p><p>Depois, <b>arraste</b> a peça até o lugar dela (ou toque na peça e depois no lugar).</p></div>`}</aside></div>
      <div class="mpc-maos"><div><span class="pr-selo azul">🖐️ Suas peças</span>${mao(m, eu, true, S)}</div>
        <div class="mpc-mao-outro"><span class="pr-selo lar">🖐️ Peças de ${esc(ctx.nOutro)}</span>${mao(m, outro, false)}</div></div>
      <p class="mpc-bts"><button type="button" class="btn btn-sec mpc-passar" ${minhaVez ? "" : "disabled"}>⏭ Passar a vez <small>(nenhuma peça minha cabe agora)</small></button></p></div>`;
    ligarTermos(box, ctx.sobre);
    const enviar = mv => { if (!minhaVez) return; box.querySelectorAll("button").forEach(b => { if (!b.classList.contains("mpc-termo")) b.disabled = true; }); ctx.jogar(mv); S.sel = null; };
    const pb = box.querySelector(".mpc-passar"); if (pb) pb.onclick = () => enviar({ t: "passar" });
    const soltar = (p, alvoEl) => { if (!alvoEl) return false; if (alvoEl.dataset.cx) { enviar({ t: "devolver", p }); return true; } if (alvoEl.dataset.l) { enviar({ t: "por", p, l: alvoEl.dataset.l }); return true; } return false; };
    // tocar no lugar / na caixa com uma peça escolhida = soltar
    box.querySelectorAll(".mpc-alvo, .mpc-caixa").forEach(a => a.onclick = () => { if (!S.sel) return; if (!minhaVez) { P.toast && P.toast("⏳ Espere a sua vez para pôr a peça."); return; } soltar(S.sel.p, a); });
    // cartas: tocar = escolher e ver a ficha · arrastar = levar até o lugar (mouse, dedo ou caneta)
    box.querySelectorAll(".mpc-carta").forEach(c => {
      const p = c.dataset.p, k = m.it[p];
      c.onpointerdown = ev => {
        if (c.classList.contains("dele")) { S.sel = null; S.ver = k; ctx.repintar(); return; }
        const x0 = ev.clientX, y0 = ev.clientY; let fant = null, sobreEl = null;
        const mover = e => { if (!fant && Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return;
          if (!fant) { if (!minhaVez) return; arrastando = true; fant = c.cloneNode(true); fant.className = "mpc-carta mpc-fant"; (box.closest(".pr-tela") || document.body).appendChild(fant); }
          fant.style.left = e.clientX + "px"; fant.style.top = e.clientY + "px";
          fant.style.display = "none"; const el = document.elementFromPoint(e.clientX, e.clientY); fant.style.display = "";
          const a = el && el.closest(".mpc-alvo, .mpc-caixa"); if (a !== sobreEl) { if (sobreEl) sobreEl.classList.remove("sobre"); sobreEl = a; if (a) a.classList.add("sobre"); } };
        const fim = e => { removeEventListener("pointermove", mover); removeEventListener("pointerup", fim); removeEventListener("pointercancel", fim);
          if (fant) { fant.remove(); arrastando = false; if (sobreEl) sobreEl.classList.remove("sobre"); if (e.type === "pointerup" && sobreEl) { S.sel = { p, k, trap: !!def(k).trap }; soltar(p, sobreEl); } ctx.repintar(); return; }
          S.sel = S.sel && S.sel.p === p ? null : { p, k, trap: !!def(k).trap }; S.ver = null; ctx.repintar(); };
        addEventListener("pointermove", mover); addEventListener("pointerup", fim); addEventListener("pointercancel", fim);
      };
      c.onclick = ev => ev.preventDefault();
    });
  }
  // ⏱️ o relógio da bancada anda sozinho na tela (o tempo de verdade é o do servidor)
  function tique(box, m) { const r = box.querySelector(".mpc-relogio b"); if (!r || !m || m.fim) return; const s = Math.max(0, Math.ceil((m.fimEm - Date.now()) / 1000)); r.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); r.parentNode.classList.toggle("pouco", s <= 30); }

  /* ---------------- 🎉 o fim: o PC liga (ou não) e o resumo do que cada peça faz ---------------- */
  // 💡 Você sabia? — fatos conferidos em 05/12/2026 (fontes no fim do arquivo)
  const SABIA = [
    "O primeiro HD da história, o IBM 350, de 1956, tinha <b>50 discos de 61 cm</b> girando juntos e pesava <b>mais de uma tonelada</b>. Guardava uns <b>3,75 MB</b>: hoje, um SSD do tamanho de um chiclete guarda milhares de vezes mais.",
    "O ENIAC, um dos primeiros computadores eletrônicos, apresentado em 1946, pesava cerca de <b>30 toneladas</b>, tinha perto de <b>18 mil válvulas</b> e ocupava uma sala de uns <b>9 por 15 metros</b>. Hoje, um processador bem mais rápido cabe na ponta do dedo.",
    "O disquete de 3,5 polegadas guardava só <b>1,44 MB</b>. Ele saiu de moda, mas virou o desenho do botão <b>💾 Salvar</b> em muitos programas até hoje.",
    "A memória RAM <b>esquece tudo</b> quando o computador desliga. Por isso a gente <b>salva</b> os trabalhos: o que é salvo vai para o SSD ou o HD, que guardam mesmo sem energia."
  ];
  function fim(m, eu, nOutro) {
    const f = m.fim || {}, E = ENCOMENDAS[m.enc] || {}, lig = f.mot === "ligou", mon = montadas(m);
    const tit = lig ? ["🖥️", "O PC LIGOU!"] : f.mot === "tempo" ? ["⏰", "O tempo da bancada acabou!"] : f.mot === "encerrada" ? ["⏹", "O professor encerrou esta mesa."] : f.mot === "largada" ? ["🏁", "A aula vai começar!"]
      : f.fica === eu ? ["🛠️", `${esc(nOutro)} ${f.mot === "desistiu" ? "desistiu" : f.mot === "ausente" ? "perdeu a vez 3 vezes seguidas" : "saiu da praça"}.`] : ["🛠️", f.mot === "desistiu" ? "Você desistiu da montagem." : f.mot === "ausente" ? "Você perdeu a vez 3 vezes seguidas e saiu da mesa." : "Você saiu da praça no meio da montagem."];
    const sub = lig ? `Vocês montaram juntos o <b>${esc(E.nome || "PC")}</b> sem faltar nenhuma peça. ${esc((E.cliente || "").split(",")[0])} vai adorar! 🎉` : `Vocês montaram <b>${mon} de ${m.nec}</b> peças${f.mot === "tempo" ? (mon * 2 >= m.nec ? ": mais da metade. Quase lá!" : ". Na próxima, prestem atenção na ordem: gabinete, placa-mãe e depois o resto.") : "."}`;
    const usadas = Object.keys(m.it).filter(p => !PECAS[m.it[p]].trap), traps = Object.keys(m.it).filter(p => PECAS[m.it[p]].trap);
    const resumo = `<div class="mpc-resumo"><h3>🔎 O que cada peça faz</h3><div class="mpc-res-grade">${usadas.map(p => { const d = def(m.it[p]), ok = m.pc[d.base] === p; return `<div class="mpc-res${ok ? "" : " falta"}">${desenho(m.it[p])}<b>${esc(d.nome)}</b><small>${ok ? "" : "❗ ficou faltando · "}${comTermos(esc(d.curto))}</small></div>`; }).join("")}</div>
      ${traps.length ? `<p class="mpc-res-tr"><b>🎭 Ficaram de fora (não serviam):</b> ${traps.map(p => `${esc(def(m.it[p]).nome)}${(m.cx || []).includes(p) ? " ✅" : ""}`).join(" · ")}</p>` : ""}</div>`;
    return { tit, sub, html: (lig ? `<div class="mpc-festa">${bancadaLigada(m)}<i class="mpc-confete"></i></div>` : "") + resumo, sabia: SABIA[Math.floor(Math.random() * SABIA.length)] };
  }
  const bancadaLigada = m => `<div class="mpc-banc-fim">${bancada(m, { ligado: true })}</div>`;
  // 📽️ miniatura para o projetor: a encomenda, as peças que já entraram e o tempo
  function mini(m) {
    const E = ENCOMENDAS[m.enc] || {}, bs = Object.values(m.it || {}).filter(k => !PECAS[k].trap);
    return `<div class="mpc-mini"><span>${E.ic || "🖥️"} ${esc(E.nome || "")}</span><div>${bs.map(k => { const d = def(k); return `<i class="${m.pc && m.pc[d.base] ? "ok" : ""}" title="${esc(d.nome)}">${desenho(k)}</i>`; }).join("")}</div><small>🔩 ${montadas(m)} de ${m.nec}</small></div>`;
  }

  P.montepc = { nova, conferir, aplicar, proxVez, montadas, faltam, liberado, ehTeste, pintar, tique, fim, mini, ficha, desenho, def, abrirTermo, ligarTermos,
    arrastando: () => arrastando, ENCOMENDAS, PECAS, BASES, DIF, TERMOS, SABIA, LUGARES };
})();
/* 📚 Fontes do 💡 Você sabia? (conferidas em 05/12/2026):
   - IBM 350 (1956): Computer History Museum, "1956: First commercial hard disk drive shipped" (50 discos de 24 pol., 3,75 MB);
     Tom's Hardware, 2025 ("unit weighed more than a ton").
   - ENIAC: Smithsonian (nmah_334742): sala de 30 × 50 pés (≈ 9 × 15 m), 30 toneladas, cerca de 18.000 válvulas.
   - Disquete de 3,5 pol. de 1,44 MB: IBM, "Floppy disk storage" (ibm.com/history/floppy-disk).
   - RAM apaga ao desligar; SSD/HD guardam sem energia: conceito básico de memória volátil × armazenamento.
   - BNCC Computação (complemento à BNCC, Parecer CNE/CEB nº 2/2022): EF05CO05 e EF15CO06. */

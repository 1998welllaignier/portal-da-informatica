/* 🌟 MODO HELENA · "Vez da Helena" (25/11/2026, pedido do professor Welington Laignier)
   Homenagem à aluna que inspirou o modo. Vale para qualquer aluno marcado no painel (ficha do aluno › 🌟 Modo Helena).
   Problema: em dupla com um colega que não é da Trilha, o aluno ficava "só de figurante" (participação periférica).
   Solução (interdependência positiva, Aprendizagem Cooperativa):
   - EM DUPLA: a dupla faz a apostila normal; em cada etapa de tarefas aparece a carta "🌟 Agora é a vez da <nome>!".
     O colega lê em voz alta (leitura mediada — os computadores da sala não têm som) e ela responde com UM toque:
     desenhos grandes, sem digitar, sem arrastar, sem tempo correndo. A etapa só abre depois da resposta
     (ou do "😴 escolheu descansar agora"). Acerto vale XP para a dupla.
   - SOZINHA: "🌟 Trilha da <nome>": as mesmas cartas em sequência, com uma pausa para descansar a mão no meio e o
     "Conte para o professor" no fim.
   - O visto do dia vem da presença (painel.js), não de terminar tarefas. O relatório mostra as vezes (relatorio.js).
   Dados: config/liberar_<turma>.helena = { alunoId: true } (lido pelo aluno) e alunos/<id>.modoHelena (painel).
   Progresso: prog.atv["<missão>-hz-<carta>"] = { status: "certo" | "descanso" | "contou", tentativas, quando, hz: 1 }.
   Pontos (podio.js › extrasHelena): de primeira +40, com nova tentativa +25, "contou" +40; até +200 por missão. */
(function () {
  const P = window.PORTAL; if (!P) return;
  const { esc, h } = P.util;

  /* ---------------- 🃏 CARTAS (conteúdo conferido; frases curtas para a leitura mediada) ----------------
     tipos: imagem (toque no desenho certo) · simnao · ordem (toque na ordem, sem arrastar) · achar (toque nas caixas
     uma de cada vez até achar) · explica (contar para o colega/professor). Sempre 2 ou 3 opções. */
  const C8 = {
    m1: [
      { id: "achar7", tipo: "achar", pergunta: "Ache o número 7. Toque nas caixas uma de cada vez, da esquerda para a direita.", caixas: [3, 9, 7, 1, 5], alvo: 7,
        festa: "Você fez uma busca sequencial, igual ao computador: olhou uma caixa de cada vez até achar!" },
      { id: "ordem", tipo: "ordem", pergunta: "Coloque em ordem, do menor para o maior. Toque primeiro no menor número.", itens: [{ ic: "2️⃣", txt: "2" }, { ic: "5️⃣", txt: "5" }, { ic: "8️⃣", txt: "8" }],
        festa: "A lista ficou em ordem: 2, 5, 8. Ordenar é o que o computador faz para achar as coisas mais rápido!" },
      { id: "lista", tipo: "imagem", pergunta: "Qual destes é uma lista?", opcoes: [{ ic: "📝", txt: "Lista de compras" }, { ic: "🍎", txt: "Uma maçã" }, { ic: "⚽", txt: "Uma bola" }], certo: 0,
        festa: "Isso! A lista de compras guarda várias coisas, uma embaixo da outra." },
      { id: "dicio", tipo: "simnao", pergunta: "No dicionário, as palavras estão em ordem alfabética (A, B, C...)?", certo: true,
        festa: "Sim! Por isso é fácil achar uma palavra no dicionário." },
      { id: "explica", tipo: "explica", pergunta: "Conte como você achou o número 7." }
    ],
    m2: [
      { id: "cabo", tipo: "imagem", pergunta: "Qual destes passa no fundo do mar e leva a internet?", opcoes: [{ ic: "🌊", txt: "Cabo no mar" }, { ic: "🚗", txt: "Carro" }, { ic: "🍎", txt: "Fruta" }], certo: 0,
        festa: "Isso! Cabos enormes passam no fundo do mar e levam a internet de um país para outro." },
      { id: "datacenter", tipo: "imagem", pergunta: "Onde ficam guardadas as fotos da nuvem?", opcoes: [{ ic: "🏢", txt: "Prédio cheio de computadores" }, { ic: "☁️", txt: "Nuvem do céu" }, { ic: "🎒", txt: "Mochila" }], certo: 0,
        festa: "Isso! A nuvem é um prédio cheio de computadores. Ele se chama data center." },
      { id: "juntos", tipo: "simnao", pergunta: "Vários computadores trabalhando juntos terminam o trabalho mais rápido?", certo: true,
        festa: "Sim! Dividir o trabalho deixa tudo mais rápido, como uma turma arrumando a sala junta." },
      { id: "caminho", tipo: "ordem", pergunta: "O caminho do vídeo até o celular: toque na ordem, do começo ao fim.", itens: [{ ic: "🏢", txt: "Data center" }, { ic: "🌊", txt: "Cabo" }, { ic: "📱", txt: "Celular" }],
        festa: "Isso! O vídeo sai do data center, passa pelos cabos e chega ao celular." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que passa no fundo do mar e leva a internet." }
    ],
    m3: [
      { id: "endereco", tipo: "imagem", pergunta: "Qual destes é um dado pessoal, que a gente não passa para estranhos?", opcoes: [{ ic: "🏠", txt: "Endereço de casa" }, { ic: "🌞", txt: "O sol" }, { ic: "🌳", txt: "Uma árvore" }], certo: 0,
        festa: "Isso! O endereço de casa é um dado pessoal. Só passamos para quem confiamos." },
      { id: "senha", tipo: "simnao", pergunta: "Uma pessoa desconhecida pede a sua senha. Você passa?", certo: false,
        festa: "Muito bem! Senha é segredo: não se passa para ninguém." },
      { id: "noticia", tipo: "imagem", pergunta: "Chegou uma notícia estranha no celular. O que fazer?", opcoes: [{ ic: "🤔", txt: "Conferir antes" }, { ic: "📤", txt: "Mandar para todos" }], certo: 0,
        festa: "Isso! Antes de compartilhar, a gente confere se a notícia é verdadeira." },
      { id: "foto", tipo: "simnao", pergunta: "Posso postar a foto de um colega sem pedir para ele?", certo: false,
        festa: "Muito bem! Antes de postar a foto de alguém, a gente pede permissão." },
      { id: "explica", tipo: "explica", pergunta: "Conte um dado pessoal que a gente não passa para estranhos." }
    ],
    m4: [
      { id: "ler", tipo: "imagem", pergunta: "Antes de clicar em ACEITO, o que a gente faz?", opcoes: [{ ic: "📖", txt: "Ler ou pedir ajuda" }, { ic: "🙈", txt: "Clicar sem ler" }], certo: 0,
        festa: "Isso! Primeiro a gente lê (ou pede ajuda para ler). Depois decide." },
      { id: "aceito", tipo: "imagem", pergunta: "Qual botão quer dizer que você concorda?", opcoes: [{ ic: "✅", txt: "ACEITO" }, { ic: "❌", txt: "RECUSO" }], certo: 0,
        festa: "Isso! ACEITO quer dizer que você concorda com as regras." },
      { id: "lanterna", tipo: "simnao", pergunta: "Um aplicativo de lanterna precisa ver os seus contatos?", certo: false,
        festa: "Muito bem! Lanterna não precisa dos seus contatos. Desconfie!" },
      { id: "dados", tipo: "simnao", pergunta: "O aplicativo pode usar os dados que você entrega para ele?", certo: true,
        festa: "Sim! Por isso a gente lê os termos de uso antes de aceitar." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que a gente faz antes de clicar em ACEITO." }
    ]
  };
  const pega = (mid, id) => Object.assign({}, C8[mid].find(c => c.id === id), { id: mid + id });
  C8.rv = [pega("m1", "achar7"), pega("m2", "cabo"), pega("m3", "senha"), pega("m4", "ler"), pega("m2", "datacenter"), pega("m3", "endereco"),
    { id: "explica", tipo: "explica", pergunta: "Conte o que você mais gostou de aprender neste bimestre." }];
  /* 🌟 9º ano · 1º bimestre de 2027 (09/12/2026, pedido do professor: o Modo Helena acompanha a aluna no 9º ano).
     Mesmo estilo das cartas do 8º: um toque, 2 ou 3 opções, frases curtas, textos que servem a menino e a menina. */
  const C9b1 = {
    m1: [
      { id: "ponto", tipo: "imagem", pergunta: "No mapa, cada lugar vira um ponto. Qual destes é um lugar do mapa?", opcoes: [{ ic: "🏫", txt: "A escola" }, { ic: "🍌", txt: "Uma banana" }, { ic: "🎵", txt: "Uma música" }], certo: 0,
        festa: "Isso! A escola é um lugar: no mapa, ela vira um ponto. Esse ponto se chama vértice." },
      { id: "rua", tipo: "imagem", pergunta: "O que liga uma esquina a outra?", opcoes: [{ ic: "🛣️", txt: "A rua" }, { ic: "☁️", txt: "A nuvem" }], certo: 0,
        festa: "Isso! A rua liga dois lugares. No grafo, essa ligação se chama aresta." },
      { id: "menor", tipo: "imagem", pergunta: "Qual caminho chega mais rápido na escola?", opcoes: [{ ic: "🐢", txt: "9 minutos" }, { ic: "🐇", txt: "5 minutos" }, { ic: "🐌", txt: "8 minutos" }], certo: 1,
        festa: "Isso! 5 minutos é o menor tempo. O aplicativo de mapa procura sempre o caminho de menor soma." },
      { id: "app", tipo: "simnao", pergunta: "O aplicativo de mapa ajuda a achar o caminho mais rápido?", certo: true,
        festa: "Sim! Ele faz as contas de todas as ruas e mostra o caminho mais rápido." },
      { id: "explica", tipo: "explica", pergunta: "Conte qual é o caminho que você faz de casa até a escola." }
    ],
    m2: [
      { id: "raiz", tipo: "imagem", pergunta: "Na árvore das pastas, onde fica a raiz, onde tudo começa?", opcoes: [{ ic: "⬆️", txt: "Em cima" }, { ic: "⬇️", txt: "Embaixo" }], certo: 0,
        festa: "Isso! Na computação, a árvore fica de cabeça para baixo: a raiz fica em cima." },
      { id: "pasta", tipo: "imagem", pergunta: "Qual destes guarda arquivos dentro dele?", opcoes: [{ ic: "📁", txt: "Pasta" }, { ic: "🍎", txt: "Maçã" }, { ic: "⚽", txt: "Bola" }], certo: 0,
        festa: "Isso! A pasta guarda arquivos. As pastas formam uma árvore." },
      { id: "folha", tipo: "imagem", pergunta: "No fim do galho fica a folha. Qual destes é uma folha da árvore das pastas?", opcoes: [{ ic: "📄", txt: "Um arquivo" }, { ic: "📁", txt: "A pasta Documentos" }], certo: 0,
        festa: "Isso! O arquivo fica no fim do galho: ele é a folha." },
      { id: "ordem", tipo: "ordem", pergunta: "Toque na ordem, de cima para baixo: da raiz até o arquivo.", itens: [{ ic: "📁", txt: "Documentos" }, { ic: "📂", txt: "Escola" }, { ic: "📄", txt: "redação" }],
        festa: "Isso! Documentos → Escola → redação. Esse é o caminho na árvore." },
      { id: "explica", tipo: "explica", pergunta: "Conte onde você guardaria uma foto no computador." }
    ],
    m3: [
      { id: "simnao", tipo: "imagem", pergunta: "Na árvore de decisão, as perguntas têm que resposta?", opcoes: [{ ic: "👍👎", txt: "Sim ou não" }, { ic: "🎨", txt: "Uma cor" }], certo: 0,
        festa: "Isso! Cada pergunta tem resposta sim ou não. Cada resposta leva para um galho." },
      { id: "eletronico", tipo: "simnao", pergunta: "O monitor é eletrônico?", certo: true,
        festa: "Sim! O monitor liga na tomada: é eletrônico." },
      { id: "tela", tipo: "imagem", pergunta: "É eletrônico e tem tela. O que é?", opcoes: [{ ic: "🖥️", txt: "Monitor" }, { ic: "✏️", txt: "Lápis" }, { ic: "🪑", txt: "Cadeira" }], certo: 0,
        festa: "Isso! Você seguiu os galhos da árvore e chegou à resposta: monitor." },
      { id: "escrever", tipo: "imagem", pergunta: "Não é eletrônico e serve para escrever. O que é?", opcoes: [{ ic: "✏️", txt: "Lápis" }, { ic: "⌨️", txt: "Teclado" }], certo: 0,
        festa: "Isso! Lápis não é eletrônico e serve para escrever." },
      { id: "explica", tipo: "explica", pergunta: "Faça uma pergunta de sim ou não para o seu colega adivinhar um objeto." }
    ],
    m4: [
      { id: "vizinho", tipo: "imagem", pergunta: "Do pátio dá para ir à cantina. A cantina é vizinha do pátio?", opcoes: [{ ic: "👍", txt: "Sim, é vizinha" }, { ic: "👎", txt: "Não é" }], certo: 0,
        festa: "Isso! Os lugares ligados são vizinhos. O computador guarda a lista dos vizinhos de cada lugar." },
      { id: "contar", tipo: "imagem", pergunta: "O pátio tem 4 vizinhos: portão, cantina, informática e biblioteca. Quantos são?", opcoes: [{ ic: "4️⃣", txt: "4" }, { ic: "2️⃣", txt: "2" }], certo: 0,
        festa: "Isso! 4 vizinhos. Esse número se chama grau." },
      { id: "se", tipo: "imagem", pergunta: "No programa, qual bloco faz uma pergunta?", opcoes: [{ ic: "❓", txt: "se" }, { ic: "📢", txt: "mostrar" }], certo: 0,
        festa: "Isso! O bloco se faz a pergunta. O bloco mostrar mostra a resposta." },
      { id: "lista", tipo: "simnao", pergunta: "O computador pode guardar os lugares numa lista?", certo: true,
        festa: "Sim! Ele guarda uma lista com os vizinhos de cada lugar." },
      { id: "explica", tipo: "explica", pergunta: "Conte quais lugares ficam perto da sala de informática." }
    ],
    m5: [
      { id: "travada", tipo: "imagem", pergunta: "A catraca do ônibus está travada. O que libera a catraca?", opcoes: [{ ic: "💳", txt: "Passar o cartão" }, { ic: "🚶", txt: "Empurrar" }], certo: 0,
        festa: "Isso! O cartão muda a catraca de travada para liberada." },
      { id: "dois", tipo: "imagem", pergunta: "Como a catraca pode estar?", opcoes: [{ ic: "🔒🔓", txt: "Travada ou liberada" }, { ic: "🌈", txt: "Colorida" }], certo: 0,
        festa: "Isso! Travada ou liberada: esses são os estados da catraca." },
      { id: "gira", tipo: "simnao", pergunta: "Depois que uma pessoa passa, a catraca trava de novo?", certo: true,
        festa: "Sim! Uma pessoa passa e ela trava de novo, esperando o próximo cartão." },
      { id: "maquina", tipo: "imagem", pergunta: "Qual destes também muda de estado?", opcoes: [{ ic: "🚦", txt: "Semáforo" }, { ic: "🪨", txt: "Pedra" }], certo: 0,
        festa: "Isso! O semáforo muda: verde, amarelo, vermelho. É uma máquina de estados." },
      { id: "explica", tipo: "explica", pergunta: "Conte como a catraca do ônibus funciona." }
    ],
    m6: [
      { id: "tocar", tipo: "imagem", pergunta: "Você toca no ícone do aplicativo. O que acontece?", opcoes: [{ ic: "📲", txt: "O aplicativo abre" }, { ic: "🌧️", txt: "Começa a chover" }], certo: 0,
        festa: "Isso! Tocar é um evento. O programa responde abrindo o aplicativo." },
      { id: "mensagem", tipo: "imagem", pergunta: "Chegou uma mensagem. O que o celular faz?", opcoes: [{ ic: "📳", txt: "Vibra e avisa" }, { ic: "🔌", txt: "Desliga" }], certo: 0,
        festa: "Isso! A mensagem chegou (evento) e o celular vibra (resposta)." },
      { id: "pular", tipo: "simnao", pergunta: "No jogo, apertar o botão de pular faz o personagem pular?", certo: true,
        festa: "Sim! Cada vez que você aperta, ele pula de novo." },
      { id: "contador", tipo: "ordem", pergunta: "O botão foi apertado 3 vezes. Toque nos números na ordem em que aparecem.", itens: [{ ic: "1️⃣", txt: "1" }, { ic: "2️⃣", txt: "2" }, { ic: "3️⃣", txt: "3" }],
        festa: "Isso! A cada clique, o contador aumenta: 1, 2, 3." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que acontece quando você toca num aplicativo do celular." }
    ],
    m7: [
      { id: "ciclo", tipo: "ordem", pergunta: "Toque nas cores do semáforo na ordem certa, começando pelo verde.", itens: [{ ic: "🟢", txt: "Verde" }, { ic: "🟡", txt: "Amarelo" }, { ic: "🔴", txt: "Vermelho" }],
        festa: "Isso! Verde → amarelo → vermelho, e depois volta para o verde." },
      { id: "vermelho", tipo: "imagem", pergunta: "O semáforo está vermelho para os carros. Os carros...", opcoes: [{ ic: "🛑", txt: "Param" }, { ic: "🏎️", txt: "Correm" }], certo: 0,
        festa: "Isso! No vermelho os carros param." },
      { id: "botao", tipo: "simnao", pergunta: "Em muitos semáforos, o pedestre aperta um botão para atravessar?", certo: true,
        festa: "Sim! O botão avisa o semáforo que tem alguém querendo atravessar." },
      { id: "depois", tipo: "imagem", pergunta: "Depois do amarelo vem qual cor?", opcoes: [{ ic: "🔴", txt: "Vermelho" }, { ic: "🟢", txt: "Verde" }], certo: 0,
        festa: "Isso! Depois do amarelo vem o vermelho." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz para atravessar a rua com segurança." }
    ],
    m8: [
      { id: "lugar", tipo: "imagem", pergunta: "Qual destes é um lugar da nossa escola?", opcoes: [{ ic: "🍽️", txt: "Cantina" }, { ic: "🏖️", txt: "Praia" }, { ic: "✈️", txt: "Aeroporto" }], certo: 0,
        festa: "Isso! A cantina é um lugar da escola. No grafo, ela vira um ponto." },
      { id: "patio", tipo: "imagem", pergunta: "Qual lugar da escola tem caminho para quase todos os outros?", opcoes: [{ ic: "🏃", txt: "O pátio" }, { ic: "📚", txt: "A biblioteca" }], certo: 0,
        festa: "Isso! O pátio liga com 4 lugares. É o lugar mais conectado." },
      { id: "rapido", tipo: "imagem", pergunta: "Do portão até a informática: qual caminho é mais rápido?", opcoes: [{ ic: "🐇", txt: "3 minutos" }, { ic: "🐢", txt: "4 minutos" }], certo: 0,
        festa: "Isso! 3 minutos é mais rápido que 4." },
      { id: "fechado", tipo: "simnao", pergunta: "Se um corredor fecha para reforma, a gente precisa achar outro caminho?", certo: true,
        festa: "Sim! Quando um caminho fecha, a gente procura outro. O aplicativo de mapa faz isso também." },
      { id: "explica", tipo: "explica", pergunta: "Conte qual caminho você faz do portão até a sala de informática." }
    ]
  };
  const pega9 = (mid, id) => Object.assign({}, C9b1[mid].find(c => c.id === id), { id: mid + id });
  C9b1.rv = [pega9("m1", "menor"), pega9("m2", "raiz"), pega9("m3", "tela"), pega9("m5", "travada"), pega9("m6", "tocar"), pega9("m7", "ciclo"),
    { id: "explica", tipo: "explica", pergunta: "Conte o que você mais gostou de aprender neste bimestre." }];
  const CARTAS = { "informatica-8ano-4bim": C8, "informatica-9ano-2027-1bim": C9b1 };

  const baseDe = aid => { const a = P.apostila(aid) || {}; return a.base || aid; };
  function cartas(aid, mid) { return ((CARTAS[baseDe(aid)] || {})[mid] || []).slice(); }

  /* ---------------- quem é do Modo Helena nesta sessão ---------------- */
  let memo = { k: "", v: null };
  async function estado(s) {
    if (!s || !s.nuvem || !(s.alunoIds || []).length || !P.nuvem || !P.nuvem.app) return null;
    const k = s.alunoIds.join("+") + "|" + s.turma + "|" + s.entrou;
    if (memo.k === k && Date.now() - (memo.em || 0) < 60000) return memo.v;   // 02/12/2026: relê a cada minuto (o professor liga o modo com o aluno já dentro)
    let mapa = {};
    try { const turmas = [...new Set([s.turma, ...(s.turmasAlunos || [])].filter(Boolean))];
      for (const t of turmas) { const sn = await P.nuvem.app(0).db.collection("config").doc("liberar_" + t).get(); if (sn.exists) Object.assign(mapa, sn.data().helena || {}); } } catch (e) { mapa = {}; }
    const i = s.alunoIds.findIndex(id => mapa[id]);
    const primeiro = n => String(n || "").trim().split(/\s+/)[0] || "";
    const apel = j => (s.apelidos || [])[j] && !/^[^\wÀ-ú]/.test(s.apelidos[j]) ? s.apelidos[j] : primeiro((s.nomes || [])[j]);
    let v = null;
    if (i >= 0) {
      const outros = s.alunoIds.map((_, j) => j).filter(j => j !== i && !mapa[s.alunoIds[j]]);
      v = { idx: i, nome: primeiro(s.nomes[i]) || "você", dupla: outros.length > 0, solo: s.alunoIds.length === 1,
        colega: outros.length ? outros.map(j => primeiro(s.nomes[j])).join(" e ") : "" };
      // 👭 26/11/2026 (professor): duas do Modo Helena juntas fazem a Trilha juntas, revezando as cartas (uma lê para a outra)
      if (s.alunoIds.length > 1 && !outros.length) { const nomes = s.alunoIds.map((_, j) => primeiro(s.nomes[j]) || "colega");
        v = { idx: i, nome: nomes.join(" e "), nomes, dupla: false, solo: true, juntas: true, colega: "" }; }
    }
    memo = { k, v, em: Date.now() }; return v;
  }
  function limpar() { memo = { k: "", v: null }; }

  /* ---------------- progresso ---------------- */
  const chave = (mid, c) => mid + "-hz-" + c.id;
  function feita(aid, mid, c) { const st = (P.getProg(aid).atv || {})[chave(mid, c)]; return !!(st && st.status); }
  function gravar(aid, mid, c, status, tentativas, naTrilha) {
    const p = P.getProg(aid); p.atv = p.atv || {};
    const k = chave(mid, c); if (p.atv[k] && p.atv[k].status && p.atv[k].status !== "descanso") return;   // vale a primeira resposta
    p.atv[k] = { status, tentativas: tentativas || 0, quando: Date.now(), hz: 1, ...(naTrilha ? { so: 1 } : {}) };
    P.setProg(aid, p);
  }

  /* ---------------- 🃏 a carta ---------------- */
  const embaralhar = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function carta(c, hz, fim, ao) {   // ao(status, erros): grava na hora; fim(): fecha/avança depois da festa
    const nome = esc(hz.nome), col = hz.dupla ? esc(hz.colega) : "";
    const leitor = hz.dupla ? `<p class="hz-leitor">👧🧒 <b>${col}</b>, leia em voz alta para ${nome}:</p>` : "";
    const passos = c.tipo === "explica" ? "" : `<ol class="hz-passos"><li>${hz.dupla ? "👂 Ouça" : "👀 Leia"}</li><li>👀 Olhe os desenhos</li><li>👆 Toque ${c.tipo === "ordem" ? "na ordem" : c.tipo === "achar" ? "uma caixa de cada vez" : "na resposta"}</li></ol>`;
    const el = h(`<div class="hz-carta" role="dialog" aria-modal="true" aria-label="Sua vez, ${nome}">
      <p class="hz-tit">🌟 Sua vez, ${nome}!</p>${leitor}
      <p class="hz-perg">${esc(c.pergunta)}</p>${passos}
      <div class="hz-area"></div><p class="hz-msg" aria-live="polite"></p>
      <div class="hz-pe"><button type="button" class="hz-desc">😴 ${nome} escolheu descansar agora</button></div></div>`);
    const area = el.querySelector(".hz-area"), msg = el.querySelector(".hz-msg");
    let erros = 0, acabou = false;
    const terminar = (status) => { if (acabou) return; acabou = true; el.querySelectorAll("button").forEach(b => b.disabled = true);
      try { ao && ao(status, erros); } catch (e) { console.warn("vez da helena", e); }
      if (status === "descanso") { fim(status, erros); return; }
      msg.innerHTML = `<span class="hz-festa">🎉 Muito bem, ${nome}!</span>${c.festa ? `<br>${esc(c.festa)}` : ""}`; el.classList.add("hz-ok");
      setTimeout(() => fim(status, erros), c.festa ? 3200 : 1800); };
    const errou = (b, txt) => { erros++; if (b) { b.classList.add("hz-errado"); b.disabled = true; } msg.textContent = txt || "Quase! Tente de novo 😊"; el.classList.remove("hz-treme"); void el.offsetWidth; el.classList.add("hz-treme"); };
    if (c.tipo === "imagem" || c.tipo === "simnao") {
      const ops = c.tipo === "simnao" ? [{ ic: "👍", txt: "SIM", v: true }, { ic: "👎", txt: "NÃO", v: false }] : c.opcoes.map((o, i) => Object.assign({ v: i }, o));
      const lista = c.tipo === "simnao" ? ops : embaralhar(ops);
      lista.forEach(o => { const b = h(`<button type="button" class="hz-op"><span class="hz-ic">${o.ic}</span><span class="hz-tx">${esc(o.txt)}</span></button>`);
        b.onclick = () => (o.v === c.certo ? terminar("certo") : errou(b)); area.appendChild(b); });
    } else if (c.tipo === "ordem") {
      let n = 0; embaralhar(c.itens.map((o, i) => Object.assign({ i }, o))).forEach(o => {
        const b = h(`<button type="button" class="hz-op"><span class="hz-ic">${o.ic}</span><span class="hz-tx">${esc(o.txt)}</span><span class="hz-num" hidden></span></button>`);
        b.onclick = () => { if (o.i !== n) return errou(null, "Ainda não é esse. Qual vem antes? 😊"); const q = b.querySelector(".hz-num"); q.hidden = false; q.textContent = ++n; b.disabled = true; b.classList.add("hz-certo"); msg.textContent = "";
          if (n === c.itens.length) terminar("certo"); };
        area.appendChild(b); });
    } else if (c.tipo === "achar") {
      let n = 0; const bs = c.caixas.map((v, i) => { const b = h(`<button type="button" class="hz-caixa" aria-label="Caixa ${i + 1}">?</button>`);
        b.onclick = () => { if (i !== n) { msg.textContent = "Uma de cada vez: toque na caixa que está brilhando ✨"; return; }
          b.textContent = v; b.classList.add("hz-virada"); b.disabled = true; n++;
          if (v === c.alvo) { b.classList.add("hz-certo"); terminar("certo"); } else { msg.textContent = `${v} não é o ${c.alvo}. Próxima caixa! 👉`; brilho(); } };
        area.appendChild(b); return b; });
      const brilho = () => bs.forEach((b, i) => b.classList.toggle("hz-brilha", i === n));
      area.classList.add("hz-fila"); brilho();
    } else if (c.tipo === "explica") {
      const quem = hz.dupla ? col : "o professor";
      area.appendChild(h(`<p class="hz-explica">🗣️ ${nome}, conte para ${quem}!</p>`));
      const b = h(`<button type="button" class="hz-op hz-contou"><span class="hz-ic">✅</span><span class="hz-tx">${hz.dupla ? `${nome} contou` : "Contei!"}</span></button>`);
      b.onclick = () => terminar("contou"); area.appendChild(b);
      if (hz.dupla) area.appendChild(h(`<p class="hz-dica">${col}: escute com atenção e toque em ✅ quando terminar.</p>`));
    }
    el.querySelector(".hz-desc").onclick = () => terminar("descanso");
    return el;
  }

  /* ---------------- 👫 EM DUPLA: uma carta em cada etapa de tarefas ---------------- */
  function etapas(pages) { return pages.filter(p => (p.tipo === "missao" || p.tipo === "revisao") && (p.atividades || []).length); }
  function cartaDaEtapa(lista, eps, pid) {
    const i = eps.findIndex(p => p.id === pid); if (i < 0 || !lista.length) return null;
    const exp = lista.find(c => c.tipo === "explica"), resto = lista.filter(c => c.tipo !== "explica");
    if (i === eps.length - 1 && exp) return exp;                 // a última etapa fecha com o "conte para o colega"
    return resto[i] || null;
  }
  function naPagina(o) {   // { aid, mid, pages, pg, hz, aoFechar }
    const lista = cartas(o.aid, o.mid); if (!lista.length || !o.hz || !o.hz.dupla) return;
    const c = cartaDaEtapa(lista, etapas(o.pages), o.pg.id); if (!c || feita(o.aid, o.mid, c)) return;
    const fundo = h(`<div class="hz-fundo"></div>`);
    fundo.appendChild(carta(c, o.hz, () => { fundo.remove(); document.body.classList.remove("hz-aberta"); o.aoFechar && o.aoFechar(); }, (status, erros) => gravar(o.aid, o.mid, c, status, erros)));
    document.body.appendChild(fundo); document.body.classList.add("hz-aberta");
    const sair = () => { if (!document.body.contains(fundo)) { window.removeEventListener("hashchange", sair); return; } fundo.remove(); document.body.classList.remove("hz-aberta"); window.removeEventListener("hashchange", sair); };
    window.addEventListener("hashchange", sair);
  }

  /* ---------------- 🧍 SOZINHA: 🌟 Trilha da <nome> ---------------- */
  function sequencia(lista) {
    const exp = lista.filter(c => c.tipo === "explica"), resto = lista.filter(c => c.tipo !== "explica"), meio = Math.ceil(resto.length / 2);
    return [...resto.slice(0, meio), { id: "pausa", tipo: "pausa" }, ...resto.slice(meio), ...exp];
  }
  function telaSolo(o) {   // { mount, aid, mid, m, hz, apostilaHref }
    const lista = cartas(o.aid, o.mid), seq = sequencia(lista), nome = esc(o.hz.nome);
    const el = o.mount(`<section class="tela hz-solo"><header class="hz-cab"><p class="hz-sup">🌟 Trilha de ${nome}</p><h1>${esc(o.m.icone || "")} ${esc((o.m.titulo || "").replace(/^Missão \d+ – /, ""))}</h1>
      <ol class="hz-bolas">${seq.filter(c => c.tipo !== "pausa").map(() => "<li></li>").join("")}</ol></header><div class="hz-palco"></div>
      <p class="hz-rodape"><a href="${o.apostilaHref}">📚 Voltar às missões</a></p></section>`);
    const palco = el.querySelector(".hz-palco"), bolas = [...el.querySelectorAll(".hz-bolas li")];
    let pausaFeita = false;
    const pintar = () => { let k = 0; seq.forEach(c => { if (c.tipo === "pausa") return; const st = (P.getProg(o.aid).atv || {})[chave(o.mid, c)]; bolas[k].className = st && st.status ? (st.status === "descanso" ? "hz-b-desc" : "hz-b-ok") : ""; k++; }); };
    const proxima = () => {
      pintar(); palco.innerHTML = "";
      const i = seq.findIndex((c, j) => c.tipo === "pausa" ? (!pausaFeita && seq.slice(0, j).every(x => x.tipo === "pausa" || feita(o.aid, o.mid, x)) && seq.slice(j + 1).some(x => !feita(o.aid, o.mid, x))) : !feita(o.aid, o.mid, c));
      if (i < 0) { palco.appendChild(h(`<div class="hz-carta hz-final"><p class="hz-tit">🏆 Missão de ${nome} concluída!</p><p class="hz-perg">Parabéns pelo esforço, ${nome}! 🎉</p>
        <p class="hz-dica">Chame o professor para ver tudo o que você fez.</p></div>`)); return; }
      const c = seq[i];
      if (c.tipo === "pausa") { const pz = h(`<div class="hz-carta hz-pausa"><p class="hz-tit">🙌 Hora de descansar a mão!</p><p class="hz-perg">Mexa os dedos, abra e feche a mão, respire fundo. 😌</p>
          <div class="hz-area"><button type="button" class="hz-op"><span class="hz-ic">▶️</span><span class="hz-tx">Continuar</span></button></div></div>`);
        pz.querySelector("button").onclick = () => { pausaFeita = true; proxima(); }; palco.appendChild(pz); return; }
      let hzC = o.hz;
      if (o.hz.juntas && o.hz.nomes) { const k = seq.filter(x => x.tipo !== "pausa").indexOf(c), n = o.hz.nomes.length;
        hzC = Object.assign({}, o.hz, { nome: o.hz.nomes[k % n], colega: o.hz.nomes.filter((_, j) => j !== k % n).join(" e "), dupla: true }); }
      palco.appendChild(carta(c, hzC, () => proxima(), (status, erros) => gravar(o.aid, o.mid, c, status, erros, true)));
      window.scrollTo(0, 0);
    };
    proxima();
    return el;
  }

  /* ---------------- 🏆 pontos (usado pelo podio.js) ---------------- */
  /* ⚖️ 26/11/2026 (professor: "não é justo que elas fiquem em último lugar"): na 🌟 Trilha (sozinha ou duas juntas) as cartas
     SÃO a missão, então valem como uma missão inteira: todas de primeira = 1000 XP, igual a quem fez a missão completa
     (de primeira = inteira, com nova tentativa = metade, contou = inteira, descansou = 0). Em dupla com colega, como antes:
     as tarefas são da dupla e as cartas somam um extra (+40, +25, até +200). */
  function extras(mid, atv, aid) {
    const ks = Object.keys(atv || {}).filter(k => k.indexOf(mid + "-hz-") === 0 && atv[k]);
    if (ks.some(k => atv[k].so)) {
      const n = Math.max(1, (aid ? cartas(aid, mid).length : 0) || ks.length); let f = 0;
      ks.forEach(k => { const st = atv[k]; f += st.status === "certo" ? ((st.tentativas || 0) ? .5 : 1) : st.status === "contou" ? 1 : 0; });
      return Math.min(1000, Math.round(1000 * f / n));
    }
    let x = 0; ks.forEach(k => { const st = atv[k] || {};
      if (st.status === "certo") x += (st.tentativas || 0) ? 25 : 40; else if (st.status === "contou") x += 40; });
    return Math.min(200, x);
  }
  /* resumo para o relatório: { total, primeira, nova, contou, descanso } das cartas de um dia */
  function resumo(lista) {
    const r = { total: 0, primeira: 0, nova: 0, contou: 0, descanso: 0 };
    lista.forEach(st => { r.total++; if (st.status === "descanso") r.descanso++; else if (st.status === "contou") r.contou++; else if (st.tentativas) r.nova++; else r.primeira++; });
    return r;
  }

  // o nome de quem está no Modo Helena nesta sessão (para a barra de XP do aluno: "Sua vez, <nome>")
  const nomeAtual = () => (memo.v && memo.v.nome) || "";
  P.helena = { estado, nomeAtual, limpar, cartas, naPagina, telaSolo, extras, resumo, temCartas: (aid, mid) => cartas(aid, mid).length > 0 };
})();

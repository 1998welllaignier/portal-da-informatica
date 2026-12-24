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
  /* 🌟 9º ano · 2º bimestre de 2027: segurança digital e criptografia (09/12/2026). */
  const C9b2 = {
    m1: [
      { id: "mal", tipo: "imagem", pergunta: "Malware é um programa feito para quê?", opcoes: [{ ic: "😈", txt: "Para fazer mal" }, { ic: "🎂", txt: "Para fazer bolo" }], certo: 0,
        festa: "Isso! Malware é programa do mal: estraga, espiona ou rouba dados." },
      { id: "virus", tipo: "imagem", pergunta: "Qual destes passa de arquivo para arquivo, como uma gripe?", opcoes: [{ ic: "🦠", txt: "Vírus" }, { ic: "🌻", txt: "Flor" }, { ic: "📕", txt: "Livro" }], certo: 0,
        festa: "Isso! O vírus se espalha como uma gripe, de arquivo em arquivo." },
      { id: "loja", tipo: "imagem", pergunta: "De onde é mais seguro baixar um aplicativo?", opcoes: [{ ic: "🏪", txt: "Da loja oficial" }, { ic: "❓", txt: "De um link estranho" }], certo: 0,
        festa: "Isso! Na loja oficial os aplicativos passam por verificação." },
      { id: "gratis", tipo: "simnao", pergunta: "Um jogo pago aparece de graça num site estranho. Dá para confiar?", certo: false,
        festa: "Muito bem! Grátis demais é isca: pode ter um malware escondido." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz se o celular ficar cheio de propagandas." }
    ],
    m2: [
      { id: "mae", tipo: "imagem", pergunta: "Chega a mensagem: “Oi, mãe, troquei de número, me manda um Pix”. O que fazer?", opcoes: [{ ic: "📞", txt: "Ligar para o número antigo" }, { ic: "💸", txt: "Mandar o Pix" }], certo: 0,
        festa: "Isso! Primeiro a gente liga para o número que já conhece e confirma. Pode ser golpe!" },
      { id: "senha", tipo: "simnao", pergunta: "O banco pede a sua senha por mensagem?", certo: false,
        festa: "Muito bem! Banco sério nunca pede senha por mensagem." },
      { id: "pressa", tipo: "imagem", pergunta: "Qual destes é sinal de golpe?", opcoes: [{ ic: "⏰", txt: "“Só hoje! Agora!”" }, { ic: "📚", txt: "“Boa aula!”" }], certo: 0,
        festa: "Isso! Pressa demais é sinal de golpe. Calma e confira." },
      { id: "codigo", tipo: "simnao", pergunta: "Posso passar o código que chegou no meu celular para um desconhecido?", certo: false,
        festa: "Muito bem! O código é só seu. Nunca passe para ninguém." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz quando chega uma mensagem estranha." }
    ],
    m3: [
      { id: "segredo", tipo: "imagem", pergunta: "Criptografia serve para quê?", opcoes: [{ ic: "🤫", txt: "Esconder uma mensagem" }, { ic: "🔊", txt: "Deixar o som mais alto" }], certo: 0,
        festa: "Isso! A criptografia esconde a mensagem: só quem tem a chave consegue ler." },
      { id: "depois", tipo: "imagem", pergunta: "No alfabeto, qual letra vem depois do A?", opcoes: [{ ic: "🅱️", txt: "B" }, { ic: "🔤", txt: "Z" }], certo: 0,
        festa: "Isso! Depois do A vem o B. Na cifra de César, cada letra anda algumas casas no alfabeto." },
      { id: "ordem", tipo: "ordem", pergunta: "Toque nas letras na ordem do alfabeto.", itens: [{ ic: "🔠", txt: "A" }, { ic: "🔠", txt: "B" }, { ic: "🔠", txt: "C" }, { ic: "🔠", txt: "D" }],
        festa: "Isso! A, B, C, D. Andar 3 casas a partir do A dá o D." },
      { id: "chave", tipo: "simnao", pergunta: "Quem tem a chave consegue ler a mensagem secreta?", certo: true,
        festa: "Sim! A chave é o segredo para esconder e revelar a mensagem." },
      { id: "explica", tipo: "explica", pergunta: "Conte para que serve uma mensagem secreta." }
    ],
    m4: [
      { id: "cadeado", tipo: "imagem", pergunta: "No endereço do site, qual desenho mostra que a conversa é protegida?", opcoes: [{ ic: "🔒", txt: "Cadeado" }, { ic: "🍕", txt: "Pizza" }], certo: 0,
        festa: "Isso! O cadeado mostra que os dados viajam protegidos (cifrados)." },
      { id: "https", tipo: "imagem", pergunta: "Qual endereço é o protegido?", opcoes: [{ ic: "🔒", txt: "https://" }, { ic: "🔓", txt: "http://" }], certo: 0,
        festa: "Isso! O S do https quer dizer seguro: os dados viajam cifrados." },
      { id: "falso", tipo: "simnao", pergunta: "Um site falso também pode ter cadeado?", certo: true,
        festa: "Sim! Por isso a gente confere também o nome do site." },
      { id: "caixa", tipo: "imagem", pergunta: "A mensagem vai numa caixa fechada com cadeado. Quem consegue abrir?", opcoes: [{ ic: "🗝️", txt: "Só quem tem a chave" }, { ic: "👥", txt: "Qualquer pessoa" }], certo: 0,
        festa: "Isso! Só o dono da chave consegue abrir a caixa." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que o cadeado no navegador quer dizer." }
    ],
    m5: [
      { id: "forte", tipo: "imagem", pergunta: "Qual senha é mais forte?", opcoes: [{ ic: "💪", txt: "Gato!Azul7Pula" }, { ic: "🥱", txt: "123456" }], certo: 0,
        festa: "Isso! Senha comprida, com letras, números e símbolos, é mais forte." },
      { id: "aniversario", tipo: "simnao", pergunta: "Usar a data do aniversário como senha é seguro?", certo: false,
        festa: "Muito bem! Data de aniversário é fácil de descobrir. Nada pessoal na senha!" },
      { id: "amigo", tipo: "simnao", pergunta: "Posso contar a minha senha para o melhor amigo?", certo: false,
        festa: "Muito bem! Senha é pessoal, nem para o melhor amigo." },
      { id: "duas", tipo: "imagem", pergunta: "Além da senha, a conta pede um código no celular. Isso deixa a conta...", opcoes: [{ ic: "🛡️", txt: "Mais protegida" }, { ic: "😟", txt: "Menos protegida" }], certo: 0,
        festa: "Isso! É a verificação em duas etapas: senha + código no celular." },
      { id: "explica", tipo: "explica", pergunta: "Conte como você cuida da sua senha." }
    ],
    m6: [
      { id: "porta", tipo: "imagem", pergunta: "QUANDO a porta abre de noite, o alarme FAZ o quê?", opcoes: [{ ic: "🚨", txt: "Toca a sirene" }, { ic: "🎵", txt: "Toca uma música de festa" }], certo: 0,
        festa: "Isso! QUANDO a porta abre, FAÇA tocar a sirene. É uma regra de evento." },
      { id: "codigo", tipo: "simnao", pergunta: "Digitar o código certo desliga a sirene?", certo: true,
        festa: "Sim! O código certo é o evento que desliga a sirene." },
      { id: "clique", tipo: "imagem", pergunta: "QUANDO clicar em Entrar, o programa FAZ o quê?", opcoes: [{ ic: "🔑", txt: "Confere a senha" }, { ic: "🌙", txt: "Apaga a lua" }], certo: 0,
        festa: "Isso! O clique é o evento; conferir a senha é a ação." },
      { id: "passos", tipo: "ordem", pergunta: "Toque na ordem: como fazer o projeto.", itens: [{ ic: "📋", txt: "Listar os eventos" }, { ic: "✍️", txt: "Escrever as regras" }, { ic: "🧪", txt: "Testar" }],
        festa: "Isso! Listar, escrever as regras e testar." },
      { id: "explica", tipo: "explica", pergunta: "Conte uma regra QUANDO… FAÇA… da sua casa (exemplo: quando escurece, acendo a luz)." }
    ],
    m7: [
      { id: "resgate", tipo: "imagem", pergunta: "O ransomware tranca os arquivos e pede o quê?", opcoes: [{ ic: "💰", txt: "Dinheiro" }, { ic: "🌷", txt: "Flores" }], certo: 0,
        festa: "Isso! Ele pede dinheiro, o resgate. Os especialistas recomendam não pagar." },
      { id: "copia", tipo: "imagem", pergunta: "O que salva os arquivos se o computador estragar?", opcoes: [{ ic: "💾", txt: "Uma cópia (backup)" }, { ic: "😭", txt: "Chorar" }], certo: 0,
        festa: "Isso! Com a cópia (backup), dá para recuperar tudo." },
      { id: "nuvem", tipo: "simnao", pergunta: "Guardar uma cópia das fotos na nuvem é uma boa ideia?", certo: true,
        festa: "Sim! Uma cópia fora de casa, na nuvem, é uma das regras do backup." },
      { id: "pagar", tipo: "simnao", pergunta: "Pagar o criminoso garante que os arquivos voltam?", certo: false,
        festa: "Muito bem! Pagar não garante nada. O remédio é ter backup." },
      { id: "explica", tipo: "explica", pergunta: "Conte onde você guardaria uma cópia das suas fotos." }
    ],
    m8: [
      { id: "acrostico", tipo: "imagem", pergunta: "Primeiras letras do bilhete: S… O… L… Que palavra está escondida?", opcoes: [{ ic: "☀️", txt: "SOL" }, { ic: "🌙", txt: "LUA" }], certo: 0,
        festa: "Isso! S + O + L = SOL. A mensagem estava escondida nas primeiras letras." },
      { id: "escondida", tipo: "simnao", pergunta: "Dá para esconder uma mensagem dentro de um bilhete normal?", certo: true,
        festa: "Sim! Isso se chama esteganografia: esconder a mensagem dentro de outra coisa." },
      { id: "foto", tipo: "imagem", pergunta: "Onde mais dá para esconder uma mensagem secreta?", opcoes: [{ ic: "🖼️", txt: "Dentro de uma foto" }, { ic: "🧊", txt: "Dentro de um gelo" }], certo: 0,
        festa: "Isso! Dá para esconder letras dentro de uma foto, sem o olho perceber." },
      { id: "ordem", tipo: "ordem", pergunta: "Toque nas letras na ordem para formar a palavra SOL.", itens: [{ ic: "🔠", txt: "S" }, { ic: "🔠", txt: "O" }, { ic: "🔠", txt: "L" }],
        festa: "Isso! Você revelou a palavra escondida: SOL." },
      { id: "explica", tipo: "explica", pergunta: "Escreva com o colega um bilhete que esconda uma palavra nas primeiras letras." }
    ]
  };
  const pega92 = (mid, id) => Object.assign({}, C9b2[mid].find(c => c.id === id), { id: mid + id });
  C9b2.rv = [pega92("m1", "loja"), pega92("m2", "senha"), pega92("m3", "segredo"), pega92("m4", "cadeado"), pega92("m5", "forte"), pega92("m7", "copia"),
    { id: "explica", tipo: "explica", pergunta: "Conte o que você mais gostou de aprender neste bimestre." }];
  /* 🌟 9º ano · 3º bimestre de 2027: tecnologia e sociedade (09/12/2026). */
  const C9b3 = {
    m1: [
      { id: "problema", tipo: "imagem", pergunta: "Qual destes é um problema da cidade?", opcoes: [{ ic: "🕳️", txt: "Rua com buraco" }, { ic: "🎂", txt: "Bolo de aniversário" }], certo: 0,
        festa: "Isso! Rua com buraco é um problema da cidade. O primeiro passo é observar." },
      { id: "lampada", tipo: "imagem", pergunta: "A lâmpada do poste queimou. Quem sofre com isso?", opcoes: [{ ic: "🚶", txt: "Quem anda na rua à noite" }, { ic: "🐟", txt: "Os peixes do rio" }], certo: 0,
        festa: "Isso! Quem volta para casa à noite fica no escuro." },
      { id: "app", tipo: "imagem", pergunta: "O que pode ajudar a avisar uma lâmpada queimada?", opcoes: [{ ic: "📲", txt: "Um aplicativo com foto" }, { ic: "🧸", txt: "Um ursinho" }], certo: 0,
        festa: "Isso! O aplicativo manda a foto e o lugar do poste para quem conserta." },
      { id: "conversa", tipo: "simnao", pergunta: "Às vezes uma conversa ou um cartaz resolve o problema, sem tecnologia?", certo: true,
        festa: "Sim! A tecnologia ajuda, mas nem sempre é a resposta." },
      { id: "explica", tipo: "explica", pergunta: "Conte um problema que você vê no seu bairro." }
    ],
    m2: [
      { id: "aberto", tipo: "imagem", pergunta: "Qual informação qualquer pessoa pode ver?", opcoes: [{ ic: "🏫", txt: "Quantos alunos tem a escola" }, { ic: "🔐", txt: "A senha de um aluno" }], certo: 0,
        festa: "Isso! O número de alunos da escola é dado aberto. A senha é segredo." },
      { id: "pessoal", tipo: "simnao", pergunta: "O endereço de um aluno pode ser publicado para todo mundo ver?", certo: false,
        festa: "Muito bem! Endereço é dado pessoal: não se publica." },
      { id: "maior", tipo: "imagem", pergunta: "Qual bairro teve mais pedidos de conserto?", opcoes: [{ ic: "1️⃣5️⃣", txt: "Bairro Novo: 15" }, { ic: "6️⃣", txt: "Bairro da Serra: 6" }], certo: 0,
        festa: "Isso! 15 é o maior número. Dá para começar o conserto por lá." },
      { id: "ibge", tipo: "simnao", pergunta: "O IBGE conta quantas pessoas moram em cada cidade?", certo: true,
        festa: "Sim! O IBGE faz o Censo e mostra os números de cada cidade." },
      { id: "explica", tipo: "explica", pergunta: "Conte uma informação da sua escola que todo mundo pode saber." }
    ],
    m3: [
      { id: "internet", tipo: "imagem", pergunta: "Hoje, para estudar e procurar emprego, a gente precisa de quê?", opcoes: [{ ic: "📶", txt: "Internet" }, { ic: "🪁", txt: "Pipa" }], certo: 0,
        festa: "Isso! Muita coisa hoje acontece pela internet." },
      { id: "semnet", tipo: "simnao", pergunta: "Todo mundo tem internet boa em casa?", certo: false,
        festa: "Muito bem! Nem todo mundo tem. Isso é a desigualdade digital." },
      { id: "wifi", tipo: "imagem", pergunta: "O que ajuda mais gente a ficar conectada?", opcoes: [{ ic: "📶", txt: "Wi-Fi gratuito na praça" }, { ic: "🔒", txt: "Trancar o computador" }], certo: 0,
        festa: "Isso! Wi-Fi gratuito em praças e escolas conecta mais gente." },
      { id: "mundo", tipo: "simnao", pergunta: "No mundo, ainda tem muita gente sem internet?", certo: true,
        festa: "Sim! Cerca de 2,2 bilhões de pessoas ainda estavam sem internet em 2025." },
      { id: "explica", tipo: "explica", pergunta: "Conte onde você usa a internet." }
    ],
    m4: [
      { id: "caixa", tipo: "imagem", pergunta: "Qual máquina faz o trabalho que antes era do caixa do banco?", opcoes: [{ ic: "🏧", txt: "Caixa eletrônico" }, { ic: "🚲", txt: "Bicicleta" }], certo: 0,
        festa: "Isso! O caixa eletrônico faz sozinho uma tarefa que era de uma pessoa: é automação." },
      { id: "nova", tipo: "imagem", pergunta: "Qual destes é uma profissão nova?", opcoes: [{ ic: "🛸", txt: "Piloto de drone" }, { ic: "🦕", txt: "Domador de dinossauro" }], certo: 0,
        festa: "Isso! Piloto de drone é uma profissão nova que a tecnologia criou." },
      { id: "humano", tipo: "imagem", pergunta: "O que continua muito humano?", opcoes: [{ ic: "🤗", txt: "Cuidar das pessoas" }, { ic: "🔁", txt: "Repetir a mesma conta mil vezes" }], certo: 0,
        festa: "Isso! Cuidar das pessoas (empatia) é muito humano." },
      { id: "curso", tipo: "simnao", pergunta: "Se uma vaga muda com a tecnologia, fazer um curso ajuda?", certo: true,
        festa: "Sim! Aprender as novas funções é uma proposta para esse desafio." },
      { id: "explica", tipo: "explica", pergunta: "Conte qual trabalho você quer ter quando crescer." }
    ],
    m5: [
      { id: "aprende", tipo: "imagem", pergunta: "Como a inteligência artificial aprende?", opcoes: [{ ic: "📚", txt: "Com muitos exemplos" }, { ic: "😴", txt: "Dormindo" }], certo: 0,
        festa: "Isso! A IA aprende vendo muitos exemplos e achando padrões." },
      { id: "erra", tipo: "simnao", pergunta: "A inteligência artificial também erra?", certo: true,
        festa: "Sim! Ela erra. Por isso a gente sempre confere em outras fontes." },
      { id: "spam", tipo: "imagem", pergunta: "Qual e-mail parece spam (propaganda que ninguém pediu)?", opcoes: [{ ic: "🎁", txt: "“Prêmio grátis! Clique já!”" }, { ic: "🏫", txt: "“Reunião de pais na sexta”" }], certo: 0,
        festa: "Isso! “Grátis” e “clique já” aparecem muito no spam." },
      { id: "ajuda", tipo: "imagem", pergunta: "Qual destes a IA faz para ajudar as pessoas?", opcoes: [{ ic: "💬", txt: "Legenda automática nos vídeos" }, { ic: "🌋", txt: "Fazer vulcão" }], certo: 0,
        festa: "Isso! A legenda automática ajuda quem não ouve bem." },
      { id: "explica", tipo: "explica", pergunta: "Conte onde você já viu a inteligência artificial." }
    ],
    m6: [
      { id: "lixo", tipo: "imagem", pergunta: "Onde vai o celular velho que não funciona mais?", opcoes: [{ ic: "♻️", txt: "Ponto de coleta" }, { ic: "🗑️", txt: "Lixo comum" }], certo: 0,
        festa: "Isso! No ponto de coleta os materiais são reaproveitados com segurança." },
      { id: "satelite", tipo: "imagem", pergunta: "O que ajuda a vigiar o desmatamento da Amazônia?", opcoes: [{ ic: "🛰️", txt: "Satélite" }, { ic: "🎈", txt: "Balão de festa" }], certo: 0,
        festa: "Isso! O INPE usa imagens de satélite para acompanhar a floresta." },
      { id: "desligar", tipo: "simnao", pergunta: "Desligar o que não está usando economiza energia?", certo: true,
        festa: "Sim! Desligar ajuda a economizar energia." },
      { id: "consertar", tipo: "imagem", pergunta: "O celular quebrou a tela. O que fazer primeiro?", opcoes: [{ ic: "🔧", txt: "Tentar consertar" }, { ic: "🛍️", txt: "Comprar outro na hora" }], certo: 0,
        festa: "Isso! Consertar antes de trocar dá mais vida ao aparelho." },
      { id: "explica", tipo: "explica", pergunta: "Conte uma coisa que você faz para cuidar da natureza." }
    ],
    m7: [
      { id: "leitor", tipo: "imagem", pergunta: "Qual recurso lê em voz alta o que está na tela?", opcoes: [{ ic: "🔊", txt: "Leitor de tela" }, { ic: "🖨️", txt: "Impressora" }], certo: 0,
        festa: "Isso! O leitor de tela ajuda quem não enxerga ou enxerga pouco." },
      { id: "legenda", tipo: "imagem", pergunta: "O que ajuda quem não ouve a entender um vídeo?", opcoes: [{ ic: "💬", txt: "Legenda" }, { ic: "🔇", txt: "Tirar o som" }], certo: 0,
        festa: "Isso! A legenda escreve o que é falado no vídeo." },
      { id: "libras", tipo: "simnao", pergunta: "O VLibras traduz textos para a Libras?", certo: true,
        festa: "Sim! O VLibras mostra um avatar fazendo os sinais da Libras." },
      { id: "todos", tipo: "simnao", pergunta: "Acessibilidade é para todas as pessoas conseguirem usar a tecnologia?", certo: true,
        festa: "Sim! Acessibilidade é tecnologia para todo mundo." },
      { id: "explica", tipo: "explica", pergunta: "Conte um recurso que deixa o computador mais fácil para você." }
    ],
    m8: [
      { id: "urna", tipo: "imagem", pergunta: "No Brasil, o voto é registrado em quê?", opcoes: [{ ic: "🗳️", txt: "Urna eletrônica" }, { ic: "🎒", txt: "Mochila" }], certo: 0,
        festa: "Isso! O Brasil usa a urna eletrônica desde 1996." },
      { id: "dezesseis", tipo: "simnao", pergunta: "Com 16 anos a pessoa já pode votar, se quiser?", certo: true,
        festa: "Sim! Aos 16 e 17 anos o voto é opcional. A partir dos 18 é obrigatório." },
      { id: "boato", tipo: "imagem", pergunta: "Chegou um vídeo que dá muita raiva, sem fonte. O que fazer?", opcoes: [{ ic: "🔎", txt: "Conferir antes" }, { ic: "📤", txt: "Repassar para todos" }], certo: 0,
        festa: "Isso! Boato usa a raiva para ser repassado. Primeiro a gente confere." },
      { id: "respeito", tipo: "simnao", pergunta: "Devo respeitar quem vota diferente de mim?", certo: true,
        festa: "Sim! Na democracia, cada pessoa escolhe o seu voto." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz antes de repassar uma notícia." }
    ]
  };
  const pega93 = (mid, id) => Object.assign({}, C9b3[mid].find(c => c.id === id), { id: mid + id });
  C9b3.rv = [pega93("m1", "problema"), pega93("m2", "aberto"), pega93("m3", "semnet"), pega93("m5", "erra"), pega93("m6", "lixo"), pega93("m7", "legenda"),
    { id: "explica", tipo: "explica", pergunta: "Conte o que você mais gostou de aprender neste bimestre." }];
  /* 🌟 9º ano · 4º bimestre de 2027: direitos, informação e o projeto de conclusão (09/12/2026). */
  const C9b4 = {
    m1: [
      { id: "autor", tipo: "imagem", pergunta: "Quem fez o desenho é o quê?", opcoes: [{ ic: "🎨", txt: "O autor" }, { ic: "🧹", txt: "O faxineiro do desenho" }], certo: 0,
        festa: "Isso! Quem cria é o autor. É ele quem decide como a obra pode ser usada." },
      { id: "copiar", tipo: "simnao", pergunta: "Copiar o trabalho do colega e dizer que é seu está certo?", certo: false,
        festa: "Muito bem! Isso se chama plágio. É como colar na prova." },
      { id: "credito", tipo: "imagem", pergunta: "Usei a foto de outra pessoa (com licença CC BY). O que eu escrevo?", opcoes: [{ ic: "✍️", txt: "O nome do autor (crédito)" }, { ic: "🙈", txt: "Nada" }], certo: 0,
        festa: "Isso! Dar o crédito é escrever o nome de quem criou." },
      { id: "pedir", tipo: "simnao", pergunta: "Para usar uma obra com “todos os direitos reservados”, preciso pedir autorização?", certo: true,
        festa: "Sim! Primeiro a gente pede autorização ao autor." },
      { id: "explica", tipo: "explica", pergunta: "Conte um desenho ou trabalho que você criou." }
    ],
    m2: [
      { id: "pedir", tipo: "imagem", pergunta: "Quero postar uma foto em que o colega aparece. O que faço antes?", opcoes: [{ ic: "🙋", txt: "Pergunto se pode" }, { ic: "📤", txt: "Posto sem falar nada" }], certo: 0,
        festa: "Isso! “Posso postar essa foto em que você aparece?”" },
      { id: "dormindo", tipo: "simnao", pergunta: "Posso postar a foto do colega dormindo, sem ele saber?", certo: false,
        festa: "Muito bem! Sem autorização não se posta." },
      { id: "nao", tipo: "imagem", pergunta: "O colega disse: “não quero que poste”. E agora?", opcoes: [{ ic: "🚫", txt: "Não posto" }, { ic: "🤫", txt: "Posto escondido" }], certo: 0,
        festa: "Isso! Se a resposta for não, a gente respeita e não posta." },
      { id: "provas", tipo: "simnao", pergunta: "Se postarem uma foto minha sem eu deixar, devo guardar os prints como prova?", certo: true,
        festa: "Sim! Guarde as provas, peça para tirar e conte para um adulto de confiança." },
      { id: "explica", tipo: "explica", pergunta: "Conte como você pede para postar uma foto de alguém." }
    ],
    m3: [
      { id: "quem", tipo: "imagem", pergunta: "Antes de acreditar numa notícia, o que a gente olha?", opcoes: [{ ic: "🔎", txt: "Quem publicou e quando" }, { ic: "🎨", txt: "A cor da letra" }], certo: 0,
        festa: "Isso! Quem publicou, quando e se outras fontes confirmam." },
      { id: "golpe", tipo: "imagem", pergunta: "“Você ganhou um celular! Mande seus dados.” Isso é...", opcoes: [{ ic: "🎣", txt: "Golpe" }, { ic: "🎁", txt: "Presente de verdade" }], certo: 0,
        festa: "Isso! Quem pede dados ou dinheiro com prêmio fácil quer aplicar um golpe." },
      { id: "humor", tipo: "simnao", pergunta: "Uma notícia de humor (sátira) é verdade?", certo: false,
        festa: "Muito bem! Sátira é piada. Vira mentira quando alguém repassa como se fosse verdade." },
      { id: "foto", tipo: "imagem", pergunta: "Como saber onde uma foto já apareceu antes?", opcoes: [{ ic: "🔍", txt: "Pesquisar a própria foto" }, { ic: "✂️", txt: "Recortar a foto" }], certo: 0,
        festa: "Isso! Pesquisar a própria foto se chama busca reversa de imagem." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz quando uma notícia parece estranha." }
    ],
    m4: [
      { id: "mao", tipo: "imagem", pergunta: "Qual destes é sinal de vídeo falso feito por IA?", opcoes: [{ ic: "✋", txt: "Mão com dedos a mais" }, { ic: "😊", txt: "Pessoa sorrindo" }], certo: 0,
        festa: "Isso! Dedos a mais e mãos esquisitas são sinais de deepfake." },
      { id: "famoso", tipo: "simnao", pergunta: "Um famoso dá celular de graça por um link. Devo clicar?", certo: false,
        festa: "Muito bem! Costuma ser golpe com vídeo falso. Não clica e não compartilha." },
      { id: "colega", tipo: "simnao", pergunta: "Fazer um vídeo falso de um colega, “de brincadeira”, está certo?", certo: false,
        festa: "Muito bem! Isso desrespeita o colega e pode ser crime." },
      { id: "fonte", tipo: "imagem", pergunta: "O vídeo parece perfeito, sem nenhum sinal. Como saber se é verdade?", opcoes: [{ ic: "📰", txt: "Conferir em sites de notícias" }, { ic: "🎲", txt: "Tirar no dado" }], certo: 0,
        festa: "Isso! O mais importante é checar a fonte." },
      { id: "explica", tipo: "explica", pergunta: "Conte o que você faz se receber um vídeo estranho." }
    ],
    m5: [
      { id: "publico", tipo: "imagem", pergunta: "O guia do projeto é para quem?", opcoes: [{ ic: "🧒", txt: "Para os alunos do 6º ano" }, { ic: "🐶", txt: "Para os cachorros" }], certo: 0,
        festa: "Isso! O guia é para ajudar os alunos do 6º ano." },
      { id: "tema", tipo: "imagem", pergunta: "Qual destes pode ser o tema do guia?", opcoes: [{ ic: "🔑", txt: "Senhas fortes" }, { ic: "🍦", txt: "Sorvete de flocos" }], certo: 0,
        festa: "Isso! Senhas fortes é um tema que vocês estudaram." },
      { id: "dividir", tipo: "simnao", pergunta: "Dividir o trabalho em tarefas pequenas deixa o projeto mais fácil?", certo: true,
        festa: "Sim! Cada pessoa da equipe fica com uma tarefa." },
      { id: "ordem", tipo: "ordem", pergunta: "Toque na ordem: como fazer o projeto.", itens: [{ ic: "🎯", txt: "Escolher o tema" }, { ic: "🧩", txt: "Dividir as tarefas" }, { ic: "🎤", txt: "Apresentar" }],
        festa: "Isso! Tema, tarefas e, no fim, a apresentação." },
      { id: "explica", tipo: "explica", pergunta: "Conte qual parte do projeto você quer fazer." }
    ],
    m6: [
      { id: "olhar", tipo: "imagem", pergunta: "Na apresentação, para onde a gente olha?", opcoes: [{ ic: "👀", txt: "Para as pessoas" }, { ic: "🧱", txt: "Para a parede" }], certo: 0,
        festa: "Isso! Olhar para o público prende a atenção." },
      { id: "letra", tipo: "imagem", pergunta: "Como fica melhor a letra no slide?", opcoes: [{ ic: "🔠", txt: "Grande" }, { ic: "🔡", txt: "Bem pequena" }], certo: 0,
        festa: "Isso! Letra grande: a turma lê de longe." },
      { id: "todos", tipo: "simnao", pergunta: "Na equipe, todo mundo participa?", certo: true,
        festa: "Sim! Todos participam: isso também é avaliado." },
      { id: "creditos", tipo: "simnao", pergunta: "No fim, a gente mostra de onde vieram as informações e as imagens?", certo: true,
        festa: "Sim! Mostrar as fontes é respeitar quem criou." },
      { id: "explica", tipo: "explica", pergunta: "Conte para a turma uma coisa do seu guia." }
    ],
    m7: [
      { id: "clique", tipo: "imagem", pergunta: "“VOCÊ NÃO VAI ACREDITAR! Clique aqui!” Quem ganha com o clique?", opcoes: [{ ic: "💰", txt: "Quem ganha dinheiro com propaganda" }, { ic: "🎓", txt: "A sua escola" }], certo: 0,
        festa: "Isso! Cada clique pode dar dinheiro com propaganda. É um caça-cliques." },
      { id: "corrente", tipo: "simnao", pergunta: "Às vezes a pessoa repassa uma mentira sem saber que é mentira?", certo: true,
        festa: "Sim! Ela acreditou e repassou. Por isso a gente confere antes." },
      { id: "humilhar", tipo: "simnao", pergunta: "Um perfil falso que humilha um colega é brincadeira sem problema?", certo: false,
        festa: "Muito bem! Humilhar é errado. A gente não compartilha e conta para um adulto." },
      { id: "pergunta", tipo: "imagem", pergunta: "Qual é a pergunta de ouro antes de compartilhar?", opcoes: [{ ic: "🤔", txt: "Quem ganha se eu compartilhar?" }, { ic: "🍕", txt: "O que tem para o almoço?" }], certo: 0,
        festa: "Isso! Quem ganha se eu acreditar e compartilhar isso?" },
      { id: "explica", tipo: "explica", pergunta: "Conte uma notícia falsa que você já viu e não repassou." }
    ],
    m8: [
      { id: "melhores", tipo: "imagem", pergunta: "O portfólio guarda quais trabalhos?", opcoes: [{ ic: "⭐", txt: "Os melhores trabalhos" }, { ic: "🗑️", txt: "O lixo" }], certo: 0,
        festa: "Isso! O portfólio mostra os seus melhores trabalhos." },
      { id: "pasta", tipo: "imagem", pergunta: "Onde a gente organiza os trabalhos no computador?", opcoes: [{ ic: "📁", txt: "Numa pasta" }, { ic: "🧦", txt: "Numa meia" }], certo: 0,
        festa: "Isso! Numa pasta, com nomes claros." },
      { id: "endereco", tipo: "simnao", pergunta: "Posso colocar o meu endereço e o meu telefone no portfólio?", certo: false,
        festa: "Muito bem! Dados pessoais não entram no portfólio." },
      { id: "autor", tipo: "simnao", pergunta: "Você é o autor dos trabalhos que você criou?", certo: true,
        festa: "Sim! Você é o autor e pode colocar o seu primeiro nome no trabalho." },
      { id: "explica", tipo: "explica", pergunta: "Conte qual foi o trabalho de que você mais gostou neste ano." }
    ]
  };
  const pega94 = (mid, id) => Object.assign({}, C9b4[mid].find(c => c.id === id), { id: mid + id });
  C9b4.rv = [pega94("m1", "copiar"), pega94("m2", "pedir"), pega94("m3", "quem"), pega94("m4", "famoso"), pega94("m5", "publico"), pega94("m6", "letra"),
    { id: "explica", tipo: "explica", pergunta: "Conte o que você mais gostou de aprender neste bimestre." }];
  const CARTAS = { "informatica-8ano-4bim": C8, "informatica-9ano-2027-1bim": C9b1, "informatica-9ano-2027-2bim": C9b2, "informatica-9ano-2027-3bim": C9b3, "informatica-9ano-2027-4bim": C9b4 };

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
    p.atv[k] = { status, tentativas: tentativas || 0, quando: P.relogio && P.relogio.agora ? P.relogio.agora() : Date.now(), hz: 1, ...(naTrilha ? { so: 1 } : {}) };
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

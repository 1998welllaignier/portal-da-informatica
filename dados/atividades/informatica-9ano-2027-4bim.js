/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 9º ano — 4º bimestre de 2027 (Autoria e verdade)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF09CO02, EF09CO06, EF09CO09, EF09CO10. Bimestre curto (formatura).
   ============================================================ */
(function () {
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });

PORTAL.registrarAtividades("informatica-9ano-2027-4bim", {

  m1: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: posso usar esta obra?",
        robo: BIT("🔎 As perguntas", [["Tem ©, “todos os direitos reservados”? Só com autorização.", "© → peça autorização"], ["É CC BY? Pode, dando crédito. Domínio público? Livre.", "CC BY → com crédito · domínio público → livre", true]]),
        enunciado: "<p>Use a tabela <strong>Situação da obra · Posso usar?</strong>.</p>",
        colunaItem: "Obra", colunaResp: "Posso usar?",
        categorias: [{ id: "L", rot: "🆓 Livre" }, { id: "C", rot: "✍️ Sim, dando crédito" }, { id: "A", rot: "🔒 Só com autorização" }],
        itens: [{ t: "Poema de Machado de Assis", c: "L" }, { t: "Foto com licença CC BY", c: "C" }, { t: "Música de um cantor, “todos os direitos reservados”", c: "A" }, { t: "Desenho com licença CC BY", c: "C" }],
        explicacao: "Domínio público = livre; CC BY = com crédito; © = só com autorização." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Autor", b: "Quem criou a obra" }, { a: "Plágio", b: "Apresentar o trabalho de outro como seu" }, { a: "Domínio público", b: "Obra que todos podem usar" }, { a: "Crédito", b: "Escrever quem é o autor" }],
        explicacao: "Autor, plágio, domínio público e crédito." },
      { tipo: "ordenar", titulo: "Monte o crédito na ordem certa",
        robo: BIT("🖼️ Outro crédito", [["Desenho de João Lima, no site Arte Aberta, licença CC BY.", "autor · site · licença"], ["Crédito: João Lima · Arte Aberta · CC BY.", "✔", true]]),
        enunciado: "<p>Foto de Maria Souza, achada no Banco de Imagens Livres, com licença CC BY. Monte o crédito na ordem: <em>autor · site · licença</em>.</p>",
        itens: ["Foto: Maria Souza", "Banco de Imagens Livres", "CC BY"],
        explicacao: "Foto: Maria Souza · Banco de Imagens Livres · CC BY." },
      { tipo: "escolha", titulo: "Direito autoral",
        perguntas: [
          { p: "Uma obra estar na internet quer dizer que é livre?", opcoes: ["Não", "Sim, sempre"], certo: 0, why: "Ela continua tendo autor." },
          { p: "No Brasil, a obra entra em domínio público:", opcoes: ["70 anos depois da morte do autor", "Quando vai para a internet", "Depois de 1 ano"], certo: 0, why: "Como as obras de Machado de Assis, que morreu em 1908." }],
        explicacao: "Na internet não é sinônimo de livre; domínio público: 70 anos depois da morte do autor." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 O trabalho de Ciências: certo ou plágio?",
        enunciado: "<p>Para cada atitude no trabalho, decida.</p>",
        app: "📄 Trabalho", botoes: [{ id: "C", rot: "✅ Certo" }, { id: "P", rot: "🚫 Plágio ou errado" }],
        itens: [{ de: "Texto", t: "Copiar um parágrafo do site e entregar como se fosse seu", c: "P", why: "É plágio." },
          { de: "Imagem", t: "Usar uma foto CC BY com o crédito embaixo", c: "C" },
          { de: "Texto", t: "Explicar com as próprias palavras e citar o site de onde tirou", c: "C" },
          { de: "Imagem", t: "Usar uma foto “todos os direitos reservados” sem pedir", c: "P", why: "Precisa de autorização." }],
        okMsg: "Trabalho honesto! ©️",
        explicacao: "Com as próprias palavras e com crédito: certo. Copiar ou usar sem autorização: errado." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: direito autoral",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "O **autor** tem o direito autoral sobre a obra. Com ©, é preciso **autorização**. Obras em domínio **público** são livres, e a licença CC BY libera o uso com **crédito**. Apresentar o trabalho de outro como seu é **plágio**.",
        explicacao: "Autor, autorização, público, crédito e plágio." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "pode ser usado sem dar crédito", opcoes: ["pode ser usado sem dar crédito", "nem sempre pode ser usado", "pode ser vendido por qualquer um"], certo: "nem sempre pode ser usado" }, why: "Na internet não é sinônimo de livre." },
      { v: true, why: "Crédito ao autor." },
      { v: true, why: "Mais de 70 anos da morte do autor." },
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "quer dizer que a obra é livre", opcoes: ["quer dizer que a obra é livre", "quer dizer que precisa de autorização", "quer dizer que a obra é gratuita"], certo: "quer dizer que precisa de autorização" }, why: "© = tem dono." }
    ]
  },

  m2: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: pode publicar?",
        robo: BIT("🔎 A pergunta", [["A pessoa (ou os responsáveis) <b>autorizou</b>? Pode.", "autorizou → pode"], ["Não sabe ou não autorizou? Não pode.", "sem autorização → não", true]]),
        enunciado: "<p>Use a tabela <strong>Situação · Pode publicar?</strong>.</p>",
        colunaItem: "Situação", colunaResp: "Pode publicar?",
        categorias: [{ id: "S", rot: "✅ Pode" }, { id: "N", rot: "❌ Não pode" }],
        itens: [{ t: "Foto do grupo, e todos disseram “pode postar”", c: "S" }, { t: "Foto do colega dormindo na sala", c: "N" }, { t: "Print da conversa particular de outra pessoa", c: "N" },
          { t: "Vídeo da apresentação, com a autorização das famílias", c: "S" }, { t: "Áudio de um colega, publicado sem ele saber", c: "N" }],
        explicacao: "Com autorização, pode; sem, não pode." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "A minha imagem foi exposta: o que fazer, em ordem?",
        enunciado: "<p>Use o 💡 Para começar.</p>",
        itens: ["Não apagar as provas (guardar prints e links)", "Contar para um adulto de confiança", "Pedir para retirar", "Denunciar na plataforma"],
        explicacao: "Provas → contar para um adulto → pedir para retirar → denunciar." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Direito de imagem", b: "Decidir se a sua imagem pode ser publicada" }, { a: "Autorização", b: "A permissão da pessoa" }, { a: "Expor", b: "Mostrar alguém de um jeito que prejudica" }, { a: "Denunciar", b: "Avisar a plataforma" }],
        explicacao: "Direito de imagem, autorização, expor e denunciar." },
      { tipo: "escolha", titulo: "Autorização",
        perguntas: [
          { p: "Para publicar no site da escola a foto de um aluno de 14 anos, a autorização é:", opcoes: ["Dos pais ou responsáveis", "De ninguém", "Do fotógrafo"], certo: 0, why: "Ele é menor de idade." },
          { p: "O colega disse “não posta”. Você:", opcoes: ["Não posta", "Posta com filtro", "Posta só por um dia"], certo: 0, why: "A imagem é dele, e o não vale." }],
        explicacao: "Menor de idade: responsáveis. Se a pessoa disser não, não poste ou corte." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 As fotos da formatura",
        perguntas: [
          { p: "Você tirou uma foto linda da turma toda. Antes de postar:", opcoes: ["Pergunto se todos concordam", "Posto logo", "Posto só no grupo da família, sem perguntar"], certo: 0, why: "Cada um decide sobre a própria imagem." },
          { p: "Um colega aparece de olhos fechados e pede para não postar. Você:", opcoes: ["Escolhe outra foto ou tira o colega", "Posta porque ficou engraçado", "Posta e marca ele"], certo: 0, why: "Respeitar o não é respeitar o colega." },
          { p: "Alguém postou um vídeo seu dançando, sem pedir. O primeiro passo:", opcoes: ["Guardar o print e o link", "Responder com ofensa", "Apagar a sua conta"], certo: 0, why: "Se apagarem, você ainda tem como provar." }],
        explicacao: "Perguntar antes, respeitar o não e, se for exposto, guardar as provas primeiro." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória do direito de imagem",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Direito de imagem", b: "Precisa de autorização" }, { a: "Print", b: "Serve de prova" }, { a: "Menor de idade", b: "Autorização dos responsáveis" }, { a: "Denunciar", b: "Avisar a plataforma" }],
        explicacao: "Direito de imagem, print, menor de idade e denunciar." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "sem autorização se ela estiver bonita", opcoes: ["sem autorização se ela estiver bonita", "só com autorização", "se eu avisar depois"], certo: "só com autorização" }, why: "Bonita ou não, precisa de autorização." },
      { v: true, why: "Responsáveis autorizam." },
      { v: false, corrigir: { trecho: "o primeiro passo é apagar as provas", opcoes: ["o primeiro passo é apagar as provas", "o primeiro passo é guardar as provas", "o primeiro passo é responder com ofensa"], certo: "o primeiro passo é guardar as provas" }, why: "As provas ajudam a resolver." },
      { v: true, why: "Não é seu para publicar." },
      { v: true, why: "Respeita a pessoa." }
    ]
  },

  m3: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: que tipo de conteúdo enganoso?",
        robo: BIT("🔎 As perguntas", [["Foi <b>inventado</b>? Falso. É de <b>outro tempo ou lugar</b>? Fora de contexto.", "inventado → falso"], ["Foi <b>cortado</b>? Editado. É <b>humor</b>? Sátira.", "cortado → editado · humor → sátira", true]]),
        enunciado: "<p>Use a tabela <strong>Tipo · Exemplo</strong>.</p>",
        colunaItem: "Conteúdo", colunaResp: "Tipo",
        categorias: [{ id: "F", rot: "❌ Falso" }, { id: "C", rot: "🕰️ Fora de contexto" }, { id: "E", rot: "✂️ Editado" }, { id: "S", rot: "😂 Sátira" }],
        itens: [{ t: "Foto de uma enchente de 2015 postada como “hoje”", c: "C" }, { t: "“A escola vai fechar amanhã”, sem nenhuma fonte", c: "F" },
          { t: "Vídeo cortado para a pessoa parecer dizer o contrário", c: "E" }, { t: "Site de humor: “Merenda vira pizza todo dia”", c: "S" }],
        explicacao: "Outro tempo = fora de contexto; inventado = falso; cortado = editado; humor = sátira." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "A pausa dos 3 passos",
        itens: ["Pare: não compartilhe na hora", "Pesquise: leitura lateral e fonte original", "Decida: compartilhe só se for verdade"],
        explicacao: "Pare → pesquise → decida." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "↔️ Leitura lateral", b: "Abrir outras abas e pesquisar sobre o site e a notícia" }, { a: "🔙 Fonte original", b: "Procurar quem disse primeiro" }, { a: "Desinformação", b: "Informação falsa ou enganosa que se espalha" }],
        explicacao: "Leitura lateral, fonte original e desinformação." },
      { tipo: "escolha", titulo: "Verdade ou fake?",
        perguntas: [
          { p: "Na leitura lateral, você:", opcoes: ["Pesquisa em outras fontes", "Lê o site até o fim", "Pergunta nos comentários"], certo: 0, why: "Os outros sites contam se dá para confiar." },
          { p: "A sátira vira desinformação quando:", opcoes: ["Alguém repassa como verdade", "Alguém acha graça e ri", "Alguém põe uma imagem"], certo: 0, why: "A piada deixa de ser piada para quem acredita." }],
        explicacao: "Leitura lateral = outras fontes; sátira compartilhada como verdade = desinformação." },
      { tipo: "classificar", modo: "tabela", titulo: "Para que essa mensagem foi espalhada?",
        robo: BIT("🔎 O propósito", [["Tem fonte e data? Informar. Título exagerado? Dinheiro com cliques.", "informar · ganhar dinheiro"], ["Só um lado, com raiva ou medo? Convencer. Pede dados ou dinheiro? Golpe. Humor? Fazer rir.", "convencer · golpe · fazer rir", true]]),
        enunciado: "<p>Use a tabela <strong>Propósito · A pista</strong> do 💡 Para começar.</p>",
        colunaItem: "A mensagem", colunaResp: "O propósito",
        categorias: [{ id: "I", rot: "📰 Informar" }, { id: "D", rot: "💰 Ganhar dinheiro" }, { id: "C", rot: "📢 Convencer" }, { id: "G", rot: "🎣 Golpe" }, { id: "R", rot: "😂 Fazer rir" }],
        itens: [{ t: "Prefeitura divulga o calendário de vacinação, com data e link do site oficial", c: "I" },
          { t: "“VOCÊ NÃO VAI ACREDITAR no que aconteceu com esse cantor!!!” (clique para ver)", c: "D" },
          { t: "Vídeo cortado que mostra só um lado e termina com “fique com raiva e compartilhe”", c: "C" },
          { t: "“Você ganhou um celular! Mande os seus dados e pague o frete”", c: "G" },
          { t: "Perfil de humor “publica” que a escola vai ter recreio de 3 horas", c: "R" }],
        explicacao: "Informar tem fonte e data; dinheiro vem dos cliques; convencer mostra um lado só; golpe pede dados ou dinheiro; sátira é humor." },
      { tipo: "ligar", titulo: "Cada formato, um cuidado",
        pares: [{ a: "📝 Texto", b: "Conferir autor, data e de onde veio" }, { a: "📷 Foto", b: "Fazer a busca reversa de imagem" },
          { a: "🎬 Vídeo", b: "Procurar o vídeo inteiro" }, { a: "🎙️ Áudio", b: "Desconfiar se não diz quem fala nem a fonte" }],
        explicacao: "Cada formato tem o seu jeito de checar." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 Investigue com a leitura lateral",
        enunciado: "<p>Você recebe: “<strong>Cientistas confirmam: celular carregando na tomada explode se usado</strong>”, de um site chamado “noticiasbombasticas.xyz”. Você abre outras abas e pesquisa.</p>",
        dicas: ["Use a tabela das técnicas e a pausa dos 3 passos."],
        perguntas: [
          { p: "Nenhum jornal conhecido nem órgão oficial publica isso. O que isso sugere?", opcoes: ["Que a notícia pode ser falsa", "Que é verdade, porque é bombástica", "Nada"], certo: 0, why: "Notícia importante sai em vários lugares." },
          { p: "A notícia não diz quais cientistas nem onde está a pesquisa. Falta a:", opcoes: ["Fonte original", "Imagem", "Música"], certo: 0, why: "Sem saber quem disse, não dá para conferir." },
          { p: "O que fazer?", opcoes: ["Não compartilhar", "Compartilhar com “será?”", "Compartilhar para avisar todos"], certo: 0, why: "Repassar com “será?” também espalha." }],
        explicacao: "Sem confirmação e sem fonte original: pare e não compartilhe." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras da verdade",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["LATERAL", "ORIGINAL", "SATIRA", "EDITADO", "PARE"],
        pistas: ["Leitura… : abrir outras abas", "A fonte que disse primeiro", "Humor que imita notícia (sem acento)", "Vídeo cortado para mudar o sentido", "O primeiro passo da pausa"], tam: 10,
        explicacao: "Lateral, original, sátira, editado e pare." }
    ],
    vf: [
      { v: true, why: "Outras abas, outras fontes." },
      { v: true, why: "Verdadeira, mas de outro tempo." },
      { v: false, corrigir: { trecho: "é sempre uma notícia verdadeira", opcoes: ["é sempre uma notícia verdadeira", "é humor que imita notícia", "é uma notícia de esporte"], certo: "é humor que imita notícia" }, why: "Sátira é humor." },
      { v: true, why: "Quem disse primeiro." },
      { v: false, corrigir: { trecho: "é compartilhar", opcoes: ["é compartilhar", "é parar", "é comentar"], certo: "é parar" }, why: "Pare, pesquise, decida." }
    ]
  },

  m4: {
    pratica: [
      { tipo: "sinais", titulo: "Mão na massa: quais são sinais de deepfake?",
        robo: BIT("🔎 Outro vídeo", [["Uma cantora “anuncia” um sorteio por link. A voz parece de máquina.", "✔ voz robótica"], ["E nenhum site de notícias fala disso.", "✔ ninguém confirma", true]]),
        enunciado: "<p>Um vídeo mostra um jogador famoso dizendo que vai dar celulares para quem clicar num link. Marque <strong>só</strong> os sinais de alerta.</p>",
        opcoes: [{ t: "A boca não acompanha a fala", certo: true }, { t: "A voz parece robótica", certo: true }, { t: "Promessa de presente fácil por link", certo: true }, { t: "Nenhum site de notícias confirma", certo: true },
          { t: "O vídeo tem boa qualidade", certo: false, why: "Qualidade não prova nada: deepfakes também podem ser ótimos." }],
        explicacao: "Boca fora de sincronia, voz robótica, promessa fácil e nenhuma confirmação." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "IA generativa", b: "IA que cria textos, imagens, vozes e vídeos" }, { a: "Deepfake", b: "Vídeo, foto ou áudio falso feito com IA" }, { a: "Sincronia", b: "Duas coisas acontecendo juntas" }, { a: "Vítima", b: "Quem sofre o dano" }],
        explicacao: "IA generativa, deepfake, sincronia e vítima." },
      { tipo: "classificar", modo: "tabela", titulo: "Pode ou é proibido?",
        colunaItem: "Situação", colunaResp: "É…",
        categorias: [{ id: "S", rot: "✅ Pode" }, { id: "N", rot: "🚫 Não pode" }],
        itens: [{ t: "Usar IA para gerar uma paisagem inventada para o seu trabalho, avisando que foi IA", c: "S" }, { t: "Fazer um deepfake de um colega “de brincadeira”", c: "N" },
          { t: "Deepfake de candidato na propaganda eleitoral", c: "N" }, { t: "Criar um desenho próprio com ajuda da IA e dizer que usou", c: "S" }],
        explicacao: "Avisar que usou IA pode; deepfake de pessoa real para enganar ou zombar, não." },
      { tipo: "escolha", titulo: "Se for vítima",
        perguntas: [
          { p: "Fizeram um deepfake seu. O primeiro passo:", opcoes: ["Não apagar as provas", "Apagar tudo correndo", "Fazer um deepfake de volta"], certo: 0, why: "As provas ajudam a tirar do ar e a achar quem fez." },
          { p: "Um deepfake pode não ter nenhum sinal visível?", opcoes: ["Pode", "Não pode", "Só se for curto"], certo: 0, why: "A tecnologia melhora a cada dia." }],
        explicacao: "Guardar as provas; e checar a fonte, porque nem sempre há sinais." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 O vídeo do jogador famoso",
        perguntas: [
          { p: "O vídeo do jogador “dando celulares” é provavelmente:", opcoes: ["Um deepfake usado em golpe", "Uma promoção verdadeira", "Um vídeo de treino"], certo: 0, why: "Imita o famoso para as pessoas confiarem." },
          { p: "Quem espalhou o vídeo queria:", opcoes: ["Dinheiro (golpe)", "Fazer rir", "Ajudar os fãs"], certo: 0, why: "Quem clica acaba pagando ou dando os dados." },
          { p: "O que você faz?", opcoes: ["Não clica e avisa quem mandou", "Clica só para ver o que é", "Compartilha com os amigos"], certo: 0, why: "Avisar quem mandou protege a pessoa também." }],
        explicacao: "Deepfake em golpe, por dinheiro: não clique, não compartilhe, avise." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: deepfakes",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "A IA **generativa** pode criar deepfakes. Sinais: boca fora de **sincronia** e voz **robótica**. Mas pode não ter sinal nenhum: cheque a **fonte**. Deepfake de colega é **cyberbullying**.",
        explicacao: "Generativa, sincronia, robótica, fonte e cyberbullying." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "É um dos sinais." },
      { v: false, corrigir: { trecho: "sempre tem sinais fáceis de ver", opcoes: ["sempre tem sinais fáceis de ver", "pode não ter sinais visíveis", "só existe em inglês"], certo: "pode não ter sinais visíveis" }, why: "Por isso se checa a fonte." },
      { v: true, why: "Humilha e expõe." },
      { v: true, why: "Confirmação ajuda." }
    ]
  },

  m5: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: cada parte do plano e a sua pergunta",
        robo: BIT("🗂️ Outro projeto: a festa junina", [["Tema: a festa. Público: as famílias. Formato: barracas.", "tema · público · formato"], ["Tarefas: quem faz cada barraca. Cronograma: o que fica pronto em cada semana.", "tarefas · cronograma ✔", true]]),
        enunciado: "<p>Use a tabela <strong>Parte · Pergunta · Exemplo</strong>.</p>",
        pares: [{ a: "🎯 Tema", b: "Sobre o que é?" }, { a: "👥 Público", b: "Para quem é?" }, { a: "🖼️ Formato", b: "Como vai ser?" }, { a: "🧩 Tarefas", b: "Quem faz o quê?" }, { a: "📅 Cronograma", b: "Quando fica pronta cada parte?" }],
        explicacao: "Tema, público, formato, tarefas e cronograma." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Pode ou não pode no projeto?",
        colunaItem: "Situação", colunaResp: "No projeto…",
        categorias: [{ id: "S", rot: "✅ Pode" }, { id: "N", rot: "🚫 Não pode" }],
        itens: [{ t: "Desenho feito pela própria equipe", c: "S" }, { t: "Foto de um colega sem autorização", c: "N" }, { t: "Imagem CC BY com crédito", c: "S" }, { t: "O telefone de um aluno no slide", c: "N" }],
        explicacao: "Imagens próprias ou com crédito: pode. Fotos sem autorização e dados pessoais: não." },
      { tipo: "ordenar", titulo: "As etapas do projeto",
        itens: ["Escolher o tema e o público", "Dividir as tarefas e montar o cronograma", "Produzir com fontes e créditos", "Apresentar"],
        explicacao: "Tema e público → tarefas e cronograma → produzir → apresentar." },
      { tipo: "escolha", titulo: "Decompor",
        perguntas: [
          { p: "Dividir o projeto em tarefas pequenas, cada uma com um responsável, é:", opcoes: ["Decompor", "Plagiar", "Expor"], certo: 0, why: "Parte pequena fica fácil de resolver." },
          { p: "O público do guia são:", opcoes: ["Os alunos do 6º ano", "Os professores da universidade", "Ninguém"], certo: 0, why: "Tudo no guia é pensado para eles." }],
        explicacao: "Decompor; o público é o 6º ano." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Monte o plano da equipe",
        enunciado: "<p>A equipe vai fazer um guia sobre <strong>senhas fortes</strong> para o 6º ano. Escolha em cada linha.</p>",
        dicas: ["Use a tabela Parte · Pergunta · Exemplo."],
        colunas: ["Parte", "Escolha"],
        linhas: [["Público", { op: ["Alunos do 6º ano", "Os vizinhos do bairro"], r: "Alunos do 6º ano" }], ["Formato", { op: ["Apresentação de slides com desenhos", "Um livro de 300 páginas"], r: "Apresentação de slides com desenhos" }],
          ["Imagens", { op: ["Próprias ou CC BY com crédito", "Qualquer uma da internet, sem crédito"], r: "Próprias ou CC BY com crédito" }], ["Tarefas", { op: ["Cada membro com uma tarefa", "Uma pessoa faz tudo"], r: "Cada membro com uma tarefa" }]],
        explicacao: "Público: 6º ano; formato simples; imagens com crédito; tarefas divididas." }
    ],
    turbo: [
      { tipo: "tabela", titulo: "🔴 O cronograma do projeto",
        enunciado: "<p>Coloque cada etapa na aula certa, como no exemplo do cronograma.</p>",
        dicas: ["Releia a linha Cronograma da tabela."],
        colunas: ["Etapa", "Aula"],
        linhas: [["Fazer o plano", { op: ["Aula 1", "Aula 2"], r: "Aula 1" }], ["Começar a produzir o guia", { op: ["Aula 1", "Aula 2"], r: "Aula 1" }], ["Apresentar", { op: ["Aula 1", "Aula 2"], r: "Aula 2" }]],
        explicacao: "Aula 1 (Missão 5): plano e começo da produção · Aula 2 (Missão 6): termina e apresenta." }
    ],
    vf: [
      { v: true, why: "O guia é para o 6º ano." },
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "posso usar fotos de colegas sem autorização", opcoes: ["posso usar fotos de colegas sem autorização", "não posso usar fotos de colegas sem autorização", "uso fotos de colegas e aviso depois"], certo: "não posso usar fotos de colegas sem autorização" }, why: "Direito de imagem." },
      { v: true, why: "Decompor ajuda." },
      { v: false, corrigir: { trecho: "Qualquer imagem da internet pode ser usada sem crédito", opcoes: ["Qualquer imagem da internet pode ser usada sem crédito", "Imagem da internet precisa de crédito ou autorização", "Imagem pequena pode ser usada sem crédito"], certo: "Imagem da internet precisa de crédito ou autorização" }, why: "Direito autoral." }
    ]
  },

  m6: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: ajuda ou atrapalha a apresentação?",
        robo: BIT("🎤 Outro exemplo", [["Falar olhando para a turma? Ajuda.", "olhar → ajuda"], ["Ler tudo de costas? Atrapalha.", "de costas → atrapalha", true]]),
        enunciado: "<p>Use a tabela <strong>Dica · Por quê</strong>.</p>",
        colunaItem: "Atitude", colunaResp: "Na apresentação…",
        categorias: [{ id: "A", rot: "👍 Ajuda" }, { id: "T", rot: "👎 Atrapalha" }],
        itens: [{ t: "Pouco texto e letra grande", c: "A" }, { t: "Ler tudo de costas para a turma", c: "T" }, { t: "Uma ideia por slide, com imagem", c: "A" }, { t: "Passar muito do tempo combinado", c: "T" }, { t: "Mostrar as fontes e os créditos no fim", c: "A" }],
        explicacao: "Pouco texto, uma ideia por slide e créditos ajudam; ler de costas e passar do tempo atrapalham." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada critério da rubrica e a sua pergunta",
        pares: [{ a: "✅ Conteúdo", b: "As informações estão certas?" }, { a: "💬 Clareza", b: "O 6º ano entenderia?" }, { a: "🎨 Criatividade", b: "O guia chama a atenção?" }, { a: "📚 Créditos", b: "As fontes e as imagens têm crédito?" }, { a: "🤝 Equipe", b: "Todos participaram?" }],
        explicacao: "Conteúdo, clareza, criatividade, créditos e equipe." },
      { tipo: "escolha", titulo: "O melhor feedback",
        perguntas: [
          { p: "Qual é o melhor feedback para a equipe?", opcoes: ["“Bons desenhos! Sugiro uma letra maior.”", "“Bons desenhos! Está tudo perfeito.”", "“A letra ficou pequena. Não gostei.”"], certo: 0, why: "Começa por algo bom e sugere uma melhoria." },
          { p: "Rubrica é:", opcoes: ["A lista do que se avalia", "A capa da apresentação", "O último slide"], certo: 0, why: "Cada linha é um critério." }],
        explicacao: "Feedback: algo bom + sugestão. Rubrica: os critérios." },
      { tipo: "sinais", titulo: "O que mostrar no último slide?",
        enunciado: "<p>Marque <strong>só</strong> o que combina com o último slide.</p>",
        opcoes: [{ t: "As fontes das informações", certo: true }, { t: "Os créditos das imagens", certo: true }, { t: "O telefone de cada um", certo: false, why: "Dado pessoal não vai na apresentação." }],
        explicacao: "Fontes e créditos; dados pessoais, não." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Avalie o slide com a rubrica",
        enunciado: "<p>O slide da equipe tem: informação certa sobre senhas, letra muito pequena, desenho próprio bonito, nenhuma fonte citada. Para cada critério, escolha.</p>",
        dicas: ["Releia a rubrica: cada critério tem uma pergunta."],
        colunas: ["Critério", "Avaliação"],
        linhas: [["Conteúdo", { op: ["Bom", "Precisa melhorar"], r: "Bom" }], ["Clareza (letra)", { op: ["Bom", "Precisa melhorar"], r: "Precisa melhorar" }], ["Criatividade", { op: ["Bom", "Precisa melhorar"], r: "Bom" }], ["Créditos", { op: ["Bom", "Precisa melhorar"], r: "Precisa melhorar" }]],
        explicacao: "Conteúdo e criatividade bons; letra e créditos precisam melhorar." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 A apresentação da equipe, em ordem",
        itens: ["Apresentar a equipe e o tema", "Explicar o guia, slide por slide", "Mostrar as fontes e os créditos", "Ouvir as perguntas e o feedback"],
        explicacao: "Equipe e tema → guia → créditos → perguntas e feedback." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "ajuda o público", opcoes: ["ajuda o público", "atrapalha o público", "deixa a letra mais bonita"], certo: "atrapalha o público" }, why: "Pouco texto e letra grande." },
      { v: true, why: "Os critérios." },
      { v: true, why: "Algo bom + sugestão." },
      { v: true, why: "Créditos." },
      { v: false, corrigir: { trecho: "o melhor é ler tudo de costas para a turma", opcoes: ["o melhor é ler tudo de costas para a turma", "o melhor é falar olhando para a turma", "o melhor é falar bem depressa"], certo: "o melhor é falar olhando para a turma" }, why: "Prende a atenção." }
    ]
  },

  m7: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: qual é o motivo?",
        robo: BIT("🔎 A pergunta de ouro", [["Quem ganha se eu acreditar? O site com anúncios? <b>Dinheiro</b>.", "anúncios → dinheiro"], ["Ninguém ganha, a pessoa só acreditou? <b>Engano</b>.", "acreditou → engano", true]]),
        enunciado: "<p>Use a tabela <strong>Motivo · Como ganha · Exemplo</strong>.</p>",
        colunaItem: "Mensagem", colunaResp: "Motivo",
        categorias: [{ id: "D", rot: "💰 Dinheiro" }, { id: "P", rot: "🗳️ Política" }, { id: "O", rot: "😠 Ódio" }, { id: "H", rot: "😂 Humor" }, { id: "E", rot: "🤷 Engano" }],
        itens: [{ t: "“Você não vai acreditar! Clique aqui” (site cheio de anúncios)", c: "D" }, { t: "Montagem de um candidato na véspera da eleição", c: "P" },
          { t: "Perfil falso com apelidos ofensivos a um colega", c: "O" }, { t: "Site de humor: “Merenda vira pizza”", c: "H" }, { t: "A tia repassa a corrente achando que ajuda", c: "E" }],
        explicacao: "Anúncios = dinheiro; candidato = política; ofensa = ódio; piada = humor; acreditou = engano." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Caça-cliques", b: "Título chocante para ganhar cliques" }, { a: "Economia da atenção", b: "A atenção vira dinheiro com propaganda" }, { a: "Perfil falso", b: "Conta que finge ser outra pessoa" }, { a: "Motivo", b: "A razão de fazer algo" }],
        explicacao: "Caça-cliques, economia da atenção, perfil falso e motivo." },
      { tipo: "escolha", titulo: "A pergunta de ouro",
        perguntas: [
          { p: "A pergunta de ouro é:", opcoes: ["Quem ganha se eu acreditar?", "Quantas curtidas já tem?", "Quem mais já compartilhou?"], certo: 0, why: "Quem espalha quase sempre quer alguma coisa." },
          { p: "Por que títulos chocantes rendem dinheiro?", opcoes: ["Prendem a atenção", "São sempre verdadeiros", "São fáceis de escrever"], certo: 0, why: "Cada visita mostra propaganda." }],
        explicacao: "Quem ganha? Atenção vira propaganda." },
      { tipo: "sinais", titulo: "Quais são sinais de caça-cliques?",
        enunciado: "<p>Marque <strong>só</strong> os sinais de caça-cliques.</p>",
        opcoes: [{ t: "“Você não vai acreditar…”", certo: true }, { t: "“O número 7 vai te chocar!”", certo: true }, { t: "Site cheio de propagandas", certo: true }, { t: "Título que diz exatamente o que aconteceu, com data", certo: false }],
        explicacao: "Mistério, choque e propaganda demais são sinais de caça-cliques." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 Siga o dinheiro",
        enunciado: "<p>Um vídeo “URGENTE” sobre uma cura milagrosa leva a um site que vende um chá por R$ 199 e está cheio de anúncios.</p>",
        perguntas: [
          { p: "Quem ganha com o clique?", opcoes: ["O site, com os anúncios", "Quem clicou, com o chá", "O jornal da cidade"], certo: 0, why: "Ele lucra com a venda e com a propaganda." },
          { p: "O motivo principal é:", opcoes: ["Dinheiro", "Humor", "Engano"], certo: 0, why: "Há um produto caro e muitos anúncios." },
          { p: "O que fazer?", opcoes: ["Não compartilhar", "Compartilhar com “será?”", "Compartilhar para avisar todos"], certo: 0, why: "Repassar com “será?” também espalha." }],
        explicacao: "Siga o dinheiro: o site lucra. Não compre nem compartilhe." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória dos motivos",
        enunciado: "<p>Vire duas cartas e ache os pares: cada motivo e um exemplo.</p>", dicas: ["Releia a tabela Motivo · Exemplo."],
        pares: [{ a: "Dinheiro", b: "Site cheio de anúncios" }, { a: "Política", b: "Montagem de candidato" }, { a: "Humor", b: "Site de piada" }, { a: "Engano", b: "Repassou sem checar" }],
        explicacao: "Dinheiro, política, humor e engano." }
    ],
    vf: [
      { v: true, why: "Sempre há um motivo." },
      { v: true, why: "É a definição." },
      { v: true, why: "Economia da atenção." },
      { v: false, corrigir: { trecho: "sempre ganha dinheiro", opcoes: ["sempre ganha dinheiro", "não ganha nada", "ganha votos"], certo: "não ganha nada" }, why: "No engano, ninguém ganha." },
      { v: true, why: "É a pergunta de ouro." }
    ]
  },

  m8: {
    pratica: [
      { tipo: "ordenar", titulo: "Mão na massa: monte o portfólio em ordem",
        robo: BIT("🗂️ Outro portfólio: o de desenhos", [["Escolho os 4 melhores desenhos e ponho numa pasta.", "1 · escolher · 2 · organizar"], ["Escrevo o que é cada um, dou crédito e tiro dados pessoais.", "3 · 4 · 5 ✔", true]]),
        enunciado: "<p>Use a tabela <strong>Passo · O que fazer</strong>.</p>",
        itens: ["Escolher os melhores trabalhos", "Organizar numa pasta, com nomes claros", "Descrever cada trabalho", "Dar crédito às imagens e fontes", "Proteger: tirar os dados pessoais"],
        explicacao: "Escolher → organizar → descrever → crédito → proteger." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Pode ou não pode no portfólio?",
        colunaItem: "Item", colunaResp: "No portfólio…",
        categorias: [{ id: "S", rot: "✅ Pode" }, { id: "N", rot: "🚫 Não pode" }],
        itens: [{ t: "O projeto de senhas da equipe", c: "S" }, { t: "O seu endereço e o telefone", c: "N" }, { t: "Um desenho seu com licença CC BY", c: "S" }, { t: "Foto do seu documento de identidade", c: "N" }],
        explicacao: "Trabalhos sim; dados pessoais não." },
      { tipo: "escolha", titulo: "O nome do arquivo",
        perguntas: [
          { p: "Qual é o melhor nome de arquivo?", opcoes: ["2027-projeto-senhas", "arquivo1", "aaaaa"], certo: 0, why: "Diz o ano e o assunto." },
          { p: "Quem é o autor dos seus trabalhos?", opcoes: ["Você", "O computador", "A escola"], certo: 0, why: "Quem cria é o autor, em qualquer idade." }],
        explicacao: "Nome claro; você é o autor." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Portfólio", b: "Coleção dos melhores trabalhos" }, { a: "Descrição", b: "Texto curto que explica o trabalho" }, { a: "Dado pessoal", b: "Informação que identifica você" }],
        explicacao: "Portfólio, descrição e dado pessoal." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 A descrição do trabalho",
        perguntas: [
          { p: "Qual é a melhor descrição para o guia de senhas?", opcoes: ["“Guia de senhas, 2027. Aprendi a criar frases-senha.”", "“Guia de senhas. Ficou muito bonito e colorido.”", "“Trabalho de 2027. Ganhei uma nota boa nele.”"], certo: 0, why: "Diz o que é, quando fez e o que aprendeu." },
          { p: "Uma boa descrição diz:", opcoes: ["O que é, quando fez, o que aprendeu", "O que é, a nota e o nome da escola", "A cor, o tamanho e o tipo de letra"], certo: 0, why: "Quem lê entende o trabalho sem abrir o arquivo." }],
        explicacao: "O que é, quando fez, o que aprendeu." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do portfólio",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["PORTFOLIO", "PASTA", "CREDITO", "AUTOR", "LICENCA"],
        pistas: ["Coleção dos melhores trabalhos (sem acento)", "Onde se guardam os arquivos", "Escrever o nome de quem criou (sem acento)", "Quem criou", "CC BY é uma… (sem cedilha)"], tam: 10,
        explicacao: "Portfólio, pasta, crédito, autor e licença." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "posso colocar o meu endereço e o telefone", opcoes: ["posso colocar o meu endereço e o telefone", "não coloco o endereço nem o telefone", "coloco só o telefone, bem pequeno"], certo: "não coloco o endereço nem o telefone" }, why: "Dados pessoais protegidos." },
      { v: true, why: "Organiza." },
      { v: true, why: "Você é o autor." },
      { v: false, corrigir: { trecho: "não precisam de crédito", opcoes: ["não precisam de crédito", "precisam de crédito", "precisam de senha"], certo: "precisam de crédito" }, why: "Direito autoral." }
    ]
  },

  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "classificar", de: "m1", titulo: "M1 · Posso usar?", categorias: [{ id: "L", rot: "Livre" }, { id: "C", rot: "Com crédito" }, { id: "A", rot: "Só com autorização" }], itens: [{ t: "Domínio público", c: "L" }, { t: "CC BY", c: "C" }, { t: "Todos os direitos reservados", c: "A" }], explicacao: "Livre, com crédito, com autorização." },
      { tipo: "relembre", de: "m2" },
      { tipo: "escolha", de: "m2", titulo: "M2 · Imagem", perguntas: [{ p: "Para publicar a foto de alguém, preciso de:", opcoes: ["Autorização", "Filtro"], certo: 0, why: "É o direito de imagem." }], explicacao: "Autorização." },
      { tipo: "relembre", de: "m3" },
      { tipo: "ordenar", de: "m3", titulo: "M3 · A pausa", itens: ["Pare", "Pesquise", "Decida"], explicacao: "Pare, pesquise, decida." },
      { tipo: "relembre", de: "m4" },
      { tipo: "escolha", de: "m4", titulo: "M4 · Deepfake", perguntas: [{ p: "Deepfake é feito com:", opcoes: ["IA", "Lápis"], certo: 0, why: "A IA imita o rosto ou a voz." }], explicacao: "IA." },
      { tipo: "relembre", de: "m5" },
      { tipo: "ligar", de: "m5", titulo: "M5 · O plano", pares: [{ a: "Público", b: "Para quem é?" }, { a: "Cronograma", b: "Quando fica pronto?" }], explicacao: "Público e cronograma." },
      { tipo: "relembre", de: "m6" },
      { tipo: "escolha", de: "m6", titulo: "M6 · Rubrica", perguntas: [{ p: "Rubrica é:", opcoes: ["A lista do que se avalia", "A capa da apresentação", "O último slide"], certo: 0, why: "Cada linha é um critério." }], explicacao: "Os critérios." },
      { tipo: "relembre", de: "m7" },
      { tipo: "escolha", de: "m7", titulo: "M7 · Motivo", perguntas: [{ p: "Site cheio de anúncios: o motivo é", opcoes: ["Dinheiro", "Humor"], certo: 0, why: "Cada visita rende propaganda." }], explicacao: "Dinheiro." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Portfólio", perguntas: [{ p: "No portfólio, dados pessoais:", opcoes: ["Não entram", "Entram"], certo: 0, why: "Só o primeiro nome pode aparecer." }], explicacao: "Não entram." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Simulado: respeita ou desrespeita?",
        enunciado: "<p>Para cada atitude, decida.</p>",
        app: "©️ Autoria e verdade", botoes: [{ id: "R", rot: "✅ Respeita" }, { id: "D", rot: "🚩 Desrespeita" }],
        itens: [{ de: "", t: "Usar foto CC BY com crédito", c: "R" }, { de: "", t: "Postar o vídeo do colega sem pedir", c: "D" }, { de: "", t: "Fazer leitura lateral antes de compartilhar", c: "R" },
          { de: "", t: "Criar deepfake de um professor “de brincadeira”", c: "D" }, { de: "", t: "Mostrar as fontes no fim da apresentação", c: "R" }],
        okMsg: "Você está pronto para a prova! ©️",
        explicacao: "Crédito, leitura lateral e fontes respeitam; postar sem pedir e deepfake desrespeitam." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia os 🧠 Resumos da Aula."],
        palavras: ["AUTOR", "PLAGIO", "IMAGEM", "DEEPFAKE", "RUBRICA", "CRONOGRAMA"],
        pistas: ["Quem criou a obra", "Apresentar o trabalho de outro como seu (sem acento)", "Direito de… : precisa de autorização", "Vídeo falso feito com IA", "Lista do que vai ser avaliado", "O plano do que fica pronto em cada data"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-4bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Direito autoral", [{ p: "Apresentar o trabalho de outra pessoa como seu é:", opcoes: ["Plágio", "Crédito", "Licença"], certo: 0, why: "O contrário é dar o crédito." }, { p: "A licença CC BY permite usar a obra:", opcoes: ["Dando o crédito ao autor", "Sem dizer nada", "Vendendo a obra"], certo: 0, why: "BY quer dizer “por”: diga por quem foi feita." }]), pega("m1"),
    Q("m2", "Direito de imagem", [{ p: "Para publicar no site da escola a foto de um aluno de 14 anos, a autorização é:", opcoes: ["Dos pais ou responsáveis", "De ninguém", "Do fotógrafo"], certo: 0, why: "Ele é menor de idade." }, { p: "Se a sua imagem for exposta, o primeiro passo é:", opcoes: ["Guardar as provas", "Apagar as provas", "Responder com ofensa"], certo: 0, why: "Prints e links mostram o que aconteceu." }]), pega("m2"),
    Q("m3", "Verdade ou fake", [{ p: "Abrir outras abas para pesquisar sobre a notícia é a:", opcoes: ["Leitura lateral", "Sátira", "Rubrica"], certo: 0, why: "Você sai para os lados, e não fica preso ao site." }, { p: "Foto verdadeira de outro ano postada como de hoje é:", opcoes: ["Fora de contexto", "Sátira", "Plágio"], certo: 0, why: "A foto é real; o que se diz dela, não." }]), pega("m3"),
    Q("m4", "Deepfakes", [{ p: "Deepfake é:", opcoes: ["Falsificação feita com IA", "Senha criada com IA", "Licença para usar IA"], certo: 0, why: "Imita uma pessoa real." }, { p: "Um sinal de deepfake é:", opcoes: ["Boca fora de sincronia", "Vídeo muito colorido", "Vídeo com legenda"], certo: 0, why: "A fala e a boca não combinam." }]), pega("m4"),
    Q("m5", "Projeto: planejar", [{ p: "O plano do que fica pronto em cada data é o:", opcoes: ["Cronograma", "Público", "Formato"], certo: 0, why: "Crono vem de tempo." }, { p: "Dividir o projeto em tarefas é:", opcoes: ["Decompor", "Plagiar", "Expor"], certo: 0, why: "Partes menores, mais fáceis." }]), pega("m5"),
    Q("m6", "Projeto: apresentar", [{ p: "A lista do que vai ser avaliado é a:", opcoes: ["Rubrica", "Fonte", "Pasta"], certo: 0, why: "Com ela, a equipe sabe o que melhorar." }, { p: "Um bom feedback:", opcoes: ["Elogia e sugere", "Só critica", "Só elogia"], certo: 0, why: "Mostra o caminho sem desanimar." }]), pega("m6"),
    Q("m7", "Quem ganha", [{ p: "Título chocante feito para ganhar cliques é:", opcoes: ["Caça-cliques", "Rubrica", "Portfólio"], certo: 0, why: "Ele esconde o fato para você clicar." }, { p: "Quem repassa por engano:", opcoes: ["Não ganha nada", "Ganha dinheiro", "Ganha votos"], certo: 0, why: "A pessoa só acreditou e quis ajudar." }]), pega("m7"),
    Q("m8", "Portfólio", [{ p: "Portfólio é:", opcoes: ["Coleção de trabalhos", "Coleção de senhas", "Lista de contatos"], certo: 0, why: "De 3 a 5, os que mais mostram o que você sabe." }, { p: "No portfólio, o telefone e o endereço:", opcoes: ["Não entram", "Entram", "Entram em destaque"], certo: 0, why: "São dados pessoais." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 4: 4º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-4bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why, de]) => ({ de: de || "", t, c, why })), okMsg, explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t, dica]) => dica ? { ic, t, dica } : { ic, t }), okMsg, explicacao: expl });
  const mem = (titulo, pares, expl) => ({ tipo: "memoria", titulo, enunciado: "<p>Vire duas cartas e ache os pares que combinam.</p>", pares: pares.map(([a, b]) => ({ a, b })), porRodada: 3, explicacao: expl });
  const sin = (titulo, enun, certos, errados, expl) => ({ tipo: "sinais", titulo, enunciado: `<p>${enun}</p>`, opcoes: [...certos.map(t => ({ t, certo: true })), ...errados.map(([t, why]) => ({ t, certo: false, why }))], explicacao: expl });
  const LEMBRA = "Começou o 4º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉";
  /* ---------- M1 · direitos autorais ---------- */
  A.m1.gancho = { html: "<p>🎵 O vídeo do Leo para a feira de ciências foi tirado do ar 1 hora depois de postado. Motivo: a música de fundo era de um cantor famoso, usada sem autorização.</p><p>🤔 Mas a música estava na internet… não era de graça? Que música ele poderia ter usado?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", LEMBRA,
    ["Copiar o trabalho de outro e dizer que é seu é…", ["Plágio", "Backup", "Pixel"], "É <b>plágio</b>."],
    ["Quem cria uma música ou um texto é o…", ["Autor", "Provedor", "Servidor"], "É o <b>autor</b>."],
    ["Dizer o nome de quem criou a imagem que você usou é dar o…", ["Crédito", "Vírus", "Download"], "É dar o <b>crédito</b>."])];
  A.m1.aplicar = [
    msg("🛠️ Na vida real: posso usar na feira?", "🎵 Obras para o vídeo", [["S", "✅ Posso usar livremente"], ["C", "📝 Só com crédito"], ["N", "🚫 Só com autorização do autor"]],
      "Use a tabela “Situação da obra · Posso usar?”.",
      [["Música de cantor famoso: “© Todos os direitos reservados”", "N", "Só com autorização do autor."], ["Um conto de Machado de Assis (domínio público)", "S", "Domínio público: livremente."],
        ["Foto com licença CC BY", "C", "Sim, dando o crédito."], ["Um desenho que você mesmo fez", "S", "Você é o autor."], ["Imagem achada na internet com ©", "N", "Estar na internet não significa ser livre."]],
      "Usou as obras certas! 🎵", "©: só com autorização; domínio público: livre; CC BY: com crédito."),
    VIDA(
      ["Como dar o crédito de uma foto CC BY?", ["Nome do autor · site · licença", "Escrever “tirada da internet”", "Pôr o nome de quem usou a foto"], "<b>Autor · site · licença</b>."],
      ["Você quer usar num vídeo uma música de um compositor que morreu há 20 anos. Pode usar à vontade?", ["Não: ainda faltam 50 anos; é preciso pedir autorização", "Pode: ele já morreu", "Pode, se a música estiver na internet"], "No Brasil, são <b>70 anos</b> depois da morte do autor. 70 − 20 = 50."],
      ["Estar na internet significa que a obra é livre?", ["Não", "Sim, sempre", "Só de manhã"], "<b>Não</b>: o autor decide (Lei nº 9.610/1998)."])
  ];
  mais("m1", "desafio",
    rota("📝 Monte o crédito", "Coloque as partes do crédito <b>na ordem</b> do exemplo do 💡 Para começar.",
      [["📷", "Foto: Maria Souza"], ["🌐", "Banco de Imagens Livres"], ["🅲🅲", "CC BY"]],
      "Crédito certinho! 📝", "Foto: nome do autor · site onde estava · licença."));
  mais("m1", "turbo",
    mem("🧩 Jogo da memória dos direitos", [["Direito autoral", "O autor decide como a obra é usada"], ["©", "Todos os direitos reservados"], ["Domínio público", "Uso livre"],
      ["CC BY", "Pode usar dando o crédito"], ["Plágio", "Copiar e dizer que é seu"], ["Lei nº 9.610/1998", "Lei do direito autoral"]],
      "Respeitar quem cria é dar o crédito e pedir autorização."));

  /* ---------- M2 · direito de imagem ---------- */
  A.m2.gancho = { html: "<p>😴 Na aula de reforço, o Caio cochilou. Alguém tirou uma foto e postou no grupo com legenda engraçada. Em 10 minutos, a escola inteira tinha visto.</p><p>🤔 Era só brincadeira? O Caio tinha algum direito?</p>" };
  A.m2.aplicar = [
    msg("🛠️ Na vida real: pode publicar?", "📸 Antes de postar", [["S", "✅ Pode"], ["N", "❌ Não pode"]],
      "Use a tabela do 💡 Para começar.",
      [["A foto do Caio dormindo, sem ele saber", "N", "Precisa de autorização."], ["A foto do grupo, e todos disseram “pode postar”", "S", "Todos autorizaram."], ["O print da conversa particular de outra pessoa", "N", "Não pode."],
        ["O vídeo da apresentação, com a autorização das famílias", "S", "Autorizado."], ["O áudio de um colega, sem ele saber", "N", "A voz também tem direito de imagem."]],
      "Respeito à imagem! 📸", "Ninguém pode publicar a sua foto, o seu vídeo ou a sua voz sem a sua autorização."),
    VIDA(
      ["O grupo vai pôr a foto da feira no <b>site da escola</b>. Quem autoriza a imagem dos alunos?", ["Os pais ou responsáveis", "O professor que tirou a foto", "O colega que organizou o grupo"], "Publicação <b>oficial</b> com menor de idade: quem autoriza são os responsáveis."],
      ["Depois de guardar as provas, ele…", ["Conta para um adulto", "Responde com ofensas", "Espera todos esquecerem"], "<b>Contar para um adulto, pedir para retirar e denunciar</b>."],
      ["Um colega da foto da turma disse “não posta”. Você…", ["Escolhe outra foto", "Posta e não marca ele", "Posta só para os amigos"], "Escolha <b>outra foto</b> ou corte."])
  ];
  mais("m2", "desafio",
    rota("🛡️ Minha imagem foi exposta", "Coloque <b>na ordem</b> o que fazer se a sua imagem for exposta.",
      [["📸", "Guardar as provas (prints e links)"], ["🧑‍🏫", "Contar para um adulto de confiança"], ["✋", "Pedir para retirar"], ["🚩", "Denunciar na plataforma"]],
      "Você sabe se proteger! 🛡️", "Guardar provas, contar para um adulto, pedir para retirar e denunciar."));
  mais("m2", "turbo",
    sin("🙋 Pedindo do jeito certo", "Marque só as atitudes <b>certas</b> antes de postar uma foto com outras pessoas.",
      ["Perguntar: “Posso postar essa foto em que você aparece?”", "Na foto da turma, perguntar se todos concordam", "Se alguém disser não, escolher outra foto"],
      [["Postar e perguntar depois", "A autorização vem antes."], ["Postar porque “todo mundo posta”", "Precisa da autorização."]],
      "Pedir antes, respeitar o não."));

  /* ---------- M3 · verdade ou fake ---------- */
  A.m3.gancho = { html: "<p>🌊 Rodou no grupo: “Enchente agora no centro de Curionópolis!”, com uma foto de ruas alagadas. Mas a foto era de outra cidade, de 5 anos atrás.</p><p>🤔 A foto era verdadeira ou falsa? Como descobrir antes de repassar?</p>" };
  A.m3.aplicar = [
    msg("🛠️ Na vida real: que tipo de conteúdo enganoso?", "📲 Grupo da família", [["F", "❌ Falso"], ["C", "🕰️ Fora de contexto"], ["E", "✂️ Editado"], ["S", "😂 Sátira"]],
      "Use a tabela dos tipos de conteúdo enganoso.",
      [["Foto real de enchente, mas de outra cidade e de 5 anos atrás", "C", "Fora de contexto."], ["“Escola vai fechar amanhã”, sem nenhuma fonte", "F", "Inventado: falso."],
        ["Vídeo cortado para a pessoa parecer dizer o contrário", "E", "Editado."], ["Notícia de site de humor repassada como verdade", "S", "Sátira que virou desinformação."]],
      "Checador profissional! 🔎", "Falso, fora de contexto, editado ou sátira compartilhada como verdade."),
    VIDA(
      ["Em vez de ficar só no site suspeito, abrir outras abas e pesquisar sobre ele é a…", ["Leitura lateral", "Sátira", "Fonte falsa"], "É a <b>leitura lateral</b>."],
      ["Procurar o documento, a pesquisa ou a entrevista completa é ir atrás da…", ["Fonte original", "Sátira", "Montagem"], "É a <b>fonte original</b>."],
      ["No grupo da família, alguém manda uma piada de um site de humor como se fosse notícia. O que você faz?", ["Explica com jeito que é sátira", "Repassa e deixa que descubram", "Briga com quem mandou"], "Quando é <b>compartilhada como verdade</b>, a sátira vira desinformação."])
  ];
  mais("m3", "desafio",
    rota("⏸️ A pausa dos 3 passos", "Coloque a pausa dos 3 passos <b>na ordem</b>.",
      [["✋", "Pare: não compartilhe na hora"], ["🔎", "Pesquise: leitura lateral e fonte original"], ["✅", "Decida: compartilhe só se for verdade"]],
      "Pausa feita! ⏸️", "Pare, pesquise e decida."));
  mais("m3", "turbo",
    mem("🧩 Jogo da memória da checagem", [["Leitura lateral", "Pesquisar em outras abas"], ["Fonte original", "Quem disse primeiro"], ["Fora de contexto", "Real, mas de outro ano ou lugar"],
      ["Editado", "Cortado para mudar o sentido"], ["Sátira", "Humor que imita notícia"], ["Desinformação", "Conteúdo que engana"]],
      "Leitura lateral, fonte original, fora de contexto, editado, sátira e desinformação."));

  /* ---------- M4 · deepfakes ---------- */
  A.m4.gancho = { html: "<p>🎥 Apareceu um vídeo de um jogador famoso dizendo: “Estou dando 100 celulares! Clique no link”. A voz era igualzinha… mas a boca não acompanhava a fala.</p><p>🤔 Era ele mesmo? Como um vídeo assim é feito?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: qual sinal de alerta?", "🎥 Vídeo suspeito", [["B", "👄 Boca fora de sincronia"], ["V", "🤖 Voz robótica"], ["P", "👁️ Piscar estranho"], ["M", "✋ Mãos deformadas"], ["G", "🎁 Promessa fácil"]],
      "Qual sinal de deepfake aparece em cada caso?",
      [["A boca não acompanha a fala", "B", "Boca fora de sincronia."], ["“Estou dando 100 celulares, clique no link”", "G", "Promessa fácil."], ["A pessoa quase não pisca", "P", "Piscar estranho."],
        ["A mão tem 6 dedos", "M", "Mãos e dedos deformados."], ["A voz parece de máquina, sem emoção", "V", "Voz robótica."]],
      "Olho de detetive! 🎥", "Mas atenção: um deepfake pode não ter nenhum sinal. O mais importante é checar a fonte."),
    VIDA(
      ["Um vídeo mostra o prefeito dizendo algo absurdo. A imagem é perfeita. O que você faz primeiro?", ["Procura em sites de notícias", "Confia, porque é perfeita", "Comenta que é um absurdo"], "Um deepfake pode não ter sinal: <b>cheque a fonte</b>."],
      ["O vídeo não tem nenhum sinal estranho. Então é verdadeiro?", ["Não dá para saber: cheque", "Sim: não tem erro nenhum", "Sim: se tiver boa imagem"], "Um deepfake pode não ter sinais: <b>cheque a fonte</b>."],
      ["Fazer um deepfake de um colega “de brincadeira”…", ["É cyberbullying e pode ser crime", "É permitido entre amigos", "É proibido só nas eleições"], "<b>Desrespeita o direito de imagem</b>, é cyberbullying e pode ser crime."])
  ];
  mais("m4", "desafio",
    sin("🚨 Sinais de deepfake", "Marque só os <b>sinais de alerta</b> de um deepfake.",
      ["Boca fora de sincronia", "Letras borradas no fundo", "Mãos e dedos deformados", "Famoso “dando” dinheiro por link"],
      [["O vídeo foi publicado por um site de notícias conhecido, que confirma", "É o que você procura ao checar."], ["A pessoa pisca normalmente", "Não é sinal de alerta."]],
      "Os sinais ajudam, mas o mais importante é checar a fonte."));
  mais("m4", "turbo",
    rota("🛡️ Fui vítima de um deepfake", "Coloque <b>na ordem</b> o que fazer.",
      [["📸", "Não apagar as provas"], ["🚩", "Denunciar na plataforma"], ["🧑‍🏫", "Contar para um adulto de confiança"]],
      "Você sabe agir! 🛡️", "Não apagar as provas, denunciar e contar para um adulto."));

  /* ---------- M5 · projeto: planejar ---------- */
  A.m5.gancho = { html: "<p>📅 Faltando 1 dia para a apresentação, uma equipe descobriu que ninguém tinha feito os slides: cada um achou que era tarefa do outro.</p><p>🤔 O que faltou no começo do projeto?</p>" };
  A.m5.aplicar = [
    msg("🛠️ Na vida real: qual parte do plano?", "📋 Plano do projeto", [["T", "🎯 Tema"], ["P", "👥 Público"], ["F", "🖼️ Formato"], ["K", "🧩 Tarefas"], ["C", "📅 Cronograma"], ["N", "📚 Fontes e créditos"]],
      "Cada decisão é qual parte do plano?",
      [["Como criar senhas fortes", "T", "Sobre o que é: tema."], ["Alunos do 6º ano", "P", "Para quem: público."], ["Cartaz digital", "F", "Como vai ser: formato."], ["Ana pesquisa, Leo escreve", "K", "Quem faz o quê: tarefas."],
        ["Aula 1: plano · Aula 2: apresentação", "C", "Quando: cronograma."], ["Imagem CC BY com crédito", "N", "Fontes e créditos."]],
      "Plano completo! 📋", "Tema, público, formato, tarefas, cronograma e fontes."),
    VIDA(
      ["Dividir o projeto grande em tarefas pequenas, cada uma com um responsável, é…", ["Decompor", "Plagiar", "Desistir"], "É <b>decompor</b>."],
      ["A equipe da história esqueceu de combinar…", ["As tarefas (quem faz o quê)", "A cor da camiseta", "O nome da escola"], "Faltaram as <b>tarefas</b>."],
      ["No guia, pode usar a foto de um colega?", ["Só com autorização", "Sim, sempre", "Só se for engraçada"], "Nada de fotos de colegas <b>sem autorização</b>."])
  ];
  mais("m5", "desafio",
    rota("📅 O cronograma", "Coloque as aulas do cronograma <b>na ordem</b>.",
      [["1️⃣", "Aula 1: fazer o plano"], ["2️⃣", "Aula 1: começar a produção"], ["3️⃣", "Aula 2: terminar e apresentar"]],
      "Cronograma no lugar! 📅", "Plano, produção e apresentação."));
  mais("m5", "turbo",
    sin("✅ Regras do projeto", "Marque só o que segue as <b>regras do projeto</b>.",
      ["Imagens próprias", "Imagem com licença e crédito", "Dizer de onde veio cada informação"],
      [["Colocar o telefone de um colega como exemplo", "Nada de dados pessoais."], ["Usar a foto de um colega sem pedir", "Só com autorização."]],
      "Sem dados pessoais, com autorização e com crédito."));

  /* ---------- M6 · projeto: apresentar ---------- */
  A.m6.gancho = { html: "<p>🖥️ Um aluno leu 4 slides cheios de texto, de costas para a turma, por 10 minutos. Metade da sala dormiu.</p><p>🤔 Como apresentar para o 6º ano prestar atenção?</p>" };
  A.m6.aplicar = [
    msg("🛠️ Na vida real: qual dica resolve?", "🎤 Apresentação", [["O", "🗣️ Olhar para o público"], ["L", "🔠 Pouco texto, letra grande"], ["I", "🖼️ Uma ideia por slide"], ["T", "⏱️ Respeitar o tempo"], ["C", "📚 Créditos no fim"]],
      "Qual dica resolve cada problema?",
      [["Falou de costas para a turma", "O", "Fale olhando para as pessoas."], ["Slide cheio de texto miudinho", "L", "Pouco texto e letra grande."], ["Três assuntos misturados no mesmo slide", "I", "Uma ideia por slide."],
        ["Apresentou por 10 minutos e a próxima equipe ficou sem tempo", "T", "Respeite o tempo."], ["Não disse de onde vieram as imagens", "C", "Mostre os créditos."]],
      "Apresentação nota 10! 🎤", "Olhar o público, pouco texto, uma ideia por slide, tempo e créditos."),
    VIDA(
      ["A lista do que vai ser avaliado é a…", ["Rubrica", "Licença", "Sátira"], "É a <b>rubrica</b>."],
      ["O colega travou no meio da apresentação. O que a plateia faz?", ["Espera em silêncio, com calma", "Conta uma piada para ajudar", "Pede para ele sentar"], "Plateia que <b>respeita</b> ajuda quem está nervoso."],
      ["O critério “Clareza” pergunta…", ["O 6º ano entenderia?", "Tem muitas cores?", "Durou bastante?"], "<b>O 6º ano entenderia?</b>"])
  ];
  mais("m6", "desafio",
    msg("📏 Qual critério da rubrica?", "📏 Rubrica", [["C", "✅ Conteúdo"], ["L", "💬 Clareza"], ["R", "🎨 Criatividade"], ["K", "📚 Créditos"], ["E", "🤝 Equipe"]],
      "Cada comentário fala de qual critério?",
      [["“As informações estão certas”", "C", "Conteúdo."], ["“O 6º ano entenderia”", "L", "Clareza."], ["“O guia chama a atenção”", "R", "Criatividade."], ["“As imagens têm crédito”", "K", "Créditos."], ["“Todos participaram”", "E", "Equipe."]],
      "Avaliador justo! 📏", "Conteúdo, clareza, criatividade, créditos e equipe."));
  mais("m6", "turbo",
    msg("💬 Feedback bom ou ruim?", "💬 Feedback", [["B", "👍 Bom feedback"], ["R", "👎 Não ajuda"]],
      "Feedback bom: algo bom + uma sugestão, com respeito.",
      [["“Gostei dos desenhos! Uma sugestão: aumentar a letra do slide 2.”", "B", "Algo bom + sugestão."], ["“Ficou chato.”", "R", "Não ajuda a melhorar."], ["“A ideia é ótima! Dá para falar mais devagar?”", "B", "Algo bom + sugestão."], ["“Nem prestei atenção.”", "R", "Não ajuda."]],
      "Feedback que ajuda! 💬", "Comece por algo bom e sugira uma melhoria, com respeito."));

  /* ---------- M7 · quem ganha com a mentira ---------- */
  A.m7.gancho = { html: "<p>📰 “VOCÊ NÃO VAI ACREDITAR no que aconteceu com esse aluno!”. A Mia clicou e caiu num site cheio de anúncios, sem notícia nenhuma.</p><p>🤔 Quem ganhou com esse clique? Por que alguém inventa uma coisa dessas?</p>" };
  A.m7.aplicar = [
    msg("🛠️ Na vida real: qual é o motivo?", "🤔 Quem ganha?", [["D", "💰 Dinheiro"], ["P", "🗳️ Política"], ["O", "😠 Ódio"], ["H", "😂 Humor"], ["E", "🤷 Engano"]],
      "Use a tabela dos motivos.",
      [["“Você não vai acreditar! Clique aqui” abre um site cheio de anúncios", "D", "Cliques geram propaganda."], ["Montagem de um candidato na véspera da eleição", "P", "Atacar ou favorecer um candidato."],
        ["Perfil falso com apelidos ofensivos para um aluno", "O", "Humilhar uma pessoa."], ["Site de humor: “Escola troca a merenda por pizza”", "H", "Piada que vira “verdade”."], ["A tia repassa a corrente achando que ajuda", "E", "Ninguém ganha: engano."]],
      "Você descobriu quem ganha! 🤔", "Toda informação falsa tem um motivo."),
    VIDA(
      ["Um vídeo diz: “Este remédio cura tudo, compre pelo link!”. Qual pergunta ajuda mais?", ["Quem ganha se eu acreditar nisso?", "Quantas curtidas o vídeo tem?", "A música do vídeo é boa?"], "<b>Quem ganha</b> se eu acreditar e compartilhar? Aqui, quem vende pelo link."],
      ["Títulos como “O número 7 vai te chocar!” são…", ["Caça-cliques", "Fontes originais", "Créditos"], "São <b>caça-cliques</b>."],
      ["O título diz: “O que este menino fez vai te surpreender!”. O que ele esconde?", ["O fato que aconteceu", "O nome do site", "O preço do clique"], "O <b>caça-cliques</b> esconde o fato para você clicar e descobrir."])
  ];
  mais("m7", "desafio",
    sin("🎣 Caça-cliques", "Marque só os títulos que são <b>caça-cliques</b>.",
      ["“Você não vai acreditar…”", "“O número 7 vai te chocar!”", "“O que ela fez depois vai te deixar sem palavras!”"],
      [["“Prefeitura divulga o calendário de vacinação”", "Título informativo."], ["“Escola abre inscrições para a feira de ciências”", "Título informativo."]],
      "Títulos chocantes prendem a atenção e rendem propaganda."));
  /* 🔎 conferida à mão (10/12/2026): o 3º título é aplicação da regra “Como reconhecer” do Para começar */
  A.m7.desafio[A.m7.desafio.length - 1].autonomia = { ok: ["“O que ela fez depois vai te deixar sem palavras!”"], onde: "💡 Para começar: A economia da atenção › Como reconhecer (promete choque ou surpresa e esconde o que aconteceu)" };
  mais("m7", "turbo",
    mem("🧩 Jogo da memória: como cada um ganha", [["💰 Dinheiro", "Cliques geram propaganda"], ["🗳️ Política", "Atacar ou favorecer um candidato"], ["😠 Ódio", "Humilhar uma pessoa ou grupo"],
      ["😂 Humor", "Piada que vira “verdade”"], ["🤷 Engano", "Ninguém ganha: acreditou e repassou"], ["Economia da atenção", "Atenção vira dinheiro"]],
      "Quem ganha se eu acreditar?"));

  /* ---------- M8 · portfólio ---------- */
  A.m8.gancho = { html: "<p>🎓 No 1º ano do Ensino Médio, a professora pediu: “Mostre um trabalho de que você se orgulha”. A Júlia procurou… e não achou nenhum: tinham ficado espalhados e com nomes como “documento1”.</p><p>🤔 Como guardar os melhores trabalhos para mostrar quando precisar?</p>" };
  A.m8.aplicar = [
    rota("🛠️ Na vida real: o portfólio da Júlia", "Coloque os passos de montar o portfólio <b>na ordem</b>.",
      [["1️⃣", "Escolher os melhores trabalhos (3 a 5)"], ["2️⃣", "Organizar numa pasta, com nomes claros"], ["3️⃣", "Descrever cada um: o que é, quando fez, o que aprendeu"], ["4️⃣", "Dar crédito às imagens e fontes"], ["5️⃣", "Proteger: nada de dados pessoais"]],
      "Portfólio pronto! 🎓", "Escolher, organizar, descrever, dar crédito e proteger."),
    VIDA(
      ["Um bom nome para o trabalho no portfólio é…", ["2027-projeto-senhas", "documento1", "sem nome"], "<b>2027-projeto-senhas</b>."],
      ["No portfólio, você coloca o seu endereço?", ["Não: dados pessoais não entram", "Sim, completo", "Só o número da casa"], "<b>Dados pessoais não entram</b>."],
      ["“Criado por Ana · Licença: CC BY” quer dizer que outros podem usar…", ["Dando o crédito à Ana", "Sem dizer de onde veio", "Nunca"], "Usar <b>dando o crédito</b>."])
  ];
  mais("m8", "desafio",
    msg("📝 Boa descrição?", "🎓 Portfólio", [["B", "👍 Boa descrição"], ["R", "👎 Incompleta"]],
      "A descrição diz o que é, quando fez e o que aprendeu?",
      [["“Guia sobre senhas fortes para o 6º ano, feito em equipe em 2027. Aprendi a criar frases-senha.”", "B", "Tem tudo."], ["“Trabalho.”", "R", "Não diz o que é."],
        ["“Vídeo sobre o meio ambiente, de 2026. Aprendi a gravar com o celular deitado.”", "B", "O que é, quando e o que aprendeu."], ["“Fiz isso aí.”", "R", "Não diz nada."]],
      "Descrições caprichadas! 📝", "O que é, quando fez e o que aprendeu."));
  mais("m8", "turbo",
    sin("🎓 O que entra no portfólio?", "Marque só o que <b>deve entrar</b> no portfólio.",
      ["Os 3 a 5 melhores trabalhos", "Uma descrição de cada um", "O crédito das imagens e fontes"],
      [["O seu telefone e o seu endereço", "Dados pessoais não entram."], ["Todos os trabalhos, até os rascunhos", "Só os melhores."]],
      "Os melhores trabalhos, descritos, com crédito e sem dados pessoais."));
})();

/* ---------- ✨ Melhorias do 4º bimestre (27/12/2026, "Autorizo"): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-4bim"]; if (!A) return;
  const poe = (m, nivel, i, ...novas) => A[m][nivel].splice(i, 0, ...novas);                                 // entra na posição i
  const tira = (m, nivel, i) => A[m][nivel].splice(i, 1)[0];
  const bonus = (m, b) => { b.titulo = "⭐ Bônus: " + b.titulo.replace(/^\S+\s(?=[A-ZÁÉÍÓÚ])/u, x => /[a-zà-ú]/i.test(x) ? x : ""); b.titulo = b.titulo.replace(/: (.)/u, (x, c) => ": " + c.toUpperCase()); delete b.maisTempo; A[m].bonus = [b]; };
  const M = (titulo, app, botoes, texto, itens, explicacao) => ({ tipo: "mensagens", titulo, app, enunciado: "<p>" + texto + "</p>", botoes: botoes.map(([id, rot]) => ({ id, rot })), itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), explicacao });
  const C = (titulo, texto, cats, itens, explicacao) => ({ tipo: "classificar", titulo, enunciado: "<p>" + texto + "</p>", categorias: cats.map(([id, rot, ic, desc]) => ({ id, rot, ic, desc })), itens: itens.map(([t, ic, c]) => ({ t, ic, c })), explicacao });
  const L = (titulo, texto, pares, explicacao) => ({ tipo: "ligar", titulo, enunciado: "<p>" + texto + "</p>", pares: pares.map(([a, b]) => ({ a, b })), explicacao });
  const O = (titulo, texto, itens, dica, explicacao) => ({ tipo: "ordenar", titulo, enunciado: "<p>" + texto + "</p>", itens, dicas: [dica], explicacao });
  const S = (titulo, texto, ops, dica, explicacao) => ({ tipo: "sinais", titulo, enunciado: "<p>" + texto + "</p>", opcoes: ops.map(([t, x]) => x === true ? { t, certo: true } : { t, certo: false, why: x }), dicas: [dica], explicacao });
  const T = (titulo, texto, colunas, linhas, dica, explicacao) => ({ tipo: "tabela", titulo, enunciado: "<p>" + texto + "</p>", colunas, linhas: linhas.map(([t, op, r]) => [t, op ? { op, r } : { r }]), dicas: [dica], explicacao });
  const CA = (titulo, tam, pares, explicacao) => ({ tipo: "caca", titulo, tam, palavras: pares.map(x => x[0]), pistas: pares.map(x => x[1]), explicacao });
  const ME = (titulo, pares, explicacao) => ({ tipo: "memoria", titulo, porRodada: 3, pares: pares.map(([a, b]) => ({ a, b })), explicacao });
  const de = (m, x) => Object.assign(x, { de: m });
  /* M1 · direitos autorais */
  bonus("m1", tira("m1", "turbo", 1)); { const comp = tira("m1", "turbo", 0); tira("m1", "desafio", 1); A.m1.desafio.push(comp,   // o crédito em ordem já está no Básico
    T("O que falta neste crédito?", "Um crédito completo tem <strong>autor · site · licença</strong>. Descubra o que falta.", ["Crédito", "Falta"], [["Foto: Maria Souza · CC BY", ["o autor", "o site", "a licença", "nada"], "o site"], ["Foto: Banco de Imagens Livres · CC BY", ["o autor", "o site", "a licença", "nada"], "o autor"], ["Foto: João Reis · Banco de Imagens Livres · CC BY", ["o autor", "o site", "a licença", "nada"], "nada"], ["Foto: Lia Prado · Banco de Imagens Livres", ["o autor", "o site", "a licença", "nada"], "a licença"]], "Procure as três partes, uma por uma.", "Autor, site e licença: com as três partes, qualquer pessoa encontra a obra e sabe como pode usar.")); }
  A.m1.turbo.push(T("🔢 Já é domínio público?", "No Brasil, a obra fica livre <strong>70 anos depois da morte</strong> do autor. <strong>Some</strong> 70 ao ano da morte (autores inventados). Estamos em 2027.", ["Autor", "Resposta"], [["Morreu em 1940: em que ano completa 70 anos?", null, "2010"], ["Morreu em 1940: a obra já é livre em 2027?", ["sim", "não"], "sim"], ["Morreu em 1980: em que ano completa 70 anos?", null, "2050"], ["Está vivo: a obra é livre?", ["sim", "não"], "não"]], "1940 + 70. Depois, compare com 2027.", "1940 + 70 = 2010: já passou, é livre · 1980 + 70 = 2050: ainda não · autor vivo: só com autorização ou licença."),
  M("Plágio, citação ou inspiração?", "📚 Trabalhos da turma", [["P", "🚫 Plágio"], ["C", "✅ Citou certo"], ["I", "💡 Inspirou-se"]], "<strong>Citar</strong> é usar a ideia ou a frase de alguém e dizer de quem é. <strong>Inspirar-se</strong> é ver uma obra e criar outra, nova. O que cada um fez?", [["Copiou três frases e trocou só duas palavras, sem dizer de onde tirou.", "P", "Trocar palavras não muda o autor."], ["Escreveu uma frase entre aspas, com o nome do autor e o site.", "C", "Mostrou de quem é."], ["Resumiu as ideias de dois sites com as próprias palavras e escreveu os sites no fim.", "C", "Palavras próprias e fontes."], ["Viu um cartaz bonito e fez outro, com desenho e frase novos.", "I", "A ideia inspirou; a obra é nova."], ["Pediu um texto pronto à IA e entregou como se fosse seu.", "P", "Não foi você quem escreveu."]], "Copiar escondido é plágio. Mostrar a fonte é citar. Criar algo novo é inspiração."),
  S("O tema da feira (com a Tecnologia e sociedade do 3º bimestre 🔁)", "A equipe usa IA e imagens num cartaz. Marque as atitudes <strong>honestas</strong>.", [["Escrever “imagem criada com IA” embaixo da figura", true], ["Conferir numa fonte o que o chatbot respondeu", true], ["Pôr o crédito da foto CC BY", true], ["Dizer que a equipe desenhou o que a IA fez", "É dizer que é seu algo que não é."], ["Usar a foto com © porque é só para a escola", "Obra com © precisa de autorização."]], "Quem fez? De onde veio? Foi avisado?", "Crédito, conferência e aviso: assim o trabalho é honesto."));

  /* M2 · direito de imagem */
  bonus("m2", tira("m2", "turbo", 0)); { const pedir = tira("m2", "turbo", 0); tira("m2", "desafio", 1); A.m2.desafio.push(pedir,   // a ordem do que fazer já está no Básico
    M("Entre amigos ou oficial?", "📸 Quem precisa autorizar?", [["C", "🙋 O próprio colega"], ["R", "👨‍👩‍👧 Pais ou responsáveis"]], "Todos têm 14 anos. Quem autoriza em cada caso?", [["Foto no grupo de amigos, só com os quatro da foto", "C", "Entre colegas, pergunte a cada um."], ["Foto na página oficial da escola", "R", "Publicação oficial com menor de idade."], ["Vídeo inscrito num concurso da cidade", "R", "Concurso é público e oficial."], ["Foto do time na propaganda de uma loja", "R", "Propaganda: só com os responsáveis."], ["Foto da colega no grupo dos cinco amigos da sala", "C", "Entre colegas, pergunte a quem aparece."]], "Quanto mais gente vai ver, mais formal é a autorização.")); }
  A.m2.turbo.push(T("🔢 Todos autorizaram?", "A foto da turma tem <strong>28 alunos</strong>. Para o site da escola, <strong>21</strong> famílias autorizaram, <strong>4</strong> disseram não e as outras não responderam. <strong>Some</strong> e <strong>subtraia</strong>.", ["Pergunta", "Resposta"], [["Quantas não responderam?", null, "3"], ["Quantos alunos ainda NÃO podem aparecer?", null, "7"], ["A escola pode publicar a foto com os 28?", ["sim", "não"], "não"], ["Se as que não responderam disserem sim, quantos podem aparecer?", null, "24"]], "Silêncio não é autorização.", "28 − 21 − 4 = 3 · 4 + 3 = 7 · não pode · 21 + 3 = 24. Quem não autorizou fica fora da imagem."),
  O("O print que se espalhou", "A conversa da Duda foi publicada em outro grupo. Coloque em ordem o que ela faz.", ["Guardar o print e anotar quem postou", "Contar para a mãe ou para a coordenação", "Pedir para apagarem a publicação", "Denunciar na plataforma, se não apagarem"], "A prova primeiro: a publicação pode sumir.", "Guardar → contar → pedir → denunciar. Funciona para foto, vídeo, áudio e conversa."),
  M("De quem é o direito? (com a Missão 1 🔁)", "⚖️ Autor ou pessoa da foto?", [["A", "©️ Direito autoral"], ["I", "📸 Direito de imagem"], ["D", "🔁 Os dois"]], "O autor é quem <strong>fez</strong> a foto; a imagem é de quem <strong>aparece</strong> nela. Que direito foi desrespeitado?", [["Usar o desenho de um artista sem dar o crédito", "A", "Faltou respeitar quem criou."], ["Postar o vídeo de um colega sem ele saber", "I", "Faltou respeitar quem aparece."], ["Pegar no site de um fotógrafo o retrato de uma menina e pôr num cartaz", "D", "O fotógrafo criou, e a menina aparece."], ["Copiar a letra de uma música e dizer que é sua", "A", "É plágio."], ["Publicar o áudio de uma colega", "I", "A voz também é imagem."]], "Quem fez e quem aparece podem ser pessoas diferentes: respeite as duas."));

  /* M3 · verdade ou fake */
  bonus("m3", tira("m3", "turbo", 1)); A.m3.turbo = []; tira("m3", "desafio", 1);   // os 3 passos já estão no Básico
  A.m3.desafio.push(T("🔎 O que a leitura lateral mostrou?", "Você abriu outras abas. O que cada achado quer dizer?", ["O que você achou", "Então…"], [["A mesma foto num site de 2016", ["está fora de contexto", "é verdade", "é sátira"], "está fora de contexto"], ["O site se apresenta como “o jornal mais engraçado do Pará”", ["está fora de contexto", "é verdade", "é sátira"], "é sátira"], ["O órgão oficial e três jornais confirmam, com a mesma data", ["está fora de contexto", "é verdade", "foi editado"], "é verdade"], ["O vídeo inteiro mostra que a pessoa disse o contrário", ["é sátira", "é verdade", "foi editado"], "foi editado"]], "Volte à tabela dos tipos de conteúdo enganoso.", "Outra data: fora de contexto. Site de humor: sátira. Várias fontes: verdade. Vídeo inteiro diferente: editado."),
  M("Verdade, confiança ou importância?", "🧭 Três perguntas do checador", [["V", "✅ Veracidade"], ["C", "🤝 Credibilidade"], ["R", "📌 Relevância"]], "O que cada pergunta avalia?", [["“Isso aconteceu mesmo?”", "V", "É verdade?"], ["“Quem publicou costuma acertar?”", "C", "Dá para confiar?"], ["“Isso ajuda no meu trabalho sobre água?”", "R", "Importa para o que eu preciso?"], ["“O autor é um médico ou alguém sem nome?”", "C", "Fala de quem publicou."], ["“O texto é verdadeiro, mas fala de outro país. Serve?”", "R", "Verdade, mas talvez não sirva."]], "Uma notícia pode ser verdadeira e, mesmo assim, não servir para o seu trabalho."));
  A.m3.turbo.push(T("🔢 A velocidade do boato", "Numa turma de <strong>30 alunos</strong>, um boato dobra a cada <strong>10 minutos</strong>: 1, 2, 4, 8… <strong>Multiplique</strong> por 2.", ["Pergunta", "Resposta"], [["Quantos sabem depois de 30 minutos?", null, "8"], ["E depois de 40 minutos?", null, "16"], ["Em quantos minutos todos os 30 podem saber?", null, "50"], ["Se os 2 primeiros não repassarem, quantos ficam sabendo?", null, "2"]], "A cada 10 minutos, o dobro: aos 10 são 2, aos 20 são 4.", "0 min: 1 · 10: 2 · 20: 4 · 30: 8 · 40: 16 · 50: 32, já é a turma toda. A sua pausa, no começo, vale por todos."),
  O("Investigação completa", "Chegou uma foto com a frase “Isto aconteceu hoje na nossa cidade”. Primeiro investigue a foto; depois, a notícia. Coloque em ordem.", ["Parar e não repassar", "Fazer a busca reversa da foto", "Ver em que data e lugar ela apareceu primeiro", "Procurar a notícia em jornais e no site oficial", "Decidir e avisar quem mandou"], "A foto primeiro; depois, a notícia sobre ela.", "Parar → foto → origem → outras fontes → decidir. São os 3 passos, com a busca reversa no meio."),
  S("Checar com respeito (com as Missões 1 e 2 🔁)", "Marque o que é <strong>verdade</strong>.", [["Quem fez uma foto verdadeira continua sendo o autor dela", true], ["Uma foto fora de contexto pode expor quem aparece", true], ["Citar a fonte original ajuda os outros a conferir", true], ["Posso repassar um boato sobre um colega se escrever “será?”", "Espalha e expõe do mesmo jeito."], ["Print de site é sempre prova de que é verdade", "O print pode ter sido editado."]], "Junte autor, imagem e fonte.", "Mentira também machuca pessoas de verdade: checar é uma forma de respeito."));

  /* M4 · deepfakes */
  bonus("m4", ME("memória da IA", [["Deepfake", "Falso, feito com IA, que imita alguém"], ["IA generativa", "Cria texto, imagem, voz e vídeo"], ["Sincronia", "Boca e fala juntas"], ["Vítima", "Quem sofre o dano"], ["TSE", "Proíbe deepfake na propaganda eleitoral"], ["Checar a fonte", "Vale mais que procurar sinais"]], "O sinal pode não aparecer: a fonte é que decide."));
  { const comp = tira("m4", "turbo", 0); tira("m4", "turbo", 0); tira("m4", "desafio", 1); A.m4.desafio.push(comp,   // os sinais já estão na Mão na massa
    M("Uso certo da IA?", "🤖 O que cada um criou", [["C", "✅ Pode"], ["A", "✋ Pode, se avisar"], ["N", "🚫 Não pode"]], "Pense: imita uma pessoa real? Avisou que é IA? Pode ou não pode?", [["Uma paisagem com o aviso “criada com IA”", "C", "Inventada e avisada."], ["Um dragão para a capa, sem dizer que é IA", "A", "Falta só o aviso."], ["A voz da diretora dizendo que não tem aula", "N", "Imita uma pessoa real para enganar."], ["O rosto de um colega num vídeo de dança", "N", "É deepfake: desrespeita a imagem dele."], ["Um logotipo da equipe, com a legenda “feito com IA”", "C", "Honesto com quem vê."]], "Inventar pode, avisando. Imitar alguém para enganar ou zombar, nunca.")); }
  A.m4.turbo.push(T("🕵️ Real, falso ou não dá para saber?", "Só os sinais não bastam. Junte o que se vê com o que a <strong>fonte</strong> diz.", ["O caso", "Conclusão"], [["Boca fora de sincronia, e a pessoa famosa disse que é falso", ["é falso", "é real", "ainda não sei"], "é falso"], ["Nenhum sinal estranho, e nenhum site fala do assunto", ["é falso", "é real", "ainda não sei"], "ainda não sei"], ["O canal oficial publicou, e os jornais mostram o mesmo vídeo", ["é falso", "é real", "ainda não sei"], "é real"], ["Imagem perfeita, mas a agência de checagem provou a montagem", ["é falso", "é real", "ainda não sei"], "é falso"]], "Sinal ajuda; fonte decide.", "Sem fonte, a resposta certa é “ainda não sei”. E quem não sabe não repassa."),
  T("🔢 O golpe do famoso", "Um vídeo falso chega a <strong>20.000 pessoas</strong>. <strong>1 em cada 100</strong> clica, e <strong>metade</strong> de quem clica paga <strong>10 reais</strong> de “frete”.", ["Pergunta", "Resposta"], [["Quantas pessoas clicam?", null, "200"], ["Quantas pagam?", null, "100"], ["Quantos reais o golpista ganha?", null, "1000"]], "20.000 ÷ 100, depois ÷ 2, depois × 10.", "20.000 ÷ 100 = 200 · 200 ÷ 2 = 100 · 100 × 10 = 1000 reais, com um vídeo só. É por isso que há tantos."),
  S("Um deepfake na turma (com as Missões 2 e 3 🔁)", "Circula um vídeo falso de um colega. Marque o que <strong>ajuda</strong>.", [["Guardar o link e o print", true], ["Mandar uma mensagem de apoio a ele", true], ["Avisar a coordenação", true], ["Denunciar na plataforma", true], ["Repassar dizendo “olha que falso”", "Mais gente vê, e ele sofre mais."], ["Fazer outro deepfake de quem criou", "Dois erros, duas vítimas."]], "Provas, apoio, adulto e denúncia.", "Quem vê também decide: parar em você ajuda o colega."));

  /* M5 · planejar */
  bonus("m5", CA("caça-palavras do plano", 11, [["TEMA", "Sobre o que é o guia"], ["PUBLICO", "Para quem é (sem acento)"], ["TAREFA", "Parte pequena, com um responsável"], ["CRONOGRAMA", "O que fica pronto em cada data"], ["DECOMPOR", "Dividir o grande em partes menores"]], "Tema, público, tarefa, cronograma e decompor."));
  tira("m5", "turbo", 0); { const regras = tira("m5", "turbo", 0); tira("m5", "desafio", 1); A.m5.desafio.push(regras,   // o cronograma aparecia duas vezes
    C("Decomponha o guia de senhas", "Separe as tarefas pequenas pelo responsável.", [["P", "Ana pesquisa", "🔎", "informação"], ["E", "Leo escreve", "✍️", "texto"], ["D", "Bia desenha", "🎨", "visual"], ["A", "Caio apresenta", "🎤", "fala"]], [["Achar no site oficial o que é senha forte", "🌐", "P"], ["Fazer frases curtas para o 6º ano", "📝", "E"], ["Criar o desenho do cadeado", "🔒", "D"], ["Treinar a fala com o relógio", "⏱️", "A"], ["Anotar de onde veio cada informação", "📚", "P"], ["Escolher cores e tamanho da letra", "🖍️", "D"]], "Um guia inteiro assusta; seis tarefas pequenas, não. Isso é decompor.")); }
  A.m5.turbo.push(T("🔢 Cabe no tempo?", "São <strong>2 aulas de 50 minutos</strong>. Tarefas: plano <strong>15</strong> · pesquisa <strong>20</strong> · texto <strong>20</strong> · desenhos <strong>25</strong> · ensaio <strong>10</strong> · apresentação <strong>10</strong>.", ["Pergunta", "Minutos"], [["Quanto tempo a equipe tem?", null, "100"], ["Quanto as tarefas somam?", null, "100"], ["Texto e desenhos ao mesmo tempo levam 25. Quanto sobra?", null, "20"], ["A pesquisa atrasou 15 minutos. Ainda sobra quanto?", null, "5"]], "Fazer duas tarefas juntas: conta só a mais demorada.", "2 × 50 = 100 · a soma dá 100 · 20 + 25 viram 25, e sobram 20 · 20 − 15 = 5. Dividir bem cria uma folga para o imprevisto."),
  O("O que depende do quê?", "Uma tarefa só começa quando a de antes termina. Coloque em ordem.", ["Escolher o tema e o público", "Pesquisar nas fontes", "Escrever os textos curtos", "Montar os slides com imagens e créditos", "Ensaiar a apresentação"], "Dá para ensaiar sem slide? E escrever sem pesquisar?", "Tema → pesquisa → texto → slides → ensaio. Saber o que depende do quê evita gente parada."),
  M("Pode entrar no guia? (com as Missões 1, 2 e 3 🔁)", "📋 Revisão do guia para o 6º ano", [["S", "✅ Entra"], ["C", "🔧 Entra, com conserto"], ["N", "🚫 Fica fora"]], "Use o que você estudou no bimestre.", [["Foto CC BY sem o nome do autor", "C", "Falta o crédito: ponha e pronto."], ["Print da conversa particular de uma colega", "N", "Ninguém autorizou."], ["Dica tirada do site oficial, com a fonte escrita", "S", "Fonte original e citada."], ["“Dizem que senha com nome é ótima”", "N", "Sem fonte, e está errado."], ["Desenho da Bia, que é da equipe", "S", "Obra própria."]], "Crédito, autorização e fonte: o guia ensina também pelo exemplo."));

  /* M6 · apresentar */
  bonus("m6", ME("memória da apresentação", [["Rubrica", "Lista do que se avalia"], ["Critério", "O que é observado"], ["Slide", "Cada página da apresentação"], ["Feedback", "Algo bom e uma sugestão"], ["Clareza", "O 6º ano entenderia?"], ["Créditos", "De onde vieram as imagens"]], "Quem conhece a rubrica sabe o que melhorar antes de apresentar."));
  tira("m6", "desafio", 1); { const ordem = tira("m6", "turbo", 0), fb = tira("m6", "turbo", 0); A.m6.desafio.push(ordem, fb); }   // os critérios já estão no Básico
  A.m6.turbo.push(T("✂️ Enxugue o slide", "O slide do 6º ano precisa de pouco texto. Escolha a melhor versão.", ["Texto grande demais", "No slide"], [["“É muito importante que as pessoas usem senhas que sejam compridas, porque são difíceis de adivinhar.”", ["“Senha comprida protege mais.”", "“Senhas são muito importantes para as pessoas.”"], "“Senha comprida protege mais.”"], ["“Nunca, em nenhuma situação, devemos informar a alguém o código que chega.”", ["“O código chega ao celular.”", "“Código: só seu, sempre.”"], "“Código: só seu, sempre.”"], ["“Quando terminamos de usar o computador da escola, é preciso sair da conta.”", ["“Terminou? Saia da conta.”", "“Use o computador da escola.”"], "“Terminou? Saia da conta.”"]], "A frase curta ainda diz o que fazer?", "Cortar palavras, e não a ideia. O resto você explica falando."),
  T("🔢 A nota da rubrica", "Cada critério vale de 0 a 2. A equipe tirou: <strong>conteúdo 2 · clareza 1 · criatividade 2 · créditos 0 · equipe 2</strong>. <strong>Some</strong>.", ["Pergunta", "Resposta"], [["Total de pontos", null, "7"], ["Com 5 critérios, qual é o máximo?", null, "10"], ["Pondo todos os créditos, o total vai para…", null, "9"], ["Que critério ainda dá para melhorar depois disso?", ["conteúdo", "clareza", "equipe"], "clareza"]], "5 × 2 é o máximo.", "2 + 1 + 2 + 0 + 2 = 7 · 5 × 2 = 10 · 7 + 2 = 9 · falta 1 em clareza. Escrever os créditos leva um minuto e vale 2 pontos."),
  S("As perguntas da plateia (com as Missões 3, 4 e 5 🔁)", "O 6º ano perguntou. Marque as respostas <strong>certas</strong>.", [["“Para saber se é verdade, pesquise em outros sites.”", true], ["“Um vídeo perfeito também pode ser falso.”", true], ["“Não sei, mas vou procurar e te conto.”", true], ["“Se o famoso está no vídeo, pode clicar.”", "Pode ser deepfake usado em golpe."], ["“Todo mundo sabe disso, próxima!”", "Desrespeita quem perguntou."]], "Resposta honesta vale mais que resposta inventada.", "Dizer “não sei, vou procurar” também é responder bem."));

  /* M7 · quem ganha com a mentira */
  bonus("m7", tira("m7", "turbo", 1)); A.m7.turbo = []; tira("m7", "desafio", 1);   // os títulos já estão no Básico
  A.m7.desafio.push(T("📰 Conserte o título", "Troque o caça-cliques por um título que <strong>conta o fato</strong>.", ["Caça-cliques", "Título honesto"], [["“Você não vai acreditar no que abriu na praça!”", ["“Biblioteca nova abre na praça sábado”", "“A novidade da praça que todos comentam”"], "“Biblioteca nova abre na praça sábado”"], ["“Esta bebida está acabando com a sua saúde!”", ["“O perigo que mora na sua cozinha”", "“Refrigerante todo dia faz mal, diz estudo”"], "“Refrigerante todo dia faz mal, diz estudo”"], ["“O que o time fez no fim vai te chocar”", ["“Time vira o jogo no fim e ganha por 3 a 2”", "“Um final que ninguém esperava”"], "“Time vira o jogo no fim e ganha por 3 a 2”"]], "Depois de ler o título, você já sabe o que aconteceu?", "O título honesto conta; o caça-cliques esconde."),
  M("Que emoção ele aperta?", "🎯 Por que dá vontade de repassar?", [["R", "😡 Raiva"], ["M", "😨 Medo"], ["C", "😲 Curiosidade"]], "Quem quer espalhar um boato mexe com uma emoção. Qual emoção cada mensagem tenta provocar?", [["“Olhem o absurdo que fizeram com os animais!”", "R", "Quer que você se irrite."], ["“Cuidado! O seu celular vai ser bloqueado amanhã!”", "M", "Assusta, e muitas vezes é falso."], ["“O segredo que ninguém te conta…”", "C", "Esconde para você clicar."], ["“Atenção: ladrões vão passar na sua rua hoje à noite!”", "M", "Assusta para você repassar sem checar."], ["“Adivinhe quem apareceu na festa!”", "C", "Quer o seu clique."]], "Sentiu forte? Pare. É a hora da pergunta de ouro."));
  A.m7.turbo.push(T("🔢 Quanto vale a sua atenção?", "Um site inventado ganha <strong>2 reais a cada 1.000 cliques</strong>. <strong>Divida</strong> e <strong>multiplique</strong>.", ["Pergunta", "Reais"], [["Uma mentira teve 50.000 cliques. Quanto o site ganhou?", null, "100"], ["A correção teve 5.000 cliques. Quanto rendeu?", null, "10"], ["Quantos reais a mentira rendeu a mais?", null, "90"], ["10 mentiras de 50.000 cliques rendem…", null, "1000"]], "50.000 ÷ 1.000 = 50, e depois × 2.", "50 × 2 = 100 · 5 × 2 = 10 · 100 − 10 = 90 · 10 × 100 = 1000. A mentira chama mais cliques; sem clique, ela não rende nada."),
  L("Quem ganha e quem perde?", "Ligue a história a quem <strong>perde</strong> com ela.", [["Perfil falso com apelidos ofensivos", "O colega humilhado"], ["Chá “milagroso” no lugar do remédio", "Quem está doente"], ["Montagem na véspera da eleição", "Os eleitores enganados"], ["Boato de que a loja vende produto estragado", "O dono e os empregados da loja"]], "Quase sempre alguém ganha, e alguém paga a conta."),
  M("Siga o motivo (com as Missões 3 e 4 🔁)", "🔎 Casos da semana", [["D", "💰 Dinheiro"], ["P", "🗳️ Política"], ["O", "😠 Ódio"], ["E", "🤷 Engano"]], "Descubra o motivo mais provável.", [["Deepfake de um cantor vendendo um remédio por link", "D", "Quer vender um produto falso."], ["Vídeo cortado para um candidato parecer dizer o contrário", "P", "Quer mudar o voto."], ["Foto de 2016, repassada pelo avô como se fosse de hoje", "E", "Ele acreditou: explique com carinho."], ["Montagem que zomba da religião de um grupo", "O", "Quer humilhar."], ["“Clique antes que apaguem”, num site cheio de propaganda", "D", "Cada clique rende."]], "O tipo diz <strong>como</strong> enganaram; o motivo diz <strong>por quê</strong>."));

  /* M8 · portfólio */
  bonus("m8", tira("m8", "turbo", 0)); { const entra = tira("m8", "turbo", 0); tira("m8", "desafio", 1); A.m8.desafio.push(entra,   // a boa descrição já está na 1ª tarefa
    T("📁 Um nome que se acha", "Nome bom: <strong>ano · tipo · assunto</strong>. Escolha o melhor para cada trabalho.", ["Trabalho", "Nome do arquivo"], [["Guia de senhas, feito em 2027", ["2027-guia-senhas", "guia novo final", "2027"], "2027-guia-senhas"], ["Vídeo sobre reciclagem, do 7º ano, em 2025", ["video7", "2025-video-reciclagem", "meu video legal"], "2025-video-reciclagem"], ["Programa do grafo da escola, de 2027", ["programa(3)", "grafo", "2027-programa-grafo-escola"], "2027-programa-grafo-escola"]], "Daqui a 3 anos, você saberia o que é só pelo nome?", "Com o ano no começo, os arquivos ficam em ordem sozinhos.")); }
  A.m8.turbo.push({ id: "m8-sim-portfolio", tipo: "sim_pc", titulo: "🗂️ Simulador: monte a pasta do portfólio", enunciado: "<p>No <strong>computador de mentira</strong>, crie a pasta do portfólio, guarde os bons trabalhos e deixe de fora o que tem dado pessoal. O <strong>Bit</strong> confere cada passo.</p>",
    abertas: ["exp"], inicioPasta: "Documentos", pastas: { "Documentos": [{ nome: "2027-guia-senhas", ext: "pptx", kb: 4200 }, { nome: "trabalho", ext: "docx", kb: 900 }, { nome: "2025-video-reciclagem", ext: "mp4", kb: 58000 }, { nome: "foto-da-identidade", ext: "jpg", kb: 2100, figura: "🪪" }] },
    passos: [{ faca: "Clique com o <b>botão direito</b> na parte branca e escolha <b>Novo › Pasta</b>.", ok: "criar:pasta:Documentos", dica: "Botão direito embaixo dos arquivos, onde está vazio." },
      { faca: "Dê o nome <b>portfolio</b> (sem acento) e aperte <b>Enter</b>.", ok: "/^renomear:pasta:.*>portfolio$/", dica: "Nome não está selecionado? Botão direito na Nova pasta › Renomear." },
      { faca: "<b>Arraste</b> o <b>2027-guia-senhas</b> para a pasta <b>portfolio</b>.", ok: ["mover:arq:2027-guia-senhas*>portfolio", { estado: "pastaTem", pasta: "portfolio", item: "2027-guia-senhas" }], onde: "arq:2027-guia-senhas", dica: "A pasta portfolio sumiu? Toque em ↺ Recomeçar.", erros: { "mover:arq:foto-da-identidade*": "Documento tem dado pessoal: não entra no portfólio. Abra a pasta portfolio e arraste a foto de volta para Documentos, na lista da esquerda." } },
      { faca: "Arraste também o <b>2025-video-reciclagem</b>.", ok: ["mover:arq:2025-video-reciclagem*>portfolio", { estado: "pastaTem", pasta: "portfolio", item: "2025-video-reciclagem" }], onde: "arq:2025-video-reciclagem", dica: "A pasta portfolio sumiu? Toque em ↺ Recomeçar.", erros: { "mover:arq:foto-da-identidade*": "Documento tem dado pessoal: não entra no portfólio. Abra a pasta portfolio e arraste a foto de volta para Documentos, na lista da esquerda." } },
      { faca: "Este <b>trabalho</b> é o texto sobre o grafo da escola, mas o nome não diz nada. <b>Botão direito</b> › <b>Renomear</b> e escreva <b>2027-texto-grafo-escola</b>.", ok: "/^renomear:arq:trabalho(\\.docx)?>2027-texto-grafo-escola(\\.docx)?$/", onde: "arq:trabalho", demo: [["renomear", "arq:trabalho", "2027-texto-grafo-escola"]], dica: "Escreva com os tracinhos, sem espaços." }],
    fimMsg: "Portfólio organizado! Lembre: foto de documento é dado pessoal e não entra.", explicacao: "Pasta própria, nomes com ano e assunto, só os bons trabalhos e nada de dado pessoal." },
  T("✏️ Conte o que aprendeu", "A descrição diz o que é, quando fez e o que <strong>aprendeu</strong>. Que frase completa melhor?", ["Trabalho", "Aprendi a…"], [["Programa do grafo da escola", ["“usar vértices e arestas para achar o caminho mais curto.”", "“fazer um trabalho muito bonito.”"], "“usar vértices e arestas para achar o caminho mais curto.”"], ["Podcast sobre equidade digital", ["“ganhar nota boa em Informática.”", "“explicar por que o acesso não é igual para todos.”"], "“explicar por que o acesso não é igual para todos.”"], ["Checagem de uma notícia falsa", ["“abrir outras abas antes de acreditar.”", "“que a internet é grande.”"], "“abrir outras abas antes de acreditar.”"]], "Procure a frase que mostra uma habilidade.", "Nota e “ficou bonito” não mostram o que você sabe fazer. A habilidade, sim."),
  S("O portfólio honesto (com as Missões 1, 2 e 6 🔁)", "Marque o que está <strong>certo</strong>.", [["Escrever quem fez parte da equipe, só com o primeiro nome", true], ["Dizer que uma imagem foi criada com IA", true], ["Pôr a licença CC BY nos seus desenhos", true], ["Colocar como seu um slide que o colega fez", "É plágio, mesmo dentro da equipe."], ["Pôr a foto da turma sem perguntar", "Cada um decide sobre a própria imagem."]], "Autor, imagem e equipe.", "O portfólio mostra o que você sabe e como você trabalha com os outros."));

  /* Revisão */
  A.rv.desafio.push(de("m1", T("Desafio M1: posso usar?", "Escolha.", ["Obra", "Posso usar?"], [["Foto CC BY", ["livremente", "com crédito", "só com autorização"], "com crédito"], ["Desenho com ©", ["livremente", "com crédito", "só com autorização"], "só com autorização"], ["Livro em domínio público", ["livremente", "com crédito", "só com autorização"], "livremente"]], "Símbolo ©, licença ou domínio público?", "CC BY: com crédito. ©: com autorização. Domínio público: livre.")),
    de("m3", L("Desafio M3: que tipo é?", "Ligue o caso ao tipo de conteúdo enganoso.", [["Foto antiga postada como de hoje", "Fora de contexto"], ["Vídeo cortado no meio da frase", "Editado"], ["Notícia inventada, sem fonte", "Falso"], ["Piada repassada como verdade", "Sátira"]], "Contexto, corte, invenção ou humor.")),
    de("m5", C("Desafio M5: que parte do plano?", "Separe as decisões da equipe.", [["P", "Público", "👥", "para quem"], ["F", "Formato", "🖼️", "como vai ser"], ["C", "Cronograma", "📅", "quando"]], [["Alunos do 6º ano", "🧒", "P"], ["Cinco slides com desenhos", "📊", "F"], ["Aula 1: plano. Aula 2: apresentação", "🗓️", "C"]], "Para quem, como e quando.")));
  poe("rv", "turbo", 0, de("m2", O("Turbo M2: a imagem foi exposta", "Coloque em ordem.", ["Guardar prints e links", "Contar para um adulto", "Pedir para retirar", "Denunciar na plataforma"], "As provas vêm primeiro.", "Guardar → contar → pedir → denunciar.")),
    de("m4", S("Turbo M4: deepfake", "Marque o que é <strong>verdade</strong>.", [["Pode não ter nenhum sinal", true], ["Deepfake de colega é cyberbullying", true], ["Se a imagem é boa, é real", "Só a fonte confirma."], ["É permitido na propaganda eleitoral", "O TSE proíbe."]], "Sinal ajuda, fonte decide.", "Cheque a fonte e respeite a imagem dos outros.")),
    de("m6", M("Turbo M6: que critério é?", "📏 Rubrica do guia", [["C", "✅ Conteúdo"], ["L", "💬 Clareza"], ["K", "📚 Créditos"]], "Escolha o critério.", [["“O 6º ano não entendeu a palavra.”", "L", "Precisa ser simples."], ["“Uma informação estava errada.”", "C", "As informações precisam estar certas."], ["“De quem é esta foto?”", "K", "Faltou o crédito."]], "Conteúdo, clareza e créditos.")),
    de("m7", M("Turbo M7: qual é o motivo?", "💰 Quem ganha?", [["D", "💰 Dinheiro"], ["H", "😂 Humor"], ["E", "🤷 Engano"]], "Descubra.", [["Site cheio de propaganda, com título chocante", "D", "Cada clique rende."], ["Página de piadas sobre futebol", "H", "Quer fazer rir."], ["A vizinha repassou, achando que ajudava", "E", "Ninguém ganhou."]], "Quem ganha se eu acreditar?")),
    de("m8", S("Turbo M8: entra no portfólio?", "Marque o que entra.", [["O guia de senhas, com descrição", true], ["Os créditos das imagens", true], ["O número do meu documento", "É dado pessoal."], ["Todos os rascunhos", "Só os melhores trabalhos."]], "Melhores trabalhos, com crédito.", "De 3 a 5 trabalhos, descritos, com crédito e sem dado pessoal.")));

  /* Onde eu uso isso?: situações novas no lugar das que repetiam a Mão na massa */
  A.m2.aplicar[0] = M("🛠️ Na vida real: pode publicar?", "📸 Depois da festa junina", [["S", "✅ Pode"], ["P", "🙋 Pergunte antes"], ["N", "❌ Não pode"]], "O que fazer com cada arquivo do seu celular?", [["A foto da fogueira, sem ninguém", "S", "Não aparece nenhuma pessoa."], ["A foto da quadrilha, com seis colegas", "P", "Cada um decide sobre a sua imagem."], ["O vídeo do tombo da Lia, que pediu para apagar", "N", "Ela já disse não."], ["A sua selfie com o chapéu de palha", "S", "A imagem é sua. Confira o que aparece no fundo."], ["O áudio do amigo contando um segredo, que ele pediu para não mostrar", "N", "A voz é dele, e era particular."]], "Ninguém aparece ou só você: pode. Tem gente: pergunte. Disse não: não.");
  A.m3.aplicar[0] = M("🛠️ Na vida real: que tipo de conteúdo enganoso?", "📲 O grupo do bairro", [["F", "❌ Falso"], ["C", "🕰️ Fora de contexto"], ["E", "✂️ Editado"], ["S", "😂 Sátira"]], "Descubra o que cada mensagem é.", [["Foto de uma ponte caída em outro estado, com a frase “foi aqui, ontem”", "C", "A foto é real; o lugar e a data, não."], ["“Beber água quente cura todas as doenças”, sem nenhuma fonte", "F", "Inventado, e pode fazer mal."], ["Print do site de piadas: “Cidade troca os ônibus por canoas”", "S", "Humor repassado como verdade."], ["Fala do prefeito cortada antes do “não”", "E", "O corte mudou o sentido."]], "Pergunte: é invenção, é antigo, foi cortado ou é piada?");
  A.m7.aplicar[0] = M("🛠️ Na vida real: qual é o motivo?", "📩 As mensagens da semana", [["D", "💰 Dinheiro"], ["P", "🗳️ Política"], ["O", "😠 Ódio"], ["H", "😂 Humor"], ["E", "🤷 Engano"]], "Quem ganha com cada uma?", [["“Pílula que emagrece dormindo: só 89 reais!”", "D", "Vende um produto falso."], ["Áudio falso contra um candidato, na semana do voto", "P", "Quer mudar a eleição."], ["Página criada só para xingar quem torce para outro time", "O", "Quer ofender um grupo."], ["“Gato é eleito síndico do prédio”, num site de piadas", "H", "Quer fazer rir."], ["O padrinho repassa um aviso antigo de falta de água", "E", "Achou que ajudava."]], "Dinheiro, voto, ofensa, riso ou engano: descobrir o motivo ajuda a não cair.");
  A.m8.aplicar[0] = T("🛠️ Na vida real: o portfólio da Júlia", "A Júlia vai mostrar o portfólio numa seleção de um curso. O que ela faz com cada item?", ["Item", "O que fazer"], [["O melhor vídeo, sem descrição", ["escrever a descrição", "tirar do portfólio", "deixar como está"], "escrever a descrição"], ["Um rascunho pela metade", ["escrever a descrição", "tirar do portfólio", "deixar como está"], "tirar do portfólio"], ["O guia de senhas, com descrição e créditos", ["escrever a descrição", "tirar do portfólio", "deixar como está"], "deixar como está"], ["A capa com o telefone dela", ["apagar o telefone", "aumentar o telefone", "deixar como está"], "apagar o telefone"]], "Bom, descrito, com crédito e sem dado pessoal.", "Falta descrição: escreva. Rascunho: tire. Pronto: deixe. Dado pessoal: apague.");

  /* achados dos leitores (27/12): perguntas e tarefas repetidas */
  const q9 = (m, i, p, opcoes, why) => { A[m].aplicar[1].perguntas[i] = { p, opcoes, certo: 0, why }; };
  A.m6.desafio[2].enunciado = "<p>Feedback bom: algo bom + uma sugestão, com respeito. Este feedback ajuda?</p>";
  q9("m1", 2, "Um colega diz: “Achei no buscador, então posso usar”. O que você responde?", ["“Veja a licença antes”", "“Pode, está no buscador”", "“Pode, se for pequena”"], "O buscador só mostra: a obra continua tendo <b>autor</b>.");
  q9("m2", 1, "O Caio, da história de hoje, já guardou as provas da foto postada sem autorização. E agora ele…", ["Conta para um adulto", "Responde com ofensas", "Espera todos esquecerem"], "<b>Contar para um adulto, pedir para retirar e denunciar</b>.");
  q9("m2", 2, "O colega deixou postar ontem, mas hoje pediu para tirar. Você…", ["Tira a foto do ar", "Deixa: ele já tinha deixado", "Troca só a legenda"], "A imagem é dele: ele pode <b>mudar de ideia</b>.");
  A.m4.aplicar[0].itens = [["Ela já fechou a boca, e a fala continua", "B", "Boca fora de sincronia."], ["“Mande um Pix e receba o dobro!”", "G", "Promessa fácil."], ["Os olhos ficam abertos e parados o vídeo inteiro", "P", "Piscar estranho."], ["O copo atravessa os dedos dele", "M", "Mãos e dedos deformados."], ["A fala sai toda no mesmo tom, como a do GPS", "V", "Voz robótica."]].map(([t, c, why]) => ({ de: "", t, c, why }));
  q9("m4", 1, "O vídeo tem a boca fora de sincronia. O que confirma se é falso?", ["Checar a fonte", "Contar as curtidas", "Ver em outro celular"], "O sinal dá a pista; a <b>fonte</b> confirma.");
  A.m5.desafio[1].opcoes = [["Escrever o site de onde veio a dica", true], ["Usar um nome inventado no exemplo", true], ["Fotografar a mochila da própria equipe", true], ["Mostrar o print da conversa de um aluno", "É conversa particular."], ["Pôr uma música com © no vídeo", "Precisa de autorização."]].map(([t, x]) => x === true ? { t, certo: true } : { t, certo: false, why: x });
  A.m5.aplicar[0].itens = [["Como reconhecer um golpe", "T", "Sobre o que é: tema."], ["Quem está chegando ao 6º ano", "P", "Para quem: público."], ["Um vídeo de 1 minuto", "F", "Como vai ser: formato."], ["Rui grava, Lia escreve o roteiro", "K", "Quem faz o quê: tarefas."], ["Roteiro pronto na primeira aula", "C", "Quando fica pronto: cronograma."], ["O site oficial de onde veio a dica", "N", "De onde veio: fontes."]].map(([t, c, why]) => ({ de: "", t, c, why }));
  q9("m5", 0, "“Fazer o vídeo” é uma tarefa grande demais. Como decompor?", ["Roteiro, gravação e edição, cada um com a sua", "Começo, meio e fim, tudo com a mesma pessoa", "Deixar inteira para o último dia"], "Partes pequenas, <b>cada uma com um responsável</b>.");
  q9("m6", 0, "A equipe recebeu a rubrica antes de apresentar. Para que ela serve agora?", ["Ver o que falta melhorar", "Enfeitar a capa", "Escolher quem fala menos"], "A <b>rubrica</b> mostra o que será avaliado: dá tempo de consertar.");
  q9("m6", 2, "O 6º ano não entendeu a palavra “criptografia” no slide. Qual critério falhou?", ["Clareza", "Créditos", "Equipe"], "<b>Clareza</b>: o público precisa entender.");
  q9("m8", 0, "Você fez um cartaz sobre golpes em 2027. Que nome dá ao arquivo?", ["2027-cartaz-golpes", "cartaz final 2", "imagem"], "<b>Ano, tipo e assunto</b>: daqui a 3 anos você ainda acha.");
  q9("m8", 1, "O curso quer falar com você. Onde fica o seu telefone?", ["Fora do portfólio", "Na capa, em letra grande", "No nome do arquivo"], "Dado pessoal <b>não entra</b>: um responsável passa o contato ao curso.");

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { permissoes: "Pergunte: sem essa permissão, o aplicativo ainda faz o que promete?", memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

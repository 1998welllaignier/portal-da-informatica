/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 9º ano — 2º bimestre de 2027 (Segurança)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF09CO02, EF09CO03, EF09CO04, EF09CO05.
   Padrão (19/11/2026): nada de "escreva uma frase"; formatos sempre alternados; correção automática;
   respostas sempre escritas na apostila.
   ============================================================ */
(function () {
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });
  const SEM = ' dicas: ["A resposta está no 💡 Para começar da missão: releia a tabela."]';

PORTAL.registrarAtividades("informatica-9ano-2027-2bim", {

  /* ============ MISSÃO 1 — Malwares ============ */
  m1: {
    pratica: [
      { tipo: "mensagens", titulo: "Mão na massa: o celular da Lara está estranho. Baixar ou não?",
        robo: BIT("📲 Outros pedidos", [["“Calculadora da loja oficial, com muitas avaliações” → loja oficial: pode baixar.", "loja oficial → ✅ Pode"], ["“Jogo pago, grátis num site desconhecido” → grátis demais: pode ser cavalo de Troia.", "grátis demais → 🚫 Não baixe", true]]),
        enunciado: "<p>Para cada oferta, decida. Pense: <strong>vem da loja oficial?</strong> É <strong>grátis demais</strong>? Veio de um <strong>link estranho</strong>?</p>",
        app: "📲 Downloads", botoes: [{ id: "N", rot: "🚫 Não baixe" }, { id: "S", rot: "✅ Pode baixar" }],
        itens: [{ de: "Site desconhecido", t: "Jogo pago de graça: baixe o instalador do jogo completo", c: "N", why: "Grátis demais e fora da loja oficial: isca de cavalo de Troia." },
          { de: "Loja oficial", t: "Atualização do aplicativo da escola", c: "S", why: "Atualização da loja oficial fecha falhas." },
          { de: "Número desconhecido", t: "Veja as fotos da festa: instale o app pelo link.estranho.xyz", c: "N", why: "Link estranho pedindo para instalar um app fora da loja oficial." },
          { de: "Loja oficial", t: "Antivírus com milhões de downloads e boas avaliações", c: "S" }],
        okMsg: "Você escapou das iscas! 🛡️",
        explicacao: "Só baixe da loja oficial; desconfie do grátis demais e de links estranhos." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada malware e o que ele faz",
        robo: BIT("🔗 Outro exemplo", [["“Ladrão de bicicleta” → leva a bicicleta.", "ladrão → leva"], ["Eu leio a coluna <b>O que faz</b> da tabela e ligo.", "malware → o que faz ✔", true]]),
        pares: [{ a: "🦠 Vírus", b: "Gruda em arquivos e se espalha quando são abertos" }, { a: "🐛 Worm", b: "Espalha-se sozinho pela rede" },
          { a: "🐴 Cavalo de Troia", b: "Finge ser um programa bom" }, { a: "👀 Spyware", b: "Espiona o que você digita" }, { a: "📢 Adware", b: "Enche a tela de propagandas" }],
        explicacao: "Vírus gruda; worm anda sozinho; cavalo de Troia se disfarça; spyware espiona; adware enche de anúncios." },
      { tipo: "sinais", titulo: "Quais atitudes protegem contra malware?",
        enunciado: "<p>Marque <strong>só</strong> as atitudes que protegem.</p>",
        opcoes: [{ t: "Manter o sistema atualizado", certo: true }, { t: "Usar antivírus", certo: true }, { t: "Baixar só da loja oficial", certo: true },
          { t: "Abrir o pen drive de qualquer pessoa", certo: false, why: "Pen drive de outros pode trazer malware." }, { t: "Instalar o “jogo pago grátis” do site desconhecido", certo: false, why: "É a isca do cavalo de Troia." }],
        explicacao: "Atualizar, antivírus e loja oficial protegem." },
      { tipo: "classificar", modo: "tabela", titulo: "Qual é o malware?",
        colunaItem: "Caso", colunaResp: "Malware",
        categorias: [{ id: "V", rot: "🦠 Vírus" }, { id: "W", rot: "🐛 Worm" }, { id: "T", rot: "🐴 Cavalo de Troia" }, { id: "S", rot: "👀 Spyware" }, { id: "A", rot: "📢 Adware" }],
        itens: [{ t: "Propagandas aparecem sem parar no celular", c: "A" }, { t: "Um “jogo grátis” instalou um programa escondido", c: "T" },
          { t: "Alguém descobriu o que a Yara digitava", c: "S" }, { t: "Passou sozinho de computador em computador da rede", c: "W" }, { t: "Se espalhou quando abriram o arquivo infectado", c: "V" }],
        explicacao: "Propaganda = adware; disfarce = cavalo de Troia; espião = spyware; sozinho pela rede = worm; ao abrir o arquivo = vírus." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 Investigue: o que deixou o celular assim?",
        perguntas: [
          { p: "Depois de instalar um papel de parede “grátis” fora da loja, o celular encheu de anúncios. O provável culpado:", opcoes: ["Um adware escondido", "Um worm da rede da escola", "Um antivírus novo"], certo: 0, why: "Anúncio sem parar é adware; escondido no “grátis”, é cavalo de Troia." },
          { p: "O que fazer primeiro?", opcoes: ["Desinstalar o aplicativo e passar o antivírus", "Comprar outro celular e jogar este fora", "Esperar os anúncios acabarem sozinhos"], certo: 0, why: "Tira o culpado e procura o que ficou." }],
        explicacao: "O “grátis” trouxe um adware disfarçado; desinstale e passe o antivírus." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras dos malwares",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["MALWARE", "VIRUS", "WORM", "SPYWARE", "ANTIVIRUS"],
        pistas: ["Programa feito para prejudicar", "Gruda em arquivos (sem acento)", "Espalha-se sozinho", "Espiona o que você digita", "Procura e bloqueia malwares (sem acento)"], tam: 11,
        explicacao: "Malware, vírus, worm, spyware e antivírus." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "só se espalha quando alguém abre o arquivo", opcoes: ["só se espalha quando alguém abre o arquivo", "se espalha sozinho pela rede", "só existe em celular antigo"], certo: "se espalha sozinho pela rede" }, why: "Quem precisa do arquivo aberto é o vírus." },
      { v: true, why: "Como o presente da lenda." },
      { v: true, why: "Atualizações fecham as falhas." },
      { v: false, corrigir: { trecho: "é tão seguro quanto", opcoes: ["é tão seguro quanto", "é menos seguro que", "é mais seguro que"], certo: "é menos seguro que" }, why: "A loja oficial verifica os aplicativos." }
    ]
  },

  /* ============ MISSÃO 2 — Engenharia social, força bruta e DDoS ============ */
  m2: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: qual é o ataque?",
        robo: BIT("🔎 As perguntas", [["Alguém <b>engana a pessoa</b>? Engenharia social.", "engana → engenharia social"], ["Um programa <b>testa todas as senhas</b>? Força bruta. <b>Milhares de acessos</b> derrubam o site? DDoS.", "testa senhas → força bruta · acessos → DDoS", true]]),
        colunaItem: "Situação", colunaResp: "Ataque",
        categorias: [{ id: "E", rot: "🎭 Engenharia social" }, { id: "F", rot: "🔢 Força bruta" }, { id: "D", rot: "🌊 DDoS" }],
        itens: [{ t: "“Oi, mãe, troquei de número, me manda um Pix”", c: "E" }, { t: "Um programa tenta 0000, 0001, 0002… no celular", c: "F" },
          { t: "Milhares de computadores acessam o site da loja ao mesmo tempo e ele cai", c: "D" }, { t: "Alguém liga “do banco” e pede o código do SMS", c: "E" }],
        explicacao: "Enganar a pessoa = engenharia social; testar todas as senhas = força bruta; milhares de acessos para derrubar = DDoS." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Quais são sinais de golpe nesta mensagem?",
        robo: BIT("📩 Outra mensagem", [["“Parabéns! Você ganhou um celular! Pague só o frete HOJE.” Tem <b>prêmio fácil</b>? Sim.", "✔ prêmio fácil"], ["Tem <b>pressa</b>? Sim: “HOJE”.", "✔ pressa", true]]),
        enunciado: "<p>“<strong>URGENTE!</strong> Sua conta da escola será bloqueada em 1 hora. Mande a sua senha e o código que chegou ao celular para este número: (00) 0000-0000.”</p><p>Marque <strong>só</strong> os sinais de golpe.</p>",
        opcoes: [{ t: "Pressa (“urgente”, “em 1 hora”)", certo: true }, { t: "Pede a senha", certo: true }, { t: "Pede o código que chegou ao celular", certo: true }, { t: "Número estranho", certo: true },
          { t: "Fala da escola", certo: false, why: "Falar da escola não prova nada: o golpista usa nomes conhecidos." }],
        explicacao: "Pressa, pedido de senha e de código e número estranho são sinais de golpe." },
      { tipo: "tabela", titulo: "Quantas combinações tem a senha?",
        enunciado: "<p>Com só números, cada posição tem 10 opções (0 a 9). Uma senha de 4 números vai de 0000 a 9999.</p><p><strong>Como calcular:</strong> multiplique as opções de cada posição: 10 × 10 × 10 × 10. Para o tempo, divida o total pela quantidade testada por segundo.</p>",
        dicas: ["Releia o 💡 Para começar: “Contra a força bruta”."],
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Quantas combinações tem uma senha de 4 números?", { r: "10000", tipo: "num", dica: "De 0000 a 9999." }],
          ["Um programa testa 100 senhas por segundo. Em quantos segundos testa todas?", { r: "100", tipo: "num", dica: "10.000 ÷ 100." }]],
        explicacao: "10.000 combinações; a 100 por segundo, 10.000 ÷ 100 = 100 segundos: menos de 2 minutos!" },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Phishing", b: "Mensagem ou site falso que serve de isca" }, { a: "Força bruta", b: "Tentar todas as senhas até acertar" }, { a: "DDoS", b: "Milhares de acessos para derrubar um site" }, { a: "Golpe", b: "Enganar alguém para tirar vantagem" }],
        explicacao: "Phishing = isca; força bruta = todas as senhas; DDoS = derrubar; golpe = enganar." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Caixa de entrada: golpe ou normal?",
        enunciado: "<p>Para cada mensagem, decida. Lembre os sinais: pressa, prêmio, pedido de senha, código ou dinheiro.</p>",
        app: "📧 E-mail", botoes: [{ id: "G", rot: "🚩 Golpe" }, { id: "N", rot: "✅ Normal" }],
        itens: [{ de: "Banco", t: "Sua conta será bloqueada! Clique aqui e digite a senha.", c: "G", why: "Banco não pede senha por mensagem." },
          { de: "Professor", t: "A prova é na quinta. Revisem a Missão 3.", c: "N" },
          { de: "Loja", t: "Você ganhou um prêmio! Pague só a taxa hoje.", c: "G", why: "Prêmio fácil e pressa." },
          { de: "Tia Ana", t: "Chego aí no domingo para o almoço.", c: "N" }],
        okMsg: "Você reconhece um golpe de longe! 🎣",
        explicacao: "Pedido de senha, prêmio e pressa = golpe; avisos sem pedido de dados = normal." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 Caí num golpe: o que fazer, em ordem?",
        enunciado: "<p>Coloque as atitudes na ordem certa. A primeira é parar de responder ao golpista e guardar as provas. A resposta está no texto “Se cair num golpe”.</p>",
        itens: ["Parar de responder ao golpista e guardar as provas (tirar print)", "Avisar um adulto ou o responsável", "Trocar a senha da conta", "Ativar a verificação em duas etapas", "Avisar os contatos para não caírem também"],
        explicacao: "Parar de responder e guardar as provas (print) → avisar um adulto → trocar a senha → ativar duas etapas → avisar os contatos." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "pode pedir", opcoes: ["pode pedir", "nunca pede", "sempre pede"], certo: "nunca pede" }, why: "Banco nunca pede senha por mensagem." },
      { v: true, why: "De 0000 a 9999." },
      { v: false, corrigir: { trecho: "um computador só derruba", opcoes: ["um computador só derruba", "milhares de computadores derrubam", "um vírus no celular derruba"], certo: "milhares de computadores derrubam" }, why: "D de distribuído." },
      { v: true, why: "São os sinais clássicos." }
    ]
  },

  /* ============ MISSÃO 3 — Cifra de César ============ */
  m3: {
    pratica: [
      { tipo: "cesar", titulo: "Mão na massa: cifre e decifre com a chave 3",
        robo: BIT("🔐 Outra palavra: LUA", [["L anda 3 casas: M, N, <b>O</b>.", "L → O"], ["U → <b>X</b>; A → <b>D</b>. LUA cifrada é <b>OXD</b>.", "LUA → OXD ✔", true]]),
        chaveInicial: 3,
        enunciado: "<p>Use a tira: para <strong>cifrar</strong>, troque a letra de cima pela de baixo; para <strong>decifrar</strong>, faça o caminho inverso.</p>",
        tarefas: [{ tipo: "cifrar", claro: "SOL", cifrado: "VRO" }, { tipo: "decifrar", claro: "ESCOLA", cifrado: "HVFROD" }],
        dicas: ["S → V, O → R, L → O.", "Para decifrar, volte 3 casas: H → E, V → S…"],
        explicacao: "SOL → VRO · HVFROD → ESCOLA." }
    ],
    basico: [
      { tipo: "tabela", titulo: "Complete a tabela da chave 3",
        robo: BIT("🔤 Com a chave 2", [["Com a chave 2, A anda 2 casas: B, <b>C</b>.", "A → C"], ["E o Z? Volta ao começo: A, <b>B</b>.", "Z → B ✔", true]]),
        enunciado: "<p>Com a <strong>chave 3</strong>, cada letra anda 3 casas. Depois do Z, volta para o A.</p>",
        dicas: ["Releia a tabela da chave 3 no 💡 Para começar."],
        colunas: ["Letra normal", "Letra cifrada"],
        linhas: [["B", { r: "E" }], ["M", { r: "P" }], ["X", { r: "A" }], ["Z", { r: "C" }]],
        explicacao: "B → E; M → P; X → A; Z → C." },
      { tipo: "cesar", titulo: "Decifre a mensagem do colega (chave 3)",
        chaveInicial: 3,
        enunciado: "<p>Decifre: cada letra <strong>volta</strong> 3 casas.</p>",
        dicas: ["F → C, R → O…"],
        tarefas: [{ tipo: "decifrar", claro: "CODIGO", cifrado: "FRGLJR" }],
        explicacao: "FRGLJR → CODIGO." },
      { tipo: "escolha", titulo: "Criptografia e César",
        perguntas: [
          { p: "Na cifra de César, a chave é:", opcoes: ["O número de casas", "O nome do general", "A primeira letra"], certo: 0, why: "Chave 3: cada letra anda 3 casas." },
          { p: "Quantas chaves úteis a cifra de César tem?", opcoes: ["25", "Milhões", "Só 1"], certo: 0, why: "Andar 26 casas volta à mesma letra." },
          { p: "Transformar a mensagem secreta de volta na normal é:", opcoes: ["Decifrar", "Cifrar", "Apagar"], certo: 0, why: "Cifrar esconde; decifrar revela." }],
        explicacao: "Chave = número de casas; 25 chaves úteis; decifrar = voltar ao texto claro." }
    ],
    desafio: [
      { tipo: "cesar", titulo: "🟡 Força bruta: descubra a chave de VHJXUR",
        chaveInicial: 1,
        enunciado: "<p>Digite <strong>VHJXUR</strong> no campo “Experimente” e mude a chave com − e + até o <strong>Decifrado</strong> virar uma palavra.</p>",
        dicas: ["Teste as chaves uma por uma: é a força bruta.", "A palavra tem a ver com esta missão."],
        tarefas: [{ tipo: "chave", cifrado: "VHJXUR", chave: 3, palavra: "SEGURO" }],
        explicacao: "Com a chave 3, VHJXUR vira SEGURO." }
    ],
    turbo: [
      { tipo: "cesar_livre", titulo: "🔴 Cifre a sua própria frase (chave 3)",
        enunciado: "<p>Escreva uma frase de pelo menos 3 palavras e cifre com a chave 3. Escreva sem acento e sem ç (É vira E, Ç vira C); o espaço e a pontuação ficam iguais.</p>",
        dicas: ["Troque letra por letra, usando a tira."],
        chave: 3, minPalavras: 3,
        explicacao: "Cada letra andou 3 casas; os espaços ficaram iguais." }
    ],
    vf: [
      { v: true, why: "O número de casas é a chave." },
      { v: true, why: "A, B, C, D." },
      { v: false, corrigir: { trecho: "andam mais casas para a frente", opcoes: ["andam mais casas para a frente", "voltam as casas", "ficam no mesmo lugar"], certo: "voltam as casas" }, why: "Decifrar é o caminho inverso." },
      { v: true, why: "26 casas volta à mesma letra." },
      { v: false, corrigir: { trecho: "é forte demais para ser quebrada", opcoes: ["é forte demais para ser quebrada", "é fácil de quebrar", "só pode ser quebrada com a senha"], certo: "é fácil de quebrar" }, why: "Só 25 chaves para testar." }
    ]
  },

  /* ============ MISSÃO 4 — Criptografia hoje: chaves e HTTPS ============ */
  m4: {
    pratica: [
      { tipo: "rota", titulo: "Mão na massa: o cadeado aberto, passo a passo",
        robo: BIT("📦 Outra ideia: a caixa de correio", [["Qualquer um pode <b>pôr</b> uma carta pela fresta.", "colocar = todos"], ["Só o dono, com a chave, <b>abre</b> a caixa.", "abrir = só o dono ✔", true]]),
        enunciado: "<p>Clique nos passos <strong>na ordem</strong>. A resposta está na tabela do <strong>cadeado aberto</strong>.</p>",
        etapas: [
          { ic: "🔓", t: "O site distribui cadeados abertos (chave pública)" },
          { ic: "📦", t: "Você fecha a caixa com o cadeado do site" },
          { ic: "🌐", t: "A caixa viaja pela internet: ninguém abre no caminho" },
          { ic: "🗝️", t: "Só o site, com a chave privada, abre o cadeado" }],
        okMsg: "A mensagem chegou protegida! 🔐",
        explicacao: "Cadeado aberto (pública) → fechar → viajar → abrir com a chave privada." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Chave pública ou chave privada?",
        robo: BIT("🔎 A pergunta", [["Todo mundo pode ter? É a <b>pública</b>.", "todos → pública"], ["É secreta, só do dono? É a <b>privada</b>.", "secreta → privada", true]]),
        colunaItem: "Característica", colunaResp: "É a chave…",
        categorias: [{ id: "U", rot: "🔓 Pública" }, { id: "R", rot: "🗝️ Privada" }],
        itens: [{ t: "Todo mundo pode ter", c: "U" }, { t: "Serve para fechar (cifrar)", c: "U" }, { t: "É secreta, só do dono", c: "R" }, { t: "Serve para abrir (decifrar)", c: "R" }],
        explicacao: "Pública: todos têm e serve para fechar. Privada: secreta e serve para abrir." },
      { tipo: "classificar", modo: "tabela", titulo: "O endereço é seguro?",
        colunaItem: "Endereço", colunaResp: "Os dados viajam…",
        categorias: [{ id: "C", rot: "🔒 Cifrados" }, { id: "S", rot: "⚠️ Sem criptografia" }],
        itens: [{ t: "https://portal.professorwell.com.br", c: "C" }, { t: "http://site-antigo.exemplo", c: "S" }, { t: "https://loja.exemplo (com o 🔒)", c: "C" }],
        explicacao: "https e cadeado = cifrado; http sem S = sem criptografia." },
      { tipo: "escolha", titulo: "Criptografia de hoje",
        perguntas: [
          { p: "O S do HTTPS quer dizer:", opcoes: ["Secure (seguro)", "Site (página)", "Senha (código)"], certo: 0, why: "Secure é “seguro” em inglês: os dados vão cifrados." },
          { p: "Quem intercepta uma mensagem cifrada no caminho vê:", opcoes: ["Uma bagunça de letras", "A mensagem inteira", "A senha escrita"], certo: 0, why: "Sem a chave, não dá para ler." },
          { p: "Na criptografia de ponta a ponta, leem a mensagem:", opcoes: ["Só quem manda e quem recebe", "A empresa do aplicativo e você", "Todos que usam o mesmo Wi-Fi"], certo: 0, why: "As duas pontas da conversa, e mais ninguém." }],
        explicacao: "S = secure; interceptada = bagunça de letras; ponta a ponta = só os dois." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 O cadeado garante que o site é honesto?",
        perguntas: [
          { p: "Um site com 🔒 e o nome “banco-premio-gratis.exemplo” pede a sua senha. O cadeado prova que ele é do banco?", opcoes: ["Não: só mostra que a conversa é cifrada", "Sim: todo site com cadeado é honesto", "Sim: o nome tem a palavra banco"], certo: 0, why: "Site falso também pode ter cadeado." },
          { p: "Além do cadeado, o que conferir?", opcoes: ["O nome do site", "A cor do botão", "O tamanho da letra"], certo: 0, why: "Uma letra trocada já é outro site." }],
        explicacao: "Site falso também pode ter cadeado: confira sempre o nome." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: a criptografia de hoje",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "A chave **pública** é como um cadeado aberto: qualquer um fecha. Só a chave **privada**, que é secreta, abre. O **HTTPS** mostra que a conversa com o site é cifrada, mas não prova que o site é **honesto**. Na criptografia de ponta a **ponta**, só quem manda e quem recebe leem.",
        explicacao: "Pública, privada, HTTPS, honesto e ponta a ponta." }
    ],
    vf: [
      { v: true, why: "É para isso que serve o HTTPS." },
      { v: false, corrigir: { trecho: "pode ser distribuída para todo mundo", opcoes: ["pode ser distribuída para todo mundo", "é secreta, só do dono", "muda de dono todo dia"], certo: "é secreta, só do dono" }, why: "Quem é distribuída é a pública." },
      { v: false, corrigir: { trecho: "garante que o site é honesto", opcoes: ["garante que o site é honesto", "mostra que a conversa é cifrada", "mostra que o site é do governo"], certo: "mostra que a conversa é cifrada" }, why: "Site falso também pode ter cadeado." },
      { v: true, why: "Sem a chave, não dá para ler." },
      { v: true, why: "Fechar é com a pública." }
    ]
  },

  /* ============ MISSÃO 5 — Senhas e armazenamento seguro ============ */
  m5: {
    pratica: [
      { tipo: "medidor_senha", min: 12, titulo: "Mão na massa: laboratório de senhas",
        robo: BIT("🔐 Montando uma senha de mentira", [["Começo com palavras que eu lembro: <b>Gato Azul Pula</b>.", "GatoAzulPula"], ["Misturo número e símbolo: <b>Gato!Azul7Pula</b> → muito forte.", "Gato!Azul7Pula ✔", true]]),
        enunciado: "<p>Digite uma senha <strong>inventada</strong> e veja o medidor mudar. Complete todos os itens da lista para chegar a <strong>Muito forte</strong>. Atenção: o medidor confere os <strong>12 caracteres ou mais</strong> e os outros itens, mas <strong>nada pessoal</strong> (nome, apelido, aniversário) quem confere é você.</p>",
        explicacao: "Senha forte: comprida, com maiúscula, minúscula, número e símbolo, e sem sequências fáceis. E nunca conte para ninguém!" }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Senha forte ou fraca?",
        robo: BIT("🔎 As perguntas", [["É <b>comprida</b>? Tem <b>mistura</b>? Não tem nada <b>pessoal</b>? Então é forte.", "Lua#Verde42Mar → forte"], ["Tem data de nascimento ou só números? Fraca.", "lara2012 → fraca", true]]),
        colunaItem: "Senha (de mentira)", colunaResp: "É…",
        categorias: [{ id: "F", rot: "💪 Forte" }, { id: "R", rot: "⚠️ Fraca" }],
        itens: [{ t: "123456", c: "R", why: "Curta e sequência." }, { t: "davi2011", c: "R", why: "Nome e ano." }, { t: "Gato!Azul7Pula", c: "F" }, { t: "Rio#Tocantins55Peixe", c: "F" }, { t: "senha", c: "R" }],
        explicacao: "Forte = longa, misturada e sem nada pessoal." },
      { tipo: "ligar", titulo: "Cada proteção e o que ela faz",
        pares: [{ a: "Hash", b: "Resumo embaralhado que não dá para desfazer" }, { a: "Verificação em duas etapas", b: "Código no celular além da senha" },
          { a: "Gerenciador de senhas", b: "Guarda as senhas com segurança" }, { a: "Frase-senha", b: "Várias palavras misturadas, longa e fácil de lembrar" }],
        explicacao: "Hash = resumo; duas etapas = código; gerenciador = guarda; frase-senha = palavras misturadas." },
      { tipo: "escolha", titulo: "Como o site guarda a senha?",
        perguntas: [
          { p: "Um site sério guarda:", opcoes: ["O hash da senha", "A senha escrita", "A foto da senha"], certo: 0, why: "O resumo embaralhado não dá para desfazer." },
          { p: "O site da sua conta de jogo avisou de um vazamento. Você:", opcoes: ["Troca a senha dele e das contas iguais", "Espera para ver se algo acontece", "Troca só a foto do perfil"], certo: 0, why: "Quem roubou vai testar a mesma senha em outros sites." }],
        explicacao: "O site guarda o hash; vazamento = trocar a senha em todo lugar onde ela se repetia." }
    ],
    desafio: [
      { tipo: "senha", min: 12, titulo: "🟡 Invente 2 senhas fortes (que você NÃO vai usar de verdade)", n: 2,
        enunciado: "<p>Use a dica da frase-senha: palavras misturadas com número e símbolo.</p>",
        dicas: ["Exemplo do jeito: Gato!Azul7Pula. Invente outras, sem nada pessoal."],
        explicacao: "Senha forte é longa e mistura letras maiúsculas e minúsculas, números e símbolos. Nada de 123456, nome ou data de nascimento." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 O que o site faz quando você entra, em ordem",
        enunciado: "<p>Coloque em ordem. A resposta está no texto “Como um site sério guarda a sua senha”.</p>",
        itens: ["Você digita a senha", "O site faz a conta do hash com o que você digitou", "O site compara com o hash guardado", "Se os resumos forem iguais, você entra"],
        explicacao: "Digitar → calcular o hash → comparar com o guardado → entrar se forem iguais." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "é uma senha forte", opcoes: ["é uma senha forte", "é uma senha fraca", "é uma frase-senha"], certo: "é uma senha fraca" }, why: "Nada pessoal na senha." },
      { v: true, why: "Guarda o resumo." },
      { v: false, corrigir: { trecho: "pode ser desfeito facilmente", opcoes: ["pode ser desfeito facilmente", "não pode ser desfeito", "pode ser desfeito com a chave 3"], certo: "não pode ser desfeito" }, why: "É uma conta de mão única." },
      { v: true, why: "Senha + código." },
      { v: true, why: "Um vazamento abre todas as contas." }
    ]
  },

  /* ============ MISSÃO 6 — Projeto: programa por eventos ============ */
  m6: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: QUANDO… FAÇA…",
        robo: BIT("🎮 Outro exemplo: o jogo", [["QUANDO apertar a seta para cima…", "evento: tecla"], ["…FAÇA o personagem pular.", "ação: pular ✔", true]]),
        enunciado: "<p>Ligue cada <strong>evento</strong> à sua <strong>ação</strong>. A resposta está na tabela Evento · Ação.</p>",
        pares: [{ a: "Clicar no botão “Entrar”", b: "Conferir a senha" }, { a: "Errar a senha 3 vezes", b: "Bloquear a conta por 5 minutos" },
          { a: "O sensor perceber movimento à noite", b: "Tocar o alarme e avisar no celular" }, { a: "O relógio marcar 7h", b: "Desligar o alarme da porta" }],
        explicacao: "Cada evento dispara uma ação: clicar → conferir; errar 3 vezes → bloquear; movimento → alarme; 7h → desligar." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "É evento ou ação?",
        robo: BIT("🔎 A pergunta", [["É algo que <b>acontece</b> e o programa percebe? <b>Evento</b>.", "acontece → evento"], ["É o que o programa <b>faz</b> em resposta? <b>Ação</b>.", "faz → ação", true]]),
        colunaItem: "Item", colunaResp: "É…",
        categorias: [{ id: "E", rot: "⚡ Evento" }, { id: "A", rot: "🎬 Ação" }],
        itens: [{ t: "A porta abre", c: "E" }, { t: "Tocar a sirene", c: "A" }, { t: "Apertar uma tecla", c: "E" }, { t: "Mandar aviso ao celular", c: "A" }, { t: "O sensor percebe movimento", c: "E" }],
        explicacao: "Evento = o que acontece; ação = o que o programa faz." },
      { tipo: "ordenar", titulo: "As etapas do projeto, em ordem",
        itens: ["Listar os eventos", "Decidir a ação de cada um", "Escrever as regras “quando… faça…”", "Testar cada regra", "Apresentar"],
        explicacao: "Listar eventos → decidir ações → escrever regras → testar → apresentar." },
      { tipo: "escolha", titulo: "Programa por eventos",
        perguntas: [
          { p: "Num programa por eventos, a ação acontece:", opcoes: ["Depois do evento", "Antes do evento", "Sem evento"], certo: 0, why: "Quando acontecer… faça…" },
          { p: "O celular vibra quando chega mensagem. O evento é:", opcoes: ["Chegar a mensagem", "Vibrar", "A bateria"], certo: 0, why: "Evento é o que acontece primeiro; vibrar é a ação." }],
        explicacao: "A ação vem depois do evento; chegar a mensagem é o evento, vibrar é a ação." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Complete as regras do alarme da sala",
        enunciado: "<p>Use a tabela do <strong>projeto do alarme</strong> no 💡 Para começar.</p>",
        dicas: ["Releia a tabela Regra · Evento · Ação."],
        colunas: ["Evento", "Ação"],
        linhas: [["A porta abre depois das 18h", { op: ["Tocar a sirene", "Desligar a sirene", "Mandar aviso ao celular do professor"], r: "Tocar a sirene" }],
          ["Alguém digita o código certo", { op: ["Tocar a sirene", "Desligar a sirene", "Mandar aviso ao celular do professor"], r: "Desligar a sirene" }],
          ["Alguém erra o código 3 vezes", { op: ["Tocar a sirene", "Desligar a sirene", "Mandar aviso ao celular do professor"], r: "Mandar aviso ao celular do professor" }]],
        explicacao: "Regra 1: tocar a sirene; regra 2: desligar; regra 3: avisar o professor." }
    ],
    turbo: [
      { tipo: "escolha", titulo: "🔴 Teste as regras: o que o alarme faz?",
        perguntas: [
          { p: "São 20h. A porta abre. O alarme:", opcoes: ["Toca a sirene", "Fica quieto", "Desliga"], certo: 0, why: "Regra 1: depois das 18h." },
          { p: "O alarme está quieto. Alguém erra o código 2 vezes e vai embora. O alarme:", opcoes: ["Não avisa: faltou um erro", "Avisa o professor", "Toca a sirene"], certo: 0, why: "A regra 3 só dispara no 3º erro." },
          { p: "A porta abre às 20h e, logo depois, alguém digita o código certo. O alarme:", opcoes: ["Toca e depois desliga", "Só toca, sem parar", "Fica quieto o tempo todo"], certo: 0, why: "Regra 1 e depois regra 2: um evento de cada vez." }],
        explicacao: "20h: toca. Só 2 erros: a regra 3 pede 3. Porta e depois código certo: toca e depois desliga." }
    ],
    vf: [
      { v: true, why: "É a definição de evento." },
      { v: true, why: "O programa percebe o clique." },
      { v: false, corrigir: { trecho: "antes do evento", opcoes: ["antes do evento", "depois do evento", "sem nenhum evento"], certo: "depois do evento" }, why: "Quando acontecer, faça." },
      { v: true, why: "O sensor percebe e gera o evento." },
      { v: true, why: "Listar, decidir, escrever, testar e apresentar." }
    ]
  },

  /* ============ MISSÃO 7 — Extra: Ransomware e backup ============ */
  m7: {
    pratica: [
      { tipo: "tabela", titulo: "Mão na massa: monte a regra 3-2-1",
        robo: BIT("📚 Outro exemplo: as fotos da família", [["<b>3</b> cópias: o original no celular + 2 cópias.", "3 cópias"], ["<b>2</b> tipos: celular e HD externo. <b>1</b> fora de casa: a nuvem.", "2 tipos · 1 fora ✔", true]]),
        enunciado: "<p>Complete a regra do backup. A resposta está na tabela <strong>A regra 3-2-1</strong>.</p>",
        dicas: ["Releia a tabela A regra 3-2-1."],
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Quantas cópias dos arquivos importantes?", { r: "3", tipo: "num" }], ["Em quantos tipos diferentes de armazenamento?", { r: "2", tipo: "num" }], ["Quantas cópias fora de casa?", { r: "1", tipo: "num" }]],
        explicacao: "3 cópias, 2 tipos, 1 fora do local." }
    ],
    basico: [
      { tipo: "sinais", titulo: "O que protege contra o ransomware?",
        robo: BIT("🔎 A pergunta", [["Isso deixa uma <b>cópia</b> que o ransomware não alcança? Então protege.", "cópia segura → protege"], ["Isso depende do criminoso cumprir a palavra? Não protege.", "depende do criminoso → não", true]]),
        enunciado: "<p>Marque <strong>só</strong> o que protege.</p>",
        opcoes: [{ t: "Fazer backup seguindo a regra 3-2-1", certo: true }, { t: "Desligar o HD externo depois do backup", certo: true }, { t: "Ter uma cópia na nuvem", certo: true },
          { t: "Pagar o resgate", certo: false, why: "Não é garantia: o criminoso pode não devolver." }, { t: "Deixar o HD de backup sempre ligado", certo: false, why: "O ransomware pode cifrar a cópia também." }],
        explicacao: "Backup 3-2-1, HD desligado e cópia na nuvem protegem; pagar e deixar o HD ligado, não." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Ransomware", b: "Cifra os arquivos e pede resgate" }, { a: "Resgate", b: "O dinheiro que o criminoso pede" }, { a: "Backup", b: "Cópia de segurança" }, { a: "HD externo", b: "Disco ligado pelo cabo USB" }],
        explicacao: "Ransomware, resgate, backup e HD externo." },
      { tipo: "escolha", titulo: "Ransomware",
        perguntas: [
          { p: "O ransomware “sequestra” os arquivos:", opcoes: ["Cifrando cada um deles", "Apagando a internet", "Quebrando o monitor"], certo: 0, why: "Cifrado, o arquivo não abre sem a chave do criminoso." },
          { p: "Especialistas em segurança recomendam:", opcoes: ["Não pagar e ter backup", "Pagar logo no 1º dia", "Pagar só a metade"], certo: 0, why: "Pagar não garante; a cópia, sim." }],
        explicacao: "Ele cifra os arquivos; o certo é não pagar e ter backup." }
    ],
    desafio: [
      { tipo: "ordenar", titulo: "🟡 A sala de informática foi atacada: em que ordem agir?",
        enunciado: "<p>Os arquivos de um computador foram cifrados. Coloque as ações em ordem.</p>",
        itens: ["Tirar o computador da rede", "Avisar o responsável", "Apagar o sistema infectado", "Recuperar os arquivos do backup", "Conferir se tudo voltou"],
        explicacao: "Isolar (tirar da rede) → avisar → apagar o sistema → recuperar do backup → conferir." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: o ransomware",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "O **ransomware** cifra os arquivos e pede **resgate**. Pagar não garante nada. A proteção é o **backup**, seguindo a regra 3-2-1: três cópias, dois tipos de armazenamento e uma cópia **fora** do local. O HD de backup fica **desligado** do computador depois da cópia.",
        explicacao: "Ransomware, resgate, backup, fora e desligado." }
    ],
    vf: [
      { v: true, why: "É o que ele faz." },
      { v: false, corrigir: { trecho: "garante que os arquivos voltam", opcoes: ["garante que os arquivos voltam", "não garante que os arquivos voltam", "apaga o ransomware"], certo: "não garante que os arquivos voltam" }, why: "O criminoso pode não devolver." },
      { v: true, why: "É o 1 da regra." },
      { v: false, corrigir: { trecho: "deve ficar sempre ligado ao computador", opcoes: ["deve ficar sempre ligado ao computador", "deve ficar desligado do computador depois do backup", "deve ficar ligado só à noite"], certo: "deve ficar desligado do computador depois do backup" }, why: "Ligado, ele pode ser cifrado também." },
      { v: true, why: "Recupera da cópia." }
    ]
  },

  /* ============ MISSÃO 8 — Extra: Esteganografia ============ */
  m8: {
    pratica: [
      { tipo: "tabela", titulo: "Mão na massa: ache a palavra escondida",
        robo: BIT("📝 Outro bilhete", [["“<b>F</b>ui à feira. <b>O</b>lhei tudo. <b>G</b>ostei muito. <b>O</b>brigado!”", "F · O · G · O"], ["As primeiras letras formam <b>FOGO</b>.", "FOGO ✔", true]]),
        enunciado: "<p>Leia as <strong>primeiras letras</strong> de cada linha, de cima para baixo.</p><p>Bilhete 1:<br><strong>R</strong>ecebi o livro.<br><strong>E</strong>stá ótimo.<br><strong>D</strong>evolvo amanhã.<br><strong>E</strong>nvio um abraço.</p><p>Bilhete 2:<br><strong>C</strong>hegamos bem.<br><strong>H</strong>oje faz calor.<br><strong>A</strong>té breve!<br><strong>V</strong>olto domingo.<br><strong>E</strong>screvo depois.</p>",
        dicas: ["Releia o Exemplo 1 do 💡 Para começar: o bilhete do SOL."],
        colunas: ["Bilhete", "Palavra escondida"],
        linhas: [["Bilhete 1", { r: "REDE", tipo: "letras" }], ["Bilhete 2", { r: "CHAVE", tipo: "letras" }]],
        explicacao: "R-E-D-E = REDE; C-H-A-V-E = CHAVE." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Criptografia ou esteganografia?",
        robo: BIT("🔎 A pergunta", [["Dá para <b>ver</b> que existe um segredo, mas não ler? <b>Criptografia</b>.", "vê, mas não lê → criptografia"], ["O segredo está <b>escondido</b> e ninguém percebe? <b>Esteganografia</b>.", "escondido → esteganografia", true]]),
        colunaItem: "Situação", colunaResp: "É…",
        categorias: [{ id: "C", rot: "🔐 Criptografia" }, { id: "E", rot: "🕵️ Esteganografia" }],
        itens: [{ t: "A mensagem “XOD”, embaralhada", c: "C" }, { t: "Um bilhete normal com uma palavra nas primeiras letras", c: "E" },
          { t: "Letras escondidas nos pixels de uma foto", c: "E" }, { t: "A conversa cifrada do aplicativo de mensagens", c: "C" }],
        explicacao: "Embaralhada e visível = criptografia; escondida sem ninguém perceber = esteganografia." },
      { tipo: "memoria", titulo: "Jogo da memória da esteganografia",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Esteganografia", b: "Escrita escondida" }, { a: "Acróstico", b: "Primeiras letras formam uma palavra" }, { a: "Pixel", b: "Pontinho da imagem" }],
        explicacao: "Esteganografia = escrita escondida; acróstico = primeiras letras; pixel = pontinho." },
      { tipo: "escolha", titulo: "Escrita escondida",
        perguntas: [
          { p: "A palavra esteganografia vem do grego e quer dizer:", opcoes: ["Escrita escondida", "Escrita rápida", "Escrita bonita"], certo: 0, why: "A mensagem fica escondida dentro de outra coisa." },
          { p: "As marcas d’água invisíveis em filmes servem para:", opcoes: ["Mostrar quem é o dono", "Deixar o filme colorido", "Deixar o filme mais curto"], certo: 0, why: "Se alguém copiar, dá para provar de quem é." }],
        explicacao: "Escrita escondida; a marca d’água mostra o dono." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Agora a palavra está na ÚLTIMA letra de cada linha",
        enunciado: "<p>Agora o segredo está no <strong>fim</strong>. Leia a <strong>última letra</strong> de cada linha, de cima para baixo:</p><p>Ontem andei de tre<strong>m</strong>.<br>Comi bolo de banan<strong>a</strong>.<br>Voltei antes do janta<strong>r</strong>.</p>",
        dicas: ["Olhe só a letra em negrito do fim de cada linha."],
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Que palavra as últimas letras formam?", { r: "MAR", tipo: "letras", ph: "3 letras" }]],
        explicacao: "trem → M, banana → A, jantar → R: a palavra escondida é MAR." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória da segurança",
        enunciado: "<p>Vire duas cartas e ache os pares: cinco termos das missões do bimestre.</p>", dicas: ["Releia os 📖 O que significa? das missões."],
        pares: [{ a: "Malware", b: "Programa do mal" }, { a: "Phishing", b: "Isca falsa" }, { a: "Chave", b: "Abre a mensagem secreta" }, { a: "Hash", b: "Resumo da senha" }, { a: "Backup", b: "Cópia de segurança" }],
        explicacao: "Cinco termos do bimestre: malware, phishing, chave, hash e backup." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "Do grego." },
      { v: false, corrigir: { trecho: "ninguém percebe que existe uma mensagem", opcoes: ["ninguém percebe que existe uma mensagem", "dá para ver que existe uma mensagem, mas não ler", "a mensagem é apagada"], certo: "dá para ver que existe uma mensagem, mas não ler" }, why: "Quem esconde a existência é a esteganografia." },
      { v: true, why: "O olho não percebe a diferença." },
      { v: true, why: "S-O-L." }
    ]
  },

  /* ============ 🔁 REVISÃO ============ */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ligar", de: "m1", titulo: "M1 · Malwares", enunciado: "<p>Ligue cada malware ao que ele faz.</p>", pares: [{ a: "Worm", b: "Espalha-se sozinho" }, { a: "Cavalo de Troia", b: "Finge ser bom" }, { a: "Spyware", b: "Espiona" }], explicacao: "Worm, cavalo de Troia e spyware." },
      { tipo: "relembre", de: "m2" },
      { tipo: "classificar", de: "m2", titulo: "M2 · Qual ataque?", enunciado: "<p>Separe cada caso.</p>", categorias: [{ id: "E", rot: "Engenharia social" }, { id: "F", rot: "Força bruta" }, { id: "D", rot: "DDoS" }],
        itens: [{ t: "Falso parente pede Pix", c: "E" }, { t: "Testa 0000 a 9999", c: "F" }, { t: "Milhares de acessos derrubam o site", c: "D" }], explicacao: "Enganar, testar senhas e derrubar." },
      { tipo: "relembre", de: "m3" },
      { tipo: "cesar", de: "m3", titulo: "M3 · Decifre (chave 3)", chaveInicial: 3, enunciado: "<p>Decifre: cada letra volta 3 casas.</p>", tarefas: [{ tipo: "decifrar", claro: "AULA", cifrado: "DXOD" }], explicacao: "DXOD → AULA." },
      { tipo: "relembre", de: "m4" },
      { tipo: "escolha", de: "m4", titulo: "M4 · Chaves", perguntas: [{ p: "Quem abre o cadeado é a chave:", opcoes: ["Privada", "Pública"], certo: 0, why: "A pública fecha; a privada, secreta, abre." }, { p: "O 🔒 do HTTPS prova que o site é honesto?", opcoes: ["Não", "Sim"], certo: 0, why: "Só mostra que a conversa é cifrada. Confira o nome." }], explicacao: "Privada abre; o cadeado não prova honestidade." },
      { tipo: "relembre", de: "m5" },
      { tipo: "classificar", de: "m5", titulo: "M5 · Senhas", enunciado: "<p>Forte ou fraca?</p>", categorias: [{ id: "F", rot: "Forte" }, { id: "R", rot: "Fraca" }], itens: [{ t: "Lua#Verde42Mar", c: "F" }, { t: "bia2010", c: "R" }], explicacao: "Longa e misturada = forte." },
      { tipo: "relembre", de: "m6" },
      { tipo: "ordenar", de: "m6", titulo: "M6 · O projeto", enunciado: "<p>Coloque as etapas em ordem.</p>", itens: ["Listar os eventos", "Decidir as ações", "Escrever as regras", "Testar"], explicacao: "Listar, decidir, escrever, testar." },
      { tipo: "relembre", de: "m7" },
      { tipo: "tabela", de: "m7", titulo: "M7 · Regra 3-2-1", dicas: ["Releia a tabela A regra 3-2-1."], colunas: ["Pergunta", "Resposta"], linhas: [["Quantas cópias?", { r: "3", tipo: "num" }], ["Quantas fora do local?", { r: "1", tipo: "num" }]], explicacao: "3 cópias, 1 fora." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Escondida", perguntas: [{ p: "Esconder a mensagem sem ninguém perceber é:", opcoes: ["Esteganografia", "Criptografia"], certo: 0, why: "Na criptografia, dá para ver que há um segredo." }], explicacao: "Esteganografia." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Simulado: proteger ou arriscar?",
        enunciado: "<p>Para cada atitude, decida.</p>",
        app: "🛡️ Segurança", botoes: [{ id: "P", rot: "✅ Protege" }, { id: "R", rot: "🚩 Arrisca" }],
        itens: [{ de: "", t: "Atualizar o celular", c: "P" }, { de: "", t: "Mandar o código do SMS para quem pediu", c: "R" }, { de: "", t: "Criar uma frase-senha longa e misturada, só sua", c: "P" }, { de: "", t: "Usar a mesma senha em todos os sites", c: "R" }, { de: "", t: "Conferir o nome do site, além do 🔒", c: "P" }],
        okMsg: "Você está pronto para a prova! 🛡️",
        explicacao: "Atualizar, senha forte e conferir o nome protegem; passar o código e repetir a senha arriscam." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia os 🧠 Resumos da Aula."],
        palavras: ["MALWARE", "PHISHING", "CHAVE", "HASH", "SENSOR", "EVENTO"],
        pistas: ["Programa feito para prejudicar", "Golpe da isca falsa", "Abre a mensagem secreta", "Resumo da senha", "Peça que percebe movimento, luz ou temperatura", "Algo que acontece e o programa percebe"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-2bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria", "cesar"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Malwares", [{ p: "O malware que finge ser um programa bom é o:", opcoes: ["Cavalo de Troia", "Adware", "Worm"], certo: 0, why: "Como o cavalo de madeira da lenda." }, { p: "As atualizações protegem porque:", opcoes: ["Fecham as falhas", "Deixam a tela bonita", "Apagam as fotos"], certo: 0, why: "Falha fechada, malware do lado de fora." }]), pega("m1"),
    Q("m2", "Ataques", [{ p: "O golpe com site ou mensagem falsa que serve de isca é o:", opcoes: ["Phishing", "DDoS", "Hash"], certo: 0, why: "Parece “pescaria” em inglês." }, { p: "Uma senha de 4 números tem:", opcoes: ["10.000 combinações", "4 combinações", "100 combinações"], certo: 0, why: "De 0000 a 9999: 10 × 10 × 10 × 10." }]), pega("m2"),
    Q("m3", "Cifra de César", [{ p: "Com a chave 3, a letra C vira:", opcoes: ["F", "D", "Z"], certo: 0, why: "C → D, E, F: andou 3." }, { p: "A cifra de César é fácil de quebrar porque:", opcoes: ["Só tem 25 chaves", "É escrita à mão", "Não usa letras"], certo: 0, why: "Dá para testar todas em minutos." }]), pega("m3"),
    Q("m4", "Chaves e HTTPS", [{ p: "A chave que todos podem ter é a:", opcoes: ["Pública", "Privada", "Mestra"], certo: 0, why: "É o cadeado aberto: serve para fechar." }, { p: "Endereço com https e 🔒 quer dizer que os dados viajam:", opcoes: ["Cifrados", "Sem proteção", "Mais devagar"], certo: 0, why: "Quem intercepta só vê uma bagunça." }]), pega("m4"),
    Q("m5", "Senhas", [{ p: "Um site sério guarda a sua senha como:", opcoes: ["Hash", "Texto escrito", "Foto"], certo: 0, why: "Um resumo que não dá para desfazer." }, { p: "Qual destas é a senha mais forte?", opcoes: ["Rio#Tocantins55Peixe", "123456", "maria2010"], certo: 0, why: "Longa, misturada e sem nada pessoal." }]), pega("m5"),
    Q("m6", "Eventos", [{ p: "Clicar num botão é um exemplo de:", opcoes: ["Evento", "Ação", "Hash"], certo: 0, why: "É algo que acontece e o programa percebe." }, { p: "O celular vibra quando chega mensagem. Vibrar é a:", opcoes: ["Ação", "Evento", "Chave"], certo: 0, why: "É o que ele faz depois do evento." }]), pega("m6"),
    Q("m7", "Ransomware", [{ p: "Na regra 3-2-1, o 1 quer dizer:", opcoes: ["Uma cópia fora do local", "Um computador só", "Uma senha"], certo: 0, why: "Se algo acontecer no local, essa se salva." }, { p: "Contra o ransomware, o melhor é:", opcoes: ["Ter backup", "Pagar o resgate", "Desligar o antivírus"], certo: 0, why: "Quem tem cópia não depende do criminoso." }]), pega("m7"),
    Q("m8", "Esteganografia", [{ p: "O bilhete com uma palavra nas primeiras letras é um:", opcoes: ["Acróstico", "Hash", "Worm"], certo: 0, why: "Leia a primeira letra de cada linha." }, { p: "Na esteganografia, a mensagem fica:", opcoes: ["Escondida dentro de outra coisa", "Embaralhada para todo mundo ver", "Apagada depois de uma semana"], certo: 0, why: "Ninguém percebe que ela existe." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 2: 2º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-2bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why, de]) => ({ de: de || "", t, c, why })), okMsg, explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t, dica]) => dica ? { ic, t, dica } : { ic, t }), okMsg, explicacao: expl });
  const mem = (titulo, pares, expl) => ({ tipo: "memoria", titulo, enunciado: "<p>Vire duas cartas e ache os pares que combinam.</p>", pares: pares.map(([a, b]) => ({ a, b })), porRodada: 3, explicacao: expl });
  const sin = (titulo, enun, certos, errados, expl) => ({ tipo: "sinais", titulo, enunciado: `<p>${enun}</p>`, opcoes: [...certos.map(t => ({ t, certo: true })), ...errados.map(([t, why]) => ({ t, certo: false, why }))], explicacao: expl });
  const v = n => ({ v: n });

  /* ---------- M1 · malwares ---------- */
  A.m1.gancho = { html: "<p>📲 O celular da tia Nena começou a abrir <b>propagandas sozinho</b> e ficou lento, logo depois que ela baixou um “jogo grátis” de um site desconhecido.</p><p>🤔 O que entrou no celular dela? Por onde entrou? E como evitar?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", "Começou o 2º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉",
    ["Um programa que procura e bloqueia programas maliciosos é o…", ["Antivírus", "Navegador", "Roteador"], "É o <b>antivírus</b>."],
    ["O celular pede para atualizar. Aceitar a atualização…", ["Ajuda a proteger o celular", "Deixa o celular sem proteção", "Apaga as fotos do celular"], "As <b>atualizações</b> fecham as portas que os malwares usam."],
    ["O lugar mais seguro para baixar aplicativos é…", ["A loja oficial", "Um site desconhecido", "Um link de mensagem estranha"], "Baixar só da <b>loja oficial</b>."])];
  A.m1.aplicar = [
    msg("🛠️ Na vida real: que malware é esse?", "🛡️ Antivírus", [["V", "🦠 Vírus"], ["W", "🐛 Worm"], ["T", "🐴 Cavalo de Troia"], ["S", "👀 Spyware"], ["A", "📢 Adware"]],
      "O antivírus achou estes problemas nos celulares da família. Qual tipo de malware é cada um?",
      [["Um “jogo grátis” que escondia um programa malicioso dentro", "T", "Finge ser bom e esconde o malware: cavalo de Troia."], ["Propagandas abrindo sem parar na tela", "A", "Enche a tela de propagandas: adware."],
        ["Um programa que guardava tudo o que a pessoa digitava e mandava para o criminoso", "S", "Espiona: spyware."], ["Um malware que passou sozinho de computador em computador pela rede da empresa", "W", "Espalha-se sozinho pela rede: worm."],
        ["Um malware que grudou nos arquivos e se espalhou quando eles foram abertos", "V", "Gruda em arquivos: vírus."]],
      "Detetive de malwares! 🛡️", "Vírus gruda em arquivos; worm anda sozinho pela rede; cavalo de Troia finge ser bom; spyware espiona; adware enche de propaganda."),
    VIDA(
      ["Antes de baixar um jogo, você deve conferir se ele é…", ["Da loja oficial", "Grátis", "Bonito"], "Confira se é da <b>loja oficial</b>."],
      ["Aparecem propagandas do nada no celular. Pode ser um…", ["Adware", "Antivírus", "Worm"], "Propaganda sem parar pode ser um <b>adware</b>."],
      ["Por onde um malware costuma entrar?", ["Por links e sites desconhecidos", "Pela loja oficial atualizada", "Pelo carregador original"], "Links estranhos, sites desconhecidos, aplicativos fora da loja e pen drives de outras pessoas."])
  ];
  mais("m1", "desafio",
    sin("🛡️ Marque as atitudes que protegem", "Marque só as atitudes que <b>protegem</b> contra malwares.",
      ["Manter o sistema e os aplicativos atualizados", "Usar antivírus", "Baixar aplicativos só da loja oficial"],
      [["Clicar em link de mensagem de número desconhecido", "É uma das portas de entrada."], ["Baixar o jogo pago “de graça” num site qualquer", "Pode ser um cavalo de Troia."], ["Usar o pen drive de um desconhecido", "Pode trazer malware."]],
      "Atualizar, usar antivírus e baixar da loja oficial fecham as portas dos malwares."));
  mais("m1", "turbo",
    mem("🧩 Jogo da memória dos malwares", [["🦠 Vírus", "Gruda em arquivos e se espalha quando são abertos"], ["🐛 Worm", "Anda sozinho pela rede"], ["🐴 Cavalo de Troia", "Finge ser um programa bom"],
      ["👀 Spyware", "Espiona o que você digita"], ["📢 Adware", "Enche a tela de propagandas"], ["Malware", "Malicious + software: programa do mal"]],
      "Cada malware tem o seu jeito de prejudicar."));

  /* ---------- M2 · engenharia social, força bruta e DDoS ---------- */
  A.m2.gancho = { html: "<p>💬 A mãe do Gui recebeu: “Oi, mãe, troquei de número. Me manda um Pix urgente? Depois te explico!”. Ela quase mandou… mas o Gui estava ao lado dela!</p><p>🤔 Como o golpista tentou parecer o filho? Que sinais mostravam que era golpe?</p>" };
  A.m2.aplicar = [
    msg("🛠️ Na vida real: golpe ou mensagem de verdade?", "💬 Mensagens do celular", [["G", "⚠️ É golpe"], ["O", "✅ Parece confiável"]],
      "Leia cada mensagem. Procure os sinais: pressa, prêmio fácil, pedido de código, senha ou dinheiro, número estranho, erros de português.",
      [["Oi, mãe, troquei de número, me manda um Pix urgente!", "G", "Pedido de dinheiro com pressa, de número novo: engenharia social.", "Número desconhecido"],
        ["Sua conta será bloqueada HOJE! Clique aqui e digite a sua senha", "G", "Pressa e pedido de senha: phishing.", "“Banco”"],
        ["Parabéns! Você ganhou um celular. Mande o código que chegou por SMS", "G", "Prêmio fácil e pedido de código.", "Número estranho"],
        ["Amanhã a aula de Informática começa às 14h", "O", "Não pede senha, código nem dinheiro.", "Grupo da turma (professor)"]],
      "Golpe nenhum passa por você! 🛡️", "Banco, escola e empresas sérias nunca pedem senha ou código por mensagem."),
    VIDA(
      ["Banco, escola e empresas sérias pedem senha ou código por mensagem?", ["Nunca", "Sempre", "Só no fim de semana"], "Regra de ouro: <b>nunca</b> pedem senha ou código por mensagem."],
      ["O celular bloqueia por 1 minuto depois de <b>5 senhas erradas</b>. Contra qual ataque isso protege?", ["Força bruta", "Phishing", "DDoS"], "Quem testa todas as senhas precisa de milhares de tentativas. O bloqueio atrapalha a <b>força bruta</b>."],
      ["O site da loja caiu na promoção porque milhares de computadores acessaram ao mesmo tempo, de propósito. Isso é…", ["DDoS", "Phishing", "Força bruta"], "Muitos acessos ao mesmo tempo para derrubar o site: <b>DDoS</b>."])
  ];
  mais("m2", "desafio",
    msg("🎭 Qual é o ataque?", "🛡️ Central de segurança", [["E", "🎭 Engenharia social"], ["P", "🎣 Phishing"], ["F", "🔢 Força bruta"], ["D", "🌊 DDoS"]],
      "Cada situação é qual ataque? Se o golpe usa <b>mensagem ou site falso</b>, é phishing; se engana a pessoa de outro jeito (ligação, conversa), é engenharia social.",
      [["Um programa testa 0000, 0001, 0002… até achar o PIN", "F", "Tenta todas as senhas: força bruta."], ["Um site falso imita a página do banco", "P", "Site falso como isca: phishing."],
        ["Alguém liga dizendo ser do suporte e pede o código que chegou ao seu celular", "E", "Engana a pessoa para ela entregar o código."], ["Milhares de computadores acessam o site da escola ao mesmo tempo para derrubá-lo", "D", "Para o site cair: DDoS."]],
      "Mandou bem! 🛡️", "Engenharia social engana a pessoa; phishing usa iscas falsas; força bruta testa senhas; DDoS derruba sites."));
  mais("m2", "turbo",
    sin("🚩 Os sinais do golpe", "Marque só os <b>sinais de golpe</b>.",
      ["Pressa: “agora!”, “só hoje!”", "Prêmio fácil", "Pedido de código, senha ou dinheiro", "Número ou endereço estranho"],
      [["Uma mensagem do professor com o horário da aula", "Não pede nada: é só um aviso."], ["A atualização que aparece na loja oficial", "Vem da loja oficial."]],
      "Pressa, prêmio fácil, pedido de código, senha ou dinheiro, número estranho e erros de português são sinais de golpe."));

  /* ---------- M3 · cifra de César ---------- */
  A.m3.gancho = { html: "<p>🕵️ Na caça ao tesouro da escola, a primeira pista estava num papel: <b>SDWLR</b>. Ninguém entendeu nada!</p><p>🤔 Como ler uma mensagem secreta? E se cada letra tivesse andado 3 casas no alfabeto?</p>" };
  A.m3.aplicar = [
    { tipo: "cesar", titulo: "🛠️ Na vida real: a pista da caça ao tesouro", chaveInicial: 3,
      enunciado: "<p>A pista da caça ao tesouro foi cifrada com a <b>chave 3</b>. Decifre a pista para saber onde está o tesouro e depois cifre a resposta para o próximo grupo.</p>",
      tarefas: [{ tipo: "decifrar", claro: "PATIO", cifrado: "SDWLR" }, { tipo: "cifrar", claro: "BOLA", cifrado: "EROD" }],
      dicas: ["Para decifrar, volte 3 casas: S → P, D → A…", "Para cifrar, ande 3 casas: B → E, O → R…"],
      explicacao: "SDWLR → PATIO (o tesouro está no pátio!). BOLA → EROD." },
    VIDA(
      ["Na cifra de César, o número de casas que cada letra anda é a…", ["Chave", "Nome do site", "Letra"], "O número de casas é a <b>chave</b>."],
      ["Um colega guardou a senha usando a cifra de César. Por que isso não protege?", ["São só 25 chaves para testar", "A cifra apaga metade das letras", "Ela só funciona no papel"], "Com só <b>25</b> chaves, qualquer pessoa testa todas."],
      ["Os aplicativos de mensagens protegem as conversas com…", ["Criptografia muito mais forte", "A cifra de César com chave 3", "Uma senha igual para todos"], "Usam criptografia <b>muito mais forte</b> que a de César."])
  ];
  mais("m3", "desafio",
    { tipo: "cesar", titulo: "🟡 Outra chave: a chave 2", chaveInicial: 2,
      enunciado: "<p>Agora a chave é <b>2</b>: cada letra anda 2 casas.</p>",
      tarefas: [{ tipo: "cifrar", claro: "PEIXE", cifrado: "RGKZG" }, { tipo: "decifrar", claro: "VIDA", cifrado: "XKFC" }],
      dicas: ["P → R, E → G, I → K…", "Para decifrar, volte 2 casas: X → V…"],
      explicacao: "PEIXE → RGKZG · XKFC → VIDA." });
  mais("m3", "turbo",
    { tipo: "cesar", titulo: "🔴 O fim do alfabeto e a força bruta", chaveInicial: 3,
      enunciado: "<p>Cuidado com o fim do alfabeto: depois do Z, volta para o A. Na última, descubra a <b>chave</b> testando (força bruta).</p>",
      tarefas: [{ tipo: "decifrar", claro: "ZERO", cifrado: "CHUR" }, { tipo: "cifrar", claro: "XIS", cifrado: "ALV" }, { tipo: "chave", cifrado: "HFXF", palavra: "CASA", chave: 5 }],
      dicas: ["C voltando 3 casas: B, A, Z.", "X andando 3 casas: Y, Z, A.", "Mude a chave com − e + até aparecer uma palavra que faça sentido."],
      explicacao: "CHUR → ZERO · XIS → ALV · HFXF com a chave 5 é CASA. Testar as chaves uma por uma é a força bruta." });

  /* ---------- M4 · criptografia hoje e HTTPS ---------- */
  A.m4.gancho = { html: "<p>🔒 A Bia vai comprar um fone numa loja on-line e viu um <b>cadeadinho</b> do lado do endereço.</p><p>🤔 O cadeado quer dizer que a loja é honesta? Ou ele protege outra coisa?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: digitar a senha ou não?", "🌐 Navegador", [["S", "✅ Pode digitar a senha"], ["N", "🚫 Não digite"]],
      "A loja verdadeira é <b>www.lojafone.com.br</b>. Olhe o endereço de cada página: tem <b>https e cadeado</b>? O <b>nome</b> está certo?",
      [["🔒 https://www.lojafone.com.br/entrar", "S", "https com cadeado e o nome certo."], ["http://www.lojafone.com.br/entrar (sem cadeado)", "N", "http: os dados viajam sem criptografia."],
        ["🔒 https://www.l0jafone.com.br/entrar", "N", "Tem cadeado, mas o nome é falso (zero no lugar do O). Site falso também pode ter cadeado."], ["🔒 https://www.lojafone.com.br/pagamento", "S", "https, cadeado e nome certo."]],
      "Compra segura! 🔒", "O cadeado diz que a conversa é cifrada, mas não garante que o site é honesto: confira sempre o nome."),
    VIDA(
      ["No “cadeado aberto”, quem consegue <b>abrir</b> a caixa fechada?", ["Só quem tem a chave privada (o site)", "Qualquer pessoa", "Quem tem a chave pública"], "Qualquer um fecha com a chave pública; só o dono da <b>chave privada</b> abre."],
      ["Você está no <b>Wi-Fi da praça</b>, e o site da loja começa com <b>http://</b>, sem o S. O que faz?", ["Não digito senha nem cartão", "Digito rápido, antes que alguém veja", "Digito só a senha, e não o cartão"], "Sem o S, os dados viajam <b>sem criptografia</b>: quem estiver na rede pode ler."],
      ["O dono de um site espalhou a <b>chave privada</b> dele por engano. O que pode acontecer?", ["Outras pessoas abrem as mensagens dele", "As mensagens dele ficam mais protegidas", "Nada: essa chave é para todo mundo"], "A <b>chave privada</b> abre as mensagens: tem de ser secreta. A que todos podem ter é a pública."])
  ];
  mais("m4", "desafio",
    rota("📦 A caixa com o cadeado do site", "Coloque <b>na ordem</b> como a sua mensagem viaja protegida até o site.",
      [["🔓", "O site distribui cadeados abertos (chave pública)"], ["📦", "Você põe a mensagem na caixa e fecha com o cadeado do site"], ["🌐", "A caixa viaja pela internet: ninguém abre no caminho"], ["🗝️", "O site abre com a chave privada, que só ele tem"]],
      "Mensagem entregue em segurança! 📦", "Qualquer pessoa pode fechar o cadeado, mas só o dono da chave privada consegue abrir."));
  mais("m4", "turbo",
    mem("🧩 Jogo da memória da criptografia", [["Chave pública", "O cadeado aberto que todos podem usar"], ["Chave privada", "Só o site tem: abre o cadeado"], ["http://", "Dados sem criptografia"],
      ["https:// 🔒", "Dados viajando cifrados"], ["Interceptar", "Pegar os dados no caminho"], ["Ponta a ponta", "Só quem manda e quem recebe leem a conversa"]],
      "O cadeado protege a viagem dos dados; o nome do site você confere."));

  /* ---------- M5 · senhas ---------- */
  A.m5.gancho = { html: "<p>😱 A senha do Davi era <b>davi2011</b> em tudo: no jogo, na rede social e no e-mail. Um dia, o site do jogo avisou: “houve um <b>vazamento de dados</b>”.</p><p>🤔 O que pode acontecer com as outras contas do Davi? O que ele deve fazer agora?</p>" };
  A.m5.aplicar = [
    msg("🛠️ Na vida real: o vazamento do site do jogo", "🔐 Conta do Davi", [["S", "✅ Faça agora"], ["N", "🚫 Não faça"]],
      "O site do jogo do Davi teve vazamento de dados. Para cada ideia, ele deve fazer ou não?",
      [["Trocar a senha do site do jogo", "S", "A senha que vazou não serve mais."], ["Trocar a senha de todas as contas onde ela se repetia", "S", "Com a mesma senha, as outras contas também estão em risco."],
        ["Ativar a verificação em duas etapas", "S", "Mesmo com a senha, o criminoso precisaria do código no celular."], ["Usar davi2012 como senha nova", "N", "Tem nome e data: continua fraca."],
        ["Mandar a senha nova para o melhor amigo guardar", "N", "Senha é pessoal, nem para o melhor amigo."]],
      "Contas protegidas! 🔐", "Depois de um vazamento: troque a senha do site e de onde ela se repetia, e use senha forte e verificação em duas etapas."),
    VIDA(
      ["Você clicou em “Esqueci a senha”, e o site mandou a <b>senha antiga escrita</b> no e-mail. O que isso mostra?", ["Ele guardava a senha escrita, sem hash", "Ele guardava só o hash da senha", "Ele tem verificação em duas etapas"], "Do <b>hash</b> não dá para voltar à senha. Se ele mandou a senha, é porque ela estava <b>escrita</b> lá. Um site sério manda criar outra."],
      ["Na verificação em duas etapas, além da senha, a conta pede…", ["Um código no celular", "O nome da sua mãe", "A sua idade"], "Além da senha, um <b>código no celular</b>."],
      ["O programa que guarda todas as senhas com segurança, e você decora só uma, é o…", ["Gerenciador de senhas", "Antivírus", "Editor de texto"], "É o <b>gerenciador de senhas</b>."])
  ];
  mais("m5", "desafio",
    sin("💪 Marque só as senhas fortes (inventadas)", "Todas são senhas <b>inventadas</b>, só para treinar. Marque só as <b>fortes</b>.",
      ["Mesa!Chuva8Trem", "Sol#Banana37Rede", "Lua#Verde42Mar"],
      [["987654", "Curta e só números."], ["bia2010", "Tem nome e data."], ["futebol", "Só letras, curta e fácil de adivinhar."]],
      "Senha forte: comprida, misturando maiúsculas, minúsculas, números e símbolos, sem nada pessoal."));
  /* 🔎 conferida à mão (10/12/2026): Lua#Verde42Mar é aplicação da regra da tabela "Senha fraca × Senha forte" */
  A.m5.desafio[A.m5.desafio.length - 1].autonomia = { ok: ["Mesa!Chuva8Trem", "Sol#Banana37Rede", "Lua#Verde42Mar"], onde: "💡 Para começar: tabela Senha fraca × Senha forte e a dica da frase-senha" };
  mais("m5", "turbo",
    mem("🧩 Jogo da memória das senhas", [["Frase-senha", "Palavras misturadas: Gato!Azul7Pula"], ["Hash", "Resumo embaralhado que não dá para desfazer"], ["Verificação em duas etapas", "Senha + código no celular"],
      ["Gerenciador de senhas", "Guarda todas; você decora só uma"], ["Vazamento de dados", "Dados de um site roubados"], ["Senha pessoal", "Nem para o melhor amigo"]],
      "Senha forte, uma para cada conta importante, e proteções extras."));

  /* ---------- M6 · programa por eventos ---------- */
  A.m6.gancho = { html: "<p>🚪 O portão eletrônico do prédio do Rafa abre quando ele aperta o controle. À noite, a luz da garagem acende quando alguém passa.</p><p>🤔 O programa do portão fica perguntando o tempo todo “apertaram? apertaram?”, ou ele <b>espera</b> algo acontecer para agir?</p>" };
  A.m6.aplicar = [
    { tipo: "blocos", titulo: "🛠️ Na vida real: o alarme da sala de informática",
      enunciado: "<p>Programe duas regras do alarme. Use dois blocos <b>quando acontecer</b> (gaveta ⚡ Eventos): <b>quando acontecer 🚪 porta abre</b>, mostrar <b>Sirene tocando!</b>; <b>quando acontecer 🔢 código certo</b>, mostrar <b>Sirene desligada</b>. O portal vai fazer: porta abre → código certo.</p>",
      caixa: ["mostrar", "texto", "evento"],
      eventos: [["🚪 porta abre", "porta"], ["🔢 código certo", "codigo"]], disparos: ["porta", "codigo"],
      esperado: ["Sirene tocando!", "Sirene desligada"], exige: ["evento"],
      solucao: [["quando", "porta", [["mostrar", "Sirene tocando!"]]], ["quando", "codigo", [["mostrar", "Sirene desligada"]]]],
      dicas: ["Arraste dois “quando acontecer” e escolha um evento em cada.", "Dentro de cada um, um “mostrar na tela” com a ação."],
      explicacao: "Cada regra é “quando… faça…”: o evento (a porta, o código) dispara a ação (tocar ou desligar a sirene)." },
    VIDA(
      ["Na regra “quando o sensor perceber movimento, tocar o alarme”, o <b>evento</b> é…", ["Perceber movimento", "Tocar o alarme", "Instalar o sensor"], "O evento é o que acontece: o <b>sensor perceber movimento</b>. Tocar o alarme é a ação."],
      ["No jogo, “quando aperto a tecla, o personagem pula”. A <b>ação</b> é…", ["O personagem pular", "Apertar a tecla", "Ligar o computador"], "A ação é o que o programa faz: <b>pular</b>."],
      ["Depois de escrever as regras “quando… faça…”, o próximo passo do projeto é…", ["Testar cada regra", "Apagar as regras", "Apresentar sem testar"], "1) eventos; 2) ações; 3) regras; 4) <b>testar</b>; 5) apresentar."])
  ];
  mais("m6", "desafio",
    msg("⚡ Evento ou ação?", "⚡ Programa por eventos", [["E", "⚡ Evento (QUANDO…)"], ["A", "🎬 Ação (FAÇA…)"]],
      "Cada parte das regras é o evento (o que acontece) ou a ação (o que o programa faz)?",
      [["Clicar no botão “Entrar”", "E", "É o que acontece."], ["Conferir a senha", "A", "É o que o programa faz."], ["Errar a senha 3 vezes", "E", "É o que acontece."],
        ["Bloquear a conta por 5 minutos", "A", "É o que o programa faz."], ["O relógio marcar 7h", "E", "É o que acontece."], ["Desligar o alarme da porta", "A", "É o que o programa faz."]],
      "Mandou bem! ⚡", "QUANDO (evento) acontece algo, o programa FAZ (ação) alguma coisa."));
  mais("m6", "turbo",
    { tipo: "blocos", titulo: "🔴 A regra 3: código errado 3 vezes",
      enunciado: "<p>A variável <b>erros</b> começa em 0. Dentro do bloco <b>⚡ quando acontecer ❌ código errado</b>: alterar erros por 1, mostrar <b>Código errado</b> e, <b>se erros = 3</b>, mostrar <b>Aviso enviado ao professor</b>. O portal vai errar o código 3 vezes:</p><p><b>Código errado</b><br><b>Código errado</b><br><b>Código errado</b><br><b>Aviso enviado ao professor</b></p>",
      caixa: ["mostrar", "texto", "numero", "variavel", "se", "comparar", "evento"],
      eventos: [["❌ código errado", "errado"]], disparos: ["errado", "errado", "errado"],
      inicio: [["definir", "erros", 0]],
      esperado: ["Código errado", "Código errado", "Código errado", "Aviso enviado ao professor"], exige: ["evento", "se"],
      solucao: [["definir", "erros", 0], ["quando", "errado", [["mudar", "erros", 1], ["mostrar", "Código errado"], ["se", ["=", v("erros"), 3], [["mostrar", "Aviso enviado ao professor"]]]]]],
      dicas: ["Dentro do “quando acontecer ❌”: alterar erros por 1, mostrar e depois o se.", "O se fica dentro do quando, embaixo do mostrar."],
      explicacao: "Os blocos de dentro do “quando acontecer” rodam a cada erro; a variável conta os erros, e na 3ª vez a condição fica verdadeira: o aviso vai para o professor." });

  /* ---------- M7 · ransomware e backup ---------- */
  A.m7.gancho = { html: "<p>🏥 Num hospital, os computadores amanheceram com todos os arquivos virando letras sem sentido. Na tela, uma mensagem: “pague para ter os arquivos de volta”.</p><p>🤔 O que aconteceu? Pagar resolve? O que teria salvado o hospital?</p>" };
  A.m7.aplicar = [
    msg("🛠️ Na vida real: o plano de backup da Lara segue a regra 3-2-1?", "💾 Backup da Lara", [["S", "✅ Está certo"], ["N", "⚠️ Está errado"]],
      "A Lara fez um plano de backup para os trabalhos da escola. Cada parte do plano está certa?",
      [["Ter o original e mais 2 cópias (3 cópias ao todo)", "S", "É o 3 da regra 3-2-1."], ["Guardar no computador e num HD externo (2 tipos diferentes)", "S", "É o 2 da regra."],
        ["Uma cópia na nuvem, fora de casa", "S", "É o 1 da regra."], ["Deixar o HD externo sempre ligado ao computador", "N", "Ligado, o ransomware pode cifrar a cópia também."],
        ["Guardar as 3 cópias no mesmo computador", "N", "Precisa de 2 tipos diferentes e 1 cópia fora de casa."]],
      "Backup de respeito! 💾", "Regra 3-2-1: 3 cópias, 2 tipos de armazenamento, 1 fora de casa. E o HD externo fica desligado depois do backup."),
    VIDA(
      ["O computador da prefeitura pede <b>resgate</b>, mas há uma cópia de ontem, fora do prédio. O que fazer?", ["Limpar o computador e usar a cópia", "Pagar para não perder o de hoje", "Ligar a cópia no computador infectado"], "Primeiro limpa, depois recupera a <b>cópia</b>. Ligada antes, ela pode ser cifrada também."],
      ["O ransomware acabou de atacar um computador da escola. Qual é a <b>primeira</b> atitude?", ["Tirar o computador da rede", "Pagar o resgate", "Ligar o HD do backup nele"], "Fora da rede, ele não passa para os outros. Depois: avisar, limpar e recuperar a <b>cópia</b>."],
      ["Depois do backup, o HD externo deve ficar…", ["Desligado do computador", "Sempre ligado", "Na tomada da cozinha"], "Ligado, o ransomware pode cifrar a cópia também: deixe <b>desligado</b>."])
  ];
  mais("m7", "desafio",
    rota("🧯 Fui atacado por ransomware: e agora?", "O computador foi atacado, mas a Lara tinha backup. Coloque os passos <b>na ordem</b>.",
      [["🚫", "Não pagar o resgate"], ["🧹", "Apagar o computador infectado"], ["💾", "Ligar o HD externo e recuperar os arquivos da cópia"], ["🔌", "Desligar de novo o HD externo depois de usar"]],
      "Arquivos recuperados! 🎉", "Com backup, não precisa pagar: apaga o computador infectado e recupera tudo da cópia."));
  mais("m7", "turbo",
    mem("🧩 Jogo da memória do backup", [["Ransomware", "Sequestra os arquivos e pede resgate"], ["Resgate", "O dinheiro que o criminoso pede"], ["Backup", "Cópia dos arquivos: o remédio"],
      ["3", "Ter 3 cópias"], ["2", "Em 2 tipos de armazenamento"], ["1", "1 cópia fora de casa"]],
      "Regra 3-2-1: 3 cópias, 2 tipos, 1 fora de casa."));

  /* ---------- M8 · esteganografia ---------- */
  A.m8.gancho = { html: "<p>📜 O Caio recebeu um bilhete normalzinho do primo: “Saí cedo hoje. Ontem choveu muito. Levei o guarda-chuva.”. Só depois ele percebeu que as primeiras letras formavam uma palavra!</p><p>🤔 Como esconder uma mensagem sem ninguém nem perceber que ela existe?</p>" };
  A.m8.aplicar = [
    msg("🛠️ Na vida real: criptografia ou esteganografia?", "🔍 Segredos", [["C", "🔐 Criptografia"], ["E", "🙈 Esteganografia"]],
      "Na criptografia, todo mundo vê que existe um segredo, mas não consegue ler. Na esteganografia, ninguém nem percebe que ele está lá. Qual é cada caso?",
      [["Um papel escrito “XOD”", "C", "Dá para ver que é um segredo, mas está embaralhado."], ["Um bilhete normal em que as primeiras letras formam uma palavra", "E", "A mensagem está escondida (acróstico)."],
        ["Uma foto que guarda letras em pequenas mudanças dos pixels", "E", "O olho não percebe a diferença na foto."], ["Uma conversa protegida com criptografia de ponta a ponta", "C", "A mensagem existe, mas está cifrada."],
        ["A marca d’água invisível num filme", "E", "Fica escondida para mostrar quem é o dono."]],
      "Olhar de espião! 🔍", "Criptografia embaralha; esteganografia esconde."),
    VIDA(
      ["No bilhete “Saí cedo hoje. Ontem choveu muito. Levei o guarda-chuva.”, a palavra escondida é…", ["SOL", "SIM", "LUZ"], "As primeiras letras: <b>S</b>aí, <b>O</b>ntem, <b>L</b>evei = SOL."],
      ["Um fotógrafo quer provar que a foto é dele, <b>sem estragar</b> a imagem. O que ele usa?", ["Marca d’água invisível", "Um texto grande no meio", "A cifra de César"], "A <b>marca d’água invisível</b> fica escondida nos pixels: isso é esteganografia."],
      ["Como esconder letras numa foto digital?", ["Mudando bem pouco alguns pixels", "Escrevendo por cima da foto", "Apagando metade da foto"], "Cada <b>pixel</b> é guardado em números; mudando pouquinho, o olho não percebe."])
  ];
  mais("m8", "desafio",
    { tipo: "tabela", titulo: "🟡 Ache a palavra escondida (acróstico)",
      enunciado: "<p>Leia a primeira letra de cada linha, de cima para baixo, e escreva a palavra escondida.</p>",
      colunas: ["Bilhete", "Palavra escondida"],
      linhas: [["Bom dia! / Olhe o céu. / Logo eu volto. / Até mais.", { r: "BOLA", tipo: "letras" }], ["Pão na cesta. / Arroz no fogão. / Tem suco na geladeira. / Orégano na pizza. / Sobremesa depois.", { r: "PATOS", tipo: "letras" }],
        ["Vou sair às 7. / Irmão vem junto. / Dorme cedo. / Amanhã eu volto.", { r: "VIDA", tipo: "letras" }]],
      explicacao: "B-O-L-A · P-A-T-O-S · V-I-D-A: as primeiras letras escondem a mensagem." });
  mais("m8", "turbo",
    mem("🧩 Jogo da memória: esconder ou embaralhar?", [["Criptografia", "A mensagem aparece, mas embaralhada"], ["Esteganografia", "A mensagem fica escondida dentro de outra coisa"], ["Acróstico", "As primeiras letras formam a palavra"],
      ["Pixel", "Cada ponto da foto, guardado em números"], ["Marca d’água invisível", "Mostra quem é o dono da foto"], ["Mensageiro da Grécia antiga", "Recado escrito na cabeça raspada"]],
      "Esteganografia esconde a mensagem; criptografia embaralha."));
})();

/* ---------- ✨ Melhorias do 2º bimestre (27/12/2026, aprovadas pelo professor): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-2bim"]; if (!A) return;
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

  /* M1 · malwares */
  bonus("m1", tira("m1", "turbo", 0)); tira("m1", "turbo", 0); tira("m1", "desafio", 1);   // a memória e os cuidados repetiam o Básico
  A.m1.desafio.push(M("🚪 Por qual porta o malware entrou?", "🔍 Investigação da turma", [["S", "🌐 Site desconhecido"], ["L", "🔗 Link de mensagem"], ["P", "🔌 Pen drive"], ["F", "📲 App fora da loja"]], "Leia o que aconteceu antes do problema e descubra a entrada.", [["A Lara abriu o pen drive que achou no pátio.", "P", "Pen drive de desconhecido é entrada."], ["O Davi baixou o “filme grátis completo” de um site qualquer.", "S", "Arquivo de site desconhecido."], ["A tia tocou em “Você ganhou! Veja aqui”, que chegou pelo celular.", "L", "Link de mensagem estranha."], ["O Caio instalou o jogo por um arquivo, sem usar a loja oficial.", "F", "Fora da loja, ninguém conferiu o aplicativo."]],
    "Site, link, pen drive e aplicativo fora da loja: as quatro portas do malware."),
  L("Cada cuidado fecha uma porta", "Ligue a atitude ao <strong>motivo</strong>.", [["Atualizar o sistema", "Fecha as falhas que o malware usa"], ["Usar antivírus", "Procura e bloqueia programas do mal"], ["Baixar da loja oficial", "Os aplicativos passam por verificação"], ["Desconfiar do “grátis demais”", "É a isca do cavalo de Troia"]], "Um cuidado só não basta: cada um protege de um jeito."),
  M("🦠 Vírus ou 🐛 worm?", "🏫 Aconteceu na rede da escola", [["V", "🦠 Vírus"], ["W", "🐛 Worm"]], "O vírus precisa que alguém <strong>abra</strong> o arquivo. O worm anda <strong>sozinho</strong>.", [["Só pegou quem abriu o arquivo do trabalho.", "V", "Precisou de alguém abrindo."], ["Ninguém clicou em nada, e 20 computadores pegaram.", "W", "Andou sozinho pela rede."], ["Está grudado num documento.", "V", "O vírus se prende a arquivos."], ["Passou de sala em sala durante a noite, com tudo fechado.", "W", "Não precisou de ninguém."]], "Pergunte: alguém precisou abrir? Sim: vírus. Não: worm."));
  A.m1.turbo.push(T("🐛 O worm que dobra a cada minuto", "Um worm entrou em <strong>1 computador</strong>. A cada minuto, o número de infectados <strong>dobra</strong>. Multiplique por 2 a cada minuto.", ["Tempo", "Infectados"], [["Depois de 1 minuto", null, "2"], ["Depois de 3 minutos", null, "8"], ["Depois de 5 minutos", null, "32"], ["Se a rede for desligada no minuto 2, quantos ficam?", null, "4"]], "1 → 2 → 4 → 8 → 16 → 32.", "Em 5 minutos, 1 vira 32! Por isso o primeiro passo contra um worm é tirar o computador da rede."),
  O("Celular estranho: plano de ação", "O celular da avó encheu de anúncios. Regra: primeiro <strong>ache e tire</strong> o culpado; depois <strong>limpe</strong> com o antivírus; depois <strong>feche as falhas</strong> com a atualização; por último, <strong>ensine</strong> a avó.", ["Descobrir qual aplicativo entrou por último", "Desinstalar o aplicativo suspeito", "Passar o antivírus", "Atualizar o sistema e os aplicativos", "Ensinar a avó a usar só a loja oficial"], "Antes de desinstalar, é preciso achar o suspeito.", "Achar → desinstalar → antivírus → atualizar → prevenir para não acontecer de novo."),
  S("O que NÃO é malware?", "Nem todo problema é malware. Marque os que <strong>não</strong> são.", [["A bateria descarregou depois de um dia de uso", true], ["O Wi-Fi caiu porque faltou luz", true], ["A loja oficial pediu para atualizar um aplicativo", true], ["Anúncios abrem sozinhos fora dos aplicativos", "Isso é sinal de adware."], ["Um programa escondido mandou para outra pessoa o que você digitou", "Isso é spyware."]], "Procure os problemas que têm uma causa comum.", "Bateria, falta de luz e atualização são normais. Anúncio do nada é adware; programa que lê o que você digita é spyware."));

  /* M2 · ataques */
  tira("m2", "turbo", 1);   // os sinais de golpe já estão no Básico
  A.m2.desafio.push(L("Ataque e defesa", "Ligue cada ataque à <strong>melhor defesa</strong>.", [["Força bruta", "Senha longa e misturada"], ["Phishing", "Conferir o endereço antes de clicar"], ["Ligação “do banco” pedindo o código", "Desligar e ligar para o número oficial"], ["DDoS contra o site da loja", "Dividir os acessos entre muitos computadores"]], "Cada ataque tem um ponto fraco. A defesa certa mira nele."),
  S("O “filho” pediu um Pix: como conferir?", "“Mãe, este é o meu número novo. Manda 200 reais, é urgente!” O que ajuda a descobrir a verdade?", [["Ligar para o número antigo dele", true], ["Fazer uma pergunta que só ele sabe", true], ["Mostrar a mensagem a alguém da família", true], ["Ligar para o número novo da mensagem", "Quem atende é o próprio golpista."], ["Fazer o Pix e perguntar depois", "Depois do Pix, é difícil ter o dinheiro de volta."]], "Use um contato que você já tinha antes da mensagem.", "Confira sempre por um caminho que o golpista não controla."));
  A.m2.turbo.push(T("🔢 Mais um número, 10 vezes mais", "Só com números, cada posição tem 10 opções. <strong>Regra:</strong> multiplique 10 × 10 × …, uma vez para cada posição.", ["Senha só de números", "Combinações"], [["2 números", null, "100"], ["3 números", null, "1000"], ["5 números", null, "100000"], ["6 números", null, "1000000"]], "Escreva o 1 e tantos zeros quantas forem as posições.", "2 números: 100 · 3: 1000 · 5: 100000 · 6: 1000000. Cada número a mais multiplica por 10. Por isso senha longa cansa a força bruta."),
  C("Tem programa do mal ou só conversa? (com a Missão 1 🔁)", "Alguns ataques usam um <strong>programa</strong>; outros enganam a <strong>pessoa</strong>.", [["P", "Malware", "🦠", "um programa"], ["G", "Engenharia social", "🎭", "engana a pessoa"]], [["Spyware que lê o que você digita", "👀", "P"], ["Ligação pedindo o código do SMS", "📞", "G"], ["Worm na rede da escola", "🐛", "P"], ["“Pague a taxa e receba o prêmio”", "🎁", "G"], ["Jogo grátis com um programa escondido", "🐴", "P"], ["Falsa professora pedindo a sua senha", "👩‍🏫", "G"]], "Contra o programa: antivírus e atualização. Contra a conversa: calma e conferência."));
  bonus("m2", CA("caça-palavras do golpe", 11, [["PHISHING", "Mensagem ou site falso que serve de isca"], ["PRESSA", "“Agora! Só hoje!”: sinal de golpe"], ["GOLPE", "Enganar alguém para tirar vantagem"], ["COMBINACAO", "Cada senha possível (sem cedilha e sem til)"], ["DDOS", "Milhares de acessos para derrubar um site"]], "Pressa é sinal de golpe. Phishing usa isca; a força bruta testa cada combinação; o DDoS derruba o site."));

  /* M3 · César */
  poe("m3", "desafio", 1, M("Cifrar ou decifrar?", "🔤 Oficina da cifra", [["C", "🔒 Cifrar"], ["D", "🔓 Decifrar"]], "Uma palavra esconde; a outra revela. Qual é cada caso?", [["LUA virou OXD.", "C", "A mensagem normal ficou secreta."], ["OXD virou LUA.", "D", "A secreta voltou ao normal."], ["As letras andam para a frente.", "C", "Andar para a frente esconde."], ["As letras voltam as casas.", "D", "Voltar revela."], ["Quero ler o bilhete secreto que recebi.", "D", "Ler é revelar."]], "Cifrar: anda para a frente. Decifrar: volta."));
  A.m3.desafio.push(T("Conte as casas", "Cada letra anda o número de casas da chave. Conte no alfabeto: A B C D E F G H I J…", ["Letra e chave", "Letra cifrada"], [["A com a chave 5", ["E", "F", "G"], "F"], ["D com a chave 4", ["G", "H", "I"], "H"], ["B com a chave 1", ["A", "C", "D"], "C"], ["Y com a chave 3 (depois do Z, volta ao A)", ["A", "B", "C"], "B"]], "Não conte a letra de saída: A com a chave 1 já é o B.", "A → F, D → H, B → C. E o Y: Z, A, B."));
  A.m3.turbo.push(T("Quanto demora a força bruta? (com a Missão 2 🔁)", "Só há 25 chaves para testar. <strong>Divida</strong> o total de chaves pelas chaves de cada minuto.", ["Situação", "Resposta"], [["Testando 5 chaves por minuto, quantos minutos para todas?", null, "5"], ["5 amigos dividem as 25 chaves. Quantas para cada um?", null, "5"], ["Começando da chave 1, em que tentativa acho a chave 3?", null, "3"], ["Um computador testa 25 chaves por segundo. Quantos segundos?", null, "1"]], "25 dividido por 5 é…", "Com poucas chaves, qualquer um quebra a cifra. As de hoje têm tantas chaves que levaria anos."),
  M("Este segredo está bem guardado?", "🗝️ A chave é o segredo", [["S", "✅ Está"], ["N", "🚨 Não está"]], "Pense: quem consegue ler a mensagem?", [["O bilhete foi cifrado, e a chave foi escrita no mesmo papel.", "N", "Quem acha o papel acha a chave."], ["Só eu e a Bia sabemos a chave da nossa brincadeira.", "S", "Para uma brincadeira, está ótimo."], ["A senha do banco foi cifrada com César.", "N", "São 25 chaves: cai em minutos."], ["A conversa do aplicativo usa criptografia forte.", "S", "Ninguém testa todas as chaves dela."]], "Cifra boa precisa de duas coisas: muitas chaves possíveis e chave bem guardada."));
  bonus("m3", ME("memória da cifra", [["Cifrar", "Esconder a mensagem"], ["Decifrar", "Revelar a mensagem"], ["Chave", "O número de casas"], ["Texto claro", "A mensagem normal"], ["Texto cifrado", "A mensagem embaralhada"], ["Júlio César", "O general romano que usava a cifra"]], "Texto claro → cifrar com a chave → texto cifrado → decifrar com a chave → texto claro."));

  /* M4 · HTTPS */
  { const mm = tira("m4", "turbo", 1), comp = tira("m4", "turbo", 0); bonus("m4", mm); tira("m4", "desafio", 1); A.m4.desafio.push(   // a rota da caixa era igual à da Mão na massa
    C("O que o https garante?", "Um site começa com <strong>https</strong>. O que isso garante e o que <strong>não</strong> garante?", [["S", "Garante", "✅", "o https cuida"], ["N", "Não garante", "❌", "você precisa conferir"]], [["Ninguém lê os dados no caminho", "🛣️", "S"], ["O dono do site é honesto", "🙋", "N"], ["A conversa vai cifrada", "🔐", "S"], ["O produto vai chegar", "📦", "N"], ["O nome do site está certo", "🔤", "N"], ["Quem intercepta só vê bagunça", "🔀", "S"]], "O https cuida do caminho. Se o site é de confiança, quem confere é você, pelo nome."),
    M("💬 Ponta a ponta: quem consegue ler?", "👵 Mensagem da Júlia para a avó", [["S", "👀 Lê"], ["N", "🙈 Não lê"]], "A conversa tem criptografia de <strong>ponta a ponta</strong>.", [["A Júlia, que mandou", "S", "É uma das pontas."], ["A avó, que recebeu", "S", "É a outra ponta."], ["A empresa do aplicativo", "N", "Nem ela tem a chave."], ["Alguém no Wi-Fi da praça", "N", "Só vê letras embaralhadas."], ["O provedor da internet", "N", "Ele só leva os dados."]], "Ponta a ponta: só quem manda e quem recebe."), comp); }
  A.m4.turbo.push(L("César × hoje (com a Missão 3 🔁)", "O que mudou em 2 mil anos de segredos? Ligue.", [["Quantas chaves tem a cifra de César?", "Só 25"], ["Quantas chaves tem a criptografia de hoje?", "Tantas que levaria anos para testar"], ["No César, quem cifra e quem decifra usam…", "A mesma chave"], ["No cadeado aberto, para fechar e abrir usam…", "Duas chaves: a pública e a privada"]], "Com tantas chaves possíveis, a criptografia de hoje resiste à força bruta. E, com a pública e a privada, ninguém precisa combinar um segredo antes."),
  T("O que o curioso vê?", "Alguém tenta espiar os seus dados. O que essa pessoa consegue ver?", ["Situação", "Ela vê…"], [["Site http://, sem o S: quem intercepta vê", ["o que você digitou", "uma bagunça de letras"], "o que você digitou"], ["Site https verdadeiro: quem intercepta vê", ["o que você digitou", "uma bagunça de letras"], "uma bagunça de letras"], ["Site FALSO com https: o golpista, dono do site, vê", ["o que você digitou", "uma bagunça de letras"], "o que você digitou"], ["Conversa de ponta a ponta: a empresa vê", ["o que você digitou", "uma bagunça de letras"], "uma bagunça de letras"]], "No site falso, o golpista não está no caminho: ele é a chegada.", "O https protege o caminho. Se a chegada é um golpista, ele recebe tudo aberto. Por isso o nome do site importa tanto."),
  O("Comprar com segurança (com a Missão 2 🔁)", "Coloque em ordem a compra segura.", ["Digitar o endereço da loja, sem usar link de mensagem", "Conferir o https e o nome, letra por letra", "Escolher o produto e digitar os dados", "Guardar o comprovante da compra"], "Antes de digitar qualquer dado, confira onde você está.", "Entrar pelo endereço certo → conferir → comprar → guardar o comprovante."));
  { const nota = " Alguns navegadores mostram outro desenho no lugar do 🔒: o que vale é o endereço ter <b>https</b> e o nome estar certo."; A.m4.aplicar[0].explicacao += nota; A.m4.desafio[0].explicacao = (A.m4.desafio[0].explicacao || "O cadeado só mostra que a conversa é cifrada.") + nota; }

  /* M5 · senhas */
  bonus("m5", tira("m5", "turbo", 1));
  A.m5.desafio.push(T("🩺 O que falta nesta senha?", "Todas são inventadas, só para treinar. Qual conserto cada uma precisa?", ["Senha", "Conserto"], [["Gato#7", ["ficar mais comprida", "ter números e símbolos", "tirar o nome e a data"], "ficar mais comprida"], ["CasaVerdeAmarela", ["ficar mais comprida", "ter números e símbolos", "tirar o nome e a data"], "ter números e símbolos"], ["Davi#15Marco2011", ["ficar mais comprida", "ter números e símbolos", "tirar o nome e a data"], "tirar o nome e a data"], ["Az!9", ["ficar mais comprida", "ter números e símbolos", "tirar o nome e a data"], "ficar mais comprida"]], "Confira: 12 caracteres, mistura e nada pessoal.", "Gato#7 e Az!9 são curtas. CasaVerdeAmarela só tem letras. Davi#15Marco2011 é longa, mas tem nome e aniversário."),
  M("🛡️ Qual proteção salvou a conta?", "🔐 Ainda bem que tinha…", [["H", "🔀 Hash"], ["D", "📲 Duas etapas"], ["G", "🗝️ Gerenciador"]], "Leia o que aconteceu e descubra a proteção.", [["Roubaram os dados do site, mas só acharam resumos embaralhados.", "H", "O hash não dá para desfazer."], ["Descobriram a senha, mas faltou o código do celular.", "D", "Senha sozinha não entra."], ["Tenho 20 senhas diferentes e decoro só uma.", "G", "Ele guarda todas com segurança."], ["Chegou um código que eu não pedi. Troquei a senha na hora!", "D", "Código sem pedir: alguém tem a sua senha e parou na 2ª etapa."]], "Hash protege no site; duas etapas protegem na entrada; o gerenciador ajuda a ter uma senha para cada conta."));
  A.m5.turbo.push(T("🔢 Mais opções, mais difícil (com a Missão 2 🔁)", "Quantas opções existem para <strong>cada posição</strong> da senha? Some os grupos: 26 letras minúsculas, 26 maiúsculas e 10 números.", ["A senha usa…", "Opções"], [["Só números", null, "10"], ["Só minúsculas", null, "26"], ["Minúsculas e maiúsculas", null, "52"], ["Minúsculas, maiúsculas e números", null, "62"]], "Some: 26 + 26 + 10.", "Números: 10. Minúsculas: 26. Com maiúsculas: 26 + 26 = 52. Com números: 52 + 10 = 62. Com símbolos, ainda mais. Misturar cansa a força bruta."),
  C("Hash ou cifra? (com a Missão 3 🔁)", "Os dois embaralham. A diferença: a cifra <strong>volta</strong> com a chave; o hash <strong>não volta</strong>.", [["C", "Cifra", "🔁", "volta com a chave"], ["H", "Hash", "➡️", "não volta"]], [["Guarda a senha num site sério", "🔑", "H"], ["LUA vira OXD e depois volta a ser LUA", "🌙", "C"], ["O site só compara dois resumos", "⚖️", "H"], ["O amigo precisa ler a mensagem no fim", "💬", "C"], ["Nem o dono do site descobre a senha", "🙈", "H"], ["Usa uma chave para revelar", "🗝️", "C"]], "Mensagem precisa ser lida depois: cifra. Senha só precisa ser conferida: hash."));

  /* M6 · eventos */
  A.m6.desafio[1] = L("⚡ Eventos do dia a dia", "Ligue o <strong>evento</strong> à <strong>ação</strong>.", [["O aluno passa o cartão na catraca", "A catraca libera a entrada"], ["A sala passa de 25 graus", "O ar-condicionado liga"], ["O ônibus chega perto do ponto", "O aplicativo avisa no celular"], ["O jogador aperta o botão", "O personagem pula"]], "Tudo isso são regras “quando… faça…”. Repare: o programa fica esperando o evento.");   // antes repetia os exemplos do Básico
  A.m6.desafio.push(M("🚨 A regra 1 dispara?", "Regra 1: QUANDO a porta abrir depois das 18h, FAÇA tocar a sirene", [["S", "🚨 Toca"], ["N", "🤫 Fica quieto"]], "O computador segue a regra ao pé da letra. O que acontece?", [["A porta abre às 19h.", "S", "É porta e é depois das 18h."], ["A porta abre às 10h.", "N", "É cedo: falta o “depois das 18h”."], ["A janela bate às 20h.", "N", "A regra só fala da porta. Será que falta uma regra?"], ["A porta abre às 18h30.", "S", "18h30 já é depois das 18h."], ["São 22h, e ninguém mexe na porta.", "N", "Sem evento, não há ação."]], "As duas partes precisam acontecer: a porta abrir e o horário. E a janela mostrou que o projeto precisa de mais uma regra."));
  A.m6.turbo.push(T("📦 A variável erros", "A variável <strong>erros</strong> começa em <strong>0</strong>. Código errado <strong>soma 1</strong>; código certo <strong>volta para 0</strong>. Quanto ela vale depois de cada passo?", ["O que aconteceu", "erros"], [["Alguém digitou errado", null, "1"], ["Digitou errado outra vez", null, "2"], ["Digitou certo", null, "0"], ["Digitou errado 3 vezes seguidas", null, "3"]], "Siga a tabela de cima para baixo: cada linha continua a anterior.", "0 → 1 → 2 → 0 → 3. Quando chega a 3, a regra manda o aviso ao professor."),
  S("🔐 Regras para proteger uma conta (com as Missões 2 e 5 🔁)", "Marque as regras que deixam a conta <strong>mais segura</strong>.", [["Quando errar a senha 5 vezes, bloquear por 5 minutos", true], ["Quando entrar de um celular novo, pedir o código", true], ["Quando a senha for trocada, avisar o dono", true], ["Quando errar a senha, mostrar a senha certa", "Entrega a senha para o ladrão!"], ["Quando alguém pedir o código, enviar para essa pessoa", "É o que o golpista quer."]], "Pergunte: esta regra ajuda o dono ou o ladrão?", "Bloquear para a força bruta, pedir a 2ª etapa e avisar o dono. Mostrar a senha ou entregar o código ajuda o ladrão."));
  bonus("m6", CA("caça-palavras dos eventos", 10, [["EVENTO", "Algo que acontece e o programa percebe"], ["ACAO", "O que o programa faz (sem cedilha e sem til)"], ["SENSOR", "Peça que percebe movimento, luz ou temperatura"], ["REGRA", "Quando… faça…"], ["VARIAVEL", "Caixinha com nome que guarda um valor (sem acento)"]], "O sensor percebe o evento, a regra diz a ação e a variável conta quantas vezes aconteceu."));

  /* M7 · ransomware */
  { const mm = tira("m7", "turbo", 1), comp = tira("m7", "turbo", 0); bonus("m7", mm); tira("m7", "desafio", 1); A.m7.desafio.push(   // a rota repetia a ordem do 1º Desafio
    M("💾 Este backup salva?", "🆘 O ransomware atacou o computador", [["S", "✅ Salva"], ["N", "❌ Não salva"]], "Cada pessoa tinha uma cópia. Ela serve depois do ataque?", [["Um HD externo, desligado depois da cópia", "S", "Longe do ataque, a cópia ficou inteira."], ["Uma pasta “cópia” no mesmo computador", "N", "O ransomware cifrou tudo que estava lá."], ["Os arquivos na nuvem, copiados ontem", "S", "É a cópia fora de casa."], ["Um HD externo que ficou ligado no computador", "N", "Ligado, ele foi cifrado também."], ["Um pen drive na gaveta da avó", "S", "Estava desligado e em outra casa."]], "Cópia boa fica longe do computador: desligada, em outra casa ou na nuvem."), comp,
    T("Este plano segue a regra 3-2-1?", "Lembre: <strong>3</strong> cópias (com o original), <strong>2</strong> tipos, <strong>1</strong> fora de casa.", ["Onde estão os arquivos", "O plano"], [["Computador + HD externo + nuvem", ["segue a regra", "falta a cópia fora de casa", "falta quase tudo: só há 1 cópia"], "segue a regra"], ["Computador + HD + pen drive, tudo na mesma casa", ["segue a regra", "falta a cópia fora de casa", "falta quase tudo: só há 1 cópia"], "falta a cópia fora de casa"], ["Só no celular", ["segue a regra", "falta a cópia fora de casa", "falta quase tudo: só há 1 cópia"], "falta quase tudo: só há 1 cópia"], ["Computador da escola + pen drive em casa + nuvem", ["segue a regra", "falta a cópia fora de casa", "falta quase tudo: só há 1 cópia"], "segue a regra"]], "Conte as cópias e depois veja se alguma está em outro lugar.", "Só no celular: 1 cópia, falta quase tudo. Tudo na mesma casa: se ela pega fogo ou é roubada, as três cópias somem juntas. Por isso o 1.")); }
  A.m7.turbo.push(C("Que malware é este? (com a Missão 1 🔁)", "Três computadores, três malwares. Descubra pelo sinal.", [["R", "Ransomware", "💰", "pede resgate"], ["A", "Adware", "📢", "propagandas"], ["S", "Spyware", "👀", "espiona"]], [["As fotos não abrem, e pedem dinheiro", "🖼️", "R"], ["Anúncio até na calculadora", "🧮", "A"], ["Alguém sabe tudo o que digitei", "⌨️", "S"], ["Aparece: “pague em 24 horas”", "⏳", "R"], ["Usaram a minha senha, e eu não contei", "🔑", "S"], ["Janelas de propaganda sem parar", "🪟", "A"]], "Pede dinheiro: ransomware. Mostra anúncio: adware. Fica escondido, lendo tudo: spyware."),
  T("Quanto trabalho se perdeu?", "O ataque foi na <strong>sexta de manhã</strong>. Quanto cada pessoa perdeu?", ["Quando fazia backup", "Perdeu…"], [["Todo dia, à noite", ["só o que fez hoje", "quase a semana toda", "tudo"], "só o que fez hoje"], ["Só no domingo à noite", ["só o que fez hoje", "quase a semana toda", "tudo"], "quase a semana toda"], ["Nunca fez", ["só o que fez hoje", "quase a semana toda", "tudo"], "tudo"]], "Volte no tempo até a última cópia.", "A cópia salva tudo até o dia em que foi feita. Quanto mais frequente, menos se perde."),
  S("Por que não pagar o resgate?", "Marque os motivos <strong>verdadeiros</strong>.", [["O criminoso pode não devolver nada", true], ["O dinheiro ajuda a fazer novos ataques", true], ["Quem tem backup recupera sem pagar", true], ["Pagar limpa o computador", "O malware continua lá: é preciso apagar o sistema."], ["Pagar evita novos ataques", "Quem paga pode virar alvo de novo."]], "Pense no que o criminoso ganha e no que ele garante.", "Pagar não garante nada, financia o crime e não limpa o computador. O remédio é o backup."));

  /* M8 · esteganografia */
  tira("m8", "turbo", 1); bonus("m8", tira("m8", "turbo", 0));
  poe("m8", "desafio", 1, S("Onde dá para esconder sem ninguém notar?", "Na esteganografia, quem olha <strong>não percebe</strong> que há um segredo. Marque os bons esconderijos.", [["Na primeira letra de cada linha", true], ["Na última letra de cada linha", true], ["Nos números dos pixels de uma foto", true], ["Num cartaz escrito “MENSAGEM SECRETA”", "Todo mundo percebe que há um segredo."], ["Num bilhete escrito XOD VRO", "Está embaralhado, mas dá para ver o segredo: é criptografia."]], "Pergunte: alguém desconfiaria?", "Letras de um texto comum e pixels passam despercebidos. Cartaz e letras embaralhadas chamam atenção."));
  A.m8.turbo = [T("✍️ Agora você esconde: a palavra é PAZ", "Monte o bilhete. A <strong>primeira letra</strong> de cada linha precisa formar <strong>PAZ</strong>.", ["Linha", "Frase"], [["Linha 1", ["Passei na padaria.", "Fui à padaria.", "Comprei o pão."], "Passei na padaria."], ["Linha 2", ["O pão está quente.", "Ainda está quente.", "Está bem quente."], "Ainda está quente."], ["Linha 3", ["Guardei um para você.", "Você vai gostar.", "Zeca mandou um abraço."], "Zeca mandou um abraço."]], "Olhe só a primeira letra de cada frase.", "Passei · Ainda · Zeca = PAZ. Quem lê só vê um bilhete comum."),
    { tipo: "cesar", titulo: "Segredo duplo: escondido e cifrado (com a Missão 3 🔁)", chaveInicial: 3, enunciado: "<p>Bilhete: <strong>S</strong>aí cedo. <strong>D</strong>eixei o livro. <strong>C</strong>omprei pão.</p><p>As primeiras letras dão <strong>SDC</strong>, que ainda está cifrado com a <strong>chave 3</strong>. Decifre as duas palavras (a segunda veio em outro bilhete).</p>", tarefas: [{ tipo: "decifrar", claro: "PAZ", cifrado: "SDC" }, { tipo: "decifrar", claro: "LIVRO", cifrado: "OLYUR" }], dicas: ["Volte 3 casas em cada letra: S → R, Q, P."], explicacao: "SDC → PAZ e OLYUR → LIVRO. Esconder e cifrar juntos: quem acha o bilhete não percebe, e quem percebe não lê." },
    C("Qual técnica protege? (com as Missões 3, 5 e 7 🔁)", "Quatro técnicas do bimestre. Qual resolve cada caso?", [["C", "Criptografia", "🔐", "embaralha a mensagem"], ["H", "Hash", "🔀", "resumo da senha"], ["B", "Backup", "💾", "cópia de segurança"], ["E", "Esteganografia", "🕵️", "esconde a mensagem"]], [["A conversa do aplicativo", "💬", "C"], ["A senha guardada no site", "🔑", "H"], ["As fotos copiadas para a nuvem", "☁️", "B"], ["O nome do dono invisível na foto", "🖼️", "E"], ["O trabalho copiado no pen drive", "📝", "B"], ["Um acróstico num poema", "📜", "E"]], "Ler só quem pode: criptografia. Conferir senha: hash. Não perder: backup. Não perceber: esteganografia."),
    M("🖼️ O que acontece com a foto?", "Um pixel é guardado em números, de 0 a 255", [["N", "👌 Ninguém percebe"], ["S", "👀 Dá para perceber"]], "Para esconder letras, mudamos os números dos pixels. O olho percebe?", [["Um pixel passou de 200 para 201.", "N", "A diferença é mínima."], ["Todos os pixels viraram 0.", "S", "A foto ficou toda preta."], ["Dez pixels mudaram só 1 número cada.", "N", "Pouquinho e espalhado: some no meio da foto."], ["Metade da foto trocou de cor.", "S", "Mudou demais."]], "Mudar bem pouquinho é o segredo: a foto parece a mesma, e a mensagem está lá.")];

  /* Revisão */
  A.rv.desafio.push(de("m1", C("Desafio M1: qual malware?", "Separe pelo jeito de agir.", [["V", "Vírus", "🦠", "precisa do arquivo aberto"], ["W", "Worm", "🐛", "anda sozinho"], ["T", "Cavalo de Troia", "🐴", "finge ser bom"]], [["O jogo grátis escondia um programa", "🎮", "T"], ["Passou pela rede sem ninguém clicar", "🌐", "W"], ["Pegou quem abriu o documento", "📄", "V"], ["O “antivírus” falso era o próprio malware", "🛡️", "T"]], "Finge ser bom: Troia. Anda sozinho: worm. Precisa abrir: vírus.")),
    de("m3", { tipo: "cesar", titulo: "Desafio M3: decifre a palavra", chaveInicial: 3, enunciado: "<p>Com a <strong>chave 3</strong>, volte 3 casas em cada letra.</p>", tarefas: [{ tipo: "decifrar", claro: "PORTAL", cifrado: "SRUWDO" }], dicas: ["S volta para R, Q, P."], explicacao: "SRUWDO → PORTAL: cada letra voltou 3 casas." }),
    de("m5", S("Desafio M5: o que deixa a senha forte?", "Marque só o que ajuda.", [["Ter 12 caracteres ou mais", true], ["Misturar letras, números e símbolos", true], ["Ter a data do aniversário", "É a primeira coisa que testam."], ["Ser igual em todos os sites", "Se uma vazar, todas caem."]], "Longa, misturada e sem nada pessoal.", "Comprida e misturada, uma para cada conta.")));
  poe("rv", "turbo", 0, de("m2", O("Turbo M2: caí num golpe", "Coloque em ordem.", ["Parar de responder e guardar as provas", "Avisar um adulto", "Trocar a senha", "Ativar a verificação em duas etapas", "Avisar os contatos"], "A primeira atitude é parar a conversa.", "Parar e guardar → avisar → trocar → proteger → alertar os outros.")),
    de("m4", L("Turbo M4: as peças do HTTPS", "Ligue cada peça ao que ela faz.", [["Chave pública", "Fecha: todos podem ter"], ["Chave privada", "Abre: só o dono tem"], ["https", "Os dados viajam cifrados"], ["http", "Os dados viajam sem proteção"]], "Pública fecha, privada abre, e o S mostra que a conversa é cifrada.")),
    de("m6", M("Turbo M6: evento ou ação?", "⚡ Portão eletrônico", [["E", "⚡ Evento"], ["A", "🎬 Ação"]], "Separe o que acontece do que o programa faz.", [["Alguém aperta o controle", "E", "É o que acontece."], ["O portão abre", "A", "É a resposta do programa."], ["O sensor percebe um carro parado", "E", "O sensor percebeu algo."], ["O portão para de fechar", "A", "É a resposta para não bater no carro."]], "Quando (evento)… faça (ação).")),
    de("m7", T("Turbo M7: a regra 3-2-1", "Complete com o número certo.", ["O que é", "Número"], [["Cópias ao todo, com o original", null, "3"], ["Tipos de armazenamento", null, "2"], ["Cópias fora de casa", null, "1"]], "O nome da regra já diz.", "3 cópias, 2 tipos, 1 fora.")),
    de("m8", T("Turbo M8: ache a palavra", "Leia a <strong>primeira letra</strong> de cada linha: Rosa ligou. / Ela está bem. / Diga que volto. / Espere por mim.", ["Pergunta", "Resposta"], [["Que palavra está escondida?", ["REDE", "ROSA", "RODA"], "REDE"]], "Junte R, E, D…", "Rosa, Ela, Diga, Espere: REDE.")));

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 7º ano — 3º bimestre de 2027 (Rede segura)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF07CO06, EF07CO07, EF07CO08, EF07CO09.
   Padrão (19/11/2026): nada de "escreva uma frase"; formatos sempre alternados; correção automática;
   respostas sempre escritas na apostila.
   ============================================================ */
(function () {
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });

PORTAL.registrarAtividades("informatica-7ano-2027-3bim", {

  /* ============ MISSÃO 1 — Protocolos ============ */
  m1: {
    pratica: [
      { tipo: "rota", titulo: "Mão na massa: a conversa do navegador com o site",
        robo: BIT("☎️ Outro exemplo: o telefonema", [["Primeiro alguém atende: “Alô?”.", "1 · Alô?"], ["Depois se apresenta, conversa e se despede. Cada passo na sua vez.", "2 · 3 · 4 ✔", true]]),
        enunciado: "<p>Clique nos passos <strong>na ordem</strong>. A resposta está na tabela <strong>A conversa do navegador com o site</strong>.</p>",
        etapas: [
          { ic: "⌨️", t: "Você digita o endereço ou clica num link" },
          { ic: "📨", t: "O navegador pede a página ao servidor" },
          { ic: "🖥️", t: "O servidor responde mandando a página" },
          { ic: "📄", t: "O navegador mostra a página na tela" }],
        okMsg: "A página abriu! 🌐",
        explicacao: "Digitar → o navegador pede → o servidor responde → o navegador mostra." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada protocolo e para que serve",
        robo: BIT("🔗 Outro exemplo", [["“Semáforo” → organiza o trânsito.", "regra → para que serve"], ["Eu leio a coluna <b>Para que serve</b> da tabela e ligo.", "protocolo → função ✔", true]]),
        pares: [{ a: "🌐 HTTP", b: "Pedir e receber as páginas da internet" }, { a: "🔒 HTTPS", b: "Páginas com os dados cifrados" }, { a: "🏠 IP", b: "Dar um endereço a cada aparelho" },
          { a: "📶 Wi-Fi", b: "Ligar os aparelhos à rede sem fio" }, { a: "🎧 Bluetooth", b: "Ligar aparelhos pertinho, como o fone" }],
        explicacao: "HTTP = páginas; HTTPS = páginas cifradas; IP = endereço; Wi-Fi = sem fio; Bluetooth = pertinho." },
      { tipo: "ordenar", titulo: "As regras do telefonema, em ordem",
        enunciado: "<p>Coloque os passos na ordem. Veja a tabela <strong>Passo · No telefonema</strong>.</p>",
        itens: ["Quem atende diz “Alô?”", "Quem ligou se apresenta", "Os dois conversam, um de cada vez", "Os dois se despedem e desligam"],
        explicacao: "Alô → apresentar → conversar → despedir. Protocolo é isso: regras na ordem combinada." },
      { tipo: "escolha", titulo: "Protocolos",
        perguntas: [
          { p: "Protocolo é:", opcoes: ["Um conjunto de regras", "Um tipo de cabo", "Uma marca de celular"], certo: 0, why: "Como as regras do telefonema: todos seguem." },
          { p: "Um celular de uma marca conversa com um computador de outra porque:", opcoes: ["Seguem o mesmo protocolo", "Têm a mesma cor e tamanho", "Estão na mesma mesa"], certo: 0, why: "Marcas diferentes, mesmas regras." },
          { p: "O erro 404 quer dizer:", opcoes: ["Página não encontrada", "Internet muito rápida", "Bluetooth desligado"], certo: 0, why: "O servidor respondeu: essa página não existe aqui." }],
        explicacao: "Protocolo = regras; o mesmo protocolo deixa marcas diferentes conversarem; 404 = página não encontrada." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "🟡 Qual protocolo está trabalhando?",
        enunciado: "<p>Para cada situação, escolha o protocolo. Use a tabela <strong>Protocolo · Para que serve</strong>.</p>",
        dicas: ["Releia a tabela Protocolo · Para que serve."],
        colunaItem: "Situação", colunaResp: "Protocolo",
        categorias: [{ id: "H", rot: "🌐 HTTP" }, { id: "S", rot: "🔒 HTTPS" }, { id: "W", rot: "📶 Wi-Fi" }, { id: "B", rot: "🎧 Bluetooth" }],
        itens: [{ t: "O fone sem fio toca a música do celular", c: "B" }, { t: "O notebook entra na rede da escola sem cabo", c: "W" },
          { t: "Abrir a página do portal, com os dados cifrados (embaralhados)", c: "S" }, { t: "Abrir uma página antiga, sem o S no endereço", c: "H" }],
        explicacao: "Fone = Bluetooth; rede sem cabo = Wi-Fi; cifrado = HTTPS; sem o S = HTTP." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória dos protocolos",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Protocolo", b: "Regras da conversa" }, { a: "Navegador", b: "Abre os sites" }, { a: "Servidor", b: "Guarda o site" }, { a: "IP", b: "Endereço do aparelho" }],
        explicacao: "Protocolo = regras; navegador abre; servidor guarda; IP = endereço." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "Só aparelhos da mesma marca conseguem", opcoes: ["Só aparelhos da mesma marca conseguem", "Aparelhos de marcas diferentes conseguem", "Nenhum aparelho sem fio consegue"], certo: "Aparelhos de marcas diferentes conseguem" }, why: "Basta seguir o mesmo protocolo." },
      { v: true, why: "É o protocolo das páginas." },
      { v: true, why: "Página não encontrada." },
      { v: false, corrigir: { trecho: "muito longe, em outra cidade", opcoes: ["muito longe, em outra cidade", "bem perto um do outro", "só com cabo"], certo: "bem perto um do outro" }, why: "Bluetooth é para aparelhos pertinho." }
    ]
  },

  /* ============ MISSÃO 2 — HTTP, HTTPS e o cadeado ============ */
  m2: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: cartão-postal ou carta lacrada?",
        robo: BIT("🔎 Como eu olho o endereço", [["Começa com <b>https</b> e tem 🔒? Carta lacrada: cifrado.", "https 🔒 → cifrado"], ["Começa só com <b>http</b>, sem S? Cartão-postal: aberto.", "http → aberto", true]]),
        enunciado: "<p>Olhe o começo de cada endereço.</p>",
        colunaItem: "Endereço", colunaResp: "Os dados viajam…",
        categorias: [{ id: "C", rot: "✉️ Cifrados (https)" }, { id: "A", rot: "📮 Abertos (http)" }],
        itens: [{ t: "https://portal.professorwell.com.br 🔒", c: "C" }, { t: "http://site-antigo.exemplo", c: "A" }, { t: "https://loja.exemplo 🔒", c: "C" }, { t: "http://jogos.exemplo", c: "A" }],
        explicacao: "https e cadeado = cifrado (carta lacrada); http sem S = aberto (cartão-postal)." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Antes de digitar a senha: o que conferir?",
        robo: BIT("🔎 A pergunta", [["Isso me ajuda a saber se o site é o verdadeiro e se a conversa é cifrada? Então confiro.", "nome + https ✔"], ["A cor do site não prova nada.", "cor → não prova", true]]),
        enunciado: "<p>Marque <strong>só</strong> o que <strong>protege a sua senha</strong>.</p>",
        opcoes: [{ t: "Ver se tem https e o cadeado", certo: true }, { t: "Ler o nome do site, letra por letra", certo: true }, { t: "Digitar o endereço eu mesmo, em vez de clicar no link", certo: true },
          { t: "Ver se o site é bonito e colorido", certo: false, why: "Site falso também pode ser bonito." }, { t: "Confiar no link de um número desconhecido", certo: false, why: "Link de desconhecido é motivo para desconfiar." }],
        explicacao: "Confira https e cadeado, o nome do site e prefira digitar o endereço." },
      { tipo: "ligar", titulo: "Cada parte e o que ela é",
        pares: [{ a: "http://", b: "Cartão-postal: dados abertos" }, { a: "https://", b: "Carta lacrada: dados cifrados" }, { a: "🔒", b: "Mostra que a conversa é cifrada" }, { a: "S do HTTPS", b: "Secure, “seguro”" }],
        explicacao: "http = aberto; https = cifrado; o cadeado mostra a conversa cifrada; S = secure." },
      { tipo: "escolha", titulo: "O cadeado",
        perguntas: [
          { p: "O cadeado 🔒 mostra que:", opcoes: ["A conversa com o site é cifrada", "O site é honesto", "A internet está rápida"], certo: 0, why: "Cifrada: quem espia no caminho não entende." },
          { p: "Um site falso pode ter cadeado?", opcoes: ["Sim, pode", "Não, nunca", "Só os de jogos"], certo: 0, why: "O cadeado cuida do caminho, não de quem é o dono." }],
        explicacao: "O cadeado mostra a conversa cifrada, mas site falso também pode ter cadeado." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Posso digitar a senha aqui?",
        enunciado: "<p>Para cada site, decida. Confira o <strong>https</strong> e o <strong>nome do site</strong>, letra por letra. O site verdadeiro do jogo é <strong>jogoestrela.exemplo</strong>.</p>",
        dicas: ["Compare o nome com jogoestrela.exemplo, letra por letra."],
        app: "🔑 Entrar na conta", botoes: [{ id: "S", rot: "✅ Pode digitar" }, { id: "N", rot: "🚫 Não digite" }],
        itens: [{ de: "https://jogoestrela.exemplo 🔒", t: "Entre com a sua senha", c: "S", why: "Nome certo e cadeado." },
          { de: "http://jogoestrela.exemplo", t: "Entre com a sua senha", c: "N", why: "Sem o S: a senha viajaria aberta." },
          { de: "https://jogo3strela.exemplo 🔒", t: "Ganhe moedas: entre com a senha", c: "N", why: "Trocaram o E por 3: site falso, mesmo com cadeado." },
          { de: "https://jogoestrela-premio.xyz 🔒", t: "Prêmio! Digite a senha", c: "N", why: "Nome diferente do verdadeiro." }],
        okMsg: "Você não caiu na pegadinha do cadeado! 🔒",
        explicacao: "Só pode quando tem https E o nome do site é exatamente o verdadeiro." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: o cadeado",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "No **HTTP**, os dados viajam abertos, como um cartão-postal. No **HTTPS**, com o 🔒, viajam **cifrados**, como uma carta lacrada. O cadeado não prova que o site é **honesto**: confira o **nome** do site, letra por letra.",
        explicacao: "HTTP, HTTPS, cifrados, honesto e nome." }
    ],
    vf: [
      { v: true, why: "Quem pegar no caminho lê." },
      { v: true, why: "Secure = seguro." },
      { v: false, corrigir: { trecho: "prova que o site é honesto", opcoes: ["prova que o site é honesto", "mostra que a conversa é cifrada", "mostra que o site é bonito"], certo: "mostra que a conversa é cifrada" }, why: "Site falso também pode ter cadeado." },
      { v: true, why: "Trocam uma letra para enganar." },
      { v: true, why: "É a carta lacrada." }
    ]
  },

  /* ============ MISSÃO 3 — Senhas e duas etapas ============ */
  m3: {
    pratica: [
      { tipo: "medidor_senha", min: 12, titulo: "Mão na massa: laboratório de senhas",
        robo: BIT("🔐 Montando uma senha de mentira", [["Começo com palavras que eu imagino: <b>Pipa Verde Voa</b>.", "PipaVerdeVoa"], ["Misturo número e símbolo: <b>Pipa!Verde8Voa</b> → muito forte.", "Pipa!Verde8Voa ✔", true]]),
        enunciado: "<p>Digite uma senha <strong>inventada</strong> e veja o medidor mudar. Complete todos os itens da lista para chegar a <strong>Muito forte</strong>.</p>",
        explicacao: "Senha forte: comprida, com maiúscula, minúscula, número e símbolo, e sem nada pessoal. E nunca conte para ninguém!" }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Senha forte ou fraca?",
        robo: BIT("🔎 As perguntas", [["É <b>comprida</b>? Tem <b>mistura</b>? Não tem nada <b>pessoal</b>? Então é forte.", "Rio#Azul42Mar → forte"], ["Tem nome ou ano de nascimento? Fraca.", "lucas2014 → fraca", true]]),
        colunaItem: "Senha (de mentira)", colunaResp: "É…",
        categorias: [{ id: "F", rot: "💪 Forte" }, { id: "R", rot: "⚠️ Fraca" }],
        itens: [{ t: "123456", c: "R", why: "Curta e sequência." }, { t: "julia2014", c: "R", why: "Nome e ano." }, { t: "Pipa!Verde8Voa", c: "F" }, { t: "Lago#Sol55Peixe", c: "F" }, { t: "2014", c: "R" }],
        explicacao: "Forte = comprida, misturada e sem nada pessoal." },
      { tipo: "ligar", titulo: "Cada proteção e o que ela faz",
        pares: [{ a: "Verificação em duas etapas", b: "Pede a senha e mais uma prova" }, { a: "Frase-senha", b: "Palavras misturadas, longa e fácil de lembrar" }, { a: "PIN", b: "Senha curta de números" }, { a: "Código do SMS", b: "É só seu" }],
        explicacao: "Duas etapas = senha + prova; frase-senha = palavras misturadas; PIN = números; código = só seu." },
      { tipo: "escolha", titulo: "Duas etapas",
        perguntas: [
          { p: "Alguém descobriu a sua senha, mas a conta tem duas etapas. Ele:", opcoes: ["Não entra só com a senha", "Entra e troca a senha", "Recebe o código no celular dele"], certo: 0, why: "Falta a segunda prova, que só você tem." },
          { p: "Um “amigo” pede o código que chegou ao seu celular. Isso é:", opcoes: ["Golpe", "Normal", "Uma brincadeira sem risco"], certo: 0, why: "O código é só seu. Quem pede quer entrar na sua conta." }],
        explicacao: "Sem a segunda prova, ninguém entra; quem pede o código é golpista." }
    ],
    desafio: [
      { tipo: "senha", min: 12, titulo: "🟡 Invente 2 senhas fortes (que você NÃO vai usar de verdade)", n: 2,
        enunciado: "<p>Use a dica da frase-senha: palavras misturadas com número e símbolo.</p>",
        dicas: ["Exemplo do jeito: Pipa!Verde8Voa. Invente outras, sem nada pessoal."],
        explicacao: "Senha forte é longa e mistura letras maiúsculas e minúsculas, números e símbolos. Nada de 123456, nome ou data de nascimento." }
    ],
    turbo: [
      { tipo: "classificar", modo: "tabela", titulo: "🔴 Sabe, tem ou é?",
        enunciado: "<p>Separe as provas da verificação em duas etapas. Veja a tabela <strong>Tipo de prova · Exemplo</strong>.</p>",
        dicas: ["Releia a tabela Tipo de prova · Exemplo."],
        colunaItem: "Prova", colunaResp: "É algo que você…",
        categorias: [{ id: "S", rot: "🧠 Sabe" }, { id: "T", rot: "📱 Tem" }, { id: "E", rot: "👆 É" }],
        itens: [{ t: "A senha", c: "S" }, { t: "O PIN", c: "S" }, { t: "O código que chega ao celular", c: "T" }, { t: "A digital", c: "E" }, { t: "O rosto", c: "E" }],
        explicacao: "Sabe: senha e PIN. Tem: o código no celular. É: digital e rosto." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "é forte", opcoes: ["é forte", "é fraca", "é uma frase-senha"], certo: "é fraca" }, why: "Nada pessoal na senha." },
      { v: true, why: "Mistura deixa forte." },
      { v: true, why: "É a segunda prova." },
      { v: false, corrigir: { trecho: "Pode passar", opcoes: ["Pode passar", "Nunca passe", "Só passe a metade"], certo: "Nunca passe" }, why: "O código é só seu." },
      { v: true, why: "Algo que você é." }
    ]
  },

  /* ============ MISSÃO 4 — Golpes e phishing ============ */
  m4: {
    pratica: [
      { tipo: "mensagens", titulo: "Mão na massa: golpe ou normal?",
        robo: BIT("📩 Outra mensagem", [["“Ganhe um celular! Pague só o frete HOJE.” Prêmio fácil e pressa.", "✔ golpe"], ["“A aula de amanhã é no laboratório.” Não pede nada.", "✔ normal", true]]),
        enunciado: "<p>Para cada mensagem, decida. Lembre os sinais: pressa, prêmio, pedido de senha, código ou dinheiro.</p>",
        app: "💬 Mensagens", botoes: [{ id: "G", rot: "🚩 Golpe" }, { id: "N", rot: "✅ Normal" }],
        itens: [{ de: "Número novo", t: "Oi, troquei de número. Me manda um Pix?", c: "G", why: "Falso parente pedindo dinheiro." },
          { de: "Professor", t: "Tragam a apostila na quinta.", c: "N" },
          { de: "Jogo grátis", t: "Ganhe moedas: entre com a sua senha neste site.", c: "G", why: "Pede a senha." },
          { de: "Mãe", t: "Chego às 18h na escola.", c: "N" }],
        okMsg: "Você reconhece um golpe! 🎣",
        explicacao: "Pedido de dinheiro ou senha = golpe; avisos sem pedido = normal." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Quais são sinais de golpe nesta mensagem?",
        enunciado: "<p>“<strong>PROMOSSÃO SÓ HOJE!</strong> Você ganhou um fone. Mande o código que chegou por SMS para liberar: banc0-premio.xyz”</p><p>Marque <strong>só</strong> os sinais de golpe.</p>",
        opcoes: [{ t: "Pressa (“só hoje”)", certo: true }, { t: "Prêmio fácil", certo: true }, { t: "Pede o código do SMS", certo: true }, { t: "Erro de português e endereço estranho", certo: true },
          { t: "Fala de um fone", certo: false, why: "Falar de um fone não é sinal; o pedido do código é." }],
        explicacao: "Pressa, prêmio, pedido de código e erros são sinais de golpe." },
      { tipo: "classificar", modo: "tabela", titulo: "Qual é o golpe?",
        colunaItem: "Mensagem", colunaResp: "Golpe",
        categorias: [{ id: "P", rot: "👪 Falso parente" }, { id: "R", rot: "🎁 Prêmio falso" }, { id: "L", rot: "🔗 Link falso" }, { id: "M", rot: "🎮 Moedas grátis" }],
        itens: [{ t: "“Sua conta será bloqueada. Clique aqui e digite a senha.”", c: "L" }, { t: "“Troquei de número, me empresta um dinheiro?”", c: "P" },
          { t: "“Você ganhou uma bicicleta! Pague só o frete.”", c: "R" }, { t: "“Moedas do jogo de graça: entre com a sua senha.”", c: "M" }],
        explicacao: "Conta bloqueada = link falso; número novo = falso parente; ganhou = prêmio falso; moedas = moedas grátis." },
      { tipo: "ordenar", titulo: "Caí num golpe: o que fazer, em ordem?",
        itens: ["Parar de responder e tirar print", "Contar para um adulto de confiança", "Trocar a senha", "Ativar as duas etapas", "Avisar os contatos"],
        explicacao: "Parar e tirar print → contar a um adulto → trocar a senha → duas etapas → avisar os contatos." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Caixa de entrada: golpe ou normal?",
        enunciado: "<p>Agora é o e-mail. Decida cada mensagem.</p>",
        app: "📧 E-mail", botoes: [{ id: "G", rot: "🚩 Golpe" }, { id: "N", rot: "✅ Normal" }],
        itens: [{ de: "suporte@banc0-oficial.xyz", t: "Confirme a sua senha em 1 hora ou perde a conta!", c: "G", why: "Pressa, senha e endereço estranho." },
          { de: "Escola", t: "Reunião de pais na sexta, às 19h.", c: "N" },
          { de: "Loja Super Barato", t: "Celular de R$ 2.000 por R$ 50, só hoje!", c: "G", why: "Prêmio fácil e pressa." },
          { de: "Biblioteca", t: "O livro que você reservou chegou.", c: "N" }],
        okMsg: "Caixa de entrada limpa! 📧",
        explicacao: "Pressa, senha, preço impossível e endereço estranho = golpe." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do golpe",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["PHISHING", "ISCA", "GOLPISTA", "PRESSA", "SENHA"],
        pistas: ["Golpe da mensagem falsa", "Chama a atenção para cair no golpe", "Quem aplica o golpe", "Sinal de golpe: “só hoje!”", "Nunca passe para ninguém"], tam: 10,
        explicacao: "Phishing, isca, golpista, pressa e senha." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "Sinais clássicos." },
      { v: false, corrigir: { trecho: "são uma boa oferta", opcoes: ["são uma boa oferta", "são um golpe", "são um presente da loja"], certo: "são um golpe" }, why: "Pedem a senha." },
      { v: true, why: "Um adulto ajuda a resolver." },
      { v: true, why: "Golpistas costumam errar." }
    ]
  },

  /* ============ MISSÃO 5 — Empatia na rede ============ */
  m5: {
    pratica: [
      { tipo: "mensagens", titulo: "Mão na massa: gentil ou machuca?",
        robo: BIT("💬 Outra mensagem", [["“Adorei o seu desenho! 😊” Deixa a pessoa feliz.", "✔ gentil"], ["“Que desenho feio, kkk” Machuca, mesmo com risada.", "✔ machuca", true]]),
        enunciado: "<p>Imagine que a mensagem é para você. Como você se sentiria?</p>",
        app: "💬 Grupo da turma", botoes: [{ id: "G", rot: "🙂 Gentil" }, { id: "M", rot: "😢 Machuca" }],
        itens: [{ de: "Colega", t: "Parabéns pela apresentação! 👏", c: "G" }, { de: "Colega", t: "NINGUÉM QUER VOCÊ NO TIME", c: "M", why: "Em maiúsculas, parece grito, e exclui." },
          { de: "Colega", t: "Quer ajuda com a tarefa?", c: "G" }, { de: "Colega", t: "Você é muito lento, kkkk", c: "M", why: "A risada não tira a ofensa." }],
        okMsg: "Você pensou no outro! 💛",
        explicacao: "Mensagem gentil faz bem; ofensa machuca, mesmo com “kkk”." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada combinado e o seu motivo",
        robo: BIT("🔗 Como eu ligo", [["Eu leio a coluna <b>Por quê</b> da tabela dos combinados.", "combinado → motivo"], ["Maiúsculas → parece grito.", "🔠 → gritando ✔", true]]),
        pares: [{ a: "🔠 Não escrever tudo em maiúsculas", b: "Parece que você está gritando" }, { a: "🔁 Ler antes de enviar", b: "Evita se arrepender" }, { a: "🙂 Usar emoji", b: "Mostra o tom da mensagem" }, { a: "⏸️ Esperar a raiva passar", b: "Com raiva, a gente machuca" }],
        explicacao: "Maiúsculas = grito; ler = evita arrependimento; emoji = tom; esperar = não machucar." },
      { tipo: "classificar", modo: "tabela", titulo: "Ao vivo ou na mensagem escrita?",
        colunaItem: "Situação", colunaResp: "Acontece…",
        categorias: [{ id: "V", rot: "🗣️ Na conversa ao vivo" }, { id: "E", rot: "⌨️ Na mensagem escrita" }],
        itens: [{ t: "Você vê o rosto da pessoa", c: "V" }, { t: "A brincadeira pode parecer ofensa", c: "E" }, { t: "O tom de voz mostra se é brincadeira", c: "V" }, { t: "O texto pode ser copiado e espalhado", c: "E" }],
        explicacao: "Ao vivo: rosto e tom de voz. Escrito: brincadeira vira ofensa e o texto se espalha." },
      { tipo: "escolha", titulo: "Empatia",
        perguntas: [
          { p: "Empatia é:", opcoes: ["Se colocar no lugar do outro", "Ter muitos amigos na rede", "Responder bem rápido"], certo: 0, why: "Como eu me sentiria se fosse comigo?" },
          { p: "Antes de postar, as três perguntas são:", opcoes: ["É verdade? É gentil? É necessário?", "Vai ter curtida? É engraçado? É rápido?", "Quem viu? Quem curtiu? Quem comentou?"], certo: 0, why: "Um “não” já basta para não postar." }],
        explicacao: "Empatia = lugar do outro; antes de postar: verdade, gentil, necessário." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 No grupo da turma: qual é a melhor resposta?",
        perguntas: [
          { p: "Um colega manda: “Não entendi a tarefa…”. A melhor resposta:", opcoes: ["“Eu te explico, vem cá!”", "“Ninguém merece, kkk”", "“LÊ DIREITO!”"], certo: 0, why: "Ajudar quem não entendeu é um dos combinados." },
          { p: "Você ficou com raiva de uma mensagem. O melhor:", opcoes: ["Esperar a raiva passar", "Responder na hora, em maiúsculas", "Mandar para todo mundo ver"], certo: 0, why: "Com raiva, a gente escreve o que machuca." },
          { p: "Você postou uma brincadeira e o colega ficou chateado. O melhor:", opcoes: ["Pedir desculpas e apagar", "Dizer que ele não sabe brincar", "Postar outra mais engraçada"], certo: 0, why: "Machucou sem querer? Desculpas e apagar." }],
        explicacao: "Ajudar com gentileza, esperar a raiva passar e pedir desculpas são atitudes de empatia." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 Antes de postar, em ordem",
        enunciado: "<p>Coloque em ordem o que fazer antes de postar: primeiro escreva, depois leia, depois faça as três perguntas do 💡 Para começar.</p>",
        itens: ["Escrever a mensagem", "Ler antes de enviar", "Perguntar: é verdade? É gentil? É necessário?", "Se tudo for “sim”, postar"],
        explicacao: "Escrever → ler → as três perguntas → postar só se tudo for “sim”." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "Maiúsculas parecem grito." },
      { v: false, corrigir: { trecho: "sempre dá para perceber", opcoes: ["sempre dá para perceber", "nem sempre dá para perceber", "é fácil de perceber"], certo: "nem sempre dá para perceber" }, why: "Não se ouve a voz." },
      { v: true, why: "As três perguntas." },
      { v: false, corrigir: { trecho: "o melhor é responder na hora", opcoes: ["o melhor é responder na hora", "o melhor é esperar a raiva passar", "o melhor é sair do grupo xingando"], certo: "o melhor é esperar a raiva passar" }, why: "Com raiva, a gente machuca." }
    ]
  },

  /* ============ MISSÃO 6 — Cyberbullying ============ */
  m6: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: é cyberbullying?",
        robo: BIT("🔎 As perguntas", [["É <b>de propósito</b>? Acontece <b>várias vezes</b>? Humilha ou ameaça? Então é cyberbullying.", "✔ ✔ ✔ → é"], ["Dois colegas discordam com respeito? Não é.", "discordar → não é", true]]),
        enunciado: "<p>Use a definição do 💡 Para começar: <strong>de propósito</strong>, <strong>várias vezes</strong>, para <strong>humilhar, ameaçar ou perseguir</strong>.</p>",
        colunaItem: "Situação", colunaResp: "É cyberbullying?",
        categorias: [{ id: "S", rot: "🛑 É" }, { id: "N", rot: "✅ Não é" }],
        itens: [{ t: "Todo dia, no grupo, chamam um colega por um apelido que humilha", c: "S" }, { t: "Dois colegas discordam sobre o melhor time, com respeito", c: "N" },
          { t: "Criaram um perfil falso para zombar de uma aluna", c: "S" }, { t: "Fazem montagens com a foto do colega para todo mundo rir", c: "S" }, { t: "Uma colega elogia o desenho do outro", c: "N" }],
        explicacao: "Humilhar de propósito e várias vezes é cyberbullying; discordar com respeito e elogiar, não." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Você é o alvo: o que ajuda?",
        enunciado: "<p>Marque <strong>só</strong> as atitudes que ajudam.</p>",
        opcoes: [{ t: "Guardar prints", certo: true }, { t: "Bloquear quem ataca", certo: true }, { t: "Denunciar na plataforma", certo: true }, { t: "Contar para um adulto de confiança", certo: true },
          { t: "Responder com ofensas", certo: false, why: "Só piora a briga." }],
        explicacao: "Prints, bloquear, denunciar e contar para um adulto ajudam; responder com ofensa piora." },
      { tipo: "ligar", titulo: "Cada papel e o que ele pode fazer",
        robo: BIT("🔗 Como eu ligo", [["Eu leio a coluna <b>O que pode fazer</b> da tabela dos papéis.", "papel → atitude"], ["Espectador → não curtir nem repassar.", "👀 → não repassar ✔", true]]),
        pares: [{ a: "🎯 Alvo", b: "Guardar prints, bloquear e contar para um adulto" }, { a: "👀 Espectador", b: "Não curtir nem repassar e apoiar o colega" }, { a: "😈 Autor", b: "Parar, apagar e pedir desculpas" }],
        explicacao: "Alvo pede ajuda; espectador não repassa e apoia; autor para e pede desculpas." },
      { tipo: "escolha", titulo: "Cyberbullying e a lei",
        perguntas: [
          { p: "Desde 2024, no Brasil, o cyberbullying:", opcoes: ["É crime", "É permitido", "Só vale fora da escola"], certo: 0, why: "Lei nº 14.811, de 2024." },
          { p: "O print serve para:", opcoes: ["Guardar a prova", "Espalhar a ofensa", "Enfeitar a tela"], certo: 0, why: "Mesmo que apaguem, a prova fica com você." }],
        explicacao: "É crime desde 2024 (Lei nº 14.811/2024); o print guarda a prova." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Você está no grupo: ajuda ou piora?",
        enunciado: "<p>Chegou ao grupo uma montagem zombando de um colega. Para cada atitude, decida.</p>",
        app: "👀 Espectador", botoes: [{ id: "A", rot: "💚 Ajuda" }, { id: "P", rot: "💥 Piora" }],
        itens: [{ de: "Você", t: "Curtir e rir da montagem", c: "P", why: "Curtir espalha e incentiva." },
          { de: "Você", t: "Mandar uma mensagem de apoio ao colega", c: "A" },
          { de: "Você", t: "Repassar para outro grupo", c: "P", why: "Espalha a humilhação." },
          { de: "Você", t: "Avisar o professor ou a coordenação", c: "A" },
          { de: "Você", t: "Denunciar a montagem na plataforma", c: "A" }],
        okMsg: "Você fez a diferença! 💚",
        explicacao: "Apoiar, avisar um adulto e denunciar ajudam; curtir e repassar pioram." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: cyberbullying",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "**Cyberbullying** é humilhar alguém pela internet, de propósito e várias **vezes**. O alvo guarda **prints**, bloqueia, denuncia e conta para um **adulto**. O **espectador** não curte nem repassa. Desde 2024, é **crime** no Brasil.",
        explicacao: "Cyberbullying, vezes, prints, adulto, espectador e crime." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "ajuda a resolver", opcoes: ["ajuda a resolver", "piora a situação", "não muda nada"], certo: "piora a situação" }, why: "Repassar espalha." },
      { v: true, why: "O print é a prova." },
      { v: true, why: "Lei nº 14.811/2024." },
      { v: true, why: "É o papel do espectador." }
    ]
  },

  /* ============ MISSÃO 7 — Extra: Wi-Fi público ============ */
  m7: {
    pratica: [
      { tipo: "mensagens", titulo: "Mão na massa: na rodoviária, conectar ou não?",
        robo: BIT("📶 Outro lugar: a lanchonete", [["Pergunto ao atendente o <b>nome certo</b> da rede.", "nome certo ✔"], ["Vou só ver vídeo? Pode. Entrar no banco? Melhor nos dados móveis.", "banco → dados móveis", true]]),
        enunciado: "<p>Você está na rodoviária. O atendente disse que a rede da rodoviária se chama <strong>Rodoviaria_Oficial</strong>. Para cada ação, decida.</p>",
        app: "📶 Wi-Fi", botoes: [{ id: "S", rot: "✅ Pode" }, { id: "N", rot: "🚫 Melhor evitar" }],
        itens: [{ de: "Rodoviaria_Oficial", t: "Ver a previsão do tempo", c: "S" },
          { de: "Rodoviaria_Gratis_Rapida", t: "Entrar nessa rede com nome parecido", c: "N", why: "Pode ser rede falsa." },
          { de: "Rodoviaria_Oficial", t: "Entrar no aplicativo do banco", c: "N", why: "Para o que é importante, use os dados móveis." },
          { de: "Dados móveis", t: "Pagar uma conta pelo celular", c: "S" }],
        okMsg: "Viagem segura! 🚌",
        explicacao: "Rede com o nome certo serve para coisas simples; banco e pagamento, nos dados móveis; nome parecido, evite." }
    ],
    basico: [
      { tipo: "sinais", titulo: "O que protege no Wi-Fi público?",
        enunciado: "<p>Marque <strong>só</strong> o que protege.</p>",
        opcoes: [{ t: "Perguntar ao lugar o nome certo da rede", certo: true }, { t: "Usar os dados móveis para o que é importante", certo: true }, { t: "Esquecer a rede depois de usar", certo: true },
          { t: "Entrar no banco pela rede aberta", certo: false, why: "Evite coisas importantes na rede aberta." }, { t: "Entrar em qualquer rede com “grátis” no nome", certo: false, why: "Pode ser rede falsa." }],
        explicacao: "Nome certo, dados móveis e esquecer a rede protegem." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Rede aberta", b: "Entra sem senha" }, { a: "Rede falsa", b: "Nome parecido, criada por golpista" }, { a: "Dados móveis", b: "Internet da operadora do celular" }, { a: "Esquecer a rede", b: "O celular não entra sozinho de novo" }],
        explicacao: "Aberta = sem senha; falsa = nome parecido; dados móveis = operadora; esquecer = não entra sozinho." },
      { tipo: "escolha", titulo: "Redes abertas",
        perguntas: [
          { p: "Numa rede aberta, alguém na mesma rede pode tentar ver:", opcoes: ["O que não está cifrado", "Só a bateria do celular", "Só as fotos apagadas"], certo: 0, why: "O que vai cifrado vira bagunça para quem espia." },
          { p: "Para evitar a rede falsa, o melhor é:", opcoes: ["Perguntar o nome certo", "Escolher o nome mais bonito", "Entrar em todas e testar"], certo: 0, why: "Quem trabalha lá sabe o nome certo." }],
        explicacao: "O que não está cifrado pode ser visto; pergunte o nome certo da rede." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "🟡 Wi-Fi público ou dados móveis?",
        enunciado: "<p>Para cada tarefa, decida: pode ser no Wi-Fi público (com o nome certo da rede) ou é melhor usar os dados móveis? Use a tabela <strong>Atitude · Por quê</strong>.</p>",
        dicas: ["O que é importante vai pelos dados móveis."],
        colunaItem: "Tarefa", colunaResp: "Melhor usar…",
        categorias: [{ id: "W", rot: "📶 Pode ser o Wi-Fi público" }, { id: "D", rot: "📱 Dados móveis" }],
        itens: [{ t: "Ver um vídeo engraçado", c: "W" }, { t: "Entrar no banco", c: "D" }, { t: "Ler uma notícia", c: "W" }, { t: "Digitar a senha do e-mail", c: "D" }],
        explicacao: "Coisas simples: Wi-Fi com o nome certo. Banco e senhas: dados móveis." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória do Wi-Fi",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Wi-Fi público", b: "Rede da praça ou da rodoviária" }, { a: "Rede aberta", b: "Sem senha" }, { a: "Dados móveis", b: "3G, 4G, 5G" }, { a: "Rede falsa", b: "Nome parecido" }],
        explicacao: "Wi-Fi público, rede aberta, dados móveis e rede falsa." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "É a rede falsa." },
      { v: false, corrigir: { trecho: "o melhor é entrar no banco e digitar todas as senhas", opcoes: ["o melhor é entrar no banco e digitar todas as senhas", "o melhor é evitar o banco e as senhas importantes", "o melhor é mandar a senha por mensagem"], certo: "o melhor é evitar o banco e as senhas importantes" }, why: "Use os dados móveis." },
      { v: true, why: "Não são compartilhados com estranhos." },
      { v: true, why: "Ele não entra sozinho." }
    ]
  },

  /* ============ MISSÃO 8 — Extra: Debate respeitoso ============ */
  m8: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: argumento ou ataque pessoal?",
        robo: BIT("🔎 A pergunta", [["A frase fala da <b>ideia</b> e dá um motivo? Argumento.", "ideia + motivo → argumento"], ["A frase ofende a <b>pessoa</b>? Ataque pessoal.", "ofende → ataque", true]]),
        colunaItem: "Frase", colunaResp: "É…",
        categorias: [{ id: "A", rot: "✅ Argumento" }, { id: "P", rot: "❌ Ataque pessoal" }],
        itens: [{ t: "“Eu discordo, porque o passeio fica caro para muita gente.”", c: "A" }, { t: "“Você só fala besteira.”", c: "P" },
          { t: "“Entendi o seu ponto, mas penso diferente, porque a quadra fica longe para muita gente.”", c: "A" }, { t: "“Cala a boca, ninguém te perguntou.”", c: "P" }],
        explicacao: "Argumento fala da ideia e dá motivo; ataque pessoal ofende a pessoa." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "As regras do debate, em ordem",
        robo: BIT("🗣️ Como eu penso", [["Primeiro eu <b>ouço</b> o outro até o fim.", "1 · ouvir"], ["Depois espero a vez, falo o meu motivo e, no fim, aceito discordar.", "2 · 3 · 4 ✔", true]]),
        enunciado: "<p>Coloque na ordem da tabela <strong>Regras do debate</strong>.</p>",
        itens: ["Ouvir até o fim", "Esperar a vez", "Dar um motivo (e a fonte)", "Aceitar discordar"],
        explicacao: "Ouvir → esperar a vez → dar um motivo → aceitar discordar." },
      { tipo: "ligar", titulo: "Cada palavra e o seu significado",
        pares: [{ a: "Debate", b: "Conversa com opiniões diferentes" }, { a: "Argumento", b: "Motivo da sua opinião" }, { a: "Ataque pessoal", b: "Ofender a pessoa" }, { a: "Fonte", b: "De onde veio a informação" }],
        explicacao: "Debate, argumento, ataque pessoal e fonte." },
      { tipo: "escolha", titulo: "Debate respeitoso",
        perguntas: [
          { p: "No debate respeitoso, a gente critica:", opcoes: ["A ideia", "A pessoa", "A roupa da pessoa"], certo: 0, why: "A pessoa merece respeito, mesmo quando discorda." },
          { p: "No fim do debate, se ninguém mudou de opinião:", opcoes: ["Tudo bem", "Alguém perdeu", "O debate foi inútil"], certo: 0, why: "Aceitar discordar também é uma regra." }],
        explicacao: "Critique a ideia; aceitar discordar faz parte." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 Qual é a melhor resposta para continuar o debate?",
        perguntas: [
          { p: "Colega: “Acho que o celular devia ser liberado na aula.” A melhor resposta:", opcoes: ["“Discordo, porque distrai a turma.”", "“Que ideia burra, hein?”", "“Você nem estuda para falar.”"], certo: 0, why: "Critica a ideia, com um motivo." },
          { p: "Alguém diz um número sem dizer de onde tirou. O melhor:", opcoes: ["Perguntar: “Qual é a fonte?”", "Responder: “É mentira sua!”", "Sair do grupo sem falar nada"], certo: 0, why: "A fonte mostra se dá para confiar." },
          { p: "Duas pessoas falam ao mesmo tempo. O combinado é:", opcoes: ["Esperar a vez", "Falar mais alto", "Escrever em maiúsculas"], certo: 0, why: "Um fala de cada vez." }],
        explicacao: "Discordar com motivo, pedir a fonte e esperar a vez." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do debate",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 📖 O que significa? e o objetivo da missão."],
        palavras: ["DEBATE", "ARGUMENTO", "FONTE", "OPINIAO", "RESPEITO"],
        pistas: ["Conversa com opiniões diferentes", "Motivo da sua opinião", "De onde veio a informação", "O que cada um pensa (sem acento)", "Criticar a ideia, não a pessoa, é ter…"], tam: 10,
        explicacao: "Debate, argumento, fonte, opinião e respeito." }
    ],
    vf: [
      { v: true, why: "Ideia, não pessoa." },
      { v: false, corrigir: { trecho: "é um bom argumento", opcoes: ["é um bom argumento", "é um ataque pessoal", "é uma boa fonte"], certo: "é um ataque pessoal" }, why: "Ofende a pessoa." },
      { v: true, why: "É a definição." },
      { v: true, why: "Aceitar discordar." },
      { v: true, why: "É a definição." }
    ]
  },

  /* ============ 🔁 REVISÃO ============ */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ligar", de: "m1", titulo: "M1 · Protocolos", enunciado: "<p>Ligue cada protocolo ao que ele faz.</p>", pares: [{ a: "HTTP", b: "Páginas da internet" }, { a: "IP", b: "Endereço do aparelho" }, { a: "Bluetooth", b: "Aparelhos pertinho" }], explicacao: "HTTP, IP e Bluetooth." },
      { tipo: "relembre", de: "m2" },
      { tipo: "classificar", de: "m2", titulo: "M2 · Aberto ou cifrado?", enunciado: "<p>Separe os endereços.</p>", categorias: [{ id: "C", rot: "Cifrado" }, { id: "A", rot: "Aberto" }], itens: [{ t: "https:// com 🔒", c: "C" }, { t: "http:// sem S", c: "A" }], explicacao: "https = cifrado; http = aberto." },
      { tipo: "relembre", de: "m3" },
      { tipo: "classificar", de: "m3", titulo: "M3 · Senhas", enunciado: "<p>Forte ou fraca?</p>", categorias: [{ id: "F", rot: "Forte" }, { id: "R", rot: "Fraca" }], itens: [{ t: "Lago#Sol55Peixe", c: "F" }, { t: "julia2014", c: "R" }], explicacao: "Comprida e misturada = forte." },
      { tipo: "relembre", de: "m4" },
      { tipo: "sinais", de: "m4", titulo: "M4 · Sinais de golpe", enunciado: "<p>Marque os sinais de golpe.</p>", opcoes: [{ t: "Pressa", certo: true }, { t: "Pede o código do SMS", certo: true }, { t: "Aviso da reunião de pais", certo: false }], explicacao: "Pressa e pedido de código." },
      { tipo: "relembre", de: "m5" },
      { tipo: "escolha", de: "m5", titulo: "M5 · Empatia", perguntas: [{ p: "Tudo em maiúsculas parece que você está:", opcoes: ["Gritando", "Elogiando"], certo: 0, why: "Na internet, letra grande é grito." }], explicacao: "Gritando." },
      { tipo: "relembre", de: "m6" },
      { tipo: "ligar", de: "m6", titulo: "M6 · Papéis", enunciado: "<p>Ligue cada papel ao que ele pode fazer.</p>", pares: [{ a: "Alvo", b: "Guardar prints e contar para um adulto" }, { a: "Espectador", b: "Não repassar e apoiar o colega" }], explicacao: "Alvo pede ajuda; espectador não repassa." },
      { tipo: "relembre", de: "m7" },
      { tipo: "escolha", de: "m7", titulo: "M7 · Wi-Fi público", perguntas: [{ p: "Para entrar no banco, use:", opcoes: ["Os dados móveis", "A rede aberta da praça"], certo: 0, why: "A internet do celular não é dividida com estranhos." }], explicacao: "Dados móveis." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Debate", perguntas: [{ p: "No debate, a gente critica:", opcoes: ["A ideia", "A pessoa"], certo: 0, why: "A pessoa, não: isso é ataque pessoal." }], explicacao: "A ideia." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Simulado: protege ou arrisca?",
        enunciado: "<p>Para cada atitude, decida.</p>",
        app: "🛡️ Rede segura", botoes: [{ id: "P", rot: "✅ Protege" }, { id: "R", rot: "🚩 Arrisca" }],
        itens: [{ de: "", t: "Conferir o nome do site antes de digitar a senha", c: "P" }, { de: "", t: "Passar o código do SMS para um “amigo”", c: "R" }, { de: "", t: "Ativar a verificação em duas etapas", c: "P" },
          { de: "", t: "Repassar a montagem que zomba do colega", c: "R" }, { de: "", t: "Contar a um adulto que caiu num golpe", c: "P" }],
        okMsg: "Você está pronto para a prova! 🛡️",
        explicacao: "Conferir o site, usar duas etapas e contar a um adulto protegem; passar o código e repassar a montagem arriscam." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia os 🧠 Resumos da Aula."],
        palavras: ["PROTOCOLO", "CADEADO", "SENHA", "PHISHING", "EMPATIA", "PRINT"],
        pistas: ["Regras da conversa dos aparelhos", "Mostra que a conversa é cifrada", "Forte, comprida e misturada", "Golpe da isca falsa", "Se colocar no lugar do outro", "Foto da tela que serve de prova"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-3bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Protocolos", [{ p: "As regras combinadas para os aparelhos conversarem se chamam:", opcoes: ["Protocolo", "Cabo", "Senha"], certo: 0, why: "Com as mesmas regras, marcas diferentes se entendem." }, { p: "Na conversa do HTTP, quem responde mandando a página é o:", opcoes: ["Servidor", "Fone", "Mouse"], certo: 0, why: "O navegador pede; o servidor responde." }]), pega("m1"),
    Q("m2", "HTTPS", [{ p: "No http, os dados viajam como:", opcoes: ["Um cartão-postal", "Uma carta lacrada", "Um cofre fechado"], certo: 0, why: "Sem o S, quem pegar no caminho lê." }, { p: "Além do cadeado, antes de digitar a senha, confira:", opcoes: ["O nome do site", "A cor do site", "O tamanho da letra"], certo: 0, why: "Uma letra trocada já é outro site." }]), pega("m2"),
    Q("m3", "Senhas", [{ p: "Qual é a senha mais forte?", opcoes: ["Lago#Sol55Peixe", "123456", "julia2014"], certo: 0, why: "Comprida, misturada e sem nada pessoal." }, { p: "O código do celular, na verificação em duas etapas, é algo que você:", opcoes: ["Tem", "É", "Sabe"], certo: 0, why: "Ele chega ao aparelho que está com você." }]), pega("m3"),
    Q("m4", "Golpes", [{ p: "O golpe da mensagem ou do site falso se chama:", opcoes: ["Phishing", "Protocolo", "Bluetooth"], certo: 0, why: "Lembra pescaria: usa uma isca." }, { p: "Caiu num golpe? A primeira coisa é:", opcoes: ["Parar de responder", "Mandar mais dinheiro", "Repassar a mensagem"], certo: 0, why: "Depois: print, adulto, senha nova." }]), pega("m4"),
    Q("m5", "Empatia", [{ p: "Se colocar no lugar do outro é:", opcoes: ["Empatia", "Phishing", "Debate"], certo: 0, why: "É imaginar o que ele sente." }, { p: "Antes de postar, pergunte se é verdade, se é gentil e se é:", opcoes: ["Necessário", "Engraçado", "Rápido"], certo: 0, why: "São as três perguntas." }]), pega("m5"),
    Q("m6", "Cyberbullying", [{ p: "Cyberbullying é humilhar alguém pela internet:", opcoes: ["De propósito e várias vezes", "Uma vez só, sem querer", "Só com elogios falsos"], certo: 0, why: "Sem querer, uma vez só, não é cyberbullying." }, { p: "O espectador ajuda quando:", opcoes: ["Não repassa e apoia", "Curte a montagem", "Ri junto no grupo"], certo: 0, why: "Sem plateia, a ofensa perde a força." }]), pega("m6"),
    Q("m7", "Wi-Fi público", [{ p: "Rede com nome parecido, criada por golpista, é a:", opcoes: ["Rede falsa", "Rede da escola", "Dados móveis"], certo: 0, why: "O nome quase igual é a armadilha." }, { p: "Para não entrar sozinho de novo numa rede, o celular deve:", opcoes: ["Esquecer a rede", "Ficar ligado", "Trocar de capa"], certo: 0, why: "Esquecida, ela sai da lista do celular." }]), pega("m7"),
    Q("m8", "Debate", [{ p: "O motivo que explica a sua opinião é o:", opcoes: ["Argumento", "Ataque pessoal", "Print"], certo: 0, why: "Discordo, porque… O “porque” traz o argumento." }, { p: "“Você não sabe nada” é um:", opcoes: ["Ataque pessoal", "Argumento", "Protocolo"], certo: 0, why: "Fala da pessoa, e não da ideia." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 3: 3º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-3bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why, de]) => ({ de: de || "", t, c, why })), okMsg, explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t, dica]) => dica ? { ic, t, dica } : { ic, t }), okMsg, explicacao: expl });
  const mem = (titulo, pares, expl) => ({ tipo: "memoria", titulo, enunciado: "<p>Vire duas cartas e ache os pares que combinam.</p>", pares: pares.map(([a, b]) => ({ a, b })), porRodada: 3, explicacao: expl });
  const sin = (titulo, enun, certos, errados, expl) => ({ tipo: "sinais", titulo, enunciado: `<p>${enun}</p>`, opcoes: [...certos.map(t => ({ t, certo: true })), ...errados.map(([t, why]) => ({ t, certo: false, why }))], explicacao: expl });

  /* ---------- M1 · protocolos ---------- */
  A.m1.gancho = { html: "<p>🎧 O fone sem fio do Rafa é de uma marca e funciona direitinho no celular da mãe dele, que é de outra marca.</p><p>🤔 Como aparelhos de marcas diferentes conseguem “conversar”? Quem combinou as regras?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", "Começou o 3º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉",
    ["O <b>Wi-Fi</b> serve para…", ["Ligar à rede sem fio", "Imprimir um trabalho", "Carregar a bateria"], "Wi-Fi liga os aparelhos à <b>rede sem fio</b>."],
    ["O programa que usamos para abrir sites é o…", ["Navegador", "Servidor", "Bluetooth"], "É o <b>navegador</b>."],
    ["O fone sem fio conversa com o celular pelo…", ["Bluetooth", "Cabo de rede", "HTTP"], "Pelo <b>Bluetooth</b>, para aparelhos pertinho um do outro."])];
  A.m1.aplicar = [
    msg("🛠️ Na vida real: qual protocolo está trabalhando?", "🌐 Protocolos", [["H", "🌐 HTTP"], ["S", "🔒 HTTPS"], ["I", "🏠 IP"], ["W", "📶 Wi-Fi"], ["B", "🎧 Bluetooth"]],
      "Em cada situação, qual protocolo está trabalhando?",
      [["O teclado sem fio escreve no tablet ao lado", "B", "Aparelhos pertinho: Bluetooth."], ["A TV da sala entra na internet sem cabo", "W", "Rede sem fio: Wi-Fi."],
        ["O navegador pede a página de receitas em http:// e a recebe", "H", "Pedir e receber páginas, sem o S: HTTP."], ["Você entra no e-mail, e ninguém consegue ler a senha no caminho", "S", "Dados cifrados: HTTPS."],
        ["Os dados chegam ao aparelho certo pelo endereço dele", "I", "Endereço de cada aparelho: IP."]],
      "Mandou bem! 🌐", "Cada protocolo é um conjunto de regras combinadas para os aparelhos conversarem."),
    VIDA(
      ["No rádio, um fala, diz <b>“câmbio”</b> e só então o outro responde. Isso parece…", ["Um protocolo", "Um erro 404", "Um cabo de rede"], "É uma <b>regra combinada</b> para conversar, como nos aparelhos."],
      ["Você digitou <b>/misao</b> em vez de <b>/missao</b> no endereço da página. O que o servidor responde?", ["Erro 404", "Uma página parecida", "A senha está errada"], "A página <b>/misao</b> não existe: <b>404</b>, página não encontrada."],
      ["O fone da Bia é de uma marca, e o celular, de <b>outra</b>. O fone sem fio toca do mesmo jeito. Por quê?", ["Os dois usam Bluetooth", "Os dois têm a mesma cor", "O fone copia a música"], "Os dois seguem o <b>mesmo protocolo</b>, o Bluetooth."])
  ];
  mais("m1", "desafio",
    rota("🌐 A conversa do navegador com o site", "Clique nos passos da conversa (HTTP) <b>na ordem</b>.",
      [["⌨️", "Você digita o endereço ou clica num link"], ["📨", "O navegador pede a página ao servidor do site"], ["📦", "O servidor responde mandando a página"], ["🖥️", "O navegador mostra a página na tela"]],
      "Página na tela! 🖥️", "Pedido e resposta: é o HTTP trabalhando."));
  mais("m1", "turbo",
    mem("🧩 Jogo da memória dos protocolos", [["🌐 HTTP", "Pedir e receber páginas"], ["🔒 HTTPS", "HTTP com dados cifrados"], ["🏠 IP", "Endereço de cada aparelho"],
      ["📶 Wi-Fi", "Rede sem fio"], ["🎧 Bluetooth", "Aparelhos pertinho"], ["Erro 404", "Página não encontrada"]],
      "Cada protocolo tem a sua função."));

  /* ---------- M2 · HTTP, HTTPS e o cadeado ---------- */
  A.m2.gancho = { html: "<p>🔒 A Lara ia digitar a senha do jogo e reparou que o endereço começava com <b>http://</b>, sem o S e sem o cadeado.</p><p>🤔 Faz diferença? O que pode acontecer com a senha dela no caminho?</p>" };
  A.m2.aplicar = [
    msg("🛠️ Na vida real: comprar o livro aqui?", "🌐 Navegador", [["S", "✅ Pode comprar"], ["N", "🚫 Não compre"]],
      "Você e a sua família vão comprar um livro. O site da loja é <b>livrariaazul.exemplo</b>. Em quais páginas dá para pôr os dados?",
      [["🔒 https://livrariaazul.exemplo/carrinho", "S", "Tem https, cadeado e o nome certo."], ["http://livrariaazul.exemplo/pagar", "N", "Sem https: os dados viajam abertos, como cartão-postal."],
        ["🔒 https://livrariaazu1.exemplo/carrinho", "N", "Tem cadeado, mas trocaram a letra l pelo número 1: site falso."], ["Link de mensagem: “livro por 1 real, pague aqui”", "N", "Prefira digitar o endereço da loja você mesmo."]],
      "Compra protegida! 🔒", "Confira o https e o cadeado, leia o nome do site letra por letra e prefira digitar o endereço você mesmo."),
    VIDA(
      ["O http:// sem o S é como…", ["Um cartão-postal", "Uma carta lacrada", "Um cofre fechado"], "Os dados viajam abertos, como um <b>cartão-postal</b>."],
      ["Uma loja tem 🔒, mas se chama <b>lojaverd3.exemplo</b>, com 3 no lugar do E. Você compra?", ["Não: o nome está trocado", "Sim: tem cadeado", "Sim, se o preço for bom"], "O cadeado cuida do caminho. O <b>nome trocado</b> mostra que o site é falso."],
      ["Recebeu um link com o nome de um site conhecido. O mais seguro é…", ["Digitar o endereço você mesmo", "Clicar rápido", "Mandar para os amigos"], "Prefira <b>digitar o endereço</b> você mesmo."])
  ];
  mais("m2", "desafio",
    sin("🔍 O que conferir antes de digitar a senha?", "Marque só o que você deve <b>conferir</b> antes de digitar uma senha.",
      ["Se tem https e o cadeado 🔒", "O nome do site, letra por letra", "Se fui eu que digitei o endereço"],
      [["Se o site é bonito", "Site falso também pode ser bonito."], ["Se o link veio de um número desconhecido, então pode", "Link de mensagem pode levar a site falso."]],
      "Https e cadeado, o nome certo e o endereço digitado por você."));
  mais("m2", "turbo",
    msg("🕵️ O nome certo do site", "🔗 Links", [["V", "✅ Nome certo"], ["F", "⚠️ Nome falso"]],
      "O site verdadeiro é <b>portal.professorwell.com.br</b>. Golpistas trocam uma letra. Confira cada um.",
      [["portal.professorwell.com.br", "V", "É o nome certo."], ["portal.professorwe11.com.br", "F", "Dois números 1 no lugar dos L."], ["portal.profesorwell.com.br", "F", "Falta um S."],
        ["portal.professorwell.com.br/missao", "V", "É o mesmo site, numa página dele."], ["portal.professorwell.com.br.xyz", "F", "O fim do nome mudou: é outro site."]],
      "Olho de lince! 🕵️", "Uma letra trocada leva a outro site. Leia o nome letra por letra."));

  /* ---------- M3 · senhas e duas etapas ---------- */
  A.m3.gancho = { html: "<p>📱 Chegou um SMS no celular da Bia com um código. Logo depois, um “amigo” mandou: “me passa esse código que chegou aí? É para um sorteio!”.</p><p>🤔 Por que alguém quer tanto esse código? O que ele protege?</p>" };
  A.m3.aplicar = [
    msg("🛠️ Na vida real: que tipo de prova é?", "🔐 Verificação em duas etapas", [["S", "🧠 Algo que você sabe"], ["T", "📱 Algo que você tem"], ["E", "👆 Algo que você é"]],
      "Na verificação em duas etapas, a conta pede uma segunda prova. Cada prova abaixo é de qual tipo?",
      [["A senha da conta", "S", "Você sabe: algo que você sabe."], ["O código que chegou por SMS", "T", "Chega ao celular que você tem."], ["A sua digital", "E", "Faz parte de você."],
        ["O PIN do celular", "S", "Você sabe de cabeça."], ["O seu rosto para desbloquear", "E", "Algo que você é."]],
      "Mandou bem! 🔐", "Com duas provas de tipos diferentes, mesmo quem descobrir a senha não entra."),
    VIDA(
      ["Chegou um código no seu celular, e <b>você não pediu nada</b>. O que pode ser?", ["Alguém tentou entrar na conta", "Um presente da operadora", "O celular se atualizando"], "Alguém já tem a sua senha, e a 2ª etapa <b>segurou</b> o ladrão. Troque a senha e não passe o código."],
      ["Uma senha forte tem…", ["12 caracteres ou mais", "Só o seu nome", "Só 4 números"], "Comprida e <b>misturada</b>, sem nada pessoal."],
      ["Usar a mesma senha em todos os sites é…", ["Perigoso", "O mais seguro", "Obrigatório"], "Use <b>uma senha diferente</b> para cada conta importante."])
  ];
  mais("m3", "desafio",
    sin("💪 Marque as senhas fortes (inventadas)", "São senhas <b>inventadas</b>, só para treinar. Marque só as fortes.",
      ["Rede!Milho7Nuvem", "Mesa#Trem48Doce", "Bola?Azul29Gol"],
      [["777777", "Curta e só números."], ["bia2014", "Tem nome e data."], ["futebol", "Só letras e fácil demais."]],
      "Forte: comprida, misturada e sem nada pessoal."));
  /* 🔎 conferida à mão (10/12/2026): Bola?Azul29Gol é aplicação da regra da tabela "Senha fraca × Senha forte" */
  A.m3.desafio[A.m3.desafio.length - 1].autonomia = { ok: ["Rede!Milho7Nuvem", "Mesa#Trem48Doce", "Bola?Azul29Gol"], onde: "💡 Para começar: tabela Senha fraca × Senha forte e a dica da frase-senha" };
  mais("m3", "turbo",
    msg("🚨 Pedido de código: o que fazer?", "📱 Mensagens", [["F", "✅ Faça"], ["N", "🚫 Não faça"]],
      "Chegou um código por SMS e alguém está pedindo. Para cada atitude, faça ou não faça?",
      [["Mandar o código para o “amigo” do sorteio", "N", "O código é só seu."], ["Não passar o código para ninguém", "F", "É a regra de ouro."],
        ["Contar para um adulto", "F", "Pedir ajuda é sempre certo."], ["Passar o código para quem diz ser da empresa", "N", "Empresa séria não pede código."]],
      "Código protegido! 📱", "Se alguém pedir o código, é golpe."));

  /* ---------- M4 · golpes e phishing ---------- */
  A.m4.gancho = { html: "<p>🎮 No chat do jogo apareceu: “Ganhe <b>10.000 moedas grátis</b>! É só entrar com a sua senha neste site!”.</p><p>🤔 É um presente ou uma isca? Como saber?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: golpe ou não?", "💬 Mensagens", [["G", "⚠️ É golpe"], ["O", "✅ Parece confiável"]],
      "Procure os sinais: pressa, prêmio fácil, pedido de senha, código ou dinheiro, erros de português, endereço estranho.",
      [["Seu jogo vai ser apagado! Confirme a senha aqui", "G", "Assusta, dá pressa e pede a senha.", "Chat do jogo"],
        ["Tia, o meu celular quebrou. Paga este boleto para mim hoje?", "G", "Falso parente, com pressa e pedindo dinheiro.", "Número desconhecido"],
        ["Promossão! Celular por 1 real, só hoje!", "G", "Prêmio fácil, pressa e erro de português.", "Loja estranha"],
        ["Amanhã tem jogo da turma na quadra", "O", "Não pede nada.", "Professora de Educação Física"]],
      "Nenhuma isca te pegou! 🎣", "Phishing usa iscas: mensagens e sites falsos. Os sinais denunciam o golpe."),
    VIDA(
      ["Caí num golpe. Qual é o primeiro passo?", ["Parar de responder", "Mandar mais dinheiro", "Apagar o celular"], "Pare de responder e tire print, conte a um adulto, troque a senha, ative as duas etapas e avise os contatos."],
      ["Por que o golpe se chama <b>phishing</b>?", ["Parece “pescaria” em inglês", "É o nome de um jogo antigo", "É o nome do golpista"], "Parecido com <b>fishing</b>, pescaria: a mensagem falsa é a isca."],
      ["“Promossão” escrito assim é…", ["Um sinal de golpe", "Normal em promoções", "Um código de desconto"], "Erros de português são <b>sinal de golpe</b>."])
  ];
  mais("m4", "desafio",
    rota("🆘 Caí num golpe: e agora?", "Coloque <b>na ordem</b> o que fazer.",
      [["🛑", "Parar de responder e tirar print da conversa"], ["🧑‍🏫", "Contar para um adulto de confiança"], ["🔑", "Trocar a senha"], ["📱", "Ativar as duas etapas"], ["📢", "Avisar os contatos para não caírem também"]],
      "Agiu certinho! 🆘", "Parar e tirar print, contar a um adulto, trocar a senha, ativar as duas etapas e avisar os contatos."));
  mais("m4", "turbo",
    sin("🚩 Marque os sinais de golpe", "Marque só os <b>sinais de golpe</b>.",
      ["“Só hoje!”, “Em 1 hora!”", "Algo caro de graça", "“Mande o código que chegou por SMS”", "Endereço estranho, como banc0-oficial.xyz"],
      [["Uma mensagem da escola com o horário da reunião", "Não pede nada."], ["O site oficial com o nome certo e o cadeado", "É o site verdadeiro."]],
      "Pressa, prêmio fácil, pedido de senha, código ou dinheiro, erros de português e endereço estranho."));

  /* ---------- M5 · empatia na rede ---------- */
  A.m5.gancho = { html: "<p>💬 O Caio escreveu no grupo: “KKK VOCÊ É MUITO LENTO NO JOGO”. Ele estava brincando, mas o amigo ficou triste e saiu do grupo.</p><p>🤔 Por que a brincadeira machucou? O que a mensagem escrita não mostra?</p>" };
  A.m5.aplicar = [
    msg("🛠️ Na vida real: enviar ou reescrever?", "💬 Grupo da turma", [["E", "📤 Pode enviar"], ["R", "✏️ Reescreva antes"]],
      "Antes de enviar, use os combinados: é verdade? É gentil? É necessário?",
      [["VOCÊ NUNCA ACERTA NADA!!!", "R", "Tudo em maiúsculas parece grito, e machuca."], ["Valeu pela ajuda no trabalho! 😊", "E", "Gentil, e o emoji mostra o tom."],
        ["Não entendi o dever. Alguém me explica? 🙂", "E", "Pede ajuda com gentileza."], ["Que roupa feia a sua na foto kkk", "R", "Não é gentil nem necessário."], ["Desculpa, não quis te chatear. Vou apagar a mensagem.", "E", "Pedir desculpas e apagar é o combinado."]],
      "Grupo em paz! 🤝", "Na mensagem escrita, não dá para ver o rosto nem ouvir o tom: os combinados evitam mal-entendidos."),
    VIDA(
      ["Escrever TUDO EM MAIÚSCULAS na internet parece…", ["Que você está gritando", "Que você está feliz", "Que você está com pressa"], "Parece <b>grito</b>."],
      ["Alguém escreveu: “A prova foi cancelada!”, mas <b>ninguém confirmou</b>. Que pergunta faltou fazer?", ["É verdade?", "É curto?", "Tem emoji?"], "Sem confirmar, pode ser <b>boato</b>. Se a resposta não for “sim”, não poste."],
      ["Machucou alguém sem querer numa mensagem. O que fazer?", ["Pedir desculpas e apagar a mensagem", "Fingir que nada aconteceu", "Mandar outra pior"], "<b>Pedir desculpas e apagar</b>."])
  ];
  mais("m5", "desafio",
    mem("🧩 Jogo da memória dos combinados", [["🔠 TUDO EM MAIÚSCULAS", "Parece grito"], ["🔁 Ler antes de enviar", "Evita arrependimento"], ["🙂 Emoji", "Mostra o tom"],
      ["⏸️ Esperar a raiva passar", "Evita escrever o que machuca"], ["🤝 Ajudar quem não entendeu", "Explicar com gentileza"], ["Empatia", "Se colocar no lugar do outro"]],
      "Na internet, a gente não vê o rosto do outro: os combinados ajudam."));
  mais("m5", "turbo",
    msg("💡 Empatia em ação", "🎮 Chat do jogo", [["E", "💚 Tem empatia"], ["S", "💔 Sem empatia"]],
      "No chat do jogo, cada resposta tem empatia ou não?",
      [["Um colega errou a jogada: “Calma, na próxima a gente consegue!”", "E", "Se colocou no lugar dele."], ["Um colega errou a jogada: “Sai do time, seu inútil”", "S", "Ofende."],
        ["Alguém novo no jogo pediu ajuda: “Vem, eu te explico!”", "E", "Ajuda com gentileza."], ["Alguém pediu ajuda: “Se vira, ninguém liga”", "S", "Não ajuda e magoa."]],
      "Jogador gente boa! 💚", "Empatia é se colocar no lugar do outro, também no jogo."));

  /* ---------- M6 · cyberbullying ---------- */
  A.m6.gancho = { html: "<p>🖼️ No grupo da turma, alguém postou uma montagem com a foto de uma colega para zombar. Várias pessoas riram e repassaram. A colega não quis mais ir à escola.</p><p>🤔 Isso é “só brincadeira”? O que cada pessoa do grupo poderia ter feito?</p>" };
  A.m6.aplicar = [
    msg("🛠️ Na vida real: e se fosse com você?", "🎯 Você é o alvo", [["A", "✅ Ajuda"], ["P", "❌ Piora"]],
      "Criaram um <b>perfil falso</b> para zombar de você. Cada atitude ajuda ou piora?",
      [["Guardar prints do perfil", "A", "É a prova, mesmo se apagarem."], ["Xingar de volta nos comentários", "P", "A briga cresce, e você também ofende."],
        ["Bloquear e denunciar o perfil", "A", "A plataforma pode tirar do ar."], ["Contar para um adulto de confiança", "A", "Você não precisa resolver sozinho."], ["Ficar calado, com vergonha", "P", "A culpa não é sua: conte a alguém."]],
      "Você sabe se proteger! 💪", "O alvo guarda a prova, bloqueia, denuncia e conta a um adulto. A culpa nunca é dele."),
    VIDA(
      ["O que o <b>alvo</b> deve fazer?", ["Guardar prints e contar a um adulto", "Responder com mais ofensas", "Apagar a conta e não contar a ninguém"], "Guardar <b>prints</b>, bloquear, denunciar e contar a um adulto de confiança."],
      ["Zombam da Lia todo dia no grupo. Ela quer <b>apagar tudo</b> para esquecer. O que fazer antes?", ["Guardar os prints", "Responder com ofensas", "Trocar o nome do grupo"], "O <b>print é a prova</b>. Depois: bloquear, denunciar e contar a um adulto."],
      ["Uma discussão em que os dois discordam com respeito é cyberbullying?", ["Não", "Sim", "Depende do horário"], "Discordar com respeito <b>não</b> é cyberbullying."])
  ];
  mais("m6", "desafio",
    msg("🔍 É cyberbullying ou não?", "💬 Grupo", [["C", "⚠️ É cyberbullying"], ["N", "✅ Não é"]],
      "Cyberbullying é humilhar, ameaçar ou perseguir alguém pela internet, de propósito e várias vezes.",
      [["Um apelido que humilha, repetido todo dia no grupo", "C", "Ofender de propósito, várias vezes."], ["Dois colegas discordam sobre o passeio, com respeito", "N", "Discordar com respeito não é."],
        ["Criar um perfil falso para zombar de alguém", "C", "Fingir ser a pessoa para humilhar."], ["Tirar alguém do grupo de propósito, toda vez", "C", "Excluir para machucar."], ["Um colega pede desculpas por uma piada", "N", "Isso é reparar."]],
      "Você reconheceu! 🔍", "Humilhar, ameaçar ou perseguir, de propósito e várias vezes: é cyberbullying."));
  mais("m6", "turbo",
    mem("🧩 Jogo da memória: quem pode fazer o quê", [["🎯 Alvo", "Guardar prints, bloquear e contar a um adulto"], ["👀 Espectador", "Não repassar e apoiar o colega"], ["😈 Autor", "Parar, apagar e pedir desculpas"],
      ["Print", "A foto da tela, que serve de prova"], ["Denunciar", "Avisar a rede social sobre o abuso"], ["Lei nº 14.811/2024", "Cyberbullying é crime"]],
      "Cada um na história pode fazer algo para o cyberbullying parar."));

  /* ---------- M7 · Wi-Fi público ---------- */
  A.m7.gancho = { html: "<p>📶 Na rodoviária, o celular da Mia mostrou duas redes abertas: <b>Rodoviaria_Oficial</b> e <b>Wi-Fi Gratis Rodoviaria</b>.</p><p>🤔 Qual é a verdadeira? E é seguro entrar no aplicativo do banco ali?</p>" };
  A.m7.aplicar = [
    msg("🛠️ Na vida real: no Wi-Fi da rodoviária", "📶 Wi-Fi público", [["S", "✅ Pode fazer"], ["N", "🚫 Não faça"]],
      "A Mia está no Wi-Fi aberto da rodoviária. Para cada atitude, pode fazer ou não?",
      [["Ver um vídeo de receita", "S", "Nada importante em risco."], ["Entrar no banco e digitar a senha", "N", "Não digite senhas importantes no Wi-Fi público."],
        ["Perguntar no guichê o nome certo da rede", "S", "Evita a rede falsa."], ["Usar os dados móveis para o que é importante", "S", "A conexão do celular não é compartilhada com estranhos."], ["Deixar o celular entrar sozinho em qualquer rede", "N", "Pode entrar numa rede falsa com o mesmo nome."]],
      "Viagem segura! 📶", "No Wi-Fi público: nada de senha importante, nome certo da rede, dados móveis para o importante e esquecer a rede depois."),
    VIDA(
      ["Um golpista criou a rede “Wi-Fi Gratis Praca”. Isso é…", ["Uma rede falsa", "A rede oficial da praça", "Um protocolo novo"], "É uma <b>rede falsa</b>, com nome parecido."],
      ["Depois de usar o Wi-Fi da lanchonete, o melhor é…", ["Esquecer a rede", "Deixar ela salva para sempre", "Contar a senha para todos"], "<b>Esquecer a rede</b>: o celular não entra sozinho de novo."],
      ["Você está no Wi-Fi aberto da praça e precisa pôr a senha num site sem cadeado. O que faz?", ["Não põe a senha nesse site", "Põe a senha bem rápido", "Põe a senha e apaga o histórico"], "Sem o cadeado, a senha <b>viaja aberta</b>, como um cartão-postal, em qualquer rede."])
  ];
  mais("m7", "desafio",
    sin("⚠️ Os riscos do Wi-Fi público", "Marque só os <b>riscos</b> do Wi-Fi público.",
      ["Alguém na mesma rede tentar ver o que não está cifrado", "Uma rede falsa com nome parecido", "O celular entrar sozinho numa rede falsa com o mesmo nome"],
      [["A tela do celular ficar mais clara", "Não tem a ver com a rede."], ["A bateria virar Wi-Fi", "Não existe."]],
      "Bisbilhoteiro na rede, rede falsa e conexão automática."));
  mais("m7", "turbo",
    rota("📶 Usar o Wi-Fi da lanchonete com segurança", "Coloque os passos <b>na ordem</b>.",
      [["❓", "Perguntar ao atendente o nome certo da rede"], ["📶", "Entrar na rede certa"], ["🔒", "Usar só sites com https e cadeado, sem senhas importantes"], ["🗑️", "Esquecer a rede ao sair"]],
      "Conexão segura! 📶", "Nome certo, https, nada de senha importante e esquecer a rede depois."));

  /* ---------- M8 · debate respeitoso ---------- */
  A.m8.gancho = { html: "<p>📣 Nos comentários de um vídeo sobre o jogo novo, a conversa virou briga: “você é burro!”, “cala a boca!”. Ninguém mudou de ideia, e todo mundo saiu chateado.</p><p>🤔 Dá para discordar sem brigar? O que faz uma discussão virar debate?</p>" };
  A.m8.aplicar = [
    msg("🛠️ Na vida real: argumento ou ataque pessoal?", "💬 Comentários", [["A", "✅ Argumento (ataca a ideia)"], ["P", "❌ Ataque pessoal"]],
      "Cada comentário critica a ideia ou ataca a pessoa?",
      [["Eu discordo, porque o jogo fica lento com tantos jogadores.", "A", "Dá um motivo sobre a ideia."], ["Você não sabe nada, seu burro.", "P", "Ataca a pessoa."],
        ["Penso diferente, porque nesse horário muita gente trabalha.", "A", "Discorda da ideia e dá um motivo."], ["Ninguém liga para o que você fala.", "P", "Ataca a pessoa."], ["Acho melhor esperar, porque li no jornal da cidade que a praça vai reabrir.", "A", "Dá um motivo e a fonte da informação."]],
      "Debate de respeito! 🤝", "Critique a ideia, não a pessoa. Dê um motivo e, se puder, a fonte."),
    VIDA(
      ["No debate, enquanto o outro fala, você…", ["Ouve até o fim", "Interrompe", "Grita mais alto"], "<b>Ouvir até o fim</b> e esperar a vez."],
      ["A turma discutiu o passeio com respeito, votou, e a sua ideia <b>perdeu</b>. O que fazer?", ["Aceitar e participar", "Dizer que a votação não valeu", "Parar de falar com a turma"], "<b>Aceitar discordar</b>: dá para pensar diferente e continuar junto."],
      ["Para dar força ao seu argumento, você pode…", ["Dizer o motivo e a fonte", "Xingar quem discorda", "Escrever em maiúsculas"], "Dar o <b>motivo</b> e a <b>fonte</b>."])
  ];
  mais("m8", "desafio",
    sin("🤝 As atitudes do bom debate", "Marque só as atitudes de um <b>debate respeitoso</b>.",
      ["Esperar o outro terminar antes de responder", "Dizer por que pensa assim", "Aceitar que o outro continue com a opinião dele"],
      [["Chamar o outro de burro", "Ataque pessoal."], ["Falar todo mundo ao mesmo tempo", "Um fala de cada vez."]],
      "Ouvir, esperar a vez, dar um motivo e aceitar discordar."));
  mais("m8", "turbo",
    mem("🧩 Jogo da memória do debate", [["Argumento", "Ataca a ideia, com um motivo"], ["Ataque pessoal", "Ataca a pessoa"], ["Fonte", "De onde veio a informação"],
      ["👂 Ouvir até o fim", "Esperar o outro terminar"], ["✋ Esperar a vez", "Um fala de cada vez"], ["🤝 Aceitar discordar", "Cada um pode manter a opinião"]],
      "Critique a ideia, não a pessoa."));
})();

/* ---------- ✨ Melhorias do 3º bimestre (27/12/2026, "Autorizo"): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-3bim"]; if (!A) return;
  const poe = (m, nivel, i, ...novas) => A[m][nivel].splice(i, 0, ...novas);                                 // entra na posição i
  const tira = (m, nivel, i) => A[m][nivel].splice(i, 1)[0];
  const bonus = (m, b) => { b.titulo = "⭐ Bônus: " + b.titulo.replace(/^\S+\s(?=[A-ZÁÉÍÓÚ])/u, x => /[a-zà-ú]/i.test(x) ? x : ""); b.titulo = b.titulo.replace(/: (.)/u, (x, c) => ": " + c.toUpperCase()); delete b.maisTempo; A[m].bonus = [b]; };
  const M = (titulo, app, botoes, texto, itens, explicacao) => ({ tipo: "mensagens", titulo, app, enunciado: "<p>" + texto + "</p>", botoes: botoes.map(([id, rot]) => ({ id, rot })), itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), explicacao });
  const C = (titulo, texto, cats, itens, explicacao) => ({ tipo: "classificar", titulo, enunciado: "<p>" + texto + "</p>", categorias: cats.map(([id, rot, ic, desc]) => ({ id, rot, ic, desc })), itens: itens.map(([t, ic, c]) => ({ t, ic, c })), explicacao });
  const L = (titulo, texto, pares, explicacao) => ({ tipo: "ligar", titulo, enunciado: "<p>" + texto + "</p>", pares: pares.map(([a, b]) => ({ a, b })), explicacao });
  const O = (titulo, texto, itens, dica, explicacao) => ({ tipo: "ordenar", titulo, enunciado: "<p>" + texto + "</p>", itens, dicas: [dica], explicacao });
  const S = (titulo, texto, ops, dica, explicacao) => ({ tipo: "sinais", titulo, enunciado: "<p>" + texto + "</p>", opcoes: ops.map(([t, x]) => x === true ? { t, certo: true } : { t, certo: false, why: x }), dicas: [dica], explicacao });
  const T = (titulo, texto, colunas, linhas, dica, explicacao) => ({ tipo: "tabela", titulo, enunciado: "<p>" + texto + "</p>", colunas, linhas: linhas.map(([t, op, r]) => [t, op ? { op, r } : { r }]), dicas: [dica], explicacao });
  const ME = (titulo, pares, explicacao) => ({ tipo: "memoria", titulo, porRodada: 3, pares: pares.map(([a, b]) => ({ a, b })), explicacao });
  const de = (m, x) => Object.assign(x, { de: m });

  /* M1 · protocolos */
  bonus("m1", tira("m1", "turbo", 1)); tira("m1", "turbo", 0); tira("m1", "desafio", 1);   // a 1ª memória e a conversa do HTTP repetiam o Básico e a Mão na massa
  A.m1.desafio.push(T("Quem faz: navegador ou servidor?", "Na conversa do HTTP, cada um tem o seu trabalho.", ["Tarefa", "Quem faz"], [["Pede a página", ["navegador", "servidor"], "navegador"], ["Guarda o site", ["navegador", "servidor"], "servidor"], ["Manda a página ou o erro 404", ["navegador", "servidor"], "servidor"], ["Mostra a página na tela", ["navegador", "servidor"], "navegador"]], "Um está no seu computador; o outro está longe, guardando o site.", "O navegador pede e mostra. O servidor guarda e responde."),
  M("🩺 Por que a página não abriu?", "🆘 Pedidos de ajuda", [["4", "🔎 A página não existe (404)"], ["W", "📶 Falta a rede"]], "Leia o sintoma e descubra a causa.", [["Apareceu “página não encontrada”.", "4", "O servidor respondeu, mas não tem essa página."], ["O roteador está desligado da tomada.", "W", "Sem roteador, não há rede sem fio."], ["O link leva a uma página que foi apagada.", "4", "O site existe; a página, não."], ["Nenhum site abre, e o desenho do Wi-Fi sumiu.", "W", "O aparelho está sem rede."], ["O endereço do site está certo, mas errei o nome da página.", "4", "Página com nome errado não existe."]], "404 é uma resposta: a rede funciona! Sem rede, nem resposta chega."));
  A.m1.turbo.push(O("A conversa que termina em 404", "Você clicou num link velho. O que acontece, na ordem?", ["Você clica no link", "O navegador pede a página ao servidor", "O servidor procura e não acha", "O servidor responde: erro 404", "O navegador mostra “página não encontrada”"], "Quem procura a página é o servidor.", "O protocolo funciona até quando dá errado: há um pedido e há uma resposta."),
  S("Também é regra combinada?", "Protocolo é uma regra que <strong>todos seguem</strong> para se entender. Marque o que se parece com um protocolo.", [["Levantar a mão para falar na sala", true], ["Dizer “câmbio” no rádio para passar a vez", true], ["Parar quando o sinal fica vermelho", true], ["O time para o qual cada um torce", "É gosto de cada um: não há regra."], ["A cor da mochila", "Cada um escolhe a sua."]], "Pergunte: se alguém não seguir, vira confusão?", "Mão levantada, câmbio e sinal vermelho são combinados. Gosto pessoal não é."),
  T("A rede da escola em grafo (com o 2º bimestre 🔁)", "Ligações: <strong>Celular – Roteador · Notebook – Roteador · Impressora – Roteador · Roteador – Servidor</strong>.", ["Pergunta", "Resposta"], [["Quantos vértices (aparelhos)?", ["4", "5", "6"], "5"], ["Quantas arestas (ligações)?", ["4", "5", "6"], "4"], ["Quem tem o maior grau?", ["Celular", "Roteador", "Servidor"], "Roteador"], ["Que protocolo liga o notebook sem cabo?", ["Wi-Fi", "HTTP", "Bluetooth"], "Wi-Fi"]], "Conte os nomes diferentes e depois os pares.", "5 aparelhos e 4 ligações. O roteador aparece nas quatro: grau 4. Sem ele, ninguém conversa."));

  /* M2 · HTTPS */
  bonus("m2", tira("m2", "turbo", 0)); tira("m2", "desafio", 1);   // a lista do que conferir já está no Básico
  A.m2.desafio.push(C("O cadeado cuida ou eu confiro?", "O 🔒 faz uma parte. A outra é com você.", [["C", "O cadeado cuida", "🔒", "do caminho"], ["E", "Eu confiro", "👀", "o site"]], [["Ninguém lê os dados no caminho", "🛣️", "C"], ["O nome do site está certo", "🔤", "E"], ["A senha viaja embaralhada", "🔀", "C"], ["A loja é honesta", "🤝", "E"], ["Quem espia no caminho só vê bagunça", "🙈", "C"], ["Fui eu que digitei o endereço", "⌨️", "E"]], "O cadeado cuida da viagem dos dados. Se o site é o certo, quem descobre é você."),
  T("🔤 Qual é o nome do site?", "O nome vai <strong>até a primeira barra /</strong>, depois do https://. O que vem depois é uma página dele.", ["Endereço", "O nome do site é"], [["https://portal.professorwell.com.br/missao", ["portal.professorwell.com.br", "missao"], "portal.professorwell.com.br"], ["https://www.jogoverde.com.br/entrar", ["entrar", "www.jogoverde.com.br"], "www.jogoverde.com.br"], ["https://jogoverde.com.br.premio.xyz/entrar", ["jogoverde.com.br", "jogoverde.com.br.premio.xyz"], "jogoverde.com.br.premio.xyz"]], "No último, siga lendo até achar a barra.", "No último, o nome vai até .xyz: é outro site, que só <strong>começa</strong> parecido. É golpe!"));
  A.m2.turbo.push({ tipo: "cesar", titulo: "🔐 Embaralhe como o https (um jeito bem simples)", chaveInicial: 3, enunciado: "<p>O https cifra com contas difíceis. Aqui vai um jeito antigo e fácil: cada letra <strong>anda 3 casas</strong> no alfabeto (A vira D). Para ler, a letra <strong>volta 3 casas</strong>. Use a tira.</p>", tarefas: [{ tipo: "cifrar", claro: "GOL", cifrado: "JRO" }, { tipo: "decifrar", claro: "SENHA", cifrado: "VHQKD" }], dicas: ["G anda para H, I, J.", "Para decifrar, vá para trás: V, U, T, S."], explicacao: "GOL → JRO e VHQKD → SENHA. Quem espia no caminho só vê letras embaralhadas. O https usa um segredo muito mais forte." },
  L("Correio, telefone e internet (com a Missão 1 🔁)", "Ligue cada palavra da rede à comparação.", [["http://", "Cartão-postal"], ["https://", "Carta lacrada"], ["Protocolo", "As regras do telefonema"], ["IP", "O endereço escrito no envelope"]], "IP entrega no lugar certo; HTTP leva a página; o S lacra a carta."));

  /* M3 · senhas */
  bonus("m3", ME("memória da conta segura", [["Frase-senha", "Palavras misturadas, longa e fácil de lembrar"], ["PIN", "Senha curta de números"], ["SMS", "Mensagem de texto do celular"], ["Duas etapas", "A senha e mais uma prova"], ["Caractere", "Cada letra, número, símbolo ou espaço"], ["Digital", "Uma prova que você é"]], "Senha forte mais uma segunda prova: a conta fica muito mais segura."));
  A.m3.desafio.push(T("🩺 Conserte a senha", "Todas são inventadas. O que cada uma precisa?", ["Senha", "Conserto"], [["pipaverdevoa", ["ficar mais comprida", "ter maiúsculas, números e símbolos", "tirar nome e data"], "ter maiúsculas, números e símbolos"], ["Rio#7", ["ficar mais comprida", "ter maiúsculas, números e símbolos", "tirar nome e data"], "ficar mais comprida"], ["Julia#14Maio2014", ["ficar mais comprida", "ter maiúsculas, números e símbolos", "tirar nome e data"], "tirar nome e data"]], "Confira: 12 caracteres, mistura e nada pessoal.", "pipaverdevoa só tem letras minúsculas. Rio#7 é curta. Julia#14Maio2014 é longa, mas tem nome e aniversário."),
  S("Duas etapas: o que é verdade?", "Marque só as frases <strong>verdadeiras</strong>.", [["Quem descobre só a senha não consegue entrar", true], ["A digital pode ser a segunda prova", true], ["O código do SMS é só meu", true], ["Com duas etapas, 123456 já serve", "A senha continua importante: são duas portas."], ["Posso mostrar o código para um amigo", "Nem para o melhor amigo: quem pede é golpista."]], "Duas portas fechadas são melhores que uma.", "Senha forte e segunda prova trabalham juntas."));
  A.m3.turbo[0] = T("As duas provas são diferentes?", "Duas etapas protegem mais quando as provas são de <strong>tipos diferentes</strong>: algo que você sabe, tem ou é.", ["As duas provas", "São…"], [["Senha + código no celular", ["de tipos diferentes", "do mesmo tipo"], "de tipos diferentes"], ["Senha + PIN", ["de tipos diferentes", "do mesmo tipo"], "do mesmo tipo"], ["Rosto + digital", ["de tipos diferentes", "do mesmo tipo"], "do mesmo tipo"], ["PIN + digital", ["de tipos diferentes", "do mesmo tipo"], "de tipos diferentes"]], "Escreva ao lado de cada prova: sabe, tem ou é.", "Senha e PIN: você sabe os dois. Rosto e digital: você é os dois. Misturando os tipos, o ladrão precisa de duas coisas bem diferentes.");
  A.m3.turbo.push(T("🔢 Quantos PINs existem?", "Só com números, cada posição tem 10 opções. <strong>Regra:</strong> multiplique 10 × 10 × …, uma vez para cada posição.", ["PIN de…", "Combinações"], [["1 número", null, "10"], ["2 números", null, "100"], ["3 números", null, "1000"], ["4 números", null, "10000"]], "Escreva o 1 e tantos zeros quantas forem as posições.", "10 · 100 · 1000 · 10000. Cada número a mais deixa 10 vezes mais difícil de adivinhar."),
  O("Entrar na conta, do jeito seguro (com a Missão 2 🔁)", "A conta da Bia tem duas etapas. Coloque em ordem.", ["Digitar o endereço e conferir o nome do site", "Digitar a senha", "O site pede a segunda prova", "Olhar o código que chegou ao celular", "Digitar o código, sem mostrar a ninguém"], "Antes da senha, confira onde você está.", "Site certo → senha → segunda prova → código. Se o site fosse falso, pararia no primeiro passo."));

  /* M4 · golpes */
  bonus("m4", tira("m4", "turbo", 0)); tira("m4", "turbo", 0); tira("m4", "desafio", 1);   // os sinais e a ordem do que fazer já estão no Básico
  A.m4.desafio.push(C("Que sinal é este?", "Cada pedaço de mensagem mostra um sinal de golpe. Separe.", [["P", "Pressa", "⏰", "tem de ser já"], ["S", "Pede segredo", "🔑", "senha ou código"], ["D", "Pede dinheiro", "💸", "Pix, frete, taxa"], ["E", "Erro ou endereço estranho", "✍️", "algo mal escrito"]], [["“Só até meia-noite!”", "🕛", "P"], ["“Me manda o código que chegou”", "📲", "S"], ["“Pague só o frete”", "📦", "D"], ["“Promossão imperdivel”", "📝", "E"], ["“Últimos 5 minutos!”", "⏳", "P"], ["www.banc0-oficial.xyz", "🌐", "E"]], "Um sinal já pede cuidado. Dois ou mais: é quase certo que é golpe."),
  L("Como conferir a verdade?", "Ligue a mensagem ao jeito <strong>seguro</strong> de conferir.", [["“Oi, troquei de número. Me manda um Pix?”", "Ligar para o número antigo da pessoa"], ["“Sua conta será bloqueada. Clique aqui.”", "Digitar o endereço do site oficial e olhar a conta"], ["“Moedas grátis do seu jogo!”", "Procurar a promoção dentro do próprio jogo"], ["“Você ganhou! Pague o frete.”", "Lembrar: quem ganha prêmio não paga"]], "Confira sempre por um caminho seu, e nunca pelo link ou número da mensagem."));
  A.m4.turbo = [T("🕵️ O detetive do e-mail", "Remetente: suporte@jog0verde.xyz. Texto: <strong>“Olá, jogador do Jogo Verde! Sua conta será apagada HOJE. Clique e digite a sua senha.”</strong> Analise cada parte.", ["Parte do e-mail", "O que mostra"], [["Remetente jog0verde.xyz", ["sinal de golpe", "não prova nada"], "sinal de golpe"], ["Conta apagada HOJE", ["sinal de golpe", "não prova nada"], "sinal de golpe"], ["Pede a sua senha", ["sinal de golpe", "não prova nada"], "sinal de golpe"], ["Sabe o nome do jogo", ["sinal de golpe", "não prova nada"], "não prova nada"]], "Olhe letra por letra o endereço de quem mandou.", "Zero no lugar do O, pressa e pedido de senha: três sinais. Saber o nome do jogo não prova nada: qualquer um pode escrever."),
    O("Por dentro do golpe", "Entender o truque ajuda a escapar dele. Coloque em ordem o que o golpista faz e o que acontece.", ["O golpista cria um site falso, bem parecido", "Ele manda a isca para muita gente", "Alguém com pressa clica no link", "A pessoa digita a senha no site falso", "O golpista usa a senha para entrar na conta"], "Sem site falso, o link não leva a lugar nenhum.", "Site falso → isca → clique → senha → conta roubada. Parou para conferir? A corrente quebra no 3º passo."),
    S("Por que ele quer o código? (com a Missão 3 🔁)", "O golpista insiste: “me passa o código que chegou por SMS”. Marque os motivos <strong>verdadeiros</strong>.", [["Para passar pela segunda etapa da minha conta", true], ["Porque ele já pode ter a minha senha", true], ["Para entrar como se fosse eu", true], ["Para ver se o meu celular funciona", "Desculpa de golpista."], ["Porque a empresa precisa confirmar", "Empresa séria nunca pede o código."]], "Lembre: o código é a segunda prova.", "Com a senha e o código, ele abre as duas portas. Por isso o código é só seu.")];

  /* M5 · empatia */
  bonus("m5", tira("m5", "desafio", 1));
  A.m5.desafio.push(M("Que combinado faltou?", "💬 Grupo da turma", [["M", "🔠 Não gritar"], ["L", "🔁 Ler antes"], ["R", "⏸️ Esperar a raiva"], ["T", "🙂 Mostrar o tom"]], "Deu confusão no grupo. Qual combinado teria ajudado?", [["“CADÊ O MEU CADERNO???”", "M", "Tudo em maiúsculas parece grito."], ["Era brincadeira, mas o amigo achou que era sério.", "T", "Um emoji mostraria o tom."], ["Mandou o recado no grupo errado.", "L", "Ler e olhar o grupo antes de enviar."], ["Logo depois da briga, escreveu algo que machucou.", "R", "Com calma, a resposta seria outra."], ["O texto foi com uma palavra trocada, que virou ofensa.", "L", "Uma lida antes de enviar resolvia."]], "Quase toda confusão no grupo começa num combinado esquecido."),
  T("✏️ Reescreva com empatia", "A ideia é a mesma; muda o jeito de dizer. Escolha a melhor versão.", ["Mensagem que machuca", "Versão com empatia"], [["“VOCÊ NÃO FEZ NADA!”", ["“Falta a sua parte. Precisa de ajuda?”", "“Preguiçoso como sempre, né?”"], "“Falta a sua parte. Precisa de ajuda?”"], ["“Que desenho feio.”", ["“Nem criança desenha assim.”", "“Gostei das cores! E se o sol for maior?”"], "“Gostei das cores! E se o sol for maior?”"], ["“Você é muito lento.”", ["“Sem pressa, a gente espera.”", "“Anda logo, tartaruga!”"], "“Sem pressa, a gente espera.”"]], "Qual das duas você gostaria de receber?", "Dá para pedir, sugerir e até criticar sem machucar."));
  A.m5.turbo.push(C("Qual pergunta deu “não”?", "Pergunte nesta ordem: é verdade? É gentil? É necessário? Marque a <strong>primeira</strong> que deu “não”.", [["V", "Não é verdade", "❓", "ninguém confirmou"], ["G", "Não é gentil", "💔", "machuca"], ["N", "Não é necessário", "📢", "não ajuda ninguém"]], [["“Dizem que a prova foi cancelada”", "📄", "V"], ["“Você canta muito mal, kkk”", "🎤", "G"], ["40 figurinhas no grupo de avisos", "🖼️", "N"], ["“Que cabelo estranho o dele, kkk”", "💇", "G"], ["“Ouvi que a cantina vai fechar”, sem confirmar", "🏪", "V"], ["Repetir o recado que todos já leram", "🔁", "N"]], "Um “não” já basta: não poste."),
  S("O colega caiu num golpe (com a Missão 4 🔁)", "Ele está com vergonha de contar. O que ajuda?", [["“Isso acontece com muita gente. Vamos resolver.”", true], ["Ajudar a guardar os prints", true], ["Ir com ele contar para um adulto", true], ["“Eu nunca cairia nessa!”", "Aumenta a vergonha, e ele para de contar."], ["Contar para a turma rir", "Machuca e espalha."]], "Coloque-se no lugar dele.", "Quem se sente acolhido conta logo, e aí dá tempo de trocar a senha. Empatia também protege."));

  /* M6 · cyberbullying */
  bonus("m6", tira("m6", "turbo", 1)); tira("m6", "desafio", 1);   // repetia a Mão na massa
  A.m6.desafio.push(C("Quem é quem nesta história?", "Fizeram uma montagem com a foto de um aluno e espalharam um boato sobre ele. Descubra o papel de cada um.", [["L", "Alvo", "🎯", "quem sofre"], ["E", "Espectador", "👀", "quem vê"], ["U", "Autor", "✋", "quem pratica"]], [["Fez a montagem", "🖼️", "U"], ["É a pessoa da foto", "📷", "L"], ["Recebeu no grupo e viu", "📱", "E"], ["Inventou o boato", "🗣️", "U"], ["Leu o boato e avisou o professor", "🙋", "E"], ["O boato é sobre ele", "😟", "L"]], "Autor faz, alvo sofre, espectador vê. O espectador pode mudar a história: não repassar, apoiar e avisar."),
  L("Cada atitude tem um motivo", "Ligue o que fazer ao <strong>porquê</strong>.", [["Guardar o print", "Ter a prova, mesmo se apagarem"], ["Bloquear", "A pessoa não consegue mais falar com você"], ["Denunciar", "A plataforma pode tirar do ar"], ["Contar para um adulto", "Ter ajuda para resolver"], ["Apoiar o colega", "Ele não se sente sozinho"]], "Cada atitude faz uma parte. Juntas, elas param o cyberbullying."));
  A.m6.turbo.push(T("🔢 A força de não repassar", "Cada pessoa que repassa uma montagem manda para <strong>10 pessoas</strong>. <strong>Multiplique</strong> por 10.", ["Situação", "Pessoas que recebem"], [["1 pessoa repassa", null, "10"], ["10 pessoas repassam", null, "100"], ["Dessas 10, só 4 repassam", null, "40"], ["Ninguém repassa", null, "0"]], "Conte quantos repassam e multiplique por 10.", "1 × 10 = 10 · 10 × 10 = 100 · 4 × 10 = 40 · 0. Cada um que não repassa protege 10 pessoas de ver e o colega de sofrer mais."),
  S("Mensagem de apoio de verdade (com a Missão 5 🔁)", "Você vai escrever para o colega que está sofrendo. Marque as mensagens que <strong>ajudam</strong>.", [["“Vi o que fizeram. A culpa não é sua.”", true], ["“Quer que eu vá com você falar com a coordenação?”", true], ["“Estou do seu lado.”", true], ["“Deixa pra lá, foi só brincadeira.”", "Diminui o que ele está sentindo."], ["“No seu lugar, eu xingava de volta.”", "Responder com ofensa piora a situação."]], "Empatia: o que você gostaria de ouvir?", "Apoiar é acreditar no colega, ficar perto e ajudar a buscar um adulto."));

  /* M7 · Wi-Fi público */
  bonus("m7", tira("m7", "turbo", 0));
  A.m7.desafio.push(M("Qual rede é a certa?", "📶 O atendente disse: a rede é Lanche_Cliente", [["S", "✅ É a certa"], ["N", "🎭 Pode ser falsa"]], "Compare o nome letra por letra com o que o atendente falou.", [["Lanche_Cliente", "S", "Igualzinha."], ["Lanche_Clientes_Gratis", "N", "Tem letras e palavra a mais."], ["Lanche-Cliente", "N", "O traço está no meio (-), e o certo é embaixo (_)."], ["Lanche_C1iente", "N", "Número 1 no lugar da letra l."]], "Uma letra diferente já é outra rede. Na dúvida, pergunte de novo."),
  T("O celular entra sozinho?", "A Mia usou o Wi-Fi da praça ontem. Hoje ela passa por lá com o celular no bolso.", ["Situação", "O celular…"], [["Ela não esqueceu a rede, e o Wi-Fi está ligado", ["entra sozinho", "não entra sozinho"], "entra sozinho"], ["Ela mandou o celular esquecer a rede", ["entra sozinho", "não entra sozinho"], "não entra sozinho"], ["O Wi-Fi do celular está desligado", ["entra sozinho", "não entra sozinho"], "não entra sozinho"], ["Não esqueceu, e um golpista criou uma rede com o mesmo nome", ["entra sozinho", "não entra sozinho"], "entra sozinho"]], "O celular só conhece o nome da rede.", "O celular entra pelo nome: por isso cai até na rede falsa. Esquecer a rede ou desligar o Wi-Fi evita."));
  A.m7.turbo.push(S("Na rede aberta, o https ajuda? (com as Missões 2 e 4 🔁)", "Marque só o que é <strong>verdade</strong>.", [["Com https, quem espia vê dados embaralhados", true], ["Sem https, a senha viaja aberta", true], ["Mesmo com https, confiro o nome do site", true], ["Com https, qualquer rede falsa fica segura", "Numa rede falsa, podem levar você a um site falso."], ["Na rede aberta, todo site perde o cadeado", "O cadeado é do site, não da rede."]], "O https cuida do caminho; o nome do site, quem confere é você.", "O https ajuda muito, mas não resolve tudo: rede certa, site certo e nada de senha importante."),
  T("📱 Conta dos dados móveis", "O pacote da Mia é de <strong>1.000 MB</strong> (MB mede quanto de internet ela gasta). Cada vídeo gasta <strong>100 MB</strong>. <strong>Multiplique</strong> ou <strong>divida</strong>.", ["Situação", "Resposta"], [["Viu 3 vídeos com os dados móveis. Quantos MB gastou?", null, "300"], ["Quantos MB sobraram?", null, "700"], ["Quantos vídeos cabem no pacote inteiro?", null, "10"], ["Viu 5 vídeos no Wi-Fi de casa. Quantos MB do pacote gastou?", null, "0"]], "No Wi-Fi, o pacote do celular não é usado.", "3 × 100 = 300 · 1.000 − 300 = 700 · 1.000 ÷ 100 = 10 · no Wi-Fi de casa, 0. Guarde os dados móveis para o que é importante."));

  /* M8 · debate */
  bonus("m8", tira("m8", "turbo", 0)); A.m8.turbo = [];   // a memória repetia o Básico
  A.m8.desafio.push(C("Opinião ou informação com fonte?", "Opinião é o que cada um pensa. Informação com <strong>fonte</strong> dá para conferir.", [["O", "Opinião", "💭", "o que cada um pensa"], ["F", "Informação com fonte", "📚", "dá para conferir"]], [["“O recreio devia ser maior.”", "⏰", "O"], ["“Li no jornal da cidade que a praça reabre em maio.”", "📰", "F"], ["“Futebol é melhor que vôlei.”", "⚽", "O"], ["“O site da prefeitura mostra 3 linhas de ônibus.”", "🚌", "F"], ["“Azul é a cor mais bonita.”", "💙", "O"]], "As duas podem entrar no debate. A informação com fonte deixa o argumento mais forte."),
  T("✏️ De ataque para argumento", "Troque o ataque por um argumento que diga a mesma discordância.", ["Ataque", "Argumento"], [["“Só um bobo gosta desse jogo.”", ["“Não gosto, porque as fases se repetem.”", "“Bobo é quem inventou.”"], "“Não gosto, porque as fases se repetem.”"], ["“Você sempre escolhe errado.”", ["“Cala a boca e me deixa escolher.”", "“Prefiro o outro lugar, porque tem sombra.”"], "“Prefiro o outro lugar, porque tem sombra.”"], ["“Que ideia ridícula!”", ["“Acho caro: cada um pagaria 20 reais.”", "“Ridícula é a sua cara.”"], "“Acho caro: cada um pagaria 20 reais.”"]], "O argumento quase sempre tem um “porque”.", "Fale da ideia e diga o motivo: a conversa continua."));
  A.m8.turbo.push(O("Monte uma boa resposta", "O colega acabou de dar a opinião dele, e você discorda. Coloque em ordem.", ["Ouvir até o fim", "Dizer que discorda, com respeito", "Dar o motivo: “porque…”", "Contar de onde veio a informação", "Ouvir a resposta do colega"], "Primeiro ouvidos, depois a voz.", "Ouvir → discordar → motivo → fonte → ouvir de novo. É uma conversa, não uma briga."),
  S("🗳️ Debate: o recreio devia ser maior?", "Marque os bons <strong>argumentos</strong>, a favor ou contra.", [["“A fila da cantina é grande, e o tempo não dá.”", true], ["“Se o recreio aumentar, a aula termina mais tarde.”", true], ["“Perguntei a 20 colegas, e 18 querem.”", true], ["“Só preguiçoso quer isso.”", "É ataque pessoal."], ["“Porque sim.”", "Não diz o motivo."]], "Bom argumento tem motivo e não ataca ninguém.", "Dos dois lados há bons argumentos: motivo, informação e respeito."),
  M("Debate, ataque ou cyberbullying? (com a Missão 6 🔁)", "💬 Comentários na rede", [["D", "🤝 Debate"], ["A", "💢 Ataque pessoal"], ["C", "🛑 Cyberbullying"]], "Lembre: cyberbullying é de propósito e <strong>várias vezes</strong>.", [["“Discordo, porque o ingresso ficou caro.”", "D", "Critica a ideia, com motivo."], ["“Você é burro!”, dito uma vez, na raiva", "A", "Ofende a pessoa. Peça desculpas e apague."], ["Todo dia, no grupo, zombam da opinião dela", "C", "Repetido e de propósito."], ["“Entendi, mas prefiro outro dia, porque chove muito em janeiro.”", "D", "Respeito e motivo."], ["Montagem com quem discordou, repassada toda semana", "C", "Humilhar, várias vezes."]], "O ataque repetido vira cyberbullying. Pare no começo: critique a ideia, nunca a pessoa."));

  /* Revisão */
  A.rv.desafio.push(de("m1", T("Desafio M1: que protocolo é?", "Escolha o protocolo de cada situação.", ["Situação", "Protocolo"], [["Ouvir música no fone sem fio", ["Bluetooth", "Wi-Fi", "HTTP"], "Bluetooth"], ["Entrar na rede da escola sem cabo", ["Bluetooth", "Wi-Fi", "HTTP"], "Wi-Fi"], ["Pedir uma página ao servidor", ["Bluetooth", "Wi-Fi", "HTTP"], "HTTP"]], "Pertinho, rede sem fio ou página?", "Fone: Bluetooth. Rede sem fio: Wi-Fi. Página: HTTP.")),
    de("m3", C("Desafio M3: sabe, tem ou é?", "Separe as provas.", [["S", "Sabe", "🧠", "está na cabeça"], ["T", "Tem", "📱", "está com você"], ["E", "É", "👆", "faz parte de você"]], [["O PIN", "🔢", "S"], ["O código do SMS", "📩", "T"], ["O rosto", "🙂", "E"], ["A senha", "🔑", "S"]], "PIN e senha você sabe; o código chega ao celular que você tem; o rosto é seu.")),
    de("m5", S("Desafio M5: antes de postar", "Marque o que ajuda a não machucar ninguém.", [["Ler antes de enviar", true], ["Esperar a raiva passar", true], ["Escrever em maiúsculas para chamar a atenção", "Parece grito."], ["Responder na hora da briga", "Com raiva, a gente machuca."]], "Pense nos combinados.", "Ler antes e esperar a raiva passar evitam quase toda confusão.")));
  poe("rv", "turbo", 0, de("m2", T("Turbo M2: qual é o nome do site?", "O nome vai até a primeira barra /, depois do https://.", ["Endereço", "Nome do site"], [["https://www.lojaazul.com.br/ofertas", ["ofertas", "www.lojaazul.com.br"], "www.lojaazul.com.br"], ["https://lojaazul.com.br.brinde.xyz/entrar", ["lojaazul.com.br", "lojaazul.com.br.brinde.xyz"], "lojaazul.com.br.brinde.xyz"]], "Leia até a barra.", "O segundo termina em .xyz: é outro site, criado para enganar.")),
    de("m4", M("Turbo M4: golpe ou normal?", "📩 Mensagens", [["G", "🎣 Golpe"], ["N", "✅ Normal"]], "Procure os sinais.", [["“Só hoje: celular grátis, pague o frete!”", "G", "Pressa, prêmio e dinheiro."], ["“A aula de quinta será no laboratório.”", "N", "Não pede nada estranho."], ["“Sou da empresa. Me diga o código do SMS.”", "G", "Empresa séria nunca pede o código."]], "Pressa, prêmio, dinheiro ou código: desconfie.")),
    de("m6", L("Turbo M6: quem faz o quê?", "Ligue cada papel ao que ele pode fazer.", [["Alvo", "Guardar prints e contar a um adulto"], ["Espectador", "Não repassar e apoiar"], ["Autor", "Parar, apagar e pedir desculpas"]], "Cada papel pode ajudar a história a terminar bem.")),
    de("m7", S("Turbo M7: Wi-Fi da rodoviária", "Marque as atitudes <strong>seguras</strong>.", [["Perguntar o nome certo da rede", true], ["Usar os dados móveis para o banco", true], ["Entrar na primeira rede com “grátis” no nome", "Pode ser rede falsa."]], "O que é importante fica longe da rede aberta.", "Rede certa para o simples, dados móveis para o importante.")),
    de("m8", O("Turbo M8: discordar com respeito", "Coloque em ordem.", ["Ouvir até o fim", "Dizer que discorda", "Explicar o motivo"], "Primeiro, ouvir.", "Ouvir → discordar → motivo.")));

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { permissoes: "Pergunte: sem essa permissão, o aplicativo ainda faz o que promete?", memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 6º ano — 2º bimestre de 2027 (Algoritmos)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF06CO02, EF06CO03, EF06CO04, EF06CO05.
   Padrão (19/11/2026): nada de "escreva uma frase"; formatos sempre alternados; correção automática;
   Bit ("Me ajuda, robô!") nas práticas; respostas sempre escritas na apostila.
   ============================================================ */
(function () {
  // 🤖 Bit no labirinto: mostra o MÉTODO num labirinto diferente (nunca a resposta)
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num labirinto <b>diferente</b> do seu. Cada seta anda <b>uma casa</b>.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Antes de cada seta, eu olho se a próxima casa é parede 🧱. No fim, aperto ▶ Executar para testar.", painel: null, espera: 2600 }],
    fim: fim || "Agora é a sua vez: monte o caminho do seu labirinto. 💪" });

PORTAL.registrarAtividades("informatica-6ano-2027-2bim", {

  /* ============ MISSÃO 1 — Algoritmos do dia a dia ============ */
  m1: {
    pratica: [
      { tipo: "rota", titulo: "Monte o algoritmo: um copo de suco",
        enunciado: "<p>Um <strong>algoritmo</strong> é uma sequência de passos, em ordem. Clique nos passos <strong>na ordem</strong> em que eles acontecem.</p>",
        etapas: [
          { ic: "🥤", t: "Pegar um copo", dica: "Primeiro, o copo: sem ele não dá para fazer nada." },
          { ic: "🥄", t: "Colocar 2 colheres de suco em pó no copo" },
          { ic: "🚰", t: "Encher o copo com água", dica: "A água vem depois do pó, para dar para mexer." },
          { ic: "🌀", t: "Mexer com a colher" },
          { ic: "😋", t: "Beber o suco", dica: "Beber é o resultado: fica no fim." }],
        okMsg: "Algoritmo na ordem certa! Começo, meio e fim, e o resultado é o copo de suco. 🥤",
        explicacao: "Um algoritmo tem começo, meio e fim. Cada passo é uma <strong>instrução</strong> clara e precisa (“2 colheres”, e não “um pouco”)." }
    ],
    basico: [
      { tipo: "classificar", titulo: "Instrução clara e precisa ou vaga?",
        enunciado: "<p>O computador não adivinha nada. Separe as instruções <strong>precisas</strong> (dizem exatamente o que fazer) das <strong>vagas</strong> (deixam dúvida).</p>",
        categorias: [{ id: "P", rot: "✅ Clara e precisa" }, { id: "V", rot: "❓ Vaga" }],
        itens: [{ t: "Coloque 2 colheres de açúcar", c: "P" }, { t: "Coloque um pouco de açúcar", c: "V" }, { t: "Ande 3 passos para a frente", c: "P" },
          { t: "Vai por ali", c: "V" }, { t: "Encha o copo com água até a metade", c: "P" }, { t: "Faz o suco aí", c: "V" }],
        dicas: ["Pergunte: dá para fazer sem perguntar nada? Se sim, é precisa.", "“Um pouco”, “por ali” e “aí” deixam dúvida."],
        explicacao: "Instrução <strong>precisa</strong> diz exatamente o que fazer (números, quantidades, direções). A vaga deixa dúvida, e o computador não sabe adivinhar." },
      { tipo: "memoria", titulo: "Jogo da memória: as palavras novas",
        pares: [{ a: "Algoritmo", b: "Sequência de passos, em ordem, para resolver um problema" }, { a: "Instrução", b: "Cada passo do algoritmo, uma ordem clara" },
          { a: "Programa", b: "Algoritmo escrito na linguagem do computador" }, { a: "Resultado", b: "O que se consegue no fim do algoritmo" }],
        explicacao: "Algoritmo = passos em ordem · instrução = cada passo · programa = algoritmo para o computador · resultado = o que se consegue no fim." },
      { tipo: "escolha", titulo: "O que você sabe sobre algoritmos?",
        perguntas: [
          { p: "Qual destes é um algoritmo?", opcoes: ["A receita de um bolo, passo a passo", "A foto de um bolo na revista", "A lista de preços da padaria"], certo: 0, why: "A receita tem passos em ordem que levam a um resultado: o bolo." },
          { p: "Por que as instruções para o computador precisam ser precisas?", opcoes: ["Porque ele faz só o que mandamos", "Porque ele esquece o que é comprido", "Porque ele só entende números"], certo: 0, why: "O computador não entende “um pouco” nem “por ali”." },
          { p: "De onde vem a palavra algoritmo?", opcoes: ["Do nome de al-Khwarizmi", "Da palavra “alarme”", "Do nome de um robô"], certo: 0, why: "al-Khwarizmi viveu há mais de mil anos." }],
        explicacao: "Algoritmo = passos em ordem; instruções precisas, porque o computador não adivinha; o nome vem de al-Khwarizmi." }
    ],
    desafio: [
      { tipo: "ordenar", titulo: "Coloque em ordem: fazer um sanduíche",
        itens: ["Pegar duas fatias de pão", "Passar a manteiga numa fatia", "Colocar o queijo por cima da manteiga", "Fechar com a outra fatia", "Comer o sanduíche"],
        explicacao: "Se trocar a ordem, não dá certo: não tem como fechar o sanduíche antes de colocar o recheio!" }
    ],
    turbo: [
      { tipo: "caca", titulo: "Caça-palavras do algoritmo",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>",
        palavras: ["ALGORITMO", "PASSO", "ORDEM", "PROGRAMA", "PRECISO"],
        pistas: ["Sequência de passos para resolver um problema", "Cada parte de um algoritmo", "Os passos de um algoritmo vêm em ___ (1º, 2º, 3º…)", "Algoritmo escrito para o computador", "Que diz exatamente o que fazer"], tam: 10,
        explicacao: "Você achou as palavras principais da Missão 1!" }
    ],
    vf: [
      { v: true, why: "É a definição de algoritmo." },
      { v: false, corrigir: { trecho: "adivinha o que queremos", opcoes: ["adivinha o que queremos", "não adivinha nada", "adivinha só quando é fácil"], certo: "não adivinha nada" }, why: "O computador faz exatamente o que mandamos." },
      { v: false, corrigir: { trecho: "é uma instrução precisa", opcoes: ["é uma instrução precisa", "é uma instrução vaga", "é um programa"], certo: "é uma instrução vaga" }, why: "“Um pouco” deixa dúvida." },
      { v: true, why: "Tem passos em ordem e um resultado." },
      { v: true, why: "Programa é um algoritmo na linguagem do computador." }
    ]
  },

  /* ============ MISSÃO 2 — Sequência ============ */
  m2: {
    pratica: [
      { tipo: "robo", titulo: "Leve o robô 🤖 até a estrela ⭐ com setas",
        robo: BIT("🗺️ Outro labirinto: o robô em A1, a estrela em C2", [["Da casa A1, ➡️ vai para B1.", "➡️ (A1 → B1)"], ["De B1, ➡️ vai para C1.", "➡️ (B1 → C1)"], ["De C1, ⬇️ desce para C2: estrela!", "⬇️ (C1 → C2) ⭐", true]]),
        enunciado: "<p>Clique nas setas para montar o programa, <strong>uma seta por casa</strong>, sem passar pelas paredes 🧱. Depois clique em <strong>▶ Executar</strong>.</p>",
        grade: ["R..#.", ".#.#.", ".#...", ".###.", "....*"],
        solucao: [["D", 1], ["D", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["R", 1], ["R", 1]],
        dicas: ["Pela coluna A dá para descer até a linha 5.", "Depois, é só ir para a direita até a estrela."],
        explicacao: "Um caminho certo: ⬇️ ⬇️ ⬇️ ⬇️ ➡️ ➡️ ➡️ ➡️. O robô faz as setas uma depois da outra: é a sequência." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "Algoritmo para atravessar a rua com segurança",
        itens: ["Parar na calçada", "Olhar para os dois lados", "Esperar o sinal de pedestre ficar verde", "Atravessar na faixa, sem correr"],
        alternativas: [[0, 2, 1, 3]],
        explicacao: "Primeiro parar, depois olhar e esperar o sinal (ou esperar e olhar), e só então atravessar na faixa. A ordem protege você!" },
      { tipo: "ligar", titulo: "O que dá errado quando a ordem é trocada?",
        pares: [{ a: "Calçar o tênis antes da meia", b: "A meia fica por cima do tênis" }, { a: "Entrar na sala antes de abrir a porta", b: "Você bate na porta fechada" },
          { a: "Escovar os dentes antes de pôr o creme dental", b: "Escova sem creme" }, { a: "Apertar Iniciar no micro-ondas antes de pôr a comida", b: "O micro-ondas esquenta vazio" }],
        explicacao: "Trocar a ordem dos passos <strong>muda o resultado</strong>. Por isso, na sequência, a ordem importa." },
      { tipo: "robo", titulo: "Labirinto 2: o caminho com curva",
        robo: BIT("🗺️ Outro labirinto: o robô em A1, a estrela em B3", [["De A1, ⬇️ desce para A2.", "⬇️ (A1 → A2)"], ["De A2, ⬇️ desce para A3.", "⬇️ (A2 → A3)"], ["De A3, ➡️ vai para B3: estrela!", "➡️ (A3 → B3) ⭐", true]]),
        enunciado: "<p>Uma seta por casa. Atenção às paredes 🧱!</p>",
        grade: ["R.#..", "#.#.#", "#....", "####.", "....*"],
        solucao: [["R", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1]],
        dicas: ["De A1, só dá para ir para a direita.", "Desça pela coluna B até a linha 3.", "Depois vá para a direita até a coluna E e desça até a estrela."],
        explicacao: "Um caminho certo: ➡️ ⬇️ ⬇️ ➡️ ➡️ ➡️ ⬇️ ⬇️." }
    ],
    desafio: [
      { tipo: "robo", titulo: "🟡 O labirinto grande",
        robo: BIT("🗺️ Outro labirinto: subir e descer", [["Às vezes o caminho precisa <b>subir</b> ⬆️ antes de chegar.", "⬆️ também vale!"], ["Eu sigo o corredor livre, casa por casa.", "casa por casa", true]]),
        enunciado: "<p>Agora o labirinto tem 6 colunas. Planeje antes de clicar!</p>",
        grade: ["R.#...", ".##.#.", "....#.", "#.##..", "..#.#.", "#...#*"],
        solucao: [["D", 1], ["D", 1], ["R", 1], ["R", 1], ["R", 1], ["U", 1], ["U", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1], ["D", 1], ["D", 1], ["D", 1]],
        dicas: ["Desça até A3 e vá para a direita até D3.", "De D3 suba até D1 e vá para a direita até F1.", "Pela coluna F dá para descer até a estrela."],
        explicacao: "Um caminho certo: ⬇️ ⬇️ ➡️ ➡️ ➡️ ⬆️ ⬆️ ➡️ ➡️ ⬇️ ⬇️ ⬇️ ⬇️ ⬇️ (14 passos)." }
    ],
    turbo: [
      { tipo: "completar", titulo: "Complete: o que é sequência",
        texto: "Na **sequência**, o computador faz as instruções uma depois da outra, na **ordem** em que estão escritas, sem **pular** nenhuma. Trocar a ordem muda o **resultado**. No labirinto, cada **comando** anda uma casa.",
        explicacao: "Sequência = uma instrução depois da outra, sem pular e sem mudar a ordem." }
    ],
    vf: [
      { v: true, why: "É a ideia de sequência." },
      { v: false, corrigir: { trecho: "nunca muda o resultado", opcoes: ["nunca muda o resultado", "pode mudar o resultado", "apaga o resultado"], certo: "pode mudar o resultado" }, why: "Calçar o tênis antes da meia não dá certo." },
      { v: true, why: "Cada seta é um passo de uma casa." },
      { v: false, corrigir: { trecho: "pode pular um passo do algoritmo quando quiser", opcoes: ["pode pular um passo do algoritmo quando quiser", "faz todos os passos, na ordem", "faz primeiro os passos mais fáceis"], certo: "faz todos os passos, na ordem" }, why: "O computador nunca pula passos." },
      { v: true, why: "É a dica para montar a sequência." }
    ]
  },

  /* ============ MISSÃO 3 — Repetição ============ */
  m3: {
    pratica: [
      { tipo: "robo", titulo: "Caminho em zigue-zague usando “repita”", compacto: 5,
        robo: BIT("🔁 Juntando setas iguais: ➡️ ➡️ ➡️ ⬇️ ⬇️", [["Três ➡️ seguidas viram <b>um bloco só</b>: repita 3× ➡️ (uso o + para aumentar).", "repita 3× ➡️"], ["Duas ⬇️ seguidas: repita 2× ⬇️.", "repita 2× ⬇️", true], ["Em vez de 5 blocos, ficaram 2!", "5 → 2 blocos"]],
          "Agora é a sua vez: junte as setas iguais com o + e o −. 💪"),
        enunciado: "<p>Clique numa seta e use o <strong>+</strong> para dizer quantas vezes ela se repete. A meta é chegar com <strong>no máximo 5 blocos</strong>.</p>",
        grade: ["R....", "####.", ".....", ".####", "....*"],
        solucao: [["R", 4], ["D", 2], ["L", 4], ["D", 2], ["R", 4]],
        dicas: ["Primeiro: repita 4× ➡️.", "Depois desça 2 casas, volte 4 para a esquerda, desça 2 e vá 4 para a direita."],
        explicacao: "repita 4× ➡️ · repita 2× ⬇️ · repita 4× ⬅️ · repita 2× ⬇️ · repita 4× ➡️ = 16 passos em só 5 blocos!" }
    ],
    basico: [
      { tipo: "pintura", titulo: "Siga o algoritmo de pintura com repetição",
        forma: "quadrado", n: 6, pretos: [2, 4, 6],
        regra: "<strong>Repita 6 vezes:</strong> desenhe um quadrado. O 2º, o 4º e o 6º quadrado ficam pretos; os outros ficam brancos.",
        dicas: ["São 6 quadrados. Pinte só o 2º, o 4º e o 6º."],
        explicacao: "A repetição desenhou os 6 quadrados; o padrão (branco, preto, branco, preto…) decide a cor." },
      { tipo: "tabela", titulo: "Quantas vezes repetir?",
        enunciado: "<p>Escolha quantas vezes cada comando precisa ser repetido para fazer o mesmo que a sequência.</p>",
        colunas: ["Sequência", "Com repetição"],
        linhas: [["➡️ ➡️ ➡️", { op: ["repita 2× ➡️", "repita 3× ➡️", "repita 4× ➡️"], r: "repita 3× ➡️" }],
          ["👏 👏 👏 👏 👏", { op: ["repita 4× 👏", "repita 5× 👏", "repita 6× 👏"], r: "repita 5× 👏" }],
          ["⬇️ ⬇️", { op: ["repita 1× ⬇️", "repita 2× ⬇️", "repita 3× ⬇️"], r: "repita 2× ⬇️" }],
          ["🦘 🦘 🦘 🦘", { op: ["repita 3× 🦘", "repita 4× 🦘", "repita 5× 🦘"], r: "repita 4× 🦘" }]],
        explicacao: "Conte quantas vezes o passo aparece: esse é o número do “repita”." },
      { tipo: "ligar", titulo: "Ligue cada repetição ao que ela faz",
        pares: [{ a: "Repita 3 vezes: bater palma", b: "👏 👏 👏" }, { a: "Repita 2 vezes: pular", b: "🦘 🦘" },
          { a: "Repita 4 vezes: ande 1 casa e vire", b: "Desenha um quadrado" }, { a: "Repetição que nunca para", b: "Laço infinito" }],
        explicacao: "A repetição faz o mesmo passo (ou grupo de passos) várias vezes. A que nunca para é o laço infinito." }
    ],
    desafio: [
      { tipo: "robo", titulo: "🟡 Só 3 blocos!", compacto: 3,
        robo: BIT("🔁 Outro caminho: repita 5× ⬇️ · repita 2× ➡️", [["Conto quantas casas iguais seguidas: 5 para baixo.", "repita 5× ⬇️"], ["Depois, 2 para a direita.", "repita 2× ➡️", true]]),
        enunciado: "<p>Leve o robô até a estrela usando <strong>no máximo 3 blocos</strong>.</p>",
        grade: ["R.....", "#####.", "#####.", "#####.", "#####.", "*....."],
        solucao: [["R", 5], ["D", 5], ["L", 5]],
        dicas: ["Conte as casas livres na primeira linha.", "Depois desça pela coluna F e volte pela última linha."],
        explicacao: "repita 5× ➡️ · repita 5× ⬇️ · repita 5× ⬅️: 15 passos em 3 blocos." }
    ],
    turbo: [
      { tipo: "escolha", titulo: "Quando a repetição para?",
        perguntas: [
          { p: "“Repita 3 vezes: tocar o sino.” Quantas vezes o sino toca?", opcoes: ["3 vezes", "1 vez", "Para sempre"], certo: 0, why: "A repetição para depois da 3ª vez." },
          { p: "Um programa ficou travado repetindo o mesmo passo sem parar. Isso é:", opcoes: ["Um laço infinito", "Uma sequência", "Um padrão bonito"], certo: 0, why: "Laço infinito é a repetição que nunca termina." },
          { p: "Por que a repetição ajuda a corrigir um algoritmo?", opcoes: ["Porque basta mudar um número, em vez de vários passos", "Porque ela apaga os erros sozinha", "Porque ela deixa o algoritmo mais comprido"], certo: 0, why: "De 4 para 5 passos, muda só o número." }],
        explicacao: "Toda repetição precisa saber quando parar; a que não para é o laço infinito." }
    ],
    vf: [
      { v: true, why: "Junta passos iguais num bloco só." },
      { v: true, why: "As duas formas fazem 3 passos para a direita." },
      { v: false, corrigir: { trecho: "que para depois de 3 vezes", opcoes: ["que para depois de 3 vezes", "que nunca para", "que acontece uma vez só"], certo: "que nunca para" }, why: "O laço infinito nunca termina." },
      { v: true, why: "Laço é outro nome da repetição." },
      { v: false, corrigir: { trecho: "Não dá para repetir um grupo de passos", opcoes: ["Não dá para repetir um grupo de passos", "Dá para repetir um grupo de passos", "Só dá para repetir o primeiro passo"], certo: "Dá para repetir um grupo de passos" }, why: "“Repita 4 vezes: ande e vire” repete um grupo." }
    ]
  },

  /* ============ MISSÃO 4 — Seleção ============ */
  m4: {
    pratica: [
      { tipo: "pintura", titulo: "Algoritmo de pintura com se… senão",
        forma: "quadrado", n: 5, pretos: [1, 5],
        regra: "<strong>Repita 5 vezes:</strong> desenhe um quadrado. <strong>Se</strong> for o 1º ou o último, pinte de preto; <strong>senão</strong>, deixe branco.",
        dicas: ["A condição é: “é o 1º ou o último?”. Só esses dois ficam pretos."],
        explicacao: "Para cada quadrado o algoritmo pergunta a condição: se sim (verdadeiro) pinta; senão (falso) deixa branco." }
    ],
    basico: [
      { tipo: "tabela", titulo: "Monte as instruções de seleção",
        enunciado: "<p>Cada linha tem uma <strong>condição</strong> (Se…). Escolha o que acontece no <strong>então</strong> (verdadeiro) e no <strong>senão</strong> (falso).</p>",
        colunas: ["Se…", "então…", "senão…"],
        linhas: [["o sinal do pedestre estiver verde", { op: ["atravesso", "espero"], r: "atravesso" }, { op: ["atravesso", "espero"], r: "espero" }],
          ["a senha estiver certa", { op: ["o celular abre", "aparece “senha incorreta”"], r: "o celular abre" }, { op: ["o celular abre", "aparece “senha incorreta”"], r: "aparece “senha incorreta”" }],
          ["a bateria estiver abaixo de 20%", { op: ["aparece o aviso de bateria fraca", "nada acontece"], r: "aparece o aviso de bateria fraca" }, { op: ["aparece o aviso de bateria fraca", "nada acontece"], r: "nada acontece" }]],
        explicacao: "Então = o que acontece quando a condição é verdadeira; senão = quando é falsa." },
      { tipo: "classificar", modo: "tabela", titulo: "Hoje, a condição é verdadeira ou falsa?",
        enunciado: "<p>Imagine este dia: <strong>está chovendo</strong>, <strong>são 8 horas da manhã</strong> e <strong>hoje é quarta-feira</strong>. Responda cada condição.</p>",
        colunaItem: "Condição", colunaResp: "V ou F",
        categorias: [{ id: "V", rot: "V" }, { id: "F", rot: "F" }],
        itens: [{ t: "Está chovendo?", c: "V", why: "O dia descrito tem chuva." }, { t: "É de noite?", c: "F", why: "São 8 horas da manhã." },
          { t: "Hoje é quarta-feira?", c: "V", why: "O dia descrito é quarta-feira." }, { t: "Hoje é sábado?", c: "F", why: "Hoje é quarta-feira." }],
        explicacao: "A condição só tem duas respostas: <strong>verdadeiro</strong> (sim) ou <strong>falso</strong> (não)." },
      { tipo: "memoria", titulo: "Jogo da memória da seleção",
        pares: [{ a: "Se", b: "Começa a condição" }, { a: "Então", b: "O que faz quando a condição é verdadeira" }, { a: "Senão", b: "O que faz quando a condição é falsa" }, { a: "Condição", b: "Pergunta de sim ou não" }],
        explicacao: "Se (condição) → então (verdadeiro) → senão (falso)." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "O que o algoritmo faz?",
        enunciado: "<p>Algoritmo do jogo: <strong>se</strong> o personagem pegar a moeda, <strong>então</strong> ganha 10 pontos; <strong>senão</strong>, continua com os mesmos pontos.</p>",
        perguntas: [
          { p: "O personagem pegou a moeda. O que acontece?", opcoes: ["Ganha 10 pontos", "Continua com os mesmos pontos", "O jogo acaba"], certo: 0, why: "A condição é verdadeira: vale o então." },
          { p: "O personagem passou longe da moeda. O que acontece?", opcoes: ["Continua com os mesmos pontos", "Ganha 10 pontos do mesmo jeito", "Perde os pontos que já tinha"], certo: 0, why: "A condição é falsa: vale o senão." },
          { p: "Qual é a condição desse algoritmo?", opcoes: ["Pegou a moeda?", "Ganhar 10 pontos", "Continuar com os mesmos pontos"], certo: 0, why: "A condição é a pergunta de sim ou não." }],
        explicacao: "Primeiro responda à condição; depois siga o então (sim) ou o senão (não)." }
    ],
    turbo: [
      { tipo: "sinais", titulo: "Marque as boas condições",
        enunciado: "<p>Uma boa condição só pode ser respondida com <strong>sim ou não</strong>. Marque todas as boas condições.</p>",
        opcoes: [{ t: "Está chovendo?", certo: true }, { t: "O sinal do pedestre está verde?", certo: true }, { t: "A nota é 5,0 ou mais?", certo: true }, { t: "A porta está aberta?", certo: true },
          { t: "Que horas são?", certo: false }, { t: "Qual é o seu nome?", certo: false }, { t: "Quantos alunos vieram hoje?", certo: false }],
        explicacao: "“Que horas são?” e “Qual é o seu nome?” não têm resposta sim ou não, então não servem como condição." }
    ],
    vf: [
      { v: true, why: "É a definição de seleção." },
      { v: false, corrigir: { trecho: "é uma boa condição", opcoes: ["é uma boa condição", "não é uma boa condição", "é um bom senão"], certo: "não é uma boa condição" }, why: "A resposta não é sim nem não." },
      { v: true, why: "O senão é o caminho do falso." },
      { v: true, why: "Sim (verdadeiro) ou não (falso)." },
      { v: false, corrigir: { trecho: "Não dá para usar", opcoes: ["Não dá para usar", "Dá para usar", "Só o robô consegue usar"], certo: "Dá para usar" }, why: "O algoritmo de pintura usa as duas." }
    ]
  },

  /* ============ MISSÃO 5 — Entradas e saídas ============ */
  m5: {
    pratica: [
      { tipo: "classificar", titulo: "Fazer um bolo: entrada, processamento ou saída?",
        categorias: [{ id: "E", rot: "📥 Entrada (do que eu preciso)" }, { id: "P", rot: "⚙️ Processamento (os passos)" }, { id: "S", rot: "📤 Saída (o resultado)" }],
        itens: [{ t: "Farinha", c: "E" }, { t: "Ovos", c: "E" }, { t: "Leite", c: "E" }, { t: "Misturar tudo", c: "P" }, { t: "Assar no forno", c: "P" }, { t: "O bolo pronto", c: "S" }],
        explicacao: "Entradas = ingredientes; processamento = misturar e assar; saída = o bolo pronto." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Ligue cada problema à saída esperada",
        pares: [{ a: "Calcular a média da prova", b: "A média" }, { a: "Mandar um áudio", b: "O áudio enviado" },
          { a: "Achar o caminho no mapa", b: "O caminho na tela" }, { a: "Somar 2 + 3 na calculadora", b: "O número 5 na tela" }],
        explicacao: "A <strong>saída</strong> é o resultado que o algoritmo entrega no fim." },
      { tipo: "tabela", titulo: "A calculadora: entrada ou saída?",
        colunas: ["O que acontece", "É…"],
        linhas: [["Você digita o número 2", { op: ["entrada", "saída"], r: "entrada" }], ["Você aperta o sinal de +", { op: ["entrada", "saída"], r: "entrada" }],
          ["Você digita o número 3", { op: ["entrada", "saída"], r: "entrada" }], ["Aparece 5 na tela", { op: ["entrada", "saída"], r: "saída" }]],
        explicacao: "Os números e a conta são as entradas; o resultado na tela é a saída." },
      { tipo: "escolha", titulo: "Pense nas entradas e nas saídas",
        perguntas: [
          { p: "Para mandar um áudio pelo celular, qual é a entrada?", opcoes: ["A sua voz, pelo microfone", "O áudio enviado", "A tela do celular"], certo: 0, why: "A voz entra pelo microfone." },
          { p: "Se faltar uma entrada (por exemplo, os ovos do bolo), o que acontece?", opcoes: ["O algoritmo pode não funcionar", "O algoritmo pula para o fim", "O resultado sai igual"], certo: 0, why: "Sem as entradas certas, não sai o resultado." },
          { p: "Para que serve saber a saída esperada?", opcoes: ["Para conferir se o algoritmo deu certo", "Para não precisar das entradas", "Para o algoritmo ficar mais lento"], certo: 0, why: "Comparando com o esperado, dá para conferir." }],
        explicacao: "Entrada = o que o algoritmo recebe; saída = o que ele entrega; a saída esperada serve para conferir." },
      { tipo: "classificar", titulo: "Que tipo de dado é este?",
        enunciado: "<p>Use a tabela <strong>Tipo de dado · O que é · Exemplo</strong> do 💡 Para começar.</p>",
        categorias: [{ id: "N", rot: "🔢 Número" }, { id: "T", rot: "🔤 Texto" }, { id: "L", rot: "✅ Lógico (sim ou não)" }],
        itens: [{ t: "A idade: 12", c: "N" }, { t: "O preço do lanche: 5 reais", c: "N" }, { t: "O nome do aluno: Ana", c: "T" }, { t: "Uma mensagem: “Cheguei!”", c: "T" },
          { t: "Acertou a senha?", c: "L" }, { t: "O celular está carregado?", c: "L" }],
        explicacao: "Número dá para fazer conta; texto são letras e palavras; lógico só tem duas respostas: sim ou não." },
      { tipo: "escolha", titulo: "Problema: dadas as entradas, qual saída?",
        perguntas: [
          { p: "O que é <b>definir um problema</b>?", opcoes: ["Dizer as entradas e a saída que quero", "Dizer só o nome do problema", "Escolher quem vai resolver"], certo: 0, why: "Um problema é uma ligação entre entrada e saída." },
          { p: "Problema: dadas as notas das provas, quero a média. De que tipo é a <b>saída</b>?", opcoes: ["Número", "Texto", "Lógico (sim ou não)"], certo: 0, why: "A média é um número." },
          { p: "Problema: dado o nome do aluno, quero saber se ele está na lista. De que tipo é a <b>saída</b>?", opcoes: ["Lógico", "Número", "Texto"], certo: 0, why: "Só tem duas respostas: está ou não está." }],
        explicacao: "Definir o problema é ligar as entradas à saída que eu quero, sabendo o tipo de cada dado." }
    ],
    desafio: [
      { tipo: "completar", titulo: "Complete: entradas e saídas",
        texto: "Antes de resolver um problema, pergunto do que eu preciso: são as **entradas**. Depois, o que quero conseguir no fim: é a **saída**. Os passos que transformam uma na outra são o **processamento**. Na calculadora, os números digitados são **entradas** e o resultado na tela é a **saída**.",
        explicacao: "Entradas → processamento → saída." }
    ],
    turbo: [
      { tipo: "caca", titulo: "Caça-palavras das entradas e saídas",
        palavras: ["ENTRADA", "SAIDA", "PROBLEMA", "RESULTADO"],
        pistas: ["Do que o algoritmo precisa para começar", "O que o algoritmo entrega no fim (sem acento)", "A situação que queremos resolver", "O que se consegue no fim"], tam: 10,
        explicacao: "Entrada, saída, problema e resultado: as palavras da Missão 5." }
    ],
    vf: [
      { v: true, why: "É a definição de entrada." },
      { v: false, corrigir: { trecho: "é uma entrada", opcoes: ["é uma entrada", "é uma saída", "é um processamento"], certo: "é uma saída" }, why: "O resultado na tela é a saída." },
      { v: true, why: "Sem ovos, não sai o bolo." },
      { v: true, why: "Comparando, dá para conferir." },
      { v: true, why: "É a definição de processamento." }
    ]
  },

  /* ============ MISSÃO 6 — Decompor ============ */
  m6: {
    pratica: [
      { tipo: "classificar", titulo: "Organizar o aniversário da turma: cada tarefa em uma parte",
        categorias: [{ id: "D", rot: "🎈 Decoração" }, { id: "C", rot: "🍰 Comida" }, { id: "L", rot: "🧹 Limpeza" }],
        itens: [{ t: "Encher os balões", c: "D" }, { t: "Pendurar a faixa", c: "D" }, { t: "Comprar o bolo", c: "C" }, { t: "Fazer o suco", c: "C" },
          { t: "Recolher o lixo", c: "L" }, { t: "Arrumar as cadeiras no fim", c: "L" }],
        explicacao: "Dividindo em partes (subproblemas), cada grupo cuida de uma, e o problema grande fica fácil." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Quais são partes do problema “fazer um trabalho em grupo”?",
        enunciado: "<p>Marque todas as <strong>partes menores</strong> que, juntas, resolvem o problema.</p>",
        opcoes: [{ t: "Pesquisar o assunto", certo: true }, { t: "Fazer o cartaz", certo: true }, { t: "Ensaiar a apresentação", certo: true }, { t: "Apresentar para a turma", certo: true },
          { t: "Jogar videogame", certo: false }, { t: "Dormir até tarde", certo: false }],
        explicacao: "Cada parte é um subproblema; juntas, resolvem o trabalho inteiro." },
      { tipo: "memoria", titulo: "Jogo da memória da decomposição",
        pares: [{ a: "Decompor", b: "Dividir um problema grande em partes menores" }, { a: "Subproblema", b: "Cada parte menor do problema" },
          { a: "Equipe", b: "Grupo que divide as partes do trabalho" }, { a: "Juntar e conferir", b: "O último passo, quando as partes ficam prontas" }],
        explicacao: "Decompor = dividir; subproblema = cada parte; no fim, juntar tudo e conferir." },
      { tipo: "ordenar", titulo: "Coloque em ordem os passos para decompor",
        itens: ["Dizer qual é o problema grande", "Perguntar: de que partes ele é feito?", "Resolver uma parte de cada vez", "Juntar tudo e conferir"],
        explicacao: "1. o problema; 2. as partes; 3. uma parte de cada vez; 4. juntar e conferir." }
    ],
    desafio: [
      { tipo: "ligar", titulo: "Ligue cada problema grande a uma das suas partes",
        pares: [{ a: "Arrumar o quarto", b: "Arrumar a cama" }, { a: "Fazer um jogo de celular", b: "Desenhar os personagens" },
          { a: "Estudar para a prova", b: "Revisar um assunto por dia" }, { a: "Jogar uma partida de futebol", b: "Defender o gol" }],
        explicacao: "Todo problema grande pode ser dividido em partes menores." }
    ],
    turbo: [
      { tipo: "escolha", titulo: "Por que decompor?",
        perguntas: [
          { p: "O que acontece com um problema grande quando ele é decomposto?", opcoes: ["Vira partes menores e mais fáceis", "Vira um problema maior ainda", "Fica pronto sem precisar resolver"], certo: 0, why: "Cada parte é mais fácil de resolver." },
          { p: "Como os programadores fazem um jogo de celular?", opcoes: ["Dividem em partes, e cada equipe cuida de uma", "Uma pessoa faz tudo de uma vez", "Copiam outro jogo"], certo: 0, why: "Personagens, cenário, pontos e sons são partes." },
          { p: "Quando o problema grande está resolvido?", opcoes: ["Quando todas as partes ficam prontas e são juntadas", "Quando a primeira parte fica pronta", "Antes de começar"], certo: 0, why: "Só com todas as partes juntas." }],
        explicacao: "Decompor deixa cada parte fácil; no fim, junta-se tudo." }
    ],
    vf: [
      { v: true, why: "É a definição de decompor." },
      { v: true, why: "É o nome de cada parte." },
      { v: false, corrigir: { trecho: "resolver todas as partes ao mesmo tempo, sozinho", opcoes: ["resolver todas as partes ao mesmo tempo, sozinho", "resolver uma parte de cada vez", "resolver só a parte mais fácil"], certo: "resolver uma parte de cada vez" }, why: "Uma parte de cada vez, ou dividindo com a equipe." },
      { v: true, why: "Cada equipe cuida de uma parte." },
      { v: false, corrigir: { trecho: "mais difícil", opcoes: ["mais difícil", "mais fácil", "mais comprido"], certo: "mais fácil" }, why: "Partes menores são mais fáceis." }
    ]
  },

  /* ============ MISSÃO 7 — Extra: Caça ao erro ============ */
  m7: {
    pratica: [
      { tipo: "robo", titulo: "Conserte o programa do robô 🐞",
        robo: BIT("🐞 Como eu acho um bug", [["1. Aperto ▶ Executar e vejo onde o robô para ou bate.", "1. testar"], ["2. Comparo com o caminho certo e acho o <b>primeiro</b> passo errado.", "2. achar o primeiro erro", true], ["3. Mudo só esse passo (✕ apaga uma seta) e testo de novo.", "3. corrigir e testar"]],
          "Agora é a sua vez: teste, ache o passo errado e conserte. 💪"),
        enunciado: "<p>Este programa já vem pronto, mas tem um <strong>bug</strong>! Aperte <strong>▶ Executar</strong>, veja onde o robô erra e conserte (o ✕ apaga uma seta).</p>",
        grade: ["R..#", "##.#", "....", "*##."],
        inicial: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["L", 1], ["L", 1], ["L", 1], ["D", 1]],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["L", 1], ["L", 1], ["D", 1]],
        dicas: ["Execute e conte: o robô anda uma casa a mais para a esquerda.", "Apague um dos ⬅️."],
        explicacao: "O bug era um ⬅️ a mais. Certo: ➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬇️." }
    ],
    basico: [
      { tipo: "escolha", titulo: "Ache o passo errado",
        perguntas: [
          { p: "Algoritmo: 1. Pegar o copo. 2. Beber o suco. 3. Colocar o suco no copo. Qual passo está fora de ordem?", opcoes: ["O passo 2: beber", "O passo 1: pegar", "Nenhum: está certo"], certo: 0, why: "Não dá para beber antes de colocar o suco." },
          { p: "Algoritmo: 1. Abrir a porta. 2. Entrar. Faltou fechar a porta. Que tipo de erro é esse?", opcoes: ["Um passo que falta", "Um passo a mais", "Um passo fora de ordem"], certo: 0, why: "O passo “fechar a porta” não está lá." },
          { p: "Qual é o jeito certo de caçar o erro?", opcoes: ["Testar, achar o 1º passo errado e corrigir só ele", "Mudar vários passos de uma vez, para ir mais rápido", "Apagar o programa e começar tudo de novo"], certo: 0, why: "É o passo a passo da depuração." }],
        explicacao: "Erros comuns: passo fora de ordem, que falta, a mais, ou número errado na repetição." },
      { tipo: "ordenar", titulo: "Depure: coloque o algoritmo na ordem certa",
        enunciado: "<p>Este algoritmo de lavar as mãos tem um bug: os passos estão fora de ordem. Coloque-os na ordem certa.</p>",
        itens: ["Molhar as mãos", "Passar sabonete", "Esfregar as mãos por 20 segundos", "Enxaguar com água", "Secar com a toalha"],
        explicacao: "Corrigido: molhar, ensaboar, esfregar, enxaguar e secar." }
    ],
    desafio: [
      { tipo: "classificar", titulo: "Algoritmo certo ou com bug?",
        categorias: [{ id: "C", rot: "✅ Certo" }, { id: "B", rot: "🐞 Tem bug" }],
        itens: [{ t: "Pegar o copo, colocar água, beber", c: "C" }, { t: "Beber, pegar o copo, colocar água", c: "B" },
          { t: "Calçar a meia, calçar o tênis", c: "C" }, { t: "Calçar o tênis, calçar a meia", c: "B" },
          { t: "Repita 3 vezes: bater palma (para fazer 3 palmas)", c: "C" }, { t: "Repita 5 vezes: bater palma (para fazer 3 palmas)", c: "B" }],
        explicacao: "O bug pode ser a ordem trocada ou o número errado na repetição." }
    ],
    turbo: [
      { tipo: "robo", titulo: "🔴 O robô que repete demais", compacto: 1,
        robo: BIT("🔁 Um repita com número errado", [["Execute: se o robô passa da estrela, o número do repita está grande.", "número grande → passa"], ["Conto as casas até a estrela e ajusto com o −.", "ajustar com −", true]]),
        enunciado: "<p>O programa <strong>repita 5× ➡️</strong> faz o robô sair do tabuleiro! Conserte usando o <strong>−</strong>, com 1 bloco só.</p>",
        grade: ["R...*", "....."],
        inicial: [["R", 5]],
        solucao: [["R", 4]],
        dicas: ["Conte as casas de A1 até a estrela."],
        explicacao: "São 4 casas até a estrela: repita 4× ➡️. O bug era o número da repetição." }
    ],
    vf: [
      { v: true, why: "É a definição de bug." },
      { v: true, why: "Depurar = achar e corrigir." },
      { v: false, corrigir: { trecho: "mudar todos os passos de uma vez", opcoes: ["mudar todos os passos de uma vez", "mudar só o passo errado e testar de novo", "apagar tudo e desistir"], certo: "mudar só o passo errado e testar de novo" }, why: "Muda-se um passo de cada vez." },
      { v: true, why: "É um dos erros mais comuns." },
      { v: false, corrigir: { trecho: "nunca erram", opcoes: ["nunca erram", "também erram", "erram só no primeiro ano"], certo: "também erram" }, why: "Até os melhores erram; por isso existe a depuração." }
    ]
  },

  /* ============ MISSÃO 8 — Extra: Desenho com a tartaruga ============ */
  m8: {
    pratica: [
      { tipo: "robo", titulo: "🐢 Desenhe um quadrado com a tartaruga", icone: "🐢",
        robo: BIT("🐢 Outro desenho: uma linha em L", [["A tartaruga deixa rastro: o caminho vira desenho.", "rastro = desenho"], ["Eu passo por todos os pontos ⚪, que viram 🟩.", "⚪ → 🟩", true], ["No fim, ela para na estrela.", "fim na ⭐"]],
          "Agora é a sua vez: passe por todos os pontos ⚪ e termine na estrela. 💪"),
        enunciado: "<p>Faça a tartaruga passar por <strong>todos os pontos ⚪</strong> (eles viram 🟩) e terminar na <strong>estrela</strong>. O caminho forma um quadrado!</p>",
        grade: ["Roo", "*.o", "ooo"],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["L", 1], ["L", 1], ["U", 1]],
        dicas: ["Vá para a direita até o canto, desça até embaixo, volte para a esquerda e suba uma casa."],
        explicacao: "➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬆️: os 4 lados do quadrado." }
    ],
    basico: [
      { tipo: "robo", titulo: "🐢 Agora um retângulo", icone: "🐢",
        robo: BIT("🐢 Lados compridos e curtos", [["O retângulo tem 2 lados compridos e 2 curtos.", "2 compridos + 2 curtos"], ["Conto quantas casas tem cada lado antes de clicar.", "contar os lados", true]]),
        enunciado: "<p>Passe por todos os pontos ⚪ e termine na estrela. Este desenho é um <strong>retângulo</strong>: 2 lados compridos e 2 curtos.</p>",
        grade: ["Rooo", "*..o", "oooo"],
        solucao: [["R", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1], ["L", 1], ["L", 1], ["L", 1], ["U", 1]],
        dicas: ["O lado de cima tem 3 casas para a direita.", "Depois desça 2, volte 3 e suba 1."],
        explicacao: "➡️ ➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬅️ ⬆️: lados compridos de 3 casas e curtos de 2." },
      { tipo: "ligar", titulo: "Ligue cada desenho ao seu padrão",
        pares: [{ a: "Quadrado", b: "4 lados iguais" }, { a: "Retângulo", b: "2 lados compridos e 2 curtos" },
          { a: "Escada", b: "➡️ ⬇️ ➡️ ⬇️ ➡️ ⬇️" }, { a: "Linha reta", b: "Repita várias vezes a mesma seta" }],
        explicacao: "Achar o padrão do desenho ajuda a montar o algoritmo." }
    ],
    desafio: [
      { tipo: "robo", titulo: "🟡 O quadrado com só 4 blocos", icone: "🐢", compacto: 4,
        robo: BIT("🔁 Juntando os lados", [["Cada lado do quadrado é uma seta repetida.", "lado = repita"], ["repita 2× ➡️ · repita 2× ⬇️ · …", "4 lados, poucos blocos", true]]),
        enunciado: "<p>Desenhe o quadrado de novo, agora usando <strong>“repita”</strong>: no máximo <strong>4 blocos</strong>.</p>",
        grade: ["Roo", "*.o", "ooo"],
        solucao: [["R", 2], ["D", 2], ["L", 2], ["U", 1]],
        dicas: ["Use o + para repetir cada lado: 2 para a direita, 2 para baixo, 2 para a esquerda e 1 para cima."],
        explicacao: "repita 2× ➡️ · repita 2× ⬇️ · repita 2× ⬅️ · ⬆️ = o quadrado em 4 blocos." }
    ],
    turbo: [
      { tipo: "robo", titulo: "🔴 A escada de degraus grandes", icone: "🐢",
        robo: BIT("🐢 O padrão da escada", [["Num degrau pequeno, ando ➡️ uma casa e ⬇️ uma casa.", "degrau pequeno = ➡️ ⬇️"], ["No degrau grande, conto quantas casas tem cada lado e repito.", "repetir o degrau", true]]),
        enunciado: "<p>Passe por todos os pontos ⚪ e termine na estrela: o desenho é uma <strong>escada</strong>, e cada lado do degrau tem mais de uma casa.</p>",
        grade: ["Roo..", "..o..", "..ooo", "....o", "....*"],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1]],
        dicas: ["Cada degrau: 2 casas para a direita e 2 para baixo."],
        explicacao: "➡️ ➡️ ⬇️ ⬇️ · ➡️ ➡️ ⬇️ ⬇️: o degrau grande repetido 2 vezes." }
    ],
    vf: [
      { v: true, why: "O rastro da tartaruga vira desenho." },
      { v: true, why: "Os 4 lados do quadrado têm o mesmo tamanho." },
      { v: false, corrigir: { trecho: "não ajuda a desenhar figuras", opcoes: ["não ajuda a desenhar figuras", "ajuda a desenhar figuras", "só serve para fazer contas"], certo: "ajuda a desenhar figuras" }, why: "O quadrado é “ande e vire” repetido 4 vezes." },
      { v: true, why: "Nos desenhos desta missão, o retângulo tem 2 lados compridos e 2 curtos." },
      { v: true, why: "Logo foi criada para crianças aprenderem a programar." }
    ]
  },

  /* ============ 🔁 REVISÃO (o portal mostra só as missões que a turma estudou) ============ */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ligar", de: "m1", titulo: "M1 · Algoritmos",
        pares: [{ a: "Algoritmo", b: "Passos em ordem para resolver um problema" }, { a: "Instrução", b: "Cada passo do algoritmo" }, { a: "Programa", b: "Algoritmo para o computador" }],
        explicacao: "Algoritmo = passos em ordem; instrução = cada passo; programa = algoritmo para o computador." },
      { tipo: "relembre", de: "m2" },
      { tipo: "ordenar", de: "m2", titulo: "M2 · Sequência: escovar os dentes",
        itens: ["Pegar a escova", "Colocar o creme dental", "Escovar os dentes", "Enxaguar a boca"],
        explicacao: "Na sequência, a ordem importa: creme antes de escovar." },
      { tipo: "relembre", de: "m3" },
      { tipo: "tabela", de: "m3", titulo: "M3 · Repetição",
        colunas: ["Sequência", "Com repetição"],
        linhas: [["⬆️ ⬆️ ⬆️ ⬆️", { op: ["repita 3× ⬆️", "repita 4× ⬆️"], r: "repita 4× ⬆️" }], ["🎵 🎵", { op: ["repita 2× 🎵", "repita 3× 🎵"], r: "repita 2× 🎵" }]],
        explicacao: "Conte quantas vezes o passo aparece." },
      { tipo: "relembre", de: "m4" },
      { tipo: "classificar", modo: "tabela", de: "m4", titulo: "M4 · Então ou senão?",
        enunciado: "<p>Regra: <strong>se</strong> a nota for 5,0 ou mais, <strong>então</strong> aprovado; <strong>senão</strong>, recuperação.</p>",
        colunaItem: "Nota", colunaResp: "Caminho",
        categorias: [{ id: "E", rot: "então (aprovado)" }, { id: "S", rot: "senão (recuperação)" }],
        itens: [{ t: "Nota 7,0", c: "E", why: "7,0 é 5,0 ou mais." }, { t: "Nota 4,5", c: "S", why: "4,5 é menos que 5,0." }, { t: "Nota 5,0", c: "E", why: "5,0 entra no “5,0 ou mais”." }],
        explicacao: "Condição verdadeira → então; falsa → senão." },
      { tipo: "relembre", de: "m5" },
      { tipo: "classificar", de: "m5", titulo: "M5 · Entrada ou saída?",
        categorias: [{ id: "E", rot: "📥 Entrada" }, { id: "S", rot: "📤 Saída" }],
        itens: [{ t: "Os números digitados na calculadora", c: "E" }, { t: "O resultado na tela", c: "S" }, { t: "Aonde eu quero ir, no mapa", c: "E" }, { t: "O caminho que aparece no mapa", c: "S" }],
        explicacao: "Entrada = o que o algoritmo recebe; saída = o que ele entrega." },
      { tipo: "relembre", de: "m6" },
      { tipo: "sinais", de: "m6", titulo: "M6 · Partes de “arrumar o quarto”",
        opcoes: [{ t: "Arrumar a cama", certo: true }, { t: "Guardar as roupas", certo: true }, { t: "Recolher os brinquedos", certo: true }, { t: "Assistir à TV", certo: false }],
        explicacao: "Decompor = dividir em partes menores." },
      { tipo: "relembre", de: "m7" },
      { tipo: "escolha", de: "m7", titulo: "M7 · Caça ao erro",
        perguntas: [{ p: "Bug é:", opcoes: ["Um erro no programa", "Um programa novo", "Um tipo de robô"], certo: 0, why: "Bug = erro." }, { p: "Depurar é:", opcoes: ["Achar e corrigir o erro", "Apagar o programa", "Repetir um passo"], certo: 0, why: "Debug = tirar o inseto." }],
        explicacao: "Bug = erro; depurar = achar e corrigir." },
      { tipo: "relembre", de: "m8" },
      { tipo: "memoria", de: "m8", titulo: "M8 · Desenho com a tartaruga",
        pares: [{ a: "Tartaruga", b: "Anda e deixa o rastro do desenho" }, { a: "Quadrado", b: "4 lados iguais" }, { a: "Logo", b: "Linguagem criada para crianças" }, { a: "Padrão", b: "O que se repete no desenho" }],
        explicacao: "Tartaruga + rastro = desenho; o padrão vira repetição." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 Revisão misturada",
        perguntas: [
          { p: "“Repita 4 vezes: ande 1 casa e vire à direita” desenha:", opcoes: ["Um quadrado", "Uma linha reta", "Um triângulo"], certo: 0, why: "4 lados iguais." },
          { p: "Qual destas é uma condição?", opcoes: ["A porta está aberta?", "Abrir a porta", "Porta"], certo: 0, why: "Só ela tem resposta sim ou não." },
          { p: "Trocar a ordem dos passos de um algoritmo:", opcoes: ["Pode mudar o resultado", "Nunca muda nada", "Deixa o algoritmo mais rápido"], certo: 0, why: "Na sequência, a ordem importa." }],
        explicacao: "Repetição desenha; condição é sim ou não; a ordem importa." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        palavras: ["SEQUENCIA", "REPITA", "CONDICAO", "ENTRADA", "PARTES"],
        pistas: ["Uma instrução depois da outra (sem acento)", "O comando que diz quantas vezes", "Pergunta de sim ou não (sem acento)", "Do que o algoritmo precisa para começar", "Decompor é dividir em ___ menores"], tam: 10,
        explicacao: "As palavras principais do bimestre de Algoritmos!" }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) =====
   Liberada por aluno no painel (📝 Prova › Atividade de recuperação). Entram só as missões que a turma estudou (de: "mN").
   Por missão: perguntas novas + 1 atividade interativa do Básico da própria missão. Sem dica, sem resolução e sem refazer;
   a nota (0 a 10) vai sozinha para o Boletim. */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  A.rc = { basico: [
    { tipo: "escolha", de: "m1", titulo: "M1 · Algoritmos do dia a dia", perguntas: [
      { p: "Algoritmo é:", opcoes: ["Uma sequência de passos, em ordem", "Um aplicativo de fazer contas", "Uma peça do computador"], certo: 0, why: "A receita de bolo e o programa do celular são algoritmos." },
      { p: "Qual instrução é precisa?", opcoes: ["Coloque 2 colheres de açúcar", "Coloque um pouco de açúcar", "Faz aí"], certo: 0, why: "“2 colheres” não deixa dúvida; “um pouco” deixa." }],
      explicacao: "Algoritmo = passos em ordem; instrução precisa diz exatamente o que fazer." },
    pega("m1"),
    { tipo: "escolha", de: "m2", titulo: "M2 · Sequência", perguntas: [
      { p: "Na sequência, as instruções são feitas:", opcoes: ["Uma depois da outra, na ordem escrita", "Todas ao mesmo tempo", "Na ordem que o computador quiser"], certo: 0, why: "O computador não pula passo nem troca a ordem." },
      { p: "Calçar o tênis antes da meia mostra que:", opcoes: ["A ordem dos passos importa", "A ordem não importa", "O algoritmo está certo"], certo: 0, why: "Os passos eram os mesmos, mas o resultado deu errado." }],
      explicacao: "Sequência = uma depois da outra; a ordem importa." },
    pega("m2"),
    { tipo: "escolha", de: "m3", titulo: "M3 · Repetição", perguntas: [
      { p: "➡️ ➡️ ➡️ ➡️ é o mesmo que:", opcoes: ["repita 4× ➡️", "repita 3× ➡️", "repita 5× ➡️"], certo: 0, why: "Conte as setas: são 4 iguais." },
      { p: "Uma repetição que nunca para é:", opcoes: ["Um laço infinito", "Uma sequência", "Uma condição"], certo: 0, why: "Sem saber quando parar, o programa trava." }],
      explicacao: "Repita = quantas vezes; laço infinito nunca para." },
    pega("m3"),
    { tipo: "escolha", de: "m4", titulo: "M4 · Seleção", perguntas: [
      { p: "“Se estiver chovendo, então levo o guarda-chuva.” A condição é:", opcoes: ["Está chovendo?", "Levar o guarda-chuva", "O guarda-chuva"], certo: 0, why: "A condição é a pergunta de sim ou não que vem depois do se." },
      { p: "O senão acontece quando a condição é:", opcoes: ["Falsa", "Verdadeira", "Repetida"], certo: 0, why: "Verdadeira faz o então; falsa faz o senão." }],
      explicacao: "Condição = pergunta de sim ou não; senão = falsa." },
    pega("m4"),
    { tipo: "escolha", de: "m5", titulo: "M5 · Entradas e saídas", perguntas: [
      { p: "Na calculadora, os números que você digita são:", opcoes: ["Entradas", "Saídas", "Bugs"], certo: 0, why: "Você entrega os números para a calculadora trabalhar." },
      { p: "O bolo pronto, na receita, é:", opcoes: ["A saída", "Uma entrada", "Um subproblema"], certo: 0, why: "É o resultado que você queria conseguir no fim." }],
      explicacao: "Entrada = o que o algoritmo recebe; saída = o resultado." },
    pega("m5"),
    { tipo: "escolha", de: "m6", titulo: "M6 · Decompor", perguntas: [
      { p: "Decompor é:", opcoes: ["Dividir o problema em partes", "Repetir o problema várias vezes", "Apagar a parte difícil"], certo: 0, why: "Cada parte pequena é mais fácil de resolver." },
      { p: "Cada parte menor de um problema se chama:", opcoes: ["Subproblema", "Laço", "Condição"], certo: 0, why: "“Sub” quer dizer que fica dentro: um problema dentro do outro." }],
      explicacao: "Decompor = dividir; subproblema = cada parte." },
    pega("m6"),
    { tipo: "escolha", de: "m7", titulo: "M7 · Caça ao erro", perguntas: [
      { p: "Bug é:", opcoes: ["Um erro no programa", "Um programa novo", "Um tipo de robô"], certo: 0, why: "É “inseto” em inglês e virou o nome dos erros de programa." },
      { p: "Para depurar, eu:", opcoes: ["Testo e corrijo o 1º passo errado", "Mudo todos os passos e testo", "Espero o computador corrigir"], certo: 0, why: "Mudando uma coisa só, você sabe o que resolveu." }],
      explicacao: "Bug = erro; depurar = achar e corrigir." },
    pega("m7"),
    { tipo: "escolha", de: "m8", titulo: "M8 · Desenho com a tartaruga", perguntas: [
      { p: "Na linguagem Logo, a tartaruga:", opcoes: ["Anda e deixa um rastro", "Apaga o desenho anterior", "Escreve o nome das figuras"], certo: 0, why: "O rastro funciona como um lápis no papel." },
      { p: "Um quadrado tem:", opcoes: ["4 lados iguais", "3 lados", "2 lados compridos e 2 curtos"], certo: 0, why: "Os 4 lados têm o mesmo tamanho; no retângulo, 2 são compridos e 2 são curtos." }],
      explicacao: "Tartaruga + rastro = desenho; quadrado = 4 lados iguais." },
    pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 2: 2º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas)
   e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo. Só cobra o que o Para começar explica.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), okMsg, explicacao: expl });
  const D1 = n => Array.from({ length: n }, () => null);
  const passos = s => s.split(" ").map(x => [x[0], 1]);   // "R R D" → [["R",1],["R",1],["D",1]]

  /* ---------- M1 · algoritmos do dia a dia ---------- */
  A.m1.gancho = { html: "<p>🧁 A vó da Lia mandou a receita do bolo por áudio: “bota a farinha, os ovos, mistura e assa”. A Lia fez tudo… e o bolo saiu <b>solado</b>, duro e baixinho.</p><p>🤔 O que faltou na receita da vó? Uma receita pode ser “vaga” demais?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", "Começou o 2º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉",
    ["Uma <b>receita de bolo</b>, com os passos numerados, é um exemplo de…", ["Algoritmo", "Hardware", "Pasta"], "A receita tem passos em ordem para chegar ao bolo: é um <b>algoritmo</b>."],
    ["O computador <b>adivinha</b> o que você quer?", ["Não: ele faz exatamente o que mandamos", "Sim, sempre", "Só se estiver ligado na internet"], "O computador não adivinha nada: faz <b>exatamente</b> o que mandamos, do jeito que mandamos."],
    ["Cada passo de um algoritmo se chama…", ["Instrução", "Arquivo", "Janela"], "Cada passo é uma <b>instrução</b>."])];
  A.m1.aplicar = [
    { tipo: "rota", titulo: "🛠️ Na vida real: ensine o primo a chegar à escola",
      enunciado: "<p>O seu primo chegou de outra cidade e vai sozinho para a escola amanhã. Monte o algoritmo do caminho: clique nos passos <b>na ordem</b>.</p>",
      etapas: [
        { ic: "🏠", t: "Sair de casa e fechar o portão" },
        { ic: "➡️", t: "Virar à direita na calçada", dica: "Primeiro ele sai de casa; depois escolhe para que lado ir." },
        { ic: "🚶", t: "Andar até a padaria da esquina" },
        { ic: "⬅️", t: "Virar à esquerda na padaria" },
        { ic: "🏫", t: "Andar até o portão da escola e entrar", dica: "Chegar à escola é o resultado: fica no fim." }],
      okMsg: "Algoritmo claro e preciso: qualquer pessoa que seguir chega à escola! 🏫",
      explicacao: "Começo (sair de casa), meio (virar e andar) e fim (chegar à escola). Cada passo diz exatamente o que fazer: é um algoritmo bom." },
    VIDA(
      ["O manual de montagem de um brinquedo, com os passos numerados, é…", ["Um algoritmo", "Um desenho", "Um jogo"], "Passos em ordem para montar o brinquedo: é um <b>algoritmo</b>."],
      ["“Faz o suco aí.” Por que essa instrução é ruim?", ["É vaga: não diz como fazer", "É comprida demais", "Não tem número no começo"], "Uma boa instrução é <b>clara e precisa</b>: diz exatamente o que fazer."],
      ["O aplicativo de mapa diz “siga em frente” e “vire à direita”. Cada frase dessas é uma…", ["Instrução", "Foto", "Música"], "Cada passo do algoritmo é uma <b>instrução</b>."])
  ];
  mais("m1", "desafio",
    { tipo: "rota", titulo: "🦷 O algoritmo de escovar os dentes",
      enunciado: "<p>Monte o algoritmo de escovar os dentes. Clique nos passos <b>na ordem</b>.</p>",
      etapas: [{ ic: "🦷", t: "Pegar a escova" }, { ic: "🧴", t: "Colocar o creme dental na escova" }, { ic: "😁", t: "Escovar todos os dentes" }, { ic: "💧", t: "Enxaguar a boca" }, { ic: "🧼", t: "Lavar e guardar a escova" }],
      okMsg: "Dentes limpinhos! 😁",
      explicacao: "Começo, meio e fim: cada passo depende do anterior. Sem creme na escova, escovar não adianta tanto." });
  mais("m1", "turbo",
    { tipo: "sinais", titulo: "✅ Claras e precisas ou vagas?",
      enunciado: "<p>Para o computador, toda instrução tem de ser <b>clara e precisa</b>. Marque só as instruções claras e precisas.</p>",
      opcoes: [{ t: "Colocar 2 colheres de suco em pó no copo", certo: true }, { t: "Andar 3 passos para a frente", certo: true }, { t: "Virar à direita na padaria", certo: true },
        { t: "Faz o suco aí", certo: false, why: "Vaga: não diz como." }, { t: "Vai até a cozinha", certo: false, why: "Vaga: não diz o caminho." }, { t: "Coloca um pouco de água", certo: false, why: "“Um pouco” não é preciso." }],
      explicacao: "Instrução boa diz exatamente o que fazer (quanto, para onde, o quê). O computador não adivinha nada." });

  /* ---------- M2 · sequência ---------- */
  A.m2.gancho = { html: "<p>🔐 O Davi sabe os 4 números da senha do celular da mãe: <b>1, 9, 7, 3</b>. Ele digitou <b>3, 7, 9, 1</b>… e o celular não abriu!</p><p>🤔 Se os números estão certos, por que não abriu? A <b>ordem</b> faz diferença?</p>" };
  A.m2.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: o robô do mercado leva as compras ao caixa", icone: "🛒",
      enunciado: "<p>O robô do mercado leva o carrinho 🛒 até o caixa ⭐. Clique nas setas, <b>uma por casa</b>, sem bater nas prateleiras 🧱, e depois em <b>▶ Executar</b>.</p>",
      grade: ["R...#", "###.#", "*...#"],
      solucao: passos("R R R D D L L L"),
      dicas: ["Siga o corredor de cima até onde dá para descer.", "Depois de descer, volte para a esquerda até o caixa."],
      explicacao: "➡️ ➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬅️: cada seta na ordem certa. Uma seta fora do lugar e o carrinho bate na prateleira." },
    VIDA(
      ["No micro-ondas, qual é a ordem certa?", ["Pôr a comida, fechar a porta, escolher o tempo, apertar Iniciar", "Apertar Iniciar, pôr a comida, fechar a porta", "Escolher o tempo, abrir a porta, apertar Iniciar"], "Na sequência, cada passo vem na ordem certa: a comida entra antes de apertar Iniciar."],
      ["Na senha do celular, os números certos na ordem <b>errada</b>…", ["Não abrem o aparelho", "Abrem do mesmo jeito", "Mudam a senha"], "A ordem importa: números certos fora de ordem <b>não abrem</b> o celular."],
      ["O que faz o comando ⬅️ no labirinto?", ["Anda uma casa para a esquerda", "Anda até a parede", "Volta ao começo"], "Cada seta anda <b>uma casa</b>; ⬅️ vai para a esquerda."])
  ];
  mais("m2", "desafio",
    { tipo: "robo", titulo: "🧀 O ratinho e o queijo",
      icone: "🐭",
      enunciado: "<p>Leve o ratinho 🐭 até o queijo ⭐ pelo labirinto. Uma seta por casa!</p>",
      grade: ["R.#..", ".##.#", "...#.", "#.#..", "#...*"],
      solucao: passos("D D R D D R R R"),
      dicas: ["Comece descendo pela coluna A.", "Na linha 3, passe para a coluna B e desça até o fim."],
      explicacao: "⬇️ ⬇️ ➡️ ⬇️ ⬇️ ➡️ ➡️ ➡️. Cada seta é uma instrução, feita na ordem." });
  mais("m2", "turbo",
    { tipo: "rota", titulo: "📱 A sequência de mandar uma mensagem",
      enunciado: "<p>Coloque na ordem certa os passos para mandar uma mensagem no celular.</p>",
      etapas: [{ ic: "🔓", t: "Desbloquear o celular" }, { ic: "💬", t: "Abrir o aplicativo de mensagens" }, { ic: "👤", t: "Escolher a pessoa" }, { ic: "⌨️", t: "Digitar a mensagem" }, { ic: "📤", t: "Enviar", dica: "Enviar é sempre o último: só depois de digitar." }],
      okMsg: "Mensagem enviada! 📤",
      explicacao: "Se enviar vier antes de digitar, vai uma mensagem vazia. Na sequência, a ordem importa." });

  /* ---------- M3 · repetição ---------- */
  A.m3.gancho = { html: "<p>⏰ O despertador da Bia toca às 6h. Ela aperta “soneca” e, 5 minutos depois, ele toca <b>de novo</b>… e de novo…</p><p>🤔 Como o celular sabe tocar de novo? E se um programa repetisse uma coisa <b>para sempre</b>, o que aconteceria?</p>" };
  A.m3.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: a volta na quadra", icone: "🏃", compacto: 3,
      enunciado: "<p>Na Educação Física, o professor mandou dar a volta na quadra de vôlei até a bandeira ⭐. Em vez de clicar muitas setas iguais, use o <b>repita</b> (botões + e −): chegue com <b>no máximo 3 blocos</b>.</p>",
      grade: ["R....", "####.", "####.", "*...."],
      solucao: [["R", 4], ["D", 3], ["L", 4]],
      dicas: ["São 4 casas para a direita: um bloco “repita 4× ➡️”.", "Depois conte quantas casas descem."],
      explicacao: "repita 4× ➡️ · repita 3× ⬇️ · repita 4× ⬅️: 11 passos com só 3 blocos. É a repetição deixando o algoritmo curto." },
    VIDA(
      ["O semáforo faz sempre verde, amarelo, vermelho, verde… Isso é uma…", ["Repetição", "Música", "Pasta"], "O semáforo <b>repete</b> sempre as mesmas cores."],
      ["Um programa que repete uma coisa e <b>nunca para</b>…", ["Trava: é o laço infinito", "Fica mais rápido", "Desliga o computador"], "Uma repetição que nunca para é o <b>laço infinito</b>, um erro que trava o programa."],
      ["O algoritmo diz “repita 4 vezes: pular”, mas agora são 5 pulos. O que você muda?", ["Só o número: de 4 para 5", "O algoritmo inteiro", "Nada"], "Com repetição, muda <b>só um número</b>: é mais fácil de corrigir."])
  ];
  mais("m3", "desafio",
    { tipo: "robo", titulo: "🚀 O caminho do foguete com repita", icone: "🚀", compacto: 4,
      enunciado: "<p>Leve o foguete 🚀 até a estrela ⭐ usando o <b>repita</b>: no máximo <b>4 blocos</b>.</p>",
      grade: ["R...##", "###.##", "###...", "#####*"],
      solucao: [["R", 3], ["D", 2], ["R", 2], ["D", 1]],
      dicas: ["Conte quantas casas iguais seguidas: cada grupo vira um bloco com repita."],
      explicacao: "repita 3× ➡️ · repita 2× ⬇️ · repita 2× ➡️ · ⬇️: 8 passos em 4 blocos." });
  mais("m3", "turbo",
    { tipo: "pintura", titulo: "🎨 O padrão da faixa da festa",
      forma: "circulo", n: 9, pretos: [3, 6, 9],
      regra: "<strong>Repita 3 vezes:</strong> desenhe 2 círculos brancos e depois 1 círculo preto.",
      dicas: ["O grupo é: branco, branco, preto. Repita o grupo 3 vezes."],
      explicacao: "Repetir um grupo de passos cria um padrão: ⚪⚪⚫ ⚪⚪⚫ ⚪⚪⚫. Os pretos são o 3º, o 6º e o 9º." });

  /* ---------- M4 · seleção ---------- */
  A.m4.gancho = { html: "<p>🔋 O celular da Ana mostrou o aviso <b>“bateria fraca”</b> quando estava com 19%. Com 50%, não mostrou nada.</p><p>🤔 Como o celular <b>decide</b> quando mostrar o aviso? Ele está fazendo uma pergunta?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: a porta automática do mercado", "🚪 Porta automática",
      [["A", "🚪 Abre (então)"], ["F", "🚪 Fica fechada (senão)"]],
      "O algoritmo da porta é: <b>se</b> alguém chegar perto, <b>então</b> abre; <b>senão</b>, fica fechada. O que a porta faz em cada situação?",
      [["Uma moça com o carrinho chega perto da porta", "A", "Alguém chegou perto: a condição é verdadeira, vale o então."],
        ["Ninguém está perto da porta", "F", "Ninguém perto: a condição é falsa, vale o senão."],
        ["Um menino vem correndo e chega perto da porta", "A", "Chegou perto: abre."],
        ["Todo mundo está lá dentro, longe da porta", "F", "Ninguém perto: fica fechada."]],
      "Você pensou como a porta automática! 🚪", "A porta faz a mesma pergunta o tempo todo (alguém está perto?) e escolhe o caminho pela resposta: é a seleção."),
    VIDA(
      ["Regra do portão: <b>se</b> for antes das 7h, <b>então</b> fica aberto; <b>senão</b>, fica fechado. São <b>7h10</b>. Como está o portão?", ["Fechado", "Aberto", "Meio aberto"], "7h10 não é antes das 7h: a condição é <b>falsa</b>, vale o senão."],
      ["Qual destas é uma <b>boa condição</b>?", ["Está chovendo?", "Que horas são?", "Qual é o seu nome?"], "Uma boa condição só tem duas respostas: <b>sim ou não</b>."],
      ["No jogo: <b>se</b> as vidas chegarem a 0, <b>então</b> acaba; <b>senão</b>, continua. Você está com <b>1 vida</b>. O que acontece?", ["O jogo continua", "O jogo acaba", "O jogo volta ao começo"], "1 não é 0: a condição é falsa, vale o <b>senão</b>."])
  ];
  mais("m4", "desafio",
    { tipo: "pintura", titulo: "🎨 Repetição com seleção: o tapete da sala",
      forma: "quadrado", n: 8, pretos: [1, 4, 7],
      regra: "<strong>Repita 8 vezes:</strong> desenhe um quadrado; <strong>se</strong> for o 1º, o 4º ou o 7º, pinte de preto; <strong>senão</strong>, deixe branco.",
      dicas: ["Conte os quadrados da esquerda para a direita: 1º, 2º, 3º…"],
      explicacao: "A repetição desenha os 8 quadrados e a seleção decide a cor de cada um: preto no 1º, 4º e 7º." });
  mais("m4", "turbo",
    msg("🚦 Atravesso ou espero?", "🚦 Semáforo do pedestre",
      [["T", "🚶 Atravesso (então)"], ["E", "✋ Espero (senão)"]],
      "Algoritmo do pedestre: <b>se</b> o sinal estiver verde para o pedestre, <b>então</b> atravesso; <b>senão</b>, espero.",
      [["O bonequinho do sinal está verde", "T", "Verdadeiro: atravessa."], ["O bonequinho do sinal está vermelho", "E", "Falso: espera."],
        ["O sinal acabou de ficar vermelho", "E", "Vermelho: espera."], ["O sinal acabou de ficar verde", "T", "Verde: atravessa."]],
      "Travessia segura! 🚦", "A condição (o sinal do pedestre está verde?) só tem sim ou não. Sim → então; não → senão."));

  /* ---------- M5 · entradas e saídas ---------- */
  A.m5.gancho = { html: "<p>🧮 Na cantina, a tia digita na calculadora o preço do suco e o do pão de queijo e mostra o total para o aluno.</p><p>🤔 O que <b>entrou</b> na calculadora, o que ela <b>fez</b> com isso e o que <b>saiu</b> no fim?</p>" };
  A.m5.aplicar = [
    msg("🛠️ Na vida real: a máquina de refrigerante", "🥤 Máquina de refrigerante",
      [["E", "📥 Entrada"], ["P", "⚙️ Processamento"], ["S", "📤 Saída"]],
      "Na máquina de refrigerante, cada coisa é entrada, processamento ou saída?",
      [["Você coloca o dinheiro", "E", "É do que a máquina precisa para começar: entrada."], ["Você escolhe a bebida no botão", "E", "A escolha também é uma entrada."],
        ["A máquina confere o dinheiro e separa a lata", "P", "O que ela faz com as entradas: processamento."], ["A lata cai na portinha", "S", "O resultado no fim: saída."]],
      "Você entendeu a máquina! 🥤", "Entradas: dinheiro e escolha. Processamento: conferir e separar. Saída: a bebida."),
    VIDA(
      ["No aplicativo de mapa, “aonde eu quero ir” é…", ["Uma entrada", "Uma saída", "Um defeito"], "É o que você informa ao aplicativo: <b>entrada</b>. O caminho na tela é a saída."],
      ["Sem ovos, o bolo não sai. Isso mostra que, se faltar uma ___, o algoritmo não funciona.", ["Entrada", "Saída", "Tela"], "Faltou uma <b>entrada</b>: o algoritmo não funciona."],
      ["Você sabe que a conta da lanchonete tem que dar R$ 12, mas o programa mostrou R$ 21. O que isso diz?", ["Há um erro no programa: hora de conferir passo a passo", "O programa está certo e a conta mudou", "É só aumentar o volume do computador"], "Quem já sabe a <b>saída esperada</b> percebe o erro na hora."])
  ];
  mais("m5", "desafio",
    msg("🎤 Mandar um áudio: entrada, processamento ou saída?", "📱 Aplicativo de mensagens",
      [["E", "📥 Entrada"], ["P", "⚙️ Processamento"], ["S", "📤 Saída"]],
      "Para mandar um áudio pelo celular, cada coisa é o quê?",
      [["A sua voz entrando pelo microfone", "E", "É do que o aplicativo precisa: entrada."], ["O celular grava e prepara o áudio", "P", "É o que ele faz com a voz: processamento."],
        ["O áudio aparece enviado na conversa", "S", "É o resultado: saída."], ["Você escolhe para quem enviar", "E", "Também é uma entrada."]],
      "Áudio enviado! 🎤", "Entrada: a voz e a pessoa escolhida. Processamento: gravar e preparar. Saída: o áudio enviado."));
  mais("m5", "turbo",
    { tipo: "memoria", titulo: "🧩 Jogo da memória: problema e saída esperada",
      enunciado: "<p>Vire duas cartas e ache o <b>problema</b> e a <b>saída esperada</b> que combinam.</p>",
      pares: [{ a: "Calcular a média da prova", b: "A média" }, { a: "Mandar um áudio", b: "O áudio enviado" }, { a: "Achar o caminho no mapa", b: "O caminho na tela" },
        { a: "Fazer um bolo", b: "O bolo pronto" }, { a: "Somar 2 + 3 na calculadora", b: "O resultado 5 na tela" }, { a: "Comprar na máquina de refrigerante", b: "A bebida na portinha" }],
      porRodada: 3,
      explicacao: "Antes de montar o algoritmo, pense: o que eu quero conseguir no fim? Essa é a saída esperada." });

  /* ---------- M6 · decompor ---------- */
  A.m6.gancho = { html: "<p>🎒 A turma vai fazer um passeio ao parque, e a professora disse: “Organizem tudo!”. Todo mundo começou a falar ao mesmo tempo.</p><p>🤔 Por onde começar? Dá para uma pessoa só fazer tudo? E se o problema grande virasse vários <b>problemas pequenos</b>?</p>" };
  A.m6.aplicar = [
    msg("🛠️ Na vida real: organizar o passeio da turma", "🎒 Passeio ao parque",
      [["T", "🚌 Transporte"], ["L", "🥪 Lanche"], ["B", "⚽ Brincadeiras"]],
      "O passeio foi dividido em 3 partes (subproblemas). Em qual parte entra cada tarefa?",
      [["Combinar o horário do ônibus", "T", "É sobre como chegar ao parque."], ["Levar sanduíches e suco", "L", "É comida: lanche."],
        ["Levar a bola e a corda", "B", "Para brincar."], ["Contar quantos alunos vão no ônibus", "T", "Também é transporte."], ["Separar os guardanapos", "L", "Faz parte do lanche."]],
      "Passeio organizado! 🎒", "Dividindo em partes (transporte, lanche, brincadeiras), cada grupo resolve uma e o problema grande fica resolvido."),
    VIDA(
      ["Arrumar o quarto: arrumar a cama, guardar as roupas, recolher os brinquedos. Isso é…", ["Decompor o problema", "Repetir o mesmo passo", "Escolher com uma condição"], "Dividir o problema grande em partes menores é <b>decompor</b>."],
      ["Cada parte menor de um problema grande se chama…", ["Subproblema", "Saída", "Laço"], "Cada parte é um <b>subproblema</b>."],
      ["Seu grupo quer criar um jogo para a feira da escola. Qual é o melhor começo?", ["Dividir em personagens, cenário, pontos e sons", "Deixar um colega fazer tudo na véspera", "Começar pelos sons e ver no que dá"], "É assim que as equipes de verdade trabalham: cada uma cuida de uma <b>parte</b>."])
  ];
  mais("m6", "desafio",
    { tipo: "rota", titulo: "🧩 Os 4 passos para decompor",
      enunciado: "<p>Coloque na ordem os passos para decompor um problema grande.</p>",
      etapas: [{ ic: "🎯", t: "Dizer qual é o problema grande" }, { ic: "❓", t: "Perguntar: de que partes ele é feito?" }, { ic: "🔧", t: "Resolver uma parte de cada vez" }, { ic: "✅", t: "Juntar tudo e conferir" }],
      okMsg: "Problema decomposto! 🧩",
      explicacao: "1. o problema grande; 2. as partes; 3. uma parte de cada vez; 4. juntar e conferir." });
  mais("m6", "turbo",
    msg("🎮 As equipes do jogo de celular", "🎮 Fábrica de jogos",
      [["P", "🧍 Personagens"], ["C", "🏞️ Cenário"], ["N", "🏆 Pontos"], ["S", "🔊 Sons"]],
      "Um jogo foi dividido em partes, e cada equipe cuida de uma. Para qual equipe vai cada tarefa?",
      [["Desenhar o herói e o vilão", "P", "Quem aparece no jogo: personagens."], ["Fazer a floresta e o castelo", "C", "Onde a história acontece: cenário."],
        ["Somar 10 pontos a cada moeda", "N", "Placar: pontos."], ["Criar a musiquinha e o barulho do pulo", "S", "Sons."], ["Fazer o herói piscar e pular", "P", "Movimento do personagem."]],
      "Jogo pronto para lançar! 🎮", "Cada parte é um subproblema; com equipes cuidando de cada uma, o jogo grande fica pronto."));

  /* ---------- M7 · caça ao erro ---------- */
  A.m7.gancho = { html: "<p>🤖 O Léo montou as setas do robô até a estrela, apertou ▶ Executar e… o robô <b>bateu na parede</b>!</p><p>🤔 O Léo precisa apagar tudo e começar de novo? Ou dá para <b>achar o passo errado</b> e corrigir só ele?</p>" };
  A.m7.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: o robô entregador de pizza", icone: "🍕",
      enunciado: "<p>O robô entregador já tem um programa, mas ele bate na parede. Clique em <b>▶ Executar</b> para testar, compare, ache o primeiro passo errado e corrija só ele (você pode apagar e montar de novo).</p>",
      grade: ["R..#", "#.##", "#..*"],
      inicial: passos("R R D D R R"),
      solucao: passos("R D D R R"),
      dicas: ["Teste: o robô bate na parede logo ao descer.", "Ele precisa descer pela coluna B, então vai só uma casa para a direita antes de descer."],
      explicacao: "O primeiro passo errado era o 2º ➡️ (um passo a mais antes de descer). Programa certo: ➡️ ⬇️ ⬇️ ➡️ ➡️." },
    VIDA(
      ["O aplicativo pede para atualizar. Muitas vezes é para…", ["Corrigir bugs", "Apagar suas fotos", "Mudar a sua senha"], "As atualizações costumam <b>corrigir bugs</b> (erros do programa)."],
      ["O que é <b>depurar</b>?", ["Achar e corrigir o erro", "Desligar o computador", "Escrever o programa mais rápido"], "Depurar (em inglês, debug) é <b>achar e corrigir</b> o erro."],
      ["Depois de achar o passo errado, o que você faz?", ["Mudo só esse passo e testo", "Mudo todos os passos e testo", "Mudo esse passo e não testo mais"], "Corrigir: mude <b>só esse passo</b> e teste de novo."])
  ];
  mais("m7", "desafio",
    { tipo: "robo", titulo: "🔍 Bug: falta um passo",
      enunciado: "<p>Este programa tem um <b>passo faltando</b>. Teste, ache onde ele se perde e corrija (o ✕ apaga uma seta, e cada seta nova entra no fim do programa: apague do passo errado até o fim e monte de novo essa parte).</p>",
      grade: ["R...", "###.", "*..."],
      inicial: passos("R R R D L L L"),
      solucao: passos("R R R D D L L L"),
      dicas: ["Conte: para chegar à linha 3, quantas vezes precisa descer?"],
      explicacao: "Faltava um ⬇️: o robô tentava ir para a esquerda na linha 2 e batia. Com ➡️ ➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬅️ ele chega." });
  mais("m7", "turbo",
    { tipo: "robo", titulo: "🕵️ Bug: passo fora de ordem",
      icone: "🐭",
      enunciado: "<p>O ratinho tem um programa quase certo, mas um passo está <b>fora de ordem</b>. Teste, ache o primeiro passo errado e corrija (o ✕ apaga uma seta, e cada seta nova entra no fim do programa: apague do passo errado até o fim e monte de novo essa parte).</p>",
      grade: ["R.#..", ".##.#", "...#.", "#.#..", "#...*"],
      inicial: passos("D D D R D R R R"),
      solucao: passos("D D R D D R R R"),
      dicas: ["O 3º passo leva o ratinho para uma parede: o ➡️ tinha de vir antes."],
      explicacao: "O ➡️ estava depois do 3º ⬇️. Trocando a ordem (⬇️ ⬇️ ➡️ ⬇️ ⬇️ ➡️ ➡️ ➡️), o ratinho chega ao queijo." });

  /* ---------- M8 · desenho com a tartaruga ---------- */
  A.m8.gancho = { html: "<p>🖨️ Na feira de ciências, uma <b>impressora 3D</b> fez sozinha um quadrado perfeitinho, indo de ponto em ponto.</p><p>🤔 Como a máquina sabe para onde ir e quando mudar de direção? Alguém precisou escrever o caminho para ela?</p>" };
  A.m8.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: a máquina de corte desenha a placa", icone: "🐢", compacto: 4,
      enunciado: "<p>A máquina de corte vai recortar a placa retangular da sala. Faça a tartaruga passar por <b>todos os pontos ⚪</b> e terminar na estrela, com <b>no máximo 4 blocos</b> (use o repita).</p>",
      grade: ["Roooo", "*...o", "o...o", "ooooo"],
      solucao: [["R", 4], ["D", 3], ["L", 4], ["U", 2]],
      dicas: ["Lado de cima: 4 casas para a direita. Depois desça 3, volte 4 e suba 2."],
      explicacao: "repita 4× ➡️ · repita 3× ⬇️ · repita 4× ⬅️ · repita 2× ⬆️: os lados do retângulo, como a máquina de corte faz." },
    VIDA(
      ["O robô aspirador anda pela casa…", ["Seguindo um caminho programado", "Adivinhando onde está a sujeira", "Sem nenhuma instrução"], "Ele segue um <b>caminho programado</b>, como a tartaruga."],
      ["Um quadrado tem…", ["4 lados iguais", "3 lados", "2 lados compridos e 2 curtos"], "O <b>quadrado</b> tem 4 lados iguais; o retângulo tem 2 compridos e 2 curtos."],
      ["A escada ➡️ ⬇️ ➡️ ⬇️ ➡️ ⬇️ é o degrau ➡️ ⬇️…", ["Repetido 3 vezes", "Feito uma vez só", "Ao contrário"], "O segredo é achar o <b>padrão</b>: o degrau repetido."])
  ];
  mais("m8", "desafio",
    { tipo: "robo", titulo: "🐢 A escada que sobe", icone: "🐢",
      enunciado: "<p>Desenhe uma <b>escada</b>: passe por todos os pontos ⚪ e termine na estrela.</p>",
      grade: ["...*", "..oo", ".oo.", "Ro.."],
      solucao: passos("R U R U R U"),
      dicas: ["O degrau é: ➡️ e depois ⬆️."],
      explicacao: "O degrau ➡️ ⬆️ repetido 3 vezes: ➡️ ⬆️ ➡️ ⬆️ ➡️ ⬆️." });
  mais("m8", "turbo",
    { tipo: "robo", titulo: "🐢 O quadrado grande em 4 blocos", icone: "🐢", compacto: 4,
      enunciado: "<p>Desenhe um <b>quadrado de 3 casas de lado</b>: passe por todos os pontos ⚪ e termine na estrela, com <b>no máximo 4 blocos</b>.</p>",
      grade: ["Rooo", "*..o", "o..o", "oooo"],
      solucao: [["R", 3], ["D", 3], ["L", 3], ["U", 2]],
      dicas: ["Cada lado é um bloco com repita: 3 para a direita, 3 para baixo, 3 para a esquerda e 2 para cima."],
      explicacao: "repita 3× ➡️ · repita 3× ⬇️ · repita 3× ⬅️ · repita 2× ⬆️: o quadrado grande com só 4 blocos." });
  void D1;
})();

/* ---------- ✨ Melhorias do 2º bimestre (27/12/2026, aprovadas pelo professor): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim"]; if (!A) return;
  const poe = (m, nivel, i, ...novas) => A[m][nivel].splice(i, 0, ...novas);                                 // entra na posição i
  const tira = (m, nivel, i) => A[m][nivel].splice(i, 1)[0];
  const bonus = (m, b) => { b.titulo = "⭐ Bônus: " + b.titulo.replace(/^\S+\s(?=[A-ZÁÉÍÓÚ])/u, x => /[a-zà-ú]/i.test(x) ? x : ""); b.titulo = b.titulo.replace(/: (.)/u, (x, c) => ": " + c.toUpperCase()); delete b.maisTempo; A[m].bonus = [b]; };

  /* M1 · algoritmos */
  poe("m1", "desafio", 1, { tipo: "ligar", titulo: "Conserte a instrução vaga", enunciado: "<p>O robô não entende instrução vaga. Ligue cada uma à versão <strong>precisa</strong>.</p>", pares: [
    { a: "Coloque um pouco de água", b: "Encha o copo com água até a metade" }, { a: "Vai até ali", b: "Ande 10 passos para a frente" }, { a: "Espera um tempinho", b: "Espere 5 minutos" }, { a: "Corta o papel", b: "Corte o papel ao meio, em cima da linha" }],
    explicacao: "A instrução precisa diz quanto, onde e como. Assim, qualquer pessoa (ou robô) chega ao mesmo resultado." });
  poe("m1", "desafio", 3, { tipo: "mensagens", titulo: "🤖 O robô cozinheiro: entende ou trava?", app: "🤖 Ordens para o robô", enunciado: "<p>O robô só obedece instrução <strong>clara e precisa</strong>. O que acontece com cada ordem?</p>", botoes: [{ id: "S", rot: "✅ Entende" }, { id: "N", rot: "🛑 Trava" }], itens: [
    { de: "", t: "Coloque 3 ovos na tigela.", c: "S", why: "Diz quantos e onde." }, { de: "", t: "Bota mais um tantinho.", c: "N", why: "Quanto é um tantinho? E de quê?" }, { de: "", t: "Mexa por 2 minutos.", c: "S", why: "Diz o que fazer e por quanto tempo." },
    { de: "", t: "Deixe o forno bom.", c: "N", why: "O robô não sabe o que é “bom”: falta a temperatura." }, { de: "", t: "Asse por 40 minutos a 180 graus.", c: "S", why: "Tempo e temperatura certos." }, { de: "", t: "Tira quando der.", c: "N", why: "Quando é “quando der”? É vago." }],
    explicacao: "Número, lugar e tempo deixam a ordem precisa. “Um tantinho”, “bom” e “quando der” são vagos." });
  bonus("m1", tira("m1", "turbo", 0));
  poe("m1", "turbo", 0, { tipo: "classificar", titulo: "🔴 Começo, meio ou fim?", enunciado: "<p>Dois algoritmos misturados: <strong>ir à escola</strong> e <strong>fazer suco</strong>. Cada passo é começo, meio ou fim?</p>", categorias: [{ id: "C", rot: "Começo", ic: "🚩", desc: "o primeiro passo" }, { id: "M", rot: "Meio", ic: "👣", desc: "no caminho" }, { id: "F", rot: "Fim", ic: "🏁", desc: "o resultado" }],
    itens: [{ t: "Sair de casa", ic: "🏠", c: "C" }, { t: "Virar à direita na padaria", ic: "🥖", c: "M" }, { t: "Entrar na escola", ic: "🏫", c: "F" }, { t: "Pegar um copo vazio", ic: "🥛", c: "C" }, { t: "Mexer com a colher", ic: "🥄", c: "M" }, { t: "Suco pronto no copo", ic: "🧃", c: "F" }],
    explicacao: "Todo algoritmo tem começo, meio e fim: começa num ponto, segue os passos e termina com o resultado." });
  poe("m1", "turbo", 2, { tipo: "ordenar", titulo: "O algoritmo de guardar um trabalho (1º bimestre 🔁)", enunciado: "<p>Você já fez isso no computador. Agora coloque em ordem, como um <strong>algoritmo</strong>: primeiro <strong>onde</strong> guardar, depois o <strong>nome</strong>.</p>", itens: ["Abrir o Bloco de Notas", "Escrever o texto", "Apertar Ctrl + S para salvar", "Escolher a pasta da escola", "Dar um nome que diga o assunto", "Clicar em Salvar"],
    dicas: ["Primeiro o programa abre; depois o texto existe; só então dá para salvar."], explicacao: "Abrir, escrever, mandar salvar, escolher a pasta, dar o nome e confirmar. Cada passo é uma instrução." });

  /* M2 · sequência */
  poe("m2", "desafio", 1, { tipo: "mensagens", titulo: "Dá certo ou dá errado?", app: "🔀 A ordem está certa?", enunciado: "<p>Leia os dois passos <strong>na ordem em que aparecem</strong>.</p>", botoes: [{ id: "S", rot: "👍 Dá certo" }, { id: "N", rot: "👎 Dá errado" }], itens: [
    { de: "", t: "Ligar a TV e depois escolher o canal", c: "S", why: "Com a TV desligada, não há canal." }, { de: "", t: "Fechar a mochila e depois guardar os livros", c: "N", why: "Mochila fechada não recebe livro." }, { de: "", t: "Tirar a tampa e depois beber a água", c: "S", why: "Com a tampa, a água não sai." },
    { de: "", t: "Enviar a mensagem e depois digitar", c: "N", why: "Vai uma mensagem vazia." }, { de: "", t: "Assar o bolo e depois misturar a massa", c: "N", why: "Primeiro mistura, depois assa." }, { de: "", t: "Abrir o portão e depois sair com a bicicleta", c: "S", why: "Portão fechado não deixa passar." }],
    explicacao: "Em cada caso, pergunte: o que tem que acontecer primeiro?" });
  poe("m2", "desafio", 3, { tipo: "ordenar", titulo: "🌱 Plantar uma semente", enunciado: "<p>Coloque o algoritmo em ordem. Com os passos trocados, a semente pode não nascer.</p>", itens: ["Encher o vaso de terra", "Fazer um furinho na terra", "Colocar a semente no furinho", "Cobrir a semente com terra", "Regar com meio copo de água"],
    dicas: ["Sem terra, não há onde fazer o furinho."], explicacao: "Terra → furinho → semente → cobrir → regar. Cada passo depende do anterior." });
  bonus("m2", tira("m2", "turbo", 0));
  poe("m2", "turbo", 0, { tipo: "robo", titulo: "🔴 O robô sobe e desce a ladeira", enunciado: "<p>Este caminho <strong>desce, sobe e desce de novo</strong>. Leve o robô até a estrela, uma seta por casa.</p>", grade: ["R.#...", "#.#.#.", "#...#.", "#####*"], solucao: [["R", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["U", 1], ["U", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1], ["D", 1]],
    dicas: ["Siga o corredor livre com o dedo antes de clicar.", "No meio do caminho, você precisa subir duas casas."], explicacao: "➡️ ⬇️ ⬇️ ➡️ ➡️ ⬆️ ⬆️ ➡️ ➡️ ⬇️ ⬇️ ⬇️: 12 comandos, na ordem certa." });
  poe("m2", "turbo", 2, { tipo: "sinais", titulo: "Mais de um caminho dá certo?", enunciado: "<p>Tabuleiro <strong>sem paredes</strong>. O robô está em A1 e a estrela, em C2: 2 casas para a direita e 1 para baixo. Marque todas as sequências que chegam.</p>", opcoes: [
    { t: "➡️ ➡️ ⬇️", certo: true }, { t: "⬇️ ➡️ ➡️", certo: true }, { t: "➡️ ⬇️ ➡️", certo: true }, { t: "➡️ ➡️ ➡️", certo: false, why: "Anda 3 para a direita e não desce." }, { t: "⬇️ ⬇️ ➡️", certo: false, why: "Desce 2 casas e anda só 1." }],
    dicas: ["Conte: precisa de duas ➡️ e uma ⬇️."], explicacao: "Sem paredes, três caminhos chegam. Com paredes, a ordem das setas faz toda a diferença." });

  /* M3 · repetição */
  poe("m3", "desafio", 1, { tipo: "tabela", titulo: "Ache o pedaço que se repete", colunas: ["Sequência", "O padrão é…"], enunciado: "<p>Achar o <strong>padrão</strong> é o segredo do repita. Escolha o pedaço que se repete.</p>", linhas: [
    ["🔴 🔵 🔴 🔵 🔴 🔵", { op: ["🔴 🔵", "🔴 🔴", "🔵 🔵"], r: "🔴 🔵" }], ["👏 👏 🦶 👏 👏 🦶", { op: ["👏 👏 🦶", "👏 🦶", "👏 👏"], r: "👏 👏 🦶" }], ["➡️ ⬇️ ➡️ ⬇️ ➡️ ⬇️", { op: ["➡️ ⬇️", "➡️ ➡️", "⬇️ ⬇️"], r: "➡️ ⬇️" }], ["🟢 🟡 🔴 🟢 🟡 🔴", { op: ["🟢 🟡 🔴", "🟢 🟡", "🟡 🔴 🟢 🟡"], r: "🟢 🟡 🔴" }]],
    dicas: ["Tape o começo com a mão: o que vem depois é igual?"], explicacao: "O padrão é o menor pedaço que, repetido, forma a sequência inteira." });
  poe("m3", "desafio", 3, { tipo: "mensagens", titulo: "Para sozinho ou nunca para?", app: "🔁 Cuidado com o laço infinito", enunciado: "<p>Toda repetição precisa saber quando parar. E estas?</p>", botoes: [{ id: "P", rot: "🏁 Para" }, { id: "I", rot: "♾️ Laço infinito" }], itens: [
    { de: "", t: "Repita 10 vezes: polichinelo", c: "P", why: "Para depois da 10ª vez." }, { de: "", t: "Repita para sempre: piscar a luz", c: "I", why: "“Para sempre” nunca termina." }, { de: "", t: "Repita 4 vezes: ande 1 casa e vire", c: "P", why: "Para depois de 4 voltas do grupo." },
    { de: "", t: "Repita: some 1. (ninguém disse quando parar)", c: "I", why: "Sem o número de vezes, o programa trava." }, { de: "", t: "Repita 1 vez: tocar o sino", c: "P", why: "Uma vez só e pronto." }],
    explicacao: "Se há um número de vezes, para. Sem isso, é laço infinito." });
  poe("m3", "turbo", 1, { tipo: "robo", titulo: "🚒 O caminho dos bombeiros em 5 blocos", icone: "🚒", compacto: 5, enunciado: "<p>Leve o caminhão 🚒 até a estrela usando o <strong>repita</strong>: no máximo <strong>5 blocos</strong>.</p>", grade: ["R...##", "###.##", "###...", "#####.", "*....."], solucao: [["R", 3], ["D", 2], ["R", 2], ["D", 2], ["L", 5]],
    dicas: ["Conte as casas de cada reta antes de clicar.", "O último trecho é a rua comprida de baixo: vá para a esquerda."], explicacao: "repita 3× ➡️ · 2× ⬇️ · 2× ➡️ · 2× ⬇️ · 5× ⬅️. Sem o repita seriam 14 setas." });
  poe("m3", "turbo", 3, { tipo: "classificar", titulo: "Sequência ou repetição? (com a Missão 2 🔁)", enunciado: "<p>Passos <strong>diferentes</strong>, um depois do outro: sequência. O <strong>mesmo</strong> passo várias vezes: repetição.</p>", categorias: [{ id: "S", rot: "Sequência", ic: "➡️", desc: "passos diferentes" }, { id: "R", rot: "Repetição", ic: "🔁", desc: "o mesmo passo" }],
    itens: [{ t: "Molhar, ensaboar e enxaguar", ic: "🧼", c: "S" }, { t: "Pular corda 20 vezes", ic: "🪢", c: "R" }, { t: "Subir 10 degraus iguais", ic: "🪜", c: "R" }, { t: "Abrir o portão, entrar e fechar", ic: "🚪", c: "S" }, { t: "Bater palma 5 vezes", ic: "👏", c: "R" }, { t: "Acordar, tomar café e ir à escola", ic: "☀️", c: "S" }],
    explicacao: "Se dá para dizer “repita tantas vezes”, é repetição. Se cada passo é diferente, é sequência." });
  bonus("m3", { tipo: "memoria", titulo: "memória do repita", porRodada: 3, pares: [{ a: "repita 3× ➡️", b: "➡️ ➡️ ➡️" }, { a: "repita 2× ⬇️", b: "⬇️ ⬇️" }, { a: "repita 4× 👏", b: "👏 👏 👏 👏" }, { a: "Laço", b: "Outro nome da repetição" }, { a: "Laço infinito", b: "A repetição que nunca para" }, { a: "Padrão", b: "O que se repete sempre igual" }],
    explicacao: "O número do repita diz quantas vezes o passo acontece. Sem parada, é laço infinito." });

  /* M4 · seleção */
  poe("m4", "desafio", 1, { tipo: "mensagens", titulo: "🔋 O celular avisa ou não avisa?", app: "🔋 Regra da bateria", enunciado: "<p>Regra: <strong>se</strong> a bateria estiver <strong>abaixo de 20%</strong>, <strong>então</strong> avisa; <strong>senão</strong>, não avisa.</p>", botoes: [{ id: "A", rot: "🔔 Avisa" }, { id: "N", rot: "🔕 Não avisa" }], itens: [
    { de: "", t: "Bateria em 50%", c: "N", why: "50 não está abaixo de 20: faz o senão." }, { de: "", t: "Bateria em 19%", c: "A", why: "19 está abaixo de 20." }, { de: "", t: "Bateria em 20%", c: "N", why: "20 não está ABAIXO de 20: é igual. A condição é falsa." }, { de: "", t: "Bateria em 5%", c: "A", why: "5 está abaixo de 20." }, { de: "", t: "Bateria em 100%", c: "N", why: "Cheia: faz o senão." }],
    explicacao: "Cuidado com o número do limite: 20% não está abaixo de 20%. O computador é exato!" });
  poe("m4", "desafio", 3, { tipo: "ligar", titulo: "Complete a decisão", enunciado: "<p>Ligue cada <strong>se</strong> ao <strong>então</strong> que faz sentido.</p>", pares: [{ a: "Se estiver escuro", b: "então acendo a luz" }, { a: "Se a panela estiver quente", b: "então uso o pano para pegar" }, { a: "Se a prova for amanhã", b: "então estudo hoje" }, { a: "Se o pneu estiver murcho", b: "então encho antes de pedalar" }],
    explicacao: "A condição vem depois do se. O então diz o que fazer quando ela é verdadeira." });
  poe("m4", "turbo", 1, { tipo: "pintura", titulo: "🔴 Par ou ímpar? (com a Missão 3 🔁)", forma: "circulo", n: 10, pretos: [2, 4, 6, 8, 10], regra: "<strong>Repita 10 vezes:</strong> desenhe um círculo; <strong>se</strong> o número dele for par, pinte de preto; <strong>senão</strong>, deixe branco.",
    dicas: ["Os pares são 2, 4, 6, 8 e 10."], explicacao: "A repetição faz os 10 círculos; a seleção decide a cor de cada um: 2, 4, 6, 8 e 10 ficam pretos." });
  poe("m4", "turbo", 3, { tipo: "classificar", titulo: "Sequência, repetição ou seleção?", enunciado: "<p>As três ideias juntas (Missões 2, 3 e 4 🔁). Qual delas aparece em cada frase?</p>", categorias: [{ id: "S", rot: "Sequência", ic: "➡️", desc: "um passo depois do outro" }, { id: "R", rot: "Repetição", ic: "🔁", desc: "várias vezes" }, { id: "E", rot: "Seleção", ic: "🔀", desc: "se… então… senão" }],
    itens: [{ t: "Lavar a louça, secar e guardar", ic: "🍽️", c: "S" }, { t: "Dar 5 voltas na quadra", ic: "🏃", c: "R" }, { t: "Se fizer frio, então levo o casaco", ic: "🧥", c: "E" }, { t: "Bater na porta 3 vezes", ic: "🚪", c: "R" }, { t: "Se a senha estiver errada, aparece um aviso", ic: "🔑", c: "E" }, { t: "Abrir o caderno, copiar e fechar", ic: "📓", c: "S" }],
    explicacao: "Se há “se”, é seleção. Se há número de vezes, é repetição. Passos diferentes em fila: sequência." });
  bonus("m4", { tipo: "caca", titulo: "caça-palavras da decisão", tam: 11, palavras: ["CONDICAO", "SENAO", "VERDADEIRO", "FALSO", "DECISAO"], pistas: ["A pergunta de sim ou não (sem cedilha e sem til)", "O que se faz quando é falso (sem til)", "Quando a resposta é sim", "Quando a resposta é não", "Outro nome da seleção (sem til)"],
    explicacao: "A condição é verdadeira ou falsa. Verdadeira: faz o então. Falsa: faz o senão. Seleção também se chama decisão." });

  /* M5 · entradas e saídas */
  poe("m5", "desafio", 0, { tipo: "tabela", titulo: "🟡 O que está faltando?", colunas: ["O problema e o que já tenho", "Falta a entrada…"], enunciado: "<p>Sem uma entrada, o algoritmo não funciona. Descubra qual está <strong>faltando</strong>.</p>", linhas: [
    ["Achar o caminho no mapa: já sei onde estou", { op: ["aonde quero ir", "que horas são", "a cor do carro"], r: "aonde quero ir" }], ["Somar dois números: já digitei o 4", { op: ["o outro número", "o resultado", "o nome da conta"], r: "o outro número" }], ["Fazer o suco: já tenho o copo e a água", { op: ["o suco em pó", "o suco pronto", "a mesa"], r: "o suco em pó" }], ["Mandar uma mensagem: já digitei o texto", { op: ["para quem enviar", "a mensagem enviada", "o papel"], r: "para quem enviar" }]],
    dicas: ["Pergunte: do que mais eu preciso para começar?"], explicacao: "Entrada é tudo o que o algoritmo precisa receber. O resultado (suco pronto, mensagem enviada) é saída." });
  bonus("m5", tira("m5", "turbo", 0));
  poe("m5", "desafio", 2, { tipo: "classificar", titulo: "De que tipo é a saída?", enunciado: "<p>Cada programa responde uma coisa. A resposta é número, texto ou lógico (sim ou não)?</p>", categorias: [{ id: "N", rot: "Número", ic: "🔢", desc: "dá para fazer conta" }, { id: "T", rot: "Texto", ic: "🔤", desc: "letras e palavras" }, { id: "L", rot: "Lógico", ic: "✅", desc: "sim ou não" }],
    itens: [{ t: "Quantos gols o time fez?", ic: "⚽", c: "N" }, { t: "A porta está trancada?", ic: "🔒", c: "L" }, { t: "Qual é o nome do vencedor?", ic: "🏆", c: "T" }, { t: "Qual é a média da turma?", ic: "📊", c: "N" }, { t: "Já existe alguém com este e-mail?", ic: "📧", c: "L" }, { t: "Qual é a letra da música?", ic: "🎵", c: "T" }],
    explicacao: "Quantidade e média são números; nome e letra de música são texto; pergunta de sim ou não é lógico." });
  tira("m5", "turbo", 0);   // memória com os mesmos pares do Básico
  poe("m5", "turbo", 0, { tipo: "mensagens", titulo: "🔴 O programa acertou? Confira a saída", app: "🧪 Saída esperada × saída que apareceu", enunciado: "<p>Faça a conta de cabeça e compare com o que <strong>apareceu na tela</strong>.</p>", botoes: [{ id: "S", rot: "✅ Acertou" }, { id: "N", rot: "❌ Errou" }], itens: [
    { de: "", t: "Somar 2 e 3. Apareceu: 5", c: "S", why: "2 + 3 = 5." }, { de: "", t: "Tirar 4 de 10. Apareceu: 14", c: "N", why: "10 − 4 = 6. O programa somou!" }, { de: "", t: "Média das notas 6 e 8. Apareceu: 7", c: "S", why: "(6 + 8) ÷ 2 = 7." },
    { de: "", t: "Repita 3 vezes: oi. Apareceu: oi oi", c: "N", why: "Faltou um oi." }, { de: "", t: "2 lanches de 5 reais. Apareceu: 10 reais", c: "S", why: "2 × 5 = 10." }],
    explicacao: "Sabendo a saída esperada, você descobre se o algoritmo deu certo. É assim que os programadores testam." },
  { tipo: "ligar", titulo: "Dadas as entradas, qual é a saída?", enunciado: "<p>Ligue as <strong>entradas</strong> à <strong>saída</strong> que dá para conseguir com elas.</p>", pares: [{ a: "O ano em que nasci e o ano de hoje", b: "A idade que faço neste ano" }, { a: "Os gols de cada time", b: "Quem venceu o jogo" }, { a: "O preço e a quantidade", b: "O total a pagar" }, { a: "As notas das provas", b: "A média" }],
    explicacao: "Definir o problema é dizer: dadas estas entradas, quero esta saída." },
  { tipo: "sinais", titulo: "Qual saída serve de condição? (com a Missão 4 🔁)", enunciado: "<p>Uma saída <strong>lógica</strong> (sim ou não) pode virar a condição do <strong>se</strong>. Marque as que servem.</p>", opcoes: [
    { t: "A senha está certa?", certo: true }, { t: "O aluno está na lista?", certo: true }, { t: "Ainda há vaga no ônibus?", certo: true }, { t: "Qual é a média da turma?", certo: false, why: "A resposta é um número." }, { t: "Qual é o nome do aluno?", certo: false, why: "A resposta é um texto." }],
    dicas: ["Dá para responder só com sim ou não?"], explicacao: "Resposta de sim ou não serve de condição: se o aluno está na lista, então entra; senão, avisa." });

  /* M6 · decompor */
  tira("m6", "desafio", 1);   // eram os mesmos 4 passos do Básico
  poe("m6", "desafio", 1, { tipo: "mensagens", titulo: "🎪 A festa junina da escola: qual equipe?", app: "📋 Tarefas da festa", enunciado: "<p>O problema grande já foi dividido em 3 equipes. Para qual vai cada tarefa?</p>", botoes: [{ id: "D", rot: "🎏 Decoração" }, { id: "C", rot: "🌽 Comida" }, { id: "B", rot: "🎯 Brincadeiras" }], itens: [
    { de: "", t: "Pendurar as bandeirinhas", c: "D", why: "Bandeirinha é enfeite." }, { de: "", t: "Cozinhar o milho", c: "C", why: "Milho é comida." }, { de: "", t: "Montar a pescaria", c: "B", why: "Pescaria é brincadeira." }, { de: "", t: "Comprar o amendoim", c: "C", why: "Amendoim é comida." }, { de: "", t: "Fazer a fogueira de papel", c: "D", why: "A fogueira de papel enfeita." }, { de: "", t: "Separar as prendas do jogo de argolas", c: "B", why: "As prendas são do jogo." }],
    explicacao: "Cada equipe resolve um subproblema. Juntando tudo, a festa acontece." },
  { tipo: "tabela", titulo: "Falta uma parte!", colunas: ["Problema grande e as partes que já tenho", "Falta…"], enunciado: "<p>Se faltar uma parte, o problema grande não fica resolvido. Qual está faltando?</p>", linhas: [
    ["Pizza: massa · molho · forno quente", { op: ["queijo", "sofá", "bicicleta"], r: "queijo" }], ["Time: goleiro · defesa · ataque", { op: ["meio-campo", "torcida", "ônibus"], r: "meio-campo" }], ["Jogo de celular: personagens · cenário · sons", { op: ["pontos", "caixa de papelão", "pilha"], r: "pontos" }], ["Trabalho em grupo: pesquisar · fazer o cartaz · apresentar", { op: ["ensaiar", "dormir", "viajar"], r: "ensaiar" }]],
    dicas: ["Pense no que ainda impede de terminar."], explicacao: "Queijo, meio-campo, pontos e ensaio: sem uma das partes, o problema grande fica incompleto." },
  { tipo: "classificar", titulo: "Problema grande ou subproblema?", enunciado: "<p>Alguns são a tarefa inteira; outros são só um pedaço dela.</p>", categorias: [{ id: "G", rot: "Problema grande", ic: "🏔️", desc: "a tarefa inteira" }, { id: "S", rot: "Subproblema", ic: "🧩", desc: "um pedaço" }],
    itens: [{ t: "Organizar a festa da turma", ic: "🎉", c: "G" }, { t: "Comprar o gelo da festa", ic: "🧊", c: "S" }, { t: "Criar um jogo de celular", ic: "🎮", c: "G" }, { t: "Desenhar a moeda do jogo", ic: "🪙", c: "S" }, { t: "Arrumar a casa inteira", ic: "🏠", c: "G" }, { t: "Varrer a sala", ic: "🧹", c: "S" }],
    explicacao: "O problema grande precisa ser dividido; o subproblema já dá para resolver de uma vez." });
  poe("m6", "turbo", 1, { tipo: "ligar", titulo: "Cada parte tem a sua saída (com a Missão 5 🔁)", enunciado: "<p>Cada subproblema também entrega um resultado. Ligue a parte à <strong>saída</strong> dela.</p>", pares: [{ a: "Equipe da comida", b: "Bolo e suco na mesa" }, { a: "Equipe da decoração", b: "Balões e faixa pendurados" }, { a: "Equipe da música", b: "Som tocando na festa" }, { a: "Equipe da limpeza", b: "Sala limpa no fim" }],
    explicacao: "Quando cada parte entrega a sua saída, o problema grande está resolvido." });
  poe("m6", "turbo", 3, { tipo: "ordenar", titulo: "Juntando as partes do cartaz (com a Missão 2 🔁)", enunciado: "<p>As partes do trabalho também têm ordem. Coloque em <strong>sequência</strong>.</p>", itens: ["Pesquisar o assunto", "Escrever o rascunho no caderno", "Passar a limpo no cartaz", "Ensaiar a apresentação", "Apresentar para a turma"],
    dicas: ["Não dá para ensaiar um cartaz que ainda não existe."], explicacao: "Pesquisar → rascunho → cartaz → ensaio → apresentação. Decompor e sequência andam juntos." });
  bonus("m6", { tipo: "caca", titulo: "caça-palavras de dividir", tam: 12, palavras: ["DECOMPOR", "SUBPROBLEMA", "EQUIPE", "PARTES", "JUNTAR"], pistas: ["Dividir um problema grande", "Cada parte menor do problema", "O grupo que divide o trabalho", "Os pedaços do problema", "O último passo: unir tudo e conferir"],
    explicacao: "Decompor é dividir em partes (subproblemas); a equipe resolve cada uma e, no fim, junta tudo." });

  /* M7 · caça ao erro */
  poe("m7", "desafio", 1, { tipo: "mensagens", titulo: "🔎 Que tipo de erro é este?", app: "🐞 Ficha do bug", enunciado: "<p>Todos têm bug. Descubra qual é o <strong>tipo</strong>.</p>", botoes: [{ id: "O", rot: "🔀 Fora de ordem" }, { id: "F", rot: "➖ Falta um passo" }, { id: "M", rot: "➕ Passo a mais" }, { id: "N", rot: "🔢 Número errado" }], itens: [
    { de: "", t: "Vestir o casaco. Vestir a camisa.", c: "O", why: "A camisa vem antes do casaco." }, { de: "", t: "Para bater 5 palmas: repita 6 vezes: bater palma.", c: "N", why: "O número do repita devia ser 5." }, { de: "", t: "Ligar para a avó: pegar o telefone. Conversar.", c: "F", why: "Faltou discar o número." },
    { de: "", t: "Calçar o tênis: pôr a meia, pôr o tênis, amarrar, pôr a meia de novo.", c: "M", why: "A meia já estava no pé: o último passo sobra." }, { de: "", t: "Enviar a mensagem. Digitar a mensagem.", c: "O", why: "Primeiro digita, depois envia." }],
    explicacao: "Fora de ordem, faltando, a mais ou com número errado: são os erros mais comuns." });
  poe("m7", "turbo", 1, { tipo: "classificar", titulo: "Certo ou com bug? (com as Missões 3 e 4 🔁)", enunciado: "<p>Agora os algoritmos têm <strong>repita</strong> e <strong>se</strong>. Leia com cuidado.</p>", categorias: [{ id: "C", rot: "Certo", ic: "✅", desc: "faz o que devia" }, { id: "B", rot: "Com bug", ic: "🐞", desc: "tem erro" }],
    itens: [{ t: "Se a senha estiver errada, então o celular abre", ic: "📱", c: "B" }, { t: "Se a bateria acabar, então o celular desliga", ic: "🔋", c: "C" }, { t: "Para andar 3 passos: repita para sempre: dar um passo", ic: "👣", c: "B" }, { t: "Para andar 2 casas: repita 2 vezes: ➡️", ic: "➡️", c: "C" }, { t: "Se a porta estiver fechada, então abro; senão, entro direto", ic: "🚪", c: "C" }, { t: "Se estiver chovendo, então deixo o guarda-chuva em casa", ic: "☔", c: "B" }],
    explicacao: "A senha errada não pode abrir, “para sempre” não para em 3, e na chuva o guarda-chuva vai junto." });
  bonus("m7", { tipo: "memoria", titulo: "memória da caça ao erro", porRodada: 3, pares: [{ a: "Bug", b: "Um erro no programa" }, { a: "Depurar", b: "Achar e corrigir o erro" }, { a: "Testar", b: "Executar e ver o resultado" }, { a: "Corrigir", b: "Mudar só o passo errado" }, { a: "Grace Hopper", b: "Pioneira da programação" }, { a: "Mariposa", b: "O inseto achado no computador Mark II" }],
    explicacao: "Testar mostra o erro; corrigir muda só o passo errado. A história da mariposa aconteceu na equipe de Grace Hopper." });

  /* M8 · tartaruga */
  poe("m8", "desafio", 1, { tipo: "ligar", titulo: "Que desenho sai deste programa?", enunciado: "<p>Leia o programa e imagine o rastro da tartaruga. Ligue ao <strong>desenho</strong>.</p>", pares: [{ a: "repita 5× ➡️", b: "Linha reta" }, { a: "➡️ ⬇️ ➡️ ⬇️ ➡️ ⬇️", b: "Escada" }, { a: "2× ➡️ · 2× ⬇️ · 2× ⬅️ · 2× ⬆️", b: "Quadrado" }, { a: "4× ➡️ · 2× ⬇️ · 4× ⬅️ · 2× ⬆️", b: "Retângulo" }],
    explicacao: "Lados iguais: quadrado. Dois compridos e dois curtos: retângulo. Degrau repetido: escada." });
  poe("m8", "turbo", 1, { tipo: "robo", titulo: "🐢 A letra U em 3 blocos", icone: "🐢", compacto: 3, enunciado: "<p>Desenhe a letra <strong>U</strong>: passe por todos os pontos ⚪ e termine na estrela, com no máximo <strong>3 blocos</strong>.</p>", grade: ["R..*", "o..o", "o..o", "oooo"], solucao: [["D", 3], ["R", 3], ["U", 3]],
    dicas: ["O U desce, vai para o lado e sobe."], explicacao: "repita 3× ⬇️ · repita 3× ➡️ · repita 3× ⬆️: três retas formam o U." });
  bonus("m8", { tipo: "caca", titulo: "caça-palavras da tartaruga", tam: 11, palavras: ["TARTARUGA", "RASTRO", "LOGO", "QUADRADO", "PADRAO"], pistas: ["Ela anda e desenha", "O caminho que fica desenhado", "A linguagem criada para crianças", "4 lados iguais", "O que se repete no desenho (sem til)"],
    explicacao: "Na linguagem Logo, a tartaruga deixa um rastro. Achando o padrão, o desenho fica curto." });

  /* Revisão */
  poe("rv", "desafio", 1, { tipo: "sinais", de: "m1", titulo: "Desafio M1: instruções precisas", enunciado: "<p>Marque só as que o computador entenderia.</p>", opcoes: [{ t: "Ande 5 passos para a frente", certo: true }, { t: "Espere 2 minutos", certo: true }, { t: "Vai mais um pouquinho", certo: false, why: "Quanto é um pouquinho?" }, { t: "Faz do jeito de sempre", certo: false, why: "O computador não sabe qual é o jeito." }], dicas: ["Procure número, lugar ou tempo."], explicacao: "Instrução precisa não deixa dúvida: 5 passos, 2 minutos." },
  { tipo: "mensagens", de: "m4", titulo: "Desafio M4: então ou senão?", app: "🎢 Regra do brinquedo", enunciado: "<p>Regra: <strong>se</strong> a altura for 1,20 m ou mais, <strong>então</strong> entra; <strong>senão</strong>, espera do lado de fora.</p>", botoes: [{ id: "E", rot: "🎢 Entra" }, { id: "S", rot: "✋ Espera" }], itens: [{ de: "", t: "Ana mede 1,35 m", c: "E", why: "1,35 é mais que 1,20." }, { de: "", t: "Léo mede 1,10 m", c: "S", why: "1,10 é menos que 1,20." }, { de: "", t: "Bia mede 1,20 m", c: "E", why: "“1,20 ou mais” inclui o 1,20." }], explicacao: "Compare com 1,20: igual ou maior, entra; menor, espera." },
  { tipo: "classificar", de: "m6", titulo: "Desafio M6: é parte da viagem?", enunciado: "<p>Problema grande: <strong>organizar a viagem da turma</strong>.</p>", categorias: [{ id: "S", rot: "É parte", ic: "🧩", desc: "ajuda a resolver" }, { id: "N", rot: "Não é parte", ic: "🚫", desc: "não ajuda" }], itens: [{ t: "Alugar o ônibus", ic: "🚌", c: "S" }, { t: "Pedir a autorização das famílias", ic: "📝", c: "S" }, { t: "Ver um filme em casa", ic: "🎬", c: "N" }, { t: "Preparar o lanche", ic: "🥪", c: "S" }], explicacao: "Ônibus, autorização e lanche resolvem pedaços da viagem. O filme não." });
  { const caca = tira("rv", "turbo", 0); A.rv.turbo = [
    { tipo: "ordenar", de: "m2", titulo: "Turbo M2: trocar a lâmpada", enunciado: "<p>Coloque em ordem. A segurança vem primeiro!</p>", itens: ["Desligar o interruptor", "Esperar a lâmpada esfriar", "Tirar a lâmpada queimada", "Colocar a lâmpada nova", "Ligar o interruptor e testar"], dicas: ["Com a luz ligada, ninguém mexe."], explicacao: "Desligar → esperar → tirar → colocar → testar. (Em casa, quem faz é um adulto.)" },
    { tipo: "ligar", de: "m3", titulo: "Turbo M3: junte as setas", enunciado: "<p>Ligue a sequência à versão com <strong>repita</strong>.</p>", pares: [{ a: "⬆️ ⬆️ ⬆️", b: "repita 3× ⬆️" }, { a: "⬅️ ⬅️ ⬅️ ⬅️ ⬅️", b: "repita 5× ⬅️" }, { a: "➡️ ⬇️ ➡️ ⬇️", b: "repita 2×: ➡️ ⬇️" }], explicacao: "Conte as setas iguais. No último, o que se repete é o grupo ➡️ ⬇️." },
    { tipo: "classificar", de: "m5", titulo: "Turbo M5: o jogo por dentro", enunciado: "<p>O jogador aperta o botão, e o herói pula. Cada coisa é entrada, processamento ou saída?</p>", categorias: [{ id: "E", rot: "Entrada", ic: "📥", desc: "o que chega" }, { id: "P", rot: "Processamento", ic: "⚙️", desc: "o que calcula" }, { id: "S", rot: "Saída", ic: "📤", desc: "o que aparece" }], itens: [{ t: "Apertar o botão de pular", ic: "🎮", c: "E" }, { t: "O jogo calcula a altura do pulo", ic: "🧮", c: "P" }, { t: "O herói sobe na tela", ic: "🦸", c: "S" }, { t: "O som do pulo toca", ic: "🔊", c: "S" }], explicacao: "O botão é a entrada, o cálculo é o processamento, e a imagem e o som são as saídas." },
    { tipo: "sinais", de: "m7", titulo: "Turbo M7: como caçar o erro", enunciado: "<p>Marque o que um bom programador faz.</p>", opcoes: [{ t: "Testa o programa", certo: true }, { t: "Compara com o resultado esperado", certo: true }, { t: "Corrige só o primeiro passo errado", certo: true }, { t: "Muda tudo de uma vez", certo: false, why: "Assim não dá para saber o que resolveu." }], dicas: ["Uma mudança de cada vez."], explicacao: "Testar, comparar, achar o primeiro erro, corrigir só ele e testar de novo." }, caca]; }

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

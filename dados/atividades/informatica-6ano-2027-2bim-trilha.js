/* ============================================================
   ATIVIDADES — Informática 6º ano — 2º bimestre de 2027 (Algoritmos) · TRILHA PASSO A PASSO
   Mesmas missões da turma, com um passo por vez, letra grande,
   quase tudo por clique e nenhuma digitação.
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
PORTAL.registrarAtividades("informatica-6ano-2027-2bim-trilha", {

  /* ======================= MISSÃO 1 ======================= */
  m1: {
    pratica: [
      { tipo: "rota", titulo: "Monte o algoritmo do suco",
        enunciado: "<p>Clique nos passos <strong>na ordem</strong>. Veja a tabela <strong>Algoritmo bom</strong>.</p>",
        etapas: [
          { ic: "🥤", t: "Pegar um copo" },
          { ic: "🥄", t: "Colocar 2 colheres de suco em pó" },
          { ic: "🚰", t: "Encher o copo com água" },
          { ic: "🌀", t: "Mexer com a colher" }],
        okMsg: "Muito bem! O algoritmo está na ordem. 🥤",
        explicacao: "Copo, pó, água e mexer: passos em ordem." }
    ],
    basico: [
      { tipo: "classificar", titulo: "Passo 1 · Preciso ou vago?",
        enunciado: "<p>Preciso diz exatamente o que fazer. Vago deixa dúvida.</p>",
        categorias: [{ id: "P", rot: "✅ Preciso" }, { id: "V", rot: "❓ Vago" }],
        itens: [{ t: "Coloque 2 colheres de açúcar", c: "P" }, { t: "Coloque um pouco de açúcar", c: "V" }, { t: "Faz o suco aí", c: "V" }, { t: "Pegue um copo", c: "P" }],
        explicacao: "“2 colheres” e “um copo” são precisos. “Um pouco” e “faz aí” são vagos." },
      { tipo: "memoria", titulo: "Passo 2 · Jogo da memória",
        pares: [{ a: "Algoritmo", b: "Passos em ordem" }, { a: "Instrução", b: "Cada passo" }, { a: "Programa", b: "Algoritmo para o computador" }],
        explicacao: "Algoritmo = passos em ordem. Instrução = cada passo. Programa = algoritmo para o computador." },
      { tipo: "escolha", titulo: "Passo 3 · O que é algoritmo?",
        perguntas: [
          { p: "Qual destes é um algoritmo?", opcoes: ["Uma receita com passos", "Uma foto de bolo"], certo: 0, why: "A receita diz os passos, em ordem." },
          { p: "O computador adivinha o que queremos?", opcoes: ["Sim", "Não"], certo: 1, why: "Ele faz só o que mandamos." }],
        explicacao: "A receita tem passos em ordem. O computador não adivinha nada." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "adivinha o que queremos", opcoes: ["adivinha o que queremos", "não adivinha nada", "adivinha às vezes"], certo: "não adivinha nada" } }, { v: true }]
  },

  /* ======================= MISSÃO 2 ======================= */
  m2: {
    pratica: [
      { tipo: "robo", titulo: "Leve o robô até a estrela",
        enunciado: "<p>Clique nas setas. <strong>Cada seta anda uma casa.</strong> Depois clique em <strong>▶ Executar</strong>.</p>",
        grade: ["R..", "##.", "..*"],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1]],
        dicas: ["Vá 2 casas para a direita e desça 2."],
        explicacao: "➡️ ➡️ ⬇️ ⬇️: o robô chega à estrela." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "Passo 1 · Atravessar a rua",
        itens: ["Parar na calçada", "Olhar para os dois lados", "Atravessar na faixa"],
        explicacao: "Primeiro parar, depois olhar e só então atravessar." },
      { tipo: "ligar", titulo: "Passo 2 · O que a seta faz?",
        enunciado: "<p>Veja a tabela <strong>Comando · O que o robô faz</strong>.</p>",
        pares: [{ a: "➡️", b: "Anda uma casa para a direita" }, { a: "⬇️", b: "Anda uma casa para baixo" }, { a: "⬆️", b: "Anda uma casa para cima" }],
        explicacao: "Cada seta anda uma casa." },
      { tipo: "robo", titulo: "Passo 3 · Outro labirinto",
        enunciado: "<p>Leve o robô até a estrela. Cuidado com as paredes 🧱.</p>",
        grade: ["R#.", ".#.", "..*"],
        solucao: [["D", 1], ["D", 1], ["R", 1], ["R", 1]],
        dicas: ["Desça 2 casas e vá 2 para a direita."],
        explicacao: "⬇️ ⬇️ ➡️ ➡️." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "nunca muda o resultado", opcoes: ["nunca muda o resultado", "pode mudar o resultado", "apaga tudo"], certo: "pode mudar o resultado" } }, { v: true }]
  },

  /* ======================= MISSÃO 3 ======================= */
  m3: {
    pratica: [
      { tipo: "robo", titulo: "Use o repita", compacto: 2,
        enunciado: "<p>Clique em ➡️ e use o <strong>+</strong> para repetir. Depois ⬇️ com o <strong>+</strong>. Só <strong>2 blocos</strong>!</p>",
        grade: ["R...", "...*"],
        solucao: [["R", 3], ["D", 1]],
        dicas: ["repita 3× ➡️ e depois ⬇️."],
        explicacao: "repita 3× ➡️ · ⬇️: 2 blocos." }
    ],
    basico: [
      { tipo: "tabela", titulo: "Passo 1 · Quantas vezes?",
        colunas: ["Sequência", "Com repetição"],
        linhas: [["➡️ ➡️ ➡️", { op: ["repita 2× ➡️", "repita 3× ➡️"], r: "repita 3× ➡️" }], ["👏 👏", { op: ["repita 2× 👏", "repita 4× 👏"], r: "repita 2× 👏" }]],
        explicacao: "Conte as setas ou as palmas: é o número do repita." },
      { tipo: "pintura", titulo: "Passo 2 · Pinte com repetição",
        forma: "quadrado", n: 4, pretos: [2, 4],
        regra: "<strong>Repita 4 vezes:</strong> desenhe um quadrado. O 2º e o 4º ficam pretos.",
        explicacao: "4 quadrados: o 2º e o 4º pretos." },
      { tipo: "escolha", titulo: "Passo 3 · Laço infinito",
        perguntas: [{ p: "A repetição que nunca para é:", opcoes: ["Laço infinito", "Sequência"], certo: 0, why: "Laço é o outro nome da repetição." }],
        explicacao: "Laço infinito nunca para." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "para depois de 3 vezes", opcoes: ["para depois de 3 vezes", "nunca para", "acontece uma vez só"], certo: "nunca para" } }]
  },

  /* ======================= MISSÃO 4 ======================= */
  m4: {
    pratica: [
      { tipo: "tabela", titulo: "Se… então… senão",
        enunciado: "<p>Veja a tabela <strong>Se · então · senão</strong>.</p>",
        colunas: ["Se…", "então…", "senão…"],
        linhas: [["estiver chovendo", { op: ["levo o guarda-chuva", "vou sem guarda-chuva"], r: "levo o guarda-chuva" }, { op: ["levo o guarda-chuva", "vou sem guarda-chuva"], r: "vou sem guarda-chuva" }],
          ["o sinal do pedestre estiver verde", { op: ["atravesso", "espero"], r: "atravesso" }, { op: ["atravesso", "espero"], r: "espero" }]],
        explicacao: "Então = quando é sim. Senão = quando é não." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Passo 1 · Boas condições",
        enunciado: "<p>Marque as perguntas de <strong>sim ou não</strong>.</p>",
        opcoes: [{ t: "Está chovendo?", certo: true }, { t: "O sinal do pedestre está verde?", certo: true }, { t: "Que horas são?", certo: false }],
        explicacao: "“Que horas são?” não tem resposta sim ou não." },
      { tipo: "ligar", titulo: "Passo 2 · Sim ou não?",
        pares: [{ a: "Verdadeiro", b: "A resposta é sim" }, { a: "Falso", b: "A resposta é não" }, { a: "Condição", b: "Pergunta de sim ou não" }],
        explicacao: "Verdadeiro = sim. Falso = não." },
      { tipo: "escolha", titulo: "Passo 3 · O jogo",
        perguntas: [{ p: "Se pegar a moeda, ganha pontos. Pegou a moeda. Ganha pontos?", opcoes: ["Sim", "Não"], certo: 0, why: "Pegou: a condição é verdadeira." }],
        explicacao: "A condição é verdadeira: ganha pontos." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "é uma boa condição", opcoes: ["é uma boa condição", "não é uma boa condição", "é um robô"], certo: "não é uma boa condição" } }, { v: true }]
  },

  /* ======================= MISSÃO 5 ======================= */
  m5: {
    pratica: [
      { tipo: "classificar", titulo: "O bolo: entrada ou saída?",
        categorias: [{ id: "E", rot: "📥 Entrada" }, { id: "S", rot: "📤 Saída" }],
        itens: [{ t: "Farinha", c: "E" }, { t: "Ovos", c: "E" }, { t: "Leite", c: "E" }, { t: "O bolo pronto", c: "S" }],
        explicacao: "Ingredientes são entradas. O bolo pronto é a saída." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · As três partes",
        enunciado: "<p>Veja a tabela <strong>Pergunta · Nome</strong>.</p>",
        pares: [{ a: "Entradas", b: "Do que eu preciso" }, { a: "Processamento", b: "Misturar e assar" }, { a: "Saída", b: "O que eu quero no fim" }],
        explicacao: "Entradas → processamento → saída." },
      { tipo: "tabela", titulo: "Passo 2 · A calculadora",
        colunas: ["O que acontece", "É…"],
        linhas: [["Você digita o número 2", { op: ["entrada", "saída"], r: "entrada" }], ["Aparece 5 na tela", { op: ["entrada", "saída"], r: "saída" }]],
        explicacao: "O número digitado é entrada. O resultado na tela é saída." },
      { tipo: "memoria", titulo: "Passo 3 · Jogo da memória",
        pares: [{ a: "Entrada", b: "O que o algoritmo recebe" }, { a: "Saída", b: "O resultado" }, { a: "Processamento", b: "Os passos" }],
        explicacao: "Entrada = recebe. Processamento = passos. Saída = resultado." },
      { tipo: "classificar", titulo: "Passo 4 · Que tipo de dado?", enunciado: "<p>Veja a tabela <strong>Tipo · Exemplo</strong>.</p>", categorias: [{ id: "N", rot: "🔢 Número" }, { id: "T", rot: "🔤 Texto" }, { id: "L", rot: "✅ Sim ou não" }], itens: [{ t: "A idade: 12", c: "N" }, { t: "O nome: Ana", c: "T" }, { t: "Acertou a senha?", c: "L" }], explicacao: "Número dá para fazer conta. Texto são palavras. Lógico é sim ou não." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "é uma entrada", opcoes: ["é uma entrada", "é uma saída", "é um passo"], certo: "é uma saída" } }, { v: true }]
  },

  /* ======================= MISSÃO 6 ======================= */
  m6: {
    pratica: [
      { tipo: "classificar", titulo: "O aniversário em partes",
        categorias: [{ id: "D", rot: "🎈 Decoração" }, { id: "C", rot: "🍰 Comida" }],
        itens: [{ t: "Encher os balões", c: "D" }, { t: "Pendurar a faixa", c: "D" }, { t: "Comprar o bolo", c: "C" }, { t: "Fazer o suco", c: "C" }],
        explicacao: "Balões e faixa são decoração. Bolo e suco são comida." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Passo 1 · Partes de arrumar o quarto",
        opcoes: [{ t: "Arrumar a cama", certo: true }, { t: "Guardar as roupas", certo: true }, { t: "Assistir à TV", certo: false }],
        explicacao: "Arrumar a cama e guardar as roupas são partes. Assistir à TV não é." },
      { tipo: "memoria", titulo: "Passo 2 · Jogo da memória",
        pares: [{ a: "Decompor", b: "Dividir em partes menores" }, { a: "Subproblema", b: "Cada parte menor" }, { a: "Equipe", b: "Grupo que divide o trabalho" }],
        explicacao: "Decompor = dividir. Subproblema = cada parte." },
      { tipo: "escolha", titulo: "Passo 3 · Fica fácil?",
        perguntas: [{ p: "Dividir o problema em partes deixa o problema:", opcoes: ["Mais fácil", "Mais difícil"], certo: 0, why: "Uma parte de cada vez é mais fácil." }],
        explicacao: "Cada parte menor é mais fácil." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "mais difícil", opcoes: ["mais difícil", "mais fácil", "mais comprido"], certo: "mais fácil" } }]
  },

  /* ======================= MISSÃO 7 ======================= */
  m7: {
    pratica: [
      { tipo: "robo", titulo: "Conserte o robô 🐞",
        enunciado: "<p>O programa tem um <strong>bug</strong>: uma seta a mais. Clique em <strong>▶ Executar</strong>, veja o erro e apague a seta a mais no <strong>✕</strong>.</p>",
        grade: ["R..*"],
        inicial: [["R", 1], ["R", 1], ["R", 1], ["R", 1]],
        solucao: [["R", 1], ["R", 1], ["R", 1]],
        dicas: ["A estrela está a 3 casas. Apague uma ➡️."],
        explicacao: "Eram 4 setas; o certo são 3." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "Passo 1 · Conserte a ordem",
        enunciado: "<p>Os passos estão fora de ordem. Arrume.</p>",
        itens: ["Pegar o copo", "Colocar o suco no copo", "Beber o suco"],
        explicacao: "Não dá para beber antes de colocar o suco." },
      { tipo: "ligar", titulo: "Passo 2 · Palavras do erro",
        pares: [{ a: "Bug", b: "Um erro no algoritmo" }, { a: "Depurar", b: "Achar e corrigir o erro" }, { a: "Testar", b: "Executar para ver se funciona" }],
        explicacao: "Bug = erro. Depurar = achar e corrigir." },
      { tipo: "escolha", titulo: "Passo 3 · Como consertar?",
        perguntas: [{ p: "Achei o passo errado. O que eu faço?", opcoes: ["Mudo só esse passo", "Apago tudo"], certo: 0, why: "Mudando uma coisa só, você vê se resolveu." }],
        explicacao: "Muda só o passo errado e testa de novo." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "mudar todos os passos de uma vez", opcoes: ["mudar todos os passos de uma vez", "mudar só o passo errado", "não testar"], certo: "mudar só o passo errado" } }]
  },

  /* ======================= MISSÃO 8 ======================= */
  m8: {
    pratica: [
      { tipo: "robo", titulo: "🐢 Desenhe um caminho", icone: "🐢",
        enunciado: "<p>Passe por todos os pontos ⚪ e chegue à estrela.</p>",
        grade: ["Ro.", ".o.", ".o*"],
        solucao: [["R", 1], ["D", 1], ["D", 1], ["R", 1]],
        dicas: ["➡️, depois ⬇️ ⬇️ e ➡️."],
        explicacao: "➡️ ⬇️ ⬇️ ➡️: o rastro passou por todos os pontos." }
    ],
    basico: [
      { tipo: "robo", titulo: "Passo 1 · 🐢 O quadrado", icone: "🐢",
        enunciado: "<p>Passe por todos os pontos ⚪ e chegue à estrela. É um quadrado!</p>",
        grade: ["Roo", "*.o", "ooo"],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["L", 1], ["L", 1], ["U", 1]],
        dicas: ["➡️ ➡️, ⬇️ ⬇️, ⬅️ ⬅️ e ⬆️."],
        explicacao: "➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️ ⬆️: os 4 lados." },
      { tipo: "ligar", titulo: "Passo 2 · As figuras",
        pares: [{ a: "Quadrado", b: "4 lados iguais" }, { a: "Retângulo", b: "2 lados compridos e 2 curtos" }, { a: "Tartaruga", b: "Anda e deixa o rastro" }],
        explicacao: "Quadrado: 4 lados iguais. Retângulo: 2 compridos e 2 curtos." },
      { tipo: "escolha", titulo: "Passo 3 · O rastro",
        perguntas: [{ p: "O rastro da tartaruga vira:", opcoes: ["Desenho", "Música"], certo: 0, why: "O rastro é como um risco de lápis." }],
        explicacao: "O rastro vira desenho." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "tem 4 lados iguais", opcoes: ["tem 4 lados iguais", "tem 2 lados compridos e 2 curtos", "tem 3 lados"], certo: "tem 2 lados compridos e 2 curtos" } }]
  },

  /* ======================= 🔁 REVISÃO ======================= */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "escolha", de: "m1", titulo: "M1 · Algoritmo", perguntas: [{ p: "Algoritmo é:", opcoes: ["Passos em ordem", "Um computador"], certo: 0, why: "Como uma receita: um passo depois do outro." }], explicacao: "Algoritmo = passos em ordem." },
      { tipo: "relembre", de: "m2" },
      { tipo: "ordenar", de: "m2", titulo: "M2 · Sequência", itens: ["Calçar a meia", "Calçar o tênis"], explicacao: "Primeiro a meia, depois o tênis." },
      { tipo: "relembre", de: "m3" },
      { tipo: "tabela", de: "m3", titulo: "M3 · Repetição", colunas: ["Sequência", "Com repetição"], linhas: [["⬇️ ⬇️ ⬇️", { op: ["repita 3× ⬇️", "repita 2× ⬇️"], r: "repita 3× ⬇️" }]], explicacao: "3 setas = repita 3×." },
      { tipo: "relembre", de: "m4" },
      { tipo: "sinais", de: "m4", titulo: "M4 · Boas condições", opcoes: [{ t: "A porta está aberta?", certo: true }, { t: "Qual é o seu nome?", certo: false }], explicacao: "Condição é pergunta de sim ou não." },
      { tipo: "relembre", de: "m5" },
      { tipo: "classificar", de: "m5", titulo: "M5 · Entrada ou saída?", categorias: [{ id: "E", rot: "📥 Entrada" }, { id: "S", rot: "📤 Saída" }], itens: [{ t: "Os ovos do bolo", c: "E" }, { t: "O bolo pronto", c: "S" }], explicacao: "Ovos entram; o bolo sai." },
      { tipo: "relembre", de: "m6" },
      { tipo: "ligar", de: "m6", titulo: "M6 · Decompor", pares: [{ a: "Decompor", b: "Dividir em partes" }, { a: "Subproblema", b: "Cada parte" }], explicacao: "Decompor = dividir." },
      { tipo: "relembre", de: "m7" },
      { tipo: "memoria", de: "m7", titulo: "M7 · Caça ao erro", pares: [{ a: "Bug", b: "Erro" }, { a: "Depurar", b: "Achar e corrigir" }], explicacao: "Bug = erro. Depurar = corrigir." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Tartaruga", perguntas: [{ p: "O quadrado tem:", opcoes: ["4 lados iguais", "3 lados"], certo: 0, why: "Os 4 lados são do mesmo tamanho." }], explicacao: "Quadrado = 4 lados iguais." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) — sem dica; nota de 0 a 10 no Boletim ===== */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim-trilha"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "").replace(/^Passo \d+ · /, "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Algoritmos", [{ p: "Algoritmo é:", opcoes: ["Passos em ordem", "Um jogo"], certo: 0, why: "Como uma receita: um passo depois do outro." }, { p: "“Um pouco de açúcar” é:", opcoes: ["Preciso", "Vago"], certo: 1, why: "Quanto é um pouco? Fica a dúvida." }]), pega("m1"),
    Q("m2", "Sequência", [{ p: "Cada seta anda:", opcoes: ["Uma casa", "Duas casas"], certo: 0, why: "Para andar mais, use mais setas." }, { p: "Trocar a ordem pode mudar o resultado?", opcoes: ["Não", "Sim"], certo: 1, why: "Tênis antes da meia não dá certo." }]), pega("m2"),
    Q("m3", "Repetição", [{ p: "➡️ ➡️ é o mesmo que:", opcoes: ["repita 2× ➡️", "repita 3× ➡️"], certo: 0, why: "São 2 setas iguais." }, { p: "A repetição que nunca para é:", opcoes: ["Sequência", "Laço infinito"], certo: 1, why: "Laço é o outro nome da repetição." }]), pega("m3"),
    Q("m4", "Seleção", [{ p: "“Está chovendo?” é uma condição?", opcoes: ["Sim", "Não"], certo: 0, why: "A resposta é sim ou não." }, { p: "Quando a condição é falsa, faço o:", opcoes: ["então", "senão"], certo: 1, why: "Verdadeira: então. Falsa: senão." }]), pega("m4"),
    Q("m5", "Entradas e saídas", [{ p: "Os ovos do bolo são:", opcoes: ["Entrada", "Saída"], certo: 0, why: "Você precisa deles para começar." }, { p: "O resultado na tela é:", opcoes: ["Entrada", "Saída"], certo: 1, why: "É o que sai no fim." }]), pega("m5"),
    Q("m6", "Decompor", [{ p: "Decompor é:", opcoes: ["Dividir em partes", "Apagar tudo"], certo: 0, why: "Partes pequenas são mais fáceis." }, { p: "Cada parte se chama:", opcoes: ["Laço", "Subproblema"], certo: 1, why: "É um problema menor, dentro do grande." }]), pega("m6"),
    Q("m7", "Caça ao erro", [{ p: "Bug é:", opcoes: ["Um erro", "Um robô"], certo: 0, why: "É “inseto” em inglês." }, { p: "Depurar é:", opcoes: ["Apagar tudo", "Achar e corrigir o erro"], certo: 1, why: "Tirar o bug do programa." }]), pega("m7"),
    Q("m8", "Tartaruga", [{ p: "O rastro da tartaruga vira:", opcoes: ["Desenho", "Música"], certo: 0, why: "O rastro é como um risco de lápis." }, { p: "O quadrado tem:", opcoes: ["3 lados", "4 lados iguais"], certo: 1, why: "Os 4 lados são do mesmo tamanho." }]), pega("m8")
  ].filter(Boolean) };
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL NA TRILHA (21/11/2026 — Etapa 2: 2º bimestre de 2027): o mesmo ❓ gancho da turma,
   "O que você já sabe?" na M1 e o 🛠️ "Onde eu uso isso?" prático em versão calma (jogo curto + 2 perguntas).
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim-trilha"]; if (!A) return;
  const GANCHO = {"m1":{"html":"<p>🧁 A vó da Lia mandou a receita do bolo por áudio: “bota a farinha, os ovos, mistura e assa”. A Lia fez tudo… e o bolo saiu <b>solado</b>, duro e baixinho.</p><p>🤔 O que faltou na receita da vó? Uma receita pode ser “vaga” demais?</p>"},"m2":{"html":"<p>🔐 O Davi sabe os 4 números da senha do celular da mãe: <b>1, 9, 7, 3</b>. Ele digitou <b>3, 7, 9, 1</b>… e o celular não abriu!</p><p>🤔 Se os números estão certos, por que não abriu? A <b>ordem</b> faz diferença?</p>"},"m3":{"html":"<p>⏰ O despertador da Bia toca às 6h. Ela aperta “soneca” e, 5 minutos depois, ele toca <b>de novo</b>… e de novo…</p><p>🤔 Como o celular sabe tocar de novo? E se um programa repetisse uma coisa <b>para sempre</b>, o que aconteceria?</p>"},"m4":{"html":"<p>🔋 O celular da Ana mostrou o aviso <b>“bateria fraca”</b> quando estava com 19%. Com 50%, não mostrou nada.</p><p>🤔 Como o celular <b>decide</b> quando mostrar o aviso? Ele está fazendo uma pergunta?</p>"},"m5":{"html":"<p>🧮 Na cantina, a tia digita na calculadora o preço do suco e o do pão de queijo e mostra o total para o aluno.</p><p>🤔 O que <b>entrou</b> na calculadora, o que ela <b>fez</b> com isso e o que <b>saiu</b> no fim?</p>"},"m6":{"html":"<p>🎒 A turma vai fazer um passeio ao parque, e a professora disse: “Organizem tudo!”. Todo mundo começou a falar ao mesmo tempo.</p><p>🤔 Por onde começar? Dá para uma pessoa só fazer tudo? E se o problema grande virasse vários <b>problemas pequenos</b>?</p>"},"m7":{"html":"<p>🤖 O Léo montou as setas do robô até a estrela, apertou ▶ Executar e… o robô <b>bateu na parede</b>!</p><p>🤔 O Léo precisa apagar tudo e começar de novo? Ou dá para <b>achar o passo errado</b> e corrigir só ele?</p>"},"m8":{"html":"<p>🖨️ Na feira de ciências, uma <b>impressora 3D</b> fez sozinha um quadrado perfeitinho, indo de ponto em ponto.</p><p>🤔 Como a máquina sabe para onde ir e quando mudar de direção? Alguém precisou escrever o caminho para ela?</p>"}};
  Object.keys(GANCHO).forEach(m => { A[m].gancho = GANCHO[m]; });
  const perg = (titulo, ...ps) => ({ tipo: "escolha", titulo, enunciado: "<p>Use o que você aprendeu hoje. Leia com calma. 😉</p>", perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real?", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), okMsg, explicacao: expl });
  const passos = s => s.split(" ").map(x => [x[0], 1]);

  A.m1.lembra = [perg("🔍 O que você já sabe?",
    ["Uma <b>receita de bolo</b> é um…", ["Algoritmo", "Computador"], "A receita tem passos em ordem: é um <b>algoritmo</b>."],
    ["O computador adivinha o que você quer?", ["Não", "Sim"], "O computador <b>não adivinha</b> nada."])];
  A.m1.lembra[0].enunciado = "<p>Responda o que você já sabe. Se não souber, tudo bem: o portal mostra onde está a resposta. 😉</p>";
  A.m1.aplicar = [
    { tipo: "rota", titulo: "🛠️ Na vida real: o caminho até a escola",
      enunciado: "<p>Ensine o seu primo a chegar à escola. Clique nos passos <b>na ordem</b>.</p>",
      etapas: [{ ic: "🏠", t: "Sair de casa" }, { ic: "➡️", t: "Virar à direita na calçada" }, { ic: "🚶", t: "Andar até a padaria" }, { ic: "🏫", t: "Entrar na escola" }],
      okMsg: "Chegou à escola! 🏫", explicacao: "Começo, meio e fim, em ordem: é um algoritmo." },
    VIDA(["“Coloque um pouco de açúcar” é…", ["Vago", "Preciso"], "“Um pouco” é <b>vago</b>. “2 colheres” é preciso."],
      ["Cada passo de um algoritmo é uma…", ["Instrução", "Tela"], "Cada passo é uma <b>instrução</b>."])
  ];
  A.m2.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: o carrinho até o caixa", icone: "🛒",
      enunciado: "<p>Leve o carrinho 🛒 até o caixa ⭐. Uma seta por casa, e depois <b>▶ Executar</b>.</p>",
      grade: ["R..", "##.", "*.."], solucao: passos("R R D D L L"),
      dicas: ["Vá para a direita até o fim, desça 2 e volte para a esquerda."],
      explicacao: "➡️ ➡️ ⬇️ ⬇️ ⬅️ ⬅️: cada seta na ordem certa." },
    VIDA(["Calçar o tênis antes da meia dá certo?", ["Não", "Sim"], "Na sequência, <b>a ordem importa</b>."],
      ["O comando ⬇️ faz o robô…", ["Andar uma casa para baixo", "Voltar ao começo"], "Cada seta anda <b>uma casa</b>."])
  ];
  A.m3.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: a corrida no pátio", icone: "🏃", compacto: 2,
      enunciado: "<p>Chegue à bandeira ⭐ com <b>no máximo 2 blocos</b>: clique na seta e use o <b>+</b> para repetir.</p>",
      grade: ["R....", "####.", "####*"], solucao: [["R", 4], ["D", 2]],
      dicas: ["Clique em ➡️ e aperte + até 4. Depois ⬇️ e + até 2."],
      explicacao: "repita 4× ➡️ · repita 2× ⬇️: 6 passos com só 2 blocos." },
    VIDA(["Em vez de ➡️ ➡️ ➡️, podemos escrever…", ["repita 3× ➡️", "repita 1× ➡️"], "Com o <b>repita</b>, o algoritmo fica mais curto."],
      ["A repetição que nunca para se chama…", ["Laço infinito", "Sequência"], "É o <b>laço infinito</b>."])
  ];
  A.m4.aplicar = [
    msg("🛠️ Na vida real: atravesso ou espero?", "🚦 Semáforo", [["T", "🚶 Atravesso (então)"], ["E", "✋ Espero (senão)"]],
      "<b>Se</b> o sinal do pedestre estiver verde, <b>então</b> atravesso; <b>senão</b>, espero.",
      [["O bonequinho está verde", "T", "Verdadeiro: atravessa."], ["O bonequinho está vermelho", "E", "Falso: espera."], ["O bonequinho ficou verde agora", "T", "Verde: atravessa."]],
      "Travessia segura! 🚦", "A condição só tem sim ou não: sim → então, não → senão."),
    VIDA(["Qual é uma boa condição?", ["Está chovendo?", "Que horas são?"], "Boa condição: resposta <b>sim ou não</b>."],
      ["Se a resposta for sim (verdadeiro), o computador faz o…", ["Então", "Senão"], "Verdadeiro → <b>então</b>."])
  ];
  A.m5.aplicar = [
    msg("🛠️ Na vida real: a calculadora", "🧮 Calculadora", [["E", "📥 Entrada"], ["S", "📤 Saída"]],
      "Na calculadora, cada coisa é entrada ou saída?",
      [["Os números que você digita", "E", "É o que você dá: entrada."], ["O resultado na tela", "S", "É o que sai no fim: saída."], ["O sinal de + que você aperta", "E", "Também é entrada."]],
      "Conta feita! 🧮", "Entradas: os números e a conta. Saída: o resultado na tela."),
    VIDA(["No bolo, a farinha e os ovos são…", ["Entradas", "Saída"], "Do que precisa para começar: <b>entradas</b>."],
      ["O bolo pronto é a…", ["Saída", "Entrada"], "O que se quer no fim: <b>saída</b>."])
  ];
  A.m6.aplicar = [
    msg("🛠️ Na vida real: o aniversário da turma", "🎉 Festa da turma", [["D", "🎈 Decoração"], ["C", "🍰 Comida"]],
      "A festa foi dividida em partes. Em qual parte entra cada tarefa?",
      [["Encher os balões", "D", "Balões são decoração."], ["Comprar o bolo", "C", "Bolo é comida."], ["Pendurar a faixa", "D", "Faixa é decoração."], ["Fazer o suco", "C", "Suco é comida."]],
      "Festa organizada! 🎉", "Cada parte é um subproblema: juntas, resolvem o problema grande."),
    VIDA(["Dividir um problema grande em partes menores é…", ["Decompor", "Repetir"], "Isso é <b>decompor</b>."],
      ["Cada parte menor se chama…", ["Subproblema", "Saída"], "Cada parte é um <b>subproblema</b>."])
  ];
  A.m7.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: o robô entregador", icone: "🍕",
      enunciado: "<p>O robô tem um programa com <b>um passo a mais</b>. Aperte <b>▶ Executar</b> para testar, apague o passo errado e teste de novo.</p>",
      grade: ["R.#", "#.#", "#.*"], inicial: passos("R R D D R"), solucao: passos("R D D R"),
      dicas: ["Depois do primeiro ➡️, o robô já tem de descer."],
      explicacao: "Com ➡️ ⬇️ ⬇️ ➡️ o robô chega. Achar e corrigir o erro é depurar." },
    VIDA(["Um erro no algoritmo se chama…", ["Bug", "Bolo"], "O erro é um <b>bug</b>."],
      ["Depois de achar o passo errado, você…", ["Muda só esse passo", "Muda todos os passos"], "Corrigir: muda <b>só esse passo</b>."])
  ];
  A.m8.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: a placa quadrada", icone: "🐢",
      enunciado: "<p>Faça a tartaruga passar por <b>todos os pontos ⚪</b> e terminar na estrela: o rastro vira um quadrado.</p>",
      grade: ["Ro", "*o"], solucao: passos("R D L"),
      dicas: ["➡️, ⬇️ e ⬅️."],
      explicacao: "➡️ ⬇️ ⬅️: o rastro passou por todos os pontos e terminou na estrela, logo abaixo do começo." },
    VIDA(["Um quadrado tem…", ["4 lados iguais", "3 lados"], "O <b>quadrado</b> tem 4 lados iguais."],
      ["O caminho da tartaruga deixa um…", ["Rastro", "Bug"], "O <b>rastro</b> vira desenho."])
  ];
})();

/* 💡 O porquê de cada frase do Fechamento (✔/✘). */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim-trilha"]; if (!A) return;
  const PORQUE = {
    m1: ["Passos, ordem e um objetivo: é um algoritmo.", "Ele só faz o que está escrito.", "Diz quanto e o quê."],
    m2: ["Um termina, o outro começa.", "Calçar o tênis antes da meia não dá certo!", "Duas casas: duas setas."],
    m3: ["O número diz quantas vezes.", "Três setas iguais viram um repita.", "Infinito quer dizer sem fim."],
    m4: ["Sim leva para um lado; não, para o outro.", "A resposta não é sim ou não.", "Verdadeira: faz o então. Falsa: faz o senão."],
    m5: ["São o que entra na receita.", "O resultado sai no fim.", "É o que se faz com os ingredientes."],
    m6: ["Partes pequenas são mais fáceis.", "“Sub” quer dizer: uma parte menor.", "Dividido, fica mais fácil."],
    m7: ["O passo errado atrapalha o resultado.", "Primeiro acha, depois corrige.", "Mudando tudo, você não sabe o que resolveu."],
    m8: ["Por onde ela passa, fica a linha.", "Os 4 têm o mesmo tamanho.", "4 lados iguais é o quadrado."] };
  Object.keys(PORQUE).forEach(m => A[m].vf.forEach((q, i) => { if (!q.why && PORQUE[m][i]) q.why = PORQUE[m][i]; }));
})();

/* ---------- ✨ Melhorias do 2º bimestre (27/12/2026, aprovadas pelo professor): enunciado e dica em toda tarefa da Trilha. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-2bim-trilha"]; if (!A) return;

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. As palavras estão no 💡 Para começar.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

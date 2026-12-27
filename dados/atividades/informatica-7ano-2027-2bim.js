/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 7º ano — 2º bimestre de 2027 (Grafos e projetos)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF07CO03, EF07CO04.
   Padrão (19/11/2026): nada de "escreva uma frase"; formatos sempre alternados; correção automática;
   respostas sempre escritas na apostila.
   ============================================================ */
(function () {
  // Grafos usados na apostila (x, y no quadro 520 × 360)
  const BAIRRO_M1 = {
    vertices: [{ id: "E", rot: "Escola", x: 80, y: 260 }, { id: "P", rot: "Praça", x: 260, y: 80 }, { id: "M", rot: "Mercado", x: 440, y: 260 }],
    arestas: [["E", "P", 5], ["P", "M", 4], ["E", "M", 12]]
  };
  const BAIRRO = {
    vertices: [{ id: "C", rot: "Casa", x: 70, y: 180 }, { id: "Pa", rot: "Padaria", x: 260, y: 60 }, { id: "Pr", rot: "Praça", x: 260, y: 300 }, { id: "E", rot: "Escola", x: 450, y: 180 }],
    arestas: [["C", "Pa", 3], ["Pa", "E", 2], ["C", "Pr", 4], ["Pr", "E", 4], ["C", "E", 9]]
  };
  const BAIRRO_FECHADO = { vertices: BAIRRO.vertices, arestas: BAIRRO.arestas.filter(e => !(e[0] === "Pa" && e[1] === "E")) };
  const CIDADE = {
    vertices: [{ id: "M", rot: "Mercado", x: 60, y: 190 }, { id: "B", rot: "Banco", x: 200, y: 60 }, { id: "F", rot: "Farmácia", x: 220, y: 320 },
      { id: "I", rot: "Igreja", x: 360, y: 60 }, { id: "Po", rot: "Posto", x: 370, y: 300 }, { id: "H", rot: "Hospital", x: 480, y: 180 }],
    arestas: [["M", "B", 3], ["M", "F", 6], ["B", "F", 2], ["B", "I", 4], ["F", "Po", 3], ["I", "H", 3], ["Po", "H", 2], ["F", "H", 7]]
  };
  const ESCOLA = {
    vertices: [{ id: "Po", rot: "Portão", x: 60, y: 180 }, { id: "Pt", rot: "Pátio", x: 230, y: 180 }, { id: "Ca", rot: "Cantina", x: 230, y: 330 },
      { id: "In", rot: "Sala de Informática", x: 420, y: 70 }, { id: "Bi", rot: "Biblioteca", x: 420, y: 290 }],
    arestas: [["Po", "Pt", 1], ["Pt", "Ca", 1], ["Pt", "In", 2], ["Pt", "Bi", 2], ["In", "Bi", 1]]
  };
  const ESCOLA_FECHADA = { vertices: ESCOLA.vertices, arestas: ESCOLA.arestas.filter(e => !(e[0] === "Pt" && e[1] === "In")) };
  const AMIGOS = {
    vertices: [{ id: "A", rot: "Ana", x: 200, y: 170 }, { id: "B", rot: "Bia", x: 70, y: 60 }, { id: "C", rot: "Caio", x: 70, y: 290 },
      { id: "D", rot: "Davi", x: 350, y: 170 }, { id: "E", rot: "Eva", x: 470, y: 290 }],
    arestas: [["A", "B", 1], ["A", "C", 1], ["A", "D", 1], ["B", "C", 1], ["D", "E", 1]]
  };
  const CURIO = {
    vertices: [{ id: "Es", rot: "Escola", x: 60, y: 180 }, { id: "Pr", rot: "Praça", x: 230, y: 60 }, { id: "Ig", rot: "Igreja", x: 440, y: 60 },
      { id: "Fe", rot: "Mercado", x: 230, y: 300 }, { id: "Ro", rot: "Rodoviária", x: 450, y: 300 }],
    arestas: [["Es", "Pr", 6], ["Pr", "Ig", 2], ["Pr", "Fe", 4], ["Es", "Fe", 9], ["Fe", "Ro", 5], ["Ig", "Ro", 8]]
  };
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });

PORTAL.registrarAtividades("informatica-7ano-2027-2bim", {

  /* ============ MISSÃO 1 — Grafos: pontos e ligações ============ */
  m1: {
    pratica: [
      Object.assign({ tipo: "grafo_montar", titulo: "Monte o grafo do bairro",
        robo: BIT("🔗 Outro grafo: Sala – Pátio (2) · Pátio – Cantina (1)", [["Linha 1 da tabela: clico em <b>Sala</b> e depois em <b>Pátio</b>.", "Sala – Pátio ✔"], ["Linha 2: clico em <b>Pátio</b> e depois em <b>Cantina</b>.", "Pátio – Cantina ✔", true]]),
        enunciado: "<p>Clique num lugar e depois no lugar ligado a ele, seguindo a tabela de arestas. Cada ligação vira uma <strong>aresta</strong>.</p>",
        descricao: "Grafo do bairro com Escola, Praça e Mercado",
        explicacao: "3 vértices (Escola, Praça, Mercado) e 3 arestas: Escola–Praça (5), Praça–Mercado (4) e Escola–Mercado (12)." }, BAIRRO_M1)
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada parte do grafo e o que ela é no mapa",
        pares: [{ a: "Vértice", b: "Um lugar: a escola, a praça" }, { a: "Aresta", b: "A rua que liga dois lugares" }, { a: "Peso", b: "O número da aresta: 5 minutos" }, { a: "Grau", b: "Quantas arestas chegam a um vértice" }],
        explicacao: "Vértice = ponto; aresta = linha; peso = número da aresta; grau = quantas arestas chegam ao vértice." },
      { tipo: "tabela", titulo: "Qual é o grau de cada lugar?",
        enunciado: "<p>Use o grafo do bairro: <strong>Casa – Padaria</strong>, <strong>Padaria – Escola</strong>, <strong>Casa – Praça</strong>, <strong>Praça – Escola</strong> e <strong>Casa – Escola</strong>. Conte quantas arestas chegam a cada lugar.</p>",
        colunas: ["Lugar", "Grau"],
        linhas: [["Casa", { op: ["1", "2", "3"], r: "3" }], ["Padaria", { op: ["1", "2", "3"], r: "2" }], ["Praça", { op: ["1", "2", "3"], r: "2" }], ["Escola", { op: ["1", "2", "3"], r: "3" }]],
        explicacao: "Casa e Escola têm 3 arestas cada; Padaria e Praça têm 2." },
      { tipo: "memoria", titulo: "Jogo da memória do grafo",
        pares: [{ a: "Grafo", b: "Pontos ligados por linhas" }, { a: "Nó", b: "Outro nome do vértice" }, { a: "Vizinho", b: "Vértice ligado direto a outro" }, { a: "Euler", b: "Estudou as 7 pontes de Königsberg" }],
        explicacao: "Grafo = pontos e linhas · nó = vértice · vizinho = ligado direto · Euler e as pontes, em 1736." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Pelas pistas: qual é o grau de cada lugar da escola?",
        enunciado: `<p>Leia as pistas e conte quantas arestas chegam a cada lugar:</p><ul>
          <li>Do <strong>Portão</strong> só se chega ao <strong>Pátio</strong>: 1 minuto.</li>
          <li>Do <strong>Pátio</strong> se vai à <strong>Cantina</strong> (1), à <strong>Sala de Informática</strong> (2) e à <strong>Biblioteca</strong> (2).</li>
          <li>A <strong>Sala de Informática</strong> e a <strong>Biblioteca</strong> são vizinhas: 1 minuto.</li></ul>`,
        colunas: ["Lugar", "Grau"],
        linhas: [["Portão", { op: ["1", "2", "4"], r: "1" }], ["Pátio", { op: ["1", "2", "4"], r: "4" }], ["Cantina", { op: ["1", "2", "4"], r: "1" }], ["Sala de Informática", { op: ["1", "2", "4"], r: "2" }], ["Biblioteca", { op: ["1", "2", "4"], r: "2" }]],
        dicas: ["Cada ligação entre dois lugares é uma aresta. São 5 arestas ao todo.", "Conte com quantos lugares cada um se liga."],
        explicacao: "Portão 1 (Pátio); Pátio 4 (Portão, Cantina, Informática, Biblioteca); Cantina 1; Sala de Informática 2 (Pátio, Biblioteca); Biblioteca 2 (Pátio, Informática)." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do grafo",
        palavras: ["GRAFO", "VERTICE", "ARESTA", "PESO", "GRAU"],
        pistas: ["Pontos ligados por linhas", "Cada ponto do grafo (sem acento)", "A linha que liga dois pontos", "O número escrito na linha", "Quantas linhas chegam a um ponto"], tam: 10,
        explicacao: "Grafo, vértice, aresta, peso e grau: as palavras da Missão 1." }
    ],
    vf: [
      { v: true, why: "É a definição de grafo." },
      { v: false, corrigir: { trecho: "só pode ser a distância em metros", opcoes: ["só pode ser a distância em metros", "pode ser distância, tempo ou preço", "é sempre o nome da rua"], certo: "pode ser distância, tempo ou preço" }, why: "Pode ser minutos, metros ou reais." },
      { v: true, why: "É a definição de grau." },
      { v: false, corrigir: { trecho: "as ruas são os vértices", opcoes: ["as ruas são os vértices", "as ruas são as arestas", "os lugares são as arestas"], certo: "as ruas são as arestas" }, why: "Os lugares são vértices; as ruas, arestas." },
      { v: true, why: "Em 1736, Euler estudou as 7 pontes, que ligavam 4 pedaços de terra (2 margens e 2 ilhas): foi o começo dos grafos." }
    ]
  },

  /* ============ MISSÃO 2 — O caminho mais curto ============ */
  m2: {
    pratica: [
      Object.assign({ tipo: "grafo", titulo: "Trace o caminho mais curto da Casa até a Escola", de: "C", para: "E", unidade: "minutos",
        robo: BIT("🗺️ Outro grafo: Casa —4— Banca —1— Igreja e Casa —7— Igreja", [["Pela Banca: 4 + 1 = <b>5</b>.", "Casa → Banca → Igreja = 5"], ["Pela rua direta: <b>7</b>.", "Casa → Igreja = 7"], ["O mais curto é o de <b>menor soma</b>: pela Banca!", "menor soma = 5 ✔", true]]),
        enunciado: "<p>Clique nos lugares, começando pela <strong>Casa</strong>, até chegar à <strong>Escola</strong>. Some os pesos e escolha o caminho de <strong>menor soma</strong>.</p>",
        descricao: "Grafo do bairro com Casa, Padaria, Praça e Escola",
        explicacao: "Casa → Padaria → Escola = 3 + 2 = 5 minutos (a rua direta leva 9)." }, BAIRRO)
    ],
    basico: [
      { tipo: "tabela", titulo: "Some os pesos de cada caminho",
        enunciado: "<p>Grafo do bairro: Casa–Padaria (3), Padaria–Escola (2), Casa–Praça (4), Praça–Escola (4), Casa–Escola (9).</p>",
        colunas: ["Caminho", "Total"],
        linhas: [["Casa → Escola (rua direta)", { op: ["5 minutos", "8 minutos", "9 minutos"], r: "9 minutos" }], ["Casa → Padaria → Escola", { op: ["5 minutos", "8 minutos", "9 minutos"], r: "5 minutos" }], ["Casa → Praça → Escola", { op: ["5 minutos", "8 minutos", "9 minutos"], r: "8 minutos" }]],
        explicacao: "9, 3 + 2 = 5 e 4 + 4 = 8. O mais curto é o de 5 minutos." },
      { tipo: "ordenar", titulo: "Coloque em ordem: como achar o caminho mais curto",
        itens: ["Listar todos os caminhos possíveis", "Somar os pesos de cada caminho", "Escolher o caminho de menor total"],
        explicacao: "Listar, somar e escolher o menor total." },
      { tipo: "escolha", titulo: "Pense no caminho",
        perguntas: [
          { p: "O caminho com menos paradas é sempre o mais curto?", opcoes: ["Não: vale a menor soma dos pesos", "Sim: menos paradas é menos tempo", "Sim, se a rua direta existir"], certo: 0, why: "A rua direta tem uma aresta só e leva 9 minutos." },
          { p: "Quem criou, em 1956, um algoritmo rápido para achar o caminho mais curto?", opcoes: ["Edsger Dijkstra", "Leonhard Euler", "al-Khwarizmi"], certo: 0, why: "Dijkstra, um cientista holandês." },
          { p: "Uma rua foi interditada. O que pode acontecer?", opcoes: ["O caminho mais curto pode mudar", "O caminho mais curto nunca muda", "O grafo inteiro deixa de valer"], certo: 0, why: "Sem aquela aresta, outro caminho pode virar o mais curto." }],
        explicacao: "Mais curto = menor soma; Dijkstra criou o algoritmo; ruas interditadas mudam a rota." }
    ],
    desafio: [
      Object.assign({ tipo: "grafo", titulo: "🟡 O caminho mais curto do Mercado até o Hospital", de: "M", para: "H", unidade: "minutos",
        enunciado: "<p>Agora a cidade é maior. Teste os caminhos e trace o de <strong>menor soma</strong>.</p>",
        descricao: "Grafo da cidade com Mercado, Banco, Farmácia, Igreja, Posto e Hospital",
        dicas: ["Compare: pelo Banco e pela Igreja; pelo Banco, Farmácia e Posto; pela Farmácia direto ao Hospital."],
        explicacao: "Mercado → Banco → Farmácia → Posto → Hospital = 3 + 2 + 3 + 2 = 10 minutos, empatado com Mercado → Banco → Igreja → Hospital = 3 + 4 + 3 = 10. Os dois são os mais curtos." }, CIDADE)
    ],
    turbo: [
      Object.assign({ tipo: "grafo", titulo: "🔴 A rua Padaria–Escola foi interditada!", de: "C", para: "E", unidade: "minutos",
        enunciado: "<p>A aresta <strong>Padaria – Escola</strong> está fechada para obras. Qual é o novo caminho mais curto da Casa até a Escola?</p>",
        descricao: "Grafo do bairro sem a aresta Padaria–Escola",
        explicacao: "Casa → Praça → Escola = 4 + 4 = 8 minutos. É isso que o aplicativo de mapa faz quando há um bloqueio." }, BAIRRO_FECHADO)
    ],
    vf: [
      { v: true, why: "Somar os pesos dá o total do caminho." },
      { v: false, corrigir: { trecho: "O caminho com menos paradas é sempre o mais curto", opcoes: ["O caminho com menos paradas é sempre o mais curto", "O caminho de menor soma dos pesos é o mais curto", "O caminho com mais ruas é sempre o mais curto"], certo: "O caminho de menor soma dos pesos é o mais curto" }, why: "A rua direta tem menos paradas e leva mais tempo." },
      { v: true, why: "3 + 2 = 5." },
      { v: true, why: "Sem a aresta, outro caminho pode ficar mais curto." },
      { v: true, why: "Foi criado por Dijkstra em 1956." }
    ]
  },

  /* ============ MISSÃO 3 — Grafos de amizades ============ */
  m3: {
    pratica: [
      Object.assign({ tipo: "grafo_montar", titulo: "Monte o grafo de amizades da turma", semPeso: true,
        enunciado: "<p>Cada pessoa é um vértice. Clique em duas pessoas para ligar uma amizade, seguindo a tabela.</p>",
        descricao: "Grafo de amizades com Ana, Bia, Caio, Davi e Eva",
        okMsg: "Rede de amizades montada! 🤝",
        explicacao: "Amizades: Ana–Bia, Ana–Caio, Ana–Davi, Bia–Caio e Davi–Eva." }, AMIGOS)
    ],
    basico: [
      { tipo: "tabela", titulo: "Quantos amigos cada um tem?",
        enunciado: "<p>O <strong>grau</strong> é o número de amizades de cada pessoa. Amizades: <strong>Ana–Bia · Ana–Caio · Ana–Davi · Bia–Caio · Davi–Eva</strong>.</p>",
        colunas: ["Pessoa", "Grau"],
        linhas: [["Ana", { op: ["1", "2", "3"], r: "3" }], ["Bia", { op: ["1", "2", "3"], r: "2" }], ["Davi", { op: ["1", "2", "3"], r: "2" }], ["Eva", { op: ["1", "2", "3"], r: "1" }]],
        explicacao: "Ana 3, Bia 2, Davi 2, Eva 1. Quem tem mais conexões é a Ana." },
      { tipo: "sinais", titulo: "Quem é amigo em comum da Ana e da Eva?",
        enunciado: "<p>Marque a pessoa que é amiga <strong>das duas</strong> ao mesmo tempo.</p>",
        opcoes: [{ t: "Davi", certo: true }, { t: "Bia", certo: false }, { t: "Caio", certo: false }],
        explicacao: "O Davi é amigo da Ana e da Eva. Por isso, a Eva e a Ana estão a 2 passos." },
      { tipo: "escolha", titulo: "As redes sociais e o grafo",
        perguntas: [
          { p: "Como a rede social sugere “pessoas que você talvez conheça”?", opcoes: ["Procura os amigos dos seus amigos no grafo", "Sorteia qualquer pessoa", "Escolhe quem tem o nome mais bonito"], certo: 0, why: "Amigos de amigos estão a 2 passos no grafo." },
          { p: "A rede sugeriu um desconhecido. O que fazer?", opcoes: ["Só aceitar quem eu conheço de verdade", "Aceitar, porque a rede sugeriu", "Mandar meu endereço"], certo: 0, why: "Sugestão não é garantia de confiança." }],
        explicacao: "A sugestão vem do grafo (amigos de amigos), mas só aceite quem você conhece." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "🟡 A rede sugeriria para a Bia?",
        enunciado: "<p>A rede social sugere os <strong>amigos dos amigos</strong> que ainda <strong>não são</strong> amigos da pessoa. Amizades: Ana–Bia, Ana–Caio, Ana–Davi, Bia–Caio, Davi–Eva.</p>",
        colunaItem: "Pessoa", colunaResp: "Sugere para a Bia?",
        categorias: [{ id: "S", rot: "Sim" }, { id: "N", rot: "Não" }],
        itens: [{ t: "Davi", c: "S", why: "É amigo da Ana, que é amiga da Bia, e ainda não é amigo da Bia." }, { t: "Caio", c: "N", why: "Já é amigo da Bia." },
          { t: "Ana", c: "N", why: "Já é amiga da Bia." }, { t: "Eva", c: "N", why: "Está a 3 passos: não é amiga de nenhum amigo da Bia." }],
        explicacao: "Só o Davi: amigo da Ana (amiga da Bia) e ainda não é amigo dela." }
    ],
    turbo: [
      Object.assign({ tipo: "grafo", titulo: "🔴 Menos passos: da Lara até o Beto", de: "L", para: "Be", semPeso: true,
        enunciado: "<p>Clique nas pessoas, começando pela <strong>Lara</strong>, até o <strong>Beto</strong>, com o <strong>menor número de passos</strong> (amizades).</p>",
        descricao: "Grafo de amizades",
        explicacao: "Lara → Duda → Caco → Beto: 3 passos. Pelo Igor, a Nara e o Iuri seriam 4." }, { vertices: [{ id: "L", rot: "Lara", x: 60, y: 180 }, { id: "I", rot: "Igor", x: 150, y: 60 }, { id: "N", rot: "Nara", x: 270, y: 60 }, { id: "U", rot: "Iuri", x: 390, y: 60 }, { id: "Be", rot: "Beto", x: 480, y: 180 }, { id: "D", rot: "Duda", x: 180, y: 300 }, { id: "Ca", rot: "Caco", x: 350, y: 300 }], arestas: [["L", "I", 1], ["I", "N", 1], ["N", "U", 1], ["U", "Be", 1], ["L", "D", 1], ["D", "Ca", 1], ["Ca", "Be", 1]] })
    ],
    vf: [
      { v: true, why: "Pessoas = vértices; amizades = arestas." },
      { v: false, corrigir: { trecho: "Quem tem o menor grau", opcoes: ["Quem tem o menor grau", "Quem tem o maior grau", "Quem entrou primeiro na rede"], certo: "Quem tem o maior grau" }, why: "Mais arestas = mais amigos." },
      { v: true, why: "Amigos de amigos estão a 2 passos." },
      { v: false, corrigir: { trecho: "essa pessoa é sempre de confiança", opcoes: ["essa pessoa é sempre de confiança", "isso não quer dizer que a pessoa é de confiança", "essa pessoa estuda na minha escola"], certo: "isso não quer dizer que a pessoa é de confiança" }, why: "Sugestão não é garantia." },
      { v: true, why: "O Davi é amigo das duas." }
    ]
  },

  /* ============ MISSÃO 4 — Escolher a estrutura certa ============ */
  m4: {
    pratica: [
      { tipo: "classificar", titulo: "Lista, tabela ou grafo?",
        robo: BIT("🧠 As 3 perguntas", [["Importa a ordem, e cada item tem uma informação só? <b>Lista</b>.", "ordem → lista"], ["Cada item tem várias informações? <b>Tabela</b>.", "várias informações → tabela"], ["Importa quem está ligado a quem? <b>Grafo</b>.", "ligações → grafo", true]]),
        categorias: [{ id: "L", rot: "📝 Lista" }, { id: "T", rot: "🗂️ Tabela" }, { id: "G", rot: "🕸️ Grafo" }],
        itens: [{ t: "As músicas na ordem em que vão tocar", c: "L" }, { t: "A fila da cantina", c: "L" }, { t: "Nome, turma e nota de cada aluno", c: "T" },
          { t: "Os contatos do celular (nome, telefone, foto)", c: "T" }, { t: "As estradas entre as cidades", c: "G" }, { t: "Quem é amigo de quem na turma", c: "G" }],
        explicacao: "Ordem → lista; várias informações por item → tabela; ligações → grafo." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada estrutura e o seu exemplo",
        pares: [{ a: "📝 Lista", b: "A playlist de músicas" }, { a: "🗂️ Tabela", b: "O boletim da turma" }, { a: "🕸️ Grafo", b: "O mapa das ruas" }, { a: "Registro", b: "A ficha de um aluno" }],
        explicacao: "Playlist = lista; boletim = tabela; mapa = grafo; ficha = registro." },
      { tipo: "memoria", titulo: "Jogo da memória das estruturas",
        pares: [{ a: "Estrutura de dados", b: "O jeito de organizar os dados" }, { a: "Registro", b: "Uma linha da tabela" }, { a: "Campo", b: "Cada informação do registro" }, { a: "Lista", b: "Itens em ordem" }],
        explicacao: "Estrutura de dados = jeito de organizar; registro = linha; campo = informação; lista = itens em ordem." },
      { tipo: "escolha", titulo: "Qual estrutura?",
        perguntas: [
          { p: "Para guardar a ordem de chegada dos alunos à aula, uso:", opcoes: ["Uma lista", "Um grafo", "Nenhuma"], certo: 0, why: "A ordem importa e cada item é só um nome." },
          { p: "Na tabela do boletim, “nota” é:", opcoes: ["Um campo", "Um vértice", "Uma aresta"], certo: 0, why: "Campo é cada informação do registro." }],
        explicacao: "Ordem → lista; cada informação da ficha é um campo." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "🟡 O aplicativo da escola: qual estrutura em cada parte?",
        colunaItem: "Parte do aplicativo", colunaResp: "Estrutura",
        categorias: [{ id: "L", rot: "Lista" }, { id: "T", rot: "Tabela" }, { id: "G", rot: "Grafo" }],
        itens: [{ t: "Só o texto dos avisos do dia, um embaixo do outro, do mais novo ao mais antigo", c: "L", why: "Itens em ordem." },
          { t: "A ficha de cada aluno: nome, turma, código", c: "T", why: "Várias informações por aluno." },
          { t: "O mapa dos corredores da escola", c: "G", why: "Importa o que liga a quê." },
          { t: "O horário: dia, aula, turma e sala", c: "T", why: "Várias informações em cada linha." }],
        explicacao: "Avisos = lista; fichas e horário = tabela; corredores = grafo." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: as estruturas de dados",
        texto: "O jeito de organizar os dados se chama **estrutura** de dados. A **lista** guarda itens em ordem. A **tabela** guarda registros, e cada informação do registro é um **campo**. O **grafo** mostra o que está ligado a quê.",
        explicacao: "Estrutura de dados: lista (ordem), tabela (registros e campos) e grafo (ligações)." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "o melhor é um grafo", opcoes: ["o melhor é um grafo", "o melhor é uma tabela", "o melhor é uma lista simples"], certo: "o melhor é uma tabela" }, why: "Várias informações por aluno = tabela." },
      { v: true, why: "As músicas ficam em ordem." },
      { v: true, why: "Linha = registro; colunas = campos." },
      { v: true, why: "Grafo = ligações." }
    ]
  },

  /* ============ MISSÃO 5 — Projeto em equipe: planejar ============ */
  m5: {
    pratica: [
      { tipo: "ordenar", titulo: "As etapas do plano do projeto",
        itens: ["Problema: o que queremos resolver?", "Ideia: como vamos resolver?", "Dados: de que informações precisamos?", "Tarefas: quem faz o quê?", "Prazo: até quando?"],
        explicacao: "Problema, ideia, dados, tarefas e prazo." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada papel e a sua função",
        pares: [{ a: "🧭 Organizador", b: "Cuida do tempo e lembra as tarefas" }, { a: "🔎 Pesquisador", b: "Junta os dados: lugares e tempos" }, { a: "🛠️ Construtor", b: "Monta o grafo no portal" }, { a: "🧪 Testador", b: "Confere se os caminhos estão certos" }],
        explicacao: "Cada papel tem uma função, e todos são importantes." },
      { tipo: "sinais", titulo: "Marque os bons combinados de equipe",
        opcoes: [{ t: "Ouvir todos antes de decidir", certo: true }, { t: "Dividir o trabalho com justiça", certo: true }, { t: "Ajudar quem travou", certo: true },
          { t: "Uma pessoa faz tudo e os outros olham", certo: false }, { t: "Rir da ideia do colega", certo: false }],
        explicacao: "Ouvir, dividir com justiça e ajudar fazem a equipe funcionar." },
      { tipo: "memoria", titulo: "Jogo da memória do projeto",
        pares: [{ a: "Projeto", b: "Trabalho com objetivo, etapas e prazo" }, { a: "Prazo", b: "Tempo limite para terminar" }, { a: "Cronograma", b: "As tarefas com os prazos" }, { a: "Papel", b: "A função de cada pessoa" }],
        explicacao: "Projeto, prazo, cronograma e papel." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Monte o cronograma do projeto",
        enunciado: "<p>Escolha quem cuida de cada tarefa e quando. O projeto tem 2 aulas: hoje (planejar) e a próxima (construir e apresentar).</p>",
        colunas: ["Tarefa", "Quem", "Quando"],
        linhas: [["Juntar os lugares e os tempos", { op: ["Pesquisador", "Testador"], r: "Pesquisador" }, { op: ["Hoje", "Próxima aula"], r: "Hoje" }],
          ["Montar o grafo no portal", { op: ["Construtor", "Organizador"], r: "Construtor" }, { op: ["Hoje", "Próxima aula"], r: "Próxima aula" }],
          ["Conferir os caminhos mais curtos", { op: ["Testador", "Pesquisador"], r: "Testador" }, { op: ["Hoje", "Próxima aula"], r: "Próxima aula" }]],
        explicacao: "Hoje se juntam os dados; na próxima aula se constrói e se testa." }
    ],
    turbo: [
      { tipo: "escolha", titulo: "🔴 Resolva os problemas da equipe",
        perguntas: [
          { p: "Faltam 10 minutos e o grafo não está pronto. O organizador:", opcoes: ["Avisa, e todos ajudam o construtor", "Espera o construtor terminar sozinho", "Muda o projeto para outro mais fácil"], certo: 0, why: "O organizador cuida do tempo." },
          { p: "Duas pessoas querem o mesmo papel. A equipe:", opcoes: ["Conversa e decide junto, ou reveza", "Briga", "Sorteia sem conversar e ninguém aceita"], certo: 0, why: "Decidir juntos é combinado de equipe." },
          { p: "Um colega faltou. A equipe:", opcoes: ["Redivide a tarefa dele", "Para tudo", "Reclama dele para a turma"], certo: 0, why: "O trabalho é de todos." }],
        explicacao: "Equipe boa resolve os problemas conversando e dividindo." }
    ],
    vf: [
      { v: true, why: "O plano vem primeiro." },
      { v: false, corrigir: { trecho: "uma pessoa faz tudo e as outras só olham", opcoes: ["uma pessoa faz tudo e as outras só olham", "cada pessoa tem um papel", "cada um faz o que quiser, sem plano"], certo: "cada pessoa tem um papel" }, why: "O trabalho é dividido." },
      { v: true, why: "É a função do testador." },
      { v: true, why: "É a definição de prazo." },
      { v: true, why: "É um dos combinados." }
    ]
  },

  /* ============ MISSÃO 6 — Projeto em equipe: construir e apresentar ============ */
  m6: {
    pratica: [
      Object.assign({ tipo: "grafo_montar", titulo: "🛠️ Construa o Guia de Rotas da Escola",
        enunciado: "<p>Use os dados do pesquisador (a tabela de arestas) e monte o grafo da escola.</p>",
        descricao: "Guia de Rotas da Escola para montar",
        okMsg: "Versão 1 do guia pronta! Agora é hora de testar. 🧪",
        explicacao: "Portão–Pátio (1), Pátio–Cantina (1), Pátio–Informática (2), Pátio–Biblioteca (2), Informática–Biblioteca (1)." }, ESCOLA)
    ],
    basico: [
      Object.assign({ tipo: "grafo", titulo: "🧪 Teste o guia: do Portão até a Biblioteca", de: "Po", para: "Bi", unidade: "minutos",
        enunciado: "<p>Você é o testador: trace o caminho mais curto do <strong>Portão</strong> até a <strong>Biblioteca</strong>.</p>",
        descricao: "Grafo da escola",
        explicacao: "Portão → Pátio → Biblioteca = 1 + 2 = 3 minutos." }, ESCOLA),
      { tipo: "ordenar", titulo: "O ciclo do projeto",
        itens: ["Construir", "Testar", "Ouvir a opinião de quem usa", "Melhorar e fazer a nova versão"],
        explicacao: "Construir, testar, ouvir e melhorar: cada volta gera uma versão melhor." },
      { tipo: "classificar", titulo: "Construir ou testar?",
        categorias: [{ id: "C", rot: "🛠️ Construir" }, { id: "T", rot: "🧪 Testar" }],
        itens: [{ t: "Ligar as arestas no portal", c: "C" }, { t: "Conferir se o caminho mais curto está certo", c: "T" }, { t: "Escrever os pesos", c: "C" }, { t: "Traçar o caminho do Portão até a Biblioteca para conferir", c: "T" }],
        explicacao: "Construir é montar; testar é conferir se funciona." }
    ],
    desafio: [
      Object.assign({ tipo: "grafo", titulo: "🟡 Versão 2: o corredor Pátio–Informática fechou", de: "Po", para: "In", unidade: "minutos",
        enunciado: "<p>O corredor entre o <strong>Pátio</strong> e a <strong>Sala de Informática</strong> está em obras. Trace o novo caminho mais curto do <strong>Portão</strong> até a <strong>Sala de Informática</strong>.</p>",
        descricao: "Grafo da escola sem o corredor Pátio–Informática",
        explicacao: "Portão → Pátio → Biblioteca → Informática = 1 + 2 + 1 = 4 minutos." }, ESCOLA_FECHADA)
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 Organize a apresentação da equipe",
        itens: ["Qual era o problema", "O que fizemos", "Como usar o guia", "O que aprendemos"],
        explicacao: "Problema, o que fizemos, como usar e o que aprendemos: curto e claro." }
    ],
    vf: [
      { v: true, why: "Construir, testar, ouvir, melhorar." },
      { v: false, corrigir: { trecho: "não é preciso testar", opcoes: ["não é preciso testar", "é preciso testar", "basta entregar sem conferir"], certo: "é preciso testar" }, why: "Testar mostra os erros." },
      { v: true, why: "Cada volta melhora o projeto." },
      { v: true, why: "Atualização = nova versão." },
      { v: true, why: "São as 4 partes da apresentação." }
    ]
  },

  /* ============ MISSÃO 7 — Extra: Mapa de Curionópolis em grafo ============ */
  m7: {
    pratica: [
      Object.assign({ tipo: "grafo_montar", titulo: "Monte o grafo de lugares de Curionópolis",
        enunciado: "<p>Siga a tabela de arestas (tempos inventados para o exercício).</p>",
        descricao: "Grafo com Escola, Praça, Igreja, Mercado e Rodoviária",
        explicacao: "6 arestas: Escola–Praça, Praça–Igreja, Praça–Mercado, Escola–Mercado, Mercado–Rodoviária e Igreja–Rodoviária." }, CURIO)
    ],
    basico: [
      Object.assign({ tipo: "grafo", titulo: "O caminho mais curto da Escola até a Rodoviária", de: "Es", para: "Ro", unidade: "minutos",
        descricao: "Grafo de lugares de Curionópolis",
        explicacao: "Escola → Mercado → Rodoviária = 9 + 5 = 14 minutos (pela Praça e pelo Mercado são 15)." }, CURIO),
      { tipo: "ligar", titulo: "Do mapa para o grafo",
        pares: [{ a: "Cada lugar", b: "Vira um vértice" }, { a: "Cada rua entre dois lugares", b: "Vira uma aresta" }, { a: "O tempo de caminhada", b: "Vira o peso" }],
        explicacao: "Lugar = vértice; rua = aresta; tempo = peso." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 O grau de cada lugar",
        enunciado: "<p>Ruas: <strong>Escola–Praça · Praça–Igreja · Praça–Mercado · Escola–Mercado · Mercado–Rodoviária · Igreja–Rodoviária</strong>. Conte quantas ruas chegam a cada lugar: esse é o grau.</p>",
        colunas: ["Lugar", "Grau"],
        linhas: [["Praça", { op: ["2", "3", "4"], r: "3" }], ["Mercado", { op: ["2", "3", "4"], r: "3" }], ["Igreja", { op: ["2", "3", "4"], r: "2" }], ["Rodoviária", { op: ["2", "3", "4"], r: "2" }]],
        explicacao: "Praça e Mercado têm grau 3 (os mais conectados); Igreja e Rodoviária têm 2." }
    ],
    turbo: [
      { tipo: "tabela", titulo: "🔴 Passeio: Escola → Igreja → Rodoviária",
        enunciado: "<p>O passeio sai da <strong>Escola</strong>, passa pela <strong>Igreja</strong> e termina na <strong>Rodoviária</strong>. Ache o caminho mais curto de cada parte.</p><p>Minutos: <strong>Escola–Praça 6 · Praça–Igreja 2 · Praça–Mercado 4 · Escola–Mercado 9 · Mercado–Rodoviária 5 · Igreja–Rodoviária 8</strong>.</p>",
        colunas: ["Parte", "Minutos"],
        linhas: [["Escola → Igreja (mais curto)", { op: ["8", "15", "17"], r: "8" }], ["Igreja → Rodoviária (mais curto)", { op: ["8", "11", "13"], r: "8" }], ["Total do passeio", { op: ["16", "22", "23"], r: "16" }]],
        explicacao: "Escola → Praça → Igreja = 6 + 2 = 8; Igreja → Rodoviária direto = 8; total 16 minutos." }
    ],
    vf: [
      { v: true, why: "Lugar = vértice." },
      { v: true, why: "O grafo simplifica o mapa." },
      { v: false, corrigir: { trecho: "o mais curto é o de 15 minutos", opcoes: ["o mais curto é o de 15 minutos", "o mais curto é o de 14 minutos", "os dois são iguais"], certo: "o mais curto é o de 14 minutos" }, why: "Escola → Mercado → Rodoviária = 9 + 5 = 14." },
      { v: true, why: "Rua = aresta." },
      { v: true, why: "O peso pode ser tempo." }
    ]
  },

  /* ============ MISSÃO 8 — Extra: Labirintos ============ */
  m8: {
    pratica: [
      { tipo: "robo", titulo: "Leve o robô até a saída do labirinto",
        enunciado: "<p>Cada seta anda uma casa. Se cair num beco sem saída, <strong>volte</strong> e tente outro caminho.</p>",
        grade: ["R..#.", "##.#.", "...#.", ".#...", "...#*"],
        solucao: [["R", 1], ["R", 1], ["D", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["D", 1]],
        dicas: ["Vá até C1 e desça pela coluna C até a linha 4.", "Depois vá para a direita até E4 e desça até a saída."],
        explicacao: "Um caminho certo: ➡️ ➡️ ⬇️ ⬇️ ⬇️ ➡️ ➡️ ⬇️. O corredor que sobe até E1 é um beco sem saída; o da esquerda só dá uma volta maior." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Do labirinto para o grafo",
        pares: [{ a: "Cruzamento", b: "Vértice de grau 3 ou mais" }, { a: "Beco sem saída", b: "Vértice de grau 1" }, { a: "Corredor", b: "Aresta" }, { a: "Entrada e saída", b: "Vértices de começo e de fim" }],
        explicacao: "Cruzamento e beco são vértices; corredor é aresta." },
      { tipo: "escolha", titulo: "Estratégias para sair",
        perguntas: [
          { p: "Cheguei a um beco sem saída. Na estratégia “tentar e voltar”, eu:", opcoes: ["Volto ao último cruzamento e tento outro", "Volto à entrada e começo tudo de novo", "Fico parado até alguém me achar"], certo: 0, why: "É o retrocesso." },
          { p: "Como se chama o “tentar e voltar” em programação?", opcoes: ["Retrocesso", "Cruzamento", "Repetição"], certo: 0, why: "Backtracking, em inglês." },
          { p: "Para que serve marcar o caminho por onde já passei?", opcoes: ["Para não repetir o mesmo corredor", "Para enfeitar", "Para o labirinto sumir"], certo: 0, why: "Assim não se anda em círculos." }],
        explicacao: "Tentar e voltar = retrocesso; marcar o caminho evita repetir." }
    ],
    desafio: [
      { tipo: "robo", titulo: "🟡 O labirinto grande",
        enunciado: "<p>Este tem mais becos sem saída. Planeje antes de clicar!</p>",
        grade: ["R..#..", "#.##.#", "#....#", "##.#.#", "...#..", ".#...*"],
        solucao: [["R", 1], ["D", 1], ["D", 1], ["R", 1], ["R", 1], ["R", 1], ["D", 1], ["D", 1], ["R", 1], ["D", 1]],
        dicas: ["Vá para B1 e desça até B3.", "Siga para a direita até E3, desça pela coluna E e, no fim, vá para a direita até a estrela."],
        explicacao: "Um caminho certo: ➡️ ⬇️ ⬇️ ➡️ ➡️ ➡️ ⬇️ ⬇️ ➡️ ⬇️." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 Os passos do “tentar e voltar”",
        itens: ["Escolher um corredor no cruzamento", "Seguir até o fim do corredor", "Se for beco sem saída, voltar ao último cruzamento", "Tentar um corredor que ainda não foi testado", "Repetir até achar a saída"],
        explicacao: "É o retrocesso (backtracking), usado pelos computadores em labirintos e quebra-cabeças." }
    ],
    vf: [
      { v: true, why: "Cruzamentos e becos = vértices; corredores = arestas." },
      { v: true, why: "Só uma aresta chega ao beco." },
      { v: false, corrigir: { trecho: "desiste do labirinto", opcoes: ["desiste do labirinto", "volta ao último cruzamento", "volta sempre para a entrada"], certo: "volta ao último cruzamento" }, why: "É o retrocesso." },
      { v: true, why: "É o backtracking." },
      { v: true, why: "Corredor = aresta." }
    ]
  },

  /* ============ 🔁 REVISÃO ============ */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ligar", de: "m1", titulo: "M1 · Partes do grafo", pares: [{ a: "Vértice", b: "Ponto" }, { a: "Aresta", b: "Linha" }, { a: "Peso", b: "Número da linha" }], explicacao: "Vértice, aresta e peso." },
      { tipo: "relembre", de: "m2" },
      { tipo: "tabela", de: "m2", titulo: "M2 · Some os caminhos", enunciado: "<p>Loja–Banca (2), Banca–Casa (3), Loja–Casa (6).</p>", colunas: ["Caminho", "Total"],
        linhas: [["Loja → Casa (direto)", { op: ["5", "6"], r: "6" }], ["Loja → Banca → Casa", { op: ["5", "6"], r: "5" }]], explicacao: "2 + 3 = 5 é mais curto que 6." },
      { tipo: "relembre", de: "m3" },
      { tipo: "escolha", de: "m3", titulo: "M3 · Amizades", perguntas: [{ p: "No grafo de amizades, quem tem mais amigos tem:", opcoes: ["O maior grau", "O menor grau"], certo: 0, why: "Cada amigo é uma aresta: mais arestas, maior grau." }], explicacao: "Mais arestas = maior grau." },
      { tipo: "relembre", de: "m4" },
      { tipo: "classificar", de: "m4", titulo: "M4 · Qual estrutura?", categorias: [{ id: "L", rot: "Lista" }, { id: "T", rot: "Tabela" }, { id: "G", rot: "Grafo" }],
        itens: [{ t: "Fila da cantina", c: "L" }, { t: "Boletim", c: "T" }, { t: "Rede de amigos", c: "G" }], explicacao: "Ordem, fichas e ligações." },
      { tipo: "relembre", de: "m5" },
      { tipo: "ordenar", de: "m5", titulo: "M5 · O plano", itens: ["Problema", "Ideia", "Dados", "Tarefas", "Prazo"], explicacao: "As etapas do plano." },
      { tipo: "relembre", de: "m6" },
      { tipo: "sinais", de: "m6", titulo: "M6 · O ciclo do projeto", opcoes: [{ t: "Construir", certo: true }, { t: "Testar", certo: true }, { t: "Melhorar", certo: true }, { t: "Desistir", certo: false }], explicacao: "Construir, testar, ouvir e melhorar." },
      { tipo: "relembre", de: "m7" },
      { tipo: "memoria", de: "m7", titulo: "M7 · Mapa em grafo", pares: [{ a: "Lugar", b: "Vértice" }, { a: "Rua", b: "Aresta" }, { a: "Tempo", b: "Peso" }], explicacao: "Lugar, rua e tempo." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Labirintos", perguntas: [{ p: "O beco sem saída é um vértice de grau:", opcoes: ["1", "3"], certo: 0, why: "Só um corredor chega até ele." }], explicacao: "Só um corredor chega ao beco." }
    ],
    desafio: [
      { tipo: "sim_grafo", de: "m2", titulo: "🟡 Simulado: o caminho mais curto da Farmácia até a Igreja",
        enunciado: "<p>Cada número é o tempo em <b>minutos</b>. Saindo da <b>Farmácia</b>, clique nos lugares até a <b>Igreja</b>, pela <b>menor soma</b>.</p>",
        vertices: { mercado: { nome: "Mercado", ic: "🛒", x: 45, y: 130 }, banco: { nome: "Banco", ic: "🏦", x: 150, y: 40 }, farmacia: { nome: "Farmácia", ic: "💊", x: 150, y: 215 }, igreja: { nome: "Igreja", ic: "⛪", x: 260, y: 40 }, posto: { nome: "Posto", ic: "⛽", x: 260, y: 215 }, hospital: { nome: "Hospital", ic: "🏥", x: 360, y: 130 } },
        arestas: [["mercado", "banco", 3], ["mercado", "farmacia", 6], ["banco", "farmacia", 2], ["banco", "igreja", 4], ["farmacia", "posto", 3], ["igreja", "hospital", 3], ["posto", "hospital", 2], ["farmacia", "hospital", 7]],
        inicio: "farmacia", fim: "igreja", menor: 6, solucao: ["farmacia", "banco", "igreja"], unidade: "min",
        explicacao: "Farmácia → Banco → Igreja = 2 + 4 = 6 minutos." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        palavras: ["GRAFO", "CAMINHO", "LISTA", "PROJETO", "ARESTA"],
        pistas: ["Pontos ligados por linhas", "Sequência de vértices ligados", "Itens em ordem", "Trabalho com objetivo, etapas e prazo", "Linha que liga dois vértices"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-2bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria", "grafo_montar"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Grafos", [{ p: "Num grafo, os pontos se chamam:", opcoes: ["Vértices", "Pesos", "Campos"], certo: 0, why: "Vértices são os pontos; arestas são as linhas." }, { p: "O número escrito na aresta é o:", opcoes: ["Peso", "Grau", "Nó"], certo: 0, why: "Peso: minutos, metros ou reais." }]), pega("m1"),
    Q("m2", "Caminho mais curto", [{ p: "O caminho mais curto é o de:", opcoes: ["Menor soma dos pesos", "Menos paradas", "Mais arestas"], certo: 0, why: "Some os pesos e fique com o menor total." }, { p: "Uma rua interditada pode:", opcoes: ["Mudar o caminho mais curto", "Apagar o grafo", "Não mudar nada nunca"], certo: 0, why: "Sem aquela aresta, outro caminho pode virar o menor." }]), pega("m2"),
    Q("m3", "Amizades", [{ p: "A rede social sugere:", opcoes: ["Amigos dos seus amigos", "Pessoas sorteadas", "Só famosos"], certo: 0, why: "Ela procura no grafo quem está a 2 passos de você." }, { p: "Sugestão de amizade quer dizer que a pessoa é de confiança?", opcoes: ["Não", "Sim, sempre"], certo: 0, why: "A rede só olha as ligações. Aceite quem você conhece." }]), pega("m3"),
    Q("m4", "Estruturas", [{ p: "Nome, turma e nota de cada aluno ficam melhor numa:", opcoes: ["Tabela", "Lista", "Rede de amigos"], certo: 0, why: "Várias informações de cada um: tabela." }, { p: "Quem está ligado a quem fica melhor num:", opcoes: ["Grafo", "Campo", "Prazo"], certo: 0, why: "Ligações entre as coisas: grafo." }]), pega("m4"),
    Q("m5", "Planejar", [{ p: "O primeiro passo do plano é:", opcoes: ["Dizer qual é o problema", "Apresentar para a turma", "Testar o resultado final"], certo: 0, why: "Sem saber o problema, não dá para escolher a ideia." }, { p: "Prazo é:", opcoes: ["O tempo limite para terminar", "Um papel da equipe", "Uma aresta"], certo: 0, why: "É o “até quando?” do plano." }]), pega("m5"),
    Q("m6", "Construir e apresentar", [{ p: "Depois de construir, a equipe:", opcoes: ["Testa", "Desiste", "Apaga tudo"], certo: 0, why: "Testar mostra o que precisa de conserto." }, { p: "Cada volta do ciclo gera:", opcoes: ["Uma versão melhor", "Um bug", "Um labirinto"], certo: 0, why: "Construir, testar, ouvir e melhorar: nasce a nova versão." }]), pega("m6"),
    Q("m7", "Mapa em grafo", [{ p: "No grafo da cidade, cada lugar vira:", opcoes: ["Um vértice", "Uma aresta", "Um peso"], certo: 0, why: "Lugar é ponto; rua é linha." }, { p: "O grafo é um ___ do mapa:", opcoes: ["Modelo", "Bug", "Prazo"], certo: 0, why: "Modelo é um jeito simplificado de mostrar algo real." }]), pega("m7"),
    Q("m8", "Labirintos", [{ p: "Cada corredor do labirinto vira:", opcoes: ["Uma aresta", "Um vértice", "Um campo"], certo: 0, why: "O corredor liga dois pontos: é uma aresta." }, { p: "“Tentar e voltar” em programação é:", opcoes: ["Retrocesso", "Laço", "Registro"], certo: 0, why: "Retroceder é voltar atrás." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 2: 2º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-2bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), okMsg, explicacao: expl });
  const passos = s => s.split(" ").map(x => [x[0], 1]);
  const G = (vs, as) => ({ vertices: vs.map(([id, rot, x, y]) => ({ id, rot, x, y })), arestas: as });
  const ESCOLA = G([["Po", "Portão", 60, 180], ["Pt", "Pátio", 230, 180], ["Ca", "Cantina", 230, 330], ["In", "Sala de Informática", 420, 70], ["Bi", "Biblioteca", 420, 290]],
    [["Po", "Pt", 1], ["Pt", "Ca", 1], ["Pt", "In", 2], ["Pt", "Bi", 2], ["In", "Bi", 1]]);
  const ESCOLA_FECHADA = { vertices: ESCOLA.vertices, arestas: ESCOLA.arestas.filter(e => !(e[0] === "Pt" && e[1] === "In")) };
  const CIDADE = G([["M", "Mercado", 60, 190], ["B", "Banco", 200, 60], ["F", "Farmácia", 220, 320], ["I", "Igreja", 360, 60], ["Po", "Posto", 370, 300], ["H", "Hospital", 480, 180]],
    [["M", "B", 3], ["M", "F", 6], ["B", "F", 2], ["B", "I", 4], ["F", "Po", 3], ["I", "H", 3], ["Po", "H", 2], ["F", "H", 7]]);
  const AMIGOS = G([["A", "Ana", 200, 170], ["B", "Bia", 70, 60], ["C", "Caio", 70, 290], ["D", "Davi", 350, 170], ["E", "Eva", 470, 290]],
    [["A", "B", 1], ["A", "C", 1], ["A", "D", 1], ["B", "C", 1], ["D", "E", 1]]);
  const CURIO = G([["Es", "Escola", 60, 180], ["Pr", "Praça", 230, 60], ["Ig", "Igreja", 440, 60], ["Fe", "Mercado", 230, 300], ["Ro", "Rodoviária", 450, 300]],
    [["Es", "Pr", 6], ["Pr", "Ig", 2], ["Pr", "Fe", 4], ["Es", "Fe", 9], ["Fe", "Ro", 5], ["Ig", "Ro", 8]]);
  const tab = (linhas, un) => `<table class="tab"><tr><th>Aresta</th><th>${un}</th></tr>${linhas.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;

  /* ---------- M1 · grafos ---------- */
  A.m1.gancho = { html: "<p>🚌 O motorista do ônibus escolar tem um mapa com as paradas e as ruas entre elas, todo rabiscado. Ele quer passar o mapa para o computador.</p><p>🤔 Como desenhar esse mapa de um jeito que o computador entenda? E como saber qual parada tem <b>mais ruas</b> chegando?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", "Começou o 2º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉",
    ["Uma <b>sequência de passos, em ordem, para resolver um problema</b> é um…", ["Algoritmo", "Aplicativo", "Wi-Fi"], "É um <b>algoritmo</b>."],
    ["O <b>Wi-Fi</b> é…", ["Uma rede sem fio", "Um cabo de rede", "Um aplicativo de mapa"], "Wi-Fi é a <b>rede sem fio</b>: liga os aparelhos ao roteador, sem cabo."],
    ["No aplicativo de mapa, cada esquina pode ser vista como…", ["Um ponto", "Uma senha", "Uma pasta"], "O computador enxerga o mapa como <b>pontos ligados por linhas</b>: o grafo."])];
  A.m1.aplicar = [
    Object.assign({ tipo: "grafo_montar", titulo: "🛠️ Na vida real: a rede de computadores da sala", semPeso: true,
      enunciado: "<p>Na sala de informática, cada aparelho é um <b>vértice</b> e cada cabo é uma <b>aresta</b>. Todos os aparelhos estão ligados ao <b>Roteador</b>. Clique no Roteador e depois em cada aparelho para ligar.</p>",
      descricao: "Rede da sala: Roteador ligado a 3 computadores e à impressora", okMsg: "Rede montada! 🖧",
      explicacao: "5 vértices e 4 arestas. O Roteador tem grau 4: chegam 4 cabos nele." },
      G([["R", "Roteador", 260, 180], ["P1", "PC 1", 80, 70], ["P2", "PC 2", 80, 290], ["P3", "PC 3", 440, 70], ["Im", "Impressora", 440, 290]],
        [["R", "P1", 1], ["R", "P2", 1], ["R", "P3", 1], ["R", "Im", 1]])),
    VIDA(
      ["Na rede de computadores da escola, cada computador é um…", ["Vértice", "Peso", "Grau"], "Cada computador é um <b>vértice</b>; cada cabo ou sinal é uma aresta."],
      ["No mapa, “5 minutos” escrito na rua entre a escola e a praça é o…", ["Peso", "Vértice", "Grau"], "O número na aresta (distância, tempo ou preço) é o <b>peso</b>."],
      ["A praça liga-se a 3 lugares. Qual é o grau dela?", ["3", "1", "5"], "Grau = quantas arestas chegam ao vértice: <b>3</b>."])
  ];
  mais("m1", "desafio",
    Object.assign({ tipo: "grafo_montar", titulo: "🚏 As paradas do ônibus escolar",
      enunciado: `<p>Monte o grafo das paradas. Os pesos são os minutos de ônibus:</p>${tab([["Escola – Praça", "3"], ["Escola – Mercado", "4"], ["Praça – Mercado", "2"], ["Praça – Rodoviária", "5"], ["Mercado – Rodoviária", "2"]], "Minutos")}`,
      descricao: "Grafo das paradas: Escola, Praça, Mercado e Rodoviária", okMsg: "Mapa do ônibus pronto! 🚌",
      explicacao: "4 vértices e 5 arestas. A Praça e o Mercado têm grau 3; a Escola e a Rodoviária, grau 2." },
      G([["Es", "Escola", 60, 180], ["Pr", "Praça", 260, 60], ["Fe", "Mercado", 260, 300], ["Ro", "Rodoviária", 460, 180]],
        [["Es", "Pr", 3], ["Es", "Fe", 4], ["Pr", "Fe", 2], ["Pr", "Ro", 5], ["Fe", "Ro", 2]])));
  mais("m1", "turbo",
    { tipo: "memoria", titulo: "🧩 Jogo da memória do grafo",
      enunciado: "<p>Vire duas cartas: ache a <b>parte do grafo</b> e o <b>exemplo</b> que combinam.</p>",
      pares: [{ a: "Vértice", b: "A escola, a praça, o mercado" }, { a: "Aresta", b: "A rua que liga a escola à praça" }, { a: "Peso", b: "5 minutos de caminhada" },
        { a: "Grau", b: "Quantas ruas chegam à praça" }, { a: "Grafo", b: "Pontos ligados por linhas" }, { a: "Vizinho", b: "Lugar ligado direto ao outro por uma aresta" }],
      porRodada: 3,
      explicacao: "Vértice = ponto · aresta = ligação · peso = número na aresta · grau = quantas arestas chegam." });

  /* ---------- M2 · caminho mais curto ---------- */
  A.m2.gancho = { html: "<p>🚑 A ambulância precisa chegar ao hospital o mais rápido possível. Existe uma rua que vai <b>direto</b> até lá, mas ela é longa e cheia de buracos.</p><p>🤔 O caminho com <b>menos ruas</b> é sempre o mais rápido? Como o aplicativo de mapa decide?</p>" };
  A.m2.aplicar = [
    { tipo: "sim_grafo", titulo: "🛠️ Na vida real: a ambulância até o hospital",
      enunciado: "<p>Cada número é o tempo em <b>minutos</b>. Saindo de <b>Casa</b>, clique nos lugares, um vizinho por vez, até o <b>Hospital</b>, pela <b>menor soma</b>.</p>",
      vertices: { casa: { nome: "Casa", ic: "🏠", x: 45, y: 120 }, ponte: { nome: "Ponte", ic: "🌉", x: 160, y: 45 }, feira: { nome: "Feira", ic: "🧺", x: 160, y: 195 },
        banco: { nome: "Banco", ic: "🏦", x: 270, y: 45 }, escola: { nome: "Escola", ic: "🏫", x: 270, y: 195 }, hospital: { nome: "Hospital", ic: "🏥", x: 360, y: 120 } },
      arestas: [["casa", "ponte", 4], ["casa", "feira", 2], ["feira", "ponte", 1], ["ponte", "banco", 2], ["feira", "escola", 5], ["banco", "hospital", 3], ["escola", "hospital", 2], ["casa", "hospital", 12]],
      inicio: "casa", fim: "hospital", menor: 8, solucao: ["casa", "feira", "ponte", "banco", "hospital"], unidade: "min",
      dicas: ["A rua direta tem uma aresta só, mas leva 12 minutos.", "Liste os caminhos e some: pela Feira e pela Ponte pode ser mais rápido do que ir direto para a Ponte."],
      explicacao: "Casa → Feira → Ponte → Banco → Hospital = 2 + 1 + 2 + 3 = 8 min. Mais paradas, menor soma. A rua direta leva 12." },
    VIDA(
      ["O caminho mais curto é o de…", ["Menor soma dos pesos", "Menos paradas", "Ruas mais largas"], "O mais curto é o de <b>menor soma</b>, e não o de menos paradas."],
      ["O entregador tem dois caminhos: <b>4 + 5</b> ou <b>2 + 3 + 3</b> minutos. Qual é o mais curto?", ["2 + 3 + 3", "4 + 5", "Os dois são iguais"], "4 + 5 = 9 e 2 + 3 + 3 = <b>8</b>. Mais paradas, menos tempo."],
      ["Apareceu um <b>acidente</b> no caminho do ônibus, e o aplicativo mudou a rota. O que ele fez?", ["Somou os pesos dos outros caminhos", "Sorteou outra rua qualquer", "Aumentou a velocidade do ônibus"], "Sem aquela rua, ele procura de novo a <b>menor soma</b>."])
  ];
  mais("m2", "desafio",
    { tipo: "sim_grafo", titulo: "🚲 A entrega de bicicleta",
      enunciado: "<p>Cada número é o tempo em <b>minutos de bicicleta</b>. Saindo da <b>Loja</b>, chegue à casa do <b>Cliente</b> pela <b>menor soma</b>. Atenção: tem atalho escondido!</p>",
      vertices: { loja: { nome: "Loja", ic: "🏪", x: 45, y: 120 }, igreja: { nome: "Igreja", ic: "⛪", x: 160, y: 45 }, praca: { nome: "Praça", ic: "🌳", x: 160, y: 195 },
        banco: { nome: "Banco", ic: "🏦", x: 270, y: 45 }, posto: { nome: "Posto", ic: "⛽", x: 270, y: 195 }, cliente: { nome: "Cliente", ic: "🏠", x: 360, y: 120 } },
      arestas: [["loja", "igreja", 3], ["loja", "praca", 5], ["igreja", "praca", 1], ["igreja", "banco", 6], ["praca", "posto", 2], ["banco", "cliente", 2], ["posto", "cliente", 4], ["banco", "posto", 1]],
      inicio: "loja", fim: "cliente", menor: 9, solucao: ["loja", "igreja", "praca", "posto", "banco", "cliente"], unidade: "min",
      dicas: ["Do Posto, vale a pena ir ao Banco antes do Cliente?", "Compare: Loja → Praça (5) ou Loja → Igreja → Praça (3 + 1)?"],
      explicacao: "Loja → Igreja → Praça → Posto → Banco → Cliente = 3 + 1 + 2 + 1 + 2 = 9 min. Cinco arestas, e mesmo assim é o mais curto." });
  mais("m2", "turbo",
    Object.assign({ tipo: "grafo", titulo: "🔴 Do Banco até o Posto", de: "B", para: "Po", unidade: "minutos", descricao: "Grafo da cidade" }, CIDADE,
      { enunciado: "<p>Clique nos vértices, começando pelo <b>Banco</b>, até o <b>Posto</b>, pelo caminho mais curto.</p>",
        explicacao: "Banco → Farmácia → Posto = 2 + 3 = 5 minutos. Pela Igreja e pelo Hospital seriam 4 + 3 + 2 = 9." }));

  /* ---------- M3 · grafos de amizades ---------- */
  A.m3.gancho = { html: "<p>📱 A rede social mostrou para a Lara: “Pessoas que você talvez conheça: <b>Eva</b>”. A Lara nunca falou com a Eva!</p><p>🤔 Como a rede social escolheu a Eva? E aceitar qualquer sugestão é seguro?</p>" };
  A.m3.aplicar = [
    msg("🛠️ Na vida real: aceitar ou não a sugestão de amizade?", "📱 Rede social",
      [["S", "✅ Aceito"], ["N", "❌ Não aceito"]],
      "A rede social sugeriu várias pessoas. Pelo combinado de segurança, <b>só aceitar quem eu conheço de verdade</b>. O que você faz?",
      [["O seu primo Caio, que você conhece", "S", "Você conhece de verdade: pode aceitar."], ["“Gamer_Pro_99”, que você nunca viu", "N", "Não conhece: a sugestão não quer dizer que é de confiança."],
        ["A Bia, sua colega de turma", "S", "Conhece de verdade: pode aceitar."], ["Uma pessoa com 30 amigos em comum, mas que você nunca viu", "N", "Amigo em comum não quer dizer que a pessoa é de confiança."]],
      "Rede segura! 🔒", "A sugestão vem do grafo (amigos dos seus amigos), mas isso não quer dizer que a pessoa é de confiança. Só aceite quem você conhece de verdade."),
    VIDA(
      ["Na rede de amigos, quem tem <b>mais conexões</b> é quem tem…", ["O maior grau", "O menor grau", "O nome maior"], "Mais conexões = <b>maior grau</b>."],
      ["A Eva e a Ana não são amigas, mas as duas são amigas do Davi. O Davi é um…", ["Amigo em comum", "Peso", "Rota"], "O Davi é <b>amigo em comum</b>: elas estão a 2 passos de distância."],
      ["O Pedro é amigo do seu amigo Davi, mas você <b>nunca viu</b> o Pedro. A rede vai…", ["Sugerir o Pedro, e eu decido", "Aceitar o Pedro sozinha", "Esconder o Pedro para sempre"], "Amigo do amigo vira sugestão. Quem decide é você: aceite só quem conhece <b>de verdade</b>."])
  ];
  mais("m3", "desafio",
    Object.assign({ tipo: "grafo", titulo: "🟡 Quantos passos do Caio até a Eva?", de: "C", para: "E", semPeso: true, descricao: "Grafo de amizades da turma" }, AMIGOS,
      { enunciado: "<p>Clique nas pessoas, um amigo por vez, do <b>Caio</b> até a <b>Eva</b>, pelo caminho com <b>menos passos</b>.</p>",
        explicacao: "Caio → Ana → Davi → Eva: 3 passos. Pela Bia seriam 4." }));
  mais("m3", "turbo",
    Object.assign({ tipo: "grafo_montar", titulo: "🔴 Monte a rede de amigos do 7º B", semPeso: true,
      enunciado: "<p>Monte o grafo com as amizades da lista. Cada amizade é uma aresta.</p><p>Depois pense: quem tem o maior grau?</p>",
      descricao: "Grafo de amizades: Lia, Rui, Téo, Mel e Gui", okMsg: "Rede montada! 🤝",
      explicacao: "A Mel tem grau 3 (Rui, Téo e Gui): é quem tem mais conexões. O Gui tem grau 1." },
      G([["L", "Lia", 80, 180], ["R", "Rui", 240, 60], ["T", "Téo", 240, 300], ["M", "Mel", 400, 180], ["Gu", "Gui", 470, 300]],
        [["L", "R", 1], ["L", "T", 1], ["R", "M", 1], ["T", "M", 1], ["M", "Gu", 1]])));

  /* ---------- M4 · escolher a estrutura certa ---------- */
  A.m4.gancho = { html: "<p>📒 O Caio anotou os contatos da turma: os nomes numa folha, os telefones em outra e os aniversários numa terceira. Na hora de ligar para a Bia, se perdeu todo.</p><p>🤔 Qual seria o jeito certo de guardar esses dados? Uma lista, uma tabela ou um grafo?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: qual estrutura usar?", "🧠 O programador escolhe",
      [["L", "📝 Lista"], ["T", "🗂️ Tabela"], ["G", "🕸️ Grafo"]],
      "Para cada situação, qual estrutura de dados é a melhor? Use as três perguntas do 💡 Para começar.",
      [["A fila de músicas da festa, uma depois da outra", "L", "A ordem importa e cada item tem uma informação só."],
        ["O boletim: cada aluno com nome, nota e faltas", "T", "Cada item tem várias informações: tabela."],
        ["As ruas que ligam os bairros da cidade", "G", "O importante é o que está ligado a quê: grafo."],
        ["A agenda de contatos: nome, telefone e aniversário", "T", "Várias informações de cada contato: tabela."],
        ["A lista de compras do mercado", "L", "Itens em sequência, uma informação cada."]],
      "Programador esperto! 🧠", "Lista: sequência com uma informação. Tabela: várias informações por item. Grafo: ligações."),
    VIDA(
      ["A playlist de músicas é uma…", ["Lista", "Tabela", "Grafo"], "Uma música depois da outra: <b>lista</b>."],
      ["A agenda de contatos do celular é uma…", ["Tabela", "Lista", "Grafo"], "Cada contato tem nome, telefone e foto: <b>tabela</b>."],
      ["O aplicativo de mapa guarda as ruas num…", ["Grafo", "Lista de compras", "Boletim"], "Ruas ligando lugares: <b>grafo</b>."])
  ];
  mais("m4", "desafio",
    { tipo: "memoria", titulo: "🧩 Jogo da memória das estruturas",
      enunciado: "<p>Vire duas cartas: ache a <b>estrutura</b> e o <b>exemplo</b> que combinam.</p>",
      pares: [{ a: "📝 Lista", b: "Fila da cantina" }, { a: "🗂️ Tabela", b: "Boletim: aluno, nota e faltas" }, { a: "🕸️ Grafo", b: "Rede de amigos" },
        { a: "Registro", b: "A ficha (linha) de uma coisa na tabela" }, { a: "Campo", b: "Cada coluna da ficha: nome, nota…" }, { a: "Estrutura de dados", b: "O jeito de organizar os dados" }],
      porRodada: 3,
      explicacao: "Escolher a estrutura certa deixa o programa simples." });
  mais("m4", "turbo",
    msg("🔴 Mais difícil: qual estrutura?", "🧠 O programador escolhe", [["L", "📝 Lista"], ["T", "🗂️ Tabela"], ["G", "🕸️ Grafo"]],
      "Agora as situações são mais escondidas. Pense nas três perguntas.",
      [["Quais bairros têm ponte entre si", "G", "O que importa é o que está ligado a quê."], ["Os números das senhas da lanchonete, na ordem em que foram chamados", "L", "A ordem importa e cada senha é uma informação só."],
        ["Os dados dos alunos do passeio: nome, turma e telefone do responsável", "T", "Várias informações por aluno."], ["As paradas de ônibus e os trechos que ligam uma à outra", "G", "Paradas ligadas por trechos."],
        ["A ordem de chegada da corrida", "L", "Sequência de nomes."]],
      "Mandou bem! 🧠", "Pense: importa a ordem? Tem várias informações? Importa o que está ligado?"));

  /* ---------- M5 · projeto: planejar ---------- */
  A.m5.gancho = { html: "<p>🗺️ Um aluno novo chegou à escola e passou o recreio inteiro procurando a Sala de Informática. Chegou atrasado e com vergonha.</p><p>🤔 Como a turma poderia ajudar todo aluno novo? E por onde começa um projeto, para não virar bagunça?</p>" };
  A.m5.aplicar = [
    { tipo: "rota", titulo: "🛠️ Na vida real: planejar a horta da escola",
      enunciado: "<p>A turma quer fazer uma horta, mas as plantas sempre morrem porque ninguém rega. Coloque as etapas do plano <b>na ordem</b>.</p>",
      etapas: [{ ic: "❓", t: "Problema: as plantas morrem sem água" }, { ic: "💡", t: "Ideia: uma escala de quem rega cada dia" }, { ic: "📊", t: "Dados: quais plantas e quanta água cada uma precisa" },
        { ic: "👥", t: "Tarefas: quem faz o quê" }, { ic: "📅", t: "Prazo: a escala pronta até sexta" }],
      okMsg: "Plano pronto! 🌱",
      explicacao: "Problema → ideia → dados → tarefas → prazo: as 5 etapas de todo projeto." },
    VIDA(
      ["Na equipe, quem <b>junta os dados</b> (lugares e tempos)?", ["🔎 O pesquisador", "🧭 O organizador", "🧪 O testador"], "O <b>pesquisador</b> junta os dados."],
      ["No trabalho de Ciências, ninguém sabe <b>até quando</b> entregar. O que faltou no plano?", ["O prazo", "A ideia", "Os papéis"], "“Até quando?” é o <b>prazo</b>."],
      ["No teatro da escola, a Bia cuida do som e o Léo, das luzes. Isso mostra que a equipe tem…", ["Papéis", "Pesos", "Prazos"], "Cada pessoa com uma função: são os <b>papéis</b>."])
  ];
  mais("m5", "desafio",
    msg("👥 Quem faz o quê na equipe?", "👥 Equipe do Guia de Rotas", [["O", "🧭 Organizador"], ["P", "🔎 Pesquisador"], ["C", "🛠️ Construtor"], ["T", "🧪 Testador"]],
      "Para cada tarefa do projeto, qual papel cuida dela?",
      [["Medir quantos minutos leva do portão à cantina", "P", "Juntar dados é com o pesquisador."], ["Montar o grafo no portal", "C", "Montar é com o construtor."],
        ["Conferir se o caminho mais curto está certo", "T", "Conferir é com o testador."], ["Avisar: “faltam 10 minutos!”", "O", "Cuidar do tempo é com o organizador."]],
      "Equipe afinada! 👥", "Cada papel tem uma função, e todas são importantes."));
  mais("m5", "turbo",
    msg("🤝 Combinado de equipe ou não?", "👥 Equipe", [["S", "👍 É combinado"], ["N", "👎 Não é combinado"]],
      "Leia cada atitude. Ela segue os combinados de equipe?",
      [["O Rui terminou a parte dele e foi ajudar a Mel.", "S", "Ajudar o colega é combinado."], ["O Gui mudou o grafo todo sem avisar ninguém.", "N", "A equipe decide junto."],
        ["A equipe ouviu duas ideias e escolheu uma, junto.", "S", "Ouvir todos antes de decidir."], ["A parte mais chata fica sempre com a mesma pessoa.", "N", "O trabalho é dividido com justiça."],
        ["A Lia faltou, e a equipe dividiu a tarefa dela.", "S", "Quando alguém falta, a equipe redivide."]],
      "Equipe nota 10! 🤝", "Ouvir todos, dividir com justiça, ajudar quem travou e decidir juntos."));

  /* ---------- M6 · construir e apresentar ---------- */
  A.m6.gancho = { html: "<p>📲 O jogo preferido do Davi pediu <b>atualização</b> de novo, pela terceira vez no mês!</p><p>🤔 Os criadores do jogo erraram tanto assim? Ou existe um <b>ciclo</b> de construir, testar e melhorar que nunca acaba?</p>" };
  A.m6.aplicar = [
    Object.assign({ tipo: "grafo", titulo: "🛠️ Na vida real: teste o guia da Cantina até a Sala de Informática", de: "Ca", para: "In", unidade: "minutos", descricao: "Grafo do Guia de Rotas da Escola" }, ESCOLA,
      { enunciado: "<p>Você é o testador! Um aluno novo está na <b>Cantina</b> e quer ir à <b>Sala de Informática</b>. Clique nos vértices pelo caminho mais curto.</p>",
        explicacao: "Cantina → Pátio → Sala de Informática = 1 + 2 = 3 minutos. Pela Biblioteca seriam 4." }),
    VIDA(
      ["O aplicativo do celular pediu <b>atualização</b>. O que isso quer dizer?", ["Os criadores melhoraram e saiu uma nova versão", "O celular está com defeito e vai parar", "O aplicativo perdeu todos os meus dados"], "Construir, testar, ouvir e melhorar: a atualização é a <b>nova versão</b>."],
      ["Cada volta do ciclo gera uma nova…", ["Versão", "Rota", "Aresta"], "Cada volta gera uma <b>versão</b> melhor: é por isso que os aplicativos recebem atualizações."],
      ["Na apresentação, a equipe conta primeiro…", ["Qual era o problema", "O que aprendeu", "Como usar"], "1. o problema; 2. o que fizemos; 3. como usar; 4. o que aprendemos."])
  ];
  mais("m6", "desafio",
    { tipo: "rota", titulo: "🔁 O ciclo de melhorar o guia",
      enunciado: "<p>A primeira versão do guia ficou pronta. Coloque o ciclo de melhoria <b>na ordem</b>.</p>",
      etapas: [{ ic: "🛠️", t: "Construir: montar o grafo com os dados" }, { ic: "🧪", t: "Testar: conferir os caminhos mais curtos" }, { ic: "💬", t: "Ouvir: pedir a opinião de quem vai usar" }, { ic: "🔁", t: "Melhorar: corrigir e fazer a versão 2" }],
      okMsg: "Versão 2 a caminho! 🔁",
      explicacao: "Cada volta do ciclo gera uma versão melhor." });
  mais("m6", "turbo",
    Object.assign({ tipo: "grafo", titulo: "🔴 Versão 3: a Quadra entrou no guia", de: "Ca", para: "In", unidade: "minutos", descricao: "Grafo da escola com a Quadra e sem o corredor Pátio–Informática" }, { vertices: [{ id: "Po", rot: "Portão", x: 60, y: 110 }, { id: "Pt", rot: "Pátio", x: 200, y: 110 }, { id: "Ca", rot: "Cantina", x: 200, y: 310 }, { id: "Qu", rot: "Quadra", x: 390, y: 310 }, { id: "In", rot: "Sala de Informática", x: 460, y: 180 }, { id: "Bi", rot: "Biblioteca", x: 350, y: 60 }], arestas: [["Po", "Pt", 1], ["Pt", "Ca", 1], ["Pt", "Bi", 2], ["In", "Bi", 1], ["Ca", "Qu", 1], ["Qu", "In", 2]] },
      { enunciado: "<p>O corredor <b>Pátio–Sala de Informática</b> continua fechado, mas a <b>Quadra</b> entrou no guia, com dois corredores novos. Compare os caminhos: da <b>Cantina</b> até a <b>Sala de Informática</b>, qual é o mais curto?</p>",
        explicacao: "Cantina → Quadra → Sala de Informática = 1 + 2 = 3 minutos. Pelo Pátio e pela Biblioteca seriam 1 + 2 + 1 = 4." }));

  /* ---------- M7 · mapa de Curionópolis ---------- */
  A.m7.gancho = { html: "<p>🧳 Um visitante desceu na rodoviária de Curionópolis e perguntou: “Qual é o caminho mais rápido até o Mercado Municipal?”. Cada pessoa ensinou um caminho diferente!</p><p>🤔 Como transformar a cidade num grafo para responder sem dúvida?</p>" };
  A.m7.aplicar = [
    Object.assign({ tipo: "grafo", titulo: "🛠️ Na vida real: da Igreja até o Mercado", de: "Ig", para: "Fe", unidade: "minutos", descricao: "Grafo de lugares de Curionópolis (tempos inventados)" }, CURIO,
      { enunciado: "<p>Depois da missa, a família quer ir ao <b>Mercado</b>. Começando pela <b>Igreja</b>, clique nos vértices pelo caminho mais curto. (Os tempos são inventados para o exercício.)</p>",
        explicacao: "Igreja → Praça → Mercado = 2 + 4 = 6 minutos. Pela Rodoviária seriam 8 + 5 = 13." }),
    VIDA(
      ["Para montar o grafo de um lugar, o primeiro passo é…", ["Escolher os lugares (os vértices)", "Medir os tempos (os pesos)", "Achar o caminho mais curto"], "1. escolher os lugares; 2. ver o que liga; 3. medir; 4. usar."],
      ["Uma visitante pergunta como chegar à escola. Que <b>ponto de referência</b> ajuda mais?", ["A igreja da praça", "Um carro estacionado", "Um cachorro na calçada"], "Ponto de referência é um lugar conhecido, que <b>não sai do lugar</b>."],
      ["O mototáxi escolhe o caminho mais rápido. Ele procura o caminho de…", ["Menor soma", "Mais ruas", "Menos curvas"], "O mais rápido é o de <b>menor soma</b>."])
  ];
  mais("m7", "desafio",
    Object.assign({ tipo: "grafo_montar", titulo: "🏘️ Monte o grafo da Vila Esperança",
      enunciado: `<p>A Vila Esperança é um lugar inventado. Monte o grafo com os tempos de caminhada:</p>${tab([["Posto – Escola", "3"], ["Escola – Mercado", "4"], ["Posto – Praça", "6"], ["Praça – Mercado", "2"], ["Escola – Praça", "5"]], "Minutos")}`,
      descricao: "Grafo da Vila Esperança: Posto, Escola, Mercado e Praça", okMsg: "Vila no mapa! 🏘️",
      explicacao: "4 vértices e 5 arestas. Escola e Praça têm grau 3." },
      G([["Po", "Posto", 60, 180], ["Es", "Escola", 260, 60], ["Pr", "Praça", 260, 300], ["Me", "Mercado", 460, 180]],
        [["Po", "Es", 3], ["Es", "Me", 4], ["Po", "Pr", 6], ["Pr", "Me", 2], ["Es", "Pr", 5]])));
  mais("m7", "turbo",
    { tipo: "sim_grafo", titulo: "🛺 O mototáxi na Vila Esperança",
      enunciado: "<p>O mototáxi está no <b>Posto</b> e o passageiro quer ir ao <b>Mercado</b>. Cada número é o tempo em minutos. Escolha a <b>menor soma</b>.</p>",
      vertices: { posto: { nome: "Posto", ic: "⛽", x: 45, y: 120 }, escola: { nome: "Escola", ic: "🏫", x: 200, y: 45 }, praca: { nome: "Praça", ic: "🌳", x: 200, y: 195 }, mercado: { nome: "Mercado", ic: "🛒", x: 360, y: 120 } },
      arestas: [["posto", "escola", 3], ["escola", "mercado", 4], ["posto", "praca", 6], ["praca", "mercado", 2], ["escola", "praca", 5]],
      inicio: "posto", fim: "mercado", menor: 7, solucao: ["posto", "escola", "mercado"], unidade: "min",
      dicas: ["Some: pela Escola (3 + 4) e pela Praça (6 + 2)."],
      explicacao: "Posto → Escola → Mercado = 3 + 4 = 7 min. Pela Praça seriam 8; pela Escola e pela Praça, 10." });

  /* ---------- M8 · labirintos ---------- */
  A.m8.gancho = { html: "<p>🌽 Na fazenda, fizeram um <b>labirinto de milho</b> para as crianças. O Gui entrou, virou para um lado, virou para o outro… e caiu num beco sem saída três vezes!</p><p>🤔 Existe um jeito esperto de sair de qualquer labirinto? Como os computadores fazem isso?</p>" };
  A.m8.aplicar = [
    { tipo: "robo", titulo: "🛠️ Na vida real: sair do labirinto de milho", icone: "🧒",
      enunciado: "<p>Leve o Gui 🧒 até a saída ⭐ do labirinto de milho. Se cair num beco sem saída, <b>volte</b> até o último cruzamento e tente outro caminho (tentar e voltar).</p>",
      grade: ["R.#..", ".##.#", "....#", "#.#..", "#.#.*"],
      solucao: passos("D D R R R D R D"),
      dicas: ["Desça pela coluna A até a linha 3.", "Na linha 3, vá para a direita até a coluna D, desça até a linha 5 e dê um passo para a direita."],
      explicacao: "Um caminho certo: ⬇️ ⬇️ ➡️ ➡️ ➡️ ⬇️ ➡️ ⬇️. Os outros corredores (como B4–B5 e D1–E1) são becos sem saída." },
    VIDA(
      ["No grafo do labirinto, um <b>beco sem saída</b> é um vértice com grau…", ["1", "3 ou mais", "0"], "Beco sem saída: só uma aresta chega nele, <b>grau 1</b>."],
      ["O robô aspirador ficou preso atrás do sofá. O que o programa dele faz para sair?", ["Volta e tenta outro caminho", "Empurra o sofá até a rua", "Desliga e espera alguém"], "É o <b>tentar e voltar</b> (retrocesso), igual no labirinto."],
      ["“Mão na parede” funciona nos labirintos em que…", ["As paredes estão todas ligadas", "As paredes estão separadas", "Não existe beco sem saída"], "Funciona quando <b>todas as paredes estão ligadas</b>."])
  ];
  mais("m8", "desafio",
    { tipo: "robo", titulo: "🟡 O labirinto do castelo", icone: "🤴",
      enunciado: "<p>Leve o príncipe até a saída ⭐. Este labirinto tem mais de um caminho e vários becos.</p>",
      grade: ["R#....", ".##.#.", ".##...", "....#.", ".#.##.", ".#.#.*"],
      solucao: passos("D D D R R R U R R D D D"),
      dicas: ["Desça pela coluna A até a linha 4 e vá para a direita até D4.", "De D4, suba uma casa e procure a coluna F."],
      explicacao: "Um caminho: ⬇️ ⬇️ ⬇️ ➡️ ➡️ ➡️ ⬆️ ➡️ ➡️ ⬇️ ⬇️ ⬇️. Também dá para ir por cima, pela linha 1, mas é mais comprido: um labirinto pode ter mais de um caminho." });
  mais("m8", "turbo",
    { tipo: "robo", titulo: "🔴 O labirinto da volta comprida", icone: "🐁",
      enunciado: "<p>A saída ⭐ parece pertinho, mas a parede não deixa passar direto! Encontre o caminho, tentando e voltando.</p>",
      grade: ["R.....", "####.#", "*..#..", "#.##.#", "#....#"],
      solucao: passos("R R R R D D D D L L L U U L"),
      dicas: ["O único jeito de descer da linha 1 é pela coluna E.", "Lá embaixo, volte para a esquerda e suba pela coluna B."],
      explicacao: "➡️ ➡️ ➡️ ➡️ ⬇️ ⬇️ ⬇️ ⬇️ ⬅️ ⬅️ ⬅️ ⬆️ ⬆️ ⬅️: às vezes o caminho certo dá uma volta enorme." });
})();

/* ---------- ✨ Melhorias do 2º bimestre (27/12/2026, aprovadas pelo professor): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-7ano-2027-2bim"]; if (!A) return;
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

  /* M1 · grafos */
  bonus("m1", tira("m1", "turbo", 0)); tira("m1", "turbo", 0);   // o caça-palavras virou Bônus; a 2ª memória repetia a do Básico
  poe("m1", "desafio", 1, C("Peso: distância, tempo ou preço?", "O peso da aresta pode ser três coisas. Qual é cada um?", [["D", "Distância", "📏", "metros, quilômetros"], ["T", "Tempo", "⏱️", "minutos, horas"], ["P", "Preço", "💰", "reais"]],
    [["300 metros até a praça", "🚶", "D"], ["15 minutos de ônibus", "🚌", "T"], ["R$ 8,00 a passagem", "🎫", "P"], ["2 horas de viagem", "🧳", "T"], ["12 quilômetros de estrada", "🛣️", "D"], ["R$ 25,00 de mototáxi", "🛵", "P"]], "Metros e quilômetros: distância. Minutos e horas: tempo. Reais: preço. Todos podem ser o peso."));
  A.m1.desafio.push(M("Vértice ou aresta?", "🗺️ Leia o mapa como o computador", [["V", "⚪ Vértice"], ["A", "➖ Aresta"]], "Cada coisa vira um <strong>ponto</strong> ou uma <strong>linha</strong>?", [["A rodoviária", "V", "É um lugar: ponto."], ["A avenida entre a rodoviária e o mercado", "A", "Liga dois lugares: linha."], ["O roteador da escola", "V", "É um aparelho: ponto."], ["O cabo do roteador até a impressora", "A", "Liga dois aparelhos: linha."], ["A amizade da Ana com o Davi", "A", "Liga duas pessoas: linha."], ["O Davi", "V", "É uma pessoa: ponto."]],
    "Lugar, pessoa e aparelho são vértices. O que liga um ao outro é a aresta."));
  A.m1.turbo.push(T("Leia o grafo só pela lista de ligações", "Ligações: <strong>Ana – Bia · Ana – Caio · Ana – Davi · Caio – Davi</strong>. Responda sem desenho (ou desenhe no caderno!).", ["Pergunta", "Resposta"], [["Quantos vértices tem?", ["3", "4", "5"], "4"], ["Quantas arestas tem?", ["3", "4", "5"], "4"], ["Quem tem o maior grau?", ["Ana", "Bia", "Davi"], "Ana"], ["Quem tem grau 1?", ["Ana", "Bia", "Caio"], "Bia"], ["Quem são os vizinhos do Caio?", ["Ana e Davi", "Ana e Bia", "Só a Ana"], "Ana e Davi"]],
    "Vértices são os nomes diferentes. Arestas são os pares da lista.", "4 pessoas, 4 ligações. A Ana aparece 3 vezes (grau 3), a Bia só 1. O Caio aparece com a Ana e com o Davi."),
  M("🕵️ O detetive do grafo: certo ou errado?", "🗺️ Escola – Praça (5) · Praça – Mercado (4) · Escola – Mercado (12)", [["S", "✅ Certo"], ["N", "❌ Errado"]], "Confira cada frase no grafo escrito no alto.", [["O grau da Praça é 2.", "S", "Ela se liga à Escola e ao Mercado."], ["O grafo tem 4 vértices.", "N", "São 3: Escola, Praça e Mercado."], ["A aresta de maior peso é Escola – Mercado.", "S", "12 é o maior número."], ["O Mercado é vizinho da Escola.", "S", "Há uma aresta entre os dois."], ["O peso de Praça – Mercado é 5.", "N", "É 4. O 5 é de Escola – Praça."]],
    "Para conferir um grafo, olhe os nomes (vértices), os pares (arestas) e os números (pesos)."),
  S("O que cabe num grafo? (com as listas do 1º bimestre 🔁)", "Grafo serve quando o importante é <strong>o que está ligado a quê</strong>. Marque os que combinam.", [["As ruas que ligam os bairros", true], ["Quem é amigo de quem na turma", true], ["Os voos entre as cidades", true], ["A lista de compras do mercado", "Os itens não estão ligados: é uma lista."], ["A temperatura de hoje", "É um número só."]], "Procure pares ligados: bairro com bairro, pessoa com pessoa.", "Ruas, amizades e voos ligam duas coisas. A lista de compras é uma lista, e a temperatura é um número."));

  /* M2 · caminho mais curto */
  poe("m2", "desafio", 1, T("Some os caminhos até o clube", "Ruas: <strong>Casa – Feira 5 · Feira – Clube 6 · Casa – Ponte 7 · Ponte – Clube 3 · Casa – Clube 12</strong> (minutos).", ["Caminho", "Total"], [["Casa → Clube (rua direta)", ["10", "11", "12"], "12"], ["Casa → Feira → Clube", ["10", "11", "12"], "11"], ["Casa → Ponte → Clube", ["10", "11", "12"], "10"], ["O mais curto passa…", ["pela Feira", "pela Ponte", "pela rua direta"], "pela Ponte"]],
    "Escreva as contas no caderno: 5 + 6 e 7 + 3.", "Direto: 12. Pela Feira: 5 + 6 = 11. Pela Ponte: 7 + 3 = 10, o mais curto."));
  A.m2.desafio.push(M("🚧 Mudou a cidade: muda o caminho?", "📱 Hoje o melhor é Casa → Ponte → Clube: 10 min", [["S", "🔀 Muda"], ["N", "✋ Fica igual"]], "Use as ruas da tarefa do clube: pela Feira 5 + 6, pela Ponte 7 + 3, direto 12. <strong>Cada frase é um dia diferente</strong>: no dia seguinte, tudo volta ao normal. O melhor caminho muda?", [["A rua Casa – Feira fechou.", "N", "O melhor passa pela Ponte: nada muda."], ["A rua Ponte – Clube fechou.", "S", "Agora o melhor é pela Feira: 11 minutos."], ["A rua direta passou a levar 11 minutos.", "N", "11 ainda é mais que 10."], ["A rua Feira – Clube passou a levar 2 minutos.", "S", "5 + 2 = 7: agora a Feira ganha."]],
    "O caminho só muda se o melhor fechar ou se outro ficar com soma menor."));
  A.m2.turbo.push(O("Por dentro do aplicativo de mapa", "Imagine um aplicativo de mapa <strong>bem simples</strong>, que testa todos os caminhos. O que ele faz, do começo ao fim?", ["Recebe o lugar de saída e o de chegada", "Lista os caminhos possíveis", "Soma os pesos de cada caminho", "Escolhe a menor soma", "Mostra a rota na tela"], "Sem saber de onde e para onde, não dá para começar.", "Entrada (saída e chegada) → processamento (listar, somar, escolher) → saída (a rota na tela). Os de verdade usam ideias de Dijkstra para não testar todos."),
  L("Cada pergunta pede um peso (com a Missão 1 🔁)", "O “melhor caminho” depende do que você quer. Qual peso o aplicativo deve somar?", [["Quero chegar mais rápido", "Minutos"], ["Quero andar menos", "Metros"], ["Quero gastar menos na passagem", "Reais"], ["Quero trocar menos de ônibus", "Número de trocas"]], "O jeito de somar é o mesmo; o que muda é o peso escolhido."));
  bonus("m2", CA("caça-palavras do caminho", 12, [["CAMINHO", "Um vértice depois do outro, ligados"], ["ROTA", "O caminho escolhido"], ["SOMA", "O total dos pesos"], ["DIJKSTRA", "Criou o algoritmo em 1956"], ["INTERDITADA", "Rua fechada"]], "O caminho mais curto é o de menor soma. Rua interditada: procura outra rota, como no algoritmo de Dijkstra."));

  /* M3 · amizades */
  poe("m3", "desafio", 1, T("A turma do futsal", "Amizades: <strong>Nina – Otto · Nina – Pedro · Otto – Pedro · Pedro – Sara · Sara – Tales</strong>.", ["Pergunta", "Resposta"], [["Quem tem mais amigos?", ["Nina", "Pedro", "Sara"], "Pedro"], ["Qual é o grau do Tales?", ["1", "2", "3"], "1"], ["Quem é amigo em comum da Nina e da Sara?", ["Otto", "Pedro", "Tales"], "Pedro"], ["Quantos passos da Nina até o Tales?", ["2", "3", "4"], "3"]],
    "Desenhe os 5 nomes no caderno e ligue os pares.", "O Pedro tem 3 amigos. O Tales só tem a Sara. Nina → Pedro → Sara → Tales: 3 passos."));
  A.m3.desafio.push(M("📏 Qual é a distância entre eles?", "🤝 Ana–Bia · Ana–Caio · Ana–Davi · Bia–Caio · Davi–Eva", [["1", "1 passo"], ["2", "2 passos"], ["3", "3 passos"]], "Conte as amizades do caminho mais curto entre as duas pessoas.", [["Da Ana até a Bia", "1", "São amigas: 1 passo."], ["Da Ana até a Eva", "2", "Ana → Davi → Eva."], ["Da Bia até a Eva", "3", "Bia → Ana → Davi → Eva."], ["Do Caio até o Davi", "2", "Caio → Ana → Davi."], ["Da Bia até o Caio", "1", "São amigos: 1 passo."]],
    "Amigo direto: 1 passo. Amigo de amigo: 2 passos."));
  A.m3.turbo.push(L("Mapa e amizade: o mesmo desenho (com a Missão 1 🔁)", "O grafo serve para lugares e para pessoas. Ligue cada parte.", [["No mapa, o vértice é…", "Um lugar"], ["Na rede de amigos, o vértice é…", "Uma pessoa"], ["No mapa, a aresta é…", "Uma rua"], ["Na rede de amigos, a aresta é…", "Uma amizade"]], "Muda o assunto, não muda a ideia: pontos ligados por linhas."),
  S("🛡️ O que é verdade sobre as sugestões?", "A rede mostrou “pessoas que você talvez conheça”. Marque o que é <strong>verdade</strong>.", [["Ela procura os amigos dos meus amigos", true], ["Pode sugerir alguém que eu nunca vi", true], ["Eu só aceito quem conheço de verdade", true], ["Com 30 amigos em comum, é de confiança", "Amigos em comum não provam nada: o perfil pode ser falso."], ["Com 10 anos já posso ter a minha conta", "A maioria das redes pede 13 anos."]], "A rede conta ligações; ela não conhece as pessoas.", "A rede só olha o grafo. Quem confere se a pessoa é de confiança é você."));
  bonus("m3", ME("memória das amizades", [["Rede social", "Um grande grafo de pessoas"], ["Amigo em comum", "Ligado às duas pessoas"], ["Maior grau", "Quem tem mais amigos"], ["Distância", "Número de passos entre duas pessoas"], ["Sugestão de amizade", "O amigo do meu amigo"], ["Vértice", "Cada pessoa da rede"]], "Na rede de amigos, tudo é grafo: pessoas são vértices, amizades são arestas."));

  /* M4 · estruturas */
  bonus("m4", tira("m4", "desafio", 1)); { const comp = tira("m4", "turbo", 0); A.m4.desafio.push(
    M("Qual das três perguntas decide?", "🧭 As três perguntas do 💡 Para começar", [["1", "1️⃣ Importa a ordem"], ["2", "2️⃣ Cada item tem várias informações"], ["3", "3️⃣ Quem está ligado a quem"]], "Leia a situação e escolha a pergunta que ajuda a decidir.", [["A fila do banco", "1", "Quem chegou antes? Ordem: lista."], ["A ficha de cada cachorro: nome, raça e idade", "2", "Três informações de cada um: tabela."], ["Os cabos entre os computadores", "3", "O que liga a quê: grafo."], ["Os passos de uma receita", "1", "Um passo depois do outro: lista."], ["O catálogo de filmes: título, ano e duração", "2", "Três informações por filme: tabela."], ["Os voos entre as cidades", "3", "Cidade ligada a cidade: grafo."]], "Ordem → lista. Várias informações → tabela. Ligações → grafo."),
    comp, S("⚽ Os campos da ficha do jogador", "Cada jogador é um <strong>registro</strong>. Quais são <strong>campos</strong> da ficha dele?", [["Nome", true], ["Número da camisa", true], ["Posição em que joga", true], ["O time inteiro", "O time é a tabela toda, com uma ficha para cada jogador."], ["A torcida", "Não é informação do jogador."]], "Campo é uma informação daquele jogador.", "Nome, número e posição são campos. O time inteiro é a tabela.")); }
  poe("m4", "turbo", 0, T("Um assunto, três estruturas: o campeonato", "O mesmo campeonato usa as três estruturas. Escolha a melhor para cada parte.", ["O que guardar", "Estrutura"], [["A ordem dos batedores de pênalti", ["lista", "tabela", "grafo"], "lista"], ["Nome, camisa e gols de cada jogador", ["lista", "tabela", "grafo"], "tabela"], ["Quem já jogou contra quem", ["lista", "tabela", "grafo"], "grafo"], ["Dia, hora e times de cada jogo", ["lista", "tabela", "grafo"], "tabela"]],
    "Faça as três perguntas para cada linha.", "Ordem: lista. Várias informações: tabela. Quem com quem: grafo."));
  A.m4.turbo.push(L("Que pergunta cada estrutura responde? (com as Missões 2 e 3 🔁)", "Ligue a estrutura à pergunta que ela responde bem.", [["Lista", "Quem é o próximo da fila?"], ["Tabela", "Qual é a nota da Ana em Matemática?"], ["Grafo com pesos", "Qual é o caminho mais curto?"], ["Grafo de amizades", "Quem tem mais amigos?"]], "Pense primeiro na pergunta: ela mostra qual estrutura usar."));

  /* M5 · planejar */
  poe("m5", "desafio", 1, C("Que parte do plano é esta?", "Dois projetos misturados: <strong>recreio limpo</strong> e <strong>guia da escola</strong>. Separe as partes do plano.", [["P", "Problema", "❓", "o que resolver"], ["I", "Ideia", "💡", "como resolver"], ["D", "Dados", "📊", "o que preciso saber"], ["Z", "Prazo", "📅", "até quando"]],
    [["O pátio fica sujo depois do recreio", "🗑️", "P"], ["Pôr lixeiras coloridas", "♻️", "I"], ["Quantos sacos de lixo saem por dia", "🧮", "D"], ["Até a última sexta do mês", "📆", "Z"], ["Os alunos novos se perdem", "😕", "P"], ["Fazer um guia em forma de grafo", "🕸️", "I"], ["Os minutos entre os lugares", "⏱️", "D"], ["Entregar na próxima aula", "⏰", "Z"]], "Problema é o que incomoda; ideia é o que vamos fazer; dados são informações; prazo é a data."));
  A.m5.desafio.push(S("O que falta neste plano?", "“Vamos fazer um jornal da turma. A Bia escreve, o Léo tira as fotos e a Ana confere.” Marque o que <strong>ainda falta</strong> decidir.", [["Até quando fica pronto", true], ["Quais notícias vão entrar", true], ["Qual problema o jornal resolve", true], ["Quem faz o quê", "Já está: Bia, Léo e Ana têm papéis."], ["Qual é a ideia", "Já está: um jornal da turma."]], "Confira as 5 etapas: problema, ideia, dados, tarefas e prazo.", "O plano tem ideia e tarefas. Faltam o problema, os dados (as notícias) e o prazo."));
  A.m5.turbo.push(T("O que vem antes?", "No projeto, uma tarefa depende da outra. O que precisa estar pronto <strong>antes</strong>?", ["Para…", "antes é preciso…"], [["Montar o grafo", ["juntar os lugares e tempos", "apresentar o guia"], "juntar os lugares e tempos"], ["Testar os caminhos", ["montar o grafo", "apresentar o guia"], "montar o grafo"], ["Dividir as tarefas", ["ter uma ideia", "testar os caminhos"], "ter uma ideia"], ["Apresentar o guia", ["testar os caminhos", "começar outro projeto"], "testar os caminhos"]],
    "Pergunte: dá para fazer isto sem aquilo?", "Sem ideia, não há tarefas para dividir. Sem dados, não há grafo. Sem grafo, não há o que testar. E só se apresenta o que já foi testado."),
  L("A equipe também é um grafo (com a Missão 1 🔁)", "Ligue cada coisa da equipe à parte do grafo.", [["Cada pessoa", "Vértice"], ["A conversa entre duas pessoas", "Aresta"], ["Quem conversa com todos", "Maior grau"], ["Quem ainda não foi chamado para a conversa", "Grau zero"]], "Sem as ligações, cada um trabalha sozinho. Grau zero? É só chamar a pessoa para participar."));
  bonus("m5", CA("caça-palavras do projeto", 11, [["PROJETO", "Trabalho com objetivo, etapas e prazo"], ["PAPEL", "A função de cada pessoa"], ["PRAZO", "Até quando?"], ["CRONOGRAMA", "As tarefas com as datas"], ["EQUIPE", "O grupo que trabalha junto"]], "Projeto tem plano, papéis, prazo e uma equipe que se ajuda."));

  /* M6 · construir e apresentar */
  tira("m6", "desafio", 1);   // era o mesmo ciclo do Básico
  A.m6.desafio.push(M("🔁 Em que passo do ciclo a equipe está?", "🛠️ Diário da equipe", [["C", "🛠️ Construir"], ["T", "🧪 Testar"], ["O", "💬 Ouvir"], ["M", "🔁 Melhorar"]], "Leia o que a equipe fez e descubra o passo.", [["Ligou o Pátio à Cantina no portal", "C", "Está montando o grafo."], ["Traçou o caminho até a Biblioteca para conferir a soma", "T", "Conferir é testar."], ["Perguntou a um aluno novo se ele entendeu", "O", "Está pedindo a opinião de quem usa."], ["Trocou as letras pequenas por letras maiores", "M", "Corrigiu depois de ouvir."], ["Fez a versão 2, agora com a quadra", "M", "A nova versão é a melhoria."]], "Construir, testar, ouvir e melhorar: e o ciclo recomeça."),
  T("🔎 Confira o guia com os dados", "Dados certos: <strong>Portão–Pátio 1 · Pátio–Cantina 1 · Pátio–Informática 2 · Pátio–Biblioteca 2 · Informática–Biblioteca 1</strong>. O que a equipe escreveu está certo?", ["No guia está…", "O testador diz…"], [["Portão – Pátio: 1 minuto", ["está certo", "precisa corrigir"], "está certo"], ["Pátio – Cantina: 3 minutos", ["está certo", "precisa corrigir"], "precisa corrigir"], ["Pátio – Biblioteca: 2 minutos", ["está certo", "precisa corrigir"], "está certo"], ["Informática – Biblioteca: 2 minutos", ["está certo", "precisa corrigir"], "precisa corrigir"]],
    "Compare um par de cada vez com os dados do alto.", "Pátio – Cantina é 1 e Informática – Biblioteca também é 1. Um peso errado muda o caminho mais curto!"));
  A.m6.turbo.push(C("💬 Opinião que ajuda a melhorar?", "Opinião boa diz <strong>o que</strong> mudar. Separe.", [["S", "Ajuda", "🛠️", "diz o que mudar"], ["N", "Não ajuda", "🤷", "não diz nada"]], [["As letras estão pequenas no projetor", "🔍", "S"], ["Ficou ruim", "👎", "N"], ["Faltou colocar a quadra", "🏀", "S"], ["Não gostei e pronto", "😤", "N"], ["O tempo até a Biblioteca está trocado", "⏱️", "S"], ["Legal", "👍", "N"]], "“Legal” é gentil, mas não mostra o que melhorar. Diga sempre o quê e onde."),
  T("O guia em uso (com a Missão 2 🔁)", "Use: <strong>Portão–Pátio 1 · Pátio–Cantina 1 · Pátio–Informática 2 · Pátio–Biblioteca 2 · Informática–Biblioteca 1</strong>. Some os minutos.", ["Caminho", "Total"], [["Portão → Pátio → Cantina", ["2", "3", "4"], "2"], ["Portão → Pátio → Biblioteca", ["2", "3", "4"], "3"], ["Cantina → Pátio → Informática", ["2", "3", "4"], "3"], ["Portão → Pátio → Informática → Biblioteca", ["2", "3", "4"], "4"]],
    "Some um número para cada seta.", "1 + 1 = 2 · 1 + 2 = 3 · 1 + 2 = 3 · 1 + 2 + 1 = 4. Para a Biblioteca, direto do Pátio é melhor."));
  bonus("m6", ME("memória do projeto pronto", [["Construir", "Montar com os dados do plano"], ["Testar", "Conferir se funciona"], ["Versão", "Cada etapa melhorada"], ["Opinião", "O que diz quem usa"], ["Atualização", "Versão nova do aplicativo"], ["Apresentação", "Mostrar o projeto à turma"]], "Todo aplicativo do seu celular passa por este ciclo."));

  /* M7 · Curionópolis */
  poe("m7", "desafio", 1, M("🧳 As contas do visitante", "🗺️ Escola–Praça 6 · Praça–Igreja 2 · Praça–Mercado 4 · Escola–Mercado 9 · Mercado–Rodoviária 5 · Igreja–Rodoviária 8", [["S", "✅ Certo"], ["N", "❌ Errado"]], "O visitante anotou estas frases. Confira com os tempos do alto (inventados para o exercício).", [["Da Escola à Igreja, pela Praça, são 8 minutos.", "S", "6 + 2 = 8."], ["Da Escola ao Mercado, o melhor é a rua direta: 9.", "S", "Pela Praça seria 6 + 4 = 10."], ["Da Praça à Rodoviária, o melhor é pela Igreja.", "N", "Pela Igreja: 2 + 8 = 10. Pelo Mercado: 4 + 5 = 9."], ["Três ruas chegam à Rodoviária.", "N", "São duas: Mercado e Igreja."]],
    "Some sempre os dois caminhos antes de responder."));
  A.m7.desafio.push(C("O que entra no modelo?", "O modelo guarda só o que <strong>ajuda a achar o caminho</strong>. O que entra no grafo?", [["S", "Entra", "🕸️", "ajuda no caminho"], ["N", "Fica de fora", "🚫", "não muda o caminho"]], [["Os lugares", "📍", "S"], ["A cor das casas", "🎨", "N"], ["As ruas entre os lugares", "🛣️", "S"], ["O nome dos moradores", "👪", "N"], ["Os minutos de caminhada", "⏱️", "S"], ["As árvores da praça", "🌳", "N"]], "Modelo é simplificado de propósito: deixa de fora o que não ajuda a resolver o problema."));
  A.m7.turbo.push(S("🚧 A rua Mercado – Rodoviária fechou (com a Missão 2 🔁)", "Ruas que sobraram: <strong>Escola–Praça · Praça–Igreja · Praça–Mercado · Escola–Mercado · Igreja–Rodoviária</strong>. Quais caminhos ainda chegam à Rodoviária?", [["Escola → Praça → Igreja → Rodoviária", true], ["Escola → Mercado → Praça → Igreja → Rodoviária", true], ["Escola → Mercado → Rodoviária", "Usa a rua que fechou."], ["Escola → Igreja → Rodoviária", "Não existe rua direta da Escola à Igreja."]], "Confira cada seta: aquela rua existe e está aberta?", "Agora só se chega pela Igreja. O melhor é Escola → Praça → Igreja → Rodoviária: 6 + 2 + 8 = 16 minutos."),
  O("Faça o grafo do seu bairro (com a Missão 6 🔁)", "Do começo ao fim: como transformar o seu bairro num grafo?", ["Escolher os lugares", "Ver quais ruas ligam os lugares", "Medir os minutos de cada rua", "Montar o grafo com esses dados", "Testar: achar o caminho mais curto"], "Primeiro os pontos, depois as linhas, depois os números.", "Vértices → arestas → pesos → construir → testar."));
  bonus("m7", CA("caça-palavras do mapa", 11, [["MAPA", "Desenho do lugar visto de cima"], ["MODELO", "Jeito simplificado de mostrar algo real"], ["REFERENCIA", "Ponto de ___: lugar conhecido (sem acento)"], ["RODOVIARIA", "Onde chegam os ônibus de viagem (sem acento)"], ["VERTICE", "Cada lugar do grafo (sem acento)"]], "O grafo é um modelo do mapa. Cada lugar é um vértice, e o ponto de referência ajuda a se localizar."));

  /* M8 · labirintos */
  poe("m8", "desafio", 1, M("Beco ou cruzamento?", "🌀 Dentro do labirinto", [["B", "🚫 Beco sem saída"], ["X", "✳️ Cruzamento"]], "Conte os corredores que chegam ao ponto.", [["Só dá para voltar por onde vim.", "B", "Um corredor só: grau 1."], ["Daqui saem 3 corredores.", "X", "Grau 3: dá para escolher."], ["O corredor acaba numa parede.", "B", "Não leva a lugar nenhum."], ["Posso escolher entre a esquerda e a direita.", "X", "Dois caminhos novos, mais o de onde vim: 3."], ["Quatro corredores se encontram aqui.", "X", "Grau 4."]], "Grau 1: beco sem saída. Grau 3 ou mais: cruzamento."));
  A.m8.desafio.push(C("Qual estratégia ele usou?", "Três amigos entraram no labirinto de milho. Descubra a estratégia de cada frase.", [["M", "Mão na parede", "✋", "não solta a parede"], ["T", "Tentar e voltar", "🔙", "volta ao cruzamento"], ["C", "Marcar o caminho", "🧵", "deixa um sinal"]], [["Encosto a mão na parede e sigo", "🌽", "M"], ["Deu em beco: volto ao cruzamento", "↩️", "T"], ["Deixo pedrinhas por onde passo", "🪨", "C"], ["Não solto a parede até a saída", "🚪", "M"], ["Agora testo o outro corredor", "🔀", "T"], ["Amarro um fio na entrada", "🧶", "C"]], "As três funcionam melhor quando você sabe qual está usando. O computador usa muito o tentar e voltar."));
  A.m8.turbo.push(T("O labirinto virou grafo (com a Missão 2 🔁)", "Corredores (em passos): <strong>Entrada–A 2 · A–B 3 · A–C 1 · B–Saída 1 · C–Saída 4</strong>.", ["Pergunta", "Resposta"], [["Entrada → A → B → Saída", ["5", "6", "7"], "6"], ["Entrada → A → C → Saída", ["5", "6", "7"], "7"], ["O mais curto passa por…", ["B", "C"], "B"], ["Qual é o grau de A?", ["1", "2", "3"], "3"]],
    "Some os passos de cada corredor.", "2 + 3 + 1 = 6 e 2 + 1 + 4 = 7. O A liga-se à Entrada, a B e a C: grau 3, é um cruzamento."),
  S("Onde mais se usa “tentar e voltar”?", "Marque as situações em que a gente (ou o computador) <strong>testa, volta e tenta outro</strong>.", [["Montar um quebra-cabeça: a peça não serve, tento outra", true], ["O inimigo do jogo procura o caminho até você", true], ["Achar a chave certa num molho de chaves", true], ["Ler as horas no relógio", "Não há caminhos para testar."], ["Repetir 10 vezes o mesmo passo", "Isso é repetição: ninguém volta para tentar outro."]], "Procure onde há uma escolha que pode dar errado.", "Peça que não serve, corredor sem saída, chave errada: volta e tenta outra."));
  bonus("m8", CA("caça-palavras do labirinto", 11, [["LABIRINTO", "Muitos corredores: fácil de se perder"], ["CRUZAMENTO", "Onde dá para escolher o caminho"], ["BECO", "Corredor que não leva a lugar nenhum"], ["CORREDOR", "Vira aresta no grafo"], ["RETROCESSO", "Tentar e voltar, na programação"]], "Beco: volte ao cruzamento e tente outro corredor. Isso é o retrocesso."));

  /* Revisão */
  A.rv.desafio[0].dicas = ["Some os números de dois caminhos diferentes e compare."];
  A.rv.desafio.push(de("m1", T("M1: leia o grafo", "Ligações: <strong>Casa – Loja · Loja – Banco · Loja – Posto · Banco – Posto</strong>.", ["Pergunta", "Resposta"], [["Grau da Loja", ["1", "2", "3"], "3"], ["Grau da Casa", ["1", "2", "3"], "1"], ["Número de arestas", ["3", "4", "5"], "4"]], "Conte quantas vezes o nome aparece.", "A Loja aparece 3 vezes, a Casa 1. São 4 pares: 4 arestas.")),
    de("m4", C("M4: qual estrutura?", "Escolha a melhor para cada caso.", [["L", "Lista", "📝", "em ordem"], ["T", "Tabela", "🗂️", "várias informações"], ["G", "Grafo", "🕸️", "ligações"]], [["As senhas chamadas no posto", "🎟️", "L"], ["Nome, idade e telefone dos pacientes", "🏥", "T"], ["As estradas entre as cidades", "🛣️", "G"], ["As etapas de uma receita", "🍲", "L"]], "Ordem: lista. Várias informações: tabela. Ligações: grafo.")),
    de("m6", M("M6: que passo é este?", "🛠️ Projeto do grêmio", [["C", "🛠️ Construir"], ["T", "🧪 Testar"], ["M", "🔁 Melhorar"]], "Leia o que a equipe fez.", [["Montou o cartaz com os dados", "C", "Está fazendo."], ["Conferiu se as contas estavam certas", "T", "Conferir é testar."], ["Aumentou as letras depois das opiniões", "M", "Corrigiu depois de ouvir."]], "Construir, testar, ouvir e melhorar.")));
  poe("rv", "turbo", 0, de("m3", T("Turbo M3: conte os passos", "Amizades: <strong>Lia – Rui · Rui – Mel · Mel – Gui · Lia – Téo</strong>.", ["De → até", "Passos"], [["Lia → Rui", ["1", "2", "3"], "1"], ["Lia → Mel", ["1", "2", "3"], "2"], ["Lia → Gui", ["1", "2", "3"], "3"], ["Téo → Rui", ["1", "2", "3"], "2"]], "Escreva o caminho e conte as setas.", "Lia → Rui · Lia → Rui → Mel · Lia → Rui → Mel → Gui · Téo → Lia → Rui.")),
    de("m5", L("Turbo M5: quem resolve?", "Ligue o problema ao papel que cuida dele.", [["Faltam os tempos entre os lugares", "🔎 Pesquisador"], ["O grafo ainda não foi montado", "🛠️ Construtor"], ["Ninguém conferiu as somas", "🧪 Testador"], ["O tempo da aula está acabando", "🧭 Organizador"]], "Cada papel cuida de uma parte, e a equipe toda se ajuda.")),
    de("m7", S("Turbo M7: o que vira aresta?", "Marque o que vira <strong>linha</strong> no grafo da cidade.", [["A rua entre a igreja e a praça", true], ["A estrada até a rodoviária", true], ["O mercado", "É um lugar: vira vértice."], ["Os 5 minutos de caminhada", "É um número: vira peso."]], "Aresta liga dois lugares.", "Ruas e estradas ligam lugares: arestas. O mercado é vértice, e os minutos são o peso.")),
    de("m8", O("Turbo M8: saia do labirinto", "Coloque em ordem o que o robô faz.", ["Chega ao cruzamento e escolhe um corredor", "Segue até o fim e acha um beco", "Volta ao cruzamento", "Escolhe outro corredor e acha a saída"], "Ele só volta depois de achar o beco.", "Escolher → beco → voltar → outro corredor: tentar e voltar (retrocesso).")));

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

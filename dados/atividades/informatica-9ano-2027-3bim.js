/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 9º ano — 3º bimestre de 2027 (Tecnologia e sociedade)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   BNCC Computação: EF09CO06, EF09CO07, EF09CO08.
   ♻️ A Missão 5 reaproveita a M4 do 9º ano de 2026 (4º bimestre), já testada.
   Padrão (19/11/2026): nada de "escreva uma frase"; formatos sempre alternados; correção automática;
   respostas sempre escritas na apostila.
   ============================================================ */
(function () {
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });

PORTAL.registrarAtividades("informatica-9ano-2027-3bim", {

  /* ============ MISSÃO 1 — Problemas da cidade ============ */
  m1: {
    pratica: [
      { tipo: "rota", titulo: "Mão na massa: o método, passo a passo",
        robo: BIT("🕳️ Outro problema: buracos na rua", [["Observo e escolho: os buracos da minha rua.", "1 · 2 observar e escolher"], ["Quem sofre? Que dados? Que solução? Depois, testo.", "3 · 4 · 5 · 6 ✔", true]]),
        enunciado: "<p>Clique nos passos <strong>na ordem</strong>. A resposta está na tabela <strong>Passo · O que fazer</strong>.</p>",
        etapas: [
          { ic: "👀", t: "Observar: listar os problemas" },
          { ic: "☝️", t: "Escolher um problema" },
          { ic: "🧍", t: "Descobrir quem sofre" },
          { ic: "📊", t: "Pensar nos dados que ajudariam" },
          { ic: "💡", t: "Imaginar a solução com tecnologia" },
          { ic: "🧪", t: "Testar com as pessoas e melhorar" }],
        okMsg: "Você pensou como quem resolve! 🏙️",
        explicacao: "Observar → escolher → quem sofre → dados → solução → testar." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada problema e uma solução com tecnologia",
        robo: BIT("🔗 Outro exemplo", [["“Ninguém sabe o dia da coleta do lixo” → avisar muita gente.", "avisar → mensagem automática"], ["Eu penso: a solução organiza, avisa ou mede?", "organiza / avisa / mede ✔", true]]),
        enunciado: "<p>Use a tabela <strong>Tipo de solução · Para que serve</strong>.</p>",
        pares: [{ a: "Lâmpadas queimadas espalhadas pela cidade", b: "🗺️ Mapa colaborativo para marcar cada uma" }, { a: "O rio sobe com a chuva e ninguém percebe a tempo", b: "📡 Sensor que mede o nível do rio" },
          { a: "Muitos pedidos de conserto sem controle", b: "📋 Planilha para organizar e contar" }, { a: "Mudou o horário do ônibus escolar", b: "💬 Mensagem automática para avisar as famílias" }],
        explicacao: "Marcar lugares = mapa; medir sozinho = sensor; organizar e contar = planilha; avisar muita gente = mensagem." },
      { tipo: "escolha", titulo: "Quem sofre? Que dados?",
        perguntas: [
          { p: "No problema das ruas escuras, quem é mais afetado?", opcoes: ["Quem volta para casa à noite", "Quem só sai de casa de dia", "Quem mora em outra cidade"], certo: 0, why: "À noite, sem luz, a volta fica perigosa." },
          { p: "Que dado ajuda a consertar as lâmpadas?", opcoes: ["Onde está o poste apagado", "A cor do poste apagado", "O nome da rua mais bonita"], certo: 0, why: "Sem saber onde, a equipe não sabe para onde ir." },
          { p: "Dividir um problema grande em partes menores é:", opcoes: ["Decomposição", "Multiplicação", "Observação"], certo: 0, why: "Partes pequenas são mais fáceis de resolver." }],
        explicacao: "Afetados: quem anda à noite; dados: onde e há quanto tempo; dividir em partes = decomposição." },
      { tipo: "sinais", titulo: "Quando a tecnologia ajuda?",
        enunciado: "<p>A tecnologia ajuda quando <strong>organiza informações</strong>, <strong>avisa as pessoas certas</strong> ou <strong>mostra os dados</strong>. Marque <strong>só</strong> os casos em que ela ajuda.</p>",
        opcoes: [{ t: "Um mapa mostra onde estão os buracos", certo: true }, { t: "Uma mensagem avisa as famílias da mudança de horário", certo: true }, { t: "Uma planilha conta os pedidos de cada bairro", certo: true },
          { t: "Um aplicativo que ninguém da cidade sabe usar nem tem internet para baixar", certo: false, why: "A solução precisa servir para as pessoas afetadas." }],
        explicacao: "Ajuda quando organiza, avisa ou mostra os dados, e quando as pessoas conseguem usar." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Monte o plano: lixo fora de hora",
        enunciado: "<p>Problema escolhido: <strong>o lixo é colocado na rua fora do dia da coleta</strong>. Complete o plano escolhendo em cada linha.</p>",
        dicas: ["Siga a ordem do método: quem sofre, que dados, que solução."],
        colunas: ["Passo", "Escolha"],
        linhas: [["Quem sofre?", { op: ["Os moradores, com sujeira e bichos na rua", "Só o caminhão do lixo"], r: "Os moradores, com sujeira e bichos na rua" }],
          ["Que dado ajudaria?", { op: ["O dia e o horário da coleta em cada rua", "A cor das lixeiras"], r: "O dia e o horário da coleta em cada rua" }],
          ["Que solução com tecnologia?", { op: ["Mensagem automática avisando o dia da coleta", "Um sensor de temperatura"], r: "Mensagem automática avisando o dia da coleta" }],
          ["Como testar?", { op: ["Perguntar aos vizinhos se o aviso ajudou", "Não testar"], r: "Perguntar aos vizinhos se o aviso ajudou" }]],
        explicacao: "Afetados: moradores; dado: dia e horário da coleta; solução: aviso automático; teste: ouvir os vizinhos." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória das soluções",
        enunciado: "<p>Vire duas cartas e ache os pares: cada solução e para que serve.</p>", dicas: ["Releia a tabela Tipo de solução · Para que serve."],
        pares: [{ a: "Aplicativo", b: "Receber pedidos das pessoas" }, { a: "Mapa colaborativo", b: "Marcar onde estão os problemas" }, { a: "Planilha", b: "Organizar e contar" }, { a: "Sensor", b: "Medir sozinho" }],
        explicacao: "Aplicativo, mapa, planilha e sensor." }
    ],
    vf: [
      { v: true, why: "É o passo 1." },
      { v: false, corrigir: { trecho: "juntar vários problemas num só", opcoes: ["juntar vários problemas num só", "dividir um problema em partes menores", "resolver todos os problemas de uma vez"], certo: "dividir um problema em partes menores" }, why: "Decompor é dividir." },
      { v: true, why: "A solução é para eles." },
      { v: false, corrigir: { trecho: "sempre é a melhor resposta", opcoes: ["sempre é a melhor resposta", "nem sempre é a resposta", "nunca ajuda a cidade"], certo: "nem sempre é a resposta" }, why: "Às vezes a solução é uma conversa ou um cartaz." },
      { v: true, why: "É colaborativo." }
    ]
  },

  /* ============ MISSÃO 2 — Dados abertos ============ */
  m2: {
    pratica: [
      { tipo: "tabela", titulo: "Mão na massa: leia a tabela dos bairros",
        robo: BIT("📊 Outra tabela: livros emprestados", [["Turma A: 5, Turma B: 8, Turma C: 3. Somo: 5 + 8 + 3 = <b>16</b>.", "soma = 16"], ["O maior é 8: a Turma B.", "maior = Turma B ✔", true]]),
        enunciado: "<p>Use a tabela <strong>Bairro (inventado) · Pedidos de conserto de lâmpada no mês</strong>.</p>",
        dicas: ["Releia a tabela dos bairros no 💡 Para começar."],
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Quantos pedidos no total?", { r: "40", tipo: "num" }], ["Quantos pedidos no Bairro das Flores?", { r: "12", tipo: "num" }],
          ["Qual bairro teve mais pedidos?", { op: ["Bairro Novo", "Bairro do Rio", "Bairro da Serra"], r: "Bairro Novo" }]],
        explicacao: "12 + 7 + 15 + 6 = 40; Flores = 12; o maior é o Bairro Novo (15)." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Dado aberto ou dado pessoal?",
        robo: BIT("🔎 A pergunta", [["A informação <b>identifica uma pessoa</b>? Então é dado pessoal.", "identifica → pessoal"], ["É um número geral da cidade? Dado aberto.", "geral → aberto", true]]),
        colunaItem: "Informação", colunaResp: "É…",
        categorias: [{ id: "A", rot: "📂 Dado aberto" }, { id: "P", rot: "🔒 Dado pessoal" }],
        itens: [{ t: "Número de alunos de cada escola da cidade", c: "A" }, { t: "O nome e a nota de um aluno", c: "P" }, { t: "Quanto a prefeitura gastou com a merenda", c: "A" },
          { t: "O endereço de uma família", c: "P" }, { t: "A população da cidade no censo", c: "A" }],
        explicacao: "Números gerais da cidade são abertos; o que identifica uma pessoa é pessoal." },
      { tipo: "ligar", titulo: "Cada site ou lei e o que oferece",
        pares: [{ a: "🏛️ Portal da Transparência", b: "Gastos, salários e contratos públicos" }, { a: "📈 IBGE Cidades", b: "População e números de cada cidade" }, { a: "🗂️ dados.gov.br", b: "Milhares de tabelas do governo" }, { a: "⚖️ LAI", b: "Direito de pedir informações públicas" }],
        explicacao: "Transparência = gastos; IBGE Cidades = números da cidade; dados.gov.br = tabelas; LAI = direito de pedir." },
      { tipo: "escolha", titulo: "Dados abertos",
        perguntas: [
          { p: "Dados abertos são informações que qualquer pessoa pode:", opcoes: ["Ver, baixar e usar", "Ver só com autorização", "Mudar e apagar"], certo: 0, why: "São públicos: não precisa de autorização." },
          { p: "A pesquisa que conta toda a população do país é o:", opcoes: ["Censo", "Sorteio", "Cadastro"], certo: 0, why: "Quem faz é o IBGE." }],
        explicacao: "Qualquer pessoa pode usar; o censo conta a população." }
    ],
    desafio: [
      { tipo: "tabela", titulo: "🟡 Onde começar? Outra tabela (dados inventados)",
        enunciado: "<p>Buracos na rua por bairro, num mês (inventado): <strong>Centro 9</strong>, <strong>Vila Nova 14</strong>, <strong>Jardim 5</strong>, <strong>Alto 8</strong>.</p>",
        dicas: ["Some tudo; depois ache o maior e o menor."],
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Total de buracos:", { r: "36", tipo: "num" }], ["Bairro com mais buracos:", { op: ["Vila Nova", "Centro", "Jardim", "Alto"], r: "Vila Nova" }],
          ["Bairro com menos buracos:", { op: ["Jardim", "Alto", "Centro"], r: "Jardim" }], ["Onde começar o conserto, olhando só os dados?", { op: ["Vila Nova", "Jardim"], r: "Vila Nova" }]],
        explicacao: "9 + 14 + 5 + 8 = 36; mais: Vila Nova (14); menos: Jardim (5); começar onde há mais: Vila Nova." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: dados abertos",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "Dados **abertos** são informações públicas para qualquer pessoa ver, baixar e usar. A **LAI** garante o direito de pedir informações. O Portal da **Transparência** mostra os gastos, e o **IBGE** Cidades mostra a população. O dado **pessoal**, como o nome e a nota de um aluno, não é publicado.",
        explicacao: "Abertos, LAI, Transparência, IBGE e pessoal." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "são dados abertos", opcoes: ["são dados abertos", "são dados pessoais", "são dados do Censo"], certo: "são dados pessoais" }, why: "Identificam o aluno." },
      { v: true, why: "Lei nº 12.527/2011." },
      { v: true, why: "Com dados do censo." },
      { v: false, corrigir: { trecho: "é o Bairro do Rio", opcoes: ["é o Bairro do Rio", "é o Bairro Novo", "é o Bairro da Serra"], certo: "é o Bairro Novo" }, why: "15 é o maior." }
    ]
  },

  /* ============ MISSÃO 3 — Desigualdade digital ============ */
  m3: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: acesso, qualidade ou habilidade?",
        robo: BIT("🔎 As 3 perguntas", [["Tem aparelho e internet? Se não: <b>acesso</b>.", "não tem → acesso"], ["Tem, mas é fraco ou dividido? <b>Qualidade</b>. Tem, mas não sabe usar? <b>Habilidade</b>.", "fraco → qualidade · não sabe → habilidade", true]]),
        enunciado: "<p>Use a tabela <strong>Parte · Pergunta · Exemplo</strong>.</p>",
        colunaItem: "Situação", colunaResp: "Parte",
        categorias: [{ id: "A", rot: "📱 Acesso" }, { id: "Q", rot: "⚡ Qualidade" }, { id: "H", rot: "🧠 Habilidade" }],
        itens: [{ t: "A família não tem internet em casa", c: "A" }, { t: "Quatro irmãos dividem um celular com pouco pacote de dados", c: "Q" },
          { t: "O avô tem celular, mas não sabe marcar a consulta pelo aplicativo", c: "H" }, { t: "A internet cai toda hora e o vídeo da aula não carrega", c: "Q" }, { t: "Não há nenhum computador na casa", c: "A" }],
        explicacao: "Sem aparelho ou internet = acesso; conexão fraca ou aparelho dividido = qualidade; não saber usar = habilidade." }
    ],
    basico: [
      { tipo: "sinais", titulo: "O que diminui a desigualdade digital?",
        enunciado: "<p>Marque <strong>só</strong> o que ajuda a diminuir.</p>",
        opcoes: [{ t: "Laboratório de informática na escola", certo: true }, { t: "Wi-Fi gratuito em praças e escolas", certo: true }, { t: "Cursos para quem não sabe usar", certo: true }, { t: "Doação e conserto de computadores usados", certo: true },
          { t: "Fechar o laboratório da escola", certo: false, why: "Tira o acesso de quem não tem em casa." }],
        explicacao: "Laboratório, Wi-Fi gratuito, cursos e doação diminuem a desigualdade." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Desigualdade digital", b: "Diferença de acesso, qualidade e habilidade" }, { a: "Inclusão digital", b: "Ações para que todos usem a tecnologia" }, { a: "gov.br", b: "Site e aplicativo de serviços do governo" }, { a: "Pacote de dados", b: "A quantidade de internet do plano do celular" }],
        explicacao: "Desigualdade, inclusão, gov.br e pacote de dados." },
      { tipo: "escolha", titulo: "Por que importa?",
        perguntas: [
          { p: "Por que a desigualdade digital é um problema?", opcoes: ["Quem fica fora perde oportunidades", "Quem fica fora não consegue jogar", "Quem está dentro paga mais caro"], certo: 0, why: "Emprego, estudo e documentos estão cada vez mais on-line." },
          { p: "Ter celular sempre significa ter boa conexão?", opcoes: ["Não", "Sim, sempre", "Só se for novo"], certo: 0, why: "A qualidade também conta: pode ser dividido ou sem pacote." }],
        explicacao: "Oportunidades dependem da internet; e ter aparelho não garante qualidade." },
      { tipo: "ligar", titulo: "No mundo: cada questão e o seu exemplo",
        enunciado: "<p>Use a tabela <strong>Questão · O que quer dizer · Exemplo</strong> do 💡 Para começar.</p>",
        pares: [{ a: "🔌 Acesso", b: "2,2 bilhões de pessoas no mundo ainda sem internet" }, { a: "⚖️ Equidade", b: "Levar Wi-Fi gratuito primeiro a quem não tem internet" },
          { a: "👑 Poder", b: "Poucas empresas grandes controlam as redes sociais e os buscadores" }],
        explicacao: "Acesso = quem consegue usar; equidade = mais apoio a quem tem menos; poder = quem controla decide mais." },
      { tipo: "escolha", titulo: "Os números da UIT (2025)",
        perguntas: [
          { p: "Segundo a UIT, quantas pessoas ainda estavam <b>fora da internet</b> em 2025?", opcoes: ["Cerca de 2,2 bilhões", "Ninguém", "Só 10 pessoas"], certo: 0, why: "2,2 bilhões de pessoas ainda estavam desconectadas." },
          { p: "Nos países ricos, 94% estão conectados. E nos países mais pobres?", opcoes: ["Só 23%", "100%", "94% também"], certo: 0, why: "Só 23%: a desigualdade também separa os países." },
          { p: "O que é <b>equidade</b>?", opcoes: ["Dar mais apoio a quem tem menos", "Dar a mesma coisa para todo mundo", "Dar mais a quem já tem"], certo: 0, why: "Equidade é apoiar mais quem tem menos." }],
        explicacao: "No mundo, a desigualdade digital levanta questões de acesso, equidade e poder." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Diminui ou aumenta a desigualdade?",
        enunciado: "<p>Para cada ação, decida.</p>",
        app: "📶 Inclusão", botoes: [{ id: "D", rot: "⬇️ Diminui" }, { id: "A", rot: "⬆️ Aumenta" }],
        itens: [{ de: "Escola", t: "Abrir o laboratório para a comunidade no sábado", c: "D" }, { de: "Escola", t: "Mandar toda a tarefa só pela internet, sem outra opção", c: "A", why: "Quem não tem internet fica de fora." },
          { de: "Prefeitura", t: "Wi-Fi gratuito na praça", c: "D" }, { de: "Turma", t: "Alunos ensinando os avós a usar o celular", c: "D" }],
        okMsg: "Você pensou em todos! 📶",
        explicacao: "Abrir o laboratório, Wi-Fi gratuito e ensinar diminuem; exigir só internet aumenta." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras da inclusão",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["ACESSO", "QUALIDADE", "HABILIDADE", "INCLUSAO", "WIFI"],
        pistas: ["Ter aparelho e internet", "Conexão boa e aparelho próprio", "Saber usar com segurança", "Todos usando a tecnologia (sem til)", "Rede sem fio gratuita na praça (sem hífen)"], tam: 11,
        explicacao: "Acesso, qualidade, habilidade, inclusão e Wi-Fi." }
    ],
    vf: [
      { v: false, corrigir: { trecho: "sempre significa ter acesso de qualidade", opcoes: ["sempre significa ter acesso de qualidade", "nem sempre significa ter acesso de qualidade", "nunca ajuda ninguém"], certo: "nem sempre significa ter acesso de qualidade" }, why: "O aparelho pode ser dividido ou a conexão fraca." },
      { v: true, why: "É a definição." },
      { v: true, why: "Mais gente conectada." },
      { v: true, why: "Muita coisa é pela internet." },
      { v: false, corrigir: { trecho: "só tem a ver com ter ou não ter aparelho", opcoes: ["só tem a ver com ter ou não ter aparelho", "tem a ver com acesso, qualidade e habilidade", "só acontece em outros países"], certo: "tem a ver com acesso, qualidade e habilidade" }, why: "São três partes." }
    ]
  },

  /* ============ MISSÃO 4 — Tecnologia e trabalho ============ */
  m4: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: máquina faz bem ou é muito humano?",
        robo: BIT("🔎 A pergunta", [["A tarefa se repete <b>sempre igual</b>? A máquina faz bem.", "repetitiva → máquina"], ["Precisa de <b>criatividade</b>, <b>empatia</b> ou resolver algo novo? Muito humano.", "criar, cuidar → humano", true]]),
        colunaItem: "Tarefa", colunaResp: "Quem faz melhor",
        categorias: [{ id: "M", rot: "🤖 A máquina faz bem" }, { id: "H", rot: "🧑 Muito humano" }],
        itens: [{ t: "Somar milhares de notas fiscais", c: "M" }, { t: "Consolar um paciente nervoso", c: "H" }, { t: "Organizar milhares de dados numa tabela", c: "M" },
          { t: "Inventar uma campanha para a festa da escola", c: "H" }, { t: "Resolver uma briga entre colegas de equipe", c: "H" }],
        explicacao: "Repetir e calcular: máquina. Cuidar, criar e resolver conflitos: muito humano." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo do trabalho e o que ele quer dizer",
        robo: BIT("🔗 Outro exemplo", [["“Mecânico” hoje → usa computador para achar o defeito.", "profissão que mudou"], ["Eu leio o 📖 O que significa? e a tabela.", "profissão → função ✔", true]]),
        pares: [{ a: "Analista de dados", b: "Organiza e estuda dados para ajudar a decidir" }, { a: "Desenvolvedor de aplicativos", b: "Cria os aplicativos do celular" }, { a: "Piloto de drone", b: "Controla a distância uma pequena aeronave" }, { a: "Teletrabalho", b: "Trabalhar a distância, pela internet" }],
        explicacao: "Analista, desenvolvedor, piloto de drone e teletrabalho." },
      { tipo: "escolha", titulo: "Automação",
        perguntas: [
          { p: "Automação é quando:", opcoes: ["A máquina faz sozinha uma tarefa", "A pessoa faz tudo à mão", "O computador quebra"], certo: 0, why: "Tarefa repetitiva, máquina programada." },
          { p: "As tarefas mais fáceis de automatizar são as:", opcoes: ["Repetitivas", "Criativas", "Que exigem empatia"], certo: 0, why: "Sempre iguais: fáceis de programar." },
          { p: "O que fazer para o futuro do trabalho?", opcoes: ["Unir tecnologia e habilidades humanas", "Aprender só a mexer em máquinas", "Escolher só trabalho sem computador"], certo: 0, why: "Uma coisa completa a outra." }],
        explicacao: "Automação = máquina faz sozinha; repetitivas são as primeiras; aprender tecnologia + habilidades humanas." },
      { tipo: "sinais", titulo: "Quais são habilidades muito humanas?",
        enunciado: "<p>Marque <strong>só</strong> as habilidades que continuam muito humanas.</p>",
        opcoes: [{ t: "Criatividade", certo: true }, { t: "Empatia", certo: true }, { t: "Comunicação", certo: true }, { t: "Trabalho em equipe", certo: true },
          { t: "Fazer a mesma conta mil vezes", certo: false, why: "Tarefa repetitiva: a máquina faz bem." }],
        explicacao: "Criatividade, empatia, comunicação e trabalho em equipe." },
      { tipo: "classificar", modo: "tabela", titulo: "Cada efeito da tecnologia no trabalho: de que área?",
        robo: BIT("🔎 A área", [["Emprego e dinheiro? Socioeconômica. Natureza? Socioambiental.", "socioeconômica · socioambiental"], ["Jeito de viver? Cultural. Leis? Política.", "cultural · política", true]]),
        enunciado: "<p>Use a tabela <strong>Área · O efeito no trabalho · Uma proposta</strong> do 💡 Para começar.</p>",
        colunaItem: "O efeito", colunaResp: "A área",
        categorias: [{ id: "E", rot: "💰 Socioeconômica" }, { id: "A", rot: "🌱 Socioambiental" }, { id: "C", rot: "🎭 Cultural" }, { id: "P", rot: "🏛️ Política" }],
        itens: [{ t: "Algumas vagas diminuem porque a máquina faz a tarefa repetitiva", c: "E" }, { t: "Mais aparelhos fabricados e mais energia gasta", c: "A" },
          { t: "Muita gente passa a trabalhar e vender pelo celular, a qualquer hora", c: "C" }, { t: "As leis precisam acompanhar o trabalho por aplicativo", c: "P" }],
        explicacao: "Socioeconômica = emprego e dinheiro; socioambiental = pessoas e natureza; cultural = jeito de viver; política = leis e decisões." },
      { tipo: "ligar", titulo: "Cada desafio e uma proposta possível",
        pares: [{ a: "Vagas diminuem com a automação", b: "Cursos gratuitos para aprender as novas funções" }, { a: "Mais aparelhos e mais energia gasta", b: "Consertar, reaproveitar e descartar no lugar certo" },
          { a: "Trabalhar pelo celular a qualquer hora", b: "Combinar horários e pausas" }, { a: "Leis atrasadas para as profissões novas", b: "Debater e criar regras que protejam quem trabalha" }],
        explicacao: "Para cada desafio, uma alternativa possível." },
      { tipo: "ordenar", titulo: "Propor uma alternativa: os 3 passos em ordem",
        itens: ["Dizer qual é o desafio", "Dizer quem é afetado", "Sugerir uma ação possível"],
        explicacao: "Desafio → quem é afetado → ação possível." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "🟡 A profissão muda, diminui ou surge?",
        enunciado: "<p>Use a tabela <strong>O que acontece · Exemplo</strong>.</p>",
        dicas: ["Releia a tabela O que acontece · Exemplo."],
        colunaItem: "Caso", colunaResp: "O que acontece",
        categorias: [{ id: "M", rot: "🔄 Muda" }, { id: "D", rot: "🔁 Diminui (automatizada)" }, { id: "S", rot: "🆕 Surge" }],
        itens: [{ t: "O mecânico passa a usar computador para achar o defeito", c: "M" }, { t: "O caixa da agência bancária, com o aplicativo do banco", c: "D" },
          { t: "Analista de dados", c: "S" }, { t: "Piloto de drone", c: "S" }],
        explicacao: "Mecânico muda; caixa de banco diminui; analista de dados e piloto de drone surgem." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: o trabalho e a tecnologia",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "A **automação** faz as tarefas repetitivas. Profissões mudam e **novas** surgem, e o **teletrabalho** cresce. As máquinas são boas em repetir e calcular; as pessoas, em **criatividade** (inventar ideias novas) e **empatia** (colocar-se no lugar do outro).",
        explicacao: "Automação, novas, teletrabalho, criatividade e empatia." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "Repetem sempre igual." },
      { v: true, why: "As máquinas não fazem isso bem." },
      { v: false, corrigir: { trecho: "nunca criou profissões novas", opcoes: ["nunca criou profissões novas", "também cria profissões novas", "só criou profissões para médicos"], certo: "também cria profissões novas" }, why: "Como o analista de dados." },
      { v: true, why: "É a definição." }
    ]
  },

  /* ============ MISSÃO 5 — IA: impactos (♻️ M4 do 9º ano de 2026) ============ */
  m5: {
    pratica: [
      { tipo: "mensagens", titulo: "Seja a IA: aprenda com os exemplos e separe os e-mails", explicacao: "Os e-mails com GRÁTIS, prêmio e “clique já” têm o padrão do spam dos exemplos. Os avisos da escola e da família são normais. É assim que a IA aprende: comparando com exemplos que já vieram com a resposta.", robo: {"paineis": ["🤖 Como a IA decide"], "passos": [{"fala": "Olha como eu decido com <b>outros</b> exemplos. Eu faço sempre as mesmas perguntas: Esse e-mail se parece com quais exemplos do treino? (é assim que a IA aprende: pelos padrões)", "painel": 0, "titulo": "Meus exemplos"}, {"fala": "“GANHE DINHEIRO FÁCIL!!! Clique já!” → tem as mesmas pistas dos exemplos de spam: GRÁTIS/GANHE, CLIQUE JÁ, muitos pontos de exclamação.", "painel": 0, "linha": "GANHE DINHEIRO FÁCIL!!! Clique já! → 🚫 Spam", "marca": true, "espera": 2600}, {"fala": "“Professor: a prova é na quinta.” → parece os exemplos normais: avisos da escola, sem prêmio nem pressa.", "painel": 0, "linha": "Professor: a prova é na quinta. → ✅ Normal", "marca": true, "espera": 2600}], "fim": "Agora é a sua vez: compare cada e-mail com os exemplos do treino. 💪"}, app: "📧 E-mail",
        botoes: [{ id: "S", rot: "🚫 Spam" }, { id: "N", rot: "✅ Normal" }],
        enunciado: `<p><strong>1. Treino:</strong> estes exemplos já vieram com a resposta certa. Procure o <strong>padrão</strong>:</p>
          <div class="tabela-wrap"><table><thead><tr><th>E-mail de exemplo</th><th>Resposta</th></tr></thead><tbody>
          <tr><td>“GRÁTIS! Clique já e ganhe um prêmio!”</td><td>🚫 Spam</td></tr>
          <tr><td>“Prêmio garantido, só hoje, clique no link”</td><td>🚫 Spam</td></tr>
          <tr><td>“Reunião de pais na quinta, às 19h”</td><td>✅ Normal</td></tr>
          <tr><td>“Segue o trabalho de Ciências em anexo”</td><td>✅ Normal</td></tr></tbody></table></div>
          <p><strong>2. Use o que aprendeu:</strong> agora você é a IA. Separe os e-mails novos.</p>`,
        itens: [
          { de: "promo@sorteio.xyz", t: "Você foi escolhido! Prêmio GRÁTIS, clique já!", c: "S", why: "Tem o padrão do spam: grátis, prêmio, clique já." },
          { de: "Escola", t: "Lembrete: a prova de Informática é na semana que vem.", c: "N" },
          { de: "ofertas@ganhe.com", t: "Só hoje: clique no link e ganhe um celular", c: "S", why: "Pressa + prêmio + link: padrão de spam." },
          { de: "Prima Ana", t: "Mandei as fotos do aniversário no grupo da família.", c: "N" }],
        okMsg: "Você fez o que a IA faz: aprendeu um padrão com exemplos e usou nos e-mails novos!" }
    ],
    bonus: [
    { id: "m5-bonus-1", tipo: "escolha", titulo: "⭐ Bônus: a IA aprendeu certo?",
      perguntas: [
        { p: "Uma IA só viu fotos de gatos <b>brancos</b>. O que pode acontecer com um gato preto?", opcoes: ["Ela pode errar: é o viés", "Ela acerta sempre", "Ela vira um gato"], certo: 0, why: "A IA aprende com os exemplos; exemplos de um tipo só causam viés." },
        { p: "Qual é a ordem de como a IA aprende?", opcoes: ["Coletar, treinar, testar, usar", "Usar, testar, coletar, treinar", "Treinar, usar, coletar, testar"], certo: 0, why: "Primeiro os dados (coletar), depois o treino, o teste e só então o uso." }
      ] }
    ],
    basico: [
      { tipo: "ordenar", titulo: "Como a IA aprende: coloque as etapas em ordem",
        itens: ["Coletar muitos exemplos com a resposta certa (os dados)", "Treinar: procurar padrões nos exemplos", "Testar com exemplos que ela nunca viu", "Usar no dia a dia para fazer previsões"],
        dicas: ["Primeiro vêm os exemplos; depois o treino."],
        explicacao: "Coletar dados → treinar → testar → usar. No filtro de spam: milhares de e-mails marcados → descobre as palavras do spam → confere com e-mails novos → manda sozinho para a pasta Spam." },
      { tipo: "classificar", modo: "tabela", titulo: "Usa IA ou não usa?", colunaItem: "Situação", colunaResp: "IA?",
        categorias: [{ id: "S", rot: "🤖 Usa IA" }, { id: "N", rot: "⚙️ Não usa IA" }],
        itens: [
          { t: "O aplicativo escolhe o próximo vídeo pelo que você já assistiu", c: "S", why: "Recomendação aprende com o que você vê." },
          { t: "O celular desbloqueia reconhecendo o seu rosto", c: "S", why: "Reconhecimento facial é IA." },
          { t: "A calculadora faz 2 + 2", c: "N", why: "É uma conta fixa: não aprende com exemplos." },
          { t: "O teclado sugere a próxima palavra", c: "S", why: "Aprende com muitos textos." },
          { t: "O interruptor acende a lâmpada", c: "N", why: "Só liga e desliga: não aprende nada." },
          { t: "O tradutor passa uma frase do inglês para o português", c: "S", why: "O tradutor aprendeu com milhões de frases." }],
        explicacao: "Usa IA quando o programa aprendeu com muitos exemplos: recomendação, rosto, teclado e tradutor. Calculadora e interruptor seguem regras fixas." },
      { tipo: "escolha", titulo: "A IA também erra",
        perguntas: [
          { p: "Uma IA de fotos foi treinada quase só com fotos de cachorros brancos. O que deve acontecer?", opcoes: ["Ela erra mais com os de outras cores", "Ela acerta todos os cachorros do mundo", "Ela para de reconhecer os brancos"], certo: 0, why: "Exemplos de um tipo só ensinam errado: viés." },
          { p: "O chatbot respondeu com toda a certeza a data de um fato histórico. O que eu faço?", opcoes: ["Confiro em outras fontes", "Copio sem conferir", "Peço para ele repetir"], certo: 0, why: "Ele pode inventar com muita certeza." },
          { p: "Como evitar o viés ao treinar uma IA?", opcoes: ["Usar exemplos bem variados", "Usar poucos exemplos, todos iguais", "Usar só os exemplos mais bonitos"], certo: 0, why: "Exemplos variados ensinam sobre todo mundo." }],
        explicacao: "Exemplos poucos ou de um tipo só causam viés; a solução é ter exemplos variados. O chatbot pode inventar: sempre confira." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "Impactos da IA: ajuda ou pede cuidado?", colunaItem: "Impacto", colunaResp: "👍 ou ⚠️",
        categorias: [{ id: "A", rot: "👍 Ajuda" }, { id: "C", rot: "⚠️ Pede cuidado" }],
        itens: [
          { t: "Legenda automática para pessoas surdas", c: "A" },
          { t: "Treinar a IA com milhões de fotos de pessoas sem pedir autorização", c: "C", why: "Usa dados pessoais sem consentimento." },
          { t: "Ajudar o médico a encontrar sinais de doença no exame", c: "A" },
          { t: "Criar o vídeo falso de um prefeito dizendo o que ele nunca disse", c: "C", why: "Deepfake: desinformação." },
          { t: "Prever chuva e pragas para o agricultor", c: "A" },
          { t: "Computadores gigantes que gastam muita energia e água para treinar a IA", c: "C", why: "Impacto no meio ambiente." }],
        explicacao: "👍 Acessibilidade, saúde e campo. ⚠️ Dados pessoais sem autorização, deepfakes e gasto de energia e água." },
      { tipo: "escolha", titulo: "A IA na nossa cidade",
        perguntas: [
          { p: "A prefeitura quer câmeras com reconhecimento facial na praça. Qual é a pergunta mais importante a fazer?", opcoes: ["Como os rostos serão protegidos?", "De que cor são as câmeras?", "Quantas câmeras cabem num poste?"], certo: 0, why: "Rosto é dado pessoal sensível (biometria)." },
          { p: "Uma loja trocou o caixa por uma máquina com IA. O que pode acontecer com o trabalho?", opcoes: ["Algumas profissões mudam", "Nenhum trabalho muda", "Todas as pessoas perdem o emprego"], certo: 0, why: "Umas diminuem, outras mudam e outras surgem." },
          { p: "Semáforos com IA percebem onde tem mais carros. Qual é o impacto bom?", opcoes: ["Menos tempo parado", "Mais engarrafamento", "Ruas sem semáforo"], certo: 0, why: "O verde dura mais onde a fila é maior." }],
        explicacao: "Toda tecnologia tem impactos: o reconhecimento facial pede cuidado com os dados; o trabalho muda; o semáforo inteligente pode diminuir o tempo no trânsito." }
    ],
    turbo: [
      {tipo:  "ligar", titulo:  "Ligue cada regra para usar a IA na escola ao porquê dela", pares:  [{a:  "Confira a resposta da IA em outra fonte", b:  "O chatbot pode inventar uma resposta errada com toda a certeza"}, {a:  "Use a IA para estudar, não para copiar", b:  "Copiando, você não aprende e pode ser plágio"}, {a:  "Não coloque dados pessoais no chatbot", b:  "O que você digita pode ficar guardado pela empresa"}, {a:  "Diga quando usou IA no trabalho", b:  "É ser honesto com o professor e com os colegas"}], explicacao:  "Usar IA com responsabilidade é <b>conferir</b>, <b>estudar de verdade</b>, <b>proteger os dados</b> e <b>ser honesto</b>."}
    ],
    vf: [
      { v: true, why: "É assim que ela aprende." },
      { v: false, corrigir: { trecho: "nunca erra, então não preciso", opcoes: ["nunca erra, então não preciso", "também erra, então preciso", "só erra em contas, então não preciso"], certo: "também erra, então preciso" }, why: "O chatbot pode inventar respostas." },
      { v: true, why: "Exemplos de um tipo só causam viés." },
      { v: true, why: "A recomendação aprende com o que você vê." },
      { v: false, corrigir: { trecho: "Posso colocar", opcoes: ["Posso colocar", "Não devo colocar", "Devo sempre colocar"], certo: "Não devo colocar" }, why: "Dados pessoais não vão para o chatbot." }
    ]
  },

  /* ============ MISSÃO 6 — Tecnologia e meio ambiente ============ */
  m6: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: prejudica ou ajuda o meio ambiente?",
        robo: BIT("🔎 A pergunta", [["Gera lixo, contamina ou gasta muita energia? Prejudica.", "lixo, energia → prejudica"], ["Vigia, economiza ou evita desperdício? Ajuda.", "vigia, economiza → ajuda", true]]),
        enunciado: "<p>Use a tabela <strong>Pode prejudicar · Pode ajudar</strong>.</p>",
        colunaItem: "Tecnologia", colunaResp: "Efeito",
        categorias: [{ id: "P", rot: "⚠️ Pode prejudicar" }, { id: "A", rot: "🌱 Pode ajudar" }],
        itens: [{ t: "Celular velho jogado no lixo comum", c: "P" }, { t: "Satélite que vigia o desmatamento", c: "A" }, { t: "Data center que gasta muita energia e água", c: "P" },
          { t: "Sensor que rega só quando a terra está seca", c: "A" }, { t: "Trocar de celular todo ano sem precisar", c: "P" }],
        explicacao: "Lixo, energia e troca sem precisar prejudicam; satélites e sensores ajudam." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Lixo eletrônico", b: "Aparelhos quebrados ou velhos jogados fora" }, { a: "Data center", b: "Prédio cheio de servidores da internet" }, { a: "INPE", b: "Órgão do Brasil que estuda espaço, clima e florestas" }, { a: "Ponto de coleta", b: "Lugar que recebe o lixo eletrônico para reciclar" }],
        explicacao: "Lixo eletrônico, data center, INPE e ponto de coleta." },
      { tipo: "sinais", titulo: "O que você pode fazer?",
        enunciado: "<p>Marque <strong>só</strong> as atitudes que cuidam do meio ambiente.</p>",
        opcoes: [{ t: "Usar o aparelho por mais tempo", certo: true }, { t: "Consertar antes de trocar", certo: true }, { t: "Doar o que ainda funciona", certo: true }, { t: "Levar pilhas e celulares a um ponto de coleta", certo: true },
          { t: "Jogar a bateria velha no lixo comum", certo: false, why: "Solta metais que contaminam." }],
        explicacao: "Usar mais tempo, consertar, doar e levar ao ponto de coleta." },
      { tipo: "escolha", titulo: "Satélites e desmatamento",
        perguntas: [
          { p: "O sistema do INPE que manda alertas de desmatamento quase em tempo real é o:", opcoes: ["DETER", "PRODES", "IBGE"], certo: 0, why: "DETER alerta; PRODES soma o ano." },
          { p: "O PRODES calcula:", opcoes: ["O desmatamento de cada ano", "A população de cada cidade", "A velocidade da internet"], certo: 0, why: "É o total do ano, para comparar." }],
        explicacao: "DETER = alertas; PRODES = desmatamento de cada ano." }
    ],
    desafio: [
      { tipo: "ordenar", titulo: "🟡 O celular quebrou: qual é o melhor caminho?",
        enunciado: "<p>Coloque em ordem, do primeiro ao último recurso. Use a tabela <strong>Atitude · Por quê</strong>.</p>",
        dicas: ["Primeiro tente fazer o aparelho durar; o ponto de coleta é o último passo."],
        itens: ["Tentar consertar antes de trocar", "Se ainda funciona e você não vai usar, doar", "Se não tem mais conserto, levar a um ponto de coleta"],
        explicacao: "Consertar → doar o que ainda funciona → ponto de coleta. Nunca no lixo comum." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória do meio ambiente",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Desmatamento", b: "Corte das árvores" }, { a: "Satélite", b: "Fotografa a Terra lá de cima" }, { a: "Lixo eletrônico", b: "Celulares e pilhas velhos" }, { a: "Ponto de coleta", b: "Recebe o lixo eletrônico para reciclar" }],
        explicacao: "Desmatamento, satélite, lixo eletrônico e ponto de coleta." }
    ],
    vf: [
      { v: true, why: "Por causa dos metais." },
      { v: false, corrigir: { trecho: "não gastam energia", opcoes: ["não gastam energia", "gastam muita energia", "só gastam energia de dia"], certo: "gastam muita energia" }, why: "E água para resfriar." },
      { v: true, why: "Com o DETER e o PRODES." },
      { v: false, corrigir: { trecho: "devem ir para o lixo comum", opcoes: ["devem ir para o lixo comum", "devem ir para um ponto de coleta", "devem ser enterrados no quintal"], certo: "devem ir para um ponto de coleta" }, why: "Lá são reciclados com segurança." },
      { v: true, why: "O aparelho dura mais." }
    ]
  },

  /* ============ MISSÃO 7 — Extra: Acessibilidade ============ */
  m7: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: cada recurso e quem ele ajuda",
        robo: BIT("🔗 Outro exemplo: a rampa", [["A rampa na escada ajuda quem usa cadeira de rodas.", "rampa → cadeira de rodas"], ["Na tecnologia é igual: cada recurso abre a porta para alguém.", "recurso → quem ajuda ✔", true]]),
        enunciado: "<p>Use a tabela <strong>Recurso · Como funciona · Quem ajuda</strong>.</p>",
        pares: [{ a: "🔊 Leitor de tela", b: "Pessoas cegas ou com baixa visão" }, { a: "💬 Legenda", b: "Pessoas surdas ou com dificuldade de ouvir" }, { a: "🤟 VLibras", b: "Pessoas surdas que usam a Libras" },
          { a: "⌨️ Navegar só pelo teclado", b: "Pessoas com dificuldade de movimento" }],
        explicacao: "Leitor de tela, legenda, VLibras e teclado." }
    ],
    basico: [
      { tipo: "classificar", modo: "tabela", titulo: "Acessível ou não?",
        colunaItem: "Situação", colunaResp: "É…",
        categorias: [{ id: "A", rot: "✅ Acessível" }, { id: "N", rot: "❌ Não acessível" }],
        itens: [{ t: "Vídeo da escola com legenda", c: "A" }, { t: "Foto postada sem descrição", c: "N", why: "Sem texto alternativo, o leitor de tela não descreve." },
          { t: "Site que funciona só com o mouse", c: "N" }, { t: "Texto com alto contraste e letra que dá para aumentar", c: "A" }],
        explicacao: "Legenda e alto contraste: acessível. Foto sem descrição e site só com mouse: não." },
      { tipo: "escolha", titulo: "Acessibilidade e lei",
        perguntas: [
          { p: "Pela Lei Brasileira de Inclusão, os sites de empresas e do governo precisam ser:", opcoes: ["Acessíveis", "Gratuitos", "Coloridos"], certo: 0, why: "Todas as pessoas têm o direito de usar." },
          { p: "Texto alternativo é:", opcoes: ["A descrição de uma imagem", "Um tipo de letra maior", "O resumo de um vídeo"], certo: 0, why: "O leitor de tela lê essa descrição em voz alta." },
          { p: "A legenda ajuda:", opcoes: ["Todo mundo", "Só pessoas surdas", "Só quem lê rápido"], certo: 0, why: "Quem está num ônibus sem fone também usa." }],
        explicacao: "Sites acessíveis por lei; texto alternativo descreve imagens; acessibilidade ajuda todo mundo." },
      { tipo: "memoria", titulo: "Jogo da memória da acessibilidade",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Libras", b: "Língua Brasileira de Sinais" }, { a: "Avatar", b: "Personagem digital" }, { a: "Alto contraste", b: "Cores bem diferentes" }],
        explicacao: "Libras, avatar e alto contraste." }
    ],
    desafio: [
      { tipo: "sinais", titulo: "🟡 O que deixa o site da escola mais acessível?",
        enunciado: "<p>O site da escola vai ser refeito. Marque <strong>só</strong> o que o deixa mais acessível.</p>",
        dicas: ["Use a tabela dos recursos."],
        opcoes: [{ t: "Descrever as fotos (texto alternativo)", certo: true }, { t: "Colocar legenda nos vídeos", certo: true }, { t: "Permitir aumentar a letra", certo: true }, { t: "Funcionar também pelo teclado", certo: true },
          { t: "Escrever em letra cinza-clara sobre fundo branco", certo: false, why: "Pouco contraste dificulta a leitura." }],
        explicacao: "Texto alternativo, legenda, letra ajustável e teclado; cinza-claro no branco atrapalha." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras da acessibilidade",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["LEGENDA", "LIBRAS", "CONTRASTE", "LEITOR", "AVATAR"],
        pistas: ["Escreve o que é falado no vídeo", "Língua Brasileira de Sinais", "Alto… ajuda quem tem baixa visão", "… de tela: lê em voz alta", "Personagem digital do VLibras"], tam: 10,
        explicacao: "Legenda, Libras, contraste, leitor e avatar." }
    ],
    vf: [
      { v: true, why: "É o que ele faz." },
      { v: false, corrigir: { trecho: "só serve para pessoas surdas", opcoes: ["só serve para pessoas surdas", "ajuda todo mundo", "só serve para enfeitar o vídeo"], certo: "ajuda todo mundo" }, why: "Ajuda também em lugar barulhento." },
      { v: true, why: "Com um avatar." },
      { v: true, why: "Lei nº 13.146/2015." },
      { v: true, why: "É a definição." }
    ]
  },

  /* ============ MISSÃO 8 — Extra: Eleições e informação ============ */
  m8: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: cada termo e o seu significado",
        robo: BIT("🔗 Como eu ligo", [["Eu leio o 📖 O que significa?.", "termo → significado"], ["“Voto facultativo” → opcional.", "facultativo → opcional ✔", true]]),
        pares: [{ a: "Urna eletrônica", b: "O equipamento em que votamos" }, { a: "Boletim de urna", b: "Papel com o total de votos daquela urna" }, { a: "TSE", b: "Tribunal Superior Eleitoral" }, { a: "Voto facultativo", b: "Voto opcional" }],
        explicacao: "Urna, boletim de urna, TSE e voto facultativo." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Atitudes contra a desinformação",
        enunciado: "<p>Marque <strong>só</strong> as atitudes que protegem contra a desinformação nas eleições.</p>",
        opcoes: [{ t: "Conferir na Justiça Eleitoral e nas agências de checagem", certo: true }, { t: "Desconfiar do que dá raiva ou medo", certo: true }, { t: "Não repassar sem conferir", certo: true }, { t: "Respeitar quem vota diferente", certo: true },
          { t: "Repassar logo o vídeo chocante", certo: false, why: "Quem repassa ajuda o boato a crescer." }],
        explicacao: "Conferir, desconfiar de raiva e medo, não repassar e respeitar." },
      { tipo: "escolha", titulo: "A urna e o voto",
        perguntas: [
          { p: "Desde quando o Brasil usa a urna eletrônica?", opcoes: ["1996", "2020", "1950"], certo: 0, why: "Antes, o voto era no papel." },
          { p: "Aos 16 e 17 anos, o voto é:", opcoes: ["Facultativo", "Obrigatório", "Proibido"], certo: 0, why: "Facultativo: vota quem quiser." },
          { p: "Quem organiza as eleições?", opcoes: ["A Justiça Eleitoral", "As redes sociais", "Os candidatos"], certo: 0, why: "O TSE é o tribunal da Justiça Eleitoral." }],
        explicacao: "Urna desde 1996; facultativo aos 16 e 17; Justiça Eleitoral e TSE." },
      { tipo: "classificar", modo: "tabela", titulo: "Pode na propaganda eleitoral?",
        colunaItem: "Na propaganda", colunaResp: "Pelas regras do TSE",
        categorias: [{ id: "S", rot: "✅ Pode, com aviso" }, { id: "N", rot: "🚫 O TSE proíbe" }],
        itens: [{ t: "Um deepfake de um candidato dizendo o que nunca disse", c: "N" }, { t: "Usar inteligência artificial com um aviso de que foi usada", c: "S" }],
        explicacao: "Deepfake é proibido; usar IA exige um aviso." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 O vídeo chocante na véspera da eleição",
        enunciado: "<p>Na véspera da eleição, chega ao grupo um vídeo de um candidato dizendo algo absurdo. O vídeo causa muita raiva e pede: “Repasse para todos!”.</p>",
        dicas: ["Use a tabela Atitude · Por quê."],
        perguntas: [
          { p: "Qual é o primeiro cuidado?", opcoes: ["Desconfiar", "Repassar para todos", "Acreditar: é vídeo"], certo: 0, why: "Raiva e pressa são sinais de boato." },
          { p: "O vídeo pode ser falso mesmo parecendo real?", opcoes: ["Sim, pode ser um deepfake", "Não: vídeo é sempre verdade", "Só se for em preto e branco"], certo: 0, why: "A IA consegue imitar rosto e voz: é o deepfake." },
          { p: "Onde conferir?", opcoes: ["Na Justiça Eleitoral", "No próprio grupo", "Nos comentários do vídeo"], certo: 0, why: "E também nas agências de checagem." }],
        explicacao: "Desconfiar, lembrar do deepfake e conferir nas fontes oficiais e nas agências." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: eleições e informação",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "A **urna** eletrônica é usada desde 1996 e imprime o **boletim** de urna. O voto é **facultativo** aos 16 e 17 anos. Contra a **desinformação**, confira nas fontes oficiais. O TSE proíbe **deepfake** na propaganda.",
        explicacao: "Urna, boletim, facultativo, desinformação e deepfake." }
    ],
    vf: [
      { v: true, why: "Desde 1996." },
      { v: false, corrigir: { trecho: "o voto é obrigatório", opcoes: ["o voto é obrigatório", "o voto é facultativo", "o voto é proibido"], certo: "o voto é facultativo" }, why: "Aos 16 e 17 é opcional." },
      { v: true, why: "E exige aviso quando usa IA." },
      { v: true, why: "Emoções fortes fazem repassar sem pensar." },
      { v: true, why: "É impresso no fim da votação." }
    ]
  },

  /* ============ 🔁 REVISÃO ============ */
  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ordenar", de: "m1", titulo: "M1 · O método", enunciado: "<p>Coloque em ordem.</p>", itens: ["Observar", "Escolher um problema", "Descobrir quem sofre", "Pensar nos dados", "Imaginar a solução", "Testar"], explicacao: "Observar, escolher, quem sofre, dados, solução, testar." },
      { tipo: "relembre", de: "m2" },
      { tipo: "classificar", de: "m2", titulo: "M2 · Aberto ou pessoal?", enunciado: "<p>Separe.</p>", categorias: [{ id: "A", rot: "Dado aberto" }, { id: "P", rot: "Dado pessoal" }], itens: [{ t: "População da cidade", c: "A" }, { t: "Nota de um aluno", c: "P" }], explicacao: "Geral = aberto; identifica = pessoal." },
      { tipo: "relembre", de: "m3" },
      { tipo: "classificar", de: "m3", titulo: "M3 · As 3 partes", enunciado: "<p>Separe.</p>", categorias: [{ id: "A", rot: "Acesso" }, { id: "Q", rot: "Qualidade" }, { id: "H", rot: "Habilidade" }], itens: [{ t: "Sem internet em casa", c: "A" }, { t: "Celular dividido por 4 irmãos", c: "Q" }, { t: "Não sabe usar o aplicativo", c: "H" }], explicacao: "Acesso, qualidade e habilidade." },
      { tipo: "relembre", de: "m4" },
      { tipo: "escolha", de: "m4", titulo: "M4 · Trabalho", perguntas: [{ p: "As tarefas mais fáceis de automatizar são as:", opcoes: ["Repetitivas", "Criativas"], certo: 0, why: "Sempre iguais: fáceis de programar." }], explicacao: "Repetitivas." },
      { tipo: "relembre", de: "m5" },
      { tipo: "ordenar", de: "m5", titulo: "M5 · Como a IA aprende", enunciado: "<p>Coloque em ordem.</p>", itens: ["Coletar dados", "Treinar", "Testar", "Usar"], explicacao: "Coletar, treinar, testar, usar." },
      { tipo: "relembre", de: "m6" },
      { tipo: "escolha", de: "m6", titulo: "M6 · Meio ambiente", perguntas: [{ p: "Pilhas e celulares velhos vão para:", opcoes: ["Um ponto de coleta", "O lixo comum"], certo: 0, why: "Eles soltam metais que contaminam." }], explicacao: "Ponto de coleta." },
      { tipo: "relembre", de: "m7" },
      { tipo: "ligar", de: "m7", titulo: "M7 · Acessibilidade", enunciado: "<p>Ligue cada recurso.</p>", pares: [{ a: "Leitor de tela", b: "Pessoas cegas" }, { a: "Legenda", b: "Pessoas surdas" }], explicacao: "Leitor de tela e legenda." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Eleições", perguntas: [{ p: "Aos 16 anos, o voto é:", opcoes: ["Facultativo", "Obrigatório"], certo: 0, why: "Só é obrigatório a partir dos 18." }], explicacao: "Facultativo." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Simulado: ajuda a sociedade ou atrapalha?",
        enunciado: "<p>Para cada atitude, decida.</p>",
        app: "🏙️ Sociedade", botoes: [{ id: "A", rot: "✅ Ajuda" }, { id: "T", rot: "🚩 Atrapalha" }],
        itens: [{ de: "", t: "Marcar os buracos da rua num mapa colaborativo", c: "A" }, { de: "", t: "Jogar o celular velho no lixo comum", c: "T" }, { de: "", t: "Abrir o laboratório da escola para a comunidade", c: "A" },
          { de: "", t: "Pôr o endereço dos colegas no chatbot", c: "T" }, { de: "", t: "Conferir a resposta do chatbot em outra fonte", c: "A" }],
        okMsg: "Você está pronto para a prova! 🏙️",
        explicacao: "Mapa, laboratório aberto e conferir ajudam; lixo comum e dado pessoal no chatbot atrapalham." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia os 🧠 Resumos da Aula."],
        palavras: ["SENSOR", "CENSO", "INCLUSAO", "AUTOMACAO", "VIES", "SATELITE"],
        pistas: ["Mede sozinho", "Conta toda a população", "Todos usando a tecnologia (sem til)", "Máquina faz sozinha (sem til e sem cedilha)", "Quando a IA aprende de forma injusta (sem acento)", "Vigia o desmatamento lá de cima (sem acento)"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-3bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Problemas da cidade", [{ p: "Dividir um problema grande em partes menores é:", opcoes: ["Decomposição", "Multiplicação", "Observação"], certo: 0, why: "Partes pequenas são mais fáceis de resolver." }, { p: "Para marcar onde estão os problemas da cidade, use um:", opcoes: ["Mapa colaborativo", "Sensor de chuva", "Leitor de tela"], certo: 0, why: "Cada morador marca o ponto que viu." }]), pega("m1"),
    Q("m2", "Dados abertos", [{ p: "A lei que garante o direito de pedir informações públicas é a:", opcoes: ["LAI", "LGPD", "LBI"], certo: 0, why: "LAI: Lei de Acesso à Informação." }, { p: "O nome e a nota de um aluno são:", opcoes: ["Dados pessoais", "Dados abertos", "Dados do censo"], certo: 0, why: "Mostram quem é a pessoa." }]), pega("m2"),
    Q("m3", "Desigualdade digital", [{ p: "Um celular dividido por 4 irmãos é um problema de:", opcoes: ["Qualidade", "Acesso", "Habilidade"], certo: 0, why: "Há aparelho, mas não dá para usar bem." }, { p: "Qual ação diminui a desigualdade digital?", opcoes: ["Wi-Fi gratuito em praças", "Fechar o laboratório", "Exigir tudo só pela internet"], certo: 0, why: "Mais gente conectada." }]), pega("m3"),
    Q("m4", "Trabalho", [{ p: "Automação é quando:", opcoes: ["A máquina faz sozinha uma tarefa", "A pessoa faz tudo à mão", "O computador quebra"], certo: 0, why: "Tarefa repetitiva, máquina programada." }, { p: "Uma habilidade muito humana é a:", opcoes: ["Empatia", "Conta repetitiva", "Cópia de arquivos"], certo: 0, why: "Máquina não sente o que o outro sente." }]), pega("m4"),
    Q("m5", "IA", [{ p: "A IA aprende com:", opcoes: ["Muitos exemplos", "Um só exemplo", "Nenhum dado"], certo: 0, why: "Ela procura padrões nos exemplos." }, { p: "O chatbot respondeu com certeza. Eu:", opcoes: ["Confiro em outra fonte", "Copio sem conferir", "Apago o computador"], certo: 0, why: "Certeza não é prova." }]), pega("m5"),
    Q("m6", "Meio ambiente", [{ p: "Quem vigia o desmatamento da Amazônia com satélites é o:", opcoes: ["INPE", "TSE", "IBGE Cidades"], certo: 0, why: "Instituto Nacional de Pesquisas Espaciais." }, { p: "Celulares velhos devem ir para:", opcoes: ["Um ponto de coleta", "O lixo comum", "O rio"], certo: 0, why: "Lá os materiais são reaproveitados." }]), pega("m6"),
    Q("m7", "Acessibilidade", [{ p: "O VLibras traduz textos para:", opcoes: ["A Libras", "O inglês", "Números"], certo: 0, why: "Um avatar faz os sinais." }, { p: "Texto alternativo é:", opcoes: ["A descrição de uma imagem", "Um tipo de letra maior", "O resumo de um vídeo"], certo: 0, why: "O leitor de tela lê essa descrição em voz alta." }]), pega("m7"),
    Q("m8", "Eleições", [{ p: "Aos 16 e 17 anos, o voto é:", opcoes: ["Facultativo", "Obrigatório", "Proibido"], certo: 0, why: "Facultativo: vota quem quiser." }, { p: "Na propaganda eleitoral, o TSE proíbe:", opcoes: ["Deepfake", "Usar cores", "Falar das propostas"], certo: 0, why: "Vídeo falso engana quem vota." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 3: 3º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-3bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why, de]) => ({ de: de || "", t, c, why })), okMsg, explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t, dica]) => dica ? { ic, t, dica } : { ic, t }), okMsg, explicacao: expl });
  const mem = (titulo, pares, expl) => ({ tipo: "memoria", titulo, enunciado: "<p>Vire duas cartas e ache os pares que combinam.</p>", pares: pares.map(([a, b]) => ({ a, b })), porRodada: 3, explicacao: expl });
  const sin = (titulo, enun, certos, errados, expl) => ({ tipo: "sinais", titulo, enunciado: `<p>${enun}</p>`, opcoes: [...certos.map(t => ({ t, certo: true })), ...errados.map(([t, why]) => ({ t, certo: false, why }))], explicacao: expl });

  /* ---------- M1 · problemas da cidade ---------- */
  A.m1.gancho = { html: "<p>🌧️ Toda vez que chove forte, a rua da escola alaga e metade da turma falta. Todo mundo reclama, mas nada muda.</p><p>🤔 Por onde começar para resolver um problema assim? Um aplicativo resolveria, ou a solução é outra?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", "Começou o 3º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉",
    ["A turma vai fazer a festa junina e separou: <b>comida, música e enfeites</b>. O que a turma fez com o problema?", ["Dividiu em partes menores", "Deixou mais difícil", "Juntou tudo num só"], "Dividir em partes é a <b>decomposição</b>."],
    ["Para organizar e contar muitos casos numa tabela, usamos uma…", ["Planilha", "Lanterna", "Urna"], "Uma <b>planilha</b>."],
    ["Um programa do celular que recebe pedidos das pessoas é um…", ["Aplicativo", "Satélite", "Teclado"], "Um <b>aplicativo</b>."])];
  A.m1.aplicar = [
    rota("🛠️ Na vida real: a rua que alaga", "Coloque os passos do método <b>na ordem</b> para resolver o problema da rua que alaga.",
      [["1️⃣", "Observar: listar os problemas que você vê"], ["2️⃣", "Escolher: a rua da escola que alaga"], ["3️⃣", "Quem sofre? Os alunos que faltam e os moradores"],
        ["4️⃣", "Que dados? Em que dias alaga e quanta chuva caiu"], ["5️⃣", "Que solução? Um sensor que avisa quando a água sobe"], ["6️⃣", "Testar: mostrar a ideia e melhorar"]],
      "Método completo! 🏙️", "Observar, escolher, quem sofre, que dados, que solução e testar."),
    VIDA(
      ["Às vezes a melhor solução é uma conversa ou uma reunião com a associação do bairro. Isso quer dizer que…", ["A tecnologia nem sempre é a resposta", "A tecnologia é sempre a resposta", "Não dá para resolver nada"], "A <b>tecnologia nem sempre é a resposta</b>."],
      ["Para medir sozinho o nível do rio, a melhor tecnologia é um…", ["Sensor", "Cartaz", "Mapa colaborativo"], "O <b>sensor</b> mede sozinho."],
      ["Mostrar a ideia aos vizinhos e melhorar é o passo de…", ["Testar", "Observar", "Escolher"], "É <b>testar</b>."])
  ];
  mais("m1", "desafio",
    msg("🧰 Qual tipo de solução?", "🏙️ Problemas da cidade", [["A", "📲 Aplicativo"], ["M", "🗺️ Mapa colaborativo"], ["P", "📋 Planilha"], ["S", "📡 Sensor"], ["W", "💬 Mensagem automática"]],
      "Para cada problema, escolha o tipo de solução da tabela do 💡 Para começar.",
      [["Mostrar em que ruas há buracos", "M", "Marcar onde estão os problemas."], ["Avisar que vai faltar água amanhã", "W", "Avisar muita gente ao mesmo tempo."],
        ["Medir o barulho perto do hospital, dia e noite", "S", "Medir sozinho."], ["Pedir o conserto de um buraco com foto", "A", "Avisar e receber pedidos."], ["Contar quantos livros cada turma pegou", "P", "Organizar e contar os casos."]],
      "Cada problema com a sua ferramenta! 🧰", "Aplicativo, mapa colaborativo, planilha, sensor ou mensagem automática: depende do problema."));
  mais("m1", "turbo",
    mem("🧩 Jogo da memória do método", [["Observar", "Listar os problemas que você vê"], ["Quem sofre?", "Descobrir quem é afetado"], ["Que dados?", "O que ajudaria a entender o problema"],
      ["Decomposição", "Dividir o problema em partes"], ["Mapa colaborativo", "Marcar onde estão os problemas"], ["Sensor", "Medir sozinho"]],
      "Pensamento computacional a serviço da cidade."));

  /* ---------- M2 · dados abertos ---------- */
  A.m2.gancho = { html: "<p>🍲 A turma queria saber quanto a prefeitura gastou com a merenda no ano passado. Alguém disse: “isso é segredo, ninguém pode saber”.</p><p>🤔 Será? Onde um estudante pode encontrar essa informação?</p>" };
  A.m2.aplicar = [
    msg("🛠️ Na vida real: dado aberto ou dado pessoal?", "🗂️ Dados", [["A", "🔓 Dado aberto"], ["P", "🔒 Dado pessoal"]],
      "Pode ser publicado para todo mundo ver?",
      [["O valor do contrato da obra da praça", "A", "Está no Portal da Transparência."], ["O CPF de um morador", "P", "Identifica uma pessoa."], ["Quantas escolas tem o município", "A", "É um número geral da cidade."],
        ["O telefone da família de um aluno", "P", "É de uma família só."], ["Quantas árvores foram plantadas no ano", "A", "Não identifica ninguém."]],
      "Dados bem separados! 🗂️", "Números gerais da cidade são dados abertos; CPF, telefone e endereço de alguém são dados pessoais."),
    VIDA(
      ["A lei que garante a qualquer pessoa o direito de pedir informações públicas é a…", ["Lei de Acesso à Informação", "Lei Geral de Proteção de Dados", "Lei Brasileira de Inclusão"], "É a <b>LAI</b>, Lei nº 12.527/2011."],
      ["A turma quer saber <b>quanto custou</b> a reforma da praça. Onde procurar?", ["No Portal da Transparência", "No perfil do prefeito", "No grupo da família"], "O <b>Portal da Transparência</b> mostra gastos e contratos públicos."],
      ["Na tabela inventada, o Bairro Novo teve 15 pedidos e o Bairro da Serra, 6. Onde começar o conserto?", ["No Bairro Novo", "No Bairro da Serra", "Em nenhum deles"], "Comece onde há <b>mais pedidos</b>: o Bairro Novo."])
  ];
  mais("m2", "desafio",
    msg("🔎 Onde encontrar?", "🗂️ Pesquisa", [["T", "🏛️ Portal da Transparência"], ["I", "📈 IBGE Cidades"], ["D", "🗂️ dados.gov.br"]],
      "Onde você procuraria cada informação?",
      [["Os contratos da prefeitura", "T", "Gastos e contratos públicos."], ["A população da cidade", "I", "População e números de cada cidade."], ["Milhares de tabelas do governo", "D", "Portal Brasileiro de Dados Abertos."],
        ["Os salários pagos pelo governo", "T", "Gastos e salários."], ["A área da cidade", "I", "Área e outros números da cidade."]],
      "Pesquisador de dados! 🔎", "Transparência para gastos, IBGE Cidades para números da cidade, dados.gov.br para tabelas do governo."));
  mais("m2", "turbo",
    perg("🧮 Lendo a tabela dos bairros", "Use a tabela inventada do 💡 Para começar (Flores 12, Rio 7, Novo 15, Serra 6).",
      ["Que bairro teve o <b>dobro</b> de pedidos da Serra?", ["Bairro das Flores", "Bairro Novo", "Bairro do Rio"], "6 × 2 = <b>12</b>: Flores."],
      ["O Bairro Novo já consertou 9 lâmpadas. Quantos pedidos dele faltam?", ["6", "24", "9"], "15 − 9 = <b>6</b>."],
      ["Quantos pedidos o Bairro do Rio tem a menos que o Bairro Novo?", ["8", "22", "5"], "15 − 7 = <b>8</b>."]));

  /* ---------- M3 · desigualdade digital ---------- */
  A.m3.gancho = { html: "<p>📱 O professor mandou a tarefa pelo celular. O Pedro tem celular, mas divide com 3 irmãos e o pacote de dados acabou no dia 10.</p><p>🤔 Ter celular é o mesmo que estar conectado? O que mais faz diferença?</p>" };
  A.m3.aplicar = [
    msg("🛠️ Na vida real: que parte da desigualdade?", "📶 Desigualdade digital", [["A", "📱 Acesso"], ["Q", "⚡ Qualidade"], ["H", "🧠 Habilidade"]],
      "Cada situação mostra qual parte da desigualdade digital?",
      [["Uma família sem internet em casa", "A", "Não tem aparelho ou internet."], ["Um celular dividido por 4 irmãos", "Q", "O aparelho não é só seu."], ["Tem celular, mas não sabe pedir um documento pela internet", "H", "Falta saber usar."],
        ["O pacote de dados acaba no meio do mês", "Q", "A conexão não é boa."], ["Uma comunidade sem nenhum sinal de internet", "A", "Não tem acesso."]],
      "Mandou bem! 📶", "Desigualdade digital tem 3 partes: acesso, qualidade e habilidade."),
    VIDA(
      ["Quem fica fora da internet hoje pode perder…", ["Oportunidades de estudo e emprego", "Só os jogos e os vídeos", "Nada importante"], "Perde <b>oportunidades</b>."],
      ["Um curso para quem não sabe usar o computador ajuda na…", ["Habilidade", "Qualidade da conexão", "Mineração"], "Desenvolve a <b>habilidade</b>."],
      ["Wi-Fi gratuito em praças e escolas ajuda a…", ["Ter mais gente conectada", "Gastar o pacote de dados", "Fechar a escola"], "<b>Mais gente conectada</b>."])
  ];
  mais("m3", "desafio",
    sin("🤝 O que diminui a desigualdade digital?", "Marque só o que <b>ajuda a diminuir</b> a desigualdade digital.",
      ["Laboratório de informática na escola", "Wi-Fi gratuito em praças e escolas", "Cursos para quem não sabe usar", "Doação e conserto de computadores usados"],
      [["Jogar fora computadores que ainda funcionam", "Sobram menos aparelhos para quem não tem."], ["Mandar tarefa só pela internet, sem outra opção", "Deixa de fora quem não tem acesso."]],
      "Laboratório, Wi-Fi gratuito, cursos e doação de computadores diminuem a desigualdade."));
  mais("m3", "turbo",
    mem("🧩 Jogo da memória da inclusão", [["📱 Acesso", "Tem aparelho e internet?"], ["⚡ Qualidade", "A conexão é boa?"], ["🧠 Habilidade", "Sabe usar com segurança?"],
      ["Desigualdade digital", "Uns têm muito mais acesso que outros"], ["gov.br", "Pedir documentos pela internet"], ["♻️ Doação de computadores", "Mais aparelhos para quem não tem"]],
      "Acesso, qualidade e habilidade."));

  /* ---------- M4 · tecnologia e trabalho ---------- */
  A.m4.gancho = { html: "<p>🛒 No supermercado da cidade abriram 4 caixas de autoatendimento. A tia da Ana, que era operadora de caixa, agora ajuda os clientes a usarem as máquinas.</p><p>🤔 A máquina “roubou” o emprego ou o trabalho mudou? Que profissões vão existir quando você crescer?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: máquina ou humano?", "💼 Trabalho", [["M", "🤖 A máquina faz bem"], ["H", "🧑 Continua muito humano"]],
      "Cada tarefa é algo que as máquinas fazem bem ou algo que continua muito humano?",
      [["Fazer milhares de contas por segundo", "M", "Contas rápidas: máquina."], ["Consolar um paciente com medo", "H", "Empatia: humano."], ["Organizar muitos dados numa tabela", "M", "Organizar dados: máquina."],
        ["Inventar uma ideia nova para a feira de ciências", "H", "Criatividade: humano."], ["Carimbar o mesmo papel o dia todo", "M", "Tarefa repetitiva: máquina."]],
      "Mandou bem! 💼", "Máquinas: tarefas repetitivas, contas e dados. Humanos: criatividade, empatia, comunicação, equipe e problemas novos."),
    VIDA(
      ["O mercado trocou dois caixas por um caixa em que o cliente passa as compras. O que ajuda quem trabalhava ali?", ["Aprender uma nova função", "Fingir que nada mudou", "Quebrar a máquina"], "A <b>automação</b> muda as tarefas; aprender coisas novas abre outras portas."],
      ["A tia do Caio atende clientes de <b>outro estado</b> sem sair de Curionópolis. O que torna isso possível?", ["O teletrabalho", "O caixa eletrônico", "O sensor de chuva"], "Trabalhar a distância, pela internet, é <b>teletrabalho</b>. E precisa de boa conexão."],
      ["O que isso quer dizer para você?", ["Aprender a vida toda", "Parar de estudar", "Só aprender a jogar"], "Tecnologia + <b>habilidades humanas</b>, aprendendo a vida toda."])
  ];
  mais("m4", "desafio",
    msg("🔄 O que está acontecendo?", "💼 Mundo do trabalho", [["R", "🔁 Tarefa automatizada"], ["U", "🔄 Profissão mudou"], ["N", "🆕 Profissão nova"], ["D", "🏠 Trabalho a distância"]],
      "Use a tabela do 💡 Para começar.",
      [["O robô solda as peças do carro, no lugar de uma pessoa", "R", "Tarefa repetitiva automatizada."], ["O fotógrafo trocou o filme pela câmera digital", "U", "A profissão continua, de outro jeito."],
        ["Criador de jogos para celular", "N", "Profissão nova."], ["A vendedora atende os clientes de casa, pela internet", "D", "Teletrabalho."], ["Quem cuida das redes sociais de uma loja", "N", "Profissão nova."]],
      "Você entendeu o mundo do trabalho! 🔄", "Tarefas são automatizadas, profissões mudam, surgem novas e o trabalho pode ser a distância."));
  mais("m4", "turbo",
    sin("🧑 Habilidades muito humanas", "Marque só as habilidades que <b>continuam muito humanas</b>.",
      ["Criatividade", "Empatia (colocar-se no lugar do outro)", "Comunicação", "Trabalho em equipe", "Resolver problemas novos"],
      [["Fazer contas rápidas", "As máquinas fazem bem."], ["Repetir a mesma tarefa o dia todo", "É tarefa repetitiva: a máquina faz."]],
      "Desenvolva as habilidades humanas junto com a tecnologia."));

  /* ---------- M5 · IA: impactos ---------- */
  A.m5.gancho = { html: "<p>📧 Um e-mail dizendo “Você ganhou um PRÊMIO GRÁTIS, clique já!” foi direto para a pasta Spam. Ninguém mexeu em nada.</p><p>🤔 Como o programa “sabia” que era spam? E se ele errar e esconder um e-mail importante?</p>" };
  A.m5.aplicar = [
    rota("🛠️ Na vida real: o aplicativo que conhece as plantas", "Coloque as etapas da IA <b>na ordem</b>.",
      [["1️⃣", "Coletar dados: milhares de fotos de folhas, cada uma com o nome da planta"], ["2️⃣", "Treinar: descobrir o formato e as bordas de cada folha"],
        ["3️⃣", "Testar: mostrar fotos novas e conferir os erros"], ["4️⃣", "Usar: você aponta a câmera, e ele diz o nome da planta"]],
      "A IA aprendeu! 🤖", "Coletar dados, treinar, testar e usar."),
    VIDA(
      ["O chatbot deu uma resposta para o seu trabalho. O certo é…", ["Conferir em outra fonte: a IA também erra", "Copiar sem ler", "Acreditar porque ele falou com certeza"], "<b>Confira em outra fonte</b>: a IA também erra."],
      ["O corretor do teclado troca sempre o nome <b>Curionópolis</b> por outra palavra. Por que isso acontece?", ["Ele viu poucos exemplos desse nome", "O teclado está com defeito", "A palavra está escrita errada"], "A IA aprende com exemplos: o que aparece pouco, ela <b>erra mais</b>."],
      ["A legenda automática ajuda…", ["Quem não ouve bem o vídeo", "Só quem não gosta de vídeo", "Só quem fala outra língua"], "Ajuda <b>pessoas com deficiência</b>."])
  ];
  mais("m5", "desafio",
    msg("⚖️ Ajuda ou pede cuidado?", "🤖 IA na sociedade", [["A", "👍 Ajuda"], ["C", "⚠️ Pede cuidado"]],
      "Use a tabela dos impactos da IA.",
      [["Encontrar sinais de doenças em exames", "A", "Ajuda os médicos."], ["Usar muitos dados pessoais para aprender", "C", "Pede cuidado com a privacidade."], ["Prever chuva e pragas para o agricultor", "A", "Ajuda no campo."],
        ["Facilitar criar deepfakes", "C", "Notícias e vídeos falsos."], ["Gastar muita energia e água para treinar", "C", "Impacto no meio ambiente."]],
      "Olhar equilibrado! ⚖️", "A IA ajuda muito e também pede cuidado."));
  mais("m5", "turbo",
    mem("🧩 Jogo da memória da IA", [["Treinar", "Procurar padrões nos exemplos"], ["Viés", "Aprender errado com exemplos de um tipo só"], ["Chatbot", "A IA que conversa"],
      ["Deepfake", "Vídeo ou foto falsa feita com IA"], ["Spam", "E-mail indesejado"], ["Recomendação", "O vídeo seguinte escolhido pela IA"]],
      "A IA aprende com dados e também erra."));

  /* ---------- M6 · meio ambiente ---------- */
  A.m6.gancho = { html: "<p>🗑️ A gaveta da casa do João tem 3 celulares velhos, um carregador quebrado e uma bateria estufada. A mãe dele quer jogar tudo no lixo da cozinha.</p><p>🤔 Pode? O que acontece com esse lixo? E a tecnologia só faz mal ao meio ambiente?</p>" };
  A.m6.aplicar = [
    msg("🛠️ Na vida real: prejudica ou ajuda?", "🌱 Meio ambiente", [["P", "⚠️ Pode prejudicar"], ["A", "🌱 Pode ajudar"]],
      "Cada uso da tecnologia prejudica ou ajuda o meio ambiente?",
      [["Aplicativo de rota que encurta o caminho do caminhão", "A", "Gasta menos combustível."], ["Carregador velho jogado no rio", "P", "Solta metais que contaminam a água."],
        ["Vizinhos que combinam a carona pelo celular", "A", "Menos carros na rua."], ["TV ligada o dia todo, sem ninguém ver", "P", "Gasta energia à toa."], ["Computador novo comprado sem precisar", "P", "Mais lixo e mais mineração."]],
      "Mandou bem! 🌱", "A tecnologia tem dois lados para o meio ambiente."),
    VIDA(
      ["O que fazer com os celulares velhos que não funcionam?", ["Levar a um ponto de coleta", "Jogar no lixo da cozinha", "Enterrar no quintal"], "Leve a um <b>ponto de coleta</b>."],
      ["O celular velho ainda funciona. Uma boa atitude é…", ["Doar", "Jogar no rio", "Quebrar"], "<b>Doar</b> ajuda alguém e evita o lixo."],
      ["O INPE usa imagens de satélite para…", ["Acompanhar o desmatamento da Amazônia", "Fazer a previsão das notas", "Jogar online"], "Para acompanhar o <b>desmatamento</b>."])
  ];
  mais("m6", "desafio",
    sin("♻️ Atitudes que ajudam o planeta", "Marque só as atitudes que <b>ajudam</b> o meio ambiente.",
      ["Usar o aparelho por mais tempo", "Consertar antes de trocar", "Doar o que ainda funciona", "Desligar o que não está usando"],
      [["Trocar de celular todo ano sem precisar", "Gera mais lixo e mais mineração."], ["Jogar a bateria no lixo comum", "Contamina a terra e a água."]],
      "Usar mais tempo, consertar, doar, levar ao ponto de coleta e desligar."));
  mais("m6", "turbo",
    mem("🧩 Jogo da memória do planeta", [["INPE", "Instituto Nacional de Pesquisas Espaciais"], ["DETER", "Alertas de desmatamento quase em tempo real"], ["PRODES", "Quanto foi desmatado em cada ano"],
      ["Lixo eletrônico", "Solta metais que contaminam"], ["Data center", "Gasta energia e água para resfriar"], ["Ponto de coleta", "Reaproveita os materiais com segurança"]],
      "A tecnologia pode prejudicar e pode ajudar."));

  /* ---------- M7 · acessibilidade ---------- */
  A.m7.gancho = { html: "<p>👵 A avó da Clara não consegue ler as mensagens no celular porque a letra é pequena. E o primo dela, que é cego, usa o celular sozinho todos os dias.</p><p>🤔 Como uma pessoa cega usa o celular? O que a tecnologia faz para que todo mundo consiga usar?</p>" };
  A.m7.aplicar = [
    msg("🛠️ Na vida real: qual recurso ajuda?", "♿ Acessibilidade", [["L", "🔊 Leitor de tela"], ["G", "💬 Legenda"], ["V", "🤟 VLibras"], ["C", "🌗 Letra grande e alto contraste"], ["T", "⌨️ Só o teclado"]],
      "Qual recurso de acessibilidade ajuda cada pessoa?",
      [["O primo cego quer ouvir o que está na tela", "L", "Lê em voz alta."], ["A avó não enxerga a letra pequena", "C", "Deixa a tela mais fácil de enxergar."], ["Um colega surdo quer entender o vídeo", "G", "Escreve o que é falado."],
        ["Uma pessoa surda que usa a Libras quer ler um site do governo", "V", "Traduz para a Libras com um avatar."], ["Uma pessoa com dificuldade de movimento não usa o mouse", "T", "Navega com a tecla Tab."]],
      "Tecnologia para todos! ♿", "Acessibilidade é fazer todas as pessoas conseguirem usar a tecnologia."),
    VIDA(
      ["Você vai postar uma foto. Para quem usa leitor de tela, você escreve…", ["Um texto alternativo", "Só a data da foto", "Vários emojis"], "Escreva o <b>texto alternativo</b>."],
      ["A lei que diz que os sites precisam ser acessíveis é a…", ["Lei Brasileira de Inclusão", "Lei de Acesso à Informação", "Lei Geral de Proteção de Dados"], "É a <b>Lei Brasileira de Inclusão</b>."],
      ["Você vai postar o vídeo da feira de ciências. Por que pôr legenda?", ["Mais gente entende o vídeo", "O vídeo fica mais pesado", "O vídeo fica mais curto"], "Acessibilidade <b>ajuda todo mundo</b>."])
  ];
  mais("m7", "desafio",
    sin("🌐 Um site acessível", "Marque só o que deixa um site <b>acessível</b>.",
      ["Descrever as fotos (texto alternativo)", "Colocar legenda nos vídeos", "Permitir aumentar a letra", "Funcionar também pelo teclado"],
      [["Letra bem pequena e cinza-claro", "Difícil de enxergar."], ["Vídeo sem legenda", "Quem não ouve fica de fora."]],
      "Texto alternativo, legenda, letra que aumenta e funcionar pelo teclado."));
  mais("m7", "turbo",
    mem("🧩 Jogo da memória da acessibilidade", [["Leitor de tela", "Lê em voz alta o que está na tela"], ["NVDA", "Leitor de tela gratuito do computador"], ["VLibras", "Traduz para a Libras com um avatar"],
      ["Texto alternativo", "Descrição da imagem"], ["Linha braille", "Mostra o texto da tela em braille"], ["Alto contraste", "Tela mais fácil de enxergar"]],
      "Recursos que incluem todo mundo."));

  /* ---------- M8 · eleições e informação ---------- */
  A.m8.gancho = { html: "<p>📲 Perto da eleição, chegou ao grupo um vídeo chocante com um candidato dizendo algo absurdo. O tio repassou na hora: “olha que vergonha!”.</p><p>🤔 E se o vídeo for uma montagem? Quem pode confirmar? Como agir antes de repassar?</p>" };
  A.m8.aplicar = [
    msg("🛠️ Na vida real: protege ou espalha o boato?", "🗳️ Grupo da família", [["P", "🛡️ Protege"], ["E", "📢 Espalha o boato"]],
      "Cada atitude protege contra a desinformação ou ajuda o boato a crescer?",
      [["Conferir na Justiça Eleitoral e nas agências de checagem", "P", "A Justiça Eleitoral informa as regras; as agências de checagem conferem se a notícia é verdadeira."], ["Repassar na hora o vídeo que deu raiva", "E", "Boatos usam emoções fortes."],
        ["Desconfiar do que dá raiva ou medo", "P", "Emoção forte é sinal de alerta."], ["Repassar “só por garantia”, sem conferir", "E", "Quem repassa ajuda o boato a crescer."], ["Respeitar quem vota diferente", "P", "Na democracia, cada pessoa escolhe o seu voto."]],
      "Eleitor bem informado! 🗳️", "Conferir, desconfiar do que dá raiva ou medo, não repassar sem conferir e respeitar quem vota diferente."),
    VIDA(
      ["Quem organiza as eleições no Brasil é…", ["A Justiça Eleitoral, com o TSE", "O grupo da família", "A escola"], "É a <b>Justiça Eleitoral</b>, com o <b>TSE</b>."],
      ["Sua prima fez 16 anos e quer votar. O que você diz a ela?", ["Pode, mas não é obrigada", "Só com 18 anos", "É obrigada, senão paga multa"], "Aos 16 e 17 anos o voto é <b>facultativo</b>: ela escolhe."],
      ["No fim da votação, a urna eletrônica imprime o…", ["Boletim de urna", "Título de eleitor", "Boleto"], "O <b>boletim de urna</b>."])
  ];
  mais("m8", "desafio",
    sin("🚨 Sinais de desinformação", "Marque só as atitudes certas <b>antes de repassar</b> algo sobre a eleição.",
      ["Conferir na Justiça Eleitoral", "Procurar nas agências de checagem", "Desconfiar do que dá raiva ou medo"],
      [["Repassar porque veio de alguém da família", "Quem repassa sem conferir ajuda o boato."], ["Acreditar porque o vídeo parece real", "Pode ser um deepfake."]],
      "Desinformação circula de todos os lados: confira sempre."));
  mais("m8", "turbo",
    mem("🧩 Jogo da memória das eleições", [["TSE", "Tribunal Superior Eleitoral"], ["Urna eletrônica", "Registra os votos desde 1996"], ["Boletim de urna", "O total de votos daquela urna"],
      ["Voto facultativo", "Aos 16 e 17 anos"], ["e-Título", "O título de eleitor no celular"], ["Desinformação", "Boatos, montagens e vídeos falsos"]],
      "Informação confiável é parte da democracia."));
})();

/* ---------- ✨ Melhorias do 3º bimestre (27/12/2026, "Autorizo"): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-9ano-2027-3bim"]; if (!A) return;
  const poe = (m, nivel, i, ...novas) => A[m][nivel].splice(i, 0, ...novas);                                 // entra na posição i
  const tira = (m, nivel, i) => A[m][nivel].splice(i, 1)[0];
  const bonus = (m, b) => { b.titulo = "⭐ Bônus: " + b.titulo.replace(/^\S+\s(?=[A-ZÁÉÍÓÚ])/u, x => /[a-zà-ú]/i.test(x) ? x : ""); b.titulo = b.titulo.replace(/: (.)/u, (x, c) => ": " + c.toUpperCase()); delete b.maisTempo; A[m].bonus = [b]; };
  const M = (titulo, app, botoes, texto, itens, explicacao) => ({ tipo: "mensagens", titulo, app, enunciado: "<p>" + texto + "</p>", botoes: botoes.map(([id, rot]) => ({ id, rot })), itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), explicacao });
  const C = (titulo, texto, cats, itens, explicacao) => ({ tipo: "classificar", titulo, enunciado: "<p>" + texto + "</p>", categorias: cats.map(([id, rot, ic, desc]) => ({ id, rot, ic, desc })), itens: itens.map(([t, ic, c]) => ({ t, ic, c })), explicacao });
  const L = (titulo, texto, pares, explicacao) => ({ tipo: "ligar", titulo, enunciado: "<p>" + texto + "</p>", pares: pares.map(([a, b]) => ({ a, b })), explicacao });
  const O = (titulo, texto, itens, dica, explicacao) => ({ tipo: "ordenar", titulo, enunciado: "<p>" + texto + "</p>", itens, dicas: [dica], explicacao });
  const S = (titulo, texto, ops, dica, explicacao) => ({ tipo: "sinais", titulo, enunciado: "<p>" + texto + "</p>", opcoes: ops.map(([t, x]) => x === true ? { t, certo: true } : { t, certo: false, why: x }), dicas: [dica], explicacao });
  const T = (titulo, texto, colunas, linhas, dica, explicacao) => ({ tipo: "tabela", titulo, enunciado: "<p>" + texto + "</p>", colunas, linhas: linhas.map(([t, op, r]) => [t, op ? { op, r } : { r }]), dicas: [dica], explicacao });
  const de = (m, x) => Object.assign(x, { de: m });

  /* M1 · método */
  bonus("m1", tira("m1", "turbo", 1)); A.m1.turbo = [];   // a memória das soluções repetia o Básico
  A.m1.desafio.push(M("Precisa mesmo de tecnologia?", "🏙️ Problemas do bairro", [["T", "💻 Tecnologia ajuda"], ["C", "🤝 Uma conversa resolve"]], "A tecnologia ajuda quando <strong>organiza informações, avisa muita gente ou mostra dados</strong>.", [["O vizinho ouve música alta à noite.", "C", "Uma conversa com respeito vem primeiro."], ["Saber em que ruas mais lâmpadas queimam.", "T", "Um mapa ou uma planilha organiza."], ["Avisar 300 famílias que a aula foi cancelada.", "T", "Uma mensagem automática chega a todas."], ["Dois colegas querem a mesma mesa.", "C", "Os dois combinam na hora."], ["Descobrir a que hora o rio começa a subir.", "T", "Um sensor mede sozinho, até de madrugada."]], "Nem todo problema pede aplicativo. Escolher bem também é pensar como programador."));
  A.m1.turbo.push(T("🔢 Por onde começar?", "Um jeito de comparar problemas: <strong>multiplique</strong> as pessoas afetadas pelos dias do mês em que ele acontece (dados inventados).", ["Problema", "Resultado"], [["Rua escura: 50 pessoas, 30 dias", null, "1500"], ["Poça na chuva: 200 pessoas, 4 dias", null, "800"], ["Ônibus atrasado: 40 pessoas, 25 dias", null, "1000"], ["Por esta conta, qual vem primeiro?", ["Rua escura", "Poça na chuva", "Ônibus atrasado"], "Rua escura"]], "50 × 30: faça 5 × 3 e ponha os dois zeros.", "1500, 800 e 1000: a rua escura afeta menos gente por dia do que a poça, mas acontece todo dia. O número ajuda a decidir; o perigo de cada caso também conta."),
  C("Decomponha: lixo na rua fora do dia", "Separe as anotações da turma nas partes do método.", [["Q", "Quem sofre?", "🙋", "pessoas afetadas"], ["D", "Que dados?", "📊", "o que medir"], ["S", "Que solução?", "💡", "o que fazer"]], [["Moradores e garis", "🧑‍🔧", "Q"], ["Em que dia o caminhão passa em cada rua", "🚛", "D"], ["Mensagem na véspera da coleta", "💬", "S"], ["Crianças que brincam na calçada", "🧒", "Q"], ["Quantos sacos aparecem fora do dia", "🗑️", "D"], ["Placa com o dia da coleta", "🪧", "S"]], "Uma lista bagunçada virou um plano: isso é decomposição."),
  S("🧪 Testar de verdade", "O aplicativo da turma está quase pronto. Marque o que é um <strong>bom teste</strong>.", [["Pedir a uma pessoa idosa que use, e observar", true], ["Perguntar o que ficou difícil", true], ["Mudar e testar de novo", true], ["Mostrar só para amigos que elogiam tudo", "Elogio não mostra o que precisa melhorar."], ["Só mostrar quando estiver perfeito", "Sem teste, nunca se sabe se está bom."]], "Quem vai usar precisa testar.", "Observar, perguntar, mudar e testar de novo: o passo 6 volta para o começo."));

  /* M2 · dados abertos */
  bonus("m2", tira("m2", "turbo", 0));
  A.m2.desafio.push(T("🔢 Tire mais da tabela", "Pedidos (inventados): <strong>Flores 12 · Rio 7 · Novo 15 · Serra 6</strong>. Total: 40. Faça as contas; a média é o total <strong>dividido</strong> pelos 4 bairros.", ["Pergunta", "Resposta"], [["Quantos pedidos o Novo tem a mais que o da Serra?", null, "9"], ["Qual é a média por bairro?", null, "10"], ["Quantos bairros ficaram acima da média?", null, "2"], ["Consertando 5 por dia, em quantos dias os 40 ficam prontos?", null, "8"]], "Média: 40 ÷ 4.", "15 − 6 = 9 · 40 ÷ 4 = 10 · Flores e Novo passam de 10 · 40 ÷ 5 = 8 dias. A mesma tabela responde a muitas perguntas."));
  A.m2.turbo.push(S("O que a tabela permite concluir?", "Tabela: <strong>Flores 12 · Rio 7 · Novo 15 · Serra 6</strong> pedidos no mês. Marque só o que os dados <strong>mostram</strong>.", [["O Bairro Novo fez mais pedidos neste mês", true], ["Rio e Serra, juntos, têm menos pedidos que o Novo", true], ["A tabela não diz o tamanho de cada bairro", true], ["No mês que vem, será tudo igual", "A tabela só fala deste mês."], ["No Bairro da Serra, não há lâmpada queimada", "Há 6 pedidos lá. E pode haver quem não pediu."]], "Só vale o que está nos números.", "7 + 6 = 13, menos que 15. Dado bom não fala mais do que mostra: cuidado com a conclusão apressada."),
  M("Pode publicar? (com a Missão 1 🔁)", "📂 Dados do projeto da turma", [["S", "✅ Pode publicar"], ["N", "🙈 Tire os dados pessoais antes"]], "A turma vai publicar os dados do projeto. O que precisa de cuidado?", [["Quantas lâmpadas queimadas há em cada rua", "S", "Não identifica ninguém."], ["Nome e telefone de quem fez cada pedido", "N", "São dados pessoais."], ["O gasto da prefeitura com lâmpadas", "S", "É dado aberto."], ["O endereço da casa de quem reclamou", "N", "Mostra onde a pessoa mora."], ["A média de dias até o conserto", "S", "É um número da cidade."]], "Junte e conte: o número ajuda a todos. O nome fica protegido."));

  /* M3 · desigualdade digital */
  bonus("m3", tira("m3", "turbo", 0)); A.m3.turbo = []; tira("m3", "desafio", 1);   // a lista do que diminui já está no Básico
  A.m3.desafio.push(C("Cada parte pede uma solução", "A solução ajuda mais em qual parte da desigualdade digital?", [["A", "Acesso", "📱", "ter aparelho e internet"], ["Q", "Qualidade", "⚡", "conexão e aparelho bons"], ["H", "Habilidade", "🧠", "saber usar"]], [["Levar internet ao povoado que não tem sinal", "📡", "A"], ["Curso de celular para os avós", "👵", "H"], ["Trocar a conexão que cai toda hora", "🔌", "Q"], ["Doar computador a quem não tem nenhum", "💻", "A"], ["Oficina para reconhecer golpes", "🎣", "H"], ["Um aparelho para cada irmão, em vez de um para quatro", "👨‍👩‍👧‍👦", "Q"]], "Dar o aparelho não basta: sem conexão boa e sem saber usar, a desigualdade continua."),
  T("🔢 Os números do mundo", "Em 2025, de cada <strong>100</strong> pessoas, estavam conectadas <strong>94</strong> nos países ricos e <strong>23</strong> nos mais pobres. <strong>Tire</strong> de 100 para achar quem está fora. Depois, <strong>subtraia</strong> os conectados: 94 − 23.", ["De cada 100 pessoas…", "Quantas"], [["Fora da internet nos países ricos", null, "6"], ["Fora da internet nos países mais pobres", null, "77"], ["Diferença de conectados entre os dois", null, "71"]], "100 menos os conectados.", "100 − 94 = 6 · 100 − 23 = 77 · 94 − 23 = 71. Nascer num lugar ou em outro muda muito a chance de estar conectado."));
  A.m3.turbo.push(M("Igual ou com equidade?", "⚖️ Como dividir?", [["E", "⚖️ Equidade"], ["I", "➖ Igual para todos"]], "Equidade é dar <strong>mais apoio a quem tem menos</strong>.", [["5 computadores para cada escola, sem olhar quantos alunos ela tem", "I", "Todas recebem o mesmo."], ["Mais computadores para a escola que não tem nenhum", "E", "Quem tem menos recebe mais."], ["Wi-Fi gratuito primeiro no povoado sem internet", "E", "Começa por quem está fora."], ["Uma aula extra para quem nunca usou o computador", "E", "Apoio a mais para chegar junto."], ["O mesmo folheto entregue em todas as casas", "I", "Todos recebem igual."]], "Às vezes, dar igual é certo. Mas, quando alguns estão muito atrás, só o apoio a mais faz todos chegarem juntos."),
  T("🔢 A conta do laboratório", "Uma turma de <strong>30 alunos</strong> usa um laboratório com <strong>15 computadores</strong>, em aulas de <strong>50 minutos</strong>. <strong>Divida</strong>.", ["Situação", "Resposta"], [["Alunos por computador", null, "2"], ["Minutos de uso para cada um, revezando", null, "25"], ["5 computadores quebraram: alunos por computador", null, "3"], ["Quantos computadores faltam para ter 1 por aluno, com os 15 funcionando?", null, "15"]], "30 ÷ 15 e depois 50 ÷ 2.", "30 ÷ 15 = 2 · 50 ÷ 2 = 25 · 30 ÷ 10 = 3 · 30 − 15 = 15. Aparelho quebrado também é desigualdade: consertar conta!"),
  S("Onde pôr o Wi-Fi gratuito? (com as Missões 1 e 2 🔁)", "A cidade só pode instalar em 3 lugares. Que <strong>dados</strong> ajudam a escolher?", [["Quantas casas de cada bairro têm internet", true], ["Quantas pessoas moram em cada bairro", true], ["Onde ficam as escolas e as praças", true], ["O nome e a senha de cada morador", "É dado pessoal, e a senha nunca se pede."], ["A cor das casas de cada rua", "Não ajuda na decisão."]], "Quem sofre mais? Onde muita gente passa?", "Quem está sem internet, quantos são e onde se reúnem: com esses dados, a escolha tem equidade."));

  /* M4 · trabalho */
  bonus("m4", tira("m4", "turbo", 0)); A.m4.turbo = [];   // as habilidades humanas já estão no Básico
  A.m4.desafio.push(M("Proposta possível ou vaga?", "🗳️ Ideias da turma", [["P", "✅ Ação possível"], ["V", "🌫️ Vaga demais"]], "Boa proposta diz <strong>o que fazer</strong>, onde, quando ou para quem.", [["“Alguém devia resolver isso.”", "V", "Quem? Como?"], ["“Curso gratuito à noite, na escola, para quem perdeu a vaga.”", "P", "Diz o quê, quando, onde e para quem."], ["“As pessoas precisam se conscientizar.”", "V", "Não diz o que fazer."], ["“Combinar que mensagem de trabalho só vai até as 20h.”", "P", "É clara e dá para cumprir."], ["“Caixa de coleta de pilhas na entrada da escola, toda sexta.”", "P", "Lugar e dia certos."]], "Desafio, quem é afetado e ação possível: com os três passos, a ideia sai do papel."));
  A.m4.turbo.push(T("🔢 A máquina e o caixa", "Uma pessoa no caixa atende <strong>20 clientes por hora</strong>; a máquina, <strong>30</strong>. O dia tem <strong>8 horas</strong>. <strong>Multiplique</strong>.", ["Situação", "Clientes"], [["A pessoa, num dia", null, "160"], ["A máquina, num dia", null, "240"], ["A máquina, num dia em que ficou 3 horas quebrada", null, "150"], ["A pessoa e a máquina juntas, num dia normal", null, "400"]], "Com 3 horas paradas, sobram 5 horas.", "20 × 8 = 160 · 30 × 8 = 240 · 30 × 5 = 150 · 160 + 240 = 400. A máquina é rápida, mas alguém precisa consertar, e juntas elas atendem mais."),
  M("Pessoa, máquina ou os dois?", "👥 Quem faz melhor?", [["P", "🧑 Pessoa"], ["M", "🤖 Máquina"], ["J", "🤝 Os dois juntos"]], "Nem sempre é um <strong>ou</strong> outro.", [["Somar 10 mil notas fiscais", "M", "Repetitivo e com muitos números."], ["Acalmar um cliente que está chorando", "P", "Pede empatia."], ["O programa mostra o defeito do carro, e o mecânico decide o conserto", "J", "A máquina acha; a pessoa resolve."], ["O tradutor automático traduz, e a professora corrige o sentido", "J", "Um acelera; a outra cuida da qualidade."], ["Criar uma brincadeira nova para a festa", "P", "Pede criatividade."]], "O trabalho do futuro costuma ser em dupla: a máquina repete e calcula; a pessoa decide, cria e cuida."),
  S("Trabalho e desigualdade (com a Missão 3 🔁)", "Marque o que é <strong>verdade</strong>.", [["Quem não tem internet perde vagas que só aparecem on-line", true], ["Curso gratuito ajuda quem perdeu a vaga a recomeçar", true], ["O teletrabalho precisa de uma conexão boa", true], ["A automação afeta todo mundo do mesmo jeito", "Quem faz tarefa repetitiva é mais afetado."], ["Quem sabe tecnologia não precisa de habilidade humana", "As duas se completam."]], "Pense em acesso, qualidade e habilidade.", "A desigualdade digital vira desigualdade no emprego. Por isso, internet e curso também são política de trabalho."));

  /* M5 · inteligência artificial */
  bonus("m5", tira("m5", "turbo", 1)); tira("m5", "desafio", 2);   // repetia a 1ª tarefa do Desafio
  A.m5.desafio.push(M("Treino bom ou com viés?", "🧪 Exemplos usados no treino", [["B", "✅ Treino bom"], ["V", "⚠️ Vai ter viés"]], "A IA só conhece o que viu nos exemplos. Como vai ficar cada uma?", [["Vozes de pessoas de todas as regiões do Brasil", "B", "Exemplos variados."], ["Só vozes de adultos, para um aplicativo de crianças", "V", "Vai errar com voz de criança."], ["Fotos de ruas com sol, com chuva e à noite", "B", "Conhece várias situações."], ["Só fotos de gatos pretos, para reconhecer qualquer gato", "V", "Vai errar com gatos de outras cores."]], "Pergunte sempre: quem ou o que ficou <strong>de fora</strong> dos exemplos?"));
  A.m5.turbo.push(T("🔢 O viés em números", "Uma IA aprende a separar gatos e cachorros com <strong>90 fotos de gatos</strong> e <strong>10 de cachorros</strong>. <strong>Some</strong> e compare.", ["Pergunta", "Resposta"], [["Quantas fotos ao todo?", null, "100"], ["Com quem ela deve errar mais?", ["Gatos", "Cachorros"], "Cachorros"], ["Quantas fotos de cachorros faltam para igualar?", null, "80"], ["Se ela responder “gato” para todas as 100 fotos, quantas acerta?", null, "90"]], "Para igualar, os dois grupos precisam ter 90.", "90 + 10 = 100 · 90 − 10 = 80. E veja o perigo: chutando sempre “gato”, ela acerta 90 de 100 e parece boa, sem ter aprendido nada sobre cachorros!"),
  M("Uso honesto da IA?", "🏫 Trabalho de História", [["H", "✅ Honesto e seguro"], ["N", "🚫 Não pode"]], "Cada aluno usou o chatbot de um jeito.", [["Pediu para explicar de outro jeito o que não entendeu.", "H", "Usou para estudar."], ["Copiou a resposta inteira e entregou como sua.", "N", "Não aprendeu, e pode ser plágio."], ["Conferiu a data no livro antes de usar.", "H", "A IA pode inventar."], ["Mandou a foto do próprio documento para o chatbot.", "N", "Dado pessoal não vai para o chatbot."], ["Escreveu o texto e contou que pediu ideias à IA.", "H", "Foi honesto com o professor."]], "Conferir, estudar, proteger os dados e contar que usou: as quatro regras."),
  S("📷 Câmeras que reconhecem rostos (com a Missão 2 🔁)", "A cidade quer instalar. Que perguntas a turma deve fazer?", [["Onde os dados do rosto ficam guardados?", true], ["Por quanto tempo ficam guardados?", true], ["Ela erra mais com algum grupo de pessoas?", true], ["A câmera combina com a cor da praça?", "A cor não protege os dados de ninguém."], ["Qual é a marca preferida do prefeito?", "Não protege ninguém."]], "Pense em dados pessoais e em viés.", "Guarda, tempo e erro: perguntar isso é ser cidadão na era da IA."));

  /* M6 · meio ambiente */
  bonus("m6", tira("m6", "turbo", 1)); A.m6.turbo = []; tira("m6", "desafio", 1);   // as atitudes já estão no Básico
  A.m6.desafio.push(M("Consertar, doar ou levar à coleta?", "♻️ A gaveta de eletrônicos", [["C", "🔧 Consertar"], ["D", "🎁 Doar"], ["P", "♻️ Ponto de coleta"]], "A família abriu a gaveta. Qual é o melhor destino de cada um?", [["Pilhas gastas", "P", "Não têm conserto e contaminam a terra."], ["Um tablet que liga bem, mas ninguém usa", "D", "Ainda serve para alguém."], ["O fone com o fio solto", "C", "Um conserto simples resolve."], ["O carregador queimado, sem conserto", "P", "É lixo eletrônico."], ["O computador lento, que só precisa de limpeza", "C", "Ganha mais vida."]], "Consertar, depois doar e, por último, a coleta. No lixo comum, nunca."),
  T("🔢 Lendo os números do desmatamento", "Dados <strong>inventados</strong>, em km²: <strong>ano 1: 100 · ano 2: 80 · ano 3: 90</strong>. <strong>Some</strong> e compare.", ["Pergunta", "Resposta"], [["Total dos três anos", null, "270"], ["Quanto diminuiu do ano 1 para o ano 2", null, "20"], ["Quanto aumentou do ano 2 para o ano 3", null, "10"], ["Que sistema do INPE calcula o total do ano?", ["DETER", "PRODES"], "PRODES"]], "DETER é de alerta; PRODES, de ano.", "100 + 80 + 90 = 270 · 100 − 80 = 20 · 90 − 80 = 10. O PRODES mostra se o ano foi melhor ou pior; o DETER avisa a tempo de agir."));
  A.m6.turbo.push(T("🔢 Quanto dura um celular?", "Compare quem troca de celular <strong>a cada 2 anos</strong> com quem troca <strong>a cada 4</strong>, durante <strong>12 anos</strong>. <strong>Divida</strong>.", ["Situação", "Celulares"], [["Trocando a cada 2 anos", null, "6"], ["Trocando a cada 4 anos", null, "3"], ["Quantos cada pessoa evita de jogar fora", null, "3"], ["Quantos uma turma de 30 alunos evita", null, "90"]], "12 ÷ 2 e 12 ÷ 4.", "12 ÷ 2 = 6 · 12 ÷ 4 = 3 · 6 − 3 = 3 · 3 × 30 = 90. Usar por mais tempo é a atitude mais simples e a que mais evita lixo."),
  M("Um lado ou os dois? (com a Missão 5 🔁)", "⚖️ A tecnologia e o planeta", [["A", "🌱 Só ajuda"], ["P", "⚠️ Só prejudica"], ["D", "🔁 Os dois lados"]], "Muitas tecnologias ajudam <strong>e</strong> custam caro para a natureza.", [["A IA prevê pragas na plantação, e o treino dela gasta muita energia.", "D", "Ajuda o agricultor, mas tem um custo."], ["Pilha jogada no rio.", "P", "Só contamina."], ["Desligar os monitores no recreio.", "A", "Economiza energia, sem custo."], ["O data center guarda aulas on-line e usa muita água para resfriar.", "D", "É útil e gasta."], ["Trocar de celular só porque saiu outro modelo.", "P", "Mais lixo e mais mineração, sem precisar."]], "Pensar nos dois lados ajuda a escolher melhor: usar quando vale a pena e gastar menos."),
  S("Antes de doar o celular (com a segurança do 2º bimestre 🔁)", "Doar é ótimo, mas os seus dados não vão junto. O que fazer antes?", [["Copiar as fotos para outro lugar", true], ["Sair de todas as contas", true], ["Apagar tudo do aparelho", true], ["Deixar a senha num papel para quem receber", "Quem recebe cria as contas dele."], ["Entregar com o seu e-mail aberto", "A pessoa veria todas as suas mensagens."]], "Backup, contas e limpeza.", "Primeiro a cópia, depois sair das contas e apagar tudo. Aí, sim, o aparelho começa vida nova."));

  /* M7 · acessibilidade */
  bonus("m7", tira("m7", "turbo", 0)); A.m7.turbo = []; tira("m7", "desafio", 1);   // a memória e a 2ª lista repetiam as tarefas de antes
  A.m7.desafio.push(M("Quem fica de fora?", "🌐 Problemas encontrados no site", [["V", "👁️ Quem não enxerga"], ["O", "👂 Quem não ouve"], ["T", "🖐️ Quem não usa o mouse"]], "Cada falha deixa alguém de fora. Quem?", [["Foto sem descrição", "V", "O leitor de tela não tem o que ler."], ["Vídeo sem legenda", "O", "A fala se perde."], ["Menu que só abre com o mouse", "T", "O teclado também precisa funcionar."], ["Aviso dado só por áudio", "O", "Falta o texto."], ["Botão que é só um desenho, sem nome", "V", "O leitor de tela não sabe o que é."]], "Descrição, legenda e teclado: três cuidados simples que incluem muita gente."),
  T("🖼️ O melhor texto alternativo", "O leitor de tela vai ler a descrição em voz alta. Qual ajuda mais?", ["A foto", "Descrição"], [["O time de futsal com a taça", ["“foto123.jpg”", "“Time de futsal da escola levanta a taça na quadra”", "“Que lindo!”"], "“Time de futsal da escola levanta a taça na quadra”"], ["O cartaz da feira de ciências", ["“Cartaz: Feira de Ciências, 12 de agosto, às 8h, no pátio”", "“Cartaz colorido”", "“Clique aqui”"], "“Cartaz: Feira de Ciências, 12 de agosto, às 8h, no pátio”"], ["Um gráfico que mostra a chuva subindo", ["“Gráfico”", "“Imagem de números”", "“Gráfico: a chuva sobe de 50 para 90 mm em três meses”"], "“Gráfico: a chuva sobe de 50 para 90 mm em três meses”"]], "Feche os olhos e imagine só ouvindo a frase.", "A boa descrição diz o que importa na imagem: quem, o quê, onde e, no cartaz, a informação escrita."));
  A.m7.turbo.push(O("Um vídeo para todo mundo", "A turma vai publicar o vídeo da feira com legenda. Coloque em ordem.", ["Gravar o vídeo com som claro", "Gerar a legenda automática", "Corrigir os erros da legenda", "Pedir a um colega que assista sem som, já com a legenda corrigida", "Publicar o vídeo"], "O colega testa a legenda já corrigida.", "Gravar → legendar → corrigir → testar → publicar. O teste sem som mostra se a legenda dá conta."),
  T("🔢 Quanto custa legendar?", "Corrigir a legenda leva <strong>4 minutos para cada minuto</strong> de vídeo. <strong>Multiplique</strong>.", ["Situação", "Minutos"], [["Um vídeo de 10 minutos", null, "40"], ["3 vídeos de 5 minutos: total de vídeo", null, "15"], ["Tempo para corrigir esses 3 vídeos", null, "60"], ["Dividindo entre 4 alunos, quanto para cada um?", null, "15"]], "3 × 5 = 15 minutos de vídeo.", "10 × 4 = 40 · 3 × 5 = 15 · 15 × 4 = 60 · 60 ÷ 4 = 15. Em equipe, 15 minutos de cada um incluem muita gente."),
  S("Tudo se liga (com as Missões 3 e 5 🔁)", "Marque o que é <strong>verdade</strong>.", [["A IA escreve a legenda, e uma pessoa confere", true], ["Acessibilidade diminui a desigualdade digital", true], ["O leitor de tela precisa da descrição da foto", true], ["A legenda automática nunca erra", "A IA também erra: confira os nomes."], ["Acessibilidade só serve para pessoas com deficiência", "A legenda ajuda até quem está num lugar barulhento."]], "Lembre: a IA também erra.", "Tecnologia, mais uma pessoa que confere, mais respeito: isso é inclusão."));

  /* M8 · eleições e informação */
  bonus("m8", tira("m8", "turbo", 1)); { const comp = tira("m8", "turbo", 0); tira("m8", "desafio", 1); A.m8.desafio.push(comp,   // as atitudes já estão no Básico
    T("🎂 Pode votar?", "Imagine que quem já pode votar tem o título em dia. O que vale para cada idade?", ["Idade", "O voto é"], [["15 anos", ["ainda não pode", "opcional", "obrigatório"], "ainda não pode"], ["16 anos", ["ainda não pode", "opcional", "obrigatório"], "opcional"], ["30 anos", ["ainda não pode", "opcional", "obrigatório"], "obrigatório"], ["75 anos", ["ainda não pode", "opcional", "obrigatório"], "opcional"]], "Releia a linha “Idade para votar” do 💡 Para começar.", "Antes dos 16, ainda não. Aos 16 e 17, vota quem quiser. Dos 18 em diante, é obrigatório, e depois dos 70 volta a ser opcional.")); }
  A.m8.turbo.push(T("🧾 Leia o boletim de urna", "Eleição <strong>inventada</strong> do grêmio da escola: <strong>Chapa Azul 120 · Chapa Verde 95 · brancos e nulos 15</strong>. Podiam votar <strong>250</strong> alunos. <strong>Some</strong> e compare.", ["Pergunta", "Votos"], [["Quantos votaram ao todo?", null, "230"], ["Diferença entre as duas chapas", null, "25"], ["Quantos alunos não votaram?", null, "20"]], "Some as três linhas do boletim.", "120 + 95 + 15 = 230 · 120 − 95 = 25 · 250 − 230 = 20. O boletim existe para qualquer pessoa poder conferir o total."),
  M("Que emoção o boato usa?", "📲 Mensagens que chegam em toda eleição", [["R", "😡 Raiva"], ["E", "😨 Medo"], ["P", "⏰ Pressa"]], "Boato mexe com a gente para ser repassado. Que botão ele aperta?", [["“É revoltante! Olhem isso e divulguem!”", "R", "Quer que você se irrite."], ["“Repasse antes que apaguem!”", "P", "Não quer que você confira."], ["“Vão acabar com tudo! Tenham medo!”", "E", "Assusta para espalhar."], ["“Só hoje dá tempo de avisar todo mundo!”", "P", "Pressa de novo."], ["“Que absurdo, que ódio!”", "R", "Com raiva, ninguém confere."]], "Sentiu raiva, medo ou pressa? Pare. É aí que se confere, seja qual for o lado."),
  S("O vídeo parece real… (com a Missão 5 🔁)", "Pode ser um deepfake feito com IA. O que ajuda a <strong>descobrir</strong>?", [["Procurar a mesma fala em fontes oficiais e jornais", true], ["Ver se as agências de checagem falaram dele", true], ["Reparar se a boca combina com a voz", true], ["Confiar, porque a voz é igualzinha", "A IA também imita a voz."], ["Perguntar só no grupo que mandou", "Todos viram a mesma mensagem."]], "Procure fora do lugar em que o vídeo apareceu.", "Fonte oficial, checagem e olhar atento. Enquanto não souber, não repasse."));

  /* Revisão */
  A.rv.desafio.push(de("m2", T("Desafio M2: leia a tabela", "Livros emprestados (inventado): <strong>6º ano 20 · 7º ano 35 · 8º ano 15 · 9º ano 30</strong>. <strong>Some</strong> e compare.", ["Pergunta", "Resposta"], [["Total de livros", null, "100"], ["Ano que mais pegou livros", ["6º ano", "7º ano", "9º ano"], "7º ano"], ["Quantos o 7º pegou a mais que o 8º", null, "20"]], "20 + 35 + 15 + 30.", "Total 100. O 7º ano lidera com 35, e 35 − 15 = 20.")),
    de("m3", C("Desafio M3: que parte falta?", "Separe os casos.", [["A", "Acesso", "📱", "não tem"], ["Q", "Qualidade", "⚡", "tem, mas é ruim"], ["H", "Habilidade", "🧠", "não sabe usar"]], [["Não há internet no povoado", "🏞️", "A"], ["O vídeo da aula trava o tempo todo", "⏳", "Q"], ["Tem celular, mas não sabe marcar a consulta", "🩺", "H"]], "Falta ter, falta ser bom ou falta saber.", "Sem sinal: acesso. Trava: qualidade. Não sabe marcar: habilidade.")),
    de("m5", M("Desafio M5: o chatbot e eu", "🤖 Regras da IA", [["S", "✅ Certo"], ["N", "🚫 Errado"]], "Julgue cada atitude.", [["Conferir a resposta em outra fonte", "S", "Ela pode inventar."], ["Colocar o meu endereço para a resposta ficar melhor", "N", "É dado pessoal."], ["Contar ao professor que usei", "S", "É ser honesto."]], "Conferir, proteger e ser honesto.")));
  poe("rv", "turbo", 0, de("m1", L("Turbo M1: que parte do método é esta?", "O problema é o <strong>ônibus atrasado</strong>. Ligue cada anotação à parte do método.", [["Os alunos que chegam tarde à aula", "Quem sofre"], ["A hora em que o ônibus passou em cada dia", "Que dados"], ["Mensagem que avisa o atraso", "Que solução"], ["Perguntar às famílias se o aviso ajudou", "Testar"]], "Quem sofre → dados → solução → teste: cada anotação tem o seu lugar no método.")),
    de("m4", L("Turbo M4: o que aconteceu?", "Ligue o exemplo ao que a tecnologia fez.", [["O aplicativo faz o que o caixa da agência fazia", "A tarefa foi automatizada"], ["O mecânico usa computador", "A profissão mudou"], ["Piloto de drone", "Surgiu uma profissão nova"], ["A vendedora atende de casa", "Trabalho a distância"]], "Automatizar, mudar, surgir e trabalhar de longe: quatro efeitos.")),
    de("m6", S("Turbo M6: menos lixo eletrônico", "Marque o que ajuda.", [["Consertar antes de trocar", true], ["Doar o que ainda funciona", true], ["Trocar de celular todo ano", "Mais lixo e mais mineração."], ["Pôr a bateria no lixo comum", "Ela contamina a terra e a água."]], "Quanto mais tempo de uso, melhor.", "Consertar e doar fazem o aparelho durar.")),
    de("m7", T("Turbo M7: que recurso ajuda?", "Escolha o recurso.", ["Quem", "Recurso"], [["Pessoa cega que quer ouvir a tela", ["leitor de tela", "legenda"], "leitor de tela"], ["Pessoa surda que vê um vídeo", ["alto contraste", "legenda"], "legenda"], ["Avó que não enxerga letra pequena", ["alto contraste e letra grande", "leitor de Libras"], "alto contraste e letra grande"]], "Ouvir, ler ou enxergar melhor?", "Leitor de tela lê; legenda escreve a fala; contraste e letra grande ajudam a enxergar.")),
    de("m8", M("Turbo M8: antes de repassar", "🗳️ Véspera de eleição", [["C", "🔎 Conferir antes"], ["R", "🚫 Não ajuda"]], "Que atitude protege a informação?", [["Olhar o site da Justiça Eleitoral", "C", "É a fonte oficial."], ["Repassar porque veio de um parente", "R", "Parente também se engana."], ["Procurar numa agência de checagem", "C", "Elas conferem boatos."]], "Fonte oficial e checagem, sempre, seja qual for o candidato.")));

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { permissoes: "Pergunte: sem essa permissão, o aplicativo ainda faz o que promete?", memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

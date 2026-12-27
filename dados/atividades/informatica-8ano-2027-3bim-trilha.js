/* ============================================================
   ATIVIDADES — Informática 8º ano — 3º bimestre de 2027 (Redes sociais) · TRILHA PASSO A PASSO
   Mesmas missões da turma, com um passo por vez, letra grande,
   quase tudo por clique e nenhuma digitação.
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
(function () {
PORTAL.registrarAtividades("informatica-8ano-2027-3bim-trilha", {

  m1: {
    pratica: [
      { tipo: "sinais", titulo: "O que a foto revela?",
        enunciado: "<p>A foto tem: <strong>uniforme da escola</strong>, <strong>número da casa</strong>, <strong>localização ligada</strong> e um <strong>cachorro</strong>.</p><p>Marque <strong>só</strong> o que pode expor você. Veja a tabela <strong>Na foto ou no post · O que revela</strong>.</p>",
        opcoes: [{ t: "Uniforme da escola", certo: true }, { t: "Número da casa", certo: true }, { t: "Localização ligada", certo: true }, { t: "O cachorro", certo: false }],
        explicacao: "Uniforme, número da casa e localização expõem você." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · O que revela?",
        pares: [{ a: "🏫 Uniforme da escola", b: "Onde você estuda" }, { a: "🏠 Número da casa", b: "Onde você mora" }, { a: "📍 Localização ligada", b: "Onde você está agora" }],
        explicacao: "Uniforme = escola; número = casa; localização = agora." },
      { tipo: "escolha", titulo: "Passo 2 · A foto do colega",
        perguntas: [{ p: "Antes de postar a foto de um colega, eu:", opcoes: ["Peço permissão", "Posto logo"], certo: 0, why: "A imagem é dele." }],
        explicacao: "Peça permissão." },
      { tipo: "escolha", titulo: "Passo 3 · Dá para desfazer?",
        perguntas: [{ p: "Depois de compartilhar, alguém pode ter tirado:", opcoes: ["Print", "Férias"], certo: 0, why: "Print é a foto da tela." }],
        explicacao: "Print: por isso desfazer pode ser impossível." }
    ],
    vf: [{ v: false, corrigir: { trecho: "sempre dá para desfazer", opcoes: ["sempre dá para desfazer", "pode ser impossível desfazer", "a foto some sozinha"], certo: "pode ser impossível desfazer" } }, { v: true }, { v: true }]
  },

  m2: {
    pratica: [
      { tipo: "classificar", titulo: "Confiável ou alerta?",
        enunciado: "<p>Veja a tabela <strong>Pergunta · O que procurar</strong> e os sinais de alerta.</p>",
        categorias: [{ id: "C", rot: "👍 Confiável" }, { id: "A", rot: "⚠️ Alerta" }],
        itens: [{ t: "Notícia com autor e data", c: "C" }, { t: "“COMPARTILHE ANTES QUE APAGUEM!!!”", c: "A" }, { t: "Mensagem sem autor", c: "A" }],
        explicacao: "Autor e data = confiável; “!!!” e sem autor = alerta." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · O que procurar?",
        pares: [{ a: "👤 Quem escreveu?", b: "Um nome, um jornalista" }, { a: "📅 Quando?", b: "A data" }, { a: "🔁 Outras fontes confirmam?", b: "A mesma notícia em outros lugares" }],
        explicacao: "Quem, quando e outras fontes." },
      { tipo: "escolha", titulo: "Passo 2 · O que é fonte?",
        perguntas: [{ p: "Fonte é:", opcoes: ["De onde vem a informação", "O tamanho da letra"], certo: 0, why: "Quem disse? Onde saiu?" }],
        explicacao: "De onde vem a informação." },
      { tipo: "escolha", titulo: "Passo 3 · Sinal de alerta",
        perguntas: [{ p: "Qual é sinal de alerta?", opcoes: ["Sem autor e sem data", "Ter autor e data"], certo: 0, why: "Quem escreveu? Quando? Se não diz, desconfie." }],
        explicacao: "Sem autor e sem data." },
      { tipo: "ligar", titulo: "Passo 4 · A fonte serve para mim?", enunciado: "<p>Veja a tabela <strong>Critério · A pergunta</strong>.</p>", pares: [{ a: "🎯 Precisão", b: "Os detalhes estão certos?" }, { a: "📌 Relevância", b: "Fala do meu assunto?" }, { a: "👥 Adequação", b: "Serve para o meu nível?" }, { a: "🧩 Abrangência", b: "Mostra o assunto inteiro?" }], explicacao: "Precisão, relevância, adequação e abrangência." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "A data não importa", opcoes: ["A data não importa", "A data importa", "A data é só enfeite"], certo: "A data importa" } }, { v: true }]
  },

  m3: {
    pratica: [
      { tipo: "classificar", titulo: "Na bolha ou fora?",
        enunciado: "<p>Veja a tabela <strong>Na bolha · Fora da bolha</strong>.</p>",
        categorias: [{ id: "D", rot: "🔵 Na bolha" }, { id: "F", rot: "🌍 Fora da bolha" }],
        itens: [{ t: "Só vejo opiniões iguais", c: "D" }, { t: "Vejo opiniões diferentes", c: "F" }, { t: "Acho que todos concordam", c: "D" }],
        explicacao: "Só o igual = bolha; o diferente = fora." }
    ],
    basico: [
      { tipo: "sinais", titulo: "Passo 1 · O que fura a bolha?",
        enunciado: "<p>Marque <strong>só</strong> o que fura a bolha.</p>",
        opcoes: [{ t: "Seguir fontes diferentes", certo: true }, { t: "Procurar o outro lado", certo: true }, { t: "Curtir só o que concorda", certo: false }],
        explicacao: "Fontes diferentes e o outro lado." },
      { tipo: "ligar", titulo: "Passo 2 · O que significa?",
        enunciado: "<p>Veja o <strong>📖 O que significa?</strong>.</p>",
        pares: [{ a: "Bolha", b: "Só mostra o parecido" }, { a: "Viés", b: "Puxa o pensamento para um lado" }, { a: "Feed", b: "Lista de posts" }],
        explicacao: "Bolha, viés e feed." },
      { tipo: "escolha", titulo: "Passo 3 · Na bolha parece que…",
        perguntas: [{ p: "Na bolha, parece que:", opcoes: ["Todo mundo pensa igual", "Ninguém concorda"], certo: 0, why: "Só aparece quem pensa como eu." }],
        explicacao: "Todo mundo pensa igual." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "Fora da bolha, todos pensam igual", opcoes: ["Fora da bolha, todos pensam igual", "Fora da bolha, vejo opiniões diferentes", "Fora da bolha, ninguém pensa"], certo: "Fora da bolha, vejo opiniões diferentes" } }]
  },

  m4: {
    pratica: [
      { tipo: "classificar", titulo: "Tranquila ou atenção?",
        enunciado: "<p>Veja a tabela <strong>O que procurar · Exemplo de frase</strong>.</p>",
        categorias: [{ id: "T", rot: "👍 Tranquila" }, { id: "A", rot: "⚠️ Atenção" }],
        itens: [{ t: "“Você pode excluir sua conta.”", c: "T" }, { t: "“Podemos compartilhar com parceiros.”", c: "A" }, { t: "“Coletamos nome e localização.”", c: "A" }],
        explicacao: "Apagar a conta é bom; compartilhar e coletar localização pedem atenção." }
    ],
    basico: [
      { tipo: "escolha", titulo: "Passo 1 · “Li e aceito”",
        perguntas: [{ p: "Clicar em “Li e aceito” é aceitar:", opcoes: ["Um contrato", "Um presente"], certo: 0, why: "Vale mesmo sem ler." }],
        explicacao: "Um contrato." },
      { tipo: "ligar", titulo: "Passo 2 · O que significa?",
        enunciado: "<p>Veja o <strong>📖 O que significa?</strong>.</p>",
        pares: [{ a: "Termos de uso", b: "O contrato do aplicativo" }, { a: "LGPD", b: "Lei que protege os seus dados" }, { a: "Contrato", b: "Acordo com regras" }],
        explicacao: "Termos, LGPD e contrato." },
      { tipo: "escolha", titulo: "Passo 3 · A LGPD",
        perguntas: [{ p: "Pela LGPD, posso pedir para a empresa:", opcoes: ["Apagar os meus dados", "Apagar a internet"], certo: 0, why: "Os dados são meus." }],
        explicacao: "Apagar os meus dados." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "nunca falam dos meus dados", opcoes: ["nunca falam dos meus dados", "falam dos meus dados", "falam só de futebol"], certo: "falam dos meus dados" } }]
  },

  m5: {
    pratica: [
      { tipo: "classificar", titulo: "Faz sentido?",
        enunciado: "<p>Veja a tabela <strong>Aplicativo · Pede · Faz sentido?</strong>.</p>",
        categorias: [{ id: "S", rot: "✅ Faz sentido" }, { id: "N", rot: "❌ Não faz" }],
        itens: [{ t: "🗺️ Mapa pede a localização", c: "S" }, { t: "🔦 Lanterna pede os contatos", c: "N" }, { t: "🧮 Calculadora pede o microfone", c: "N" }],
        explicacao: "Mapa precisa da localização; lanterna e calculadora não precisam." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · O que significa?",
        enunciado: "<p>Veja o <strong>📖 O que significa?</strong>.</p>",
        pares: [{ a: "Localização", b: "Onde você está" }, { a: "Contatos", b: "A agenda de telefones" }, { a: "Permissão", b: "Deixar o aplicativo usar uma parte do celular" }],
        explicacao: "Localização, contatos e permissão." },
      { tipo: "escolha", titulo: "Passo 2 · A pergunta de ouro",
        perguntas: [{ p: "A pergunta de ouro é:", opcoes: ["Faz sentido?", "É colorido?"], certo: 0, why: "Lanterna precisa de contatos? Não!" }],
        explicacao: "Faz sentido?" },
      { tipo: "escolha", titulo: "Passo 3 · Posso negar?",
        perguntas: [{ p: "Uma permissão que não faz sentido, eu posso:", opcoes: ["Negar", "Só aceitar"], certo: 0, why: "Quem decide é você." }],
        explicacao: "Pode negar." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "precisa dos contatos", opcoes: ["precisa dos contatos", "não precisa dos contatos", "precisa das minhas fotos"], certo: "não precisa dos contatos" } }, { v: true }]
  },

  m6: {
    pratica: [
      { tipo: "classificar", titulo: "Ativa ou passiva?",
        enunciado: "<p>Veja a tabela <strong>Tipo · O que é · Exemplos</strong>.</p>",
        categorias: [{ id: "A", rot: "✍️ Ativa" }, { id: "P", rot: "👀 Passiva" }],
        itens: [{ t: "O comentário que você escreveu", c: "A" }, { t: "O histórico de pesquisa", c: "P" }, { t: "A curtida", c: "A" }, { t: "A localização", c: "P" }],
        explicacao: "Ativa: comentário e curtida. Passiva: histórico e localização." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · O que significa?",
        enunciado: "<p>Veja o <strong>📖 O que significa?</strong>.</p>",
        pares: [{ a: "Pegada digital", b: "Os rastros na internet" }, { a: "Rastro", b: "Marca de por onde você passou" }, { a: "Histórico", b: "O que você pesquisou" }],
        explicacao: "Pegada, rastro e histórico." },
      { tipo: "escolha", titulo: "Passo 2 · Quanto tempo fica?",
        perguntas: [{ p: "A pegada digital fica:", opcoes: ["Por muito tempo", "Um dia"], certo: 0, why: "O que está na internet pode ficar anos." }],
        explicacao: "Por muito tempo." },
      { tipo: "escolha", titulo: "Passo 3 · A pergunta",
        perguntas: [{ p: "Antes de postar, pergunte:", opcoes: ["Vou ter orgulho disso?", "Vai ter curtida?"], certo: 0, why: "O que está na internet fica." }],
        explicacao: "Teria orgulho daqui a 10 anos?" }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "some em um dia", opcoes: ["some em um dia", "fica por muito tempo", "some à noite"], certo: "fica por muito tempo" } }]
  },

  m7: {
    pratica: [
      { tipo: "ordenar", titulo: "Os passos da checagem",
        enunciado: "<p>Coloque na ordem da tabela <strong>Passo · O que fazer</strong>.</p>",
        itens: ["Desconfiar", "Ler além do título", "Ver a data", "Procurar em outras fontes"],
        explicacao: "Desconfiar → ler além do título → data → outras fontes." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Passo 1 · O que significa?",
        enunciado: "<p>Veja o <strong>📖 O que significa?</strong>.</p>",
        pares: [{ a: "Checagem", b: "Conferir se é verdade" }, { a: "Título", b: "A frase grande da notícia" }, { a: "Agência de checagem", b: "Jornalistas que conferem notícias" }],
        explicacao: "Checagem, título e agência." },
      { tipo: "escolha", titulo: "Passo 2 · O primeiro passo",
        perguntas: [{ p: "O primeiro passo é:", opcoes: ["Desconfiar", "Repassar"], certo: 0, why: "Será que é verdade?" }],
        explicacao: "Desconfiar." },
      { tipo: "escolha", titulo: "Passo 3 · Agência",
        perguntas: [{ p: "Uma agência de checagem é:", opcoes: ["Aos Fatos", "Corrente do grupo"], certo: 0, why: "Ela confere as notícias." }],
        explicacao: "Aos Fatos." }
    ],
    vf: [{ v: true }, { v: false, corrigir: { trecho: "Basta ler o título", opcoes: ["Basta ler o título", "É preciso ler além do título", "Basta ver a foto"], certo: "É preciso ler além do título" } }, { v: true }]
  },

  m8: {
    pratica: [
      { tipo: "ligar", titulo: "O que o algoritmo entende?",
        enunciado: "<p>Veja a tabela <strong>O que você faz · O que o algoritmo entende</strong>.</p>",
        pares: [{ a: "❤️ Curtir", b: "Mostre mais disso" }, { a: "🙅 “Não tenho interesse”", b: "Mostre menos disso" }],
        explicacao: "Curtir = mais; “Não tenho interesse” = menos." }
    ],
    basico: [
      { tipo: "classificar", titulo: "Passo 1 · Mais ou menos?",
        categorias: [{ id: "M", rot: "➕ Mais disso" }, { id: "N", rot: "➖ Menos disso" }],
        itens: [{ t: "Assistir até o fim", c: "M" }, { t: "“Não tenho interesse”", c: "N" }, { t: "Curtir", c: "M" }],
        explicacao: "Assistir e curtir = mais; “Não tenho interesse” = menos." },
      { tipo: "escolha", titulo: "Passo 2 · Quem escolhe?",
        perguntas: [{ p: "Quem escolhe o que aparece no feed é o:", opcoes: ["Algoritmo", "Teclado"], certo: 0, why: "É um programa que observa o que você curte." }],
        explicacao: "O algoritmo." },
      { tipo: "escolha", titulo: "Passo 3 · O que ele quer?",
        perguntas: [{ p: "O algoritmo quer que você:", opcoes: ["Fique mais tempo", "Saia logo"], certo: 0, why: "Mais tempo, mais propaganda." }],
        explicacao: "Fique mais tempo." }
    ],
    vf: [{ v: true }, { v: true }, { v: false, corrigir: { trecho: "quer que você saia logo do aplicativo", opcoes: ["quer que você saia logo do aplicativo", "quer que você fique mais tempo", "quer que você durma cedo"], certo: "quer que você fique mais tempo" } }]
  },

  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "escolha", de: "m1", titulo: "M1 · Compartilhar", perguntas: [{ p: "Antes de postar a foto de um colega, eu:", opcoes: ["Peço permissão", "Posto logo"], certo: 0, why: "A imagem é dele." }], explicacao: "Peço permissão." },
      { tipo: "relembre", de: "m2" },
      { tipo: "escolha", de: "m2", titulo: "M2 · Fontes", perguntas: [{ p: "Sinal de alerta:", opcoes: ["Sem autor e sem data", "Com autor e data"], certo: 0, why: "Sem saber quem e quando, desconfie." }], explicacao: "Sem autor e sem data." },
      { tipo: "relembre", de: "m3" },
      { tipo: "escolha", de: "m3", titulo: "M3 · Bolha", perguntas: [{ p: "Para furar a bolha:", opcoes: ["Fontes diferentes", "Curtir só o igual"], certo: 0, why: "Outras pessoas, outras ideias." }], explicacao: "Fontes diferentes." },
      { tipo: "relembre", de: "m4" },
      { tipo: "escolha", de: "m4", titulo: "M4 · Termos", perguntas: [{ p: "“Li e aceito” é aceitar:", opcoes: ["Um contrato", "Um presente"], certo: 0, why: "Um acordo com regras." }], explicacao: "Um contrato." },
      { tipo: "relembre", de: "m5" },
      { tipo: "classificar", de: "m5", titulo: "M5 · Permissões", categorias: [{ id: "S", rot: "Faz sentido" }, { id: "N", rot: "Não faz" }], itens: [{ t: "Mapa pede a localização", c: "S" }, { t: "Lanterna pede os contatos", c: "N" }], explicacao: "Só o que faz sentido." },
      { tipo: "relembre", de: "m6" },
      { tipo: "classificar", de: "m6", titulo: "M6 · Pegada", categorias: [{ id: "A", rot: "Ativa" }, { id: "P", rot: "Passiva" }], itens: [{ t: "Comentário", c: "A" }, { t: "Histórico", c: "P" }], explicacao: "Comentário = ativa; histórico = passiva." },
      { tipo: "relembre", de: "m7" },
      { tipo: "escolha", de: "m7", titulo: "M7 · Checagem", perguntas: [{ p: "O primeiro passo é:", opcoes: ["Desconfiar", "Repassar"], certo: 0, why: "Será que é verdade?" }], explicacao: "Desconfiar." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Algoritmo", perguntas: [{ p: "Curtir faz aparecer:", opcoes: ["Mais disso", "Menos disso"], certo: 0, why: "O aplicativo entende que você gostou." }], explicacao: "Mais disso." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) — sem dica; nota de 0 a 10 no Boletim ===== */
(function () {
  const A = PORTAL.atividades["informatica-8ano-2027-3bim-trilha"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "").replace(/^Passo \d+ · /, "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Compartilhar", [{ p: "O uniforme da escola mostra:", opcoes: ["Onde você estuda", "A sua idade"], certo: 0, why: "O nome da escola está escrito nele." }, { p: "Antes de postar a foto de um colega, eu:", opcoes: ["Posto logo", "Peço permissão"], certo: 1, why: "A imagem é dele." }]), pega("m1"),
    Q("m2", "Fontes", [{ p: "Fonte é:", opcoes: ["De onde vem a informação", "A cor do site"], certo: 0, why: "Quem disse? Onde saiu?" }, { p: "Mensagem sem autor e com “!!!” é:", opcoes: ["Confiável", "Sinal de alerta"], certo: 1, why: "Pare e confira." }]), pega("m2"),
    Q("m3", "Bolha", [{ p: "Na bolha, parece que:", opcoes: ["Todos pensam igual", "Ninguém concorda"], certo: 0, why: "Só aparece quem pensa como eu." }, { p: "Para furar a bolha:", opcoes: ["Curtir só o igual", "Seguir fontes diferentes"], certo: 1, why: "Outras pessoas, outras ideias." }]), pega("m3"),
    Q("m4", "Termos", [{ p: "“Li e aceito” é aceitar:", opcoes: ["Um contrato", "Um jogo"], certo: 0, why: "Um acordo com regras." }, { p: "Pela LGPD, posso pedir para:", opcoes: ["Apagar a internet", "Apagar os meus dados"], certo: 1, why: "Os dados são meus." }]), pega("m4"),
    Q("m5", "Permissões", [{ p: "O mapa pedir a localização:", opcoes: ["Faz sentido", "Não faz sentido"], certo: 0, why: "Ele precisa saber onde você está." }, { p: "A lanterna pedir os contatos:", opcoes: ["Faz sentido", "Não faz sentido"], certo: 1, why: "Ela só precisa da luz." }]), pega("m5"),
    Q("m6", "Pegada", [{ p: "Comentário é pegada:", opcoes: ["Ativa", "Passiva"], certo: 0, why: "Você publicou de propósito." }, { p: "A pegada fica:", opcoes: ["Um dia", "Por muito tempo"], certo: 1, why: "Pode ficar anos." }]), pega("m6"),
    Q("m7", "Checagem", [{ p: "O primeiro passo é:", opcoes: ["Desconfiar", "Repassar"], certo: 0, why: "Será que é verdade?" }, { p: "Basta ler o título?", opcoes: ["Sim", "Não"], certo: 1, why: "O título pode enganar." }]), pega("m7"),
    Q("m8", "Algoritmo", [{ p: "Quem escolhe o feed é o:", opcoes: ["Algoritmo", "Mouse"], certo: 0, why: "Ele observa o que você curte." }, { p: "“Não tenho interesse” mostra:", opcoes: ["Mais disso", "Menos disso"], certo: 1, why: "Você ensina o aplicativo." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL — 🧭 Trilha (21/11/2026, Etapa 3: 3º bimestre de 2027)
   Mesmo ❓ gancho da turma, "O que você já sabe?" na M1 e 🛠️ "Onde eu uso isso?" calmo
   (3 itens + 2 perguntas). Sem Desafio/Turbo na Trilha.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-8ano-2027-3bim-trilha"]; if (!A) return;
  const GANCHO = {"m1":{"html":"<p>📸 O Leo postou uma foto da turma na frente da escola, todos de uniforme, com a legenda “agora no pátio” e a localização ligada.</p><p>🤔 O que essa foto conta sobre ele e os amigos, sem ninguém perceber? Dá para apagar depois, se der problema?</p>"},"m2":{"html":"<p>📲 No grupo da família chegou: “URGENTE!!! A ESCOLA VAI FECHAR AMANHÃ, COMPARTILHE ANTES QUE APAGUEM!!!”. Sem nome, sem data, sem link.</p><p>🤔 Acreditar? Repassar? Como saber se é verdade?</p>"},"m3":{"html":"<p>⚽ Depois do clássico, cada torcida só acreditava nas notícias boas do próprio time e jurava que “todo mundo” concordava com ela.</p><p>🤔 Por que a gente acredita mais rápido no que combina com o que já pensa? E por que o celular parece mostrar só gente que concorda com a gente?</p>"},"m4":{"html":"<p>📝 Para jogar o jogo novo, a Bia clicou em <b>“Li e aceito”</b> sem ler nada. Uma semana depois, começou a ver propagandas de tênis em todo lugar.</p><p>🤔 O que ela aceitou? Aquele clique vale como contrato?</p>"},"m5":{"html":"<p>🔦 O Davi baixou um aplicativo de <b>lanterna</b>. Na hora de abrir, ele pediu acesso aos <b>contatos</b> e à <b>localização</b>.</p><p>🤔 Para que uma lanterna precisaria saber quem são os seus amigos e onde você está?</p>"},"m6":{"html":"<p>🔎 A prima da Júlia foi procurar um estágio. A empresa pesquisou o nome dela na internet e achou um comentário grosseiro que ela tinha escrito 5 anos antes.</p><p>🤔 Como um comentário tão velho ainda estava lá? O que mais fica guardado do que a gente faz na internet?</p>"},"m7":{"html":"<p>🌊 Uma foto de “enchente de hoje em Curionópolis” rodou o grupo da família. Mas tinha algo estranho: as placas da rua estavam escritas em outra língua.</p><p>🤔 Como descobrir de onde veio essa foto? E se for falsa, o que fazer?</p>"},"m8":{"html":"<p>📱 O Davi assistiu a 3 vídeos de gatinhos até o fim. No dia seguinte, o feed dele estava cheio de gatos!</p><p>🤔 Como o aplicativo “sabe” o que mostrar? Quem escolhe o que aparece primeiro no feed?</p>"}};
  Object.keys(GANCHO).forEach(m => { A[m].gancho = GANCHO[m]; });
  const perg = (titulo, ...ps) => ({ tipo: "escolha", titulo, enunciado: "<p>Use o que você aprendeu hoje. Leia com calma. 😉</p>", perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real?", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why]) => ({ de: "", t, c, why })), okMsg, explicacao: expl });
  const perm = (titulo, enun, itens, expl) => ({ tipo: "permissoes", titulo, enunciado: `<p>${enun}</p>`, itens: itens.map(([ic, app, pede, c, why]) => ({ ic, app, pede, c, why })), explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t]) => ({ ic, t })), okMsg, explicacao: expl });

  A.m1.lembra = [perg("🔍 O que você já sabe?",
    ["Uma foto da tela do celular é um…", ["Print", "Boleto"], "É o <b>print</b>."],
    ["Uma foto com o uniforme da escola mostra…", ["Onde você estuda", "A sua senha"], "Mostra <b>onde você estuda</b>."])];
  A.m1.lembra[0].enunciado = "<p>Responda o que você já sabe. Se não souber, tudo bem: o portal mostra onde está a resposta. 😉</p>";
  A.m1.aplicar = [
    msg("🛠️ Na vida real: compartilhar ou não?", "📲 Grupo da turma", [["S", "✅ Pode"], ["N", "🚫 Não"]], "Pergunte: é verdade? É meu? Protege as pessoas? Protege você?",
      [["A foto do cartaz que a sua equipe fez", "S", "É seu e não expõe ninguém."], ["O vídeo de um colega caindo, sem ele saber", "N", "Não é seu e pode humilhar."], ["Uma selfie com o número da sua casa", "N", "Mostra onde você mora."]],
      "Mandou bem! 📲", "Antes de compartilhar, faça as 4 perguntas."),
    VIDA(["Você postou e apagou depois. Está resolvido?", ["Talvez não", "Sim, sempre"], "Alguém pode ter tirado <b>print</b>."], ["Postar a foto de um colega…", ["Só depois de pedir permissão", "Sem perguntar nada"], "Peça <b>permissão</b> antes."])
  ];
  A.m2.aplicar = [
    msg("🛠️ Na vida real: confio ou desconfio?", "📰 Notícias", [["C", "✅ Mais confiável"], ["M", "⚠️ Desconfie"]], "Procure o autor, a data e os sinais de alerta.",
      [["Notícia de jornal com autor e data", "C", "Tem autor e data."], ["“URGENTE!!! COMPARTILHE ANTES QUE APAGUEM!!!”", "M", "Maiúsculas, “!!!” e pressa: alerta."], ["Mensagem sem autor e sem data", "M", "Sem autor e sem data: alerta."]],
      "Mandou bem! 📰", "Fonte é de onde vem a informação: confira quem escreveu, quando e se outras fontes confirmam."),
    VIDA(["“Compartilhe antes que apaguem” é…", ["Um sinal de alerta", "Uma prova de verdade"], "É <b>sinal de alerta</b>."], ["Para conferir se a notícia é velha, olhe…", ["A data", "A cor das letras"], "Olhe a <b>data</b>."])
  ];
  A.m3.aplicar = [
    msg("🛠️ Na vida real: bolha ou fora dela?", "📱 Rede social", [["D", "🔵 Fica na bolha"], ["F", "🌍 Fura a bolha"]], "Essa atitude fura a bolha?",
      [["Seguir só quem pensa igual a mim", "D", "Só vejo opiniões iguais."], ["Procurar o outro lado", "F", "Vejo opiniões diferentes."], ["Seguir fontes diferentes", "F", "Vejo outros pontos de vista."]],
      "Bolha furada! 🌍", "Para furar a bolha: seguir fontes diferentes e procurar o outro lado."),
    VIDA(["Na bolha, parece que…", ["Todo mundo pensa igual a você", "Ninguém usa a internet"], "Parece que <b>todo mundo pensa igual</b>."], ["Para furar a bolha, você pode…", ["Procurar o outro lado", "Ver só mais do mesmo"], "<b>Procure o outro lado</b>."])
  ];
  A.m4.aplicar = [
    msg("🛠️ Na vida real: o que diz a frase?", "📝 Termos de uso", [["D", "📋 Dados coletados"], ["C", "🤝 Compartilhamento"], ["X", "🗑️ Apagar a conta"]], "Cada frase dos termos fala de quê?",
      [["“Coletamos nome e localização.”", "D", "Fala dos dados coletados."], ["“Podemos compartilhar com parceiros.”", "C", "Outras empresas recebem os dados."], ["“Você pode excluir sua conta.”", "X", "Dá para sair."]],
      "Mandou bem! 📝", "Os termos falam dos seus dados: o que coletam e com quem compartilham."),
    VIDA(["Clicar em “Li e aceito” é…", ["Aceitar um contrato", "Só um botão sem valor"], "É aceitar um <b>contrato</b>."], ["Pela LGPD, você pode…", ["Pedir para apagar os seus dados", "Nunca saber nada dos seus dados"], "Pode pedir para <b>apagar os seus dados</b>."])
  ];
  A.m5.aplicar = [
    perm("🛠️ Na vida real: permitir ou negar?", "Pergunte: <b>faz sentido para o que o aplicativo faz?</b>",
      [["🗺️", "Mapa", "sua localização", "S", "Precisa saber onde você está."], ["🔦", "Lanterna", "seus contatos", "N", "Lanterna não precisa da agenda."], ["🧮", "Calculadora", "o microfone", "N", "Calculadora não precisa ouvir."]],
      "Só dê a permissão que faz sentido."),
    VIDA(["Permissão é…", ["Deixar usar uma parte do celular", "Comprar um aplicativo novo"], "É deixar usar <b>uma parte do celular</b>."], ["A pergunta de ouro é…", ["Faz sentido?", "É bonito?"], "<b>Faz sentido?</b>"])
  ];
  A.m6.aplicar = [
    msg("🛠️ Na vida real: ativa ou passiva?", "👣 Pegada digital", [["A", "✍️ Ativa"], ["P", "👀 Passiva"]], "Você publicou ou coletaram sem você ver?",
      [["Um comentário num vídeo", "A", "Você publicou."], ["A sua localização", "P", "Coletada sem você ver."], ["O seu histórico", "P", "Coletado sem você ver."]],
      "Mandou bem! 👣", "Ativa: o que você publica. Passiva: o que coletam sem você ver."),
    VIDA(["Antes de postar, pergunte…", ["“Vou ter orgulho disso?”", "“Vai ter curtida?”"], "Teria <b>orgulho daqui a 10 anos</b>?"], ["A pegada digital…", ["Fica por muito tempo", "Some no dia seguinte"], "Fica <b>por muito tempo</b>."])
  ];
  A.m7.aplicar = [
    rota("🛠️ Na vida real: checar a notícia", "Coloque os passos <b>na ordem</b>.",
      [["🤨", "Desconfiar"], ["📖", "Ler além do título"], ["📅", "Ver a data"], ["🌐", "Procurar em outras fontes"]],
      "Fato checado! ✅", "Desconfiar, ler além do título, ver a data e procurar em outras fontes."),
    VIDA(["A Agência Lupa e o Aos Fatos são…", ["Agências de checagem", "Jogos de celular"], "São <b>agências de checagem</b>."], ["O primeiro passo da checagem é…", ["Desconfiar", "Compartilhar"], "Primeiro, <b>desconfiar</b>."])
  ];
  A.m8.aplicar = [
    msg("🛠️ Na vida real: o que o algoritmo entende?", "📱 Feed", [["M", "➕ Mostre mais"], ["L", "➖ Mostre menos"]], "O que o algoritmo entende?",
      [["Curtir o vídeo", "M", "“Mostre mais disso.”"], ["Assistir até o fim", "M", "“Mostre mais disso.”"], ["Tocar em “Não tenho interesse”", "L", "“Mostre menos disso.”"]],
      "Mandou bem! 📱", "Um algoritmo escolhe o que aparece no seu feed."),
    VIDA(["Quem escolhe o que aparece no seu feed é…", ["Um algoritmo", "O professor"], "É um <b>algoritmo</b>."], ["O algoritmo quer que você…", ["Fique mais tempo no aplicativo", "Desligue o celular"], "Quer que você <b>fique mais tempo</b>."])
  ];
})();

/* 💡 O porquê de cada frase do Fechamento (✔/✘). */
(function () {
  const A = PORTAL.atividades["informatica-8ano-2027-3bim-trilha"]; if (!A) return;
  const PORQUE = {
    m1: ["Alguém pode ter salvado ou repassado.", "Um desconhecido descobre a escola.", "A imagem é dele: ele decide."],
    m2: ["Quem escreveu? Onde saiu?", "Notícia velha pode enganar.", "Pressa para repassar é truque."],
    m3: ["Todos parecem pensar como eu.", "Assim aparecem outras ideias.", "Fora dela há muitas opiniões."],
    m4: ["Aceitou, vale o que está escrito.", "Os dados são seus: a lei protege.", "Eles dizem o que fazem com os seus dados."],
    m5: ["Sem ela, não sabe onde você está.", "Para acender a luz, não precisa.", "Você decide o que liberar."],
    m6: ["Você fez de propósito.", "Fica gravado sem você perceber.", "O que vai para a internet pode ficar anos."],
    m7: ["Antes de acreditar, pare e pense.", "O título pode enganar.", "Uma foto antiga pode parecer de hoje."],
    m8: ["O aplicativo entende que você gostou.", "Você ensina o aplicativo.", "Mais tempo lá, mais propaganda."] };
  Object.keys(PORQUE).forEach(m => A[m].vf.forEach((q, i) => { if (!q.why && PORQUE[m][i]) q.why = PORQUE[m][i]; }));
})();

/* ---------- ✨ Melhorias do 3º bimestre (27/12/2026, aprovadas pelo professor): enunciado e dica em toda tarefa da Trilha. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-8ano-2027-3bim-trilha"]; if (!A) return;

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { permissoes: "Pergunte: sem essa permissão, o aplicativo ainda faz o que promete?", memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. As palavras estão no 💡 Para começar.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

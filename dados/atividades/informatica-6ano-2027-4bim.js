/* ============================================================
   ATIVIDADES INTERATIVAS — Informática 6º ano — 4º bimestre de 2027 (Rede, arquivos e planeta)
   Professor Welington Laignier · EMEF Juscelino Kubitschek
   6 missões fixas (m1–m6) + 2 extras (m7, m8) + 🔁 Revisão (rv) + 📝 Recuperação (rc).
   A Missão 3 (Bits e bytes) reaproveita a Missão 4 do 6º ano de 2026 (outra turma), com o simulador do computador.
   BNCC Computação: EF06CO07, EF06CO08, EF06CO09, EF06CO10.
   ============================================================ */
(function () {
  const BIT = (titulo, linhas, fim) => ({ paineis: [titulo], passos: [
    { fala: "Olha como eu penso num exemplo <b>diferente</b> do seu.", painel: 0, titulo },
    ...linhas.map(l => ({ fala: l[0], painel: 0, linha: l[1], marca: !!l[2] })),
    { fala: "Agora é só fazer igual no seu, com calma.", painel: null, espera: 2400 }],
    fim: fim || "Agora é a sua vez! 💪" });

PORTAL.registrarAtividades("informatica-6ano-2027-4bim", {

  m1: {
    pratica: [
      { tipo: "ordenar", titulo: "Mão na massa: remonte a mensagem",
        robo: BIT("📦 Outra mensagem", [["Chegaram: [3] “amanhã”, [1] “Te vejo”, [2] “na escola”.", "fora de ordem"], ["Pelo número: 1 “Te vejo”, 2 “na escola”, 3 “amanhã”.", "1 → 2 → 3", true]]),
        enunciado: "<p>Os pacotes chegaram <strong>fora de ordem</strong>. Use o <strong>número de ordem</strong> de cada um para remontar a mensagem.</p>",
        itens: ["[1] A aula de", "[2] Informática", "[3] começa às", "[4] 7 horas!"],
        explicacao: "1 → 2 → 3 → 4: “A aula de Informática começa às 7 horas!”" }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada etiqueta do pacote e a sua função",
        pares: [{ a: "📬 Endereço de destino", b: "Diz para onde o pacote vai" }, { a: "📮 Endereço de origem", b: "Diz de onde ele saiu" }, { a: "🔢 Número de ordem", b: "Diz a posição do pedaço" }, { a: "🧩 Dados", b: "O pedaço da foto, da mensagem ou do vídeo" }],
        explicacao: "Destino, origem, número de ordem e dados." },
      { tipo: "ordenar", titulo: "A viagem de uma foto, em ordem",
        itens: ["O celular divide a foto em pacotes", "Os pacotes viajam pela internet", "Os pacotes chegam (às vezes fora de ordem)", "O número de ordem ajuda a remontar a foto"],
        explicacao: "Dividir → viajar → chegar → remontar." },
      { tipo: "escolha", titulo: "Pacotes",
        perguntas: [
          { p: "Um pacote se perdeu na viagem. O que acontece?", opcoes: ["É reenviado só aquele pedaço", "A foto inteira é apagada", "A internet desliga"], certo: 0, why: "Os outros pacotes já chegaram: falta só um." },
          { p: "Por que dividir em pedaços pequenos?", opcoes: ["Cada um divide a estrada, e um erro reenvia só um pedaço", "A foto fica menor para sempre, e ninguém consegue ver", "A foto fica escondida até chegar ao fim da viagem"], certo: 0, why: "Se um pedaço der erro, só ele é mandado de novo." }],
        explicacao: "Pacote perdido é reenviado; pedaços pequenos dividem a estrada e facilitam corrigir erros." }
    ],
    desafio: [
      { tipo: "ordenar", titulo: "🟡 Remonte o recado do quebra-cabeça",
        enunciado: "<p>Seis pacotes chegaram embaralhados. Coloque pelo número de ordem.</p>", dicas: ["Comece pelo [1]."],
        itens: ["[1] Pessoal,", "[2] amanhã", "[3] tem", "[4] aula", "[5] no laboratório", "[6] de Informática."],
        explicacao: "“Pessoal, amanhã tem aula no laboratório de Informática.”" }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória dos pacotes",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Pacote", b: "Um pedaço pequeno da informação" }, { a: "Destino", b: "O lugar para onde algo vai" }, { a: "Remontar", b: "Juntar os pedaços na ordem certa de novo" }, { a: "Reenviar", b: "Mandar outra vez" }],
        explicacao: "Pacote, destino, remontar e reenviar." }
    ],
    vf: [
      { v: true, why: "Ela é dividida em pacotes." },
      { v: true, why: "Para saber para onde ir." },
      { v: false, corrigir: { trecho: "sempre chegam na ordem certa", opcoes: ["sempre chegam na ordem certa", "podem chegar fora de ordem", "nunca chegam ao destino"], certo: "podem chegar fora de ordem" }, why: "O número de ordem ajuda a remontar." },
      { v: true, why: "Só o pedaço perdido." },
      { v: true, why: "Mostra a posição." }
    ]
  },

  m2: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: qual parada faz isso?",
        robo: BIT("🔎 A pergunta", [["Escolhe o caminho? Roteador. Guarda o site? Servidor.", "caminho → roteador"], ["Atravessa o oceano? Cabo submarino.", "oceano → cabo", true]]),
        enunciado: "<p>Use a tabela <strong>Parada · O que faz</strong>.</p>",
        colunaItem: "O que faz", colunaResp: "Parada",
        categorias: [{ id: "A", rot: "📱 Seu aparelho" }, { id: "P", rot: "🏢 Provedor" }, { id: "R", rot: "🔀 Roteadores da internet" }, { id: "C", rot: "🌊 Cabos submarinos" }, { id: "S", rot: "🖥️ Servidor" }],
        itens: [{ t: "Divide a informação em pacotes", c: "A" }, { t: "A empresa que liga a sua casa à internet", c: "P" }, { t: "Escolhem, a cada parada, o melhor caminho", c: "R" }, { t: "Levam os pacotes pelo fundo do mar", c: "C" }, { t: "O computador onde o site fica guardado", c: "S" }],
        explicacao: "Aparelho, provedor, roteadores, cabos submarinos e servidor." }
    ],
    basico: [
      { tipo: "ordenar", titulo: "As paradas do pacote, em ordem",
        itens: ["📱 Seu aparelho", "📶 Roteador de casa (Wi-Fi)", "🏢 Provedor", "🔀 Roteadores da internet", "🖥️ Servidor"],
        explicacao: "Aparelho → roteador → provedor → roteadores da internet → servidor." },
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Roteador", b: "Aparelho que escolhe o caminho dos pacotes" }, { a: "Servidor", b: "Computador que guarda sites e serviços e responde aos pedidos" }, { a: "Endereço IP", b: "O número que identifica cada aparelho na rede" }, { a: "Fibra óptica", b: "Fio fino de vidro que leva os dados como luz" }],
        explicacao: "Roteador, servidor, endereço IP e fibra óptica." },
      { tipo: "escolha", titulo: "O caminho",
        perguntas: [
          { p: "Todos os pacotes da mesma foto vão pelo mesmo caminho?", opcoes: ["Não: cada um pode ir por um caminho", "Sim: todos seguem o primeiro", "Só quando a foto é pequena"], certo: 0, why: "O roteador escolhe o melhor caminho para cada um." },
          { p: "Como os continentes se ligam pela internet?", opcoes: ["Por cabos no fundo do mar", "Só por satélites no espaço", "Por fios presos em postes"], certo: 0, why: "A maior parte dos dados passa pelo fundo do oceano." },
          { p: "O cabo EllaLink liga Fortaleza a:", opcoes: ["Portugal", "Japão", "Austrália"], certo: 0, why: "Desde 2021, o cabo atravessa o oceano Atlântico até lá." }],
        explicacao: "Cada pacote pode ir por um caminho; os continentes se ligam por cabos submarinos; o EllaLink liga Fortaleza a Portugal." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 A estrada quebrou! Por onde o pacote vai?",
        enunciado: "<p>O pacote está no roteador A e quer chegar ao servidor. Caminhos: <strong>A → B → servidor</strong> e <strong>A → C → D → servidor</strong>.</p>", dicas: ["Se uma estrada estiver quebrada, o roteador manda o pacote por outra."],
        perguntas: [
          { p: "A estrada entre B e o servidor quebrou. Por onde o pacote vai?", opcoes: ["A → C → D → servidor", "Fica parado para sempre", "Volta para o celular e desiste"], certo: 0, why: "Por C e D, a estrada está livre." },
          { p: "Quem decide desviar o pacote?", opcoes: ["O roteador", "O servidor", "O pacote sozinho"], certo: 0, why: "É ele que escolhe o caminho a cada parada." },
          { p: "No destino, os pacotes que vieram por caminhos diferentes:", opcoes: ["São remontados pelo número", "Viram outra foto, misturada", "Ficam na ordem em que chegaram"], certo: 0, why: "O número diz a posição de cada pedaço." }],
        explicacao: "O roteador desvia pelo outro caminho e, no destino, os pacotes são remontados." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: o caminho dos pacotes",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "O **roteador** escolhe o caminho dos pacotes. A empresa que liga a casa à internet é o **provedor**. O site fica guardado num **servidor**. Cada aparelho tem um endereço **IP**. A fibra **óptica** leva os dados como luz.",
        explicacao: "Roteador, provedor, servidor, IP e óptica." }
    ],
    vf: [
      { v: true, why: "É a função dele." },
      { v: false, corrigir: { trecho: "precisam ir pelo mesmo caminho", opcoes: ["precisam ir pelo mesmo caminho", "podem ir por caminhos diferentes", "precisam parar na escola"], certo: "podem ir por caminhos diferentes" }, why: "O roteador escolhe o melhor caminho para cada um." },
      { v: true, why: "O servidor responde aos pedidos." },
      { v: true, why: "Pelo fundo do mar." },
      { v: false, corrigir: { trecho: "é o cabo que deixa a internet lenta", opcoes: ["é o cabo que deixa a internet lenta", "é a empresa que liga a sua casa à internet", "é o fio do mouse"], certo: "é a empresa que liga a sua casa à internet" }, why: "O provedor é a empresa que liga a casa à internet." }
    ]
  },

  m3: {
    pratica: [
      { id: "m3-sim-zip", tipo: "sim_pc", titulo: "🗜️ Simulador: compacte, descompacte e ache arquivos",
        enunciado: "<p>No <strong>computador de mentira</strong>, compacte uma pasta em <strong>.zip</strong>, descompacte o .zip que um colega mandou e ache um arquivo pela pesquisa. O <strong>Bit</strong> confere cada passo.</p>",
        abertas: ["exp"], inicioPasta: "Downloads", taxaZip: 0.95,
        pastas: {
          "Downloads": [{ nome: "Trabalho de Ciências", tipo: "pasta" }, { nome: "video-da-festa", ext: "mp4", kb: 48600 }, { nome: "foto-da-turma", ext: "jpg", kb: 3200, figura: "🧑‍🤝‍🧑" }, { nome: "fotos-da-excursao", ext: "zip", kb: 9800, tem: [{ nome: "cachoeira", ext: "jpg", kb: 4100, figura: "🏞️" }, { nome: "onibus", ext: "jpg", kb: 3900, figura: "🚌" }, { nome: "lanche", ext: "jpg", kb: 3500, figura: "🥪" }] }],
          "Trabalho de Ciências": [{ nome: "capa", ext: "docx", kb: 820 }, { nome: "pesquisa-planetas", ext: "docx", kb: 1450 }, { nome: "cartaz", ext: "pptx", kb: 2600 }],
          "Documentos": [{ nome: "receita-de-bolo", ext: "txt", kb: 2, texto: "Bolo de cenoura\n- 3 cenouras\n- 3 ovos\n- 2 xícaras de farinha\n- 1 xícara de açúcar" }]
        },
        passos: [
          { faca: "Ative as <b>Extensões</b> e olhe a coluna <b>Tamanho</b>. Clique <b>uma vez</b> no arquivo <b>maior</b> da pasta.", ok: "clique:arq:video-da-festa*", onde: "exp:ext", erros: { "clique:arq:*": "Esse não é o maior. Compare a coluna Tamanho: MB é maior que KB!" } },
          { faca: "A pasta <b>Trabalho de Ciências</b> tem vários arquivos para mandar ao professor. Clique nela com o <b>botão direito</b> e escolha <b>Compactar</b> (no Windows 10: Enviar para › Pasta compactada).", ok: "compactar:arq:Trabalho de Ciências", onde: "arq:Trabalho de Ciências", dica: "No Windows 11 o menu diz <b>Compactar para arquivo ZIP</b>; no Windows 10, <b>Enviar para › Pasta compactada</b>." },
          { faca: "Apareceu o <b>Trabalho de Ciências.zip</b> 🗜️: compare o tamanho dele com os arquivos lá de dentro (2,5 MB + 1,4 MB + 820 KB). Dê <b>duplo clique</b> no .zip para ver o que tem dentro.", ok: "/^abrir:arq:trabalho de ci.ncias(\\.zip)?$/", onde: "arq:Trabalho de Ciências.zip" },
          { faca: "Feche essa janela no <b>X</b>.", ok: "fechar:jan:ver", onde: "jan:ver:fechar" },
          { faca: "Um colega mandou <b>fotos-da-excursao.zip</b>. Para usar as fotos, descompacte: <b>botão direito</b> nele › <b>Extrair Tudo...</b>", ok: "extrair:arq:fotos-da-excursao*", onde: "arq:fotos-da-excursao.zip" },
          { faca: "Onde está a <b>receita-de-bolo</b>? Use a <b>pesquisa</b> 🔍 do Explorador: digite <b>bolo</b> e aperte <b>Enter</b>.", ok: "/^buscar:.*bolo/", onde: "exp:busca" },
          { faca: "Achou! Abra a <b>receita-de-bolo</b> com <b>duplo clique</b>.", ok: "/^abrir:arq:receita-de-bolo/", onde: "arq:receita-de-bolo.txt" }
        ],
        fimMsg: "Você compactou uma pasta (o .zip juntou tudo num arquivo só e ficou um pouco menor), descompactou outro .zip e achou um arquivo pela pesquisa!",
        explicacao: "Compactar junta arquivos num só .zip e diminui o tamanho, bom para mandar pela internet. Descompactar (Extrair Tudo) tira os arquivos do .zip. A pesquisa 🔍 do Explorador acha um arquivo pelo nome." },
      { id: "m3-pratica-1", tipo: "bits", titulo: "Fale a língua do computador: números com lâmpadas", robo: {"paineis": ["💡 Outro número: o 6"], "passos": [{"fala": "Olha como eu escrevo o número <b>6</b> com as lâmpadas que valem 8, 4, 2 e 1:", "painel": 0, "titulo": "Quero o 6"}, {"fala": "A de 8 é maior que 6: fica <b>apagada</b> (0).", "painel": 0, "linha": "8 → apagada (0)"}, {"fala": "A de 4 cabe: acendo (1). Falta 6 − 4 = 2.", "painel": 0, "linha": "4 → acesa (1) · falta 2"}, {"fala": "A de 2 completa: acendo (1). Falta 0.", "painel": 0, "linha": "2 → acesa (1) · falta 0"}, {"fala": "A de 1 fica apagada (0). Soma: 4 + 2 = 6!", "painel": 0, "linha": "1 → apagada (0) · bits 0110", "marca": true, "espera": 3000}], "fim": "Agora é a sua vez: comece pela lâmpada maior e veja quanto falta. 💪"},
        enunciado: "<p>Cada lâmpada é um <strong>bit</strong>: <strong>acesa = 1</strong>, <strong>apagada = 0</strong>. Cada lâmpada vale um número (8, 4, 2 e 1). Acenda as lâmpadas certas para a <strong>soma</strong> dar o número pedido e clique em <strong>Pronto!</strong></p>",
        valores: [8, 4, 2, 1],
        fases: [
          { alvo: 3, pede: "Escreva o número **3**.", dica: "3 = 2 + 1. Acenda as lâmpadas que valem 2 e 1." },
          { alvo: 5, pede: "Escreva o número **5**.", dica: "5 = 4 + 1." },
          { alvo: 10, pede: "Escreva o número **10**.", dica: "10 = 8 + 2." },
          { alvo: 15, pede: "Escreva o número **15**: o maior que dá com 4 lâmpadas.", dica: "Acenda todas: 8 + 4 + 2 + 1." }],
        okMsg: "Você escreveu números só com 0 e 1, como o computador faz!",
        explicacao: "3 = 0011 · 5 = 0101 · 10 = 1010 · 15 = 1111. O computador guarda tudo assim, em bits (0 e 1)." }
    ],
    bonus: [
      { id: "m3-bonus-1", tipo: "escolha", titulo: "⭐ Bônus: bits e bytes relâmpago",
        perguntas: [
          { p: "Lâmpadas que valem 8, 4, 2 e 1. Acesas: a de <b>8</b> e a de <b>1</b>. Que número é?", opcoes: ["9", "81", "5"], certo: 0, why: "8 + 1 = 9." },
          { p: "O que é maior?", opcoes: ["1 GB", "1 MB", "1 KB"], certo: 0, why: "KB < MB < GB: o GB é o maior." },
          { p: "Qual extensão é de <b>vídeo</b>?", opcoes: [".mp4", ".txt", ".jpg"], certo: 0, why: ".mp4 é vídeo; .txt é texto e .jpg é foto." }
        ] }
    ],
    basico: [
      { id: "m3-basico-1", tipo: "ordenar", titulo: "Do menor para o maior: as medidas",
        enunciado: "<p>Arraste (ou use as setas ▲▼) até ficar do <strong>menor</strong> para o <strong>maior</strong>.</p>",
        itens: ["bit", "byte", "KB (quilobyte)", "MB (megabyte)", "GB (gigabyte)", "TB (terabyte)"],
        dicas: ["O menor de todos é o bit, que vale 0 ou 1.", "Depois do byte, as medidas crescem de mil em mil: KB, MB, GB, TB."],
        explicacao: "bit → byte (8 bits) → KB → MB → GB → TB. Cada medida, a partir do byte, é cerca de mil vezes maior que a anterior." },
      { id: "m3-sim-espaco", tipo: "sim_pc", titulo: "💾 Simulador: o computador está sem espaço!",
        enunciado: "<p>O computador de mentira está cheio. Descubra quem ocupa mais espaço olhando a coluna <strong>Tamanho</strong> e libere espaço. O <strong>Bit</strong> ajuda.</p>",
        abertas: ["exp"], inicioPasta: "Downloads",
        pastas: { "Downloads": [{ nome: "bilhete", ext: "txt", kb: 1 }, { nome: "foto-do-gato", ext: "jpg", kb: 2800, figura: "🐱" }, { nome: "filme-da-festa", ext: "mp4", kb: 2400000 }, { nome: "filme-da-festa - Cópia", ext: "mp4", kb: 2400000 }, { nome: "musica", ext: "mp3", kb: 4200 }] },
        passos: [
          { faca: "Ligue as <b>Extensões</b> (botão lá em cima, à direita).", ok: "extensoes:sim", onde: "exp:ext" },
          { faca: "Olhe a coluna <b>Tamanho</b>: KB é pequeno, MB é maior e GB é maior ainda. Clique <b>uma vez</b> no arquivo <b>menor</b>.", ok: "clique:arq:bilhete*", onde: "arq:bilhete.txt", erros: { "clique:arq:*": "Esse não é o menor. O menor tem o tamanho em <b>KB</b> com número pequeno." } },
          { faca: "Tem um filme <b>repetido</b>, o que tem <b>Cópia</b> no nome, gastando cerca de 2,3 GB à toa! Clique nele com o <b>botão direito</b> e escolha <b>Excluir</b>.", ok: "excluir:arq:filme-da-festa - Cópia*", onde: "arq:filme-da-festa - Cópia.mp4", erros: { "excluir:arq:*": "Ops! Esse não é a cópia. Abra a Lixeira, restaure o arquivo e exclua o que tem <b>Cópia</b> no nome." } }
        ],
        fimMsg: "Você liberou 2,3 GB apagando só a cópia repetida. Olhar o tamanho ajuda a cuidar do espaço! No computador de verdade, esvazie também a Lixeira.",
        explicacao: "Do menor para o maior: KB, MB, GB, TB. Vídeos ocupam muito espaço; arquivos repetidos gastam espaço à toa." },
      { id: "m3-basico-2", tipo: "ordenar", titulo: "Do menor para o maior: os arquivos",
        enunciado: "<p>Coloque os arquivos do <strong>menor</strong> para o <strong>maior</strong>. Olhe o tamanho entre parênteses.</p>",
        itens: ["📄 bilhete.txt (2 KB)", "🖼️ foto-da-turma.jpg (3 MB)", "🎵 musica.mp3 (4 MB)", "🎬 video-da-festa.mp4 (200 MB)", "🍿 filme.mp4 (2 GB)"],
        dicas: ["KB é menor que MB, e MB é menor que GB.", "Entre a foto (3 MB) e a música (4 MB), qual número é menor?"],
        explicacao: "2 KB < 3 MB < 4 MB < 200 MB < 2 GB. Texto ocupa pouco; vídeo e filme ocupam muito." },
      { id: "m3-basico-3", tipo: "tabela", titulo: "Contas de quanto cabe", enunciado: "<p>Lembre: <strong>1 byte = 8 bits</strong> e <strong>1 GB ≈ 1000 MB</strong>. Para saber quantos arquivos cabem, <strong>divida</strong> o espaço livre pelo tamanho de um arquivo (os dois na mesma medida, em MB).</p>", robo: {"paineis": ["🧮 Quanto cabe?"], "passos": [{"fala": "Olha como eu calculo com <b>outro</b> exemplo: um cartão de memória de 2 GB.", "painel": 0, "linha": "2 GB ≈ 2000 MB"}, {"fala": "Quantas músicas de 4 MB cabem? Eu <b>divido</b> o espaço pelo tamanho de uma música:", "painel": 0, "linha": "2000 ÷ 4 = 500 músicas", "marca": true}, {"fala": "Lembre: 1 byte = 8 bits, e cada medida (KB → MB → GB) é cerca de <b>mil vezes</b> a anterior.", "painel": 0, "linha": "1 GB ≈ 1000 MB", "espera": 2600}], "fim": "Agora é a sua vez: faça as contas da tarefa dividindo o espaço pelo tamanho de cada arquivo! 💪"},
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Quantos bits formam 1 byte?", { r: "8", tipo: "num", w: 4 }],
          ["1 GB é cerca de quantos MB?", { r: "1000", tipo: "num", w: 6, dica: "Cada medida é cerca de mil vezes a anterior." }],
          ["Um pen drive de 1 GB (cerca de 1000 MB) guarda quantas fotos de 5 MB?", { r: "200", tipo: "num", w: 5, dica: "1000 ÷ 5" }],
          ["O que ocupa MAIS espaço?", { op: ["Um vídeo de 200 MB", "Um texto de 2 KB", "Uma foto de 3 MB"], r: "Um vídeo de 200 MB" }]],
        explicacao: "1 byte = 8 bits. 1 GB ≈ 1000 MB. 1000 ÷ 5 = 200 fotos. O vídeo de 200 MB é o maior." },
      { id: "m3-basico-4", tipo: "escolha", titulo: "Compactar e descompactar",
        perguntas: [
          { p: "O que acontece quando eu compacto 10 arquivos de texto?", opcoes: ["Viram um .zip só, menor que os 10 juntos", "Viram um .zip só, maior que os 10 juntos", "Ficam 10 arquivos .zip separados"], certo: 0, why: "Compactar junta tudo em um .zip e diminui o tamanho." },
          { p: "Recebi um arquivo .zip. O que faço para usar os arquivos de dentro?", opcoes: ["Descompacto (extraio) o .zip", "Apago o .zip", "Mudo o nome para .jpg"], certo: 0, why: "Extrair é tirar os arquivos de dentro do .zip." },
          { p: "Por que compactar fotos quase não diminui o tamanho?", opcoes: ["Porque as fotos já vêm compactadas", "Porque foto não pode ir para .zip", "Porque o .zip só aceita texto"], certo: 0, why: "Fotos (.jpg) e vídeos (.mp4) já são compactados quando são criados." }],
        explicacao: "Compactar junta e diminui; para usar, descompactamos (extraímos). Texto diminui bastante; foto e vídeo, quase nada, porque já vêm compactados." }
    ],
    desafio: [
      { tipo: "classificar", modo: "tabela", titulo: "Que tipo de arquivo é? Olhe a extensão", colunaItem: "Arquivo", colunaResp: "Tipo",
        categorias: [{ id: "F", rot: "🖼️ Foto" }, { id: "V", rot: "🎬 Vídeo" }, { id: "T", rot: "📄 Texto" }, { id: "Z", rot: "🗜️ Compactado" }],
        itens: [
          { t: "passeio.jpg", c: "F", why: ".jpg é foto." }, { t: "apresentacao.mp4", c: "V", why: ".mp4 é vídeo." },
          { t: "resumo.txt", c: "T", why: ".txt é texto." }, { t: "trabalhos-6A.zip", c: "Z", why: ".zip é compactado." },
          { t: "selfie.png", c: "F", why: ".png também é imagem." }],
        explicacao: "A extensão, depois do ponto, mostra o tipo: .jpg e .png = imagem · .mp4 = vídeo · .txt = texto · .zip = compactado." },
      { tipo: "escolha", titulo: "Ajude o colega a achar e organizar",
        perguntas: [
          { p: "O colega salvou o trabalho ontem e não lembra onde. Qual é o jeito mais rápido de achar?", opcoes: ["Digitar parte do nome na busca 🔍", "Abrir todas as pastas, uma por uma", "Desligar e ligar o computador"], certo: 0, why: "A lupa procura em todas as pastas de uma vez." },
          { p: "Ele quer ver primeiro os arquivos mais novos. Como ordenar?", opcoes: ["Por data, do mais recente ao mais antigo", "Por data, do mais antigo ao mais recente", "Por nome, de A a Z"], certo: 0, why: "Os mais novos aparecem no alto da lista." },
          { p: "Qual nome é melhor para achar depois?", opcoes: ["trabalho-ciencias-6A.docx", "documento1.docx", "aaaaa.docx"], certo: 0, why: "Um nome que diz o que é, a matéria e a turma se acha fácil na busca." },
          { p: "O pen drive está cheio. O que libera MAIS espaço?", opcoes: ["Apagar 1 vídeo de 500 MB, já salvo em outro lugar", "Apagar 1 texto de 2 KB, já salvo em outro lugar", "Mudar o nome de todos os arquivos"], certo: 0, why: "500 MB são cerca de 250 mil vezes maiores que 2 KB." }],
        explicacao: "Busca 🔍 pelo nome; ordenar por data para ver os mais novos; nomes que dizem o que o arquivo é; e, para liberar espaço, apagar o que é grande (vídeo), depois de guardar uma cópia." }
    ],
    turbo: [
      { tipo: "tabela", titulo: "O celular com 10 GB livres", robo: {"paineis": ["📱 Outro celular: 4 GB livres"], "passos": [{"fala": "Primeiro eu passo para MB:", "painel": 0, "linha": "4 GB ≈ 4000 MB"}, {"fala": "Músicas de 8 MB? Divido:", "painel": 0, "linha": "4000 ÷ 8 = 500 músicas", "marca": true}, {"fala": "Vídeos de 400 MB? Divido de novo:", "painel": 0, "linha": "4000 ÷ 400 = 10 vídeos", "marca": true}, {"fala": "O arquivo menor cabe <b>muito mais</b> vezes!", "painel": null, "espera": 2400}], "fim": "Agora é a sua vez: passe 10 GB para MB e divida! 💪"},
        enunciado: "<p>Use: <strong>1 GB ≈ 1000 MB</strong>. Então <strong>10 GB ≈ 10 000 MB</strong>. Para saber quantos arquivos cabem, <strong>divida</strong> o espaço (em MB) pelo tamanho de um arquivo.</p>",
        colunas: ["Pergunta", "Resposta"],
        linhas: [["Quantos vídeos de 500 MB cabem em 10 GB?", { r: "20", tipo: "num", w: 5, dica: "10 000 ÷ 500" }],
          ["Quantas fotos de 5 MB cabem em 10 GB?", { r: "2000", tipo: "num", w: 6, dica: "10 000 ÷ 5" }],
          ["Para guardar mais lembranças, o que ocupa menos espaço?", { op: ["Fotos", "Vídeos"], r: "Fotos" }]],
        explicacao: "10 000 ÷ 500 = 20 vídeos. 10 000 ÷ 5 = 2000 fotos. Cada vídeo de 500 MB ocupa o espaço de 100 fotos de 5 MB." }
    ],
    vf: [
      { v: true, why: "Como uma lâmpada apagada ou acesa." },
      { v: true, why: "8 bits = 1 byte." },
      { v: false, corrigir: { trecho: "menor", opcoes: ["menor", "maior", "do mesmo tamanho"], certo: "maior" }, why: "GB é cerca de um milhão de KB: muito maior." },
      { v: true, why: "É o .zip." },
      { v: false, corrigir: { trecho: "um texto", opcoes: ["um texto", "um vídeo", "uma foto"], certo: "um vídeo" }, why: ".mp4 é vídeo." }
    ]
  },


  m4: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: cada metadado e o seu exemplo",
        robo: BIT("🔎 Como pensar", [["“4 MB” fala de tamanho. “10/03/2027” é uma data.", "MB → tamanho"], ["“Onde a foto foi tirada” é o local.", "onde → local", true]]),
        enunciado: "<p>Use a tabela <strong>Metadado · Exemplo</strong>.</p>",
        pares: [{ a: "📛 Nome e extensão", b: "passeio.jpg" }, { a: "📏 Tamanho", b: "3 MB" }, { a: "📅 Data de criação", b: "12/09/2027" }, { a: "📍 Local (em fotos)", b: "Onde a foto foi tirada" }],
        explicacao: "Nome, tamanho, data e local." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Metadados", b: "Informações sobre o arquivo, como data, tamanho e tipo" }, { a: "Propriedades", b: "A janela que mostra os metadados do arquivo" }, { a: "Subpasta", b: "Uma pasta dentro de outra pasta" }, { a: "Data de modificação", b: "O dia em que o arquivo foi mudado pela última vez" }],
        explicacao: "Metadados, propriedades, subpasta e data de modificação." },
      { tipo: "classificar", titulo: "Organização boa ou ruim?",
        categorias: [{ id: "B", rot: "👍 Boa" }, { id: "R", rot: "👎 Ruim" }],
        itens: [{ t: "Uma pasta para cada matéria", c: "B" }, { t: "Tudo solto na Área de Trabalho", c: "R" }, { t: "2027-ciencias-planetas", c: "B" }, { t: "documento1, documento2…", c: "R" }, { t: "Pasta Fotos › 2027 › Passeio", c: "B" }],
        explicacao: "Pastas por matéria, nomes que dizem o que é e subpastas organizam." },
      { tipo: "ordenar", titulo: "De fora para dentro: as pastas e o arquivo",
        robo: BIT("🗂️ Outro exemplo", [["Escola › 2027 › Matemática › frações.docx", "o caminho"], ["A pasta de fora guarda as de dentro.", "fora → dentro", true]]),
        enunciado: "<p>Coloque do <strong>mais de fora</strong> para o <strong>mais de dentro</strong>.</p>",
        itens: ["📁 Fotos", "📁 2027", "📁 Passeio", "🖼️ cachoeira.jpg"],
        explicacao: "Fotos › 2027 › Passeio › cachoeira.jpg." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Arrume a Área de Trabalho da Lia",
        enunciado: "<p>A Área de Trabalho da Lia está bagunçada. Para cada arquivo, escolha a pasta certa.</p>",
        app: "🗂️ Área de Trabalho", botoes: [{ id: "E", rot: "📁 Escola" }, { id: "F", rot: "📁 Fotos" }, { id: "M", rot: "📁 Músicas" }],
        itens: [{ de: "Arquivo", t: "2027-portugues-redacao.docx", c: "E" }, { de: "Arquivo", t: "aniversario-vovo.jpg", c: "F" }, { de: "Arquivo", t: "forro-da-festa.mp3", c: "M", why: ".mp3 é música." },
          { de: "Arquivo", t: "2027-ciencias-planetas.pptx", c: "E" }, { de: "Arquivo", t: "praia.png", c: "F", why: ".png é imagem." }],
        okMsg: "Área de Trabalho organizada! 🗂️",
        explicacao: "Trabalhos na pasta Escola, imagens em Fotos e músicas em Músicas." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras da organização",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 📖 O que significa?."],
        palavras: ["METADADOS", "LOCAL", "SUBPASTA", "TAMANHO", "DATA"],
        pistas: ["Informações sobre o arquivo", "Metadado que diz onde a foto foi tirada", "Uma pasta dentro de outra pasta", "3 MB é o… do arquivo", "12/09/2027 é uma…"], tam: 10,
        explicacao: "Metadados, local, subpasta, tamanho e data." }
    ],
    vf: [
      { v: true, why: "Dados sobre os dados." },
      { v: true, why: "É a definição." },
      { v: true, why: "Como gaveta dentro de gaveta." },
      { v: false, corrigir: { trecho: "é um ótimo nome de arquivo", opcoes: ["é um ótimo nome de arquivo", "é um nome que se perde", "é o nome de uma pasta"], certo: "é um nome que se perde" }, why: "O nome deve dizer o que é." },
      { v: true, why: "Botão direito › Propriedades." }
    ]
  },

  m5: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: que tipo de obsolescência?",
        robo: BIT("🔎 A pergunta", [["Trocou só porque saiu outro? Moda.", "moda"], ["Parou de atualizar? Atualização. Peça cara? Conserto.", "atualização · conserto", true]]),
        enunciado: "<p>Use a tabela <strong>Tipo de obsolescência · Exemplo</strong>.</p>",
        colunaItem: "Situação", colunaResp: "Tipo",
        categorias: [{ id: "M", rot: "📉 Pela moda" }, { id: "A", rot: "🔄 Falta de atualização" }, { id: "C", rot: "🔧 Dificuldade de conserto" }],
        itens: [{ t: "Trocar o celular só porque saiu um modelo novo", c: "M" }, { t: "O aparelho para de receber atualizações e alguns aplicativos deixam de funcionar", c: "A" }, { t: "A peça é cara ou difícil de achar, e fica mais fácil comprar outro", c: "C" }],
        explicacao: "Moda, falta de atualização e dificuldade de conserto." }
    ],
    basico: [
      { tipo: "classificar", titulo: "Necessidade ou desejo?",
        categorias: [{ id: "N", rot: "✅ Necessidade" }, { id: "D", rot: "💭 Desejo" }],
        itens: [{ t: "Trocar o celular que quebrou e não tem conserto", c: "N" }, { t: "Trocar o celular só pela cor nova", c: "D" }, { t: "Comprar um carregador porque o seu estragou", c: "N" }, { t: "Comprar o terceiro fone, igual aos outros dois", c: "D" }],
        explicacao: "Necessidade: aquilo de que você precisa de verdade. Desejo: o que você quer, mas não é necessário." },
      { tipo: "ligar", titulo: "Cada cuidado e o seu motivo",
        pares: [{ a: "🛡️ Capa e película", b: "Protegem de quedas e arranhões" }, { a: "🌡️ Longe do calor", b: "O calor estraga a bateria" }, { a: "🧹 Apagar o que não usa", b: "Libera espaço e o aparelho fica mais rápido" }, { a: "🔌 Carregador adequado", b: "Carregador ruim pode estragar a bateria" }],
        explicacao: "Cuidados que fazem o aparelho durar." },
      { tipo: "ordenar", titulo: "Antes de trocar, as perguntas em ordem",
        itens: ["Ele ainda funciona?", "Dá para consertar?", "Eu preciso mesmo de um novo, ou só quero?"],
        explicacao: "Funciona? → dá para consertar? → preciso ou só quero?" },
      { tipo: "ordenar", titulo: "O caminho da produção do celular, em ordem",
        robo: BIT("🗺️ A viagem", [["Primeiro tira da natureza (mina).", "extração"], ["Depois: fábrica → transporte → uso → descarte.", "fabricação · transporte · uso · descarte", true]]),
        enunciado: "<p>Use a tabela <strong>Etapa · O que acontece</strong> do 💡 Para começar.</p>",
        itens: ["⛏️ Extração: metais tirados das minas", "🏭 Fabricação: as peças viram o aparelho", "🚢 Transporte: navio, avião e caminhão até a loja", "📱 Uso: você usa por alguns anos", "♻️ Descarte: vai para o lugar certo"],
        explicacao: "Extração → fabricação → transporte → uso → descarte." },
      { tipo: "escolha", titulo: "De onde vem e para onde vai",
        perguntas: [
          { p: "O <b>cobre</b> dos fios e circuitos sai de minas como a do Sossego. Onde ela fica?", opcoes: ["Em Canaã dos Carajás, aqui perto", "Na Lua", "Dentro da loja de celulares"], certo: 0, why: "A mina do Sossego fica em Canaã dos Carajás, no Pará." },
          { p: "De onde vem a maior parte do <b>cobalto</b> da bateria?", opcoes: ["Da República Democrática do Congo", "De Fortaleza, no Ceará", "De Portugal, na Europa"], certo: 0, why: "A maior parte do cobalto do mundo sai do Congo." },
          { p: "Por que fazer o celular durar mais ajuda o planeta?", opcoes: ["Cada troca repete o caminho: mina, fábrica e transporte", "O celular velho gasta menos internet do que o novo", "A bateria velha se recicla sozinha com o tempo"], certo: 0, why: "Durar mais é sustentabilidade: menos extração, menos fábrica, menos transporte." }],
        explicacao: "O caminho da produção começa na mina; fazer durar é sustentabilidade." }
    ],
    desafio: [
      { tipo: "escolha", titulo: "🟡 O Davi quer trocar de celular",
        perguntas: [
          { p: "O celular do Davi funciona bem, mas saiu um modelo novo. Isso é:", opcoes: ["Desejo, pela moda", "Necessidade", "Atualização"], certo: 0, why: "Ele quer, mas não precisa: o dele funciona." },
          { p: "A tela trincou num canto, mas tudo funciona. O melhor é:", opcoes: ["Ver se dá para consertar", "Jogar no lixo comum", "Comprar logo outro celular"], certo: 0, why: "Consertar custa menos e evita lixo." },
          { p: "O Davi deixa o celular no painel do carro, no sol. O que acontece?", opcoes: ["O calor estraga a bateria", "A bateria dura mais", "Nada"], certo: 0, why: "Bateria não combina com calor." }],
        explicacao: "Moda é desejo; consertar e proteger fazem durar; o calor estraga a bateria." }
    ],
    turbo: [
      { tipo: "completar", titulo: "🔴 Complete: consumo consciente",
        enunciado: "<p>Complete cada espaço com a palavra certa. Todas estão no 🧠 Resumo da Aula.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        texto: "Trocar o aparelho antes da hora é **obsolescência**. Antes de trocar, veja se dá para **consertar**. Para durar, use capa e **película** e deixe longe do **calor**. Consumo **consciente** é pensar no que é necessário e no planeta.",
        explicacao: "Obsolescência, consertar, película, calor e consciente." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: true, why: "É a perceptiva." },
      { v: false, corrigir: { trecho: "ajuda a bateria a durar mais", opcoes: ["ajuda a bateria a durar mais", "estraga a bateria", "não muda nada na bateria"], certo: "estraga a bateria" }, why: "O calor estraga a bateria." },
      { v: true, why: "Funciona? Dá para consertar?" },
      { v: false, corrigir: { trecho: "é comprar tudo o que aparece na propaganda", opcoes: ["é comprar tudo o que aparece na propaganda", "é comprar pensando no que é necessário e no planeta", "é nunca comprar nada"], certo: "é comprar pensando no que é necessário e no planeta" }, why: "Pensar antes de comprar." }
    ]
  },

  m6: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: o que acontece?",
        robo: BIT("🔎 A pergunta", [["Vai para a reciclagem? Ponto de coleta.", "reciclagem → coleta"], ["Contamina? Lixo comum. Fumaça? Fogo.", "contamina · fumaça", true]]),
        enunciado: "<p>Use a tabela <strong>Onde jogar · O que acontece</strong>.</p>",
        colunaItem: "O que acontece", colunaResp: "Onde jogaram",
        categorias: [{ id: "L", rot: "🗑️ Lixo comum" }, { id: "F", rot: "🔥 Fogo" }, { id: "P", rot: "♻️ Ponto de coleta" }],
        itens: [{ t: "Metais e pilhas podem contaminar o solo e a água", c: "L" }, { t: "Solta fumaça tóxica", c: "F" }, { t: "Os materiais voltam a ser usados", c: "P" }],
        explicacao: "Lixo comum contamina, fogo solta fumaça tóxica e o ponto de coleta recicla." }
    ],
    basico: [
      { tipo: "classificar", titulo: "É lixo eletrônico?",
        categorias: [{ id: "S", rot: "🔌 Lixo eletrônico" }, { id: "N", rot: "🍌 Não é" }],
        itens: [{ t: "Pilha gasta", c: "S" }, { t: "Carregador estragado", c: "S" }, { t: "Casca de banana", c: "N" }, { t: "Controle remoto quebrado", c: "S" }, { t: "Folha de papel", c: "N" }],
        explicacao: "Pilha, carregador e controle são eletrônicos; casca e papel, não." },
      { tipo: "ligar", titulo: "Cada R e o que fazer",
        pares: [{ a: "🤔 Repensar", b: "Pensar antes de comprar" }, { a: "🙅 Recusar", b: "Dizer não ao que não é necessário" }, { a: "📉 Reduzir", b: "Usar menos e fazer durar" }, { a: "🔁 Reutilizar", b: "Doar, consertar, usar de outro jeito" }, { a: "♻️ Reciclar", b: "Levar ao ponto de coleta" }],
        explicacao: "Os 5 Rs." },
      { tipo: "escolha", titulo: "O destino certo",
        perguntas: [
          { p: "As pilhas do controle acabaram. Onde jogar?", opcoes: ["Na caixa de coleta de pilhas", "No lixo do banheiro", "No rio"], certo: 0, why: "Pilha tem metais que contaminam." },
          { p: "O que o ponto de coleta faz?", opcoes: ["Manda para a reciclagem", "Queima os aparelhos", "Joga tudo no lixão"], certo: 0, why: "Lá, os materiais são separados e voltam a ser usados." }],
        explicacao: "Pilhas na caixa de coleta; o ponto de coleta manda para a reciclagem." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 A campanha de coleta da escola",
        enunciado: "<p>A escola faz uma campanha de coleta de lixo eletrônico. Para cada item que os alunos trouxeram, decida.</p>",
        app: "♻️ Campanha", botoes: [{ id: "S", rot: "✅ Vai para a coleta de eletrônicos" }, { id: "N", rot: "🚫 Não é eletrônico" }],
        itens: [{ de: "Ana", t: "Celular antigo quebrado", c: "S" }, { de: "Léo", t: "Garrafa PET", c: "N", why: "É plástico comum, vai para a reciclagem de plástico." },
          { de: "Bia", t: "Pilhas gastas do relógio", c: "S" }, { de: "Caio", t: "Mouse estragado", c: "S" }, { de: "Duda", t: "Caderno velho", c: "N", why: "É papel." }],
        okMsg: "Campanha separada do jeito certo! ♻️",
        explicacao: "Celular, pilhas e mouse são eletrônicos; PET e caderno vão para outra reciclagem." }
    ],
    turbo: [
      { tipo: "ordenar", titulo: "🔴 Os 5 Rs em ordem",
        enunciado: "<p>Coloque os 5 Rs na ordem da tabela: do que vem <strong>antes de comprar</strong> até o <strong>fim da vida</strong> do aparelho.</p>", dicas: ["Primeiro se pensa; por último, recicla."],
        itens: ["🤔 Repensar", "🙅 Recusar", "📉 Reduzir", "🔁 Reutilizar", "♻️ Reciclar"],
        explicacao: "Repensar → recusar → reduzir → reutilizar → reciclar." }
    ],
    vf: [
      { v: true, why: "Pilha é eletrônico." },
      { v: false, corrigir: { trecho: "pode ir no lixo comum", opcoes: ["pode ir no lixo comum", "vai para o ponto de coleta", "pode ir para o rio"], certo: "vai para o ponto de coleta" }, why: "Pilha contamina." },
      { v: true, why: "É a função dele." },
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "é seguro", opcoes: ["é seguro", "solta fumaça tóxica", "é o jeito mais rápido de reciclar"], certo: "solta fumaça tóxica" }, why: "Faz mal à saúde." }
    ]
  },

  m7: {
    pratica: [
      { tipo: "classificar", modo: "tabela", titulo: "Mão na massa: respeita ou desrespeita o combinado?",
        robo: BIT("🔎 A pergunta", [["Eu falaria isso olhando para a pessoa? Respeita.", "na frente → respeita"], ["Expõe, ofende ou atrapalha? Desrespeita.", "expõe → desrespeita", true]]),
        enunciado: "<p>Use a tabela <strong>Combinado · Por quê</strong>.</p>",
        colunaItem: "Mensagem no grupo", colunaResp: "Combinado",
        categorias: [{ id: "R", rot: "👍 Respeita" }, { id: "D", rot: "👎 Desrespeita" }],
        itens: [{ t: "“Alguém sabe a página do dever de Matemática?”", c: "R" }, { t: "Foto do colega dormindo, sem pedir", c: "D" }, { t: "Mensagem às 3h da madrugada", c: "D" }, { t: "“Parabéns pela apresentação, Ana!”", c: "R" }, { t: "Print da conversa de outro grupo", c: "D" }],
        explicacao: "Assunto do grupo e elogios respeitam; foto sem pedir, madrugada e print desrespeitam." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada combinado e o seu motivo",
        pares: [{ a: "🙂 Escrever como se a pessoa estivesse na frente", b: "Evita ofensas" }, { a: "🌙 Respeitar o horário", b: "As pessoas descansam" }, { a: "📸 Não postar foto de colega sem pedir", b: "Respeita a imagem do colega" }, { a: "🧐 Conferir antes de repassar notícia", b: "Evita espalhar mentira" }],
        explicacao: "Cada combinado tem um motivo." },
      { tipo: "classificar", titulo: "Separe as mensagens",
        categorias: [{ id: "R", rot: "👍 Respeita" }, { id: "D", rot: "👎 Desrespeita" }],
        itens: [{ t: "Avisar a data da prova", c: "R" }, { t: "Dez áudios seguidos sobre outro assunto", c: "D" }, { t: "Apelido que ofende um colega", c: "D" }, { t: "Agradecer a ajuda de um colega", c: "R" }],
        explicacao: "Avisos e agradecimentos respeitam; áudios demais e apelidos que ofendem, não." },
      { tipo: "escolha", titulo: "Alguém foi ofendido no grupo",
        perguntas: [
          { p: "Um colega foi ofendido no grupo. O que você faz?", opcoes: ["Apoio o colega e conto a um adulto", "Repasso para mais gente ver", "Ofendo de volta quem começou"], certo: 0, why: "Quem ri ou repassa aumenta a ofensa." },
          { p: "Ética é:", opcoes: ["Agir com respeito e justiça", "Mandar muitas figurinhas", "Sair de todos os grupos"], certo: 0, why: "É pensar em como o outro vai se sentir." }],
        explicacao: "Apoiar e contar a um adulto; ética é respeito e justiça." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 O grupo da turma do 6º B",
        enunciado: "<p>Leia as mensagens do grupo e decida.</p>",
        app: "💬 6º B", botoes: [{ id: "R", rot: "👍 Respeita" }, { id: "D", rot: "🚩 Desrespeita" }],
        itens: [{ de: "Rafa", t: "“Gente, amanhã tem educação física, tragam tênis!”", c: "R" },
          { de: "Gui", t: "“Olha a foto da Mari com a boca aberta kkkk” (sem pedir)", c: "D", why: "Foto de colega sem pedir." },
          { de: "Sofia", t: "“Gui, apaga, por favor. Isso não é legal.”", c: "R" },
          { de: "Teo", t: "“URGENTE: as aulas vão acabar amanhã, repassem!” (sem dizer de onde veio)", c: "D", why: "Confira antes de repassar." }],
        okMsg: "Grupo com ética! 💬",
        explicacao: "Avisos úteis e defender o colega respeitam; foto sem pedir e notícia sem fonte desrespeitam." }
    ],
    turbo: [
      { tipo: "memoria", titulo: "🔴 Jogo da memória dos combinados",
        enunciado: "<p>Vire duas cartas e ache os pares.</p>", dicas: ["Os significados estão no 📖 O que significa?."],
        pares: [{ a: "Ética", b: "Agir com respeito e de forma justa" }, { a: "Combinado", b: "Regra que o grupo decide junto" }, { a: "Print", b: "A foto da tela" }, { a: "Moderação", b: "Sem exagero" }],
        explicacao: "Ética, combinado, print e moderação." }
    ],
    vf: [
      { v: true, why: "Evita ofensas." },
      { v: false, corrigir: { trecho: "Posso postar foto de colega sem pedir", opcoes: ["Posso postar foto de colega sem pedir", "Peço antes de postar foto de colega", "Posto e aviso depois"], certo: "Peço antes de postar foto de colega" }, why: "Respeite a imagem do colega." },
      { v: true, why: "Evita espalhar mentira." },
      { v: true, why: "Um adulto ajuda." },
      { v: false, corrigir: { trecho: "respeita o horário de todos", opcoes: ["respeita o horário de todos", "atrapalha o descanso de todos", "é bom, porque todos acordam"], certo: "atrapalha o descanso de todos" }, why: "Nada de madrugada." }
    ]
  },

  m8: {
    pratica: [
      { tipo: "ligar", titulo: "Mão na massa: cada lugar e a sua vantagem",
        robo: BIT("🔎 Como pensar", [["Não precisa de internet? Pen drive ou HD externo.", "sem internet → pen drive"], ["Acessa de qualquer lugar? Nuvem.", "qualquer lugar → nuvem", true]]),
        enunciado: "<p>Use a tabela <strong>Onde guardar a cópia · Vantagem · Cuidado</strong>.</p>",
        pares: [{ a: "💾 Pen drive ou HD externo", b: "Não precisa de internet" }, { a: "☁️ Nuvem", b: "Acessa de qualquer lugar" }, { a: "🖥️ Outro computador", b: "Fica longe do original" }],
        explicacao: "Pen drive sem internet; nuvem de qualquer lugar; outro computador longe do original." }
    ],
    basico: [
      { tipo: "ligar", titulo: "Cada termo e o seu significado",
        pares: [{ a: "Backup", b: "Cópia de segurança dos arquivos" }, { a: "Nuvem", b: "Guardar arquivos em servidores na internet" }, { a: "Pen drive", b: "Pequeno aparelho que guarda arquivos e se liga à porta USB" }, { a: "Original", b: "O arquivo de onde a cópia foi feita" }],
        explicacao: "Backup, nuvem, pen drive e original." },
      { tipo: "ordenar", titulo: "Fazendo o backup, em ordem",
        itens: ["Escolher os arquivos importantes", "Copiar para outro lugar (pen drive ou nuvem)", "Conferir se a cópia abre", "Repetir quando tiver arquivos novos"],
        explicacao: "Escolher → copiar → conferir → repetir." },
      { tipo: "escolha", titulo: "A regra 3-2-1",
        perguntas: [
          { p: "Na regra 3-2-1, quantas cópias dos arquivos importantes?", opcoes: ["3", "1", "10"], certo: 0, why: "É o 3 da regra 3-2-1." },
          { p: "E uma cópia fica:", opcoes: ["Longe de casa", "No mesmo pen drive", "Na mesma pasta"], certo: 0, why: "Se acontecer algo em casa, essa cópia se salva." }],
        explicacao: "3 cópias, 2 tipos de lugar, 1 longe de casa." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Quem perdeu e quem não perdeu os arquivos?",
        enunciado: "<p>Para cada história, decida se a pessoa perdeu os arquivos.</p>",
        app: "💾 Histórias", botoes: [{ id: "S", rot: "😌 Não perdeu" }, { id: "P", rot: "😢 Perdeu" }],
        itens: [{ de: "Ana", t: "O celular quebrou, mas as fotos estavam também na nuvem", c: "S" },
          { de: "Léo", t: "O trabalho estava só no pen drive, e o pen drive sumiu", c: "P", why: "Sem backup, só tinha uma cópia." },
          { de: "Bia", t: "O computador queimou; ela tinha cópia no pen drive e na nuvem", c: "S" },
          { de: "Caio", t: "Fez a cópia no mesmo pen drive do original, e o pen drive estragou", c: "P", why: "A cópia precisa ficar em outro lugar." }],
        okMsg: "Você entendeu o backup! 💾",
        explicacao: "Quem tinha cópia em outro lugar não perdeu nada." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do backup",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia o 🧠 Resumo da Aula."],
        palavras: ["BACKUP", "NUVEM", "COPIA", "PENDRIVE", "ORIGINAL"],
        pistas: ["Cópia de segurança", "Guarda arquivos em servidores na internet", "O backup é uma… de segurança (sem acento)", "Pequeno aparelho que se liga à porta USB (sem espaço)", "O arquivo de onde a cópia foi feita"], tam: 10,
        explicacao: "Backup, nuvem, cópia, pen drive e original." }
    ],
    vf: [
      { v: true, why: "É a definição." },
      { v: false, corrigir: { trecho: "deve ficar no mesmo pen drive do original", opcoes: ["deve ficar no mesmo pen drive do original", "deve ficar em outro lugar", "deve ser apagado no mesmo dia"], certo: "deve ficar em outro lugar" }, why: "Se o pen drive estragar, perde os dois." },
      { v: true, why: "É a definição." },
      { v: true, why: "É o 1 da regra." },
      { v: false, corrigir: { trecho: "perde tudo", opcoes: ["perde tudo", "não perde os arquivos", "perde só as fotos"], certo: "não perde os arquivos" }, why: "A cópia está em outro lugar." }
    ]
  },

  rv: {
    basico: [
      { tipo: "relembre", de: "m1" },
      { tipo: "ordenar", de: "m1", titulo: "M1 · Remonte", itens: ["[1] Bom", "[2] dia,", "[3] turma!"], explicacao: "Bom dia, turma!" },
      { tipo: "relembre", de: "m2" },
      { tipo: "escolha", de: "m2", titulo: "M2 · Roteador", perguntas: [{ p: "Quem escolhe o caminho dos pacotes?", opcoes: ["O roteador", "O servidor"], certo: 0, why: "A cada parada, ele decide por onde seguir." }], explicacao: "O roteador." },
      { tipo: "relembre", de: "m3" },
      { tipo: "ordenar", de: "m3", titulo: "M3 · Medidas", itens: ["bit", "byte", "KB", "MB", "GB"], explicacao: "bit → byte → KB → MB → GB." },
      { tipo: "relembre", de: "m4" },
      { tipo: "escolha", de: "m4", titulo: "M4 · Metadados", perguntas: [{ p: "Data, tamanho e tipo do arquivo são:", opcoes: ["Metadados", "Pacotes"], certo: 0, why: "São dados sobre o arquivo." }], explicacao: "Metadados." },
      { tipo: "relembre", de: "m5" },
      { tipo: "escolha", de: "m5", titulo: "M5 · Obsolescência", perguntas: [{ p: "Trocar o celular só porque saiu outro é:", opcoes: ["Obsolescência", "Sustentabilidade"], certo: 0, why: "O aparelho ainda funciona: é só a moda." }], explicacao: "Pela moda." },
      { tipo: "relembre", de: "m6" },
      { tipo: "escolha", de: "m6", titulo: "M6 · Lixo eletrônico", perguntas: [{ p: "Pilha gasta vai para:", opcoes: ["O ponto de coleta", "O lixo comum"], certo: 0, why: "De lá, ela segue para a reciclagem." }], explicacao: "Ponto de coleta." },
      { tipo: "relembre", de: "m7" },
      { tipo: "escolha", de: "m7", titulo: "M7 · Grupo", perguntas: [{ p: "Foto de colega no grupo:", opcoes: ["Só pedindo antes", "Sem pedir"], certo: 0, why: "A imagem é dele." }], explicacao: "Pedindo antes." },
      { tipo: "relembre", de: "m8" },
      { tipo: "escolha", de: "m8", titulo: "M8 · Backup", perguntas: [{ p: "Backup é:", opcoes: ["Cópia de segurança", "Um jogo"], certo: 0, why: "Se o original se perder, a cópia salva." }], explicacao: "Cópia de segurança." }
    ],
    desafio: [
      { tipo: "mensagens", titulo: "🟡 Simulado: certo ou errado?",
        enunciado: "<p>Para cada frase, decida.</p>",
        app: "🌐 Rede, arquivos e planeta", botoes: [{ id: "C", rot: "✅ Certo" }, { id: "E", rot: "❌ Errado" }],
        itens: [{ de: "", t: "Os pacotes podem chegar fora de ordem", c: "C" }, { de: "", t: "1 GB é menor que 1 KB", c: "E" }, { de: "", t: "Metadados mostram a data do arquivo", c: "C" },
          { de: "", t: "Pilha pode ir no lixo comum", c: "E" }, { de: "", t: "O roteador escolhe o caminho dos pacotes", c: "C" }],
        okMsg: "Você está pronto para a prova! 🌐",
        explicacao: "Pacotes fora de ordem, metadados com data e roteador que escolhe o caminho estão certos." }
    ],
    turbo: [
      { tipo: "caca", titulo: "🔴 Caça-palavras do bimestre",
        enunciado: "<p>Leia cada pista e ache a palavra no quadro.</p>", dicas: ["Releia os 🧠 Resumos da Aula."],
        palavras: ["PACOTE", "ROTEADOR", "BYTE", "METADADOS", "RECICLAGEM", "CALOR"],
        pistas: ["Pedaço da informação que viaja", "Escolhe o caminho dos pacotes", "8 bits", "Informações sobre o arquivo", "Transformar o material usado em matéria-prima", "Estraga a bateria do celular"], tam: 11,
        explicacao: "As palavras principais do bimestre." }
    ]
  }
});

/* ===== 📝 ATIVIDADE DE RECUPERAÇÃO (rc) ===== */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-4bim"]; if (!A) return;
  const OK = ["classificar", "ligar", "ordenar", "tabela", "sinais", "rota", "memoria"];
  const pega = mid => { const x = ((A[mid] || {}).basico || []).find(a => OK.includes(a.tipo));
    return x ? Object.assign({}, x, { de: mid, titulo: mid.toUpperCase() + " · " + String(x.titulo || "") }) : null; };
  const Q = (mid, titulo, perguntas) => ({ tipo: "escolha", de: mid, titulo: mid.toUpperCase() + " · " + titulo, perguntas, explicacao: perguntas.map(q => q.p + " → <strong>" + q.opcoes[q.certo] + "</strong>").join(" · ") });
  A.rc = { basico: [
    Q("m1", "Pacotes", [{ p: "Na internet, a informação viaja em:", opcoes: ["Pacotes", "Caixas de papelão", "Um pedaço só"], certo: 0, why: "Pedaços pequenos, cada um com a sua etiqueta." }, { p: "O que ajuda a remontar a informação?", opcoes: ["O número de ordem", "A cor do pacote", "O tamanho da tela"], certo: 0, why: "Ele diz a posição: 1, 2, 3…" }]), pega("m1"),
    Q("m2", "O caminho", [{ p: "O computador onde o site fica guardado é o:", opcoes: ["Servidor", "Roteador", "Provedor"], certo: 0, why: "Ele guarda o site e responde aos pedidos." }, { p: "Os continentes se ligam pela internet por:", opcoes: ["Cabos submarinos", "Cartas", "Rádio de pilha"], certo: 0, why: "São fibras ópticas no fundo do oceano." }]), pega("m2"),
    Q("m3", "Bits e bytes", [{ p: "Um byte tem:", opcoes: ["8 bits", "2 bits", "1000 bits"], certo: 0, why: "8 bits guardam mais ou menos uma letra." }, { p: "Juntar vários arquivos num .zip menor é:", opcoes: ["Compactar", "Excluir", "Imprimir"], certo: 0, why: "Para usar depois, é só descompactar." }]), pega("m3"),
    Q("m4", "Metadados", [{ p: "Informações sobre o arquivo (data, tamanho, tipo) são os:", opcoes: ["Metadados", "Pacotes", "Bits"], certo: 0, why: "Metadados: dados sobre os dados." }, { p: "Uma pasta dentro de outra é uma:", opcoes: ["Subpasta", "Extensão", "Película"], certo: 0, why: "Como uma caixinha dentro da gaveta." }]), pega("m4"),
    Q("m5", "Consumo consciente", [{ p: "Trocar um aparelho que ainda funciona, só porque ficou velho, é:", opcoes: ["Obsolescência", "Backup", "Reciclagem"], certo: 0, why: "Ele ficou “velho” antes da hora." }, { p: "O que o calor faz com a bateria?", opcoes: ["Estraga", "Melhora", "Nada"], certo: 0, why: "Nada de sol nem de carro fechado." }]), pega("m5"),
    Q("m6", "Lixo eletrônico", [{ p: "O lugar certo para pilhas gastas é:", opcoes: ["O ponto de coleta", "O lixo comum", "O fogo"], certo: 0, why: "No lixo comum, elas contaminam." }, { p: "Usar de novo é:", opcoes: ["Reutilizar", "Recusar", "Repensar"], certo: 0, why: "Doar e consertar também são reutilizar." }]), pega("m6"),
    Q("m7", "Ética no grupo", [{ p: "A foto da tela é o:", opcoes: ["Print", "Backup", "Pacote"], certo: 0, why: "Print é a imagem do que está na tela." }, { p: "Se alguém for ofendido no grupo:", opcoes: ["Apoio e conto a um adulto", "Rio e repasso para outros", "Ofendo quem começou"], certo: 0, why: "Quem apoia ajuda a parar a ofensa." }]), pega("m7"),
    Q("m8", "Backup", [{ p: "A cópia de segurança dos arquivos é o:", opcoes: ["Backup", "Print", "Provedor"], certo: 0, why: "Cópia em outro lugar: nada se perde." }, { p: "Na regra 3-2-1, uma cópia fica:", opcoes: ["Longe de casa", "No mesmo pen drive", "Em lugar nenhum"], certo: 0, why: "Se acontecer algo em casa, essa cópia se salva." }]), pega("m8")
  ].filter(Boolean) };
})();
})();

/* ============================================================
   🌀 MODELO EM ESPIRAL (21/11/2026, levado ao ano todo — Etapa 4: 4º bimestre de 2027)
   Por missão: ❓ gancho, 🛠️ "Onde eu uso isso?" prático (jogo de situação real + 3 perguntas),
   "O que você já sabe?" na M1 e ⏱️ +25% de tempo com 2 jogos no 🟡 Desafio e no 🔴 Turbo.
   ============================================================ */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-4bim"]; if (!A) return;
  const mais = (mid, niv, ...ts) => { A[mid][niv] = (A[mid][niv] || []).concat(ts.map(t => Object.assign(t, { maisTempo: "⏱️ +25%" }))); };
  const perg = (titulo, enun, ...ps) => ({ tipo: "escolha", titulo, enunciado: `<p>${enun}</p>`, perguntas: ps.map(x => ({ p: x[0], opcoes: x[1], certo: 0, why: x[2] })) });
  const VIDA = (...ps) => perg("🛠️ E na vida real, o que você faria?", "Use o que você aprendeu hoje para responder.", ...ps);
  const msg = (titulo, app, botoes, enun, itens, okMsg, expl) => ({ tipo: "mensagens", titulo, app, botoes: botoes.map(([id, rot]) => ({ id, rot })), enunciado: `<p>${enun}</p>`,
    itens: itens.map(([t, c, why, de]) => ({ de: de || "", t, c, why })), okMsg, explicacao: expl });
  const rota = (titulo, enun, etapas, okMsg, expl) => ({ tipo: "rota", titulo, enunciado: `<p>${enun}</p>`, etapas: etapas.map(([ic, t, dica]) => dica ? { ic, t, dica } : { ic, t }), okMsg, explicacao: expl });
  const mem = (titulo, pares, expl) => ({ tipo: "memoria", titulo, enunciado: "<p>Vire duas cartas e ache os pares que combinam.</p>", pares: pares.map(([a, b]) => ({ a, b })), porRodada: 3, explicacao: expl });
  const sin = (titulo, enun, certos, errados, expl) => ({ tipo: "sinais", titulo, enunciado: `<p>${enun}</p>`, opcoes: [...certos.map(t => ({ t, certo: true })), ...errados.map(([t, why]) => ({ t, certo: false, why }))], explicacao: expl });
  const LEMBRA = "Começou o 4º bimestre! Responda o que você já sabe. Se não souber, tudo bem: chute com calma, e o portal mostra onde está a resposta. 😉";
  /* ---------- M1 · pacotes ---------- */
  A.m1.gancho = { html: "<p>📸 A Duda mandou para a avó uma foto do aniversário. Por alguns segundos apareceu o reloginho, e depois a foto chegou inteirinha, do outro lado da cidade.</p><p>🤔 Como uma foto “viaja” pelo ar e pelos fios? Ela vai inteira, de uma vez?</p>" };
  A.m1.lembra = [perg("🔍 O que você já sabe?", LEMBRA,
    ["Uma foto, um texto ou uma música guardados no computador são um…", ["Arquivo", "Teclado", "Mouse"], "São <b>arquivos</b>."],
    ["Para mandar uma carta, o envelope precisa do…", ["Endereço de quem vai receber", "Nome do cachorro", "Preço do pão"], "Do <b>endereço</b> de quem vai receber."],
    ["Montar de novo as peças de um quebra-cabeça é…", ["Remontar", "Apagar", "Desligar"], "É <b>remontar</b>."])];
  A.m1.aplicar = [
    msg("🛠️ Na vida real: qual etiqueta do pacote?", "📦 Pacote da foto", [["D", "📬 Destino"], ["O", "📮 Origem"], ["N", "🔢 Número de ordem"], ["X", "🧩 Dados"]],
      "A foto da Duda virou pacotes. Cada informação é qual etiqueta do pacote?",
      [["O celular da avó, para onde a foto vai", "D", "Diz para onde o pacote vai."], ["O celular da Duda, de onde a foto saiu", "O", "Diz de onde saiu, para a resposta voltar."],
        ["“Pedaço 3”", "N", "A posição do pedaço."], ["Um pedacinho do bolo da foto", "X", "É o pedaço da foto: os dados."], ["“Pedaço 1”", "N", "A posição do pedaço."]],
      "Pacote etiquetado! 📦", "Cada pacote leva destino, origem, número de ordem e os dados."),
    VIDA(
      ["Os pacotes da foto chegaram fora de ordem. O que ajuda a montar de novo?", ["O número de ordem de cada pacote", "A cor do pacote", "Nada: a foto se perde"], "O <b>número de ordem</b>."],
      ["A foto que você mandou travou um pouquinho e depois chegou inteira. O que pode ter acontecido?", ["Um pacote se perdeu e só ele foi pedido de novo", "A foto foi desenhada outra vez pelo celular", "O colega mandou uma foto parecida"], "Só o pedaço perdido é <b>reenviado</b>: por isso a foto chega completa."],
      ["O vídeo da aula começa a tocar antes de baixar inteiro. Por quê?", ["Os primeiros pacotes já chegaram", "O vídeo já estava no celular", "O celular gravou a aula antes"], "Com os <b>primeiros pacotes</b>, já dá para começar; os outros vão chegando."])
  ];
  mais("m1", "desafio",
    rota("🧩 Remonte a mensagem", "Os pacotes chegaram fora de ordem. Coloque <b>na ordem do número</b> para remontar a mensagem.",
      [["1️⃣", "Pacote 1: “Vovó,”"], ["2️⃣", "Pacote 2: “olha a foto”"], ["3️⃣", "Pacote 3: “do meu”"], ["4️⃣", "Pacote 4: “aniversário!”"]],
      "Mensagem remontada! 🧩", "O número de ordem diz a posição de cada pedaço."));
  mais("m1", "turbo",
    mem("🧩 Jogo da memória do pacote", [["📬 Destino", "Para onde o pacote vai"], ["📮 Origem", "De onde ele saiu"], ["🔢 Número de ordem", "A posição do pedaço"],
      ["🧩 Dados", "O pedaço da foto"], ["Remontar", "Juntar os pedaços de novo"], ["Reenviar", "Mandar de novo só o pedaço perdido"]],
      "A informação viaja em pacotes etiquetados."));

  /* ---------- M2 · caminho dos pacotes ---------- */
  A.m2.gancho = { html: "<p>🎬 O Theo assistiu a um vídeo de um youtuber de Portugal. O vídeo atravessou o oceano Atlântico em menos de um segundo!</p><p>🤔 Por onde ele passou? Voou pelo céu ou foi pelo fundo do mar?</p>" };
  A.m2.aplicar = [
    rota("🛠️ Na vida real: a viagem do vídeo", "O Theo pediu o vídeo. Coloque as paradas do caminho dos pacotes <b>na ordem</b>, do celular dele até o site.",
      [["📱", "Seu aparelho divide o pedido em pacotes"], ["📶", "O roteador de casa (Wi-Fi) manda para a internet"], ["🏢", "O provedor liga a casa à internet"],
        ["🔀", "Os roteadores da internet escolhem o caminho"], ["🌊", "Os cabos submarinos atravessam o oceano"], ["🖥️", "O servidor, onde o site fica guardado"]],
      "Viagem completa! 🌍", "Aparelho, roteador de casa, provedor, roteadores da internet, cabos submarinos e servidor."),
    VIDA(
      ["Um caminho da internet ficou congestionado. O que o roteador faz?", ["Manda o pacote por outra estrada", "Espera o caminho ficar livre", "Devolve o pacote ao celular"], "Manda por <b>outro caminho</b>."],
      ["Os pacotes sabem para onde ir pelo…", ["Endereço IP", "Nome do bairro", "Número do sapato"], "Pelo <b>endereço IP</b>."],
      ["Um navio rompeu um cabo submarino. O que os roteadores fazem?", ["Mandam os pacotes por outros cabos", "Param a internet do mundo todo", "Esperam o navio voltar ao porto"], "Há vários <b>cabos</b>: os roteadores desviam por outro caminho."])
  ];
  mais("m2", "desafio",
    msg("🔀 Quem faz isso?", "🌐 Caminho dos pacotes", [["R", "📶 Roteador de casa"], ["P", "🏢 Provedor"], ["C", "🌊 Cabo submarino"], ["S", "🖥️ Servidor"]],
      "Use a tabela das paradas do 💡 Para começar.",
      [["A empresa que liga a sua casa à internet", "P", "É o provedor."], ["Guarda o site", "S", "É o servidor."], ["Leva os pacotes de um continente para outro", "C", "Pelo fundo do mar."],
        ["Recebe os pacotes do celular pelo Wi-Fi", "R", "É o roteador de casa."], ["O EllaLink, que liga Fortaleza a Portugal", "C", "É um cabo submarino."]],
      "Você conhece o caminho! 🔀", "Cada parada tem a sua função."));
  mais("m2", "turbo",
    mem("🧩 Jogo da memória do caminho", [["Roteador", "Escolhe o caminho do pacote"], ["Provedor", "Liga a casa à internet"], ["Servidor", "Onde o site fica guardado"],
      ["Endereço IP", "O número do aparelho na rede"], ["Cabo submarino", "Fibra óptica no fundo do mar"], ["EllaLink", "Liga Fortaleza a Portugal desde 2021"]],
      "Cada pacote pode ir por um caminho diferente."));

  /* ---------- M3 · bits e bytes ---------- */
  A.m3.gancho = { html: "<p>📱 Na hora de gravar a apresentação da escola, o celular da Lia avisou: <b>“Armazenamento cheio”</b>. Ela tinha 300 fotos e 40 vídeos.</p><p>🤔 O que ocupa mais espaço: as fotos ou os vídeos? Como se mede esse espaço?</p>" };
  A.m3.aplicar = [
    msg("🛠️ Na vida real: qual medida combina?", "💾 Armazenamento", [["K", "📄 KB"], ["M", "🖼️ MB"], ["G", "🎬 GB"], ["T", "🗄️ TB"]],
      "Use a tabela das medidas: qual medida combina com cada coisa?",
      [["Uma foto do celular (3 …?)", "M", "Foto: 2 a 5 MB."], ["Um filme (2 …?)", "G", "Filme: 1 a 3 GB."], ["Um texto curto (alguns …?)", "K", "Texto curto: alguns KB."],
        ["Um HD grande (1 …?)", "T", "HD grande: 1 ou 2 TB."], ["Um pen drive (32 …?)", "G", "Pen drive: 16, 32 ou 64 GB."]],
      "Medidas no lugar! 💾", "Do menor para o maior: bit, byte, KB, MB, GB, TB."),
    VIDA(
      ["O celular da Lia está cheio. O que libera mais espaço?", ["Apagar vídeos que ela não usa", "Apagar uma mensagem curta", "Mudar o papel de parede"], "Vídeos ocupam <b>muito mais</b> que fotos e mensagens."],
      ["Ela quer mandar 10 fotos de uma vez por e-mail. Pode…", ["Juntar tudo num arquivo .zip", "Imprimir as fotos", "Desenhar as fotos"], "Compacte num <b>.zip</b>."],
      ["Ela quer achar a foto que tirou hoje, entre mil fotos. O melhor é…", ["Ordenar por data", "Ordenar por nome", "Abrir uma por uma"], "Por <b>data</b>, a mais recente aparece primeiro."])
  ];
  mais("m3", "desafio",
    msg("🗂️ Que tipo de arquivo é?", "📁 Pasta", [["I", "🖼️ Foto ou imagem"], ["V", "🎬 Vídeo"], ["T", "📄 Texto"], ["Z", "🗜️ Compactado"]],
      "Olhe a extensão (o fim do nome do arquivo).",
      [["passeio.jpg", "I", ".jpg é foto ou imagem."], ["apresentacao.mp4", "V", ".mp4 é vídeo."], ["recado.txt", "T", ".txt é texto."], ["trabalhos.zip", "Z", ".zip é compactado."], ["desenho.png", "I", ".png é imagem."]],
      "Detetive de extensões! 🗂️", "A extensão mostra o tipo do arquivo."));
  mais("m3", "turbo",
    perg("🧮 Contas com bits e bytes", "Use o 💡 Para começar.",
      ["Quantos bits tem 1 byte?", ["8", "2", "100"], "1 byte = <b>8 bits</b>."],
      ["Cerca de mil MB formam…", ["1 GB", "1 KB", "1 bit"], "Cerca de mil MB = <b>1 GB</b>."],
      ["Qual é a ordem certa, do menor para o maior?", ["bit → byte → KB → MB → GB → TB", "GB → MB → bit → TB", "TB → byte → KB"], "<b>bit → byte → KB → MB → GB → TB</b>."]));

  /* ---------- M4 · metadados ---------- */
  A.m4.gancho = { html: "<p>🖼️ Uma foto antiga apareceu no computador da escola. Ninguém lembrava quando nem onde ela tinha sido tirada… até a professora clicar com o botão direito e abrir as Propriedades.</p><p>🤔 Como o computador “sabia” a data e o aparelho daquela foto?</p>" };
  A.m4.aplicar = [
    msg("🛠️ Na vida real: nome bom ou ruim?", "📁 Meus arquivos", [["B", "👍 Nome bom"], ["R", "👎 Nome ruim"]],
      "Qual nome de arquivo ajuda a achar depois?",
      [["2027-ciencias-planetas", "B", "Começa com o ano e diz o assunto."], ["documento1", "R", "Não diz nada: se perde."], ["2027-historia-trabalho-grupo", "B", "Ano e assunto."],
        ["sem nome", "R", "Não diz nada."], ["foto123", "R", "Não diz o que é."]],
      "Organizador nota 10! 📁", "Começar o nome com o ano deixa os arquivos em ordem sozinhos."),
    VIDA(
      ["Para descobrir quando uma foto foi tirada, você…", ["Abre as Propriedades com o botão direito", "Muda o nome da foto para a data de hoje", "Olha a pasta em que ela está guardada"], "Abra as <b>Propriedades</b>."],
      ["Uma pasta dentro de outra pasta é uma…", ["Subpasta", "Extensão", "Janela"], "É uma <b>subpasta</b>."],
      ["A foto pode guardar o local onde foi tirada se…", ["A localização estava ligada", "A foto for colorida", "O celular for novo"], "Só se a <b>localização estava ligada</b>."])
  ];
  mais("m4", "desafio",
    msg("🏷️ Qual metadado é?", "📄 Propriedades de passeio.jpg", [["N", "📛 Nome e extensão"], ["T", "📏 Tamanho"], ["C", "📅 Data de criação"], ["M", "✏️ Data de modificação"], ["L", "📍 Local"]],
      "Cada informação das Propriedades é qual metadado?",
      [["passeio.jpg", "N", "Nome e extensão."], ["3 MB", "T", "Tamanho."], ["Criado em 12/09/2027", "C", "Data de criação."], ["Modificado em 15/09/2027", "M", "Data de modificação."], ["Curionópolis, PA", "L", "Local onde a foto foi tirada."]],
      "Metadados descobertos! 🏷️", "Metadados são dados sobre os dados."));
  mais("m4", "turbo",
    rota("🗂️ Monte o caminho da pasta", "A foto do passeio fica em <b>Fotos › 2027 › Passeio</b>. Coloque as pastas e o arquivo na ordem, do mais de fora para o mais de dentro.",
      [["📁", "Fotos"], ["📁", "2027"], ["📁", "Passeio"], ["🖼️", "passeio.jpg"]],
      "Arquivo encontrado! 🗂️", "Pastas são como gavetas: dentro da pasta Fotos fica a subpasta 2027, e dentro dela a subpasta Passeio."));

  /* ---------- M5 · obsolescência ---------- */
  A.m5.gancho = { html: "<p>📱 O celular do Gabriel funciona direitinho. Mas saiu um modelo novo, e metade da sala diz que o dele é “velho”.</p><p>🤔 Ele precisa mesmo de um novo, ou só quer? Quem ganha quando a gente troca o aparelho sem precisar?</p>" };
  A.m5.aplicar = [
    msg("🛠️ Na vida real: que tipo de obsolescência?", "📱 Aparelhos “velhos”", [["P", "📉 Pela moda"], ["A", "🔄 Falta de atualização"], ["C", "🔧 Difícil de consertar"]],
      "Por que cada aparelho ficou “velho” antes da hora?",
      [["Trocar o celular só porque saiu um modelo novo", "P", "É pela moda (perceptiva)."], ["O tablet parou de receber atualizações e o jogo não abre mais", "A", "Falta de atualização."],
        ["A peça da tela é tão cara que sai mais em conta comprar outro", "C", "Difícil de consertar."], ["“Todo mundo tem o novo, o meu é feio”", "P", "Pela moda."]],
      "Mandou bem! 📱", "Obsolescência: o aparelho fica “velho” antes da hora."),
    VIDA(
      ["Antes de trocar o celular, a 1ª pergunta é…", ["Ele ainda funciona?", "Qual é a cor nova?", "Quem tem o mais caro?"], "1) <b>Ainda funciona?</b> 2) Dá para consertar? 3) Preciso ou só quero?"],
      ["A caixinha de som parou de ligar. Antes de comprar outra, você…", ["Vê se dá para consertar", "Compra logo uma maior", "Joga no lixo comum"], "A 2ª pergunta: <b>dá para consertar?</b> Às vezes é só a bateria."],
      ["Consumo consciente é comprar pensando…", ["No bolso, no planeta e no necessário", "Na propaganda, na cor e na marca", "No que os colegas têm e mostram"], "No <b>bolso</b>, no <b>planeta</b> e na <b>necessidade</b>."])
  ];
  mais("m5", "desafio",
    rota("🤔 Antes de trocar", "Coloque <b>na ordem</b> as 3 perguntas do 💡 Para começar.",
      [["1️⃣", "Ele ainda funciona?"], ["2️⃣", "Dá para consertar?"], ["3️⃣", "Eu preciso mesmo de um novo, ou só quero?"]],
      "Consumidor consciente! 🤔", "Funciona? Dá para consertar? Preciso ou só quero?"));
  mais("m5", "turbo",
    sin("🛡️ Para o aparelho durar mais", "Marque só os cuidados que fazem o aparelho <b>durar mais</b>.",
      ["Usar capa e película", "Deixar longe do calor", "Apagar o que não usa", "Usar o carregador adequado"],
      [["Usar qualquer carregador barato", "Carregador ruim pode estragar a bateria."], ["Deixar no sol dentro do carro", "O calor estraga a bateria."]],
      "Capa, película, longe do calor, apagar o que não usa e carregador adequado."));

  /* ---------- M6 · lixo eletrônico ---------- */
  A.m6.gancho = { html: "<p>🔋 As pilhas do controle da TV acabaram. O irmão do Rafa já ia jogar tudo no lixo da cozinha, junto com o fone quebrado.</p><p>🤔 Qual é o problema? Para onde vai esse lixo depois?</p>" };
  A.m6.aplicar = [
    msg("🛠️ Na vida real: qual R?", "♻️ Os 5 Rs", [["P", "🤔 Repensar"], ["C", "🙅 Recusar"], ["D", "📉 Reduzir"], ["U", "🔁 Reutilizar"], ["R", "♻️ Reciclar"]],
      "Cada atitude é qual dos 5 Rs?",
      [["Pensar antes de comprar um fone novo", "P", "Repensar."], ["Levar as pilhas gastas ao ponto de coleta", "R", "Reciclar."], ["Doar o celular antigo que ainda funciona", "U", "Reutilizar."],
        ["Dizer não ao brinde de plástico que você não vai usar", "C", "Recusar."], ["Fazer o carregador durar mais, usando com cuidado", "D", "Reduzir."]],
      "Os 5 Rs na prática! ♻️", "Repensar, recusar, reduzir, reutilizar e reciclar."),
    VIDA(
      ["O mercado tem uma caixa com o desenho de uma pilha. Para que serve?", ["Mandar pilhas à reciclagem", "Vender pilhas usadas", "Guardar as pilhas novas"], "É um <b>ponto de coleta</b>: de lá, as pilhas vão para a reciclagem."],
      ["Queimar lixo eletrônico…", ["Solta fumaça tóxica", "É o jeito certo", "Faz o lixo virar celular novo"], "Solta <b>fumaça tóxica</b>."],
      ["No lixo comum, os metais e as pilhas podem…", ["Contaminar o solo e a água", "Virar adubo", "Sumir sozinhos"], "Podem <b>contaminar</b> o solo e a água."])
  ];
  mais("m6", "desafio",
    msg("🗑️ Para onde vai?", "♻️ Separando o lixo", [["E", "♻️ Ponto de coleta (lixo eletrônico)"], ["L", "🗑️ Lixo comum"]],
      "Lixo eletrônico é todo aparelho eletrônico jogado fora. Para onde vai cada coisa?",
      [["Pilha gasta", "E", "Pilha é lixo eletrônico."], ["Casca de banana", "L", "Não é eletrônico."], ["Carregador quebrado", "E", "É eletrônico."], ["Fone estragado", "E", "É eletrônico."], ["Papel de bala", "L", "Não é eletrônico."]],
      "Lixo bem separado! ♻️", "Aparelhos, pilhas e baterias vão para o ponto de coleta."));
  mais("m6", "turbo",
    mem("🧩 Jogo da memória: os 5 Rs e o perigo do fogo", [["🤔 Repensar", "Pensar antes de comprar"], ["🙅 Recusar", "Dizer não ao que não é necessário"], ["📉 Reduzir", "Usar menos e fazer durar"],
      ["🔁 Reutilizar", "Doar, consertar, usar de outro jeito"], ["♻️ Reciclar", "Levar ao ponto de coleta"], ["🔥 Queimar", "Solta fumaça tóxica"]],
      "Os 5 Rs cuidam do planeta. Queimar não é um R: solta fumaça tóxica."));

  /* ---------- M7 · ética no grupo ---------- */
  A.m7.gancho = { html: "<p>📲 Às 2 da manhã, o celular da Bia apitou 30 vezes: era o grupo da turma, cheio de figurinhas e um print de uma conversa particular de um colega.</p><p>🤔 O que deu errado nesse grupo? Que combinados fariam falta?</p>" };
  A.m7.aplicar = [
    msg("🛠️ Na vida real: respeita o combinado?", "💬 Grupo da turma", [["S", "✅ Respeita"], ["N", "🚫 Desrespeita"]],
      "Cada atitude no grupo respeita ou desrespeita os combinados?",
      [["Mandar o recado da prova às 19h", "S", "Assunto do grupo e no horário."], ["Postar a foto de um colega sem pedir", "N", "Só pedindo antes."], ["Repassar o print da conversa de outro grupo", "N", "A conversa era só daquele grupo."],
        ["Conferir a notícia antes de repassar", "S", "Evita espalhar mentira."], ["Mandar 100 figurinhas seguidas", "N", "Com moderação."]],
      "Grupo em paz! 💬", "Escreva como se a pessoa estivesse na frente, fale do assunto, respeite o horário e peça antes de postar foto."),
    VIDA(
      ["Mandaram no grupo a foto da prova de um colega, com nota baixa. Você…", ["Não repassa e pede para apagar", "Repassa para quem faltou", "Comenta a nota com um emoji"], "A nota é <b>do colega</b>: não repassar e pedir para apagar é ser ético."],
      ["Escrever no grupo como se a pessoa estivesse na sua frente…", ["Evita ofensas", "Deixa a mensagem mais mal-educada", "Não muda nada"], "<b>Evita ofensas</b>."],
      ["Áudios e figurinhas no grupo:", ["Com moderação", "Quanto mais, melhor", "Só de madrugada"], "<b>Com moderação</b>."])
  ];
  mais("m7", "desafio",
    sin("🤝 Alguém foi ofendido. O que fazer?", "Marque só as atitudes <b>éticas</b>.",
      ["Não rir", "Não repassar", "Apoiar o colega", "Contar a um adulto (professor, família)"],
      [["Mandar risadas no grupo", "Ajuda a ofensa a crescer."], ["Tirar print e mandar para outro grupo", "Espalha a ofensa."]],
      "Apoio e conto a um adulto."));
  mais("m7", "turbo",
    mem("🧩 Jogo da memória dos combinados", [["🙂 Escrever como se estivesse na frente", "Evita ofensas"], ["🎯 Falar do assunto", "O grupo não vira bagunça"], ["🌙 Respeitar o horário", "As pessoas descansam"],
      ["📸 Pedir antes de postar foto", "Respeita a imagem do colega"], ["🔁 Não repassar print", "A conversa era só daquele grupo"], ["🧐 Conferir antes de repassar", "Evita espalhar mentira"]],
      "Ética é respeitar os combinados também na internet."));

  /* ---------- M8 · backup ---------- */
  A.m8.gancho = { html: "<p>💧 O celular da Carol caiu na piscina e não ligou mais. Todas as fotos da viagem estavam só nele.</p><p>🤔 Dava para ter salvado as fotos antes? Onde elas deveriam estar também?</p>" };
  A.m8.aplicar = [
    msg("🛠️ Na vida real: onde guardar a cópia?", "💾 Backup", [["P", "💾 Pen drive ou HD externo"], ["N", "☁️ Nuvem"], ["O", "🖥️ Outro computador"]],
      "Use a tabela do 💡 Para começar: qual lugar combina com cada situação?",
      [["Quero acessar as fotos de qualquer lugar", "N", "A nuvem acessa de qualquer lugar."], ["Na casa não tem internet", "P", "Pen drive ou HD externo não precisa de internet."],
        ["Quero a cópia guardada em servidores na internet", "N", "A nuvem guarda em servidores na internet."], ["Tenho o computador da casa da tia", "O", "Fica longe do original."]],
      "Cópia segura! 💾", "Backup é uma cópia guardada em outro lugar, nunca no mesmo pen drive do original."),
    VIDA(
      ["A Carol fez uma viagem com muitas fotos. Quando fazer o backup?", ["Logo depois da viagem", "Só quando o celular quebrar", "Nunca"], "Sempre que tiver <b>arquivos novos importantes</b>."],
      ["O celular da Carol sumiu, mas as fotos estavam na nuvem. E agora?", ["Ela entra na conta em outro aparelho", "Ela perdeu todas as fotos", "Ela precisa do mesmo celular"], "A <b>nuvem</b> abre em qualquer aparelho, com a conta e a senha."],
      ["Para usar a nuvem, é preciso…", ["Internet e uma senha forte", "Um pen drive e um cabo", "Uma impressora ligada"], "<b>Internet</b> e <b>senha forte</b>."])
  ];
  mais("m8", "desafio",
    perg("3️⃣2️⃣1️⃣ A regra 3-2-1", "Use o 💡 Para começar.",
      ["As fotos da família estão só no celular. Pela regra 3-2-1, o que você faz?", ["Guarda mais duas cópias, uma delas fora de casa ou na nuvem", "Tira um print de cada foto no mesmo celular", "Deixa como está: o celular é novo"], "<b>3</b> cópias, em <b>2</b> lugares diferentes, e <b>1</b> fora de casa."],
      ["Em quantos tipos de lugar diferentes?", ["2", "1", "5"], "Em <b>2</b> tipos de lugar."],
      ["Quantas cópias longe de casa?", ["1, como na nuvem", "Nenhuma delas", "Todas as 3"], "<b>1</b> longe de casa."]));
  mais("m8", "turbo",
    sin("💾 Backup bem feito", "Marque só o que é um <b>backup bem feito</b>.",
      ["Copiar as fotos para a nuvem", "Copiar o trabalho para um HD externo", "Guardar uma cópia em outro computador"],
      [["Copiar para outra pasta do mesmo pen drive", "Se o pen drive se perder, perde tudo."], ["Deixar tudo só no celular", "Se o celular quebrar, perde tudo."]],
      "Backup: cópia em outro lugar."));
})();

/* ---------- ✨ Melhorias do 4º bimestre (27/12/2026, "Autorizo"): Desafio e Turbo com mais tarefas (a aula tem 35 min de missão), ⭐ Bônus
   em toda missão, Turbo que junta missões passadas, Revisão com formatos variados e enunciado em toda tarefa. O Básico não cresceu. ---------- */
(function () {
  const A = PORTAL.atividades["informatica-6ano-2027-4bim"]; if (!A) return;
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
  /* M1 · pacotes */
  bonus("m1", tira("m1", "turbo", 1)); A.m1.turbo = []; tira("m1", "desafio", 1);   // as duas memórias eram quase iguais, e a 2ª mensagem repetia a Mão na massa
  A.m1.desafio.push(M("Que etiqueta está com defeito?", "📦 Pacotes com problema", [["D", "📬 Destino"], ["O", "📮 Origem"], ["N", "🔢 Número de ordem"]], "Descubra qual etiqueta faltou ou está errada.", [["O pacote não sabe para onde ir.", "D", "Sem destino, ele não chega."], ["A mensagem chegou assim: “festa? à vai Você”.", "N", "Sem o número, ninguém sabe a posição."], ["O site quer responder, mas não sabe para quem.", "O", "A origem diz para onde a resposta volta."], ["A foto da Lia foi parar no celular de outra pessoa.", "D", "O endereço de destino estava errado."], ["O começo do áudio tocou no fim.", "N", "Os pedaços ficaram fora de ordem."]], "Destino leva, origem traz a resposta, número arruma. Cada etiqueta tem o seu trabalho."),
  T("🔢 Quantos pacotes?", "Num jogo inventado, cada pacote leva <strong>10 letras</strong>. Divida o número de letras por 10.", ["Mensagem", "Pacotes"], [["Um recado de 30 letras", null, "3"], ["Um bilhete de 50 letras", null, "5"], ["Uma carta de 120 letras", null, "12"], ["Perdeu-se 1 dos 12 pacotes. Quantos são reenviados?", null, "1"]], "30 ÷ 10: quantos grupos de 10 cabem em 30?", "30 ÷ 10 = 3 · 50 ÷ 10 = 5 · 120 ÷ 10 = 12. Só o pacote perdido volta: 1."));
  A.m1.turbo.push(O("O pacote que se perdeu", "A foto tem 4 pacotes, e o número 3 sumiu. Coloque em ordem.", ["A foto é dividida em 4 pacotes", "Chegam os pacotes 1, 2 e 4", "O aparelho percebe que falta o número 3", "O pacote 3 é pedido outra vez", "O pacote 3 chega, e a foto é remontada"], "Como o aparelho descobre qual sumiu? Pelo número.", "O número de ordem faz duas coisas: arruma os pedaços e mostra qual está faltando."),
  T("O que já chegou?", "A foto tem <strong>6 pacotes</strong>. Olhe os números que chegaram. Qual falta?", ["Chegaram", "Falta o número"], [["1, 2, 3, 5, 6", null, "4"], ["6, 1, 3, 2, 4", null, "5"], ["5, 3, 6, 4, 2", null, "1"], ["2, 4, 1, 5, 3", null, "6"]], "Conte de 1 a 6 e risque os que chegaram.", "A ordem de chegada não importa: o que vale é achar o número que falta."),
  L("O programa que divide a foto (com os blocos do 3º bimestre 🔁)", "Mandar pacotes também é um algoritmo. Ligue cada parte ao bloco que ajuda.", [["Mandar um pacote por vez, até o último", "repita"], ["Se o pacote se perder, mandar de novo; senão, seguir", "se… senão"], ["Guardar quantos pacotes já foram", "variável"], ["Começar quando a pessoa aperta Enviar", "⚡ quando (evento)"]], "Repetição, seleção, variável e evento: por trás da internet também há programas."));

  /* M2 · caminho */
  bonus("m2", tira("m2", "turbo", 1)); { const comp = tira("m2", "turbo", 0); tira("m2", "desafio", 1); A.m2.desafio.push(comp,   // quem faz o quê já está na Mão na massa
    M("🩺 Onde está o problema?", "🆘 A internet parou", [["C", "📶 No roteador de casa"], ["P", "🏢 No provedor"], ["S", "🖥️ No servidor do site"]], "Descubra em que parada a viagem parou.", [["O roteador está desligado da tomada.", "C", "Sem ele, o celular não chega à internet."], ["Só um site não abre; os outros abrem.", "S", "O caminho funciona: o problema é aquele servidor."], ["O bairro todo, que usa a mesma empresa, ficou sem internet.", "P", "A empresa liga as casas à internet."], ["O celular da mãe funciona no Wi-Fi do vizinho, mas em casa não: a luz do aparelho com antenas está apagada.", "C", "O aparelho com antenas é o roteador."], ["O site do jogo avisou que o computador dele está em conserto.", "S", "É o servidor do jogo."]], "Pergunte: é só na minha casa, no bairro todo ou só naquele site?")); }
  A.m2.turbo.push(T("🔢 Qual caminho é mais rápido?", "Cada trecho tem um tempo, em milésimos de segundo: <strong>celular–A 5 · A–B 10 · B–servidor 20 · A–C 5 · C–servidor 15</strong>. <strong>Some</strong> os trechos.", ["Caminho", "Resposta"], [["celular → A → B → servidor", null, "35"], ["celular → A → C → servidor", null, "25"], ["Qual o roteador A deve escolher?", ["por B", "por C"], "por C"], ["O trecho A–C quebrou. Quanto tempo vai levar agora?", null, "35"]], "Um número para cada seta.", "5 + 10 + 20 = 35 · 5 + 5 + 15 = 25. O roteador escolhe por C. Se C quebra, ele desvia por B: 35."),
  O("Um vídeo de Portugal", "Você abre um vídeo guardado num servidor em Portugal. Por onde os pacotes do vídeo passam até você?", ["🖥️ Servidor em Portugal", "🌊 Cabo submarino", "🔀 Roteadores da internet, no Brasil", "🏢 Provedor", "📶 Roteador de casa", "📱 Seu celular"], "Agora a viagem é ao contrário: do site para você.", "O pedido vai, e o vídeo volta pelo mesmo tipo de estrada, de trás para a frente."),
  S("Destino e caminho (com a Missão 1 🔁)", "Marque só o que é <strong>verdade</strong>.", [["O endereço de destino do pacote é um endereço IP", true], ["Pacotes que foram por caminhos diferentes podem chegar fora de ordem", true], ["O número de ordem ajuda, mesmo quando os caminhos são diferentes", true], ["Se um caminho quebra, a foto inteira some", "O roteador desvia, e só o pacote perdido é pedido de novo."], ["O roteador abre o pacote para ver a foto", "Ele olha o endereço para escolher o caminho."]], "Junte as etiquetas da Missão 1 com as paradas de hoje.", "O IP diz para onde ir, o roteador escolhe por onde, e o número arruma a chegada."));

  /* M3 · bits e bytes */
  tira("m3", "desafio", 2); tira("m3", "turbo", 1);   // repetiam a 1ª tarefa do Desafio e as contas do Básico
  A.m3.turbo.push(T("💡 Leia as lâmpadas (com 0 e 1)", "Regra inventada: cada letra tem <strong>3 lâmpadas</strong>. Acesa 💡 vale 1 e apagada ⚫ vale 0. <strong>A = 001 · B = 010 · O = 100 · L = 101</strong>. Que letra é?", ["Lâmpadas", "Letra"], [["⚫💡⚫", ["A", "B", "O", "L"], "B"], ["💡⚫⚫", ["A", "B", "O", "L"], "O"], ["💡⚫💡", ["A", "B", "O", "L"], "L"], ["⚫⚫💡", ["A", "B", "O", "L"], "A"]], "Escreva 0 ou 1 embaixo de cada lâmpada e procure na regra.", "010 = B, 100 = O, 101 = L, 001 = A. Você leu <strong>BOLA</strong> em binário!"),
  T("🔢 Pacotes de arquivos grandes (com a Missão 1 🔁)", "Num jogo inventado, cada pacote leva <strong>1 MB</strong>. Lembre: 1 GB é cerca de 1000 MB.", ["Arquivo", "Pacotes"], [["Uma foto de 3 MB", null, "3"], ["Dois áudios de 4 MB cada", null, "8"], ["Um filme de 2 GB", null, "2000"], ["O filme perdeu 5 pacotes. Quantos são reenviados?", null, "5"]], "2 GB: troque por MB antes de contar.", "3 · 4 + 4 = 8 · 2 × 1000 = 2000 · só os 5 perdidos. Arquivo grande, muito mais pacotes: por isso o filme demora."));

  /* M4 · metadados e pastas */
  bonus("m4", tira("m4", "turbo", 0)); A.m4.turbo = [];   // o caminho das pastas já está no Básico
  A.m4.desafio.push({ id: "m4-sim-pastas", tipo: "sim_pc", titulo: "🗂️ Simulador: veja os metadados e arrume a pasta", enunciado: "<p>No <strong>computador de mentira</strong>, olhe as Propriedades de uma foto, crie uma pasta e guarde as fotos nela. O <strong>Bit</strong> confere cada passo.</p>",
    abertas: ["exp"], inicioPasta: "Imagens", pastas: { "Imagens": [{ nome: "cachoeira", ext: "jpg", kb: 3072, figura: "🏞️" }, { nome: "onibus", ext: "jpg", kb: 2048, figura: "🚌" }, { nome: "gatinho", ext: "png", kb: 900, figura: "🐱" }] },
    passos: [{ faca: "Veja os <b>metadados</b> da foto <b>cachoeira</b>: clique nela com o <b>botão direito</b> e escolha <b>Propriedades</b>.", ok: "prop:arq:cachoeira*", onde: "arq:cachoeira", demo: [["direito", "arq:cachoeira"], ["menu", "Propriedades"]], dica: "Propriedades é a última opção do menu." },
      { faca: "Ache o <b>Tamanho</b> e a data em <b>Criado em</b>. Depois, clique em <b>OK</b>.", ok: "fechar:propriedades", dica: "O botão OK fica embaixo da janela." },
      { faca: "Clique com o <b>botão direito</b> na parte branca e escolha <b>Novo › Pasta</b>.", ok: "criar:pasta:Imagens", dica: "Botão direito embaixo dos arquivos, onde está vazio." },
      { faca: "Dê o nome <b>2027-passeio</b> e aperte <b>Enter</b>.", ok: "/^renomear:pasta:.*>2027-passeio$/", dica: "Nome não está selecionado? Botão direito na Nova pasta › Renomear." },
      { faca: "<b>Arraste</b> a <b>cachoeira</b> para dentro da pasta <b>2027-passeio</b>.", ok: ["mover:arq:cachoeira*>2027-passeio", { estado: "pastaTem", pasta: "2027-passeio", item: "cachoeira" }], dica: "A pasta sumiu? Toque em ↺ Recomeçar.", onde: "arq:cachoeira" },
      { faca: "Arraste também o <b>onibus</b>. O gatinho não é do passeio: ele fica.", erros: { "mover:arq:gatinho*": "O gatinho não é do passeio: abra a pasta e arraste-o de volta para Imagens." }, ok: ["mover:arq:onibus*>2027-passeio", { estado: "pastaTem", pasta: "2027-passeio", item: "onibus" }], dica: "A pasta sumiu? Toque em ↺ Recomeçar.", onde: "arq:onibus" }],
    fimMsg: "Você leu os metadados e organizou as fotos numa pasta com nome que diz tudo!", explicacao: "Botão direito › Propriedades mostra os metadados. A pasta com o ano e o assunto no nome se acha depressa." });
  A.m4.turbo.push(T("🕵️ Detetive dos metadados", "Três arquivos: <strong>redacao.docx</strong> (criado 02/09, modificado 10/09, 20 KB) · <strong>praia.jpg</strong> (criado 05/09, modificado 05/09, 4 MB) · <strong>festa.mp4</strong> (criado 08/09, modificado 09/09, 300 MB).", ["Pergunta", "Resposta"], [["Qual foi mudado por último?", ["redacao.docx", "praia.jpg", "festa.mp4"], "redacao.docx"], ["Qual nunca foi mudado depois de criado?", ["redacao.docx", "praia.jpg", "festa.mp4"], "praia.jpg"], ["Qual ocupa mais espaço?", ["redacao.docx", "praia.jpg", "festa.mp4"], "festa.mp4"], ["Qual foi criado primeiro?", ["redacao.docx", "praia.jpg", "festa.mp4"], "redacao.docx"]], "Criado é uma data; modificado é outra. Leia com calma.", "Modificado em 10/09: a redação. Datas iguais: a praia não mudou. 300 MB: a festa. Criada em 02/09: a redação."),
  O("Com o ano no começo", "O computador põe os nomes em ordem sozinho: primeiro os números menores. Em que ordem estas pastas aparecem?", ["2025-ferias", "2026-formatura", "2027-ciencias", "2027-passeio"], "Compare o ano. Se for igual, olhe a primeira letra depois do traço.", "2025, 2026, 2027. Nas duas de 2027, o c vem antes do p. Com o ano no começo, a pasta se arruma sozinha."),
  M("Certo ou errado sobre os arquivos? (com a Missão 3 🔁)", "📷 Antes de mandar o arquivo", [["S", "✅ Certo"], ["N", "❌ Errado"]], "Leia cada frase e decida: está certa ou errada?", [["Uma foto pode contar onde foi tirada, se a localização estava ligada.", "S", "O local vai nos metadados."], ["Um arquivo de 300 MB é menor que um de 4 MB.", "N", "300 é maior que 4, na mesma medida."], ["A extensão .jpg avisa que é uma imagem.", "S", "A extensão mostra o tipo."], ["Mudar o nome da foto apaga a data em que ela foi criada.", "N", "O nome muda; a data de criação fica."], ["Várias fotos do passeio podem ir juntas num .zip.", "S", "Compactar junta tudo num arquivo só."]], "Nome, tamanho, data, tipo e local: o arquivo conta muito sobre ele mesmo."));

  /* M5 · consumo consciente */
  bonus("m5", tira("m5", "turbo", 0)); A.m5.turbo = []; tira("m5", "desafio", 1);   // as perguntas e os cuidados já estão no Básico
  A.m5.desafio.push(T("🔢 Consertar ou comprar?", "Preços inventados: celular novo <strong>900 reais</strong> · tela nova <strong>200 reais</strong> · bateria nova <strong>100 reais</strong>. <strong>Some</strong> ou <strong>subtraia</strong>.", ["Pergunta", "Reais"], [["Trocar a tela e a bateria custa…", null, "300"], ["Quanto a família economiza se consertar, em vez de comprar?", null, "600"], ["Consertar só a tela economiza…", null, "700"]], "Primeiro some o conserto; depois, tire do preço do novo.", "200 + 100 = 300 · 900 − 300 = 600 · 900 − 200 = 700. O conserto protege o bolso e o planeta."),
  M("O que a propaganda quer?", "📺 Anúncios da loja", [["M", "📉 Usa a moda"], ["P", "⏰ Dá pressa"], ["I", "ℹ️ Só informa"]], "Cada anúncio usa um jeito de vender. Descubra.", [["“Só hoje! Últimas peças!”", "P", "A pressa não deixa pensar."], ["“Todo mundo já tem. E você?”", "M", "Faz você se sentir de fora."], ["“Bateria de 5 horas. Garantia de 1 ano.”", "I", "São dados para comparar."], ["“O seu ficou velho: o novo é azul!”", "M", "Só a cor mudou."], ["“Corra, a oferta acaba em 10 minutos!”", "P", "Pressa de novo."]], "Sentiu pressa ou vontade de ser igual? Pare e faça as 3 perguntas."));
  A.m5.turbo.push(T("🔢 Quantos aparelhos em 12 anos?", "Duas famílias, em <strong>12 anos</strong>. <strong>Divida</strong> 12 pelos anos que cada celular dura.", ["Família", "Celulares"], [["Troca a cada 2 anos", null, "6"], ["Troca a cada 4 anos", null, "3"], ["Quantos a segunda família deixa de comprar?", null, "3"]], "Quantos grupos de 2 cabem em 12?", "12 ÷ 2 = 6 · 12 ÷ 4 = 3 · 6 − 3 = 3. São 3 celulares a menos, e cada um faria o caminho inteiro: mina, fábrica e transporte."),
  C("Em que etapa acontece?", "Separe cada cena na etapa certa do caminho da produção.", [["E", "Extração", "⛏️", "tirar da natureza"], ["F", "Fabricação", "🏭", "montar"], ["T", "Transporte", "🚢", "levar"], ["U", "Uso", "📱", "na sua mão"]], [["O cobre sai da mina", "🪨", "E"], ["O navio cruza o oceano", "🌊", "T"], ["As peças são montadas", "🔩", "F"], ["Você põe a capa e a película", "🛡️", "U"], ["O caminhão entrega na loja", "🚚", "T"], ["O cobalto é tirado do chão", "⚒️", "E"]], "Trocar antes da hora repete tudo isso. Cuidar bem é ficar mais tempo na etapa do uso."),
  S("Antes de trocar o celular cheio (com as Missões 3 e 4 🔁)", "O celular da Ana está lento e sem espaço, mas funciona. O que fazer <strong>antes</strong> de pensar num novo?", [["Apagar vídeos repetidos, que ocupam muitos MB", true], ["Ver em Propriedades ou Detalhes o que é maior", true], ["Tirar os aplicativos que ela não usa", true], ["Comprar um da cor da moda", "É desejo: o dela ainda funciona."], ["Apagar 1 mensagem de texto", "Texto ocupa poucos KB: quase nada muda."]], "Lembre: vídeo ocupa muito mais espaço que texto.", "Liberar espaço deixa o aparelho mais rápido e adia a troca."));

  /* M6 · lixo eletrônico */
  bonus("m6", tira("m6", "turbo", 1)); tira("m6", "desafio", 1);   // repetia a 1ª tarefa e o Básico
  A.m6.desafio.push(T("🔢 A campanha em números", "Pilhas que cada turma trouxe: <strong>6º A 40 · 6º B 25 · 6º C 35</strong>. <strong>Some</strong> e compare.", ["Pergunta", "Resposta"], [["Quantas pilhas ao todo?", null, "100"], ["Quem trouxe mais?", ["6º A", "6º B", "6º C"], "6º A"], ["Quantas o 6º A trouxe a mais que o 6º B?", null, "15"], ["A caixa cheia tem 120. Quantas faltam?", null, "20"]], "40 + 35 = 75, e mais 25.", "40 + 25 + 35 = 100 · 40 − 25 = 15 · 120 − 100 = 20. São 100 pilhas a menos contaminando a terra."),
  L("O que acontece depois?", "Ligue a atitude à consequência.", [["Jogar a pilha no lixo comum", "O metal pode chegar à água do rio"], ["Queimar o fio para tirar o cobre", "Fumaça tóxica no ar"], ["Levar ao ponto de coleta", "O material volta para a fábrica"], ["Doar o que ainda funciona", "Outra pessoa usa por mais tempo"]], "O mesmo aparelho pode virar problema ou virar material novo. Depende de quem joga fora."));
  A.m6.turbo.push(M("Que R vem primeiro?", "🧠 Escolha o melhor R para cada caso", [["C", "🙅 Recusar"], ["U", "🔁 Reutilizar"], ["R", "♻️ Reciclar"]], "Quando dá para fazer um R de antes, ele é melhor que reciclar.", [["Um tablet antigo que ainda liga", "U", "Alguém pode usar: doe."], ["Um carregador queimado, sem conserto", "R", "Não serve mais: ponto de coleta."], ["A loja oferece um fone de brinde, e você já tem dois", "C", "Não precisa: diga não."], ["Uma tela quebrada que a loja não conserta", "R", "Vai para o ponto de coleta."], ["Um teclado que só precisa de limpeza", "U", "Limpou, usou de novo."]], "Primeiro não criar o lixo; depois usar de novo; por último, reciclar."),
  S("A viagem da pilha (com a Missão 5 🔁)", "Pense no caminho da produção. Reciclar ajuda porque…", [["Os metais voltam a ser usados", true], ["É preciso tirar menos metal das minas", true], ["A terra e a água ficam limpas", true], ["A pilha gasta volta a ter carga sozinha", "Ela vira material para outras coisas."], ["Assim posso comprar sem pensar", "O primeiro R é repensar."]], "Olhe a primeira etapa do caminho: a extração.", "Reciclar encurta o caminho: o metal sai do ponto de coleta, e não da mina."));

  /* M7 · ética no grupo */
  bonus("m7", tira("m7", "turbo", 1)); A.m7.turbo = [];
  A.m7.desafio.push(T("✏️ Reescreva o recado", "A ideia é a mesma, mas o jeito muda tudo. Escolha a versão que respeita o combinado.", ["Mensagem", "Melhor versão"], [["“ALGUÉM SABE A TAREFA???”, às 23h50", ["“Boa tarde! Qual é a tarefa?”, no dia seguinte", "“Acordem! Qual é a tarefa?”"], "“Boa tarde! Qual é a tarefa?”, no dia seguinte"], ["“Olhem a cara do Beto nesta foto kkk”", ["“Beto, posso postar a nossa foto?”", "“Beto, já postei, tá?”"], "“Beto, posso postar a nossa foto?”"], ["“A escola vai fechar!!! Repassem!”", ["“Dizem que a escola vai fechar.”", "“Vou perguntar na secretaria e conto aqui.”"], "“Vou perguntar na secretaria e conto aqui.”"]], "Horário, foto e notícia: qual combinado vale em cada linha?", "Horário bom, foto só com permissão e notícia conferida."));
  A.m7.turbo.push(O("Quando alguém é ofendido", "Coloque na ordem do 💡 Para começar o que faz quem é ético.", ["Vê a ofensa e não ri", "Não repassa para ninguém", "Manda uma mensagem de apoio ao colega", "Conta a um adulto de confiança"], "Primeiro, não piorar. Depois, ajudar.", "Parar a ofensa em você, apoiar e pedir ajuda: é assim que o grupo volta a ser bom."),
  L("Que combinado resolve?", "Ligue o problema do grupo ao combinado que faltou.", [["Ninguém acha o recado da prova no meio de 100 figurinhas", "Moderação"], ["O celular tocou às 2h da manhã", "Respeitar o horário"], ["Um boato assustou a turma", "Conferir antes de repassar"], ["A conversa de dois amigos apareceu em outro grupo", "Não repassar print"]], "Quase toda confusão no grupo é um combinado esquecido."),
  S("O vídeo de 500 MB (com as Missões 1 e 3 🔁)", "O Caio quer mandar um vídeo de 500 MB no grupo. O que é <strong>verdade</strong>?", [["O vídeo gasta a internet de todos que baixarem", true], ["Ele ocupa espaço no celular de cada colega", true], ["Vale perguntar antes se o grupo quer receber", true], ["Um vídeo ocupa menos espaço que um texto", "É o contrário: vídeo tem muitos MB."], ["Depois de mandar, só ele consegue ver", "Todos do grupo veem e podem repassar."]], "Um arquivo grande vira muitos pacotes.", "Ética também é pensar no espaço e na internet dos outros."));

  /* M8 · backup */
  bonus("m8", tira("m8", "turbo", 0)); A.m8.turbo = [];
  A.m8.desafio.push({ id: "m8-sim-backup", tipo: "sim_pc", titulo: "💾 Simulador: faça um backup no pen drive", enunciado: "<p>No <strong>computador de mentira</strong>, a pasta <strong>Pen drive</strong> faz o papel do pen drive ligado na porta USB. Copie o trabalho para lá. O <strong>Bit</strong> confere cada passo.</p>",
    abertas: ["exp"], inicioPasta: "Documentos", pastas: { "Documentos": [{ nome: "Pen drive", tipo: "pasta" }, { nome: "2027-ciencias-planetas", ext: "pptx", kb: 5200 }, { nome: "lista-de-compras", ext: "txt", kb: 1, texto: "- arroz\n- feijão" }], "Pen drive": [{ nome: "musica-antiga", ext: "mp3", kb: 4100 }] },
    passos: [{ faca: "Escolha o arquivo importante: clique com o <b>botão direito</b> em <b>2027-ciencias-planetas</b> e escolha <b>Copiar</b>.", ok: "copiar:arq:2027-ciencias-planetas*", onde: "arq:2027-ciencias-planetas", demo: [["direito", "arq:2027-ciencias-planetas"], ["menu", "Copiar"]], erros: { "recortar:arq:*": "Recortar tira o arquivo daqui, e aí não há duas cópias. Escolha <b>Copiar</b>." } },
      { faca: "Abra a pasta <b>Pen drive</b> com um <b>duplo clique</b>.", ok: "abrir:pasta:Pen drive", onde: "arq:Pen drive" },
      { faca: "Clique com o <b>botão direito</b> na parte branca e escolha <b>Colar</b>.", ok: "colar:arq:2027-ciencias-planetas*>Pen drive", demo: [["direito", "fundoexp"], ["menu", "Colar"]], dica: "Botão direito embaixo dos arquivos, onde está vazio." },
      { faca: "Confira se a cópia abre: dê um <b>duplo clique</b> no arquivo que está no Pen drive.", ok: "abrir:arq:2027-ciencias-planetas*", onde: "arq:2027-ciencias-planetas" }],
    fimMsg: "Backup feito e conferido! O original ficou em Documentos, e a cópia está no Pen drive.", explicacao: "Escolher, copiar, colar em outro lugar e conferir se abre. Copiar deixa o original onde está; recortar tira." });
  A.m8.turbo.push(M("🛟 A regra 3-2-1 na prática", "👨‍👩‍👧 Como cada família guarda as fotos", [["S", "✅ Segue a 3-2-1"], ["N", "⚠️ Falta alguma coisa"]], "Confira: 3 cópias, 2 tipos de lugar, 1 longe de casa.", [["No celular, num pen drive e na nuvem", "S", "3 cópias, e a nuvem fica longe."], ["Só no celular", "N", "É uma cópia só."], ["No computador, no pen drive e num HD, os três no mesmo quarto", "N", "Nenhuma está longe de casa."], ["No computador, num HD e no computador da casa da avó", "S", "3 cópias, e uma está longe."], ["Três pastas no mesmo pen drive", "N", "Se ele estragar, perde tudo."]], "Roubo, chuva ou curto-circuito: a cópia que está longe é a que salva."),
  T("🔢 Cabe no pen drive? (com a Missão 3 🔁)", "O pen drive da Bia tem <strong>16 GB</strong>, e 1 GB é cerca de 1000 MB. Faça as contas.", ["Pergunta", "Resposta"], [["Ela copiou 4 GB de fotos. Quantos GB sobraram?", null, "12"], ["12 GB são quantos MB?", null, "12000"], ["Um vídeo tem 2 GB. Quantos vídeos iguais cabem em 12 GB?", null, "6"], ["Um backup de 20 GB cabe num pen drive vazio de 16 GB?", ["sim", "não"], "não"]], "Deixe tudo na mesma medida antes de dividir.", "16 − 4 = 12 · 12 × 1000 = 12000 · 12 ÷ 2 = 6 · 20 é maior que 16: não cabe."),
  O("O plano da família", "A família vai fazer o backup todo mês: primeiro no HD, depois na nuvem. Coloque em ordem.", ["Escolher as fotos e os trabalhos do mês", "Dar nome à pasta: 2027-09-fotos", "Copiar a pasta para o HD externo", "Mandar a mesma pasta para a nuvem", "Abrir uma foto de cada cópia, para conferir"], "Só dá para conferir depois de copiar para os dois lugares.", "Escolher → nomear → copiar → nuvem → conferir. Backup que ninguém conferiu pode falhar na hora."));

  /* Revisão */
  A.rv.desafio.push(de("m1", T("Desafio M1: qual pacote falta?", "Cada mensagem tem <strong>5 pacotes</strong>. Que número não chegou?", ["Chegaram", "Falta"], [["1, 2, 4, 5", null, "3"], ["5, 1, 3, 2", null, "4"]], "Conte de 1 a 5.", "Falta o 3 na primeira e o 4 na segunda.")),
    de("m2", L("Desafio M2: cada parada", "Ligue a parada ao que ela faz.", [["Roteador", "Escolhe o caminho"], ["Provedor", "Liga a casa à internet"], ["Servidor", "Guarda o site"], ["Cabo submarino", "Leva os dados pelo fundo do mar"]], "Cada parada tem um trabalho na viagem.")),
    de("m7", M("Desafio M7: respeita o grupo?", "💬 Grupo da turma", [["R", "👍 Respeita"], ["D", "🚩 Desrespeita"]], "Cada mensagem respeita ou desrespeita os combinados do grupo?", [["“Posso postar a foto da feira em que você aparece?”", "R", "Pediu antes."], ["Um print da conversa da outra turma", "D", "A conversa era só daquele grupo."], ["“A prova é na quinta, confirmei com a professora.”", "R", "Recado conferido."]], "Pedir, conferir e guardar o que é dos outros.")));
  poe("rv", "turbo", 0, de("m3", T("Turbo M3: quanto cabe?", "Lembre: 1 GB é cerca de 1000 MB. <strong>Divida</strong> o espaço pelo tamanho de um arquivo.", ["Pergunta", "Resposta"], [["Quantos vídeos de 100 MB cabem em 1 GB?", null, "10"], ["Quantas fotos de 5 MB cabem em 100 MB?", null, "20"]], "Divida o espaço pelo tamanho de um arquivo.", "1000 ÷ 100 = 10 · 100 ÷ 5 = 20.")),
    de("m4", O("Turbo M4: de fora para dentro", "Em Documentos há uma pasta para cada <strong>ano</strong> e, dentro dela, uma para cada <strong>matéria</strong>. Coloque do mais de fora para o mais de dentro.", ["📁 Documentos", "📁 2027", "📁 Ciências", "📄 planetas.pptx"], "O arquivo é sempre o último.", "Documentos › 2027 › Ciências › planetas.pptx.")),
    de("m5", S("Turbo M5: consumo consciente", "Marque as atitudes conscientes.", [["Ver se dá para consertar", true], ["Usar capa e película", true], ["Trocar porque saiu outra cor", "É só moda."], ["Deixar o celular no sol", "O calor estraga a bateria."]], "Bolso, planeta e necessidade.", "Consertar e proteger fazem o aparelho durar.")),
    de("m8", M("Turbo M8: salvou ou perdeu?", "💾 O celular caiu no rio", [["S", "😌 Salvou"], ["P", "😢 Perdeu"]], "Onde estava a cópia?", [["As fotos estavam também na nuvem.", "S", "A nuvem fica longe do celular."], ["A cópia estava em outra pasta do mesmo celular.", "P", "Foi para o rio junto."], ["Havia uma cópia no computador da tia.", "S", "Outro aparelho, outra casa."]], "Cópia boa é cópia em outro lugar.")));

  /* achados dos leitores (27/12): tarefas repetidas e situações novas no Onde eu uso isso? */
  const q6 = (m, i, p, opcoes, why) => { A[m].aplicar[1].perguntas[i] = { p, opcoes, certo: 0, why }; };
  const I6 = l => l.map(([t, c, why]) => ({ de: "", t, c, why }));
  A.m1.desafio[0].enunciado = "<p>Esta é a <strong>segunda parte</strong> de um recado: os números vão de 7 a 12. Coloque pelo número de ordem.</p>";
  A.m1.desafio[0].itens = ["[7] Tragam", "[8] o caderno,", "[9] o lápis", "[10] e uma", "[11] garrafinha", "[12] de água."];
  A.m1.desafio[0].explicacao = "“Tragam o caderno, o lápis e uma garrafinha de água.”"; A.m1.desafio[0].titulo = "Remonte o fim do recado";
  A.m4.basico[2].enunciado = "<p>Siga o exemplo <strong>Bom</strong> da tabela. Coloque do mais de fora para o mais de dentro.</p>";
  A.m8.desafio[1] = Object.assign(A.m8.desafio[1], { titulo: "3️⃣2️⃣1️⃣ O que falta para a 3-2-1?", enunciado: "<p>Leia cada caso e escolha.</p>" });
  A.m8.desafio[1].perguntas[0].why = "3 cópias, em 2 tipos de lugar, e 1 fora de casa.";
  A.m8.desafio[1].perguntas[1] = { p: "A Duda tem as fotos no celular e na nuvem. O que falta?", opcoes: ["Mais uma cópia, como num pen drive", "Apagar a cópia que está na nuvem", "Nada: duas cópias já bastam"], certo: 0, why: "A regra pede 3 cópias, e ela tem 2." };
  A.m8.desafio[1].perguntas[2] = { p: "O Beto guardou 3 cópias no mesmo HD. Qual é o problema?", opcoes: ["Se o HD estragar, ele perde as 3", "Três cópias são demais", "HD não guarda fotos"], certo: 0, why: "Faltam outro tipo de lugar e uma cópia longe de casa." };
  A.m2.aplicar[0].titulo = "🛠️ Na vida real: um áudio para Portugal"; A.m2.aplicar[0].enunciado = "<p>O Theo mandou um áudio para a prima, em Portugal. Coloque o caminho <b>na ordem</b>.</p>";
  A.m2.aplicar[0].etapas = [["📱", "O celular do Theo divide o áudio em pacotes"], ["📶", "O roteador da casa do Theo"], ["🏢", "O provedor do Theo"], ["🌊", "O cabo submarino até Portugal"], ["🔀", "Os roteadores de Portugal"], ["🎧", "O celular da prima remonta o áudio"]].map(([ic, t]) => ({ ic, t }));
  A.m2.aplicar[0].explicacao = "Aparelho → roteador → provedor → cabo submarino → roteadores de lá → aparelho da prima.";
  A.m4.aplicar[0].itens = I6([["2027-geografia-mapa-do-para", "B", "Ano, matéria e assunto."], ["IMG_0021", "R", "Só um número: não diz o que é."], ["2027-aniversario-da-vovo", "B", "Ano e assunto."], ["trabalho-novo", "R", "Novo quando? De qual matéria?"], ["aaaa", "R", "Não diz nada."]]);
  q6("m4", 1, "Na pasta 2027, você quer separar Ciências e História. O que cria?", ["Uma subpasta para cada matéria", "Outra pasta 2027, igual à primeira", "Dois arquivos com o mesmo nome"], "A <b>subpasta</b> fica dentro da pasta do ano.");
  A.m5.aplicar[0].itens = I6([["“Meu fone é do ano passado: quero o da cor nova”", "P", "O fone ainda funciona."], ["O aplicativo da escola não instala: o sistema do celular é antigo demais", "A", "O sistema parou de receber atualizações."], ["A loja disse que não existe mais bateria para este tablet", "C", "Sem peça, não dá para consertar."], ["“Todo mundo tem o novo, o meu é feio”", "P", "Trocar só porque é moda."]]);
  q6("m6", 1, "Um vizinho queima fios no quintal para tirar o cobre. Qual é o perigo?", ["A fumaça é tóxica", "O cobre fica mais pesado", "O fio cresce com o calor"], "Queimar solta <b>fumaça tóxica</b>. O certo é o ponto de coleta.");
  q6("m6", 2, "A escola achou 30 mouses quebrados no depósito. Para onde vão?", ["Ponto de coleta de eletrônicos", "Caminhão do lixo comum", "Buraco no terreno da escola"], "Mouse é <b>lixo eletrônico</b>: vai para a coleta.");
  A.m7.aplicar[0].itens = I6([["“Amanhã é dia de devolver o livro da biblioteca!”, às 18h", "S", "Aviso útil e em bom horário."], ["Mandar no grupo o vídeo do colega escorregando na quadra", "N", "Expõe o colega."], ["Mostrar no grupo o que a Bia escreveu só para você", "N", "A conversa era só de vocês."], ["Perguntar ao professor antes de avisar que a prova mudou", "S", "Confere antes de repassar."], ["Ligar para o grupo à meia-noite, só para brincar", "N", "As pessoas descansam."]]);
  q6("m7", 1, "Você escreveu uma mensagem com raiva. O que faz antes de enviar?", ["Relê e pensa se falaria isso de frente", "Envia logo e apaga se der problema", "Põe uma figurinha para disfarçar"], "Escreva <b>como se a pessoa estivesse na sua frente</b>.");
  q6("m7", 2, "O aviso da prova sumiu no meio de 40 figurinhas. Você…", ["Para de mandar figurinhas", "Manda mais uma, como todos", "Manda dez áudios perguntando"], "<b>Moderação</b>: assim todos acham o recado.");

  /* toda tarefa diz o que fazer, e jogo da memória, caça-palavras e completar têm dica */
  const FAZER = { memoria: "Vire duas cartas e ache os pares que combinam.", caca: "Leia cada pista e ache a palavra no quadro.", completar: "Complete cada espaço com a palavra certa.", sinais: "Marque todas as opções certas.", ligar: "Ligue cada item ao par que combina com ele.", ordenar: "Coloque os passos na ordem certa.", classificar: "Coloque cada item no lugar certo.", tabela: "Complete a tabela linha por linha.", pintura: "Siga a regra e pinte só o que ela manda.", expedicao: "Observe e responda." };
  const DICA = { permissoes: "Pergunte: sem essa permissão, o aplicativo ainda faz o que promete?", memoria: "Guarde onde cada carta está: a que não serviu agora serve depois.", caca: "As palavras estão deitadas (→) ou em pé (↓).", completar: "Leia a frase inteira antes de preencher. Todas as palavras estão no 🧠 Resumo da Aula.", tabela: "Faça uma linha de cada vez. O exemplo está no 💡 Para começar." };
  Object.keys(A).forEach(m => ["pratica", "basico", "desafio", "turbo", "aplicar", "bonus"].forEach(n => (A[m][n] || []).forEach(x => { if (FAZER[x.tipo] && !x.enunciado) x.enunciado = "<p>" + FAZER[x.tipo] + "</p>"; if (DICA[x.tipo] && !(x.dicas || []).length && !x.robo) x.dicas = [x.tipo === "tabela" && m[0] === "r" ? "Faça uma linha de cada vez." : DICA[x.tipo]]; })));
  /* 🟡 / 🔴 só no título da primeira tarefa do nível */
  Object.keys(A).filter(m => /^m\d/.test(m)).forEach(m => [["desafio", "🟡 "], ["turbo", "🔴 "]].forEach(([n, ic]) => (A[m][n] || []).forEach((x, i) => { x.titulo = (i ? "" : ic) + String(x.titulo).replace(/^(🟡|🔴)\s*/u, ""); })));
})();

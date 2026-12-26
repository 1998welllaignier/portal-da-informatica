# 🎨 Cardápio de animação: que estilo usar em cada cena

> **Para que serve:** o professor não precisa olhar repositório nenhum. Quem decide o estilo de cada cena é o **Claude, no papel de diretor de arte**, seguindo esta régua escrita. O professor aprova só o **mapa do vídeo** (uma linha por cena) e o resultado.
> Nasceu em 03/12/2026, depois do teste "antes × depois" do 6º ano 2027 · M2. A reação do professor foi: "Nossa senhora, que salto gigantesco… ficou muito melhor."
> Vale **junto** com `docs/PADRAO-VIDEOS-2D.md` (as regras de vídeo do professor continuam todas valendo) e com a Regra de ouro 0 do `docs/PADRAO-DE-QUALIDADE.md` (edutretenimento: cada vídeo tem um mundo próprio).
> Quem segue isto é a **skill "diretor-de-animacao"**. As peças prontas ficam em `ferramentas/animacao/`.

---

## 1. Quem decide o quê

| Decisão | Quem | Como |
|---|---|---|
| O **mundo** do vídeo (a metáfora: cidade, viagem, fábrica, show…) | Claude propõe, professor aprova | Nasce do assunto, nunca se repete de um vídeo para outro (Regra de ouro 0) |
| O **tipo** de cada cena | Claude | Lendo a fala da cena, pela tabela da seção 3 |
| O **estilo** de cada cena | Claude | O tipo já diz o estilo (seção 3); as fichas (seção 4) dizem como fazer |
| A **emoção** do personagem em cada momento | Claude | Pela fala (seção 5.4) |
| **Aprovar** | Professor | Recebe o **mapa** (seção 6): responde "pode" ou muda uma linha. Estilo usado pela primeira vez → recebe antes uma **amostra de 20–30 s** |

O professor nunca precisa saber de onde veio cada técnica. Se ele não estiver presente para aprovar o mapa, o Claude segue a régua, monta e avisa no fim o que decidiu.

---

## 2. O caminho de um vídeo (do roteiro à entrega)

1. **Roteiro e voz já existem** (regras em vigor no topo do `PADRAO-VIDEOS-2D.md`: voz do Chilito, crivo). A animação **não mexe na voz**: as cenas se encaixam nela.
2. **Mundo**: uma frase. Ex.: 6º M2: "dentro do computador há uma cidade; o 2 + 3 viaja de trem pelas três estações".
3. **Tipo de cada cena** (seção 3) → **estilo** → **mapa** (seção 6) → professor aprova.
4. **Amostra** de 20–30 s da parte mais difícil (sempre que houver estilo novo ou mundo novo).
5. **Tempos das palavras**: `python3 ferramentas/animacao/alinhar.py <pasta>` (gera `palavras.js`; cada trecho entre pausas é transcrito pelo Whisper e preso ao roteiro). O `tempos.py` (por sílabas) ficou só de reserva: no vídeo da formatura (13/12/2026) ele deixou a legenda até 6 s fora da fala nos capítulos longos, e o professor reprovou. **Conferência obrigatória antes de entregar:** sortear 8 palavras no meio dos capítulos longos e ouvir (Whisper) o que a voz diz no tempo marcado.
6. **Cenas** em `ferramentas/animacao/videos/<nome>/cenas.js` (copiar de `ferramentas/animacao/modelo/`). **Tudo** é marcado pela palavra falada: `wt(cena, "palavra")`.
7. **Montagem com conferências**: `bash ferramentas/animacao/montar.sh <pasta> [--de X --ate Y] [--vinheta "MISSÃO 2" "TÍTULO" "6º ANO"]` (desde 25/12/2026, 🔁 **rodízio de 8 vinhetas 3D**: a ferramenta escolhe sozinha pela série, missão e bimestre; ver `PADRAO-VIDEOS-2D.md`)
   (verificador de legenda/selo/etapa → imagem → música e efeitos → voz → congelamentos, telas pretas, volume → folha de contato).
8. **Olhar** a folha de contato e os quadros-chave (seção 8). **Júri independente** em vídeo importante (seção 8.3).
9. Entregar por **cartão de arquivo no chat** (MP4 + `POSTAR.txt`, pasta "SUBIR dd-mm - Video …" do scratchpad; o professor anexa na 🏭 Produção), regra 44 do `PADRAO-VIDEOS-2D.md`. Quando for troca de vídeo, com o **antes × depois** se ele pedir. Nada substitui o vídeo atual no portal nem no YouTube sem o "sim" do professor.

---

## 3. 🧭 A régua: tipo de cena → estilo

Leia a fala da cena e procure os **sinais**. Uma cena tem **um tipo principal** (uma ideia por cena). Quando dois tipos aparecem, a cena começa num estilo e **passa para o outro com uma transição do próprio meio** (ex.: a cidade isométrica vira a tela grande dos adesivos com a cortina diagonal).

| # | Tipo de cena | Sinais na fala | Estilo | Peça pronta |
|---|---|---|---|---|
| T1 | **Abertura** | o título da missão | **Abertura de Oscar** no próprio mundo: mini cena + título + problema em amarelo + faixa com "Prof. Welington Laignier" | `palavra`, faixa (modelo) |
| T2 | **Problema / mistério / gancho** | "X fez…, e aconteceu…", "mas por quê?", "o que aconteceu?" | **Personagem atuando** num cenário real (sala, casa, rua), câmera fecha no rosto na reação | `pose` + `personagem` |
| T3 | **Entrar / mergulhar / mudar de escala** | "vamos entrar", "lá dentro", "por dentro", "dentro do cabo" | **Mergulho**: a câmera entra no objeto (tela, cabo, peça) e sai no outro mundo, com clarão ou túnel | `camAt` (zoom "in") + `clarao` |
| T4 | **Lugar, sistema, caminho entre partes** | "parece uma cidade", "cada parte tem um trabalho", "vai de… até…", "passa por", rede, hardware, internet | **Isométrico 2.5D** (cidadezinha, ilha, maquete), com a informação viajando pelas trilhas | `isometrico.js` |
| T5 | **Conceito com nome, etapas, classificação, lista de exemplos, comparação** | "são três etapas", "X, Y e Z são…", "existem dois tipos", "a diferença é" | **Adesivo explicativo**: cartões com borda branca colando na tela grande, câmera passeando | `adesivo`, `cartaoAdesivo`, `telaGrandeFundo`; com **objetos** (aparelhos, peças, instrumentos), use o 🧊 **3D no nosso estilo** (`peca3d`, ficha 4.8) |
| T6 | **Termo em inglês** | palavra que nasceu em inglês (*touchscreen*, *software*, *download*) | **Placa do termo** (regra 🇺🇸): termo em inglês grande → tradução (só se fizer sentido) → explicação | `termoIngles` |
| T7 | **Como fazer no computador** (atalho, clique, menu, programa) | "aperte", "clique", "abra", "Ctrl + …" | **Tela viva**: janela do Windows redesenhada em código (nítida em qualquer zoom), cursor = o aluno, teclas grandes acendendo | *a construir* (ref.: `lemo-opuscar/styles/living-screencast`) |
| T8 | **Processo em sequência** (algo que se transforma em etapas) | "primeiro… depois… no fim", "o arquivo vira…" | **Linha de montagem**: corte de uma fábrica, a "carga" anda numa só direção, cada sala é uma etapa | *a construir* (ref.: `styles/assembly-line-diagram`) |
| T9 | **Peça por dentro** (hardware) | "dentro do gabinete", "as partes do…" | **Vista explodida 2D**: as camadas se separam num eixo, com setas e nomes | *a construir* (ref.: `styles/teardown`, `hardcore-info`); as peças podem ser 🧊 **3D no nosso estilo** (`peca3d`, ficha 4.8) |
| T10 | **Rede, rotas, muitos lugares ligados** | internet, roteador, "o pacote viaja", Wi-Fi | **Mapa de metrô** ou **placa de circuito** (a informação é luz correndo nas linhas) | *a construir* (ref.: `styles/transit-map`, `circuit-board`) |
| T11 | **Número, tamanho, quantidade** | "mil vezes", "quanto cabe", "megabyte, gigabyte" | **Objetos contáveis** que se empilham em escala (cada bloquinho = 1 unidade) | *a construir* (ref.: `styles/data-physical`, `dataviz`) |
| T12 | **Alerta, regra de ouro, segurança** | "cuidado", "nunca", "regra de ouro", "perdeu" | **Personagem atuando** (susto → solução) + **placa da regra** em adesivo + som de alerta | `pose`, `adesivo`, `marca` |
| T13 | **Recapitular** | "viu o caminho?", "resumindo", "a viagem completa" | **Volta à tela grande** com tudo carimbado (✓): rima com a regra do jogo da abertura | `telaGrandeFundo`, `cartaoAdesivo(…, carimbo)` |
| T14 | **Vitória / missão cumprida** | "missão cumprida", "conseguiu", "agora sabe" | **Personagem feliz** + confete + o mundo inteiro aceso; o final ecoa o começo | `pose("feliz")`, `confete` |
| T15 | **Onde eu uso isso?** | "Onde eu uso isso?" | **Adesivos do dia a dia** na tela grande (mercado, celular, escola…), cada um com uma mini cena que mexe | `adesivo` |
| T16 | **Chamada final** | "agora é com vocês", "abram a Missão" | **Cartão final** com o nome do professor em destaque | `palavra`, faixa |
| T17 | **Pergunta para a turma / desafio** | "e você, sabe…?", "qual destes…?" | **Show de perguntas**: placas que caem no ritmo, contagem, resposta revelada | *a construir* (ref.: `styles/game-show`) |

**Sempre, em todas as cenas:** legenda de uma linha acendendo na palavra exata, selo do professor, etiqueta da etapa no canto, nada parado, música baixinha e um som para cada ação.

---

## 4. Fichas dos estilos

Cada ficha diz quando usar, quando **não** usar, a **assinatura** (o que tem de aparecer para o estilo ser reconhecido) e os cuidados. "Pronto" = já está em `ferramentas/animacao/`; "a construir" = na primeira vez, monte a peça na biblioteca (e mostre a amostra ao professor).

### 4.1 Personagem atuando — pronto (`personagem.js`)
- **Quando:** problema, susto, dúvida, descoberta, alerta e vitória; ou seja, toda virada da história. O personagem fixo da série aparece em pelo menos metade das cenas, nem que seja pequeno num canto do mundo, **olhando ou apontando para o assunto** (espelhe com `g.scale(-1, 1)` quando ele estiver do lado direito). O `conferir_regras.mjs` reprova abaixo da metade.
- **Assinatura (técnica do ClaudeAnimationBase):** **antecipação** (encolhe e aperta os olhos uns 0,3 s antes de mudar) → **reação** (estica, dá um pulinho, os olhos abrem) → **acomodação** (passa um pouco do ponto e volta). Cada emoção tem o **seu movimento** e ele nunca fica parado. Os **olhos lideram**, o corpo segue e o cabelo chega por último.
- **Emoções prontas:** foco, surpresa, curiosa, pensando, animada, maravilhada, feliz, orgulhosa, triste, preocupada, assustada, confusa, explicando. Use `pose(t, [[t0, "foco"], [wt(k, "arregalou") - .05, "surpresa"], …])`.
- **Marcas pintadas** junto da cabeça: `!` (susto), `?` (dúvida), estrelas (alegria), brilho, gota (aflição), coração, lâmpada (ideia).
- **Cuidados:** a mudança cai **na palavra** que a provoca (−0,05 s). Uma leitura de cada vez: a reação precisa de tempo para ser vista (≥ 0,8 s). Na reação forte, a câmera **fecha no rosto** (a cabeça ocupa pelo menos ⅓ da altura da tela). **Sobrancelha:** "preocupada" e "brava" são o mesmo traço invertido, então confira o quadro de perto. Mão nunca com um dedo só em pé. Os dois braços nunca na mesma pose ao mesmo tempo. **Nunca** usar o boneco do kit (Clawd, mascote de marca).

### 4.2 Isométrico 2.5D — pronto (`isometrico.js`)
- **Quando:** lugar, sistema ou caminho: o "dentro" de algo (computador, rede, escola, internet), peças com função, informação indo de um lugar a outro.
- **Não quando:** a ideia é uma lista ou uma definição (use adesivo), ou não há lugar nenhum.
- **Assinatura:** projeção 2:1 sem perspectiva; uma ilha (placa) flutuando; prédios que **nascem em onda** com pulinho (`cresce`); cada prédio com um **detalhe que conta o que ele faz** (teclado no telhado da entrada, engrenagens e "CPU" na fábrica, telão na saída); **pulsos de luz** que nunca param nas trilhas (`pulsos`); nomes em **adesivo** em cima de cada prédio; câmera em **deslizes paralelos** (sem girar), afastando no fim para mostrar a ilha inteira.
- **Cuidados:** desenhe de trás para a frente (ordene por i + j). Paradas da mesma rota em i + j constante ficam lado a lado na tela. O personagem pequeno na praça (escala ~0,2) mostra a escala.

### 4.3 Adesivo explicativo — pronto (`adesivo`, `cartaoAdesivo`, `telaGrandeFundo`, `setaTracejada`, `bilhete`)
- **Quando:** conceitos com nome, etapas, listas de exemplos, comparações, classificações, recapitulação e "Onde eu uso isso?".
- **Assinatura (estilo "PaperClip"):** tudo vira **adesivo com borda branca grossa e sombra macia**; os adesivos **colam na palavra** com "passa e volta"; vivem numa **tela grande** (fundo claro com grade) e a **câmera passeia** de um ponto a outro, sem cortar; 2 a 3 cores, título em amarelo com contorno; cada frase da voz traz um elemento novo.
- **Regra do jogo (organizador prévio):** quando a história junta coisas (paradas, peças, provas), mostre logo no começo as **vagas tracejadas** e o **espaço do carimbo ✓** em cada cartão, e use `cartaoAdesivo(…, carimbo)` para carimbar quando a história passar por ali.
- **Cuidados:** um adesivo por palavra; a câmera chega **antes** do adesivo colar (o olho já está lá); texto curto (lido em 1,5 s + letras ÷ 15).

### 4.4 Mergulho — pronto (`camAt` com entrada "in", `clarao`, `iris`, `cortinaDiagonal`)
- **Quando:** ao passar do mundo real para o mundo da metáfora (e na volta).
- **Assinatura:** a câmera acelera para dentro do objeto (zoom até ~9×), o conteúdo da tela vira um túnel e um clarão branco abre o mundo novo, que começa bem perto e se afasta.
- **Volta:** o caminho inverso ("A Lara saiu do computador…"), para o final rimar com o começo.

### 4.5 Termo em inglês — pronto (`termoIngles`)
- Regra do professor (30/11/2026): a voz diz o termo **em inglês**, depois em português e depois explica. Na tela: o termo grande em amarelo, "= tradução" (só quando faz sentido) e uma linha de explicação, colando na palavra em que a voz diz o termo.

### 4.5.1 Todo termo e toda sigla explicados na própria voz (regra do professor, 03/12/2026)
Ao aprovar o mapa do 6º M2, o professor lembrou: **nos próximos vídeos, cada termo tem de ser explicado sempre**. Por isso, já no **roteiro**, antes de gerar a voz:
- **Sigla:** a voz diz a sigla, o que cada letra significa (em inglês, com pronúncia de inglês, quando a sigla vem do inglês), a tradução e para que serve. Ex.: "CPU, *Central Processing Unit*, a unidade central de processamento: o cérebro que faz as contas".
- **Termo em inglês:** em inglês → em português (quando a tradução faz sentido) → a explicação (regra 🇺🇸 do `PADRAO-VIDEOS-2D.md`). **"Faz sentido" = ajuda o aluno a entender ou a lembrar** (mouse = rato; Backspace = espaço para trás). Se a tradução não diz nada a ele (pen drive = "unidade caneta"), ela fica de fora e o termo é explicado pelo que faz. Nunca traduzir só por fazer (professor, 20/12/2026).
- A placa da tela (`termoIngles`) mostra **o que a voz disse**: nunca uma informação que só aparece escrita.
- Conferir o significado de cada sigla em fonte confiável (Regra de ouro 1).
O mapa ganha uma coluna mental: "que termo aparece aqui e onde ele é explicado?". Se um termo não tem explicação na fala, o roteiro volta para ajuste **antes** da voz.

### 4.6 A construir (quando o assunto pedir) — referências já baixadas
| Estilo | Para | Onde aprender (só a técnica, nunca copiar desenhos) |
|---|---|---|
| Tela viva | uso de programas, atalhos, menus, Windows | `lemo-opuscar/styles/living-screencast`, `dark-keynote` |
| Linha de montagem | processos: compactar, imprimir, converter, enviar | `lemo-opuscar/styles/assembly-line-diagram` |
| Vista explodida 2D | hardware por dentro (gabinete, celular, HD × SSD) | `lemo-opuscar/styles/teardown`, `hardcore-info`, `hologram-hud` |
| Mapa de metrô / placa de circuito | internet, redes, Wi-Fi, rotas de pacotes | `lemo-opuscar/styles/transit-map`, `circuit-board` |
| Objetos contáveis | bits e bytes, tamanhos de arquivo, quantidades | `lemo-opuscar/styles/data-physical`, `dataviz`, `iso-infographic` (números feitos de ícones) |
| Show de perguntas | revisão, desafio para a turma | `lemo-opuscar/styles/game-show`, `microgame` |
| Detetive / dossiê | golpes, segurança, *fake news* | `lemo-opuscar/styles/halftone-dossier`, `visual-investigation`, `security-xray` |
| Lousa que se escreve sozinha | conta, raciocínio passo a passo, lógica | `lemo-opuscar/styles/chalkboard`, `marker-paper`, `whiteboard` |
| Pessoas de palito com sistema | convivência digital, regras de grupo | `lemo-opuscar/styles/stick-explainer` |
| Morfose (uma forma vira outra) | "isto vira aquilo" (arquivo → pacote → arquivo) | `mg-styles-15/prompts/08-morph.md` |
| Letreiro de reação (花字) | ênfase cômica rápida | `mg-styles-15/prompts/18-hanazi.md` |
Primeiro uso de qualquer um deles → peça nova na biblioteca + amostra de 20–30 s para o professor aprovar.

### 4.7 Fora do cardápio (não usar)
- **3D fora do estilo**: cenário inteiro em 3D, 3D realista (luz e brilho de verdade) e 3D só de enfeite. O 3D **no nosso estilo** está liberado só para objetos (ficha 4.8, decisão do professor de 25/12/2026, no lugar da de 09/11/2026). **Pixel Grande** como padrão (o zoom ficou grande demais e a letra difícil de ler de longe).
- Qualquer personagem, desenho, logotipo ou marca dos repositórios (o Clawd, mascotes, demos): só a **técnica**.
- Estilos "de época" sem função pedagógica (filme mudo, VHS, cinema soviético…), a não ser como uma citação rápida e com motivo.

---

## 5. Regras de direção (valem para todo estilo)
Tiradas do `DIRECTOR.md` do lemo-opuscar, do `ANIMATION_GUIDE.md` do ClaudeAnimationBase e da régua de avaliação do mg-styles-15, ajustadas às regras do professor.


### 4.8 🧊 3D no nosso estilo (pronto: `pecas3d.js`; decisão do professor, 25/12/2026, no lugar da de 09/11/2026)
- **Quando:** só em cena com **objeto para mostrar**: T5 com lista de objetos, T9 (peça por dentro), instrumentos e aparelhos. O resto do vídeo continua em 2D.
- **Como:** o objeto é modelado em 3D e gravado **uma vez só**, em várias posições, com contorno azul-escuro, cor chapada e borda branca de adesivo. Na cena ele é uma figura comum: `peca3d("teclado", Math.sin(t * 1.5) * 24, x, y, escala)` (girar = trocar de figura) e `sombra3d(x, y, w, k)` se estiver num chão.
- **Peças prontas (89):** guitarra, bateria, sintetizador, mao, teclado, mouse, monitor, processador, cabo, pendrive e as letras hardA, wareA, hardB, wareB; **museu (7º M7):** lanterna, lupa, carimbo, caderno, caju, uva, acai, chave, estetoscopio; **estação (7º M8):** vagaoOuro, vagaoAzul, locoOuro, locoAzul, moeda, tenis, celular, caneta; **Torre do Eco (8º M4):** presente, fichaElev, livro, servidor, celularLista; **aquário (8º M5):** submarino, maquinaFoto, notebook, baralho; **cinema (8º M6):** matrioska, matrioskaTopo, matrioskaBase, pipoca, foguete, pastaArq; **porto (8º M7):** conteiner1, 2, 3, 4, 7 e 9, navio, galao, trofeu, bola; **trilha (8º M8):** brocolis, bolaLisa, antena, floco; **Correio da Memória (9º M4):** caixaCorreio, envelope, cadeira, lapis, controleJogo, telefoneMesa; **catraca (9º M5):** roleta (gira sem fim: ângulo módulo 120), validador, cartaoBus, peao, semVerde, semAmarelo, semVermelho, maqRefri, lata; **quartel (9º M6):** sirene, sino, botaoVerde, sensorOlho, caminhaoBomb, megafone; **esquina (9º M7):** carroAzul, carroLaranja, botaoPed, microondas, despertador; **metrô (9º M8):** tremMetro, cavalete, bebedouro. No `index.html`, depois do `nucleo.js` e antes do `cenas.js`, carregar o `pecas3d.js` e **só** as peças usadas.
- **Cuidados:** nunca deixar a peça parada (um balanço com `Math.sin(t * 1.5)` basta); limites do giro: 28° nos objetos de informática, 24° na guitarra, 14° nas letras, 8° na bateria e no sintetizador. Peça nova: `ferramentas/animacao/pecas3d/gerador/` (só desenhos nossos, nenhuma marca).
- **Continua fora:** cenário inteiro em 3D, 3D realista com luz e brilho, e 3D só de enfeite.
- **Exemplo:** `ferramentas/animacao/videos/2027-6ano-m3-3d/` (cena 3, "Hardware"; testado em 25/12: congelamento 0, pico −1,5). Não substitui o 6º M3 atual.

### 5.1 Leitura (o aluno vê uma vez só, na velocidade normal)
- **Uma leitura de cada vez.** Antes de cada coisa importante, leve o olho até ela: a câmera chega, o personagem olha para lá ou a coisa acende primeiro. Nunca duas novidades importantes ao mesmo tempo.
- **Movimento rápido, sentido devagar:** o gesto pode ser rápido se tiver antecipação, mas o resultado fica na tela o tempo de ser entendido.
- Texto que entra fica pelo menos **1,5 s + letras ÷ 15**. Palavra-conceito amarela: pelo menos 1,2 s.
- No momento importante, o assunto ocupa **pelo menos ⅓ da altura** da tela, sem nada disputando a atenção.
- **Texto nunca encosta em ícone, emoji ou círculo (regra do professor, 16/12/2026).** Entre o fim de um ícone (círculo com emoji, bolinha, selo de personagem) e a primeira letra do texto ao lado fica um respiro de **pelo menos 12 px** na tela final. Texto centrado num cabeçalho que também tem ícone **não** se centra na largura toda: começa depois do ícone (alinhado à esquerda, a partir da borda do círculo + respiro) ou encolhe para caber. Caso real: no 7º M3, o "F" de "Ficha: Dragão" ficou grudado no círculo do 🐉 e mal dava para ler, em todas as fichas do vídeo.

### 5.2 Ritmo
- Alternar rápido e devagar; pelo menos **um respiro** por vídeo (uma pausa segurada antes da virada).
- Tudo marcado na palavra: `wt(cena, "palavra")`. Nada com tempo "chutado".

### 5.3 Câmera
- Pelo menos **4 movimentos diferentes** no vídeo (aproximar, afastar, deslizar, mergulhar, passear) e **um plano assinatura** que o aluno vai lembrar (no 6º M2: o mergulho na tela da calculadora).
- A câmera nunca fica morta: `aplicaCam` tem uma deriva leve, sempre.
- Transições **do próprio meio** (mergulho, cortina diagonal, íris, wipe, o adesivo que cobre a tela), **em rodízio**, em toda troca de mundo ou de lugar; nada de corte seco sem motivo (no 9º M3 e no 7º M4 de 20/12 isso faltou na 1ª montagem).

### 5.4 Personagem e emoção
- A emoção segue a fala: problema → curiosa ou preocupada; "arregalou" ou "de repente" → surpresa; "por quê?" → curiosa ou pensando; "ideia" ou "descobriu" → animada com lâmpada; "perdeu" ou "sumiu" → triste ou assustada; "conseguiu" → feliz ou orgulhosa; explicando para a turma → explicando.
- Pense o arco do vídeo inteiro (ex.: curiosa → maravilhada → preocupada → orgulhosa), não cena por cena.

### 5.5 Som
- **Toda ação visível tem um som** (`sons()` de cada cena): colar = pop, tecla = click, revelar = ding, viagem = whoosh, descoberta = festa, perigo = alerta, suspense = misterio.
- Música baixinha em volume fixo (regra do professor); a voz sempre por cima.

### 5.6b Os 12 termos de motion (reel "Como tirar a cara de IA das suas animações", @victorbianchini.ia, guardado a pedido do professor em 06/12/2026)
Vocabulário de acabamento para o vídeo não parecer "feito por IA". **Os 12 viraram peças prontas** em `ferramentas/animacao/efeitos.js` e **quem decide quando usar é o diretor de arte, pela seção 5.7** (o professor não escolhe efeito: decisão dele em 06/12/2026). Eles **complementam** os estilos da seção 3; nenhum substitui nada do que já foi aprovado.

| # | Termo (em inglês) | O que é | No nosso padrão | Onde usar (tipo de cena) |
|---|---|---|---|---|
| 1 | **Easing** (suavização) | o movimento acelera e freia, como coisa de verdade; nada anda em velocidade constante | Já temos, em parte (antecipação e "passa e volta" do personagem, seção 5.4) → **toda** peça que se move entra e para com suavização, inclusive cartões, setas e câmera | todas |
| 2 | **Motion blur** (borrão de movimento) | um rastro/borrão que mostra a velocidade | Novo (o `nucleo.js` já tem desfoque) → só em movimento rápido, poucos quadros | T3 mergulho, T4/T10 a informação viajando |
| 3 | **Pullback** (a câmera recua) | a câmera sai do detalhe e mostra o todo | Já temos como movimento de câmera (`camAt`, "afastar", seção 5.3) → dar o nome e usar para revelar o "mapa" depois do detalhe | T4 lugar/sistema, T13 recapitular |
| 4 | **Parallax** (camadas em ritmos diferentes) | cada camada anda num ritmo; nasce a profundidade | Novo com nome (as cenas já são em planos, Regra de ouro 4) → fundo devagar, meio normal, frente mais rápida quando a câmera desliza | T2 cenário real, T4 isométrico, T1 abertura |
| 5 | **Match cut** (corte por forma) | a mesma forma atravessa o corte e liga duas cenas (ex.: a bolinha vira o botão Ligar) | Novo → ótimo para "transição do próprio meio" (seção 5.3) | troca de cena entre T2 → T5, T3 |
| 6 | **Track matte** (letra-janela) | a letra vira uma janela e mostra uma imagem por dentro | Novo → só em títulos curtos, com letra bem grossa e legível | T1 abertura, T6 placa do termo |
| 7 | **Wipe** (cortina) | uma cena "varre" a outra | Já temos (cortina diagonal, seção 3) | transições |
| 8 | **Glitch** (falha na imagem) | a imagem "quebra" e vira a próxima | Novo → **pouco e curto** (no máximo ~0,3 s), sem piscar forte em sequência (cuidado com quem é sensível a luz piscando); combina com vírus, golpe, erro, deepfake | T12 alerta/segurança, erro no sistema |
| 9 | **Mask reveal** (revelar por máscara) | a palavra sobe de trás de uma linha | Novo → para a palavra-conceito amarela entrar com mais classe (mantendo ≥ 1,2 s na tela) | T5 conceito, T6 termo |
| 10 | **Split text** (texto palavra por palavra) | o texto sai palavra por palavra, no tempo da fala | Já temos (legenda sincronizada, `wt(cena, "palavra")`) | todas |
| 11 | **Grain** (granulado) | um granulado bem leve tira o "plástico" do digital | Novo → bem sutil, fixo no vídeo todo; conferir se não pesa o arquivo nem atrapalha a leitura no projetor | todo o vídeo (acabamento) |
| 12 | **Glow** (brilho) | o brilho mostra onde olhar | Já temos (o que acende primeiro, seção 5.1) | T5, T9, T10 |

Fechamento do reel, que já é regra nossa: **o som assina cada movimento** (seção 5.5) e "estilo próprio é detalhe somado a detalhe".

### 5.7 ✨ Camada de acabamento: os efeitos que o diretor escolhe sozinho (06/12/2026, pedido do professor)
> "Não tenho tempo nem disponibilidade para escolher qual efeito vai acontecer em cada momento." Os efeitos são escolhidos **pela fala e pelo tipo de cena**, por estas regras, e vão para o mapa numa coluna própria. O professor vê o resultado; não aprova efeito por efeito. **Primeiro o estilo da cena (seção 3), depois o acabamento (esta seção)**: o efeito serve ao estilo, nunca o contrário.
> Ferramenta: `python3 ferramentas/animacao/mapa_sugerido.py <pasta>` lê o `falas.txt` e escreve o `MAPA-rascunho.md` com tipo, estilo, efeitos e transição de cada cena, aplicando estas regras. O diretor confere pelo sentido e acerta o que for preciso.

**Sempre, em todo vídeo novo (sem decidir nada):**
- **Easing** (`EASE`, `mover`): nada se move em velocidade constante. Objeto que chega → `chega`; adesivo ou palavra → `pulinho`; peça que encaixa → `mola`; personagem ou objeto que vai sair → `antecipa` (recua antes de ir).
- **Split text**: a legenda (núcleo) já acende palavra por palavra.
- **Grain**: `VIDEO.grao = .04` no `index.html` (granulado fixo, bem sutil; nunca acima de .08).
- **Glow** no que está sendo falado, no segundo em que é nomeado (`brilho`, atrás do objeto). Uma coisa brilhando por vez.

**Quando a fala pede (o diretor aplica):**
| Efeito | Entra quando | Não entra | Limite | Peça |
|---|---|---|---|---|
| **Parallax** | cena com cenário e câmera deslizando: abertura (T1), problema (T2), lugar (T4), vitória (T14) | tela grande dos adesivos (é plana de propósito), tela viva (T7) | — | `camCamada` (fundo .3 · ação 1 · frente 1.4) |
| **Motion blur** | algo viaja rápido: "viaja", "corre", "voa", trem, pacote, "num piscar de olhos"; mergulho (T3); rede (T10) | texto, personagem falando, objeto parado | só enquanto está rápido | `comRastro`, `riscosVelocidade` |
| **Pullback** | revelar o todo depois do detalhe: "parece uma cidade", "cada parte", "o caminho", recapitular (T13) | logo na abertura (lá a câmera entra, não sai) | 2 por vídeo | `pullback(...)` → `camAt` |
| **Match cut** | a fala liga duas cenas pelo mesmo objeto ("vamos entrar" → "lá dentro"; "vira", "virou", "transforma") | quando as formas não têm nada em comum | 2 por vídeo | `matchCut` (chamar nas duas cenas) |
| **Track matte** | a palavra-chave do título na abertura (T1), com o mundo do vídeo dentro das letras | qualquer texto de leitura; palavras longas | 1 por vídeo, letra ≥ 140 px | `letraJanela` |
| **Wipe** | troca de assunto sem objeto em comum; rodízio com cortina diagonal e íris (nunca a mesma duas vezes seguidas) | dentro da mesma ideia | — | `wipe`, `cortinaDiagonal`, `iris` |
| **Glitch** | susto ligado a falha digital: vírus, golpe, hacker, erro, deepfake, *fake*, travou, apagou, "perdeu" (dados) — em alerta (T12) | qualquer outra coisa; nunca dois seguidos | 2 por vídeo, ≤ 0,3 s, sem clarão (sensibilidade à luz), com o som `glitch` | `glitch` |
| **Mask reveal** | a palavra-conceito da cena (o nome que o aluno precisa guardar: "isso se chama", "quer dizer", o nome das etapas), em T5, T6 e T9 | palavra que não é conceito | uma vez por conceito | `palavraMascara` (no lugar de `palavra` nesses casos) |
| **Split text na cena** | lista de 3 ou mais itens que vira título na tela ("entrada, processamento e saída") em T5 e T13 | frases longas (essas já estão na legenda) | — | `textoNaFala` |
| **Holofote** | um detalhe entre muitos: peça por dentro (T9), número (T11), alerta (T12) | cenas com personagem atuando no centro | escurece no máximo 55% | `holofote` |

Tudo continua valendo: uma leitura de cada vez (5.1), nada congela, nada embaixo da legenda, um som para cada ação. Se um efeito disputar a atenção com o assunto, ele sai.

### 5.6 Regras do professor que continuam (de `PADRAO-VIDEOS-2D.md`)
Legenda de uma linha, sincronizada e que nunca cobre nada · nada congela (freezedetect = 0) · termo em inglês falado em inglês, depois em português, depois explicado · regra do jogo logo no começo · nome do professor em destaque (selo + abertura + final) · cada série é uma ilha · vídeo reaproveitável (sem ano, bimestre, turma ou data dentro do vídeo) · só fatos verificados · ortografia revisada · vinheta do rodízio 3D antes.

---
- **Peças do museu dos detetives (25/12/2026, 7º M7):** `lanterna`, `lupa` (a lente é vazada: dá para desenhar o texto ampliado por baixo, centro em y −132 × escala), `carimbo`, `caderno` (capa “PISTAS”), `caju`, `uva`, `acai`, `chave` (inglesa) e `estetoscopio`.
- **Lição do júri (25/12/2026):** a peça 3D nunca passa na frente do rosto de ninguém; o facho da lanterna é desenhado **atrás** dos personagens; no close da câmera, caderno e placas saem **inteiros** (nada de etiqueta vazia).

## 6. 🗺️ O mapa do vídeo (o que o professor aprova)

Uma linha por cena, curta, em português simples. Modelo (6º ano · M2):

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Isométrico | A cidade acende em onda, o "2 + 3" passa de trem, título e faixa com o nome do professor | parallax · track matte no título |
| 1 | A Lara digitou 2 + 3… | T2 Problema → T3 Mergulho | Personagem atuando | Lara digita, pisca, leva um susto, fica curiosa, comemora e a câmera mergulha na tela | motion blur no mergulho · match cut para a cena 2 |
| 2 | Lá dentro parece uma cidade… três etapas | T4 Lugar → T5 Conceito | Isométrico → Adesivo | A cidade nasce, os nomes colam; a tela grande mostra as 3 vagas e os 3 cartões | pullback · mask reveal nas etapas |
| … | … | … | … | … | … |

O rascunho sai pronto do `mapa_sugerido.py` (seção 5.7). Junto do mapa vai **uma frase com o mundo** do vídeo e, quando houver, o que o Claude não tem certeza.

---

## 7. Biblioteca (`ferramentas/animacao/`)
| Arquivo | O que tem |
|---|---|
| `nucleo.js` | tempo das cenas e palavras (`wt`), legenda de uma linha na palavra exata, selo, etiqueta da etapa, `palavra`, `balao`, `etiqueta`, `marca`, `confete`, câmera (`camAt`, `aplicaCam`, `naTela`), transições (`clarao`, `cortinaDiagonal`, `iris`), adesivos (`adesivo`, `cartaoAdesivo`, `telaGrandeFundo`, `setaTracejada`, `bilhete`), `termoIngles`, registro de textos para o verificador e `iniciarVideo(CENAS)` |
| `efeitos.js` | ✨ os 12 efeitos de acabamento (seção 5.7): `EASE`/`mover`, `comRastro`/`riscosVelocidade`, `pullback`, `camCamada`, `matchCut`, `letraJanela`, `wipe`, `glitch`, `palavraMascara`, `textoNaFala`, `grao`, `brilho`/`holofote` |
| `blocos-editor.js` | 🧩 blocos do editor do portal redesenhados (16/12/2026, 7º M3): `bloco(x, y, partes, k, t, o)` com encaixe e peças de número/texto/variável/bloco dentro, `janelaEditor`, `botaoRodar`, `telaSaida`. Use os **nomes reais** dos blocos de `js/blocos.js`. |
| `mapa_sugerido.py` | rascunho do mapa (tipo, estilo, efeitos e transição de cada cena) a partir do `falas.txt` |
| `personagem.js` | `POSES` (13 emoções), `pose(t, partitura)`, `personagem(cfg, …)` (cabelo longo ou curto, corpo inteiro ou da cintura para cima, braços separados para ficar por cima da mesa) |
| `isometrico.js` | `IP`, `caixaI`, `noChao`, `naParedeE`, `ilhaI`, `trilhaI`, `rotaI`, `noCaminho`, `pulsos`, `capacitor`, `engrI`, `ledsI`, `ceuDentro`, `cresce` |
| `alinhar.py` | tempo de cada palavra ancorado no reconhecimento da fala (padrão) |
| `tempos.py` | tempo de cada palavra pelas sílabas (reserva; escorrega em parágrafo longo) |
| `sons.js` + `audio.py` | lista de efeitos de cada cena + música e efeitos sintetizados (sem arquivos de terceiros) |
| `verificar.mjs` | texto embaixo da legenda, do selo ou da etapa (❌), texto passando pela borda (⚠️), palavra marcada errada (❌), erro na página (❌) |
| `montar.sh` | tudo em um comando, com as conferências |
| `conferencia/` | ⭐ `antes-de-gravar.sh`: tudo o que dá para reprovar sem gravar, em 1 min (26/12/2026); `fila.sh`: grava vários em sequência |
| `modelo/` | o ponto de partida de um vídeo novo |
| `videos/6ano-m2/` | o primeiro vídeo feito assim (referência) |

Renderizador: `mg-styles-15/harness/render.mjs` (o `montar.sh` baixa sozinho se faltar). Repositórios de estudo: `ferramentas/estudo-animacao/LEIA-ME.md`.

---

## 8. Conferência antes de entregar

### 8.1 Automática (o `montar.sh` faz e para se falhar)
- **regras do cardápio** (`conferir_regras.mjs`): limites dos efeitos (pullback ≤ 2, match cut ≤ 2, glitch ≤ 2 e ≤ 0,3 s com som, track matte = 1), granulado, brilho, mask reveal, personagem em ≥ metade das cenas, som em toda cena, nada datado na tela (20/12/2026);
- **máquina pronta** (`ferramentas/preparar_maquina.sh --conferir`: fontes, bibliotecas, Chrome) e **fonte Poppins carregada da pasta `fontes/`** com o nome cabendo no selo ("✅ fonte Poppins carregada; nome cabe no selo (409 px)"). Sem isso, nada é gravado (20/12/2026);
- verificador ✅ (nada embaixo da legenda, do selo ou da etapa; nenhuma palavra marcada errada; nenhum erro na página);
- congelamentos = 0; telas pretas = 0 (ou só as de propósito); volume parecido entre os vídeos.
- **som (trava desde 20/12/2026, pedido do professor):** volume em −15 LUFS (loudnorm) e **pico real abaixo de −1 dBTP**; acima disso o `montar.sh` para com ⛔ e o vídeo NÃO é entregue. Causa do problema antigo: o `alimiter` do ffmpeg vem com `level` ligado e reamplificava o som até 0 dB depois de cortar o pico; agora é sempre `level=false`. Os vídeos 01–12 ficaram como estão (decisão do professor).

### 8.1b ⭐ Antes de gravar (26/12/2026)
`bash ferramentas/animacao/conferencia/antes-de-gravar.sh <pasta>` e olhar as três folhas (`out/antes-0/1/2.jpg`, 120 quadros). Procure o que a máquina não vê:
- **quem está na frente de quem**: carro, trem e barco passam NA FRENTE de quem está na calçada, na plataforma ou no cais do outro lado; os pés ficam na calçada, nunca no asfalto;
- **título sozinho na tela** (ex.: "ONDE EU USO ISSO?") balança de leve, senão congela;
- **placas vizinhas** têm folga para o tamanho **pulsando** e para o pulo de entrada (uns 12% a mais), não só para o tamanho parado;
- **final:** a dupla comemora ao lado do desenho da despedida, sem cobrir.

### 8.2 Com os olhos (obrigatória)
0. **Um quadro em tamanho real ANTES de tudo** (20/12/2026): a legenda está com as palavras juntinhas? O selo mostra só "Prof. Welington Laignier" e "Informática · Nº ano", sem o W, com folga dos dois lados? Algum texto de cabeça para baixo ou espelhado? A miniatura da folha esconde esses defeitos (foi assim que o vídeo 06 saiu com a fonte errada).
1. **Folha de contato** (`out/folha.png`, um quadro a cada 2 s): a história se entende só pelas figuras? O personagem aparece? Tem algo pequeno demais, escuro demais ou cor sobre a mesma cor?
2. **Quadros-chave em tamanho real** (`render.mjs --stills t1,t2,…`): cada troca de emoção (rosto e sobrancelha), cada adesivo colando, cada transição (início e fim), os avisos ⚠️ do verificador.
3. **Tira de 0,2 em 0,2 s** nas ações principais (susto, mergulho, carimbo): tem antecipação e acomodação? Algo pula ou "estala"?
4. Conferir texto de tela com a **ortografia** e os **fatos** (Regras de ouro 1 e 2).
5. **Primeira e última letra de cada texto** em tamanho real: nenhuma encosta ou fica embaixo de ícone, emoji, círculo, borda de cartão ou outro texto (regra 5.1, 16/12/2026). Olhe **cada tipo de cartão/cabeçalho** do vídeo pelo menos uma vez com o título mais comprido que ele recebe.

### 8.3 Júri independente — OBRIGATÓRIO em todo vídeo de mundo novo (ou seja, quase todo vídeo de missão) e em qualquer vídeo que o professor vá comparar
Um agente separado, que **não fez** o vídeo, olha a folha de contato e os quadros e dá nota de 1 a 10 em: fidelidade ao estilo, ideia e gancho, movimento, composição e letras, acabamento, som e sincronia, parte técnica. Também lista de 5 a 10 consertos por ordem de impacto (base: `mg-styles-15/rubric.md`). O Claude faz **uma rodada de consertos**, confere de novo e entrega dizendo o que mudou.

---

## 9. Histórico
- **20/12/2026 (manhã) · ⭐ PADRÃO MÍNIMO:** o professor viu os vídeos 06 a 11 (9º M3, 7º 3º bim M4 Golpes, 7º 2º bim M7 Curionópolis, 7º M1, 6º M1, 6º M3) e disse: **"qualidade imensa… tá tudo nota 1000. Eu quero que esse padrão permaneça… esse nível de roteiro, de entretenimento… não é pra baixar o nível, é pra manter e aumentar, sempre melhorando."** Daqui em diante esses vídeos são a **referência mínima** (mundo novo por vídeo, personagem atuando, tudo na palavra, júri independente + uma rodada de consertos antes de entregar). Pastas: `ferramentas/animacao/videos/2027-9ano-m3`, `2027-7ano-b3-m4`, `2027-7ano-b2-m7`, `2027-7ano-m1`, `2027-6ano-m1`, `2027-6ano-m3`.
- **20/12/2026 (madrugada, 🎬 (3)):** aprendido com os júris do 07 e do Curionópolis: (1) o contorno grosso dos títulos (`palavra`, `palavraMascara`, `txtC`) "comia" o espaço entre as palavras ("DEMENTIRINHA", "GOLPE?NESTA"); agora a biblioteca põe espaço largo sozinha (`espacoLargo` no `nucleo.js`). (2) Personagem de canto nas cenas com câmera que passeia vai DEPOIS do `tela()` (fixo na tela), senão o zoom corta. (3) Close de personagem: o queixo tem de ficar acima de y = 880 na tela, senão a legenda cobre a boca. (4) Conta que aparece na fala ("6 + 4 + 5 = 15 min"): numa placa escura, com espaços de verdade (`contaNaFala` no Curionópolis). (5) A trava exige 1 letra-janela (track matte) no título da abertura.
- **16/12/2026 (noite):** 7º M3 (Registros), primeiro vídeo com a voz do Chilito na nuvem e com a peça nova `blocos-editor.js` (blocos do editor redesenhados): aprovado pelo professor ("tá ótimo"). Observação dele para os próximos: o título das fichas ("Ficha: Dragão") ficou grudado no círculo do emoji e o "F" quase não se lia → regra nova na 5.1 e item 5 na conferência 8.2.
- **06/12/2026 (noite):** vídeo "Os 12 efeitos" (para o professor, voz do Chilito) aprovado pelo professor: **"O vídeo ficou ótimo."** Referência de cada efeito em uso: `ferramentas/animacao/videos/efeitos-demo/` (roleta freando = easing, trem = motion blur, avatar → Arena Céu = pullback, bolinha da roleta → botão LARGADA = match cut, MISSÃO = track matte, golpe no celular = glitch, LARGADA! = mask reveal, pódio = glow + holofote).
- **06/12/2026:** os 12 termos de motion viram a **camada de acabamento** (seção 5.7): peças em `efeitos.js`, escolha automática pelas regras e pelo `mapa_sugerido.py`, som `glitch` no `audio.py`, granulado pelo `VIDEO.grao`. Complementam os estilos; nada do que estava aprovado mudou. O vídeo do 6º M2 não usa os efeitos novos (fica igual).
- **03/12/2026 (noite):** vídeo completo do 6º M2 pela régua (15 cenas): 0 congelamentos (o atual tinha 49), verificador sem ❌. Aprendido: (1) rótulos e nomes de peça somem com suavidade perto do selo, da etapa e da legenda (`zonaLivre`), em vez de ficar embaixo; (2) na tela grande, as peças precisam de escala ~1,3–1,5 (antes ficaram pequenas demais); (3) o que fica atrás de um túnel/portal vai sumindo junto (não só coberto), senão o verificador acusa. Júri independente (notas 6–7, "melhor que o antigo, e com folga") → consertos aplicados: tarja da legenda **opaca** (`#141a2e`) e palavras ainda não ditas em `#c9d1e0`; nada de texto menor que ~20 px na tela (o painel de progresso virou 3 pílulas legíveis); placa de sigla fica na tela até a explicação acabar (≥ 4 s); objeto que está sendo falado fica acima da legenda; título que sai some esmaecendo (não encolhe até virar um ponto); confete atrás do texto; limitador do som em −1,4 dB. Ponto que não dava para consertar sem refazer a voz: o termo em inglês dito na fala (regra 4.5.1, já valendo para os próximos).
- **03/12/2026:** criado. Primeiro vídeo: 6º ano 2027 · M2 (amostra das cenas 1 e 2 aprovada no antes × depois).
- **20/12/2026:** vídeo 06 (9º M3) saiu na 1ª entrega **sem a fonte Poppins** (máquina nova): legenda esburacada e nome fora do selo. Correções: Poppins guardada em `ferramentas/animacao/fontes/` e carregada pelo `nucleo.js`; `verificar.mjs` reprova sem a fonte ou com o nome fora do selo; `montar.sh` roda o `ferramentas/preparar_maquina.sh`. No mesmo dia, o professor aprovou o **selo novo, sem o "W"** (só o nome e "Informática · Nº ano", centralizados) e a regra de **nenhum texto de cabeça para baixo**.

- **26/12/2026 · 🏁 leva 2 completa:** vídeos 15 a 33; o 1º bimestre de 2027 tem vídeo nas 8 missões das 4 séries. O 31 e o 32 foram regravados → conferência antes de gravar (8.1b) e pasta `conferencia/`.
- **24/12/2026 · 🎉 final animado (padrão aprovado pelo professor):** `VIDEO.final` (segundos depois da última fala; `montar.sh` e `nucleo.js` estendem a imagem e a música, a voz não muda), `botaoMissao`, `cursorSeta` e `estouro` no `efeitos.js`, som `"fecho"` no `audio.py`. Modelo: `videos/amostra-final-animado/` (cena 14). Detalhes na regra 18 do `PADRAO-VIDEOS-2D.md`.

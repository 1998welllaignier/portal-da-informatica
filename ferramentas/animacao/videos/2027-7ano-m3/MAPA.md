# 🗺️ Mapa do vídeo · 7º ano · Missão 3 · Registros: a ficha de cada personagem

**Mundo (uma frase):** por trás da tela do jogo do Caio existe o **Almoxarifado do Reino**, onde moram as informações dos personagens: no começo, em **três prateleiras separadas** (nomes, vidas, forças), presas só pela posição; no fim, cada personagem ganha a **sua carta-ficha** com gavetinhas (os campos), e as cartas juntas viram a **tabela**; a caixa com todas elas é o **cadastro**.

Personagens fixos da série (7º): **Caio** (cabelo curto, herói) e **Duda** (cabelo longo, a da ideia). Arco do Caio: animado → assustado → confuso → curioso → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-7ano-2027-1bim.md`, M3, em 16/12/2026) e com os blocos reais do editor (`js/blocos.js`: “nova ficha”, “na ficha … o campo … vale …”, “campo … da ficha …”). Exemplos iguais aos das tarefas (ficha com nome, vida e força; dragão; lista de fichas).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Tela do jogo “Pulo do Caio”: o Dragão, a Fada e o Robô pulam plataformas; **REGISTROS** com o jogo dentro das letras; subtítulo amarelo “A FICHA DE CADA PERSONAGEM!”; faixa “Prof. Welington Laignier” | parallax · track matte em REGISTROS |
| 1 | O Caio está criando… três listas separadas | T2 Problema | Personagem atuando | Caio no PC, animado; na tela, 3 listas aparecem uma embaixo da outra (nomes / vidas / forças) | parallax · glow em cada lista |
| 2 | Vamos entrar no jogo… Robô, vida cinquenta e força sessenta | T3 Mergulho → T4 Lugar | Mergulho → Isométrico 2.5D | A câmera mergulha na tela e sai no Almoxarifado: 3 prateleiras compridas com caixas numeradas 1, 2, 3; cada valor cai na caixa na palavra | motion blur no mergulho · pulsos ligando as caixas de mesma posição |
| 3 | Então o Caio tirou o Dragão… a Fada ficou com a vida e a força do Dragão! | T12 Alerta (erro) | Isométrico + personagem atuando | Garra tira a caixa “Dragão” só da prateleira de cima; as caixas dos nomes **escorregam uma casa**; a Fada para em cima de “vida 100 · força 80”; Caio assustado (câmera no rosto) | glitch curto (≤ 0,3 s) no “de repente” · som de alerta |
| 4 | Por que isso aconteceu?… número errado | T2 → explicação | Isométrico | Pullback: as 3 prateleiras inteiras; linhas verticais tracejadas ligam as caixas de mesma posição; a linha de cima desliza e as ligações ficam tortas (vermelho) | pullback (1/2) · holofote na posição 1 |
| 5 | A Duda olhou e teve uma ideia… usamos um registro | T5 Conceito | Personagem → Adesivo | Duda entra com lâmpada; match cut: a caixa do Dragão vira uma **carta** em branco na tela grande; lista (vários nomes iguais em tipo) × uma coisa só | match cut (1/2) |
| 6 | Em inglês, record… a gente chama o registro de ficha | T6 Termo em inglês | Placa do termo | Placa **record** = registro, + “conjunto de informações diferentes sobre uma mesma coisa”; a carta ganha a etiqueta FICHA | mask reveal em REGISTRO e FICHA |
| 7 | A ficha tem campos… força vale oitenta | T5 Conceito | Adesivo | A carta do Dragão abre 3 **gavetinhas** (campos): de cada uma sai o nome do campo (à esquerda) e o valor (à direita), uma por palavra | mask reveal em CAMPO · glow no campo falado |
| 8 | O valor é o que está guardado… um número, como cem | T5 Conceito | Adesivo | Holofote no lado do valor: “Dragão” ganha a etiqueta TEXTO e “100” a etiqueta NÚMERO | mask reveal em VALOR |
| 9 | No editor de blocos… escreve o valor no campo | T7 Como fazer no computador | **Blocos do editor redesenhados em código** (peça nova) | A gaveta 🗂️ Fichas abre com os 3 blocos roxos; “dragão ← nova ficha” encaixa e nasce a carta vazia; “na ficha dragão o campo vida vale 100” encaixa e o 100 voa para a gavetinha vida | glow no bloco falado · encaixe com mola |
| 10 | E para ler?… e aparece: cem | T7 | Blocos do editor | “mostrar na tela” + “campo vida da ficha dragão”; ▶ Rodar; a gavetinha vida acende, o 100 copia e aparece na telinha de saída | glow · ding no resultado |
| 11 | Então, qual é a diferença?… vida é sempre vida | T5 Comparação | Adesivo (dois lados) | Esquerda: lista com posições 1, 2, 3 acendendo na fala; direita: a carta, e as gavetinhas trocam de ordem embaralhando, mas “vida” continua achada pelo nome | split text em “primeiro, segundo, terceiro” |
| 12 | E dá para juntar os dois!… cada campo é uma coluna | T5 Conceito | Adesivo → tabela | As 3 cartas deitam uma embaixo da outra e se alinham: viram **TABELA**; uma faixa acende a LINHA (uma ficha) e outra a COLUNA (um campo) | mask reveal em TABELA · pullback (2/2) |
| 13 | E o conjunto de todas as fichas… uma ficha para cada aluno | T5 Conceito | Adesivo | As cartas entram numa caixa-fichário com a etiqueta **CADASTRO**; ao lado, um fichário da secretaria com fichas de alunos | mask reveal em CADASTRO |
| 14 | O Caio refez o jogo… Missão cumprida! | T14 Vitória (ecoa a cena 3) | Isométrico + personagem feliz | A garra tira a **carta inteira** do Dragão; as outras cartas ficam como estão, a Fada continua “vida 70 · força 40” (carimbo ✓); Caio e Duda comemoram, confete | parallax · glow na Fada |
| 15 | Onde eu uso isso?… o conjunto delas é o cadastro | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: contato do celular (nome, telefone, foto, aniversário), personagem de jogo (nome, vida, força, velocidade), ficha de matrícula na secretaria | wipe na entrada |
| 16 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com “Prof. Welington Laignier” em destaque, Caio e Duda acenando | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2. **Câmera:** aproximar (1, 3), mergulhar (2, plano assinatura: a tela do jogo virando o almoxarifado), deslizar (2, 11), afastar (4, 12), passear na tela grande (5–13).
**Termos e onde são explicados:** registro (5, 6) · ficha (6) · *record* (6: inglês → português → explicação) · campo (7) · valor (8) · lista e posição (5, 11) · variável (9) · tabela, linha e coluna (12) · cadastro (13).

**O que eu não tenho certeza (para o professor):**
1. O termo em inglês *record*: a apostila não cita; pus porque a regra 🇺🇸 manda falar o termo quando ele nasceu em inglês. Se preferir sem, corto a frase antes da voz.
2. Peça nova (blocos do editor desenhados em código): vou mostrar uma amostra de 20–30 s das cenas 9 e 10 antes do vídeo inteiro.

# 🗺️ Mapa do vídeo · 8º ano · Missão 1 · Listas: dados em fila

**Mundo (uma frase):** dentro do programa do Léo existe um **parque de diversões**: as dezenove variáveis soltas são caixinhas espalhadas pelo parque; a lista é a **montanha-russa CHAMADA**, com carrinhos engatados e numerados (posição), um passageiro em cada (item), e a **câmera do parque** fotografa um carrinho de cada vez (percorrer).

Personagens fixos da série (8º): **Léo** (cabelo curto, ajudante da chamada) e **Bia** (cabelo longo, a da ideia). Arco do Léo: animado → aflito → curioso → maravilhado → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M1, em 16/12/2026) e com os blocos reais do editor (`js/blocos.js` + `lib/blockly/pt-br.js`: “em lista … obter #”, “tamanho de”, “mostrar na tela”). Exemplos iguais aos da apostila e das tarefas (CHAMADA Ana…Elisa; CHAMADA[3] = Carla; notas 7, 9, 4, 10, 6, 8 → item 2 = 9, tamanho 6).
**Regra do jogo (organizador prévio):** na cena 3 a montanha-russa nasce com **5 carrinhos vazios tracejados** numerados 1 a 5; cada nome encaixa no seu carrinho na cena 6.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Montanha-russa passa em looping diante de uma fila de carrinhos numerados; **LISTAS** com o parque dentro das letras; subtítulo amarelo “DADOS EM FILA!”; faixa “Prof. Welington Laignier” | parallax · track matte em LISTAS |
| 1 | O Léo é o ajudante da chamada… dezenove comandos! | T2 Problema | Personagem atuando | Léo no PC, animado; na tela, caixinhas “aluno1, aluno2, aluno3…” se empilham e o contador de comandos sobe até 19; Léo arregala os olhos | parallax · glow no contador |
| 2 | Variável é um espaço com nome… caixinhas soltas! | T5 Conceito → T12 | Adesivo → personagem | Adesivo VARIÁVEL (caixa com etiqueta “pontos”, valor 0 → 1 → 2); chega “aluna nova”, mais uma caixa; as caixas se espalham bagunçadas; Léo aflito (gota) | mask reveal em VARIÁVEL |
| 3 | A Bia olhou e disse… CHAMADA | T3 Mergulho → T4 Lugar | Mergulho → Isométrico 2.5D | Bia com lâmpada; a câmera mergulha na tela e sai no parque; as caixinhas voam e viram **carrinhos engatados** com a placa CHAMADA na frente (5 vagas tracejadas) | match cut (1/2): caixinha → carrinho · motion blur no mergulho |
| 4 | Isso é uma lista… cada pessoa tem o seu lugar | T5 Conceito | Adesivo | Tela grande: LISTA (vários itens, em ordem, um nome só); ESTRUTURA DE DADOS; mini cena da fila da merenda com cada aluno no seu lugar | mask reveal em LISTA e ESTRUTURA DE DADOS |
| 5 | Em inglês… array… vetor… item, ou elemento | T6 Termo em inglês | Placa do termo | Placa **array** = fileira arrumada; adesivo “também: vetor”; um passageiro acende com a etiqueta ITEM (elemento) | mask reveal em ITEM |
| 6 | Cada item tem uma posição… E na cinco, a Elisa | T4 Lugar | Isométrico | Câmera desliza ao longo da montanha-russa; cada nome entra no carrinho na palavra (Ana 1, Bruno 2, Carla 3, Davi 4, Elisa 5); número do carrinho = POSIÇÃO (índice) | parallax · glow no carrinho falado |
| 7 | Para dizer um item… A Carla! | T5 Conceito | Adesivo | Etiqueta grande **CHAMADA[3]**; os colchetes “abrem” e uma seta desce até o carrinho 3; a Carla acena | holofote no carrinho 3 |
| 8 | Quantos carrinhos… igual ao tamanho | T11 Quantidade | Objetos contáveis (peça nova) | Os 5 carrinhos viram 5 bloquinhos contados um a um; TAMANHO = 5; o número 5 da última posição encaixa no 5 do tamanho | mask reveal em TAMANHO |
| 9 | Agora, a foto do passeio!… sem escrever tudo de novo | T4 → T5 | Isométrico | A montanha-russa passa pela câmera do parque: flash em cada carrinho, a foto cola na tela (1 a 5); PERCORRER; seta circular de REPETIÇÃO | motion blur no carrinho · split text em “o mesmo passo, várias vezes” |
| 10 | Com a lista, o problema… mais um item no fim | T5 Comparação | Adesivo (dois lados) | Esquerda: 19 caixas soltas, 19 comandos; direita: 1 lista, 1 repetição; um carrinho novo engata no fim | pullback (1/2) |
| 11 | Uma lista também pode estar ordenada… muito mais fácil | T5 Classificação | Adesivo | 3 trilhos: crescente (3, 8, 12, 20 em escada subindo), decrescente (descendo), alfabética (A a Z); um quarto trilho misturado com etiqueta DESORDENADA | split text em “crescente, decrescente, alfabética” · mask reveal em ORDENADA |
| 12 | No editor de blocos… aparece: nove | T7 Como fazer | Blocos do editor (`blocos-editor.js`) | Gaveta 📝 Listas; “mostrar na tela” + “em lista notas obter # 2”; ▶ Rodar; o item 9 acende na lista e aparece na tela de saída | glow no bloco falado · encaixe com mola |
| 13 | E o bloco tamanho de notas… a última posição é a seis | T7 | Blocos do editor | “tamanho de notas”; ▶ Rodar → 6; os 6 itens contam um a um | glow · ding no resultado |
| 14 | O Léo refez o programa… Missão cumprida! | T14 Vitória (ecoa a 1) | Isométrico + personagem feliz | A montanha-russa CHAMADA com 19 carrinhos dá a volta; carrinho novo engata no fim; Léo e Bia comemoram, confete | parallax · pullback (2/2) |
| 15 | Onde eu uso isso?… o primeiro impresso | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: histórico de mensagens subindo (+ placa **application** = aplicativo, app), tabela do campeonato, fila de impressão saindo da impressora | wipe na entrada |
| 16 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com “Prof. Welington Laignier” em destaque; Léo e Bia acenando | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (1), mergulhar (3, plano assinatura: a tela vira o parque e as caixinhas viram carrinhos), deslizar (6, 9), afastar (10, 14), passear na tela grande (4–5, 7–8, 11).
**Termos e onde são explicados:** variável (2) · lista e estrutura de dados (4) · *array* (5: inglês → português → explicação) · vetor, item, elemento (5) · posição, índice (6) · LISTA[n] (7) · tamanho (8) · percorrer, repetição (9) · inserir no fim (10) · ordenada, crescente, decrescente, alfabética, desordenada (11) · aplicativo, app, *application* (15).

**O que eu não tenho certeza (para o professor):**
1. Peça nova “objetos contáveis” (cena 8): simples (bloquinhos que se contam); mostro na amostra.
2. A fala “procurar numa lista ordenada é muito mais fácil” (cena 11) prepara a busca binária sem citar outra missão.

# 🗺️ Mapa do vídeo · 7º ano · Missão 8 · O placar do quiz: o programa que conta os pontos!

**Mundo (uma frase):** dentro do programa do quiz existe a **Estação do Placar**: duas listas viram **dois trens parados lado a lado** (o trem dourado do gabarito e o trem azul das respostas, com vagões numerados de 1 a 4), um **fiscal com lanterna** (a variável **i**) anda de vagão em vagão comparando as letras, e cada acerto faz girar o **contador da plataforma**, um placar de ponteiros que soma de um em um.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; aqui é a dona do quiz) e **Caio** (cabelo curto, herói; aqui tem a ideia do programa e comete o erro do i parado). O fiscal da lanterna é um robozinho sem nome que só representa a variável i.
**Arco de emoção:** Duda animada → cansada (corrigir na mão) → Caio com a ideia → confuso (perdeu a conta) → curioso → surpreso com o erro (deu 4) → decidido → vibrando a cada acerto → orgulhosos.
**Regra do jogo (regra 8):** na cena 3, os dois trens param com **4 vagões numerados** e, acima de cada par, um quadradinho tracejado “acertou?”; na cena 10 eles se enchem de ✅ e ❌ e o contador mostra 3.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-1bim.md`, Missão 8 inteira: Para começar, O que significa?, Onde eu uso isso?, Resumo e Perguntas rápidas) e com os blocos reais (`js/blocos.js` + `lib/blockly/pt-br.js`: “definir … para …”, “repita … vezes”, “se … faça”, “alterar … por …” na gaveta 📦 Variáveis, “mostrar na tela”; o item da lista é pego com “na lista … obter nº”) em **23/12/2026**. Exemplo igual ao da apostila e das tarefas: gabarito B, A, D, C; respostas B, C, D, C; 3 acertos.
**Fora do vídeo:** a apostila cita uma plataforma de quiz pelo nome no “Onde eu uso isso?”; no vídeo ficou “jogos de perguntas on-line” (regra: nada de marcas).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Estação à noite; os dois trens chegam lado a lado e param; o contador da plataforma gira e mostra “?”; **O PLACAR DO QUIZ** com os vagões dentro das letras; subtítulo amarelo “QUANTOS PONTOS EU FIZ?”; faixa “Prof. Welington Laignier” | track matte no título · motion blur nos trens |
| 1 | A Duda criou um quiz… a aula toda! | T2 Problema + T6 Termo | Personagem atuando + placa do termo | Placa **quiz** → “jogo de perguntas e respostas”; Duda numa mesa com uma pilha de folhas de resposta que cresce; ela corrige com caneta, uma por uma, e boceja; câmera no rosto cansado | mask reveal em QUIZ · som de papel |
| 2 | O Caio teve uma ideia… do jogador | T3 Mergulho → T4 Lugar | Mergulho → Isométrico 2.5D | Caio com a lâmpada; a câmera mergulha na tela e sai na estação; o trem dourado ganha a placa **GABARITO** (respostas certas) e o azul a placa **RESPOSTAS** (do jogador) | motion blur no mergulho · plano assinatura (tela → estação) |
| 3 | No gabarito: B, A, D, C… um, dois, três e quatro | T5 Conceito | Isométrico | As letras sobem nos vagões, uma por palavra: B A D C no dourado e B C D C no azul; os números 1 a 4 acendem embaixo; aparecem os 4 quadradinhos tracejados “acertou?” | glow na letra falada |
| 4 | Para corrigir… igual ao vagão das respostas? | T5 Conceito | Adesivo | Tela grande: **COMPARAR** = iguais (=), diferentes (≠) ou qual é maior (>); depois um par de vagões com “=?” entre eles | mask reveal em COMPARAR · split text nos 3 jeitos |
| 5 | O Caio tentou contar de cabeça… passos ou moedas | T2 Erro → T5 Conceito | Personagem → Adesivo | Caio contando nos dedos, números voando da cabeça e se embaralhando (confuso, câmera no rosto); entra o contador da plataforma marcando 0; palavra **CONTADOR**; mini ícones de acertos, passos e moedas | mask reveal em CONTADOR |
| 6 | Quem faz o contador andar… o zero vira um | T7 Como fazer no computador | Blocos do editor redesenhados em código | A gaveta 📦 Variáveis abre; o bloco “alterar acertos por 1” encaixa; o ponteiro do contador vai de 0 para 1 com um clique | glow no bloco · som de clique |
| 7 | Agora, o programa… parada no vagão um | T7 | Blocos do editor + isométrico | Encaixam “definir acertos para 0” e “definir i para 1”; o fiscal com a lanterna “i = 1” para diante do vagão 1 | glow no bloco falado · encaixe com mola |
| 8 | Terceiro: repita quatro vezes… mostrar na tela os acertos | T7 | Blocos do editor | Encaixa o “repita 4 vezes”; dentro dele o “se item i do gabarito = item i das respostas, faça alterar acertos por 1”; embaixo do se, “alterar i por 1”; depois do repita, “mostrar na tela acertos” | glow em cada bloco · holofote no “alterar i por 1” |
| 9 | Na primeira vez, o Caio esqueceu… rodou de novo | T12 Alerta (erro) | Isométrico + personagem | O bloco “alterar i por 1” some; o fiscal fica parado no vagão 1 e confere 4 vezes; o contador vai a 4; placa “o certo eram 3”; Caio surpreso (câmera no rosto); o bloco volta encaixando | glitch curto (≤ 0,3 s) no 4 errado · som de alerta |
| 10 | Vagão um: B e B… acertou: três! | T13 Recapitular (rodando) | Isométrico 2.5D | O fiscal anda vagão a vagão; em cada par, ✅ ou ❌ cai no quadradinho; o contador clica 1, (fica 1), 2, 3 | motion blur no fiscal · ding em cada acerto · som de “bzz” no erro |
| 11 | E a tela mostra o placar: três!… Missão cumprida! | T14 Vitória (ecoa a cena 1) | Personagem feliz | Match cut: o contador vira a telinha de saída “3”; a pilha de folhas da Duda é corrigida num segundo (as folhas voam e se arrumam); Duda e Caio comemoram, confete | match cut (1/2) · confete · pullback (1/2) |
| 12 | Onde eu uso isso?… a cada passo | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: tela de um jogo de perguntas on-line com o placar subindo; a prova do portal comparando respostas com o gabarito (✅ ❌); celular com o contador de passos somando 1 a cada passo | wipe na entrada · pullback (2/2) |
| 13 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com “Prof. Welington Laignier” em destaque; Duda e Caio acenando da janela do trem | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2 (cena 9, o placar errado, com som). **Câmera:** aproximar (1, 5, 9), mergulhar (2, plano assinatura), deslizar pelos trens (3, 10), afastar (11, 12), passear na tela grande (4, 6–8).
**Termos e onde são explicados:** quiz (1: termo em inglês, dito em inglês e explicado; a tradução não ajuda, então não entra) · lista gabarito e lista respostas, do mesmo tamanho (2) · posição (3) · comparar (4) · contador, variável contadora (5) · alterar por 1 e a gaveta Variáveis (6) · variável i como posição (7) · o programa em 4 passos (7, 8) · por que o i precisa mudar (9) · o placar 3 (10, 11).
**Pronúncia:** quiz (inglês), a variável i e as letras das alternativas, com nota.

**O que eu não tenho certeza (para o professor):**
1. A apostila escreve o passo 3 como “se item i do gabarito = item i das respostas”; no editor esse “item i” é o bloco “na lista … obter nº”. A voz segue o texto da apostila; na tela, o bloco desenhado mostra o nome real.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos** (regra de 25/12): os dois trens (locomotiva e vagões, dourado e azul), lanterna do fiscal, caneta (1), moeda e tênis (5), celular e tênis (12). Personagens, cenário, letras e blocos seguem em 2D.
- **Vinheta:** A Fábrica (rodízio, 7º M8).
- **Letras e posições:** as letras são pintadas nos vagões em código (por isso o mesmo vagão serve para qualquer letra); cada par tem o quadradinho “acertou?” na plataforma.
- **Cena 8:** o contador vai a 1 quando entra o “alterar acertos por 1”, e a lanterna passa ao vagão 2 no “alterar i por 1”.
- **Corte da voz entre as cenas 10 e 11:** o alinhamento automático tinha cortado na pausa errada (171,2 s); o certo é 174,7 s, depois de “acertou: três!”. O júri achou.
- **Final animado (4,4 s):** o trem dourado chega com “BORA” nos vagões, o painel vira de “?” para “8” e a dupla comemora.

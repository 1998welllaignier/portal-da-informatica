# 🗺️ Mapa do vídeo · 8º ano · Missão 4 · Busca binária: procurar pelo meio

**Mundo (uma frase):** a **Torre do Eco**, um prédio de cem andares com um elevador de vidro: a Bia esconde um prêmio num andar, o Léo tem só **sete fichas de elevador** (cada viagem = uma comparação) e a torre só responde "mais alto" ou "mais baixo"; a cada resposta, a metade da torre onde o prêmio não pode estar **apaga as janelas** (descartar).

Personagens fixos da série (8º): **Léo** (cabelo curto, o que procura) e **Bia** (cabelo longo, a da ideia; aqui, a dona do desafio). Arco do Léo: confiante → aflito → derrotado (fichas acabaram) → curioso → maravilhado → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M4, em 23/12/2026) e com as tarefas (`dados/atividades/informatica-8ano-2027-1bim.js`, m4). Exemplos iguais aos da apostila: jogo de 1 a 100 (50, depois 75); procurar o 31 em 3, 7, 12, 18, 25, 31, 40, 52 (meio = posição 4 → 18; depois posição 6 → 31; 2 comparações contra 6 da sequencial); tabela do pior caso 8 → 4, 100 → 7, 1.000 → 10, 1.000.000 → 20. Contas da história conferidas: prêmio no 81 → 50, 75, 88 (76 a 100), 81 (76 a 87) = 4 fichas; revanche no 28 → 50, 25, 37 (26 a 49), 31 (26 a 36), 28 (26 a 30) = 5 fichas.
**Regra do jogo (organizador prévio):** na cena 1, o painel do elevador mostra **7 fichas tracejadas**; cada viagem gasta uma (a ficha acende e cai). Na cena 2 as 7 acabam; nas cenas 5 e 13 sobram fichas, carimbadas com ✓.
Nenhum bloco do editor nesta missão (o Básico é no portal: "adivinhe o número", cartas e comparação das buscas).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A Torre do Eco à noite; o elevador de vidro sobe e para no meio, metade das janelas apaga de uma vez; **BUSCA** com a torre dentro das letras; subtítulo amarelo "PROCURAR PELO MEIO!"; faixa "Prof. Welington Laignier" | parallax · track matte em BUSCA |
| 1 | A Bia escondeu um prêmio… Parece impossível! | T2 Problema | Personagem atuando | Pé da torre: a Bia esconde a caixinha do prêmio; o Léo recebe 7 fichas; painel do elevador com as 7 vagas tracejadas e os botões "MAIS ALTO / MAIS BAIXO"; Léo desconfiado | parallax · glow nas fichas |
| 2 | O Léo começou pelo andar um… As fichas acabaram! | T2 Tentativa → erro | Personagem atuando | Elevador sobe 1, 2, 3… andar por andar; cada viagem gasta uma ficha; na 7ª, o painel fica vazio; câmera fecha no rosto do Léo, derrotado (gota) | glow na ficha que cai · som de alerta no fim |
| 3 | A Bia riu e contou o segredo… cinquenta! | T5 Conceito (ideia) | Personagem → adesivo | Bia com lâmpada; adesivo do jogo "ADIVINHE O NÚMERO 1–100" com chutes 1, 2, 3 riscados e o 50 em destaque | match cut (1/2): o número 50 vira o botão 50 do elevador |
| 4 | Nova rodada… com certeza não está | T4 Lugar | Isométrico 2.5D (a torre) | Elevador vai ao 50; "MAIS ALTO!"; de repente, os andares 1 a 50 apagam de baixo para cima; adesivo DESCARTAR | mask reveal em DESCARTAR · motion blur no elevador |
| 5 | Do que sobrou… Só quatro fichas! | T4 | Isométrico (a torre) | 75 (apaga 51–75), 88 (apaga 88–100), 81 acende dourado com o prêmio; 3 fichas sobram com ✓; Léo pula | glow no andar falado · festa no "Achou!" |
| 6 | Isso é a busca binária… dois pedaços | T5 Conceito | Adesivo | Tela grande: BUSCA BINÁRIA; uma barra corta em 2 metades (BINÁRIA = EM DUAS PARTES) | mask reveal em BUSCA BINÁRIA |
| 7 | A receita… algoritmo… cinco passos… | T8 Processo | Adesivo (passos) | 5 cartões numerados colam um por fala (MEIO · ACHOU? · MAIOR → descarta a esquerda · MENOR → descarta a direita · REPITA); a seta do 5 volta ao 1 | split text nos 5 passos · mask reveal em ALGORITMO |
| 8 | Numa lista do computador… posição quatro | T5 Conceito | Adesivo (cartas) | 8 cartas numeradas em fila (3 a 52) com as posições 1 a 8 embaixo; a conta (1 + 8) ÷ 2 = 4,5 numa placa escura; o ",5" é riscado e fica 4 (MEIO) | mask reveal em MEIO · holofote na carta 4 |
| 9 | Na posição quatro… seriam seis | T4/T5 | Adesivo (cartas) | A carta 4 vira: 18; 31 > 18 → as cartas 1 a 4 escurecem; meio de 5 a 8 = 6 → 31 brilha ✓; placar BINÁRIA 2 × SEQUENCIAL 6 | glow no 31 · ding |
| 10 | Mas atenção, regra de ouro… para que lado ir! | T12 Alerta | Personagem atuando + placa da regra | Os andares da torre se embaralham (o 90 embaixo do 10); a seta "MAIS ALTO" gira perdida; Léo confuso; placa REGRA DE OURO: SÓ EM LISTA ORDENADA | holofote na placa · som de alerta |
| 11 | E por que ela é tão rápida?… só vinte! | T11 Quantidade | Objetos contáveis | Corrida de duas colunas: SEQUENCIAL (pilhas de 8, 100, 1.000, 1.000.000 blocos) × BINÁRIA (4, 7, 10, 20 bloquinhos); a coluna sequencial estoura a tela | pullback (1/2) · glow no 20 |
| 12 | Resolver um problema grande… essa estratégia | T5 Conceito | Adesivo | Um bloco grande "PROBLEMA" é cortado ao meio, e de novo, e de novo; título DIVIDIR PARA CONQUISTAR | mask reveal em DIVIDIR PARA CONQUISTAR |
| 13 | O Léo pediu revanche… Missão cumprida! | T14 Vitória (ecoa a 2) | Isométrico + personagem feliz | Torre de novo: 50, 25, 37, 31 e 28 dourado; painel com 2 fichas sobrando (✓); Léo e Bia comemoram, confete; câmera recua até a torre inteira | parallax · pullback (2/2) |
| 14 | Onde eu uso isso?… milésimos de segundo | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: dicionário de papel abrindo no meio e folheando para um lado; lista de contatos rolando direto para a letra; servidor com gavetas em ordem respondendo com um relâmpago (BANCO DE DADOS) | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com "Prof. Welington Laignier" em destaque; Léo e Bia acenando, com a torre ao fundo | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (2, rosto do Léo), deslizar subindo pela torre (4, 5), passear na tela grande (6–9, 12), afastar (11, 13), plano assinatura: a metade da torre apagando de uma vez (4).
**Personagem em cena:** 0, 1, 2, 3, 4, 5, 10, 13, 15 e no canto de 8, 9 (9 de 16 cenas aparecem com o Léo ou a Bia de corpo; nas outras, pequeno no canto apontando para o assunto).
**Termos e onde são explicados:** busca binária, binária = em duas partes (6) · descartar (4) · algoritmo (7) · meio e a conta do meio, com número par usa o da esquerda ("despreze a vírgula") (8) · busca sequencial (9) · lista ordenada, regra de ouro (10) · pior caso (11) · dividir para conquistar (12) · banco de dados (14).

**O que eu não tenho certeza (para o professor):**
1. A Torre do Eco e as fichas são inventadas; todos os números da lista e da tabela são os da apostila.
2. A apostila fala em "maior/menor"; na torre, a voz usa "mais alto/mais baixo" e, na lista (cenas 7 a 9), volta a "maior/menor", como no algoritmo.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos:** o presente (prêmio), a ficha de elevador, o livro, o celular com lista e o servidor. Torre, personagens, letras e cenário seguem em 2D.
- **Vinheta:** O Fundo do Mar (rodízio, 8º M4).
- **Júri independente:** 15 pontos, todos consertados. Os principais: na revanche (13), as respostas da torre ficam na tela o tempo de ler; na fila roxa (6), o item do meio também sai, como manda a regra; na regra de ouro (10), os dez andares são os mesmos antes e depois de embaralhar.
- **Cena 8:** acendem as **posições** 1 e 8 (não as cartas 3 e 52), porque a conta soma posições.
- **Tabela (11):** 8, 100 e 1.000 quadradinhos exatos; o milhão é só uma trama correndo.
- **Final animado (4,4 s):** as torres apagam e acendem em onda, o presente cai no meio e abre com “É PELO MEIO!”.

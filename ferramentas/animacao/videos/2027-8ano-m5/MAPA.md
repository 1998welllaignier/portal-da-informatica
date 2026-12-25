# 🗺️ Mapa do vídeo · 8º ano · Missão 5 · Ordenar: o método da bolha

**Mundo (uma frase):** o **Aquário do Cano Inclinado**: um cano transparente sobe da esquerda (o começo da lista, lá embaixo) para a direita (o final, lá no alto); dentro dele, **bolhas com números**; o Léo pilota um **minissubmarino com uma garra que só segura dois vizinhos por vez** e, a cada passada, a bolha maior que falta sobe até o topo.

Personagens fixos da série (8º): **Léo** (piloto do submarino) e **Bia** (cuida do painel do aquário, que procura pelo meio). Arco do Léo: preocupado → concentrado → eufórico cedo demais → surpreso → decidido → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M5, em 23/12/2026) e com as tarefas (`dados/atividades/informatica-8ano-2027-1bim.js`, m5). Exemplos iguais aos da apostila: ordenar 6, 3, 9, 1 em 3 passadas (1ª: 6>3 troca · 6<9 mantém · 9>1 troca → 3, 6, 1, 9; 2ª: mantém · 6>1 troca · mantém → 3, 1, 6, 9; 3ª: 3>1 troca · mantém · mantém → 1, 3, 6, 9); N − 1 passadas; parar quando uma passada não troca nada; 1, 2, 3, 4 termina em 1 passada sem trocas; 4, 3, 2, 1 é o que mais troca; decrescente = trocar quando o da esquerda é menor (Desafio).
**Regra do jogo (organizador prévio):** na cena 1, acima do cano, **3 vagas tracejadas de "PASSADA"** com o espaço do ✓, e no topo do cano a placa "FINAL"; cada passada carimba uma vaga e "tranca" a bolha que chegou ao topo (anel dourado). A placa mostra "N = 4 → N − 1 = 3" na cena 9.
Nenhum bloco do editor nesta missão (o Básico é no portal: trocar vizinhos, decidir trocar ou manter e escrever cada passada).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Aquário escuro; bolhas numeradas sobem pelo cano inclinado e se ajeitam em ordem; **BOLHA** com o aquário dentro das letras; subtítulo amarelo "ORDENAR TROCANDO VIZINHOS!"; faixa "Prof. Welington Laignier" | parallax · track matte em BOLHA |
| 1 | Para procurar pelo meio… Como o computador coloca uma lista em ordem? | T2 Problema | Personagem atuando | Frente do aquário com a placa "ABRE HOJE"; no cano, 6, 3, 9, 1 bagunçadas; o painel da Bia pisca "LISTA FORA DE ORDEM"; Léo preocupado; as 3 vagas de passada aparecem | parallax · glow no painel |
| 2 | Ordenar é colocar a lista em ordem… de A a Z | T5 Classificação | Adesivo | Tela grande: ORDENAR; três fileiras: CRESCENTE (1, 3, 6, 9 subindo), DECRESCENTE (9, 6, 3, 1 descendo), ALFABÉTICA (A → Z) | mask reveal em ORDENAR · split text em "crescente, decrescente, alfabética" |
| 3 | Um dos jeitos mais simples… dois itens por vez | T6 Termo em inglês | Placa do termo | Placa **bubble sort** = ordenação por bolha; ao lado, o computador com uma lupa que só cabe em 2 itens de cada vez | mask reveal em MÉTODO DA BOLHA |
| 4 | E compara vizinhos… o próximo par | T5 Conceito | Adesivo (passos) | Dois itens lado a lado ganham a etiqueta VIZINHOS; balança "esquerda maior?": SIM → as duas bolhas trocam (TROCA), NÃO → ficam (MANTÉM); seta "ande uma casa" | mask reveal em VIZINHOS e TROCA |
| 5 | Vamos ordenar em ordem crescente… três, seis, um, nove | T3 Mergulho → T4 Lugar | Mergulho → cano do aquário | A câmera mergulha no aquário; o submarino segura 6 e 3 (trocam), 6 e 9 (mantém), 9 e 1 (trocam); o 9 chega ao topo, anel dourado; 1ª vaga ✓; etiqueta PASSADA | motion blur no mergulho · match cut (1/2): a balança da cena 4 vira a garra · mask reveal em PASSADA |
| 6 | O Léo comemorou… já está no final | T2 Erro → descoberta | Personagem atuando | Léo comemora; de repente, holofote no 1 ainda lá embaixo; câmera fecha no rosto do Léo surpreso; o 9 dourado no topo com a etiqueta "GARANTIDO" | holofote no 1 · câmera no rosto |
| 7 | Segunda passada… chegou ao seu lugar | T4 | Cano do aquário | 3 e 6 mantém, 6 e 1 trocam, 6 e 9 mantém; o 6 ganha anel dourado; 2ª vaga ✓ | glow no par comparado |
| 8 | Terceira passada… ordenada! | T4 | Cano do aquário | 3 e 1 trocam, os outros mantêm; 1, 3, 6, 9 brilham; 3ª vaga ✓; Léo vibra | glow · festa no "ordenada!" |
| 9 | Eram quatro itens… parar antes | T5 Conceito | Adesivo | Placa N = 4 → N − 1 = 3 passadas (as 3 vagas carimbadas); adesivo "PASSADA SEM NENHUMA TROCA = PRONTO, PODE PARAR" | mask reveal em N − 1 |
| 10 | E por que bolha?… subindo na água | T5 Conceito (plano assinatura) | Cano do aquário | Câmera de lado mostra o cano inclinado inteiro; em câmera lenta, a maior bolha de cada passada sobe até o topo como uma bolha de verdade | motion blur leve na subida · glow na bolha |
| 11 | Uma lista já ordenada… da esquerda for menor | T5 Comparação | Adesivo (dois lados) | Esquerda: 1, 2, 3, 4 com contador TROCAS 0 e uma passada só; direita: 4, 3, 2, 1 com o contador disparando (MAIS TRABALHO); embaixo, setinha invertida "DECRESCENTE: troca se a esquerda for MENOR" | pullback (1/2) |
| 12 | O método da bolha é fácil… trocam menos | T11 Quantidade | Objetos contáveis | Um cano enorme com centenas de bolhas; o submarino vai e volta muitas vezes (tartaruga); placa "FÁCIL ✓ · LENTO EM LISTA GRANDE" | holofote no submarino cansado |
| 13 | As bolhas subiram em ordem… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz + aquário | Saída do mergulho; o aquário abre, o painel da Bia procura pelo meio e acende ✓; Léo e Bia comemoram, confete, bolhas sobem | parallax · pullback (2/2) |
| 14 | Onde eu uso isso?… com um clique | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: cartas na mão trocando de lugar; fila da foto da turma por altura (dois vizinhos trocam); planilha com o botão de ordenar e a coluna se arrumando | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com "Prof. Welington Laignier" em destaque; Léo (de capacete de piloto) e Bia acenando | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (6, rosto), mergulhar (5), deslizar ao longo do cano (5, 7, 8), câmera de lado em câmera lenta (10, plano assinatura), afastar (11, 13), passear na tela grande (2, 3, 4, 9).
**Personagem em cena:** 0 (pequeno), 1, 5, 6, 7, 8, 10, 12, 13, 15 e no canto de 2, 4, 9 (Léo no submarino ou ao lado do aquário).
**Termos e onde são explicados:** ordenar, crescente, decrescente, alfabética (2) · método da bolha, *bubble sort* (3: inglês → português → explicação) · vizinhos, troca (4) · passada (5) · N − 1 passadas e parar sem trocas (9) · por que "bolha" (10) · ordem decrescente na prática (11) · planilha (14).

**O que eu não tenho certeza (para o professor):**
1. A frase "o computador não olha a lista inteira de uma vez, como a gente: ele compara dois itens por vez" não está na apostila; pus para justificar o vizinho por vizinho (é como o método da bolha funciona). Se preferir, corto antes da voz.
2. "Existem outros métodos, que trocam menos": a apostila cita a Missão 7; deixei sem o número da missão para o vídeo não depender de outra aula.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos:** submarino (com o Léo desenhado dentro da escotilha), baralho, máquina de foto, notebook e monitor. Bolhas, cano, aquário, personagens e letras seguem em 2D.
- **Vinheta:** O Portal (rodízio, 8º M5).
- **Painel fixo da comparação** nas passadas (5, 7 e 8): “o da esquerda é maior?”, o par na garra e a decisão SIM: TROCA! / NÃO: MANTÉM. As vagas de PASSADA entram na cena 5, quando a palavra é explicada.
- **Cena 4:** usa outros números (5, 2, 8, 4) para não estragar a surpresa do exemplo principal.
- **Cena 12:** são 100 bolhas de verdade, ordenadas de verdade pelo método da bolha: as cores mostram o final da lista ficando em ordem a cada passada (100 itens = até 99 passadas).
- **Final animado (4,4 s):** 3, 1, 9, 6 trocam de lugar até 1, 3, 6, 9 e estouram em “EM ORDEM!”.

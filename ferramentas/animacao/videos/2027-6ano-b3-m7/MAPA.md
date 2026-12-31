# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 7 · Desafios de lógica: a gata que adivinhava tudo errado!

**Mundo (uma frase):** a sala de almofadas da **Madame Bigode**, uma gata que “adivinha” olhando uma bola de cristal que é um **aquário**, e por isso só vê peixe; atrás da cortina, um computador prepara biscoitos, e só quem **prevê com uma tabela**, linha por linha, e conserta quatro erros chega ao lanche.

Personagens fixos da série (6º): **Lara** (cabelo comprido, camiseta roxa com estrela; lê, rastreia e conserta) e **Bruno** (cabelo preto cacheado e curto, camiseta azul; chuta, depois conserta). Coadjuvante: a **Madame Bigode** (gata cinza, turbante, bigode postiço). Costura: o **peixinho** do aquário, que reage em todas as cenas e tem a última palavra.
Arco do Bruno: encantado → palpiteiro → surpreso → ajudando a consertar → rindo. Arco da Madame Bigode: pose de sabida → bigode caído → apavorada → aprendendo → vaidosa de novo.
História: problema (adivinhar quantos biscoitos) → chutes → descoberta (prever e rastrear) → vitória parcial → problema maior (o programa do lanche endoidou) → quatro erros, quatro consertos → a cortina abre (eram peixes!).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 7 inteira) e com as atividades (`m7`) em 31/12/2026.

**Regra do jogo:** à esquerda, um quadro com o rótulo **CHUTE × PREVISÃO**: gata = peixe; Bruno = 100; Lara = ? (vira 11 no fim da 5 e ganha ✓ na 6). Da cena 8 em diante, o quadro vira **BUGS CONSERTADOS**, com quatro quadradinhos vazios, sem nome: 1 (cena 9), 2 (cena 10), 3 (cena 11), 4 (cena 12). A cortina fica sempre à direita, fechada até a 13.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js` com o Blockly do portal):**
| Cena | Programa | O que a Tela do programa mostra |
|---|---|---|
| 3 a 6 | definir biscoitos para 3 · repita 4 vezes: [alterar biscoitos por 2] · mostrar biscoitos | 11 |
| 7 | repita 2 vezes: [mostrar “plim” · mostrar “Está servido!”] · mostrar “Lavem as patas!” | plim / Está servido! / plim / Está servido! / Lavem as patas! |
| 9 | “Lavem as patas!” em cima de tudo | Lavem as patas! / plim / Está servido! / plim / Está servido! |
| 10 | “Está servido!” fora do repita, embaixo | Lavem as patas! / plim / plim / Está servido! |
| 11 | repita **4** vezes | Lavem as patas! / plim / plim / plim / plim / Está servido! |
| 12 | se biscoitos **>** 11: mostrar “Abre a cortina!” | (nada) |
| 12 | se biscoitos **≥** 11: mostrar “Abre a cortina!” | Abre a cortina! |

**Tabela da cena 5 (uma linha por vez, com a voz):** definir → 3 · 1ª volta → 5 · 2ª volta → 7 · 3ª volta → 9 · 4ª volta → 11 · mostrar → aparece 11.

**Não pode aparecer na voz nem na tela (respostas):** o programa do x (2, 4, 6, 8) e o do y (1, 4, 7) · oi, oi, tchau · n de 10 para 15 · “hip, hip, hip, hurra!” · “pula” e “fim” · a nota 5 com “passou” e “recuperação” · o brinde de 100 reais · o recado “Oi! / Vamos jogar? / Tchau!” · 1, 2, 3, Pronto! · os sintomas do Turbo. Os quatro tipos de erro são os da tabela da apostila, com um programa só nosso.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Cortinas de veludo se abrem; as patas da gata giram em volta da bola; bolhas do aquário; **LÓGICA** com o aquário dentro das letras; subtítulo amarelo “A GATA QUE ADIVINHAVA TUDO ERRADO”; faixa “Prof. Welington Laignier” | parallax · track matte em LÓGICA |
| 1 | Na porta, um cartaz… um aquário! | T2 Problema (comédia) | Personagem atuando | A porta, o cartaz com a gata de turbante; dentro, almofadas e velas de mentira (lampadinhas); a gata faz pose; a câmera chega na bola: um peixinho acena | aproximar na bola |
| 2 | Atrás da cortina… cem! | T17 Desafio | Personagem atuando | Cortina fechada, com cheirinho saindo; o quadro CHUTE × PREVISÃO; balão da gata: um peixe; balão do Bruno: 100; o peixinho cobre os olhos | — |
| 3 | Já a Lara foi ler… guarda um valor | T7 Tela viva | Editor redesenhado | Os quatro blocos acendem um por vez, com a voz; o mostrar está fora do repita; a caixinha **biscoitos** ao lado, ainda vazia | glow no bloco lido |
| 4 | Dá para saber… um por um | T5 Conceito | Personagem + adesivo | De um lado, a gata joga um dado = CHUTAR; do outro, o dedo da Lara desce pelos blocos = **PREVER** | mask reveal em PREVER |
| 5 | Ela desenhou uma tabela… aparecer onze | T8 Processo | Adesivo grande | Tabela BLOCO × BISCOITOS; cada volta do repita acende o alterar e escreve o número novo: 3, 5, 7, 9, 11; a gata vai chegando perto, curiosa | **plano assinatura:** a câmera desce junto com a tabela, linha por linha |
| 6 | Seguir o programa… Era postiço! | T5 → T14 parcial | Personagem + tela | **RASTREAR** em cima da tabela pronta; ▶️ Rodar; a tela mostra 11; ✓ na linha da Lara; o bigode da gata cai devagar no chão | mask reveal em RASTREAR · aproximar no bigode |
| 7 | Mas a cortina não abriu… enfeitiçado! | T2 Tensão | Tela viva + comédia | As cinco linhas aparecem com a voz, em cinco segundos; uma bandeja balança; Lara e Bruno se olham; a gata mergulha na almofada, só o rabo de fora | glitch na tela (1/2) |
| 8 | Feitiço, nada… cada conserto | T6 Termo em inglês | Placa do termo | **BUG** → inseto → erro no programa; um insetinho de desenho com uma placa ERRO; **DEPURAR** = achar + consertar; o quadro vira BUGS CONSERTADOS, 0 de 4 | mask reveal em DEPURAR |
| 9 | Primeiro erro… duas vezes | T8 Processo | Tela viva + personagem | Bruno arrasta “Lavem as patas!” para cima; ORDEM TROCADA; roda; a gata lava as patas; “Está servido!” aparece duas vezes, marcado | glow no bloco arrastado |
| 10 | Segundo erro… uma vez só | T8 Processo | Tela viva | O repita abre como uma caixa: “Está servido!” dá voltas lá dentro; Lara puxa para fora, embaixo; FORA DO LUGAR; roda: uma vez só | holofote no bloco |
| 11 | Terceiro erro… plim, plim! | T8 Processo (comédia) | Personagem atuando | Dois pratinhos: Lara e Bruno; a gata cruza os braços; o peixinho bate no vidro; o 2 do repita vira 4; quatro plins, quatro pratinhos; NÚMERO ERRADO | aproximar no peixinho |
| 12 | E a cortina? Fechada!… Verdadeiro! | T12 Descoberta | Adesivo + tela | Plaquinha na cortina: “11 biscoitos ou mais”; 11 > 11: falso, a cortina nem mexe; o sinal vira ≥; 11 ≥ 11: verdadeiro; COMPARAÇÃO ERRADA; 4 de 4 | holofote no sinal |
| 13 | A cortina abriu!… Missão cumprida! | T14 Vitória | Personagem feliz | A cortina sobe: onze biscoitos em forma de peixe, em fila, contáveis; a gata aponta, vaidosa; risada; mergulho para dentro do aquário: o peixinho, de turbante de alga, olha a gata pelo vidro; confete | pullback (1/2) · match cut bola de cristal → olho do peixinho (1/2) |
| 14 | Onde eu uso isso?… deu errado? | T15 Onde eu uso | Adesivos do dia a dia | Jogo inventado parado na tela, com uma lupa; conta de caderno refeita linha por linha, com o erro achado; bolo baixinho ao lado da receita | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 7”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** a gata faz a sua primeira tabela, e o peixinho confere | — |

**Contagem:** 16 cenas · 552 palavras. **Efeitos:** pullback 1/2 · match cut 1/2 · track matte 1/1 · glitch 1/2. **Câmera:** aproximar na bola (1), descer com a tabela (5, assinatura), aproximar no bigode (6) e no peixinho (11), mergulho no aquário (13).
**Personagem em cena:** 1, 2, 3 (Lara ao lado do editor), 4, 6, 7, 9, 10, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** programa, variável (3) · prever (4) · repita, alterar (5) · rastrear (6) · bug, depurar (8) · ordem trocada (9) · fora do lugar (10) · número errado (11) · comparação errada, maior, maior ou igual (12).
**Perguntas rápidas:** 1 → cena 4 · 2 → cena 8 · 3 → cena 5 (outro programa, mesma conta) · 4 → cena 12 (o mesmo erro, com o 11) · 5 → cena 8.
**Legenda (trocas sugeridas):** `9: [["o lavem as patas", "o “Lavem as patas!”"], ["o está servido", "o “Está servido!”"]], 10: [["O está servido", "O “Está servido!”"]], 12: [["biscoitos maior que onze", "biscoitos > 11"]]`.

**Testes da metáfora:**
- A gata chuta sem olhar o programa, e a Lara prevê lendo os blocos: a diferença entre as duas é o assunto da missão.
- A gata “acerta” o formato (peixe), e não a quantidade: a pergunta era quantos. A tabela continua sendo quem respondeu.
- O alterar **soma** ao valor que já está na caixinha; o erro comum (três mais dois, cinco, sem contar as voltas) fica claro porque a tabela mostra cada volta.

**Cuidados de montagem:**
- Os biscoitos ficam **cobertos** até a 13: nem sombra em forma de peixe. O adereço dá para adivinhar ao rever.
- Os quatro quadradinhos do quadro de bugs ficam sem nome até a voz dizer cada erro.
- Na 7, a ordem da tela é a do programa rodado; “Lavem as patas!” é a última linha.
- Na 12, os sinais > e ≥ ficam grandes na tela por pelo menos 3 s cada um; a caixinha **biscoitos** mostra 11.
- O 11 da 5 não pode aparecer antes de “onze”: nem na tela, nem no quadro.
- Som: os quatro “plim” da 11 seguem a voz; o sininho fica mais baixo que ela.
- A gata é caricatura de mágico de desenho: nada de cartas, símbolos religiosos ou roupa de um povo.

**Segurança:** luzes de lampadinha, sem vela acesa; ninguém mexe no aquário; o peixinho não vira lanche de ninguém.
**Peças 3D sugeridas (só objetos):** bola de cristal com aquário, biscoito de peixe, `lupa` (já existe).

**Dúvidas (para o professor):**
1. A ideia do diretor era uma vidente; virou uma **gata**, para ficar longe de crença e de estereótipo de pessoa.
2. A apostila mostra os quatro erros comuns numa ordem (ordem, número, lugar, comparação); no vídeo o lugar vem antes do número, porque a história pede.
3. No fim da missão, o Desafio também tem um bloco dentro do repita e um número errado. O vídeo ensina a achar os dois tipos de erro com outro programa e outros números, como a tabela da apostila.
4. Gata, peixinho e biscoitos são inventados.

# 🗺️ Mapa do vídeo · 8º ano · Missão 7 · Ordenação por seleção: escolher o menor

**Mundo (uma frase):** o **Porto dos Contêineres**: o Léo opera um guindaste gigante que deixa contêineres numerados em ordem no cais; **cada troca gasta combustível** (o tanque no painel desce a cada troca), o **sensor do guindaste** varre o que sobrou procurando o mínimo, e o trecho do cais que já está pronto é **pintado de verde e trancado** (a parte ordenada).

Personagens fixos da série (8º): **Léo** (cabelo curto, operador do guindaste) e **Bia** (cabelo longo, na torre de controle, a da ideia). Arco do Léo: animado → aflito (tanque quase vazio) → curioso → concentrado → confiante → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M7, em 23/12/2026) e com as tarefas (`dados/atividades/informatica-8ano-2027-1bim.js`, m7). Exemplo igual ao da apostila: 7, 2, 9, 4 → 1ª rodada 2 ↔ 7 (2, 7, 9, 4) · 2ª rodada 4 ↔ 7 (2, 4, 9, 7) · 3ª rodada 7 ↔ 9 (2, 4, 7, 9); quadro bolha × seleção (o que compara · onde o item vai · trocas). Contas da história conferidas: bolha em 4, 3, 2, 1 = 3 + 2 + 1 = **6 trocas**; seleção em 4, 3, 2, 1 = 1 ↔ 4 (1, 3, 2, 4), 2 ↔ 3 (1, 2, 3, 4), 3 já no lugar = **2 trocas**. Ordem alfabética por seleção (Desafio) citada na cena 9.
**Regra do jogo (organizador prévio):** na cena 1, o painel do guindaste mostra o **tanque de combustível** e o **contador de TROCAS**; no cais, **4 vagas tracejadas** numeradas 1 a 4, cada uma com o espaço do cadeado verde. Cada rodada da seleção pinta e tranca uma vaga.
Nenhum bloco do editor nesta missão (o Básico é no portal: achar o menor de cada rodada, escrever a lista depois de cada troca e comparar os métodos).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Porto ao pôr do sol; o guindaste ergue um contêiner "2" e o põe na primeira vaga, que fica verde; **SELEÇÃO** com o porto dentro das letras; subtítulo amarelo "ESCOLHER O MENOR!"; faixa "Prof. Welington Laignier" | parallax · track matte em SELEÇÃO |
| 1 | No porto, o Léo opera… trocar pouco! | T2 Problema | Isométrico 2.5D (o porto) + personagem | Porto isométrico; Léo sobe na cabine; painel com tanque cheio e TROCAS 0; 4 vagas tracejadas no cais | parallax · glow no tanque |
| 2 | O Léo usou o método da bolha… quase vazio | T2 Tentativa → erro | Personagem atuando + isométrico | Contêineres 4, 3, 2, 1; o guindaste troca vizinhos sem parar; contador 1…6; o tanque desce ao vermelho; câmera fecha no rosto aflito do Léo | som de alerta · holofote no tanque |
| 3 | A Bia, na torre de controle… Selecionar é escolher | T6 Termo em inglês | Personagem → placa do termo | Bia no rádio com lâmpada; mini cena do capitão escolhendo times no recreio; placa **selection sort** = ordenação por seleção; "SELECIONAR = ESCOLHER" | mask reveal em ORDENAÇÃO POR SELEÇÃO |
| 4 | Primeiro passo… a primeira posição está certa | T8 Processo | Adesivo (passos) | Tela grande: cartões 1 e 2 colam; adesivo MÍNIMO (o menor de um grupo); seta curva do menor para a 1ª posição | mask reveal em MÍNIMO · split text nos passos |
| 5 | Terceiro passo… até a última posição | T8 | Adesivo (passos) | Cartões 3 e 4 colam; a seta do 4 volta ao 3 ("repita") | glow no passo falado |
| 6 | Chegou um navio novo… é uma rodada | T4 Lugar | Isométrico (o cais) | Navio descarrega 7, 2, 9, 4; o feixe do sensor varre os 4 e acende o 2 (MÍNIMO); o guindaste troca 2 ↔ 7; contador TROCAS 1; etiqueta RODADA | match cut (1/2): o cartão do passo 1 vira o feixe do sensor · mask reveal em RODADA |
| 7 | O dois está pronto… pintada de verde | T5 Conceito | Isométrico (o cais) | A vaga 1 pinta de verde e tranca com cadeado; etiqueta PARTE ORDENADA | mask reveal em PARTE ORDENADA |
| 8 | Segunda rodada… dois, quatro, nove, sete | T4 | Isométrico (o cais) | O sensor varre só 7, 9, 4 (o verde fica de fora) e acende o 4; troca 4 ↔ 7; vaga 2 verde; TROCAS 2 | glow no mínimo · holofote na parte que sobrou |
| 9 | Terceira rodada… primeiro no alfabeto | T4 → T5 | Isométrico → adesivo | Sensor em 9, 7; troca 7 ↔ 9; vagas 3 e 4 verdes: 2, 4, 7, 9 (TROCAS 3); adesivo com nomes (Davi, Ana, Caio → Ana, Caio, Davi) | festa no "Ordenada!" · glow no "Ana" |
| 10 | Bolha ou seleção?… uma troca por rodada | T5 Comparação | Adesivo (quadro de dois lados) | 🔵 BOLHA × 🏅 SELEÇÃO, três linhas colando na fala: O QUE COMPARA (vizinhos × o que sobrou) · ONDE O ITEM VAI (maior para o fim × menor para o começo) · TROCAS (muitas × no máximo 1 por rodada) | pullback (1/2) · glow na linha falada |
| 11 | Para tirar a prova… Missão cumprida! | T14 Vitória (ecoa a 2) | Isométrico + personagem feliz | De novo 4, 3, 2, 1: 1 ↔ 4, 2 ↔ 3, o 3 fica; TROCAS 2 e o tanque quase cheio; placar BOLHA 6 × SELEÇÃO 2; Léo e Bia comemoram, confete; câmera recua até o porto inteiro | parallax · pullback (2/2) |
| 12 | Onde eu uso isso?… os que sobraram | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: capitão escolhendo os times no recreio; cartas na mão com a menor puxada para a esquerda; pódio montado do 1º para o 2º lugar | wipe na entrada |
| 13 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com "Prof. Welington Laignier" em destaque; Léo (de capacete) e Bia acenando no cais | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (2, rosto), deslizar ao longo do cais (6, 8, 9), seguir o feixe do sensor (6, plano assinatura), afastar (10, 11), passear na tela grande (4, 5, 10).
**Personagem em cena:** 0 (pequeno na cabine), 1, 2, 3, 6, 8, 9, 11, 13 e no canto de 4, 5, 7, 10.
**Termos e onde são explicados:** método da bolha (2: "comparar vizinhos e trocar os que estão fora de ordem") · ordenação por seleção, *selection sort*, selecionar = escolher (3) · mínimo (4) · rodada (6) · parte ordenada (7) · ordem alfabética (9) · bolha × seleção (10).

**O que eu não tenho certeza (para o professor):**
1. Na lista da apostila (7, 2, 9, 4), a bolha também faz 3 trocas; por isso a comparação de trocas da história usa 4, 3, 2, 1 (bolha 6 × seleção 2), que é a lista que mais dá trabalho à bolha.
2. Com 14 cenas, é o mais curto dos cinco (cerca de 3 min 35 s de fala), porque a missão é menor.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos:** contêineres (1, 2, 3, 4, 7 e 9), navio, galão de combustível, troféu, bola e baralho. Porto, guindaste, personagens e letras seguem em 2D.
- **Vinheta:** rodízio (8º M7).
- **Guindaste com dois carrinhos:** a troca é de verdade: um contêiner passa por cima e o outro por baixo, e o tanque desce um pouco a cada troca (o mesmo gasto na bolha e na seleção).
- **Cenas 4 e 5:** os passos usam outra lista (3, 9, 1, 4), para não repetir a do navio.
- **Cena 3:** os colegas do recreio têm estrelas; o capitão escolhe quem tem mais, e depois quem tem mais do que sobrou.
- **Final animado (4,4 s):** quatro contêineres caem fora de ordem, uma troca só arruma tudo: “PORTO EM ORDEM!”.

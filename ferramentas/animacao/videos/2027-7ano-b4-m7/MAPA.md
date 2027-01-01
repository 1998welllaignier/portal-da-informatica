# 🗺️ Mapa do vídeo · 7º ano · Missão 7 · Fotos e sons viram dados: o mistério da última cocada!

**Mundo (uma frase):** dentro de uma foto da festa da vovó existe uma **parede gigante de azulejos de luz**, e, atrás dela, o **salão da onda do som**; a dupla entra ali para descobrir quem foi que pegou a última cocada, com a família inteira culpando o **bode**.

**O que mudou na ideia do diretor:** o mosaico de azulejos-lâmpada e o medidor da onda ficaram, e ganharam um motivo: um **mistério com duas pistas**. A primeira só se resolve com mais **pixels**; a segunda, com muitas **amostras**. Assim, resolução e amostra servem para alguma coisa na história.
**Longe** do Prédio das Janelas (6º, M1), do Museu dos Programas à meia-noite (7º, M7: lanterna e vitrines), do tribunal da notícia (8º, 3º bim., M7) e do vaga-lume (8º, 3º bim., M5). É dia de festa no quintal, e ninguém é julgado.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; sabe onde procurar, tem a segunda foto) e **Caio** (cabelo curto; arco: assustado → curioso → desconfiado → surpreso → rindo). Coadjuvantes: o **bode** (branco, calmíssimo, mastigando sempre; olhar de injustiçado) e a **vovó** (cabelo branco preso com **um grampo de flor azul**).
**Regra do jogo:** no canto, o cartão **QUEM FOI?**, com dois espaços vazios: **PISTA 1** e **PISTA 2** (aparece na 2). Enchem na 9 (o grampo) e na 12 (a voz). Carimbo na 13.
**Elemento que costura:** o bode, com a mesma cara em todas as cenas; só no fim ele sorri.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-4bim.md`, Missão 7 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-4bim.js`, m7, revisão, recuperação e melhorias).

## 🔢 Contas conferidas
- 4000 × 3000 = 12.000.000 = 12 milhões de pixels. 12.000.000 ÷ 1.000.000 = **12 megapixels**.
- Cada luz: 0 a 255. Preto 0, 0, 0 · branco 255, 255, 255 · vermelho 255, 0, 0 · amarelo 255, 255, 0. É **mistura de luz** (soma): vermelho + verde = amarelo.
- 44.100 amostras por segundo. Uma piscada dura mais ou menos de 0,1 a 0,4 s: de 4.410 a 17.640 amostras. “Milhares” está certo.
- O borrão: **seis** quadradinhos, 3 × 2 (quatro brancos, um cinza-claro e um azul, que é a flor do grampo). Na segunda foto, o mesmo lugar tem muito mais quadradinhos, e a flor aparece.

## 🌍 Dentro da foto (planta vista do alto)
```
 fundo (Z grande)
   SALÃO DA ONDA: a onda passa da esquerda para a direita, com o MEDIDOR no meio
 ================ PAREDE DE AZULEJOS DE LUZ (a foto da festa) ================
        bode (esq.)        mesa com o prato (centro)        borrão (dir. do prato)
   chão claro, liso; Duda e Caio pequenos, do tamanho de três azulejos
 frente (câmera): a tela do celular, por onde a dupla entrou
```
- **Voo assinatura (3):** começa colado num azulejo só, cor chapada; a câmera recua sem parar, os azulejos viram pontinhos, e a parede inteira vira a foto da festa.
- **Rima (9):** o caminho contrário na segunda foto: da festa inteira até o grampo.
- **Passagem (10):** a parede se abre ao meio, como um portão, e atrás dela está o salão da onda.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece (na ordem da voz) | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Um mar de azulejos de luz; eles acendem em onda e formam um prato com uma cocada; um apaga, e a cocada some; **DADOS** com os azulejos dentro das letras; subtítulo amarelo “QUEM FOI?”; faixa “Prof. Welington Laignier” | parallax · track matte em DADOS |
| 1 | Na festa… num bode? | T2 Mistério | Personagem atuando | Quintal com varal de luzes; prato vazio com um farelo; todas as cabeças viram para o bode; close: ele para de mastigar; uma folhinha de capim sai da boca; a vovó, ao fundo, **de costas**, assobia | aproximar no bode |
| 2 | O Caio tinha… disse ele | T2 Tentativa errada | Tela viva + personagem | A foto 1 no celular; o borrão ao lado do prato; zoom em três degraus, até seis quadradinhos enormes; o Caio esconde o celular nas costas; surge o cartão QUEM FOI? | aproximar em três degraus |
| 3 | Quebrou nada!… imagem | T3 Mergulho → T5 | **Mosaico em perspectiva, voo assinatura** | O dedo toca o quadradinho; a dupla entra pela tela; um azulejo maior que eles; **PIXEL** = o menor ponto de cor de uma imagem digital (3 s); a câmera recua, e a foto aparece inteira | match cut (1/2): quadradinho da tela → azulejo · pullback (1/2) |
| 4 | Digital quer dizer… máximo | T5 Conceito | Um azulejo por dentro | **DIGITAL** = guardado em números (3 s); o azulejo abre como uma portinha: três luzes, cada uma com um mostrador redondo; 0: apagada; 255: a mais forte; o ponteiro anda de uma ponta à outra | mask reveal em DIGITAL |
| 5 | Esse sistema… vermelho! | T6 Sigla → T5 | Placa em etapas → azulejo | **RGB**: R de RED = vermelho, G de GREEN = verde, B de BLUE = azul; depois os testes, um por vez, com os três mostradores sempre à vista: 0, 0, 0 preto · 255, 255, 255 branco · 255, 0, 0 vermelho (2 s cada) | placa em etapas · mask reveal em RGB |
| 6 | Agora, vermelha… luz! | T5 Demonstração | Objetos + personagem | Dois fachos, um vermelho e um verde, se encontram na parede: **amarelo** no meio (255, 255, 0); o Caio olha um potinho de tinta, desconfiado, sem abrir; frase grande: **AQUI SE MISTURA LUZ** (2 s) | holofote na mistura |
| 7 | E o borrão?… maior | T5 Conceito | Mosaico | Os seis azulejos do borrão, contáveis um a um; **RESOLUÇÃO** = a quantidade de pixels de uma imagem (3 s); a mesma flor com poucos e com muitos pixels; ao lado, a barrinha do arquivo cresce | mask reveal em RESOLUÇÃO |
| 8 | A Duda tinha… festa! | T11 Número | Mosaico + réguas | A foto 2 toma a parede; régua de cima: 4.000; régua do lado: 3.000; a conta aparece na ordem da voz: 4.000 × 3.000 = **12.000.000**; **MEGAPIXEL** = um milhão de pixels (3 s); doze blocos de um milhão se encaixam na parede, em 4 × 3 | mask reveal em MEGAPIXEL |
| 9 | Zoom de novo… grampo? | T2 Pista | Mosaico, **rima do voo** | A câmera desce até o mesmo lugar: cabelo branco, e o grampo de flor azul, nítido; ele entra na PISTA 1; corte de olhar para o bode: branco, sem grampo; o bode mastiga | aproximar no grampo |
| 10 | A segunda pista… baixos | T4 Lugar | **Salão da onda** | Um microfone; do outro lado, uma linha de luz ondulada; a parede se abre; a onda passa, enorme, da esquerda para a direita, com a dupla na frente dela | parallax |
| 11 | O celular mede… milhares | T5 Conceito → T11 | Salão da onda | O medidor (uma coluna de quadradinhos acesos, como a do volume de um aparelho de som) marca a onda, e sai um número; marca de novo, outro número; **AMOSTRA** = cada medida do som (3 s); contador: **44.100 POR SEGUNDO**; o Caio pisca, e o contador dispara | mask reveal em AMOSTRA |
| 12 | Mais amostras… voz | T2 Pista | Personagem atuando | Poucos pontos desenham uma onda torta; muitos pontos, a onda lisa; a barrinha do arquivo cresce; a dupla encosta o ouvido; atrás das notas, um balãozinho: “Nhac!”, e outro: “Hum… ficou ótima, modéstia à parte.”; PISTA 2; os dois se olham | — |
| 13 | Vovó!… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagens felizes | A vovó se vira: farelo no queixo, flor azul no cabelo; carinho na cabeça do bode; bandeja nova, todos se servem; o bode posa: clique!; carimbo no cartão: INOCENTE!; o retrato dele vira mosaico; confete | confete · pullback (2/2) |
| 14 | Onde eu uso isso?… amostra | T15 Onde eu uso | Adesivos do dia a dia | Câmera de um celular com “12 MP”; dedos abrindo uma foto; fones de ouvido com uma onda cheia de pontinhos | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 7”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o retrato do bode em azulejos de luz; ele pisca um olho, mastiga e come o último azulejo da pontinha, que só se apaga; “Prof. Welington Laignier” | — |

**Contagem:** 16 cenas · 538 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** zoom em degraus (2), voo do azulejo à parede inteira (3, plano assinatura), andar pelas réguas (8), descer até o grampo (9), atravessar a parede (10).
**Personagem em cena:** 1, 2, 3, 4, 5 (o Caio nos mostradores), 6, 8, 9, 10, 11, 12, 13, 15 (13 de 16).
**Termos e onde são explicados:** pixel (3) · digital (4) · RGB (5) · resolução (7) · megapixel (8) · amostra (11).
**Perguntas rápidas:** 1 → cena 3 · 2 → cena 5 · 3 → cena 7 · 4 → cena 11 · 5 → cenas 3 e 11.
**Legenda (trocas sugeridas):** `4: [["duzentos e cinquenta e cinco", "255"]]` · `8: [["quatro mil", "4.000"], ["três mil", "3.000"], ["doze milhões", "12 milhões"]]` · `11: [["quarenta e quatro mil e cem", "44.100"]]` · `13: [["Doze milhões", "12 milhões"]]`.

**Não entrega respostas (não pode aparecer na voz nem na tela):**
- “Misture as cores” (Turbo): **nunca** mostrar só o verde aceso, só o azul aceso, os três iguais no meio (cinza) nem vermelho fraco, com ou sem números. Na 4, o ponteiro anda numa luz de cada vez, com a portinha aberta, sem mostrar a cor que o azulejo inteiro faria.
- Contas do portal: nada de 10 × 10, 30 × 20, 20 × 20, 20 × 10, 50 × 40, 2000 × 1000, 88.200, nem “3 números por pixel”. 4000 × 3000, 12 megapixels e 44.100 são os números da apostila.
- Comparação de 12 com 2 megapixels, ou de 8.000 com 44.100 amostras: fora. As comparações da 7 e da 12 não têm número.
- Foto que chega menor por um aplicativo e cartaz grande da feira: fora. A voz não conta por que a foto do Caio tem poucos pixels.
- O gato do gancho: o nosso é um bode, e o zoom tem um motivo.

**Testes da metáfora:**
- Luz soma: quanto mais luz, mais claro. Por isso tudo no máximo é branco, e tudo apagado é preto. O fundo da cena de mistura é escuro, para isso ficar claro.
- O zoom não cria detalhe: na foto 1, os seis quadradinhos só ficam maiores. Foi preciso **outra foto**.
- O pixel não “estraga” a foto: ela sempre foi feita deles.
- A onda do salão é o sinal do microfone. O medidor anota **muitas alturas separadas**, e não a onda inteira: cada marca é uma amostra.

**Cuidados de montagem:** a foto 1 e a foto 2 têm a mesma cena e o mesmo lugar do borrão · o grampo de flor azul está no cabelo da vovó desde a 1, mas **sem destaque**: ela aparece de costas ou longe, e com um lenço caindo ao lado; nada de close nela até a 13 · a etiqueta das cenas não diz “vovó” · o bode nunca encosta em vidro, lâmpada nem aparelho; na 15, o azulejo só apaga · bode não come cocada, nem no fim: ganha capim · nada de lâmpada de verdade na mão de criança; os mostradores são grandes e redondos · o potinho de tinta fica fechado · acender e apagar **suave**, sem piscar rápido (sensibilidade à luz) · cantoria da festa: melodia nossa, sem letra · a voz da vovó é a do narrador: o balão ajuda · doze blocos na parede, contados: 4 por 3 · rostos da família genéricos, todos se divertindo.

**O que eu não tenho certeza (para o professor):**
1. **Números longos na voz:** “duzentos e cinquenta e cinco” aparece duas vezes, e “quarenta e quatro mil e cem”, uma. Vale ouvir primeiro.
2. “Com tinta, isso não dá amarelo”: é verdade (vermelho com verde na tinta dá um tom amarronzado), mas não está na apostila.
3. O significado das letras (red, green, blue) não está na apostila, que dá só vermelho (R), verde (G) e azul (B). Entrou pela regra das siglas.
4. “Piscou? Já passaram milhares.”: conta minha, acima.
5. “Nhac! Hum…”: a graça depende da voz. Se sair estranho, dá para regravar só esse parágrafo.

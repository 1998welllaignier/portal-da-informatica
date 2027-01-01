# 🗺️ Mapa do vídeo · 7º ano · Missão 8 · Um site simples: o pedreiro de penas!

**Mundo (uma frase):** numa **rua em que cada casa é uma página**, o navegador é um **joão-de-barro de avental**: ele constrói exatamente o que as **etiquetas** do projeto dizem (letreiro é título, plaquinha é parágrafo, janela é imagem, porta é link), para mostrar a todos o primeiro tomate da horta da escola.

**O que mudou na ideia do diretor:** a casa em construção ficou; o pedreiro-navegador virou um joão-de-barro, o pássaro brasileiro que constrói a própria casa. E a porta ganhou um segredo: quem é a **chefe da horta**?
**O projeto inventado:** a página “A nossa horta”. A da apostila é “Cuide do planeta”; as das atividades falam de pilhas, reciclagem e feira.
**Longe** da casa na árvore (6º, 2º bim., M6), dos chalés iguais com número na porta (8º, 2º bim., M2), da Casa dos Enigmas (9º, 3º bim., M7), do corredor de portas (8º, 3º bim., M5) e do robô Pé da Letra (6º, 2º bim., M1): aqui não há charada, chave, cozinha nem lista de ordens.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; escreve as etiquetas e o texto alternativo) e **Caio** (cabelo curto; arco: apressado → espantado → esperto → curioso). Coadjuvantes: o **joão-de-barro** (avental de pedreiro com bolso e uma trena, seriíssimo), o **tomate** (pequeno, vermelho, brilhante, com uma folhinha), a **visitante que não enxerga** (adulta, bengala, fones, bem-humorada) e a **joaninha** (coroa de papel).
**Regra do jogo:** na fachada, quatro lugares tracejados: em cima, na parede, ao lado e embaixo, **sem nome** (à vista no terreno vazio desde a cena 1; o rótulo **A PÁGINA** entra na 5). Enchem na palavra: TÍTULO (7) · PARÁGRAFO (8) · IMAGEM (9) · LINK (11). Ao lado, sempre, a folha do projeto com o código.
**Elemento que costura:** o joão-de-barro e o lema “Abriu? Fechou!”.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-4bim.md`, Missão 8 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-4bim.js`, m8, revisão, recuperação e melhorias).

## 💻 O código exato de cada cena (copiar letra por letra)
Tela dividida: à esquerda, a folha **PROJETO**; à direita, a casa-página. Letra de código (largura fixa), aspas retas `"`, tudo em minúsculas dentro da tag.

**Cenas 2 e 3 (sem etiqueta).** O navegador junta tudo numa linha só, do mesmo tamanho:
```
A nossa horta
Nasceu o primeiro tomate.
```
Na casa: `A nossa horta Nasceu o primeiro tomate.`

**Cena 5 (só as peças, sem texto dentro):** uma etiqueta que abre, `< >`, e outra que fecha, `</ >`. Ainda sem letra.

**Cena 6 (abriu e não fechou).** As duas linhas ficam enormes, em negrito, uma emendada na outra:
```
<h1>A nossa horta
Nasceu o primeiro tomate.
```

**Cena 7 (fechou).** Só o título fica grande:
```
<h1>A nossa horta</h1>
Nasceu o primeiro tomate.
```

**Cena 8:**
```
<h1>A nossa horta</h1>
<p>Nasceu o primeiro tomate.</p>
```

**Cena 9:**
```
<h1>A nossa horta</h1>
<p>Nasceu o primeiro tomate.</p>
<img src="foto1.png">
<p>Foto: Duda</p>
```

**Cena 10 (muda só a linha da imagem):**
```
<img src="foto1.png" alt="Tomate pequeno, vermelho e brilhante">
```

**Cena 11 (linha nova, no fim):**
```
<a href="chefe.html">Conheça a chefe da horta</a>
```

**Cena 12 (o arquivo chefe.html, a outra página):**
```
<h1>A chefe</h1>
<p>A joaninha protege a horta dos pulgões.</p>
<img src="foto2.png" alt="Joaninha com uma coroa de papel">
<p>Foto: Caio</p>
```

**Cena 13 (a casinha do joão-de-barro):** `<h1>Abriu, fechou!</h1>`

## 🌍 A rua das páginas (planta vista do alto)
```
 fundo (Z grande)
   casa da CHEFE (pequena, do outro lado da porta)
        ^  a câmera atravessa a PORTA (o link)
   +--------- CASA-PÁGINA “A nossa horta” ---------+
   |  [letreiro no telhado]                        |
   |  [plaquinha]      [janela]      [porta]       |
   +-----------------------------------------------+
   calçada larga (sem carro)      poste com a casinha de barro (direita)
   Duda e Caio, mesa com a folha PROJETO (esquerda)
 frente: canteiro da horta, com o pé de tomate
```
- **Voo assinatura (12):** no clique, a câmera atravessa a porta e sai na rua da outra página, com a casa da chefe no fim; antes de chegar, passa o letreiro, a plaquinha e a janela.
- **Rima (13):** a câmera volta pela porta, recua e sobe até a casinha de barro no poste.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece (na ordem da voz) | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Rua de casinhas coloridas ao amanhecer; um joão-de-barro assenta um tijolinho; **SITE** com a fachada dentro das letras; subtítulo amarelo “QUEM CONSTRÓI UMA PÁGINA?”; faixa “Prof. Welington Laignier” | parallax · track matte em SITE |
| 1 | Nasceu… diferente | T2 Situação | Personagem atuando | **Câmera fecha** no tomate, com uma luz de estrela em cima dele; a dupla bate palmas; um terreno vazio na rua, com os quatro lugares tracejados; toc, toc, toc; o joão-de-barro pousa e ajeita o avental | aproximar no tomate |
| 2 | Era um joão-de-barro… tomate | T5 Conceito | Personagem atuando | Lembrança: ele ao lado da casinha de barro; crachá **NAVEGADOR** = o programa que abre as páginas (3 s); o Caio entrega o papel com as duas linhas | mask reveal em NAVEGADOR |
| 3 | O joão-de-barro leu… HTML | T2 Tentativa errada | Comédia | Ele lê, constrói num instante; uma fileira só de letras iguais, que atravessa o terreno; ele coça a cabeça com a asa; placa: **HTML**, ainda sem explicação | motion blur na construção |
| 4 | HTML é a linguagem… parte | T6 Sigla | Placa do termo, em 3 tempos | **HTML** = linguagem usada para escrever páginas (3 s); H-T-M-L se abrem em HYPERTEXT MARKUP LANGUAGE e, embaixo, LINGUAGEM DE MARCAÇÃO DE HIPERTEXTO; HIPERTEXTO: um texto com uma setinha para outra página; MARCAR: um carimbo encosta em cada parte | placa em etapas · mask reveal em HTML |
| 5 | Quem marca é a tag… página | T5 Conceito + regra do jogo | Objetos grandes | **TAG** = etiqueta (3 s); os sinais `<` e `>` chegam dos dois lados e seguram a etiqueta; a dupla: ABRE `< >` e FECHA `</ >`, com brilho na barra; o joão-de-barro lê; nos quatro lugares tracejados, entra o rótulo A PÁGINA | mask reveal em TAG |
| 6 | Primeira etiqueta… letreiro! | T2 Erro | Comédia | A letra h e o número 1 entram na etiqueta; o letreiro aparece no telhado, bem grande; o outro texto fica grande também, letra por letra, e o joão-de-barro dá um passinho para o lado; a fachada inteira vira letra | aproximar na fachada |
| 7 | Vocês abriram… Fechou! | T12 Regra-chave | Personagem atuando | O Caio leva a etiqueta com a barra até o fim do título; pluft: o texto de baixo volta ao tamanho; frase grande: **ABRIU? FECHOU!** (2 s e respiro); 1º lugar: TÍTULO GRANDE | holofote na frase |
| 8 | Segunda… em volta | T5 Demonstração | Projeto + casa | As duas etiquetas com a letra p abraçam a frase; a plaquinha se encaixa na parede, com espaço em volta; 2º lugar: PARÁGRAFO | glow na etiqueta |
| 9 | Terceira… a foto | T5 Demonstração | Projeto + casa | A etiqueta de imagem vem **sozinha**, e o lugar do par dela fica vazio, com um ✓; brilho no nome do arquivo; a janela se abre: o tomate, de perfil, posando; embaixo, “Foto: Duda”; 3º lugar: IMAGEM | match cut (1/2): tomate do canteiro → tomate da janela |
| 10 | Chegou uma visitante… dele! | T12 Cuidado com o outro | Personagem atuando | Ela chega pela calçada, de fones; o celular fala, e ondinhas passam por cada parte, na ordem; na janela, a ondinha para; a Duda escreve no projeto; **TEXTO ALTERNATIVO** = a descrição da imagem para quem não enxerga (3 s); agora a ondinha leva a frase inteira; ela sorri | mask reveal em TEXTO ALTERNATIVO |
| 11 | Só faltava a porta… Caio | T5 Conceito | Projeto + casa | A etiqueta com a letra a; a porta se encaixa: 4º lugar: **LINK** = texto que, ao ser clicado, abre outra página (3 s); na porta, em azul e sublinhado, “Conheça a chefe da horta”; o Caio olha para a Duda: “?” | mask reveal em LINK |
| 12 | Clique!… pulgões | T3 Mergulho → surpresa | **Rua em perspectiva, voo assinatura** | A setinha do mouse clica; a porta abre; a câmera atravessa; letreiro, plaquinha e, por último, a janela: a joaninha, de coroa na cabeça, acenando numa folha; os pulgões (pontinhos verdes, com a etiqueta “pulgões: insetos que atacam as plantas”) saem de fininho da horta | motion blur na travessia |
| 13 | Título claro… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagens felizes | A casa inteira, com um ✓ por parte, na ordem da voz; vizinhos olham o tomate; o joão-de-barro tira o avental, entra na casinha de barro e vira o letreiro dele: “Abriu, fechou!”; ele fecha a portinha; confete de folhas | pullback (1/2) · confete |
| 14 | Onde eu uso isso?… dela! | T15 Onde eu uso | Adesivos do dia a dia | Uma página qualquer, inventada; a página de uma equipe com um vídeo; botão direito do mouse, o item “Ver código-fonte da página”, e linhas de etiquetas aparecem | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 8”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o joão-de-barro põe a cabeça para fora da casinha, oferece uma folha em branco escrito PROJETO e, toc, toca nela com a asa; o tomate brilha na janela; “Prof. Welington Laignier” | — |

**Contagem:** 16 cenas · 552 palavras. **Efeitos:** pullback 1/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** fechar no tomate (1), andar pela fachada, um lugar de cada vez (7 a 11), atravessar a porta (12, plano assinatura), recuar e subir até a casinha (13).
**Personagem em cena:** 1, 2, 3, 5, 6, 7, 8 (mãos e rosto na mesa do projeto), 9, 10, 11, 13, 15 (12 de 16).
**Termos e onde são explicados:** navegador (2) · HTML e hipertexto (4) · tag (5) · título grande (6) · parágrafo (8) · etiqueta de imagem e crédito (9) · texto alternativo (10) · link (11).
**Perguntas rápidas:** 1 → cena 4 · 2 → cena 6 · 3 → cenas 5 e 7 · 4 → cena 11 · 5 → cena 10.
**Legenda (trocas sugeridas):** `6: [["agá", "h"]]` · `8: [["letra pê", "letra p"]]`.

**Não entrega respostas (não pode aparecer na voz nem na tela):**
- Linhas do portal: “Cuide do planeta”, “Leve o celular velho…”, `reciclagem.png`, `pagina2.html`, “Saiba mais”, “Pilhas…”, `mapa.html`, `ficha.html`, “Planeta”, “Recicle.”, `pagina.html`, “Símbolo da reciclagem”: fora.
- “Ache os erros no HTML”: o nosso erro é um **título** sem fechar. Nada de parágrafo sem fechar, nem de etiqueta que abre com uma letra e fecha com outra.
- “O que o navegador mostra?”: não deixar perguntas desse tipo na tela; a casa responde sozinha.
- “Monte a linha do link”: a linha da 11 aparece **inteira**, nunca em quatro peças.
- Nenhuma tabela de etiqueta e função: cada uma na sua cena. A ordem título, texto, imagem e link está no próprio enunciado do Básico.

**Testes da metáfora:**
- Quem escreve é a dupla; o navegador **lê e mostra**. Ele nunca escreve nem corrige o projeto.
- As etiquetas **não aparecem** na casa pronta: só no PROJETO. Na casa, aparece o resultado.
- Título sem fechar: no navegador de verdade, o que vem depois também fica grande. O exagero é só no tamanho.
- Texto sem etiqueta numa página: aparece, mas tudo junto. Por isso a 3 mostra uma linha só, e não uma casa em branco.
- A porta leva a **outra página**, e não a outro quarto da mesma casa.
- A etiqueta de imagem não tem par, e isso **não é erro**.

**Cuidados de montagem:** o código na tela é o da lista acima, sem aspas curvas, sem acento no nome dos arquivos, e com a mesma frase na casa · a folha PROJETO sempre de frente, legível, letra ≥ 34 px; nunca inclinada · a visitante é tratada com respeito: anda sozinha, sorri **para o tomate**, e ninguém a puxa pelo braço; nenhum símbolo de pena · sem leitor de tela de marca; as ondinhas de som explicam · ninguém sobe no telhado: só o joão-de-barro · o letreiro aumenta devagar, sem cair em cima de ninguém · o avental some na 13, pendurado, e não volta na 15 · o nome da Duda e o do Caio, só o primeiro · ninguém diz “chefe = joaninha” antes da 12: o nome do arquivo é `chefe.html`, e a janela dela só aparece por último · tomate igual na 1, na 9 e na 15 · “toc” e “pluft” nas pausas · janela do navegador inventada, sem ícone conhecido.

**O que eu não tenho certeza (para o professor):**
1. **Navegadores:** a apostila cita Chrome e Firefox; a voz não cita marca.
2. **Nomes das etiquetas na voz:** em vez de ler o código, a voz diz “a letra agá e o número um”, “a letra pê” e “a letra a”. O nome da etiqueta de imagem (img) só aparece na tela. Vale ouvir “com a letra a”, na cena 11.
3. **HyperText Markup Language** vai em inglês, por causa da regra das siglas: é o trecho mais difícil para a voz.
4. A página completa de um site de verdade tem outras etiquetas (html, head, body). A apostila não fala delas; o vídeo também não.
5. “Hipertexto é o texto que leva a outras páginas” e “a joaninha protege a horta dos pulgões” (ela se alimenta deles) são explicações minhas, corretas, mas fora da apostila.
6. Como o vídeo mostra, sem o texto alternativo o celular só diz que há uma imagem; alguns leitores de tela falam também o nome do arquivo.

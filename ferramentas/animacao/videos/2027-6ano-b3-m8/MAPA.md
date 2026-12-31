# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 8 · Minha história animada: o livro que se levantava sozinho!

**Mundo (uma frase):** um **livro de dobradura em branco** que obedece a um programa: cada linha da Tela **levanta uma cena de papel**, e uma **traça chamada Vírgula** come o nome do herói, porque queria uma história só dela.

Personagens fixos da série (6º): **Lara** (cabelo comprido, camiseta roxa com estrela; organiza, tem a ideia da variável e percebe a tristeza da traça) e **Bruno** (cabelo preto cacheado e curto, camiseta azul; começa pelo fim). Coadjuvante: o **Fubá** (burrinho de papel, medroso). Costura: a **Vírgula** (traça de desenho, prateada e simpática, com o corpo em forma de vírgula), da cena 1 à 15.
Arco do Bruno: encantado → nariz preso → criando → maravilhado → cansado → comovido. Arco da Vírgula: curiosa → entediada → gulosa → triste → heroína.
História: problema (livro em branco) → erro 1 (só o fim, sem roteiro) → roteiro e três partes → a história fica linda → erro 2 (o nome some) → descoberta (a variável) → surpresa (o porquê da traça) → vitória (um valor muda, a história inteira muda).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 8 inteira) e com as atividades (`m8`) em 31/12/2026.

**Regra do jogo:** na beirada do livro, três marcadores de página de fita, apagados, com o rótulo **ROTEIRO**: aparecem na 2 sem nome, ganham os nomes COMEÇO, MEIO e FIM na 4 e acendem na 6, na 7 e na 8. Na 9 eles murcham (a história perdeu o herói); na 11 e na 13 acendem de novo.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js` com o Blockly do portal):**
| Cena | Programa | O que a Tela do programa mostra |
|---|---|---|
| 3 | mostrar “E a lua acendeu. Fim!” | E a lua acendeu. Fim! |
| 6 a 8 | mostrar “Fubá viu a lua apagar.” · repita 5 vezes: [mostrar “degrau”] · mostrar “Fubá acendeu a lua!” | Fubá viu a lua apagar. / degrau (5 linhas) / Fubá acendeu a lua! |
| 10 e 11 | definir **heroi** para “Fubá” · mostrar criar texto com heroi + “ viu a lua apagar.” · repita 5 vezes: [mostrar “degrau”] · mostrar criar texto com heroi + “ acendeu a lua!” | as mesmas sete linhas |
| 13 | o mesmo, com definir heroi para “Vírgula” | Vírgula viu a lua apagar. / degrau (5 linhas) / Vírgula acendeu a lua! |

**Não pode aparecer na voz nem na tela (respostas):** Tito, Nina, Lia, Rui, Davi, Bia e Lua como personagem · “Era uma vez Tito”, “toc” e “abriu a porta” · as três cenas da Lia · a contagem 3, 2, 1, Decolar! · “pão”, “passo” e “saiu de casa” · o sino que toca dez vezes · a história com dois personagens e duas variáveis (o Fubá e a Vírgula nunca são variáveis ao mesmo tempo). O dragão também fica fora.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Um livro fechado se abre sozinho; castelo, árvores e nuvens de papel sobem em camadas; **ANIMADA** com dobraduras dentro das letras; subtítulo amarelo “O LIVRO QUE SE LEVANTAVA SOZINHO”; faixa “Prof. Welington Laignier” | parallax · track matte em ANIMADA |
| 1 | Na biblioteca… come papel | T2 Problema | Personagem atuando | Mesa da biblioteca; os dois abrem o livro: páginas em branco; na capa, “ME CONTE UMA HISTÓRIA”; duas anteninhas saem da lombada; a Vírgula acena e morde o cantinho de um rascunho | aproximar na lombada |
| 2 | Flap! Da primeira página… parte da história | T4 Regra do jogo | Livro + tela | O computador de papel sobe, com blocos de papel; um bloco **mostrar na tela**, sem texto, acende; uma linha surge na tela; na página ao lado, uma dobradura em branco se levanta junto; **CENA** | mask reveal em CENA · glow linha ↔ cena |
| 3 | O Bruno foi com tudo… bocejou | T2 Erro 1 (comédia) | Personagem atuando | Bruno monta um bloco só; sobe uma lua; o livro se fecha de leve no nariz dele; três perguntas saem do livro, uma por vez; a Vírgula boceja | motion blur na capa |
| 4 | Faltava um roteiro… como termina | T5 Conceito | Adesivo | Uma folha com três linhas; as fitas ganham os nomes COMEÇO, MEIO, FIM, uma por frase, com um desenho cada: rosto, montanha, bandeira; **ROTEIRO** | split text · mask reveal em ROTEIRO |
| 5 | Personagem é… acende a lua | T2 → T5 | Personagem atuando | Lara recorta papel colorido, com tesoura sem ponta, já terminando: o Fubá fica em pé e treme com a sombra de uma nuvem; o plano aparece em três desenhos na folha | match cut desenho do Fubá → dobradura (1/2) |
| 6 | Começo!… depois da outra | T7 Tela viva + livro | Livro + tela | O bloco entra; a linha aparece; **plano assinatura:** a câmera, na altura da página, vê a ilha se levantar em volta dela; a lua se apaga; Fubá treme; uma seta mostra o lugar do próximo bloco; fita COMEÇO acesa | parallax de papel |
| 7 | Meio!… também tem repetição! | T8 Processo | Tela viva + livro | Cinco blocos iguais tentam entrar; Lara tira e encaixa **repita 5 vezes** com um dentro; cinco linhas, cinco degraus, um por “flap”; Fubá sobe; fita MEIO acesa | glow no repita |
| 8 | Fim!… contam algo! | T14 parcial → T5 | Livro inteiro | Fubá encosta na lua, ela acende e a página inteira se ilumina; as três cenas passam em sequência, como um filminho; **ANIMAÇÃO**; fita FIM acesa | pullback (1/2) · mask reveal em ANIMAÇÃO |
| 9 | De repente: nhac!… canto da boca | T2 Tensão (comédia) | Livro + tela | A Vírgula passa por dois blocos de papel e deixa um buraco no lugar de “Fubá” em cada um; a tela mostra as frases com o buraco; o Fubá se dobra e some; ela assobia, com um F na boca | aproximar na boca dela |
| 10 | O Bruno já ia… para Fubá! | T12 Descoberta | Personagem + tela | Bruno com um lápis enorme, diante de uma pilha de cenas; Lara monta uma caixinha de papel com a etiqueta **heroi**; o bloco **definir heroi para** guarda “Fubá” dentro; **VARIÁVEL** | mask reveal em VARIÁVEL |
| 11 | E, nas cenas… história inteira | T7 Tela viva | Editor de papel | **criar texto com**: pedaço 1, o bloco redondo heroi; pedaço 2, “ viu a lua apagar.”; o mesmo no fim; fios de fita ligam as duas cenas à caixinha; roda; o Fubá se levanta de novo | glow na caixinha |
| 12 | Mas a Vírgula… Uma vez! | T2 Emoção | Personagem atuando | Ela, pequenina, num canto da página; lágrimas de confete; uma pilha de livros passa no balão, nenhum com traça; Lara e Bruno se olham | aproximar devagar |
| 13 | A Lara sorriu… Missão cumprida! | T14 Vitória | Personagem feliz | Só o valor da caixinha troca; a tela mostra o nome novo nas duas frases; a Vírgula, de capinha, sobe os cinco degraus e acende a lua; o Fubá aplaude numa cadeirinha; confete | pullback (2/2) · match cut lua de papel → olho emocionado da Vírgula (2/2) |
| 14 | Onde eu uso isso?… várias falas! | T15 Onde eu uso | Adesivos do dia a dia | Desenho animado inventado, quadro depois de quadro; tirinha inventada de três quadrinhos; jogo com a mesma etiqueta de nome em três balões | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 8”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o livro se fecha devagar, e a Vírgula vira o ponto final da capa, acenando | — |

**Contagem:** 16 cenas · 558 palavras. **Efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar na lombada (1), rente à página (6, assinatura), afastar (8 e 13), aproximar na traça (9 e 12).
**Personagem em cena:** 1, 2, 3, 5, 7 (Lara no bloco), 8 (iluminados pela lua), 10, 11, 12, 13, 15 (11 de 16).
**Termos e onde são explicados:** traça (1) · programa, cena (2) · roteiro, começo, meio, fim (4) · personagem (5) · sequência (6) · repita (7) · animação (8) · variável (10) · criar texto com (11).
**Perguntas rápidas:** 1 → cena 2 · 2 → cena 7 (com degraus) · 3 → cenas 11 e 13 · 4 → cena 4 · 5 → cena 7 (“história também tem repetição”).
**Legenda (trocas sugeridas):** `6: [["Fubá viu a lua apagar", "“Fubá viu a lua apagar”"]], 7: [["mostrar, degrau", "mostrar “degrau”"]], 8: [["Fubá acendeu a lua", "“Fubá acendeu a lua”"]]`. Na 9, “buraco” pode aparecer na legenda como a palavra mesmo; o buraco desenhado fica na tela.

**Testes da metáfora:**
- Cada linha levanta uma cena: sete linhas, sete movimentos (começo, cinco degraus, fim).
- Os blocos também são de papel, por isso a traça consegue comer o nome **dentro do programa**: rodar de novo não resolveria.
- A caixinha **heroi** é uma só, e as duas cenas leem dela; trocar o valor muda todas as cenas **na próxima vez que o programa roda** (a voz diz “Rodar!” antes da mudança).
- Definir troca o valor: “Fubá” sai da caixinha quando “Vírgula” entra; por isso o Fubá vira plateia.

**Cuidados de montagem:**
- Na tela, a variável se escreve **heroi**, sem acento, como na apostila e no editor; a voz diz “herói”.
- Contar cinco degraus sempre (cenas 7, 8, 11 e 13), e cinco linhas “degrau” na tela.
- Os buracos da 9 são dois: um em cada frase com o nome. Os degraus não têm nome e ficam inteiros.
- Na 2, o bloco de exemplo fica sem texto; o nome Fubá só aparece na 5.
- A lua começa **acesa** na ilha, apaga na 6 e acende na 8. Na 13 a história recomeça do começo: acesa, apaga, acende.
- Na 12, ninguém ri da Vírgula. O humor volta na 13.
- A Vírgula é uma traça de desenho; nada de inseto realista.

**Segurança:** ninguém sobe em estante nem em escada de verdade: só o burrinho e a traça de papel sobem os degraus do livro; tesoura sem ponta e já de lado; na 9, quem come papel é a traça, nunca uma criança.
**Peças 3D sugeridas (só objetos):** `livro` (já existe), lua de papel, caixinha com etiqueta.

**Dúvidas (para o professor):**
1. O Desafio pede para trocar o herói mudando um bloco só. A ideia da cena 13 é a mesma, porque está no Resumo, no Básico 3 e na Pergunta rápida 3; o vídeo usa outra história e outros nomes, e não diz “o primeiro bloco”.
2. A apostila mostra a história começando com “Era uma vez”; o vídeo não usa a frase, para não entregar a Mão na massa.
3. A traça de livro existe mesmo e come papel; o nome, a tristeza e a coragem dela são inventados.

**Voz (31/12/2026):** no original (`voz-2027-6ano-b3-m8-v1.mp3`, no Drive), o Chilito diz “O Brununo já ia”, na cena 10. A sílaba repetida foi tirada (0,27 s, em 158,12 s) e a voz limpa é a que vale: 250,7 s. Se a voz for baixada de novo do Drive, refazer esse corte.

## O que mudou na montagem (31/12/2026)
- **Um palco só:** o livro gigante se desdobra na cena 2 e fica igual até a 13. Da esquerda para a direita: editor, Tela do programa, caixinha heroi, Lara, Bruno e ilha. A câmera mostra o editor para montar e a ilha para rodar. A setinha clica em ▶ Rodar antes de qualquer linha nova.
- **Fitas do ROTEIRO** no alto, sempre no mesmo lugar. Nas cenas 2 e 3 ficam sem nome nenhum: a palavra ROTEIRO só aparece quando a voz diz, na 4 (o mapa punha o rótulo desde a 2).
- **Etiquetas do canto neutras:** NA BIBLIOTECA, O LIVRO MÁGICO, PRIMEIRA TENTATIVA, ANTES DE COMEÇAR, MÃOS À OBRA, A PRIMEIRA CENA, A ESCADA, A ÚLTIMA CENA, E AGORA?, UMA IDEIA, MONTANDO DE NOVO, NO CANTINHO, MAIS UMA HISTÓRIA, ONDE EU USO ISSO?
- **Blocos conferidos no Blockly do portal** (desenho zelos): “criar texto com” tem os dois pedaços em duas linhas, com a engrenagem azul, como no editor. As linhas da Tela também foram conferidas rodando os programas no motor.
- **Cena 1:** o livro começa fechado e deitado; o castelo em pé é só o exemplo, no balão de pensamento. A capa ganha o pedido palavra por palavra.
- **Cena 3:** a Lara não aparece no close do Bruno. As perguntas saem do livro em molas de papel. O nariz fica vermelhinho, sem machucar.
- **Cena 5:** sem match cut: o contorno no papel se levanta como dobradura quando a voz diz Fubá.
- **Cena 6:** o bloco da cena 3 cai do editor antes do programa novo. A linha acende com a ilha subindo; depois a câmera desce até a página. A lua sobe acesa e apaga em “apagada”.
- **Cena 7:** cinco contornos tracejados e numerados mostram a escada planejada. O repita sai da gaveta com 3, como no editor, e vira 5 em “cinco”. O programa roda desde o começo, com a noite já apagada.
- **Cena 8:** o Fubá já espera no quinto degrau e só encosta na lua quando a última linha aparece. No clique, a escada desce e sobe rápido, porque a história recomeça. ANIMAÇÃO mostra uma imagem que muda e um texto que muda.
- **Cena 9:** há um clique em Rodar em “dizia”, e as frases com o buraco saem na voz. O Fubá fica meio dobrado e só some em “Sumiu!”.
- **Cena 10:** cem cartões contados (20 × 5).
- **Cena 12:** o balão mostra livros de barco, gato, baleia, robô e castelo; o último é cinza, com uma vírgula tracejada. A dupla chega brava e fica triste com ela.
- **Cena 13:** o valor muda no bloco; a caixinha só troca de Fubá para Vírgula depois do Rodar. O Fubá pula para a cadeirinha, embaixo da lua, e a lua acende em “acendeu”. Sem match cut e sem segundo pullback: a câmera fecha na Vírgula com a lua.
- **Cena 14:** desenho do pintinho, tirinha da flor e jogo com a mesma etiqueta de estrela em três falas (sem nome escrito).
- **Final:** o livro se fecha e a capa diz “ME CONTE OUTRA”; a Vírgula se enrola e vira o ponto final.
- **Efeitos:** letra-janela 1 · holofote 1 (9) · rastro na corrida (9) e no salto (13) · pullback e match cut 0 pela função (na 8 a câmera se afasta). Nenhuma peça 3D, nenhum emoji do sistema.
- **Transições:** 1, 2, 4, 5, 6, 9, 10, 11, 14 e 15; por dentro, nas cenas 3, 8 e 13. As outras continuam no mesmo lugar.
- **Personagem em cena:** 16 de 16.

### Depois do júri (31/12/2026, nota 8,4)
1. **Lápis (10):** a mão só aparece enquanto o Bruno segura; depois o lápis cai e fica inteiro no chão. 2. Ele passa na frente do peito, longe do rosto.
3. **Livro (1 e final):** a capa, com lombada e moldura, aparece durante todo o abre e fecha.
4. **Mordida (1):** os furos se somam, da beirada perto da boca para dentro.
5. **Aplausos (13):** a cadeirinha foi para a direita da escada; a câmera fecha só no Fubá em “aplaudiu”, com palmas maiores, e abre em “Missão cumprida!”.
6. **Bocejo (3):** plano mais aberto, sem selo nem fita no cabelo.
7. **Buracos da Tela** menores que a linha. 8. **Realce do nome** com espaço antes da palavra seguinte.
9. **Último quadro:** o livro vem para a frente, com ME / CONTE / OUTRA em três linhas, e a Vírgula fecha a frase como ponto final, sem encostar em letra nem moldura.
10. **Som:** cada efeito foi medido contra a voz em volta (trechos de 50 ms). Os 29 que passavam, e vários vizinhos, foram trocados por sons mais baixos; a festa da 13 foi para a pausa depois de “cumprida!”.
- **Outros:** COMEÇO com folga nas fitas; câmera da 6 sem braço na borda; setinha embaixo dos blocos, fora do texto; fio de luz atrás do Fubá; Vírgula entra pela página, e não por trás do selo (9); “?” ao lado da lua apagada (9); plano da letra F sem pedaços no alto; a caixinha pulsa no clique de Rodar (11); Vírgula só cabisbaixa até “chorando”; dupla mais alta na 12; na despedida, a Vírgula dança, os degraus acendem em onda e o Fubá trota.

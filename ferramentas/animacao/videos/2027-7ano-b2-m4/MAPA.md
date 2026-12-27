# 🗺️ Mapa do vídeo · 7º ano · 2º bimestre · Missão 4 · A estrutura certa: o Hospital dos Brinquedos!

**Mundo (uma frase):** no **Hospital dos Brinquedos**, um chalé claro de macas pequeninas, curativos coloridos e brinquedos falantes, o programa do Caio guardou tudo numa lista só e deu rodas ao urso; para consertar, a dupla abre a **maleta das três estruturas** (lista, tabela e grafo) e descobre qual serve para cada problema.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; jaleco e maleta) e **Caio** (cabelo curto; jaleco com um esparadrapo; fez o programa). Pacientes: **urso** (sem olho), **carrinho** (sem roda), **boneca**, **pião**, **dinossauro** impaciente e **robô de lata**. Arco do Caio: surpreso → envergonhado → curioso → frustrado (ninho de fios) → encantado (o robô acende) → orgulhoso → rindo do urso.
**Regra do jogo:** na cena 4, a maleta aberta mostra três compartimentos tracejados (**LISTA · TABELA · GRAFO**) e o quadro do hospital mostra **PROBLEMA 1, 2 e 3**. Em cada problema resolvido, a estrutura sai da maleta, cola no quadro e ganha ✓ (cenas 6, 8 e 10). Na 11, as três placas viram as três perguntas.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-2bim.md`, Missão 4 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-2bim.js`, m4) em 27/12/2026. **Não entrega resposta:** os três problemas da história são do hospital; não aparecem a fila da cantina, o boletim, as estradas, os corredores nem o horário.

**Dados do vídeo (usar sempre estes):**
- Lista errada do Caio (cena 2): urso, carrinho, roda, olho. Lida em pares, dá roda para o urso e olho para o carrinho.
- Lista certa (6): 1º boneca · 2º pião · 3º dinossauro.
- Tabela (7 e 8), campos **nome · defeito · peça**: urso, não enxerga, olho · carrinho, não anda, roda · boneca, não abraça, braço.
- Grafo do robô (10): vértices bateria, botão, lâmpada e motor; arestas botão–lâmpada e botão–motor; a bateria começa **sem nenhuma aresta**, e o fio encaixado cria bateria–botão.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | O chalé acende; uma ambulância de brinquedo chega de sirene; as macas entram em fila; **BRINQUEDOS** com os pacientes dentro das letras; subtítulo amarelo “QUEM PÔS RODAS NO URSO?”; faixa “Prof. Welington Laignier” | parallax · track matte em BRINQUEDOS |
| 1 | No Hospital dos Brinquedos… ordem maluca? | T2 Problema | Personagem atuando | Urso e carrinho entram na sala de cirurgia; a luz da porta apaga; o urso sai de patins, e o carrinho, com um botão no para-brisa; câmera no susto do Caio | parallax · som de rodinhas |
| 2 | Foi o programa… não dizia! | T2 Causa | Tela viva do hospital | A lista comprida no monitor; as palavras caem uma embaixo da outra; duas setas ligam urso→roda e carrinho→olho, com ✗; o Caio encolhe no jaleco | split text nos quatro itens |
| 3 | A Duda explicou… urso com rodas! | T5 Conceito | Cenário + placa | Cubinhos soltos (os dados) voam pela sala; a Duda abre os braços, e eles se arrumam em três desenhos ainda sem nome; ESTRUTURA DE DADOS; o urso passa rolando atrás | mask reveal em ESTRUTURA DE DADOS |
| 4 | Ela abriu a maleta… ao primeiro! | T3 Mergulho → regra | Personagem → maleta | **Plano assinatura:** a câmera mergulha na maleta; os três compartimentos acendem um a um; volta e mostra o quadro com os três problemas; placa “CADA PROBLEMA PEDE A SUA ESTRUTURA” | motion blur no mergulho · pullback (1/2) |
| 5 | Problema um… ordem de chegada | T2 Problema | Personagem atuando | Sala de espera lotada; o pião gira, o dinossauro bate o pé; plaquinha só com o nome no pescoço de cada um | parallax · som de tumulto |
| 6 | Então é lista… Lista resolve! | T5 Conceito | Cenário | A prancheta-lista sai da maleta; 1º, 2º e 3º colam na palavra, e os brinquedos sentam na ordem; ✓ no problema 1 | mask reveal em LISTA |
| 7 | Problema dois… várias informações | T5 Problema | Adesivo + personagem | O urso na maca; três etiquetas saem dele: nome, defeito, peça; a prancheta-lista tenta receber tudo e emperra | split text nas três etiquetas |
| 8 | Aí, a melhor é a tabela… rodinhas! | T5 Conceito | Tela grande | A grade nasce (colunas, depois linhas); a linha do urso acende: **REGISTRO**; a coluna peça acende: **CAMPO**; no cruzamento, “olho”; os patins saem, e o olho entra; ✓ no problema 2 | mask reveal em TABELA · glow na linha e depois no campo |
| 9 | Problema três… ligado a quem | T2 Problema | Personagem atuando | A Duda abre a tampa, e os fios saltam no rosto do Caio; a lista das peças sai certinha, mas o robô continua apagado | som de mola · holofote no peito do robô |
| 10 | Para mostrar ligações… acenderam! | T9 Por dentro → T5 | Robô → grafo | As peças viram pontos, e os fios esticam até virar linhas; a bateria fica sozinha, piscando; o Caio encaixa o fio, a aresta nova acende, e os olhos do robô acendem; ✓ no problema 3 | match cut (1/2): fios → grafo · mask reveal em GRAFO |
| 11 | Então, para escolher… Grafo | T13 Recapitular | Tela grande | Três placas viram, uma por pergunta; a resposta só aparece depois do “?”; no canto, o brinquedo de cada problema | textoNaFala nas respostas |
| 12 | O Caio refez o programa… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Três telas no balcão, uma por estrutura; o robô dança; a porta abre, e o urso pede os patins com cara de pidão; confete de curativos | pullback (2/2) · confete |
| 13 | Onde eu uso isso?… num grafo | T15 Onde eu uso | Adesivos do dia a dia | Playlist com as músicas numeradas; agenda com nome, telefone e foto (dados inventados); mapa com ruas virando linhas | wipe na entrada |
| 14 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 4”; a dupla bate as mãos; **despedida do mundo:** o urso passa de patins puxando a placa “ALTA!” | — |

**Contagem:** 15 cenas · 551 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar no rosto (1, 9), mergulhar (4), deslizar pela sala de espera (5), seguir a linha da tabela (8), afastar (4, 12).
**Personagem em cena:** 1, 2, 3, 4, 5 (pequeno), 6, 7, 9, 10, 11 (pequeno), 12, 14 (12 de 15).
**Termos e onde são explicados:** dados e estrutura de dados (3) · lista (6) · tabela, registro e campo (8) · grafo, vértice e aresta (10) · playlist e aplicativo de mapa (13).
**Perguntas rápidas:** 1 → cena 3 · 2 → cenas 7, 8 e 11 (várias informações de cada item) · 3 → cena 13 · 4 → cena 8 · 5 → cena 11.
**Testes da metáfora:** aqui as estruturas não são comparações, são usos de verdade: a ordem de chegada **é** uma lista, as fichas **são** uma tabela, a fiação **é** um grafo. A lista não é “ruim”: ela erra na cena 2 porque foi usada no problema errado, e acerta na 6. No robô, a lista das peças está certa; o que falta nela são as ligações.
**Diferente dos outros vídeos:** o 7º M3 do 1º bimestre (Registros) tinha prateleiras e fichas de jogo; aqui não há prateleira, personagem de jogo nem caixa. Sem lanterna, vitrine nem lupa (7º M7).
**Legenda (trocas):** nenhuma.

**Dúvidas (para o professor):**
1. A apostila diz que a lista serve quando “cada item tem só uma informação”, e a voz repete isso. É a simplificação certa para a escolha; na programação também existe lista de fichas (que o 7º ano viu nos Registros). Não entrou na voz.
2. O Básico pergunta como guardar a ordem de chegada dos alunos à aula. A cena 6 usa a ordem de chegada dos brinquedos: o aluno chega com a ideia pronta, mas não com a mesma pergunta. Se quiser mais mistério, dá para trocar o caso na atividade.
3. Robô: num circuito de verdade, a corrente vai e volta. O grafo mostra só quem está ligado a quem, que é o assunto. Desenhar **um cabo com plugue** entre a bateria e o botão, sem polos nem corrente.
4. Os brinquedos são “pacientes” de mentirinha: nada de agulha, sangue ou cara de dor.

## O que mudou na montagem (27/12/2026)
- **Continuidade dos pacientes** (escrita no topo do `cenas.js`): o urso fica sem o olho da direita até “olho” (139,7 s) e de patins de 16,6 s até “Adeus, rodinhas!”; o carrinho fica sem a roda da frente e com o botão no vidro até a mesma hora; a boneca só ganha o braço na cena 12. O botão que sai do carrinho **é** o que volta para o urso, e uma roda chega para o carrinho. Os patins vão embora rolando na 8 e voltam rolando na 12.
- **Cena 1:** entrou um patinho de borracha que ganha curativo (“consertam tudo”). A luz da porta acende durante a “cirurgia” e apaga em “saiu”.
- **Cena 2:** ao lado da lista, cada palavra traz a sua figura solta; na leitura errada, a roda vai para o urso, e o olho, para o carrinho. As setas saem na pergunta, e os ✗ caem em “A lista não dizia”.
- **Cena 3:** um computador com “programa novo” e “?” ilustra “antes de programar”. Os três desenhos continuam sem nome.
- **Cena 5:** a sala lota com os **três** pacientes que vão para a lista (placa “LOTADA!”); com mais gente, a lista de três nomes ficaria errada.
- **Cenas 6 e 8:** a própria prancheta (e a própria tabela) encolhe e encaixa na vaga do quadro. O ✓ do problema 3 cai no começo da cena 11, porque a 10 termina junto com “acenderam”.
- **Cena 7:** as etiquetas mostram só o nome dos campos; os valores ficam para a tabela. “Emperra” = elas transbordam da lista, que treme.
- **Cena 8:** a tabela segue a ordem da voz: primeiro as linhas, depois as colunas. Em “registro”, acende a linha inteira do urso; em “cada informação da ficha”, uma casa por vez; em “campo”, a coluna peça.
- **Cena 9:** o ninho de fios cai na cabeça do Caio como peruca, sem tapar o rosto. A lista ganhou “motor” (a quarta peça do grafo) logo depois da última palavra falada, para a lista das peças ficar certa.
- **Cena 10:** o match cut virou transformação contínua (a câmera entra no peito, as peças viram pontos, e os fios esticam). O cabo tem plugue nas duas pontas, sem polos, corrente nem faísca, e sobe por trás da cabeça do Caio.
- **Cena 13:** disco girando com o número da música que toca; telefones (00) 00000-0001, 0002 e 0003.
- **Final:** o urso para com a placa “ALTA!” no meio; a dupla comemora à esquerda, e os outros pacientes acenam no chalé.
- **Efeitos:** pullback 2/2 (4 e 12), match cut 0/2, letra-janela 1, glitch 0. **Peças 3D:** nenhuma. **Personagens:** a Duda e o Caio aparecem nas 15 cenas (na 8, só no fim).
- **Braços:** a troca de pose passa sempre por fora do rosto (`bracosCalmos` e o limite de 126 em `ator()`).

### Depois do júri (27/12/2026, nota 8,3)
- **Cena 3:** os três desenhos agora dizem a verdade. Lista: boneca, pião, dinossauro. Tabela: nome | peça, com urso | olho e carrinho | roda. Grafo: botão ligado à lâmpada e ao motor (saiu o cubinho “fio”, que é aresta, e a bateria não aparece). Os ✓ ficam no canto de baixo e somem antes de “mal”; “escolher mal” entra em “urso”.
- **Cena 5:** a pata do dinossauro levanta de verdade, com poeirinha a cada batida (e a plaquinha dele subiu para não tapar a pata).
- **Cena 6:** a prancheta voa por trás da faixa, da dupla e do título, e chega antes de “lista”. Os banquinhos sobem do chão, um por vez. A boneca pula por cima de todos; quando um senta, os de trás escorregam 130 px, e cada um só senta na própria palavra. A placa SALA DE ESPERA ficou menor, longe da borda e das faixas.
- **Cena 7:** etiquetas sem se sobrepor; elas vão para a lista uma de cada vez, num arco por cima da cabeça do Caio.
- **Cena 8:** o título CAMPO sai em 137,4 s (com “a coluna” embaixo), e a linha do registro só acende em “urso”. A plaquinha verde “campo” fica na coluna. O confete saiu de cima do quadro.
- **Cena 9:** o ninho de fios cai pelo lado, sem passar no rosto.
- **Cena 10:** a câmera mergulha menos (a lâmpada não fica atrás do selo), e os fios saem do peito já com o mesmo desenho, sem pulo. A faixa não encosta no fio.
- **Cena 12:** a boneca, com o braço novo, abraça o pião (fecha “não abraça”). As bolinhas do pensamento ficam fora da tela GRAFO, e os patins chegam pela direita, longe dos outros brinquedos.
- **Cenas 1 e 12, câmera:** nenhum braço solto na borda. **Cena 13:** ícones, título e celular entram mais cedo, e a dupla sai andando pelos lados quando a tela desliza.

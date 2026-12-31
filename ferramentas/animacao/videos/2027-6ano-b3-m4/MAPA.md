# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 4 · Um bloco para muitos casos: a pastelaria dos vinte sabores!

**Mundo (uma frase):** uma **pastelaria de feira** com uma máquina cheia de botões, um para cada sabor, até a dupla criar o bloco **pastelar** e descobrir que **um botão só** serve para todos, porque o sabor é o que muda.

Personagens fixos da série (6º): **Bruno** (cabelo preto cacheado e curto, camiseta azul, avental; monta tudo de novo, várias vezes) e **Lara** (cabelo comprido, camiseta roxa com estrela, avental; compara e acha o que muda). Coadjuvantes: a **avó da Lara**, o menino do pastel de vento e a fila. Costura: o **cachorrinho** no fim da fila, que avança um lugar a cada cena e é o último caso (cena 13).
Arco do Bruno: animado → exausto → esperançoso → decepcionado → sem graça → maravilhado. Arco da Lara: preocupada → investigando → descobrindo → segura → comovida.
História: problema (vinte sabores, oitenta blocos) → ideia (um bloco para todos) → erro 1 (criou e não chamou) → erro 2 (só sai queijo) → descoberta (parâmetro) → prova (palmito, goiabada, vento) → mudança num lugar só → vitória (o cachorrinho).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 4 inteira) e com as atividades (`m4`) em 31/12/2026.

**Regra do jogo:** um contador com o rótulo **SABORES NA MESMA MÁQUINA**, com vinte luzinhas apagadas em cima dos vinte botões. Nas cenas 2 e 3, cada sabor pede um botão e quatro blocos; na 10, os vinte botões viram **um**, e as luzinhas passam a acender por sabor pedido.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js`):**
| Cena | Programa | O que a Tela do programa mostra |
|---|---|---|
| 2 | 4 blocos mostrar por sabor, sem bloco próprio | Abre a massa / Recheia com queijo / Frita / Quentinho! (e o mesmo com palmito) |
| 5 e 6 | **para pastelar** [os 4 blocos do queijo], sem chamar | (nada) |
| 7 | o mesmo, chamando **pastelar** três vezes | três pastéis de queijo iguais (12 linhas) |
| 8 a 11 | dentro de pastelar, criar texto com “Recheia com ” + **sabor**; depois, definir sabor · pastelar, para cada um | as 4 linhas com palmito, com goiabada, com vento |
| 12 e 13 | a última linha de dentro vira “Cuidado, está quente!” | todos os sabores mudam juntos; no fim, Recheia com ração |

Conta conferida: sem o bloco, 20 × 4 = 80; com o bloco, 1 para criar + 4 dentro + 20 × 2 = 45.

**Não pode aparecer na voz nem na tela (respostas):** o bloco saudar e “Olá, Ana”/“Olá, Leo” · o bloco parabens e os três aniversariantes · o bloco cumprimentar e a troca para “Boa tarde, ” · a receita de suco com a fruta (é uma pergunta do Básico 3; por isso o suco, que está no “Onde eu uso isso?”, ficou fora). Nenhum exemplo do vídeo troca nome de pessoa.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A feira acordando, lonas coloridas; vinte pastéis em fila, cada um com a bandeirinha do sabor; **UM BLOCO** com pastéis dentro das letras; subtítulo amarelo “VINTE SABORES. E AGORA?”; faixa “Prof. Welington Laignier” | parallax · track matte em BLOCO |
| 1 | Dia de feira!… um cachorrinho | T2 Problema | Personagem atuando | A avó puxa o pano e mostra a máquina (fechada, com vidro); a câmera corre pela fila até o último: o cachorrinho sentado, abanando o rabo | parallax · câmera pela fila |
| 2 | O Bruno montou… oitenta blocos! | T2 Erro | Tela viva | Quatro blocos do queijo, um por frase; depois, os mesmos quatro do palmito; a conta aparece na fala: 20 × 4 = 80; os blocos soterram o Bruno (de leve) | motion blur nos blocos |
| 3 | A máquina tinha vinte botões… o recheio | T5 Comparação | Personagem + adesivo | O painel com vinte botões; dois pastéis lado a lado, com as pilhas de blocos abertas; três linhas iguais recebem “igual”; a do recheio fica acesa | holofote na linha que muda |
| 4 | E se existisse… criar! | T17 Desafio | Personagem atuando | Os vinte botões tremem; um contorno tracejado de botão grande aparece no meio; “20 sabores · 1 botão?” | pullback (1/2) |
| 5 | Na gaveta Meus blocos… blocos dentro | T7 Tela viva → T5 | Editor redesenhado | Gaveta 🧩 Meus blocos; arrasta o bloco **para faça algo**; clica no nome e digita **pastelar**; encaixa os quatro blocos do queijo dentro; MEU BLOCO, ou FUNÇÃO | mask reveal em MEU BLOCO |
| 6 | Rodar! E… nada… pastelar | T2 → T5 Conceito | Personagem + tela | A Tela do programa vazia; a máquina dorme; na gaveta, brilha o bloco **pastelar**; ele encaixa no programa e a máquina acorda; CHAMAR | mask reveal em CHAMAR |
| 7 | Chamou uma vez… presa lá dentro | T2 Erro 2 (comédia) | Personagem atuando | Três chamadas, três pastéis de queijo iguais; os fregueses com plaquinha de palmito cruzam os braços; raio X do bloco: a palavra **queijo** com um cadeadinho | aproximar no bloco |
| 8 | A Lara tirou o queijo… na caixinha! | T12 Descoberta | Tela viva + objeto | A palavra queijo sai; entra o bloco redondo **sabor** (dentro de “criar texto com”); ao lado da máquina, uma caixinha com a placa **sabor**, ainda vazia | match cut palavra → caixinha (1/2) |
| 9 | Esse valor… Só o parâmetro muda | T5 Conceito-chave | Adesivo (respiro) | **PARÂMETRO** grande; depois, uma de cada vez: O BLOCO É O MESMO · SÓ O PARÂMETRO MUDA (2 s de respiro) | mask reveal em PARÂMETRO |
| 10 | Definir sabor… um só! | T8 Processo | Máquina + tela | A plaquinha da caixinha troca para palmito, o botão é apertado, sai o pastel; o mesmo com goiabada; os blocos definir e pastelar acendem em par; os vinte botões se juntam em um | **plano assinatura:** a câmera recua do botão até o painel inteiro, e os botões se fundem · pullback (2/2) |
| 11 | Aí, um menino pediu… passarinhos! | T2 Surpresa | Personagem atuando | A plaquinha diz **vento**; sai um pastel gordinho que flutua; todos acompanham com a cabeça; passarinhos passam ao lado | parallax · câmera subindo |
| 12 | A avó fez um pedido… mais curto! | T5 Conceito | Tela viva + balcão | Dentro do bloco, “Quentinho!” vira “Cuidado, está quente!”; **no mesmo instante**, as bandeirinhas de todos os pastéis do balcão mudam; REAPROVEITAR; pilha de 80 × pilha de 45 | mask reveal em REAPROVEITAR |
| 13 | Fim da fila… Missão cumprida! | T14 Vitória | Personagem feliz | O cachorrinho no balcão; a plaquinha troca para **ração**; o mesmo botão; o pastel esfria (fumacinha some); ele prova e o rabo gira como hélice; confete | aproximar no focinho |
| 14 | Onde eu uso isso?… só muda o nome! | T15 Onde eu uso | Adesivos do dia a dia | Dois adesivos grandes: o mesmo botão de coração embaixo de três posts inventados; a chamada, com a pergunta igual e uma plaquinha de nome tapada que troca | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 4”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o pastel de vento volta e passa pelo céu com o cachorrinho pulando embaixo, no chão | — |

**Contagem:** 16 cenas · 535 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** correr pela fila (1), afastar do painel (4), aproximar no bloco (7), recuar e fundir os botões (10, assinatura), subir com o pastel (11), aproximar no cachorrinho (13).
**Personagem em cena:** 1, 2, 3, 4, 5 (Bruno no computador), 6, 7, 8, 10, 11, 12, 13, 15 (13 de 16).
**Termos e onde são explicados:** programa (1) · meu bloco, função (5) · chamar (6) · variável (8) · parâmetro (9) · reaproveitar (12).
**Perguntas rápidas:** 1 → cenas 4 e 5 · 2 → cena 6 · 3 → cena 9 · 4 → cenas 9, 10 e 13 · 5 → cena 12.
**Legenda (trocas sugeridas):** `5: [["para faça algo", "“para faça algo”"]], 12: [["troquem o quentinho por cuidado, está quente!", "troquem “Quentinho!” por “Cuidado, está quente!”"]]`.

**Testes da metáfora:** o bloco é a máquina, sempre igual; o parâmetro é o que está escrito na plaquinha **sabor** no momento de apertar · chamar = apertar o botão · primeiro se define o sabor, depois se chama · vento e ração provam que o bloco aceita um valor que ninguém tinha previsto · “um lugar só” = dentro do bloco.

**Por que não repete outros mundos:** a loja de brinquedos (2º bimestre, M5) tem uma máquina com funil e entradas por tipo: aqui não há funil, e a máquina é um painel de botões com uma plaquinha. A cozinha do robô (2º bimestre, M1) é dentro de casa: aqui é feira ao ar livre.

**Cuidados de montagem:**
- **Vinte botões contados** (4 fileiras de 5). Só o de queijo e o de palmito têm nome nas cenas 2 e 3.
- Na 5, a palavra “queijo” já está dentro do bloco (é o que causa a cena 7); não destacar antes da 7.
- Na 6, a Tela do programa fica **vazia** até o bloco pastelar ser encaixado; o primeiro pastel só sai na 7.
- Na 7, três pastéis **idênticos**. Na 10, o de palmito e o de goiabada saem do **mesmo** botão.
- O parâmetro não aparece escrito antes da cena 9.
- Na 12, todos os sabores mudam **ao mesmo tempo**; se mudarem um por um, a imagem prova o contrário da fala.
- A comparação de 80 com 45 aparece só como duas pilhas, com o rótulo “sem o bloco” e “com o bloco”.

**Segurança:** a fritura acontece dentro da máquina fechada, com vidro; não há fogo, óleo nem panela à vista; quem tira o pastel é a avó, com luva; o cachorrinho espera esfriar.
**Peças 3D sugeridas (só objetos):** pastel, botão grande (`botaoVerde` já existe), caixinha com placa.

**Dúvidas (para o professor):**
1. A apostila diz que o bloco próprio “deixa o programa mais curto”. É verdade quando o bloco tem vários blocos dentro (no vídeo, 80 viram 45). No exemplo da própria apostila (saudar, com um bloco dentro e dois nomes), o programa fica até um pouco maior. Não muda nenhuma resposta.
2. O nome do bloco, “pastelar”, é inventado de propósito: mostra que o aluno escolhe o nome.
3. A receita de suco ficou fora porque responde a uma pergunta do Básico.

## O que mudou na montagem (31/12/2026)
- **Um lugar só para a feira:** dupla e computador à esquerda, máquina no meio, avó e balcão à direita, fila depois. Igual em todas as cenas.
- **Luzinhas (SABORES NA MESMA MÁQUINA):** acendem a partir da cena 7, uma por sabor **diferente**: três pastéis de queijo acendem uma luz só, e isso prova o erro. Palmito e goiabada = 3 (cena 10), vento = 4 (11), 19 na cena 12 (o dia andou), e a ração do cachorrinho é a **vigésima** (13).
- **Vinte botões contados** (4 × 5): só queijo e palmito têm nome. Quando o bloco é encaixado (6), o botão do meio ganha a plaquinha **pastelar**; é sempre ele que aperta, e é nele que os vinte se juntam (10).
- **Cachorrinho com o número do lugar ao lado:** 10 (cena 1), 9 (2), 8 (3), 7 (4), 6 (6), 5 (7), 4 (10), 3 (11), 2 (12), 1 (13). Quando a câmera está longe dele, ele aparece numa janelinha redonda.
- **Cenas 7, 10 e 11:** o programa já entra montado, o ▶ Rodar é clicado, e cada bloco acende quando a voz o diz. Assim o programa roda uma vez só, e a contagem de pastéis bate. No canto, “para pastelar …” aparece recolhido, como no editor. Na 13, os dois blocos entram com a voz, e só depois vem o Rodar.
- **Cena 2:** os 80 bloquinhos são contados (20 colunas de 4) e viram um monte de 80 em volta do Bruno.
- **Cena 4:** a janela do editor passa pelas quatro gavetas, e o bloco “fazer pastel” não tem.
- **Cena 5:** os quatro passos já estavam soltos no editor e são arrastados juntos para dentro do bloco.
- **Cena 6:** “(vazia)” na Tela do programa. A máquina só abre os olhos no encaixe do bloco pastelar.
- **Lara:** a estrela da camiseta passou para o peito do avental, que cobria a camiseta.
- **Cena 9:** o botão fica parado, e só o valor da caixinha troca (ícones, sem texto).
- **Cena 12:** cinco sabores na vitrine; as cinco etiquetas mudam no mesmo quadro. Pilhas exatas: 80 e 45 bloquinhos (1 + 4 + 20 × 2).
- **Cena 13:** a etiqueta que sai com o pastel já é “Cuidado, está quente!”. O vapor some antes de o cachorrinho provar.
- **Cena 14:** Lara e Bruno ao lado do primeiro cartão; a plaquinha de nome tem só estrelas.
- **Final:** o pastel de vento volta, o cachorrinho pula embaixo dele, e a avó olha.
- **Efeitos:** pullback 2/2 (4 e 10) · match cut 1/2 (8) · letra-janela 1 · glitch 0 · holofote 2 (3 e 7) · rastro no foguete (3). 3D: só `foguete`. Nenhum emoji do sistema.
- **Personagem em cena:** todas, menos a 9.
- **Cada quadro começa com o pincel zerado:** 32 tempos pedidos em ordem inversa, em página nova, saíram idênticos.
- **Legenda (trocas):** 5: “para faça algo” e “faça algo” entre aspas · 12: “Quentinho!” por “Cuidado, está quente!” (ponto dentro das aspas, igual ao balão).

### Depois do júri (31/12/2026, nota 7,5)
- **Etiquetas do canto neutras**, para não entregar antes da voz: RODAR (6), TRÊS PEDIDOS (7), TROCA DE RECHEIO (8), O VALOR QUE MUDA (9), NOVOS SABORES (10), MAIS UM PEDIDO (11), O PEDIDO DA AVÓ (12).
- **Abertura:** subtítulo “A PASTELARIA DOS VINTE SABORES”.
- **Tela do programa** à direita, no alto, nas cenas 7, 10, 11 e 13, com as quatro últimas linhas rolando. As linhas de todos os programas foram conferidas rodando no motor de `js/blocos.js` (12 linhas na 7; na 6, nenhuma).
- **Cartão do programa:** “criado” ao lado do bloco recolhido, um vão e, embaixo, “chamadas”.
- **Cena 12:** a janela tem ▶ Rodar e as cinco chamadas em miniatura. O texto acaba de ser digitado, o Rodar é clicado em “bloco”, os cinco pastéis são refeitos (estalo e vapor), e as cinco etiquetas mudam no mesmo quadro.
- **As luzinhas de 4 a 19:** no começo da 12, o sol anda, quinze sabores passam pelo balcão e quinze luzinhas acendem em onda. A tarde continua na 13.
- **A máquina dorme** da cena 1 até o encaixe da 6. Na 4, ela não fica mais coberta: a câmera abre espaço para a janela, e a avó não está em cena.
- **Cena 13:** a avó tira a bandeirinha (o palito não vai à boca), e o cachorrinho estica o pescoço, morde, mastiga e volta para o último pedaço. Avó sempre inteira no quadro.
- **Balões:** etiqueta do pastel menor, dentro do vidro; o balão da avó na 12 fica à direita dela, com o rabicho ao lado da cabeça.
- **Cogumelo** virou champignon bege, sem bolinhas. Plaquinhas dos botões com folga, e ícone e palavra nunca juntos.
- **Outros:** pilha de 45 desde a pausa · setinha presa ao bloco que arrasta · mão da Lara antes do painel · dupla inteira em MISSÃO CUMPRIDA · botão Missão 4 longe do cabelo · seis pastéis em volta do botão em “usar a mesma coisa de novo”.

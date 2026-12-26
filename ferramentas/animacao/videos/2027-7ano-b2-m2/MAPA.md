# 🗺️ Mapa do vídeo · 7º ano · 2º bimestre · Missão 2 · O caminho mais curto: a expedição dos rios!

**Mundo (uma frase):** uma expedição de canoa pelos rios da Amazônia, em que cada lugar é um vértice, cada rio é uma aresta com os seus minutos de remada, e o **sol descendo** é o relógio: só vê as tartaruguinhas quem achar a rota que cabe em quinze minutos.

**Personagens fixos da série (7º):** **Caio** (cabelo curto; escolhe pelo “parece mais rápido”) e **Duda** (cabelo longo; soma antes de remar). A **canoeira**, adulta e sem nome, rema com eles (ninguém vai sozinho para o rio; todos de colete). Arco do Caio: certeza → decepção (chegou tarde) → desconfiança → surpresa (dez minutos!) → aflição (árvore) → orgulho (“dessa vez, eu somei!”).
**Regra do jogo:** na cena 2, o **relógio do sol** aparece no canto com o limite de **15 minutos**; ao lado, 3 vagas tracejadas para os três caminhos. Cada caminho somado ocupa a sua vaga (20 ✗, 14 ✓, 10 ✓).

Texto conferido com a fonte (`fontes/informatica-7ano-2027-2bim.md`, Missão 2 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-2bim.js`, m2) em 26/12/2026. **Não entrega resposta:** lugares, pesos e totais são do vídeo; nenhum total repete o do bairro da apostila (9, 5 e 8). O método (listar, somar, escolher o menor) é dito como na apostila.

**Grafo do vídeo (5 vértices, 6 arestas, em minutos de canoa):** Trapiche–Praia 20 (Rio Comprido) · Trapiche–Vila 8 · Vila–Praia 6 · Trapiche–Lago 5 · Lago–Ilha 3 · Ilha–Praia 2 (igarapé). São só estes três caminhos: 20 · 8 + 6 = 14 · 5 + 3 + 2 = 10. Sem Ilha–Praia, sobram 20 e 14.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A canoa corta um rio dourado; o rio se divide em três e forma o grafo; **CAMINHO** com a água dentro das letras; subtítulo amarelo “VAI DAR TEMPO?”; faixa “Prof. Welington Laignier” | track matte em CAMINHO · parallax |
| 1 | Fim de tarde na Amazônia… as marcas das patinhas | T2 Problema | Personagem atuando | O Caio aponta o rio largo, todo confiante; a canoa faz curva, curva, curva; corte por íris: noite na areia, só pegadinhas; o Caio murcha, câmera no rosto | parallax · íris |
| 2 | Mas amanhã tem… mais rápido? | T2 Desafio | Personagem + relógio do sol | O relógio do sol nasce no canto: 15 min; as 3 vagas tracejadas dos caminhos | glow no 15 · som de tique |
| 3 | A Duda abriu o mapa… minutos de canoa | T5 Conceito | Mapa desenhado à mão → grafo | Lugares viram pontos (**VÉRTICE**), rios viram linhas (**ARESTA**), e em cada linha aparece uma plaquinha de madeira com “?” que vira o número (**PESO**) | match cut (1/2): mapa → grafo · mask reveal |
| 4 | Um caminho é… se chama rota | T4 Caminho | Grafo | Uma luz anda de vértice em vértice; os 3 caminhos piscam, um por vez, em 3 cores; a Duda põe a bandeirinha **ROTA** num deles | mask reveal em CAMINHO e ROTA |
| 5 | E como escolher?… menor total | T5 Etapas | Adesivo (3 placas de madeira) | 1 LISTAR · 2 SOMAR · 3 ESCOLHER O MENOR; no passo 2, as plaquinhas caem numa balança de cuias e viram um número só: **SOMA DOS PESOS** | split text nos 3 passos |
| 6 | Primeiro caminho… O nome já avisava! | T11 Número | Grafo + canoa | A canoa serpenteia pela aresta única; 20 min; o sol do relógio passa do limite ✗; placa coberta de cipó se revela: “RIO COMPRIDO” | glow no 20 · som de cipó caindo |
| 7 | Segundo caminho… apertadinho | T11 Número | Grafo + canoa | 8 + 6 = 14; o ponteiro para colado no 15 ✓ | split text na conta |
| 8 | Terceiro caminho… dez minutos! | T11 Número | Grafo + personagem | O Caio torce o nariz; 5 + 3 + 2; suspense antes do 10; o queixo dele cai, câmera no rosto | split text na conta · holofote no 10 |
| 9 | Que surpresa!… menos paradas | T13 Regra | Tela grande | As 3 vagas preenchidas lado a lado: 1 trecho = 20, 2 trechos = 14, 3 trechos = 10 🏆; regra: **MENOR SOMA DOS PESOS** | mask reveal na regra |
| 10 | No dia seguinte… não pode ser usada | T12 Alerta | Personagem atuando | Todos de colete no Trapiche; “crec!” ao longe; a câmera voa até o igarapé: o tronco atravessado; no grafo, ✗ na aresta Ilha–Praia: **INTERDITADA** | motion blur no voo · som de galho e de alerta |
| 11 | O Caio gelou… mudou | T9 Comparar | Grafo + personagem | A aresta apaga e a vaga do 10 sai do quadro; sobram 20 e 14; a bandeirinha ROTA pula para a Vila | holofote no 14 |
| 12 | E se fossem milhares de rios?… um por um | T5 Conceito | Grafo gigante | O grafo cresce até encher a tela; 1956, Edsger Dijkstra (desenho nosso, sem retrato real); uma onda de luz acha a rota sem acender todos os caminhos; **ALGORITMO** | pullback (1/2) · split text nos passos |
| 13 | Rema, rema, rema!… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Remadas no ritmo da fala; Vila, Praia; relógio 14, sobra 1; a areia cheia de tartaruguinhas; o Caio cochicha para uma delas; confete de folhas | motion blur na canoa · parallax · pullback (2/2) |
| 14 | Onde eu uso isso?… combustível | T15 Onde eu uso | Adesivos do dia a dia | 4 adesivos: mapa com rua bloqueada refazendo a rota; aplicativo de transporte; entregador; ônibus escolar | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 2”; Duda e Caio batem os remos; despedida do mundo: a última tartaruguinha entra no rio levando a bandeirinha ✓ | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (1, 8), seguir a canoa (6, 7, 8, 13), voar sobre a mata (10), afastar (12, 13). **Plano assinatura:** a câmera sobe do bico da canoa até o alto, e os rios viram o grafo (3).
**Personagem em cena:** 0 (pequeno), 1, 2, 3 (Duda), 4 (Duda), 6 (na canoa), 7 (na canoa), 8, 10, 11, 13, 15 (12 de 16).
**Termos e onde são explicados:** grafo, vértice, aresta e peso (3) · caminho e rota (4) · soma dos pesos (5) · caminho mais curto (9) · igarapé e interditada (10) · algoritmo (12) · aplicativo de mapa (14).
**Teste da metáfora:** o rio direto demora por ser **comprido e cheio de curvas**, não por causa da correnteza (com correnteza, a ida e a volta teriam pesos diferentes, e isso ensinaria errado). Nenhuma placa pode falar em correnteza. O desenho da aresta Trapiche–Praia deve ser visivelmente mais longo e curvo.
**Diferente dos outros vídeos de grafo:** no 7º M7, um carrinho soma ruas da cidade; no 9º M1, há uma corrida pelo bairro; no 9º M8, um corredor em reforma na planta-metrô. Aqui há um prazo (o sol), uma tentativa que deu errado de verdade e a rota que muda na hora da partida.

**Dúvidas (para o professor):**
1. A cena mostra filhotes de tartaruga entrando no rio ao pôr do sol. Na natureza, muitos saem do ninho à noite; em projetos de proteção, a soltura costuma ser de dia ou no fim da tarde. A voz não explica isso. Se quiser, troco “a última turma de tartaruguinhas” por “a última soltura de tartaruguinhas”.
2. Dijkstra criou o algoritmo em 1956 e só o publicou em 1959. A voz diz “criou”, como a apostila; está certo, e não mudei nada.

## O que mudou na montagem (26/12/2026)
- **Cena 0:** o fio de água sobe do rio, atrás da canoa, e desenha no céu o grafo dos cinco lugares.
- **Cena 1:** a voz diz “vai direto, sem parada” e a imagem, vista de cima, mostra curva atrás de curva (“direto?”). O sol cai junto e a íris abre a noite na praia.
- **Cena 2:** o relógio do sol nasce grande, corre de 0 a 15, passa do limite (✗) e vai para o canto. A placa do ninho diz só “AMANHÃ” (nada de “turma” na tela).
- **Cena 3 (plano assinatura):** o match cut virou uma transformação contínua no próprio mapa: o rolo abre, os lugares encolhem até virar pontos e os rios endireitam até virar linhas. O Rio Comprido continua cheio de curvas, porque é mesmo o mais comprido (o desenho tem proporção parecida com 20, 14 e 10).
- **Cena 4:** a bandeirinha ROTA pula pelos três caminhos e fica no do Caio, que é a escolha de ontem.
- **Cena 5:** os três passos usam um exemplo à parte (4 + 3 = 7; menor entre 13, 7 e 11), marcado como “exemplo”, para não adiantar os totais das cenas 6 a 8.
- **Cenas 6 a 8:** a canoa anda no mapa e o relógio do sol anda junto, minuto a minuto. A canoa encosta ao lado do lugar, sem tapar o desenho dele.
- **Cena 9:** cada minuto virou um bloquinho (20, 14 e 10), para a figura provar a soma; o troféu é 3D.
- **Cena 10:** o igarapé aparece com a Ilha de um lado e a Praia do outro; uma folhinha tenta passar e fica presa no tronco. Ninguém está perto da árvore.
- **Cena 11:** o Caio “congela” de verdade (azul, com gelo no cabelo). O lugar do caminho riscado vira “caminho fechado”.
- **Cena 12:** o grafo gigante é de verdade (1.196 vértices) e a onda de luz é o algoritmo de Dijkstra calculado: ela para quando chega à Praia e deixa muitos vértices sem olhar. O retrato é inventado (desenho nosso).
- **Cena 13:** as tartaruguinhas saem do ninho quando o sol encosta na água; o Caio senta na areia para cochichar com uma delas, sem pegar nela.
- **Cena 14:** os exemplos ficam numa tela comprida e a câmera desliza: mapa com rua fechada, transporte e entrega, ônibus escolar. O carro é 3D (peça que já existia). O entregador vai de bicicleta e capacete.
- **Final:** a bandeirinha ✓ fica fincada na areia, a última tartaruguinha nada livre para o rio, à esquerda, e a dupla bate as mãos à direita (em vez de bater os remos: remo na mão perto do rosto não combina com a comemoração).
- **Efeitos:** pullback 2/2 (cenas 12 e 13), match cut 0/2, letra-janela 1, glitch 0. **Peças 3D novas:** nenhuma.

### Rodada do júri (26/12/2026, nota 8,5 → consertos)
- **Conteúdo:** cena 9 diz “menos paradas NEM SEMPRE é o mais curto”; os passos 2 e 3 da cena 5 ficaram em cor neutra, com a etiqueta EXEMPLO; na cena 10, “Lago e Ilha” perde o ✓ quando a aresta é interditada; o grafo do cartão final inclui a Ilha.
- **Hora do dia:** a partida (cenas 10 e 11) agora tem o céu dourado do fim de tarde, porque faltam só 15 minutos para o pôr do sol.
- **Bandeira ROTA:** some quando a Duda risca a aresta e volta na Vila, em “Nova rota”.
- **Grafo:** a placa 20 saiu de cima do rio e a canoa não para mais no meio do caminho.
- **Cena 4:** Trapiche (com as canoas) e Praia aparecem de perto, à direita, na palavra.
- **Cena 7:** sem aproximação de câmera; o relógio cresce de leve e o holofote cai nele.
- **Cena 13:** tartaruguinhas com menos da metade do tamanho; ninguém cobre o rosto de ninguém em “eu somei!”.
- **Cena 14:** o carro e o entregador andam até a casa pelo caminho de 7 min; o ônibus tem uma segunda rota, mais comprida, tracejada.
- **Praia limpa:** só folhas e estrelinhas de luz, nada de papel nem de bandeira presa na tartaruga.

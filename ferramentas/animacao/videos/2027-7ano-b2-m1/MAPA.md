# 🗺️ Mapa do vídeo · 7º ano · 2º bimestre · Missão 1 · Grafos: a constelação do bairro!

**Mundo (uma frase):** na Noite das Estrelas da escola, um **planetário inflável** (tenda redonda) tem um projetor que só desenha o que o computador entende: cada **estrela** é um vértice, cada **linha da constelação** é uma aresta, e o bairro da Duda e do Caio precisa virar uma constelação no teto antes de a sessão começar.

**Personagens fixos da série (7º):** **Caio** (cabelo curto; o apressado que risca tudo e tropeça) e **Duda** (cabelo longo; a que pensa e confere). Arco do Caio: orgulhoso → confuso (só quatro estrelas) → confiante demais (macarrão) → curioso → apavorado (tropeço) → aliviado → orgulhoso de verdade.
**Regra do jogo:** na cena 4, o painel do projetor mostra **4 luzes apagadas** (espaços tracejados com ✓): VÉRTICE, ARESTA, PESO e GRAU. Cada uma acende na sua cena (4, 5, 7 e 8); com as quatro acesas e as ordens dadas, a constelação brilha na cena 13.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-2bim.md`, Missão 1 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-2bim.js`, m1) em 26/12/2026. **Não entrega resposta:** os lugares, os minutos e os graus são de um bairro inventado para o vídeo (Quadra, Sorveteria, Parque, Cinema), diferentes dos grafos da apostila e das atividades (bairro, escola, ônibus e rede da sala).

**Grafo do vídeo (4 vértices, 4 arestas):** Quadra–Sorveteria 2 · Sorveteria–Parque 3 · Quadra–Parque 6 · Sorveteria–Cinema 7 (minutos a pé). Graus: Sorveteria 3, Quadra 2, Parque 2, Cinema 1.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Pátio à noite, a tenda acende por dentro; estrelas voam para fora e se ligam; **GRAFOS** com o céu dentro das letras; subtítulo amarelo “CADÊ O BAIRRO?”; faixa “Prof. Welington Laignier” | track matte em GRAFOS · parallax |
| 1 | É a Noite das Estrelas… Cadê o bairro? | T2 Problema | Personagem atuando | Dentro da tenda, com colegas sentados; o Caio liga o projetor com pose de artista; quatro estrelas soltas no teto; silêncio; câmera fecha no rosto dele | parallax · som do projetor ligando |
| 2 | O Caio avisou: deixa comigo!… macarrão! | T2 Erro | Personagem atuando | Ele risca linhas de luz com um controle; laços, voltas, pontas soltas; por um segundo o céu vira um prato de macarrão com garfo | motion blur nos riscos · som de borracha esticando |
| 3 | A Duda riu… Parece uma constelação! | T3 Mergulho → T5 Conceito | Mergulho → tela grande | A câmera entra na lente do projetor; o bairro com casinhas vira só pontos e linhas; título **GRAFO** · “o que está ligado a quê” | match cut (1/2): bairro → pontos e linhas · mask reveal em GRAFO |
| 4 | No painel, quatro luzes… ou um computador | T5 Conceito | Painel + céu | Painel com as 4 luzes apagadas; a 1ª acende: **VÉRTICE (nó)**; as estrelas ganham nome e ícone; uma estrela troca de ícone: lugar → pessoa → computador | mask reveal em VÉRTICE · glow na estrela falada |
| 5 | Segunda luz: aresta… Adeus, macarrão! | T5 Conceito | Céu | Os riscos sem ponta em estrela caem do teto como fios de macarrão (o Caio se protege); três exemplos: rua, amizade, cabo; 2ª luz acende | mask reveal em ARESTA · som de “ploft” |
| 6 | E como contar isso ao computador?… quatro arestas | T5 Conceito | Céu + tabela | Tabela ARESTAS com 4 linhas, ao lado do céu; cada linha da tabela que aparece acende a linha certa no céu, na palavra; contador “4 vértices · 4 arestas” | split text na tabela · glow na ligação |
| 7 | Terceira luz: peso… sete | T11 Número | Céu + tabela | Uma aresta sobe numa balança e a balança dá de ombros; os números 2, 3, 6 e 7 pousam nas arestas e na coluna “minutos”; 3ª luz acende | mask reveal em PESO · glow no número |
| 8 | Quarta luz: grau… grau um | T5 Conceito | Céu | A Sorveteria cresce com um sorvete de estrelas; as 3 arestas que chegam a ela são contadas (1, 2, 3); Cinema: 1; 4ª luz acende | holofote na Sorveteria · mask reveal em GRAU |
| 9 | E dois vértices… entre eles | T5 Conceito | Céu | **VIZINHO**: a Quadra acena para a Sorveteria pela aresta; entre a Quadra e o Cinema, um tracejado cinza com “não há aresta” | glow · mask reveal em VIZINHO |
| 10 | De repente, o Caio tropeçou… ligado a quê | T12 Susto → descoberta | Personagem + céu | O Caio tropeça no fio; as estrelas escorregam e as linhas esticam sem soltar; **antes × depois** lado a lado com a mesma tabela ✓; “É O MESMO GRAFO!” | parallax · câmera treme · fecha no rosto do Caio |
| 11 | Foi isso que percebeu… Será que dá? | T4 Lugar (história) | Mapa antigo em camadas | As estrelas descem e viram um mapa em papel de Königsberg: rio, 2 margens, 2 ilhas e 7 pontes numeradas; Euler desenhado de peruca, sem retrato real; um bonequinho tenta o passeio e repete uma ponte ✗ | wipe na entrada · pullback (1/2) |
| 12 | Hoje, desenhamos… começo dos grafos | T5 Conceito | Mapa → grafo | Os 4 pedaços de terra encolhem até virar 4 pontos; as 7 pontes viram 7 linhas (dois pares dobrados); carimbo **NÃO DAVA!** | match cut (2/2): mapa → grafo |
| 13 | A Duda deu as ordens… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Três ordens numeradas = **ALGORITMO**; o Caio aperta o botão pisando longe do fio; a constelação do bairro inteira acende; aplausos e confete de estrelas | pullback (2/2) · split text nos passos |
| 14 | Onde eu uso isso?… arestas | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos: mapa do celular (esquinas e ruas); rede da sala (computadores, cabos, ondas de Wi-Fi até o roteador); linha de ônibus com paradas | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 1”; Duda e Caio batem as mãos; despedida do mundo: as estrelas do teto se ligam e escrevem ✓ | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (1, 10), mergulhar (3), deslizar de estrela em estrela (6, 7, 9), afastar (11, 13). **Plano assinatura:** o mergulho pela lente do projetor (3), que sai no céu de pontos e linhas.
**Personagem em cena:** 0 (pequeno), 1, 2, 3 (Duda), 4 (no painel), 5, 7 (na balança), 8 (pequeno, contando), 10, 13, 15 (11 de 16).
**Termos e onde são explicados:** planetário (1) · grafo (3) · vértice ou nó (4) · aresta (5) · tabela de arestas (6) · peso (7) · grau (8) · vizinho (9) · algoritmo (13) · aplicativo e Wi-Fi (14).
**Teste da metáfora:** estrela = ponto e linha da constelação = ligação escolhida, nunca enfeite (cena 5). Na cena 10, quando as linhas esticam, **os números dos pesos não mudam**: posição e comprimento no desenho não fazem parte do grafo.
**Cuidado de leitura:** na cena 6, “linha da tabela” e “linha do grafo” são coisas diferentes: a linha da tabela acende em amarelo e puxa um fio até a aresta dela no céu.
**Diferente dos outros vídeos de grafo:** nada de bairro visto de cima com carrinho (7º M7), corrida de caminhos (9º M1), caixa de correio (9º M4) nem metrô (9º M8). Aqui não há rota nem soma: isso é da Missão 2.

**Dúvidas (para o professor):**
1. A apostila diz que Euler provou que não dava para “atravessar cada ponte uma vez só”. O problema é atravessar **todas** as pontes, cada uma uma vez só; a voz já diz “todas”. Vale completar a frase na apostila.
2. O bairro do vídeo (Quadra, Sorveteria, Parque, Cinema) é inventado, com minutos de mentirinha, para não repetir os grafos das atividades.

## O que mudou na montagem (26/12/2026)
- **Cena 0:** as estrelas saem do teto da tenda, voam e se ligam ao lado do título GRAFOS.
- **Cena 1:** começa no pátio; os dois entram pela porta da tenda e o pano se abre em corte, mostrando o céu de dentro. O “plano” da dupla (o bairro em constelação) aparece num balão de pensamento antes de o projetor falhar, para o aluno saber o que era esperado.
- **Cena 2:** os cinco riscos nascem com o controle, na palavra; o que “acabava no nada” termina num “?”. O céu vira macarrão de verdade, com prato e garfo.
- **Cena 3:** o match cut virou uma transformação contínua: prédios encolhem até virar pontos e as ruas endireitam até virar linhas (nenhum corte).
- **Cenas 4 e 5:** o macarrão continua fraquinho no céu até o “Adeus, macarrão!”. Na cena 5, um risco sai da Sorveteria e acaba no nada (✗); parte do macarrão cai na cabeça do Caio.
- **Cena 6:** cada linha da tabela puxa um fio até a sua aresta, como o mapa pedia.
- **Cena 7:** quem anda pelas arestas é um Caio pequenino (são minutos **a pé**); o mesmo número muda de “2 km” para “2 min” e “R$ 2” quando a voz diz distância, tempo e preço. Só uma aresta sobe na balança, nunca uma criança.
- **Cena 8:** a Sorveteria ganha uma coroa (“o mais ligado”) e o Caio aparece com um sorvete.
- **Cena 10:** as estrelas escorregam para outro desenho com as **mesmas** quatro arestas e os **mesmos** pesos; a conferência é antes × depois, com a tabela no meio.
- **Cena 11:** o passeio cruza **seis** pontes, cada uma uma vez só, e sobra a 5 com “?”. É o máximo possível sem repetir ponte. Trocado o “repete uma ponte ✗”, porque a resposta (“não dava”) só vem na cena 12. O pensamento de Euler é uma frase, e não um grafo desenhado, porque a voz diz que é **hoje** que desenhamos assim.
- **Cena 12:** o “pullback 1/2” saiu: o mapa inteiro já está na tela e se transforma ali mesmo. Fica 1 pullback no vídeo (cena 13) e 0 match cut.
- **Cena 13:** as ordens aparecem como ensaio tracejado e só acendem de verdade quando o botão é apertado. O fio agora está preso no chão com fita (segurança).
- **Cena 14:** os três exemplos ficam numa tela comprida e a câmera desliza de um para o outro. 3D só em objetos: monitor, notebook e celular (peças que já existiam).
- **Final:** as estrelas do teto se ligam e escrevem um ✓ à esquerda; a dupla bate as mãos à direita.
- **Etiquetas:** as cenas 4, 5, 7 e 8 usam “1ª LUZ” a “4ª LUZ” (a regra do jogo); o nome do conceito só aparece quando a voz diz.
- **Depois do júri (26/12):** aproximação forte na aresta em “peso” (107–112 s) e na Sorveteria em “grau três” (132–136 s); no tropeço, o grafo subiu e o nome “Parque” dá a volta por fora da estrela; nas pontes, rastro laranja do caminho, boneco maior e, no fim, o tracejado até a ponte 5 com ✗ na ponte já usada; “MISSÃO CUMPRIDA!” ao lado do bairro aceso; a placa da parada fica na frente do ônibus; pose final com pulos, confete e estrelas cadentes.

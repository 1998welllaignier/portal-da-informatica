# 🗺️ Mapa do vídeo · 7º ano · 2º bimestre · Missão 8 · Labirintos: o jardim que dá risada!

**Mundo (uma frase):** um **labirinto de plantas que tem senso de humor**: numa fazenda, ao entardecer, os arbustos podados em forma de bicho (elefante, coelho, pavão, gato, girafa) viram a cabeça, cochicham e dão risada de quem anda sem plano; visto do alto, o jardim inteiro é um grafo.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; mochila) e **Caio** (cabelo curto; saquinho de pipoca). Arco do Caio: convencido → perdido → arrepiado → curioso → cansado (volta ao elefante) → desolado (pipoca) → com plano → feliz, rindo junto com o jardim.
**Regra do jogo:** na cena 3, a Duda tira da mochila três plaquinhas viradas, numeradas **1, 2 e 3** (as estratégias), que ficam penduradas no alto da tela. Cada uma vira na sua cena: ✋ **MÃO NA PAREDE** (7), 🧵 **MARCAR O CAMINHO** (9), 🔙 **TENTAR E VOLTAR** (10). Ao lado, um contador de risadas do jardim (2, 7 e 13).

Texto conferido com a fonte (`fontes/informatica-7ano-2027-2bim.md`, Missão 8 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-2bim.js`, m8) em 27/12/2026. **Não entrega resposta:** o desenho do labirinto é outro, e os passos do Turbo não são lidos em lista.

**O labirinto do vídeo (desenhar uma vez e usar em todas as cenas; 9 vértices, 9 arestas):**
| Vértice | Bicho ou marco | Grau | Ligado a |
|---|---|---|---|
| Entrada | porteira | 1 | Elefante |
| Cruzamento A | elefante | 3 | Entrada, coelho (C), canteiro (B) |
| Cruzamento B | canteiro de flores | 3 | elefante (A), coelho (C), pavão |
| Cruzamento C | coelho | 3 | elefante (A), canteiro (B), fonte (D) |
| Cruzamento D | fonte | 4 | coelho (C), gato, girafa, Saída |
| Beco 1 | pavão | 1 | canteiro (B) |
| Beco 2 | gato dormindo | 1 | fonte |
| Beco 3 | girafa | 1 | fonte |
| Saída | arco com luz | 1 | fonte |

A **ilha** da cena 8 é o arbusto cercado pelos corredores A–B, B–C e C–A: quem encosta a mão nela dá a volta e retorna ao elefante. Todas as outras paredes estão ligadas entre si.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A porteira range; os arbustos viram a cabeça para nós; **LABIRINTOS** com os corredores de folhas dentro das letras; subtítulo amarelo “POR ONDE É A SAÍDA?”; faixa “Prof. Welington Laignier” | track matte em LABIRINTOS · parallax |
| 1 | Na fazenda… cinco minutos! | T2 Gancho | Personagem atuando | O Caio na porteira, de peito estufado; as paredes de folhas sobem atrás dele, bem maiores do que ele pensava; a Duda desconfia | parallax · mask reveal em LABIRINTO |
| 2 | Esquerda, direita… rindo da gente! | T2 Tentativa errada | Personagem atuando | O Caio dobra esquinas; elefante, elefante, elefante (contador 1, 2, 3); na terceira, a tromba tapa a risada; câmera no rosto arrepiado | motion blur nas curvas |
| 3 | A Duda respondeu… grafo escondido | T5 Conceito | Personagem atuando | As três plaquinhas saem da mochila; ESTRATÉGIA; no segredo, os arbustos param para escutar, e linhas de luz piscam no chão por um instante | mask reveal em ESTRATÉGIA |
| 4 | Vamos olhar do alto?… vértice de fim | T3 Mudar de escala → T5 | Vista de cima → grafo | **Plano assinatura:** a câmera sobe acima das folhas; cada marco vira um ponto, e cada corredor, uma linha; COMEÇO na porteira, FIM no arco | pullback (1/2) · match cut (1/2): jardim → grafo |
| 5 | Cruzamento é o lugar… grau quatro! | T5 + T11 Número | Vista de cima | A fonte (cruzamento D) no centro; as quatro linhas acendem e são contadas: 1, 2, 3, 4; plaquinha GRAU 4 | mask reveal em CRUZAMENTO · glow na linha contada |
| 6 | E o beco sem saída?… dormindo! | T5 Conceito | Chão do jardim + mini grafo | O corredor acaba num gato de folhas, roncando; no mini grafo, um ponto com uma linha só: GRAU 1; a dupla sai na ponta dos pés | mask reveal em BECO SEM SAÍDA · som baixinho |
| 7 | Primeira estratégia… o elefante! | T8 Tentativa | Personagem atuando | A plaquinha 1 vira; a mão desliza nas folhas; coelho, flores… elefante; segunda risada do jardim | som de folhas · câmera acompanha a mão |
| 8 | O que aconteceu?… umas às outras | T5 Conceito | Vista de cima | A ilha pinta de laranja, e as pegadas do Caio dão a volta nela; ao lado, um labirinto pequeno com todas as paredes ligadas, em que a mão chega à saída ✓ | holofote na ilha |
| 9 | Segunda estratégia… ninguém belisca | T8 Tentativa → solução | Personagem atuando | A plaquinha 2 vira; trilha de pipoca; os passarinhos vêm atrás, em fila, de barriga cheia; entram as pedrinhas, e um passarinho tenta e desiste | textoNaFala · som de passarinho |
| 10 | Terceira estratégia… Nada disso! | T8 Processo | Vista de cima | A plaquinha 3 vira; um pontinho de luz segue uma linha, bate no beco, volta ao cruzamento e pega outra | glow no corredor da vez |
| 11 | Na programação… e jogos | T6 Termo em inglês | Placa do termo | **RETROCESSO** = *backtracking*; *back* (de volta) + *track* (trilha); no monitor, o computador resolve um labirinto, um quebra-cabeça e um jogo | mask reveal em RETROCESSO |
| 12 | Agora, com um plano!… para testar | T8 Aventura | Personagem + mini grafo | Na fonte: esquerda, gato; volta com pedrinha; meio, girafa que abaixa o pescoço; volta com pedrinha; o mini grafo risca cada beco; sobra um corredor brilhando | pedrinha com som · câmera vai e volta |
| 13 | E, no fim desse corredor… Missão cumprida! | T14 Vitória (ecoa a 2) | Personagem feliz | O arco de luz; o Caio pula; ele acena, o elefante acena com a tromba; o jardim inteiro ri, e ele também; confete de pétalas | pullback (2/2) · confete |
| 14 | Onde eu uso isso?… visitantes | T15 Onde eu uso | Adesivos do dia a dia | Jogo com inimigos andando até o herói; robô aspirador desviando da cadeira; labirinto de plantas de um parque | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 8”; a dupla bate as mãos; **despedida do mundo:** os arbustos fazem uma “ola” e se sacodem de rir | — |

**Contagem:** 16 cenas · 531 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** correr pelas curvas (2), subir (4), descer ao chão (6), acompanhar a mão (7), ir e voltar (12), afastar (13).
**Personagem em cena:** 1, 2, 3, 6, 7, 8 (pequeno), 9, 12, 13, 15 e, pequeno no mini grafo, 4 e 5 (12 de 16).
**Termos e onde são explicados:** labirinto (1) · estratégia (3) · grafo, vértice e aresta (4) · cruzamento e grau (5) · beco sem saída (6) · mão na parede (7 e 8) · marcar o caminho (9) · tentar e voltar (10) · retrocesso, *backtracking* (11).
**Perguntas rápidas:** 1 → cena 3 · 2 → cena 6 · 3 → cena 10 (“Desistir do labirinto? Nada disso!”) · 4 → cena 11 · 5 → cena 4.
**Testes da metáfora:** o jardim ri, mas **não muda de lugar**: se os corredores mudassem, marcar o caminho não adiantaria. O Caio falha com a mão na parede porque começa **no meio**, numa ilha, e a voz diz quando a estratégia funciona. No beco, um corredor só: grau um. No cruzamento, quem chega por um corredor ainda tem dois ou mais para escolher: por isso o grau é três ou mais.
**Diferente dos outros vídeos:** nada de mapa de ruas (7º M7), de rios (M2) nem de constelação (M1): o grafo nasce de um lugar em que se anda por dentro. Fim de tarde claro, sem lanterna, e as linhas no chão são verdes, não estrelas.
**Legenda (trocas):** nenhuma.

**Dúvidas (para o professor):**
1. A apostila diz que a mão na parede funciona quando “todas as paredes estão ligadas umas às outras”. É a explicação comum e está certa como ideia; ao pé da letra, a abertura da entrada e a da saída podem separar o muro de fora em duas partes, e a estratégia continua funcionando. A voz repete a apostila.
2. A apostila apresenta as estratégias na ordem mão na parede, tentar e voltar, marcar o caminho. No vídeo, marcar vem antes de tentar e voltar, porque a vitória usa as duas juntas.
3. Entrada e saída também podem ter um corredor só. A voz não diz que todo vértice de grau um é beco; no desenho, elas ficam com a placa COMEÇO e FIM, para não confundir.
4. A pipoca comida pelos passarinhos lembra a história de João e Maria: é uma brincadeira conhecida, sem citar o nome.

## O que mudou na montagem (29/12/2026)
- **O labirinto é uma tabela só** (`V` = 9 vértices, `AR` = 9 arestas), e dela saem o jardim visto de cima, o grafo e o mini grafo. Graus conferidos por programa: entrada 1, elefante 3, canteiro 3, coelho 3, fonte 4, pavão 1, gato 1, girafa 1, saída 1.
- **Elefante, coelho e canteiro nascem nos cantos da própria ilha.** Assim, quem anda com a mão nela (cena 7) passa por coelho, flores e elefante, na ordem do mapa, e a vista de cima (cena 8) mostra por quê. Vista do chão = olhar para o alto do mapa: esquerda é esquerda.
- **Cena 6:** no fundo do beco há um arbusto comum; na palavra “gato”, ele ganha orelhas, bigodes e “Z”: é o gato, dormindo. O gato dorme em todas as cenas (na risada, sorri sem acordar).
- **Cena 7:** a mão faz cócegas no coelho, que ri. Quando dá no elefante, sai a plaquinha “4ª vez”, continuando a contagem da cena 2.
- **Cena 8:** o labirinto pequeno tem 7 × 5 casas; o caminho da mão é calculado (mão na parede da esquerda), com um beco no meio, e chega à saída. A cor corre de parede em parede para provar que estão todas ligadas; a entrada e a saída são vãos abertos (ver a dúvida 1).
- **Cena 9:** o Caio joga a pipoca com a mão livre. A Duda **troca** mesmo: entrega as pedrinhas e fica com o saquinho vazio. O primeiro passarinho bica a pedrinha, fica tonto e desiste.
- **Cena 10:** o pontinho de luz sai do elefante, bate no pavão, volta ao canteiro (o último cruzamento) e pega o outro corredor. O gato e a girafa ficam para a cena 12, para não adiantar a resposta.
- **Cena 11:** a plaquinha 3 desce e fica em cima de RETROCESSO: é a mesma ideia com outro nome. Três monitores mostram o computador tentando e voltando; cada um vira labirinto, quebra-cabeça (a peça que não encaixa volta) e jogo (jogo da velha) na palavra.
- **Cena 13:** começa no último corredor, com a luz vindo da direita. No fim, o gato dorme em cima da placa SAÍDA.
- **Cena 14:** os inimigos são bolotas de chifrinho, desenho nosso, sem lembrar jogo conhecido.
- **Contador de risadas:** saiu; as plaquinhas “1ª vez… 4ª vez” já contam, e o alto da tela é das três estratégias.
- **As três plaquinhas** ficam no alto da cena 3 à 13 e só viram na delas (7, 9 e 10).
- **Efeitos:** pullback 2/2 (cenas 4 e 13) · match cut 0/2 (na 4, cada corredor se estica e vira linha, uma transformação contínua) · letra-janela 1 · glitch 0. **Peças 3D:** nenhuma; tudo em 2D, no mesmo traço.
- **Personagem em cena:** 1 a 3, 6, 7, 9 a 15, e em pino no mapa na 4, 5 e 8.

### Depois do júri (30/12/2026, nota 8,2)
- **Labirinto pequeno (cenas 8, 11 e 14):** sem a barra na entrada e na saída; são vãos abertos de verdade.
- **Cena 12:** o Caio entra no corredor encolhendo, chega ao bicho e volta crescendo, na esquerda e no meio. O gato é um arbusto comum até a palavra “gato”. As pedrinhas do meio têm o mesmo espaço das da esquerda. No mini grafo, a carinha do gato, da girafa e o arco da saída entram na hora de cada um.
- **Etiquetas de cena que adiantavam a resposta:** cena 8 “O QUE HOUVE?”, cena 11 “PROGRAMAÇÃO” (“NA PROGRAMAÇÃO” encostaria na plaquinha 1) e cena 13 “QUASE LÁ!” até a palavra “saída”.
- **Plaquinhas:** ao virar, ficam mais altas e um pouco menores (1 e 2); a 3 vira no gramado vazio da direita, sem tapar nenhum bicho. Descem primeiro e depois andam, para não passar em cima das vizinhas. Na cena 3, a Duda puxa o maço de dentro da mochila.
- **Cena 0:** título mais longe da borda, linhas mais juntas e coelho mais baixo. **Cena 2:** duas varridas a menos e o balão em cima do Caio. **Cena 5:** os corredores já voltam cor de areia, e CRUZAMENTO entra quando a câmera chegou.
- **Cena 7:** a mão do Caio termina na orelha do elefante. **Cena 11:** o monitor usa outro labirinto, com um beco comprido: o ponto bate, volta e acha a saída. **Cena 13:** o saquinho de pedrinhas segue com ele até o fim, e a Duda acena longe do coelho. **Cena 14:** o herói anda e pega moedas em “labirinto” e “aventura”.

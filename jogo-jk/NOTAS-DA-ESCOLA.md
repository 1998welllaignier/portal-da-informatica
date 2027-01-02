# Cores e móveis para a escola do jogo

Anotado das fotos que o professor mostrou. As fotos não ficam aqui. Nada de pessoas, nomes, câmeras, rede ou chaves.
A planta só entra no jogo depois do sim do professor.

| Onde | Cor no jogo |
|---|---|
| Parede | creme `#f6ebce` |
| Barra de baixo (corredor, pátio, pé dos pilares) | verde-petróleo `#1d7f8a` |
| Duas faixas acima da barra | amarela `#f2c04a` embaixo, azul `#2a4f9c` em cima |
| Cortinas | azul forte `#2459c4`, a mesma em todas as salas (dito pelo professor) |
| Portas e batentes | verde bem escuro `#0f6368`, com visor comprido |
| Placa da sala | verde e branca, acima da porta |
| Piso de dentro | branco, peças grandes |
| Piso de fora | bloquinho bege `#dccbb0`, em zigue-zague |
| Canteiros | mureta verde-petróleo, pedrinha branca, grama |
| Bancos e caramanchão | madeira `#8a5636` |
| Quiosque | telha vermelha `#e2694f` |
| Piso da quadra | área de jogo amarelo-ouro, faixa de fora verde-água bem clara, linhas brancas grossas |
| Em volta da quadra | mureta baixa creme, tela de losango com tubo verde, pilares e treliças verde-petróleo, telha clara no alto |

**Sala de Informática:** por dentro, parede toda creme, sem faixas. Baias brancas com divisórias e borda preta. Monitor, torre e teclado pretos,
tapetinho de mouse vermelho, cadeira azul de pés pretos. Quadro branco, cortina azul, teto branco com luzes compridas.

**Salas de aula:** carteira azul de plástico com apoio de escrever do lado, pés pretos e gradinha embaixo para o material. Quadro branco.

**Recreio:** pilares, mesas compridas, bebedouro de metal e lixeiras coloridas.

**Pórtico:** verde, com o nome da escola. Árvore com bancos de madeira em volta.

**Para o professor ler depois:** as falas da Diretora Geane e da Secretária Railena (em `missoes.js`) foram inventadas para a amostra.

## Ar-condicionado (o professor contou)
- Sempre na parede que tem janela, virado para fora; nunca na parede do corredor.
- Salas de aula: 2 aparelhos de 24.000 BTUs na mesma parede, distribuídos como na Sala de Informática.
- Secretaria (parte principal) e Sala dos professores: 1 de 24.000 BTUs.
- Sala 12: duas janelas altas, mais largas que altas, sem cortina, viradas para o corredor do lado da quadra (mesma parede das portas da sala dos professores e da secretaria). É a única sala com janela para o corredor. Os ares seguem a regra (fora da parede do corredor): 2 de 24.000 BTUs na parede que divide com a sala dos professores (o professor confirmou).
- Diretoria e Coordenação: 1 de 12.000 BTUs (desenhar menor).
- Laboratório de ciências: 1 aparelho, 2 janelas na parede, bancadas de mármore com torneiras. Foto só no começo das aulas.

## Tamanhos (1 unidade = 1 metro, conferido com o projeto de arquitetura)
- Salas: medidas de dentro batem com o projeto (Salas 01 a 06: 6,40 × 7,00 m; 11: 7,09 × 7,00; 12: 6,85 × 7,00; secretaria: 6,85 × 4,00). Andar de cima a 3,10 m do chão; paredes de 15 cm.
- Pessoas: aluno 1,55 m; adultos de 1,70 a 1,77 m. Portas abertas com 1,05 m (no projeto, 0,96 m), só para o caminho automático passar com folga.
- Móveis: mesa de escritório 1,20 × 0,60; mesa do professor 1,20 × 0,60; cadeira 0,46; arquivo 0,47 × 0,58 × 1,33; ar de 24.000 BTUs com 1,08 de largura.
- Banheiros (projeto, iguais nos dois andares): 3 vasos com porta **cinza** e 3 pias de mármore cinza, **suspensas** (presas na parede, sem nada embaixo), com espelho (**não há mictórios**: foram retirados; não desenhar); ao lado, um banheiro acessível com porta própria para o corredor.

## Piso de fora (dito pelo professor, com foto)
- Pátio da entrada e toda a parte externa onde não há jardim: bloquinhos de concreto **cinza**, encaixados em zigue-zague (uns 25 × 12 cm). No código: `bloquete: 1` no piso.

## Peças ditas pelo professor (prontas em js/pecas-lab.js, à espera das salas)
- Pias dos banheiros e do laboratório: bancada de granito **cinza andorinha** (cinza claro com pontinhos escuros). `bancadaMarmore`, com `cor`, `pias` e `torneiras`.
- Baia de 6 lugares (`ilhaMdf`), na **biblioteca** e no **laboratório**: só o tampo é de madeira; divisórias e pés são pretos. Sempre em grupos de 6.
- Auditório: cadeiras azuis almofadadas, sem braço (`plateia`, `cadeiraAlm`).
- Coordenação: mesas com impressora, uma branca e uma preta (`mesaImp`).

## Salas montadas pelo professor (planta-salas.js)
- Diretoria, coordenação, auditório (72 cadeiras: 8 filas de 9) e laboratório vieram da página "Monte a sala da JK", marcadas por ele como prontas.
- Escada da frente: vidro só na frente; do lado é só parede, nos dois andares.
- Biblioteca: prateleiras de aço baixas (3 tábuas) e altas (6), em azul, vermelho ou cinza, de largura variada (`prateleiraAco`).
- Sala AEE: amarelinha de tapete colorida (`amarelinha`) e mesa com cadeira azul de pés brancos (`conjuntoAzul`).

## Entrada (foto do professor)
- Placa de inauguração: inclinada, em dois pés verdes, perto da janela da Sala de Informática. No jogo, sem texto legível, nomes nem brasão.
- Grade verde no chão, de fora a fora, rente à parede da frente: por ela escorre a água da chuva.
- Bandeiras: à direita da placa de inauguração, sem tampar a placa. Bicicletário verde (`bicicletario`) pronto: o professor escolhe o lugar no pátio.
- Montados pelo professor e já no jogo: Sala AEE, biblioteca (5 estantes cinza, 2 mesas de madeira com 6 lugares cada), pátio (3 bancos e bicicletário verde junto da grade) e banheiros (um modelo de cada, repetido nos dois andares).

## Em volta da escola (feito pelas fotos da rua e pela vista de cima)
- Dados em `planta-rua.js`, peças em `js/pecas-rua.js`. Canteiros, calçadas e ruas podem ter qualquer formato (formas `leito` e `piso`).
- **Atrás do prédio**: corredor de cimento com a grade verde no chão, caixa de ripas dos ares-condicionados, muro, caixa-d'água em torre e estacionamento de bloquinhos (muro antigo do vizinho, casinha de zinco no fundo). Lateral do prédio com grade verde.
- **Pracinha**: árvore grande na entrada, pérgula com flores, floreiras em zigue-zague, canteiros de guia branca, coreto de oito lados com telha, parquinho em gramado com duas torres, palmeiras (as do coreto caiadas), dracena, postes de globo, postes altos de dois braços, lixeirinhas, bancos de ripa, piso tátil.
- **Mural**: desenho nosso (lápis, livros e formas), sem rosto de ninguém.
- **De propósito, sem**: nome de rua e de loja, placa de carro, caixas de energia, câmeras e cadeados. O portão da rua é um desenho simples, sempre fechado.
- O aluno não atravessa a guia: a rua é só para olhar.
- **Corredor da cozinha** (planta do projeto): 1,51 m de largura, entre a cozinha e o banheiro feminino, com porta nas duas pontas; é por ele que se chega atrás do prédio.
- **Esquina**: farmácia de três andares (térreo e sobrado vermelhos, último andar branco com varanda), loja de toldo vermelho e a rua que segue em frente.
- **Do outro lado da rua lateral**, antes da farmácia: loja de fachada preta (moda) na esquina e, ao lado, prédio amarelo de três andares com escritório e lotérica no térreo.
- Entre o pátio e a lateral do prédio há **cerca** na esquina: não se passa por ali, só pelo corredor da cozinha.
- **Arandelas** brancas redondas, em fila, nos muros de trás e do estacionamento.
- **Estacionamento por dentro** (foto do professor): paredão do vizinho com reboco velho embaixo e tijolo em cima, vagas pintadas de amarelo claro, matinho no pé do muro, quadriciclo; em frente ao portão, uma casa preta de telhado em bico. Arandelas só no muro da escola.
- O portão do estacionamento fica **entreaberto** (só no desenho: o aluno não sai por ali).
- **Fundo do estacionamento** (fotos e descrição do professor): casinha da bomba de incêndio com grade verde e telhadinho de chapa, quase encostada na despensa (mais perto dela do que da caixa d'água); no canto, junto do muro do vizinho, a despensa, com telha Brasilit e porta verde de ferro. O muro do fundo é liso, sem janela: do outro lado é o vizinho.
- Entre o corredor de trás e o estacionamento há um **portãozinho verde de duas folhas**, no estilo do portão da garagem, ao lado da caixa d'água. No jogo fica aberto.
- O corredor de trás segue por **trás da quadra** até o muro do outro lado (o professor está descrevendo essa parte; o resto ainda é provisório).
- **Atrás da cozinha** (planta do projeto, pedido do professor): porta da salinha ao lado da cozinha para o corredor de trás (.86 m) e quartinho do gás com porta de correr, sempre fechada no jogo.
- Ainda atrás da cozinha (desenho e descrição do professor): **pia de inox** simples apoiada em duas muretinhas de cimento, depois da porta da salinha, **telhadinho** com estrutura de ferro preto (metalon) sobre a porta e a janela dela, e uma **mureta** que sai do muro e vai estreitando o corredor.
- No fim, atrás da quadra, um poste com uma caixa simples, desenhados de forma genérica.
- **Corredor da quadra** (desenho do professor): entre a parede da cozinha e a tela da quadra, liga o pátio do recreio à parte de trás; portão verde de chapa, sem grade, do lado de trás. A grade da quadra segue reta nessa linha até a frente; entre ela e o pátio, chão de bloquinho com a grelha verde para escoar a água.
- As **pilastras do telhado da quadra** ficam embutidas na linha da grade (não no corredor); o telhado termina nelas, com um beiral curto em cima da grelha.
- Em volta de **toda a quadra**, o fechamento é **tela de arame verde em losangos** (alambrado), e não grade de barras.
- **Ao redor da escola**, a cerca é de **painel de arame verde**: fios em pé bem juntos, fios deitados e dobras em V em cima, no meio e embaixo, com postes quadrados verdes.
- A tela da quadra **vai até o telhado**, para a bola não sair por cima.

## Missões no jogo (fase 2)
- Marca brilhante no lugar de cada missão que ainda não começou (mundo, mapinha e mapa grande: botão 🗺️, tecla M ou toque no mapinha). O aluno escolhe a ordem; pontos e estrelas ficam guardados no aparelho.
- Tela "Missão cumprida!" (pontos, estrelas e selo) e "Quase lá!" (dica e tentar de novo, sem perder nada).
- Quadra: "Pênalti do se… então" (`js/penalti.js`), apostila do 6º ano, 2º bimestre, missão 4. Meta: 5 gols em 8 chutes. A lógica decide o gol; a barra só dá pontos a mais.
- Missão nova: acrescentar em `missoes.js` (campo `lista` e a ficha da missão).
- Luz (`js/luz.js`, ajuste "Luz"): "Dia de sol" é o padrão (o professor pediu dia alegre, nada nublado); "Fim de tarde" é opção; "Sem sombras" é a mais rápida, e o jogo troca sozinho para ela em aparelho lento. A sombra do prédio é calculada uma vez só.
- Efeitos pedidos pelo professor (todos aprovados): textura em grama, madeira e parede; árvores balançando e folhinhas; fio de luz em volta do aluno; risquinhos de velocidade; postes e arandelas acesos no fim de tarde. "Menos movimento" desliga vento, folhas, poeira e riscos.

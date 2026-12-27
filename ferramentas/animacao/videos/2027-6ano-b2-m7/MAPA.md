# 🗺️ Mapa do vídeo · 6º ano · 2º bimestre · Missão 7 (extra) · Caça ao erro: o cuco que ficou maluco!

**Mundo (uma frase):** dentro da **torre do relógio da praça**, entre engrenagens gigantes, o show do cuco obedece a **cinco plaquinhas presas na parede**, e é nelas, passo a passo, que a dupla caça os erros antes das três horas.

Personagens fixos da série (6º): **Bruno** (cabelo preto cacheado e curto, camiseta azul; programou o cuco, muda tudo na pressa) e **Lara** (cabelo comprido, camiseta roxa com estrela; ensina o método). Terceiro personagem: o **cuco** (passarinho de madeira, orgulhoso, que sofre com cada bug). Arco do Bruno: orgulhoso → assustado → consolado → apressado → desanimado → decidido → vitorioso. Arco da Lara: atenta → acolhedora → professora → investigadora → feliz.
História: problema (o ensaio desastroso) → tentativa (mudar tudo de uma vez) → piora → descoberta (testar, comparar, achar, corrigir) → segundo bug → vitória (o show das três).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-2bim.md`, Missão 7 inteira) e com as atividades (`m7`) em 27/12/2026. **Não entrega** as atividades: o show do cuco é um algoritmo novo; nenhum labirinto, lavar as mãos nem copo de suco aparece.
**Regra do jogo:** na cena 2, as **cinco plaquinhas** e, ao lado, um **relógio marcando a hora que falta**. As plaquinhas nunca saem da parede: a que está sendo executada acende; a errada treme; a corrigida ganha ✓. O quadro “ESPERADO × ACONTECEU” entra na cena 8.

**As plaquinhas (para a tela não errar):**
| | Começo (2 bugs) | Depois da cena 9 | Depois da cena 11 (certo) |
|---|---|---|---|
| 1 | abrir a portinha | abrir a portinha | abrir a portinha |
| 2 | sair o cuco | sair o cuco | sair o cuco |
| 3 | repita **10** vezes: cantar | repita 3 vezes: cantar ✓ | repita 3 vezes: cantar |
| 4 | **fechar a portinha** | **fechar a portinha** | entrar o cuco ✓ |
| 5 | **entrar o cuco** | **entrar o cuco** | fechar a portinha ✓ |

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A praça enfeitada, a torre no meio; o cuco sai girando, de olhos trocados; **ERRO** com engrenagens dentro das letras; subtítulo amarelo “O CUCO QUE FICOU MALUCO!”; faixa “Prof. Welington Laignier” | parallax · track matte em ERRO |
| 1 | Dia de festa na praça!… uma hora! | T2 Problema | Personagem atuando | Primeiro, o show imaginado, num balão (3 cantos); depois, o ensaio: contador até 10, a portinha fecha, toc, estrelinhas em volta do cuco; o relógio marca 2 horas | parallax · som de cuco e de batida |
| 2 | A Lara e o Bruno subiram na torre… Você já viu? | Regra do jogo + T4 | Cenário em camadas | **Plano assinatura:** a câmera entra pelo mostrador e passa entre as engrenagens até a parede das cinco plaquinhas, que acendem na fala; etiqueta ALGORITMO | motion blur na entrada · pullback (1/2) |
| 3 | Calma, Bruno!… o computador entende | T5 Conceito + T6 | Personagem + placa | Lara põe a mão no ombro dele; título BUG = ERRO; etiqueta PROGRAMA, com a lista virando blocos | mask reveal em BUG |
| 4 | Em inglês, bug quer dizer inseto… ficou famosa | T6 Termo em inglês + história | Caderno antigo (sépia) | Placa **bug** = inseto; o computador enorme de 1947, que ocupa a sala; a mariposa presa numa peça; ela é colada no caderno com a anotação; legenda GRACE HOPPER | holofote na mariposa |
| 5 | O Bruno já saiu com uma rede… tirar o inseto | T5 Conceito + T6 | Personagem atuando | Bruno corre de rede atrás de mariposas; Lara aponta para as plaquinhas; título DEPURAR; placa **debug** = tirar o inseto | mask reveal em DEPURAR |
| 6 | Na pressa, o Bruno mudou… Ele desfez tudo | T2 Erro (clímax) | Personagem atuando | As cinco plaquinhas trocam de lugar em redemoinho; cuco cantando atrás da porta fechada; portinha batendo; pontos de interrogação em todas; Bruno senta, desanimado; tudo volta ao que era | motion blur nas plaquinhas |
| 7 | A Lara ensinou o jeito certo… Certo! | T7 Como fazer | Personagem + plaquinhas | Cartão 1 TESTAR; etiqueta EXECUTAR; a alavanca desce; as plaquinhas 1 e 2 acendem e ganham “certo” | glow na plaquinha em execução |
| 8 | Segundo, comparar… número da repetição! | T7 Como fazer | Quadro de comparação | Cartão 2 COMPARAR: ESPERADO 3 × ACONTECEU 10; cartão 3 ACHAR: a lupa passa pela 1, pela 2 e para na 3, que treme | holofote no 10 |
| 9 | Quarto, corrigir… Perfeito! | T7 Como fazer | Personagem + plaquinha | Cartão 4 CORRIGIR; só a plaquinha 3 sai do prego; o 10 vira 3; as outras quatro ficam com um cadeadinho; o cuco canta 3 vezes, com contador | glow no 3 |
| 10 | Aí, a portinha fechou cedo demais… lá fora | T2 Segundo bug | Personagem atuando | Toc!; a pergunta “dá para fazer isto AGORA?” passa pelas plaquinhas: sim, sim, sim e, na 4, NÃO; o cuco, do lado de fora, bate na madeira | aproximar no cuco |
| 11 | Era um passo fora de ordem… Funcionou! | T12 Conserto | Personagem + plaquinhas | Num canto, uma meia por cima do sapato; Lara troca a 4 e a 5 de prego; novo teste; o cuco entra, e a portinha fecha macio | glow nas duas plaquinhas |
| 12 | Os erros mais comuns?… no fim | T5 Classificação | Adesivo | 4 cartões, um por vez: FORA DE ORDEM, NÚMERO ERRADO, PASSO QUE FALTA (cuco de cara na porta), PASSO A MAIS (cuco saindo de novo, confuso) | split text nos quatro |
| 13 | Três horas!… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | A praça olha para cima; o show completo, plaquinha por plaquinha; aplausos; a mariposa pousa no ponteiro e bate as asinhas; confete | match cut mostrador → plaquinha 3 (1/2) · pullback (2/2) |
| 14 | Onde eu uso isso?… É bug! | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos: celular atualizando; receita com um passo circulado; personagem de jogo atravessando a parede | glitch no jogo (1/2, ≤ 0,3 s) · wipe |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 7”; a dupla bate as mãos; despedida: o cuco sai da portinha com a faixa “MISSÃO 7”, canta uma vez e entra antes de ela fechar | — |

**Contagem:** 16 cenas · 560 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2. **Câmera:** entrar pelo mostrador (2, plano assinatura), subir a torre (2), deslizar pelas plaquinhas (8, 10), fechar no rosto do cuco (10), afastar (13).
**Personagem em cena:** 1, 2, 3, 5, 6, 7, 8 (pequeno, com a lupa), 9, 10 (pequeno), 11, 13, 15 (12 de 16).
**Termos e onde são explicados:** algoritmo (2) · bug, programa (3), *bug* = inseto (4) · Grace Hopper (4) · depurar, *debug* (5) · testar, executar (7) · corrigir (9).
**Perguntas rápidas:** 1 → cena 3 · 2 → cena 5 · 3 → cenas 6 e 9 · 4 → cenas 11 e 12 · 5 → cena 3.
**Testes da metáfora:** o primeiro passo errado é o 3, e só depois o 4: por isso o número é corrigido antes da ordem. A 4 e a 5 trocam de lugar porque é **um** passo que está fora do lugar. O cuco canta três vezes porque são três horas.
**Peças 3D sugeridas (só objetos):** engrenagem e sapato com meia (novas); `lupa`, `caderno` e `celular` já existem. O cuco e a mariposa ficam em 2D, porque atuam.

**Dúvidas (para o professor):**
1. A ideia do diretor era uma padaria. Troquei pela torre do relógio, porque a Missão 4 já tem sorvete, e porque o show do cuco tem, ao natural, os dois bugs que a apostila mais trabalha (ordem e número da repetição).
2. A história de 1947 também aparece no vídeo da Missão 4 do 7º ano. Aqui ela é obrigatória (Grace Hopper é palavra-chave da missão). A voz não diz o nome do computador (Mark II) nem o da universidade, para não encher a cena de nomes; estão na apostila.
3. “Calçar o sapato antes da meia” é o exemplo da apostila; o Desafio tem um item parecido (tênis e meia).
4. Quem colou a mariposa foi a equipe. A voz diz “a equipe em que trabalhava a cientista”, como a apostila, e não que foi ela quem achou.
5. O número errado é dez, e não treze, de propósito: “treze” e “três” soam parecidos demais.

## O que mudou na montagem (27/12/2026)
- **O cuco é visto de lado.** A casinha tem uma janela aberta na frente, e a portinha fica na parede da direita, no começo de um trilho: assim dá para ver o cuco lá dentro, lá fora e batendo o bico na porta fechada, sem confusão.
- **Cena 2:** antes de entrar pelo mostrador, a dupla sobe a escada da torre (a voz diz "subiram na torre"). As plaquinhas chegam de costas e viram uma a uma, na palavra da voz.
- **Cena 4:** a dupla aparece no fim (81,9 s), olhando o caderno emoldurado; o "1947" fica num cartão de foto antiga.
- **Cena 6:** como o Bruno mudou *todos* os passos, uma das plaquinhas virou "abrir e fechar sem parar". É ela que está acesa enquanto a portinha bate; a 2 ("repita 10 vezes: cantar") está acesa enquanto o cuco canta trancado. Assim o cuco continua fazendo só o que a plaquinha manda. No "desfez tudo", volta a lista do começo.
- **Cenas 7 a 9:** as quatro etapas ficam numa faixa fixa no alto (vagas tracejadas 1 a 4, que acendem na palavra). TESTAR e COMPARAR são explicados numa lousa.
- **Cena 10:** a pergunta passa pelas plaquinhas 1, 2, 3 ("sim!") e para na 4 ("NÃO!"), como no plano.
- **Cena 11:** o novo teste roda acelerado (195,0 a 196,4 s), porque a voz só deixa esse tempo; o show completo, passo a passo, é o da cena 13.
- **Cena 13:** sem o match cut previsto; no lugar, uma fila com os cinco desenhos das plaquinhas acende na ordem do show. A "Missão cumprida" e o cartão final acontecem no terraço da torre, com guarda-corpo.
- **Cena 14:** a receita é "Bolo de milho", com "pôr 10 colheres de sal" circulado (número errado). Não é item das atividades.
- **Cena 15:** a despedida repete a lição: a portinha abre, o cuco sai com a faixa "MISSÃO 7", canta, entra e só então ela fecha.
- **Peças 3D:** nenhuma nova; só `lupa` e `lanterna`. Engrenagens, sapato e meia ficaram em 2D.
- **Som:** o canto usa o som `cuco` da biblioteca (criado depois do júri).

## Depois do júri (27/12/2026, nota 8,0)
**Obrigatórios**
1. 45,0: o cartão "até os melhores programadores erram" foi para o céu, à direita, em duas linhas; não tapa mais o cuco nem encosta em "show às 3 h".
2. 70 s: Grace Hopper com cabelo curto e ondulado, sem presilha, casaco e saia; a placa subiu e ficou longe da cabeça dela.
3. Mãos no rosto: na troca de emoção o antebraço agora abre por fora (vale para o vídeo inteiro); a alavanca ficou mais baixa, à altura do peito.
4. Da 7 à 10, os dois ficam no mesmo lugar (Bruno à esquerda da alavanca, Lara à direita), com o mesmo enquadramento na passagem 8 → 9 → 10. Saiu a transição da cena 9.
5. 161,9: quem puxa a alavanca é o Bruno.
6. 170,4: câmera mais aberta e mais alta; rostos e mãos acima da legenda.
7. "sim!" dentro da plaquinha, à direita (o texto encolhe um pouco só nessa hora).
8. "NÃO!" mais baixo e menor, longe da caixa.
9. A meia fica enganchada no sapato: o bico e a sola aparecem; os dois números em vermelho.
10. Teste da cena 11: começa em 195,0, com contador 1-2-3 e o selo "⏩ teste rápido"; "FUNCIONOU!" só depois da portinha fechar (196,4).
11. "3 HORAS!" menor e mais à esquerda.
12. Bruno da receita mais para dentro do cartão.

**Opcionais**
- A joaninha passeia pelas cinco plaquinhas e continua na lista; "tirar o inseto" é mostrado num computador à parte.
- 178,7: "⏪ voltando à plaquinha 4": a portinha reabre e o cuco volta ao lugar antes da pergunta "Fechar a portinha?". Por isso, no fim da cena 10 ele está do lado de fora com a portinha aberta (não bate mais na madeira).
- Lupa menor, sobre o desenho de cada plaquinha.
- Cuquinhos da lousa fora da linha tracejada; "?" maiores; caixote mais claro e em cena desde o começo.
- Na cena 11, a Lara segura a plaquinha "fechar" na mão, o título do quadro aparece, e é ela quem puxa a alavanca.
- "TOC!" perto do bico; bugs do aplicativo logo no começo do cartão; balão de pensamento mais baixo.
- O cuco continua tonto do lado de fora nas cenas 2, 3 e 5; no começo da 6 a portinha abre, ele entra e ela fecha.
- O relógio da torre anda sem salto da cena 2 até as 3 horas.
- Som: os cantos usam `cuco`; nos cantos acelerados, um a cada três (ensaio e cena 6) ou o primeiro e o último (lousa e cena 11).

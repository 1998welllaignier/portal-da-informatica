# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 3 · Variáveis: o galinheiro que perdeu a conta!

**Mundo (uma frase):** um **galinheiro com ninhos de placa**, no sítio da avó: cada ninho tem um nome (a variável) e guarda **um ovão com um valor escrito**, que o bloco definir troca e o bloco alterar soma, enquanto uma galinha cantora de ópera atrapalha quem conta de cabeça.

Personagens fixos da série (6º): **Bruno** (cabelo preto cacheado e curto, camiseta azul, chapéu de palha; perde a conta, erra o bloco e aprende) e **Lara** (cabelo comprido, camiseta roxa com estrela; traz o computador). Coadjuvantes: a **avó** do Bruno e a **Filomena** (galinha de colar de pérolas, dramática). Costura: o **ovo pintadinho**, que treme em todas as cenas e vira pintinho na 11.
Arco do Bruno: concentrado → irritado de brincadeira → orgulhoso → sem entender → certo → surpreso → feliz.
História: problema (perdeu a conta) → variável → erro (definir no lugar de alterar: sumiram quatro) → descoberta (definir troca, alterar soma) → tensão (nasceu um pintinho e a tela ficou errada) → vitória (alterar por menos um; o pintinho canta).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 3 inteira) e com as atividades (`m3`) em 31/12/2026.

**Regra do jogo:** dois lugares, sempre na mesma posição e com rótulo: à esquerda, **NO CESTO** (os ovos de verdade, que se contam um a um); à direita, **NO NINHO** (o ovão com o número que o programa guarda). Quando os dois batem, um ✓ entre eles; quando não batem, um “≠” vermelho. 4 e 4 ✓ · 7 e 3 ≠ · 7 e 7 ✓ · 6 e 7 ≠ · 6 e 6 ✓.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js`):**
| Cena | Bloco | Valor guardado | No cesto |
|---|---|---|---|
| 4 | definir ovos para 0 | 0 | 4 (ainda sem comparar) |
| 5 | definir ovos para 4 | 4 | 4 |
| 5 | definir ovos para 3 | **3** | 7 |
| 7 | definir 0 · alterar por 4 · alterar por 3 | 0 → 4 → 7 | 7 |
| 8 e 9 | mostrar ovos · mostrar criar texto com “Ovos: ” + ovos | tela: 7 · Ovos: 7 | 7 |
| 10 | definir cantora para “Filomena” · mostrar criar texto com “Hoje canta ” + cantora | tela: Hoje canta Filomena | — |
| 12 | alterar ovos por −1 · definir pintinhos para 0 · alterar pintinhos por 1 | ovos 6 · pintinhos 1 | 6 ovos e 1 pintinho |
| 13 | mostrar os dois · definir cantora para “Pintinho” | tela: Ovos: 6 / Pintinhos: 1 / Hoje canta Pintinho | — |

**Não pode aparecer na voz nem na tela (respostas):** pontos com 0, 5 e 8 (nem “Pontos: 8”) · alterar por 5 seguido de alterar por 3 · “Gols: 1” e “Gols: 2” · a variável dentro do repita (1, 2, 3), que é o Turbo. Na cena 14, o placar é de um jogo inventado, sem mostrar “Gols: 1”.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Amanhece no sítio; os ninhos em fila, com placas ainda em branco; uma pena cai; **VARIÁVEIS** com ovos dentro das letras; subtítulo amarelo “O GALINHEIRO QUE PERDEU A CONTA”; faixa “Prof. Welington Laignier” | parallax · track matte em VARIÁVEIS |
| 1 | No sítio da avó… quieto no cesto | T2 Problema | Personagem atuando | Bruno conta nos dedos os quatro ovos do cesto; antes do quarto, Filomena solta um agudo no ouvido dele; os números do balão caem no chão; o ovo pintadinho treme | aproximar no susto |
| 2 | A Lara trouxe… guardado nela | T5 Conceito | Personagem + adesivo | O computador em cima de um caixote; uma caixinha com etiqueta = VARIÁVEL; dentro, um ovão com um número = VALOR | mask reveal em VARIÁVEL |
| 3 | Para criar uma… na gaveta | T7 Tela viva | Editor redesenhado | Gaveta 📦 Variáveis → **Criar variável…** → digita **ovos** → confirma; a caixinha vira um ninho com a placa **ovos**; os blocos definir, alterar e o redondo surgem na gaveta | match cut caixinha → ninho (1/2) |
| 4 | Primeiro bloco: definir… Um de cada vez! | T5 Conceito | Tela viva + ninho | “definir ovos para 0”; um ovão com **0** entra no ninho; outro ovão tenta entrar junto e não cabe; DEFINIR = coloca um valor | mask reveal em DEFINIR |
| 5 | No cesto havia… Cadê os outros? | T2 Erro | Personagem atuando | No cesto, 4 ovos; “definir ovos para 4”: o 0 sai, o 4 entra ✓; chegam mais 3 (o cesto tem 7); “definir ovos para 3”: o ninho mostra 3 ≠ 7; Bruno procura embaixo do ninho | aproximar no 3 |
| 6 | O programa não errou… estava lá | T12 Descoberta | Adesivo com o replay | Câmera lenta: o ovão 3 empurra o ovão 4, que sai rolando (o 4 some numa poeirinha); depois, o bloco **alterar ovos por**: um número pousa em cima do ovão e se junta a ele | holofote na troca |
| 7 | De novo, do começo!… Alterar soma | T5 Ideia-chave | Tela viva + ninho | 0 → 4 → **7**; no cesto, 7; ✓; duas frases grandes, uma por vez, com 2 s de respiro: **DEFINIR TROCA** · **ALTERAR SOMA** | split text · mask reveal |
| 8 | E para usar o valor?… Apareceu: sete | T7 Tela viva | Editor + ninho | O bloco redondo **ovos** passa por cima do ninho e leva uma **cópia** do 7; o 7 continua lá; encaixa no “mostrar na tela”; ▶️ Rodar; a tela mostra 7 | glow no bloco redondo |
| 9 | Sete o quê?… engrenagem do bloco | T7 Tela viva | Editor | Gaveta 🔤 Texto; **criar texto com**: pedaço 1 “Ovos: ”, pedaço 2 o redondo; a tela mostra **Ovos: 7**; no fim, a ⚙️ do bloco gira | mask reveal em JUNTAR |
| 10 | E variável só guarda número?… Có, có, có! | T5 Conceito (comédia) | Personagem atuando | Segundo ninho, placa **cantora**; o ovão traz a palavra “Filomena”; a tela vira cartaz: **Hoje canta Filomena**; ela sobe num caixote e canta | **plano assinatura:** a câmera corre pela fila de ninhos até o palco |
| 11 | De repente… crec!… são os blocos | T2 Tensão | Personagem atuando | O ovo pintadinho racha; sai o pintinho, com a casca na cabeça; no cesto, contam-se 6; no ninho e na tela, 7; ≠ | aproximar no ovo · som de casca |
| 12 | E como se tira?… Um pintinho! | T5 Demonstração | Tela viva + ninhos | “alterar ovos por −1”, com o sinal de menos bem grande: o 7 vira 6 ✓; terceiro ninho, placa **pintinhos**: 0 e depois 1 | glow no sinal de menos |
| 13 | A avó chegou… Missão cumprida! | T14 Vitória | Personagem feliz | Bruno roda o programa: Ovos: 6 / Pintinhos: 1; a avó aplaude; o pintinho solta um agudo enorme; “definir cantora para Pintinho”: a Filomena sai do cartaz; ela desmaia com a asa na testa (teatro) e espia com um olho; confete | pullback (1/2) |
| 14 | Onde eu uso isso?… a cada viagem! | T15 Onde eu uso | Adesivos do dia a dia | Três adesivos: placar de um jogo inventado mudando; vidas do personagem indo de 3 para 2; bilhete de ônibus genérico com o saldo diminuindo na catraca | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 3”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** dueto da Filomena com o pintinho | — |

**Contagem:** 16 cenas · 555 palavras. **Efeitos:** pullback 1/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar no susto (1) e no ovo (11), entrar na tela (3), correr pela fila de ninhos (10, assinatura), afastar (13).
**Personagem em cena:** 1, 2, 3 (Lara no computador), 5, 6 (Bruno olhando o replay), 7, 8, 10, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** programa, variável, valor (2) · criar variável (3) · definir (4 e 6) · alterar por (6 e 7) · bloco redondo (8) · juntar, criar texto com (9) · texto e número (10) · número com sinal de menos (12).
**Perguntas rápidas:** 1 → cena 2 · 2 → cenas 6 e 7 · 3 → cena 10 · 4 → cena 7 (a mesma conta, com outros números) · 5 → cena 9.
**Legenda (trocas sugeridas):** `9: [["ovos, sete!", "“Ovos: 7”!"]], 10: [["hoje canta Filomena!", "“Hoje canta Filomena”!"]], 13: [["ovos, seis. Pintinhos, um!", "“Ovos: 6”, “Pintinhos: 1”!"]]`.

**Testes da metáfora:**
- O ninho guarda **um** ovão com o valor escrito, nunca um monte de ovos: assim definir (troca o ovão) e alterar (o número do ovão muda) ficam certos, e o ninho também pode guardar um texto.
- O bloco redondo leva uma **cópia**: o ninho nunca esvazia.
- O número não muda sozinho quando o pintinho nasce: quem muda o valor são os blocos.

**Cuidados de montagem:**
- **Nunca misturar** os ovos de verdade (no cesto) com o ovão do ninho. Eles são de tamanho e cor diferentes, e os rótulos NO CESTO e NO NINHO ficam sempre visíveis.
- Contar os ovos do cesto quadro a quadro: 4 (cenas 1 a 5), 7 (da metade da 5 à 10), 6 e um pintinho (da 11 em diante). O pintadinho é um dos 4.
- Na 4, o cesto fica fora do quadro ou apagado: o ninho com 0 é o começo do programa, não a contagem errada.
- Nas cenas 5 e 11 o sinal “≠” só aparece quando a voz estranha (“Ué!”, “Mas a tela”).
- Som: o canto da Filomena só nas pausas de “có, có, có”, nunca por cima da explicação.

**Segurança:** ninguém sobe em nada; os ovos são recolhidos do cesto, com calma; o desmaio é teatro (ela espia com um olho).
**Peças 3D sugeridas (só objetos):** ovo pintadinho, cesto, ninho.

**Dúvidas (para o professor):**
1. A voz diz “alterar vidas por menos um” como exemplo da apostila; no editor, o aluno digita −1 no bloco.
2. A avó, a Filomena e o pintinho cantor são inventados.
3. O placar que “muda a cada gol” está na apostila; o vídeo não mostra os números do Desafio.

## O que mudou na montagem (31/12/2026)
- **Um galinheiro só, da cena 1 à 13:** cesto em cima do caixote (esquerda, placa verde NO CESTO), computador no meio, fila de ninhos na prateleira (direita, placa rosa NO NINHO). O sítio e a casa da avó aparecem pelas janelas.
- **Linhas do tempo únicas** no topo do `cenas.js` (`T_OVOS`, `T_CANTORA`, `T_PINT`, `T_POE`, `PINT`): a contagem do cesto e o valor de cada ninho são os mesmos em qualquer cena.
- **Placar entre os dois:** uma plaquinha com o número do cesto, o sinal (✓ ou ≠) e o número do ninho. O sinal entra só em “Deu certo!”, “Ué!”, “sete no cesto”, “Mas a tela” e depois de “vira seis”.
- **Ovos do cesto contados na tela:** etiquetas 1 a 4 (cena 5), 1 a 7 (cenas 5 e 7) e 1 a 6 (cenas 11 e 12). O pintadinho é sempre o terceiro da frente.
- **Nada roda antes do clique em ▶ Rodar.** O valor sai voando do número do bloco e pousa no ninho (na cena 8 e na 9 só o “mostrar” acende: os três primeiros já tinham rodado).
- **Blocos conferidos com o editor de verdade** (Blockly do portal, aberto e fotografado): nomes, cores das gavetas, “criar texto com” em duas linhas, engrenagem azul com a caixinha “unir / item”.
- **Cena 2:** a caixinha de exemplo se chama “idade” e guarda 10 (não aparece em nenhuma atividade e não se confunde com os ovos).
- **Cena 3:** a caixinha vira ninho numa nuvem de palha, no mesmo lugar (sem a peça de corte de forma: 0/2).
- **Cena 4:** o cesto fica coberto por um pano xadrez (ainda não é hora de comparar), e o pano sai em “No cesto”. O ovão que tenta entrar junto quica duas vezes e vai embora.
- **Da cena 4 em diante**, a Lara fica perto do cesto e o Bruno perto do ninho.
- **Cena 5:** três galinhas aparecem por trás do cesto e botam um ovo cada uma.
- **Cena 6:** replay numa moldura: o 3 empurra o 4, que rola até o chão e some em “embora”. Depois a fita volta, e o ovão mostra “4 + 3”; o 7 só aparece na cena 7.
- **Cena 7 → 8:** o quadro DEFINIR TROCA · ALTERAR SOMA fica até o começo da 8, para dar tempo de ler.
- **Cena 9:** no fim, o terceiro “item” entra na caixinha da engrenagem e o bloco ganha mais um espaço.
- **Cena 10:** a Filomena canta no tapete, no chão (**ninguém sobe em caixote**).
- **Cena 11:** a Tela do programa ocupa o painel inteiro (“Ovos: 7”); em “Quem muda”, o painel mostra os blocos.
- **Cena 12:** o sinal de menos aparece grande e sozinho em “sinal”, e vira −1 em “um”.
- **Cena 13:** o cartaz muda depois do Rodar. A Filomena desmaia num monte de palha, com a asa na testa, e espia com um olho.
- **Cena 14:** cada cartão tem a placa da variável e um ninho com o valor: placar 2 → 3, vidas 3 → 2, saldo 20 → 16 → 12.
- **Despedida:** a Filomena acorda e canta em dueto com o pintinho; a dupla bate as mãos ao lado.
- **Canto:** som `cuco`, só depois do terceiro “có!” (12,0 s e 177,8 s), no fim de “ópera” (224,0 s, do pintinho) e no dueto final.
- **Efeitos:** pullback 1/2 (13) · match cut 0/2 · letra-janela 1 · glitch 0 · holofote 1 (6) · riscos de velocidade (10 e 13).
- **3D:** nenhuma peça nova; só `bola` e `cartaoBus` (14). Ovo, cesto e ninho ficaram em 2D, porque tremem, racham e trocam de valor.
- **Personagem em cena:** 14 de 16 (fora: 0 e 14).
- **Quadros iguais:** 47 tempos pedidos sozinhos, em página nova, saíram idênticos aos da sequência.
- **Legenda (trocas):** “Ovos: 7”, “Hoje canta Filomena”, “Ovos: 6”, “Pintinhos: 1”. Depois dos dois-pontos há um caractere invisível, para a legenda não se partir em duas.

### Depois do júri (31/12/2026, nota 8,0)
- **1 e 2 (planos fechados):** no pintadinho (18 a 22 s) e no canto do pintinho (222 a 224 s) a câmera abriu: Bruno e Lara inteiros, chapéu longe do selo. O pintinho vem para a frente, maior, e as notas passam na frente do Bruno, que dá um passo para trás.
- **3:** o 1 entra em “alterar pintinhos por” antes do clique; o “+1” só voa em “um” (210,8).
- **4:** o bloco da cena 13 abre com “Filomena” e troca para “Pintinho” na palavra (227,1).
- **5:** na corrida da cena 10 ninguém se cruza: a Lara vai na frente e fica à direita do ninho cantora; o Bruno para à esquerda.
- **6:** no susto, o Bruno tapa os ouvidos, e a Filomena para um pouco mais longe. Os números caem com giro de no máximo 18°.
- **7:** as galinhas só aparecem da borda do cesto para cima (sem pés); o ovo surge atrás da borda, com pulinho baixo.
- **8:** o rabicho do “Quantos ovos?” para antes do cabelo da avó.
- **9, 10 e 11:** Lara inteira na engrenagem; na cena 8 a Lara saiu (não cabia sem cortar), e o Bruno tem folga do editor e da palha; no final, as mãos ficam dentro do quadro.
- **12:** o ovão intruso é menor e passa por baixo da placa, que aparece inteira.
- **13:** câmeras mais abertas nas cenas 4, 5, 7, 11 e 12: o pintinho fica acima da legenda, e a placa e o ninho cabem na tela.
- **14:** a seta aponta para o 4, e a etiqueta sai quando o +3 se junta (106,5).
- **15:** a câmera fecha no editor nas cenas 10 (171 a 172 s) e 13 (226 a 227,6 s): letra de uns 48 px.
- **16:** “alterar vidas por −1” ocupa a largura do cartão.
- **17:** etiquetas “SÓ NÚMERO?” (10) e “E AGORA?” (11). A Tela com “Ovos: 7” só entra em “Mas”.
- **Opcionais:** janela da parede atrás do painel sem sobra · DEFINIR/ALTERAR alinhados à esquerda, ovo 7 afastado · cópia do 7 entra no bloco redondo antes de ele passar por baixo da Tela · Filomena deitada com a cabeça num travesseiro de palha e olho maior ao espiar · Bruno agachado procurando os ovos · Rodar longe dos blocos · placas somem inteiras no movimento · o computadorzinho mostra tantos blocos quanto o editor · duas palmas no “bate aqui”, confete mais alto · folga no cartão da cena 2 · vaga tracejada com “?” em “o bloco é outro” e encaixe piscando em “Primeiro pedaço”.

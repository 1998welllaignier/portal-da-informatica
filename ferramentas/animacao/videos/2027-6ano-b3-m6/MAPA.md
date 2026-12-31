# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 6 · Projeto, meu joguinho: o tatu-bola que apertava tudo!

**Mundo (uma frase):** a dupla cai **dentro do próprio joguinho**, uma pista de **botões gigantes no chão** em que um **tatu-bola** rola e aperta tudo: botão sem regra não faz nada, e só um projeto bem feito abre a porta de saída.

Personagens fixos da série (6º): **Bruno** (cabelo preto cacheado e curto, camiseta azul; apressado, depois cuidadoso) e **Lara** (cabelo comprido, camiseta roxa com estrela; planeja e compara). Costura: o **tatu-bola** (não fala; anda da cena 1 à 15).
Arco do Bruno: empolgado → sugado pela tela → preso → aliviado → sem acreditar → orgulhoso → dançando. Arco da Lara: surpresa → explicando → organizando → detetive → feliz.
História: problema (botões que não fazem nada) → descoberta (evento e quando) → erro 1 (bagunça sem plano, sem saída) → projeto em quatro partes → erro 2 (a bomba dá ponto) → conserto → regra nova → vitória (a porta e a dancinha).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 6 inteira) e com as atividades (`m6`) em 31/12/2026.

**Regra do jogo:** quatro **portões** ao longo da pista, com lâmpada apagada e o rótulo **ETAPAS DO PROJETO**. Aparecem ao fundo, sem nome, desde a cena 2; ganham os nomes na 6; acendem ao **terminar** cada etapa: planejar (fim da 8), montar (fim da 9), testar (fim da 11), melhorar (cena 13). No alto, o placar **PONTOS**, apagado até a cena 10.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js` com o Blockly do portal):**
| Cena | Programa | Botões apertados | O que a Tela do programa mostra |
|---|---|---|---|
| 2 | nenhum bloco ⚡ quando | verde, vermelho | (nada) |
| 4 | ⚡ quando acontecer botão amarelo, faça: mostrar “Dancinha!” | amarelo, amarelo | Dancinha! / Dancinha! |
| 10 e 11 | as três regras, com **alterar pontos por 1** no vermelho (o erro) | vermelho | Pontos: 1 |
| 12 | as três regras certas, com −1 no vermelho | vermelho, verde, verde | Pontos: -1 / Pontos: 0 / Pontos: 1 |
| 13 | mais a regra ⚡ quando acontecer botão roxo, faça: mostrar “Porta aberta!” | roxo, amarelo | Porta aberta! / Dancinha! |

**Não pode aparecer na voz nem na tela (respostas):** os blocos da regra verde e da vermelha **montados inteiros** (é a Mão na massa e o Básico 1): na 8 e na 9 só entram cartões “evento → ação” e silhuetas de blocos; o bloco montado que se lê é o do botão amarelo e o do roxo · “Você venceu!” e o se com pontos = 3 · botão azul que vale 2 · cesta e lance livre · “Pulou!” e “Agachou!” · vidas e “Fim de jogo” · as partidas do Turbo (🟢🟢, 🟢🔴, 🟢🟢🟢🔴, nenhum botão). A ordem do vídeo (vermelho, verde, verde) não está em nenhuma atividade.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | O tatu-bola rola pela pista e passa por botões gigantes, que afundam; **JOGUINHO** com a pista dentro das letras; subtítulo amarelo “O TATU-BOLA QUE APERTAVA TUDO”; faixa “Prof. Welington Laignier” | parallax · track matte em JOGUINHO |
| 1 | A Lara e o Bruno inventaram… dentro do jogo! | T2 Problema → T3 Mergulho | Personagem atuando | Folha com o desenho do tatu e o nome Pega-Moeda; a pista surge na tela; Bruno aperta ▶️ Rodar; vento, cabelo para a frente, e os dois são puxados | motion blur no mergulho · match cut desenho da pista → pista de verdade (1/2) |
| 2 | O tatu já vinha rolando… e aí? | T2 Erro 1 | Personagem atuando | Pista em perspectiva, moeda em cima do verde, bomba de desenho animado em cima do vermelho; o verde afunda, nada; o vermelho afunda, nada; placar apagado; o tatu desenrola e cruza as patinhas | aproximar no tatu |
| 3 | Apertar um botão… é o bloco quando | T5 Conceito | Adesivo | O botão afunda e solta um ⚡; o raio bate num programa vazio, que levanta a orelha (percebe) e dá de ombros; o encaixe tracejado do **⚡ quando** acende; **EVENTO** | mask reveal em EVENTO |
| 4 | A Lara abriu a gaveta… o programa respondeu | T7 Tela viva → comédia | Editor flutuante + pista | Gaveta ⚡ Eventos; “quando acontecer 🟡 botão amarelo, faça” com o mostrar dentro; o tatu passa: rebola; passa de novo: rebola; duas linhas na Tela | glow no ⚡ a cada aperto |
| 5 | O Bruno se animou… um tatu dançarino | T2 Tensão | Personagem atuando | Botões de todas as cores (sem números) pipocam na pista; a câmera sobe e mostra a pista fechada, sem porta; os dois se olham; o tatu dança atrás | pullback (1/2) |
| 6 | Calma!… quatro portões na pista! | T5 Conceito | Adesivo → pista | A pista vira um bloco enorme, PROJETO; ele se divide em quatro partes, que viram os portões PLANEJAR, MONTAR, TESTAR, MELHORAR, um por frase; **DECOMPOR** | **plano assinatura:** a câmera voa por dentro dos quatro portões · mask reveal em DECOMPOR |
| 7 | Portão um: planejar!… valem zero | T5 Conceito | Personagem + papel | Lara abre um rolo de papel no chão; os botões do Bruno são recolhidos numa caixa; REGRA DO JOGO; cartão 1: começo do jogo → pontos valem 0 | mask reveal em REGRA DO JOGO |
| 8 | Segunda regra… a sua ação! | T5 Conceito | Adesivo | Cartão 2: 🟢 + moeda → ganha 1, mostra os pontos; cartão 3: 🔴 + bomba → perde 1, mostra os pontos; coluna EVENTO e coluna AÇÃO; o primeiro portão acende | split text |
| 9 | Portão dois: montar!… ficando fácil! | T8 Processo | Pista + silhuetas | Cada cartão desce até um conjunto de blocos sem texto legível, um de cada vez; a caixinha **pontos** recebe um 0; o segundo portão acende | glow na caixinha |
| 10 | Portão três: testar!… Por pegar bomba? | T2 Tensão | Personagem atuando | Aviso “⚡ ordem dos botões”; o tatu rola; o vermelho afunda; a bomba solta confete colorido; a Tela mostra **Pontos: 1**; o placar acende 1; silêncio | aproximar no placar |
| 11 | O tatu adorou… mostrou o erro | T12 Descoberta | Personagem + tela | O tatu corre atrás de outra bomba; Lara põe o cartão 3 ao lado do bloco **alterar pontos por**; “perde 1” × “1”; uma lente mostra o lugar vazio do sinal; o terceiro portão acende | holofote no sinal que falta |
| 12 | Portão quatro: melhorar!… ao plano | T8 Processo | Tela viva + pista | O sinal de menos entra; o tatu rola de novo; o placar acompanha: -1, 0, 1, um por vez, e cada linha na Tela | glow no placar |
| 13 | E a regra nova?… Missão cumprida! | T14 Vitória | Personagem feliz | Bloco do 🟣 roxo; o tatu afunda o botão; a porta sobe do chão e abre; o quarto portão acende; os dois correm, pisam no amarelo e saem da tela rebolando; confete | match cut porta → tela do computador (2/2) · pullback (2/2) |
| 14 | Onde eu uso isso?… e melhorar! | T15 Onde eu uso | Adesivos do dia a dia | Joguinho inventado: aperta, o personagem pula; controle remoto: aperta, a TV muda; turma montando um cartaz, com quatro etapas | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 6”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** na tela do computador, o tatu dança, vira bola e rola para longe | — |

**Contagem:** 16 cenas · 553 palavras. **Efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2. **Câmera:** mergulho (1), aproximar no tatu (2), subir (5), voar pelos portões (6, assinatura), aproximar no placar (10), sair da tela (13).
**Personagem em cena:** 1, 2, 4, 5, 6 (pequenos, na pista), 7, 9, 10, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** evento, programa, bloco quando (3 e 4) · projeto, decompor (6) · planejar, regra do jogo (7) · ação (8) · montar, variável (9) · testar (10) · melhorar (12).
**Perguntas rápidas:** 1 → cena 3 · 2 → cenas 3 e 4 · 3 → cenas 6 e 7 · 4 → cena 8 · 5 → cena 6.
**Legenda (trocas sugeridas):** `4: [["dancinha!", "“Dancinha!”"]], 13: [["porta aberta!", "“Porta aberta!”"]]`.

**Testes da metáfora:**
- O tatu aperta os botões sozinho, na ordem da pista: é o que o portal faz ao rodar (“os botões são apertados sozinhos, na ordem mostrada”).
- Botão sem ⚡ quando: o evento acontece e o programa não responde. Rodei: a tela fica vazia.
- O evento é o aperto do botão, não a moeda nem a bomba; na 8, o que acende na coluna EVENTO é o botão afundando.
- Os pontos podem ficar abaixo de zero: o programa não impede, e a cena 12 mostra isso de propósito.

**Cuidados de montagem:**
- Na 2, botões verde e vermelho **não** soltam som de ponto nem mexem no placar; o “cléc” é só do botão afundando.
- Os botões que o Bruno espalha na 5 são cinza, laranja e rosa. **Nada de azul** (é o Turbo). Eles saem na 7; sobra só o amarelo, que fica na frente do lugar da porta (dá para descobrir ao rever).
- Na 10, a tela mostra **Pontos: 1**, e o sinal que falta não recebe destaque até a 11.
- A bomba é redonda, com carinha, e solta confete e fumaça colorida: nada de fogo.
- Os nomes dos portões só aparecem na 6; antes, quatro arcos apagados.
- Os quatro portões acendem quando a etapa **termina**, nunca quando começa.

**Segurança:** a dupla pula só no chão da pista; ninguém voa, cai de alto nem encosta em bomba.
**Peças 3D sugeridas (só objetos):** moeda (já existe), botão gigante, controle remoto.

**Dúvidas (para o professor):**
1. As etapas são ditas na ordem da apostila, e o Básico 2 pede para colocar as mesmas etapas em ordem. Entraram porque são o coração da missão e a Pergunta rápida 3 cobra isso (como no vídeo de decompor, do 2º bimestre).
2. A regra do vermelho (“perde um ponto”) é dita porque está na tabela da apostila e na Pergunta rápida 4; a montagem dela não é mostrada.
3. O bloco ⚡ quando fica **separado** dos outros na área branca e roda mesmo assim, porque começa um pedaço próprio do programa. Como a Missão 1 diz que “bloco solto não roda”, algum aluno pode perguntar. O vídeo não entra nisso.
4. O tatu, a dança e a porta são inventados; o Pega-Moeda e as três regras são os da apostila.

## O que mudou na montagem (31/12/2026)
- **Uma ilha-pista só, em perspectiva de verdade** (X, altura e profundidade): os botões, os portões, o placar e a porta têm lugar fixo, e a câmera anda entre eles. Na reta da frente: verde, vermelho, amarelo e, na 13, o roxo. A pista é um circuito fechado, com muro em toda a volta.
- **Painel ETAPAS DO PROJETO** no alto (igual ao dos outros vídeos do bimestre), da cena 6 em diante: os portões da pista ficam longe em alguns planos, e no painel o nome é sempre legível. Antes da 6, os portões têm só “?”; o rótulo não aparece antes, porque a palavra “projeto” ainda não foi dita.
- **Lâmpadas:** acendem no portão e no painel ao mesmo tempo, no fim de cada etapa: 139,3 s, 155,4 s, 192,7 s e 221,4 s (porta aberta). O portão aceso é visto no plano do portão seguinte.
- **Etiquetas do canto neutras:** APERTOU, E AGORA? (3), CALMA! (6), PORTÃO 1 a 4.
- **Cena 1:** a folha fica num mural; a pista é desenhada na tela do computador. A ligação com a cena 2 é um redemoinho colorido e a íris, sem a peça de corte de forma. Os dois saem do redemoinho já no chão (ninguém cai de alto).
- **Cena 2:** a Tela do programa mostra “(vazia)”; a moeda e a bomba ficam no ar e não saem do lugar.
- **Cena 4:** o ▶ Rodar é clicado em 63,0 s. O tatu passa da direita para a esquerda e depois volta, sem tocar no vermelho. O bloco e a gaveta foram conferidos no Blockly do portal.
- **Cena 5:** a volta tracejada percorre a pista inteira e chega ao mesmo ponto: prova que não há saída. O tatu passa no amarelo antes de dançar.
- **Cena 6:** o PROJETO é um bloco que nasce da pista e se abre em 1, 2, 3 e 4. No voo, os portões ficam em fila. Depois, “problema grande” se divide em quatro partes, que voam até os portões.
- **Cena 7:** os botões do Bruno voltam para uma caixa antes de o papel abrir.
- **Cenas 9 a 13:** as regras são silhuetas (começo, verde, vermelho, amarelo), sempre quatro, porque a do amarelo já existia. Legíveis: só a do amarelo (4), a do roxo (13) e o bloco “alterar pontos por” (11 e 12).
- **Cena 10:** a fumaça colorida passa na frente da Tela e do placar; quando sai, os dois mostram 1 juntos, na fala “a tela mostrou”. O placar acende em 0 no clique em Rodar (é a primeira regra).
- **Cenas 10 e 12:** ficha “ordem dos botões”, como o portal mostra.
- **Cena 13:** o botão roxo e a porta fechada aparecem depois do Rodar; o amarelo está na frente dela desde o começo do vídeo. A dupla sai uma de cada vez, dançando, depois de “Dancinha!” na Tela.
- **Plano fechado dos portões (6, segunda parte, a 9):** placar, moeda e bomba ficam fora do quadro.
- **Placas dos portões:** o nome aparece sempre que cabe inteiro; quando a letra ficaria pequena ou outro portão ou a porta tapa a placa, entra o número (1 a 4). A conta é feita em cada quadro (`placaDe`).
- **Efeitos:** pullback 2/2 (5 e 13) · match cut 1/2 (13, porta → tela do computador) · letra-janela 1 · glitch 0 · holofote 1 (11) · riscos de velocidade no tatu. Nenhuma peça 3D nem emoji do sistema.
- **Personagem em cena:** Lara e Bruno em 15 de 16 (fora: 3, que fica com o tatu e o programa).
- **Programas rodados de novo no motor do portal:** resultados iguais aos da tabela lá em cima.
- **Legenda (trocas):** 4: “Dancinha!” · 13: “Porta aberta!” (o ponto não se repete depois das aspas).

### Depois do júri (31/12/2026, nota 8,0)
1. **Placas dos portões** nunca em branco: nome, ou número grande.
2. **Placar** sempre com PONTOS e com o número, mesmo com o editor na frente.
3. **Cena 13:** o editor chega já grande; só depois o bloco sai da gaveta Eventos, por dentro da janela.
4. **Cena 7:** os botões recolhidos voam por trás da dupla e do tatu.
5. **Cena 2:** a dupla corre até perto do placar à vista, depois do segundo botão; ninguém troca de lugar no meio da câmera, e a moeda não cobre a Lara.
6. **6 → 7:** sem corte: a dupla e o tatu vão da posição final da 6 até o primeiro portão, com a câmera.
7. **Balão da bomba (10):** o rabicho sai por baixo e passa longe do placar.
8. **Balão das três bombas (11):** acima do tatu, entre o placar e a bomba.
9. **Cena 11:** na comparação, o tatu dá a volta por trás e fica à direita, sempre à vista.
10. **Rolo de papel** termina em y = 938.
11. **Cena 15:** faixa do professor acima da moldura do mural.
12. **Gavetas** com coluna de 256 px.
13. **Som:** nenhum efeito passa da voz (medido em janelas de 0,4 s; o mais próximo fica 0,6 dB abaixo). Efeito comprido só toca em pausa de até 1 s depois da ação; sem pausa, vira um estalinho. Saiu o acorde de suspense.
- **Volta da câmera (10 e 12):** botões, moeda, bomba e tatu só aparecem quando já cabem na tela (`LONGE`); nada passa colado na lente.
- **Outros:** o tatu entra pelos fundos da pista, à vista (2) · moeda fora do visor e longe do cabelo (2, 4 a 6 e 13) · mãos da Lara dentro do quadro · botões do Bruno só balançam (5) · PROJETO e PROBLEMA GRANDE chegam quase junto do texto, sem clarão (6) · **o tatu espia por trás do papel e pula no botãozinho de cada regra, e nos dois em “cada evento” (7 e 8)** · acento de VARIÁVEL com folga · planos dos portões 2, 3 e 4 e do “Um ponto?” reenquadrados · cursor vai ao Rodar uma vez só (10) · ordem dos botões antes do clique (12) · a dupla anda com o cenário (13) · no plano da porta (13), a moeda sai de cena e a bomba fica entre as colunas do portão, longe do cabelo · na 14, os cartões entram um a um, sem vaga vazia · peixe nada para a frente · MISSÃO CUMPRIDA! nasce em 228,7 s.

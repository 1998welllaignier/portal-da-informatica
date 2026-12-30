# 🗺️ Mapa do vídeo · 9º ano · Missão 6 · Projeto: programa por eventos

**Mundo (uma frase):** a **Casa do Ninja**, à noite, com portas de papel, bambus e jardim de pedra: tudo fica parado, **esperando**, até alguém pisar (o piso canta), se mexer (o sapo de pedra acende os olhos) ou tocar em algo; é o programa por eventos em forma de casa, e o ninja Rafa é quem **testa** cada regra do alarme da sala de informática.

**Por que ninja e não o estúdio de jogo:** a missão inteira é o projeto de um **alarme**. O ninja é o adversário natural de um alarme e dá um motivo divertido para a etapa mais difícil de ensinar: testar. O quartel de bombeiros (já usado em eventos) mostrava equipes esperando; aqui quem espera é a casa, e a história é um duelo.

Personagens fixos da série (9º): **Rafa** (cabelo curto; ninja de pijama preto e faixa vermelha, rosto sempre à vista; arco: confiante → susto com o piso → estátua → brincalhão → dancinha da vitória → rendido e feliz) e **Júlia** (cabelo longo; programadora; arco: surpresa com a sirene → curiosa → organizada → investigando → orgulhosa).
Texto conferido com a fonte (`fontes/informatica-9ano-2027-2bim.md`, Missão 6 inteira) em 27/12/2026, com as atividades (`dados/atividades/informatica-9ano-2027-2bim.js`, m6) e com os nomes reais dos blocos (`js/blocos.js`: gaveta **⚡ Eventos**, bloco **⚡ quando acontecer … faça …**, gaveta **🔀 Se**, gaveta **📦 Variáveis** com “alterar erros por 1”, gaveta **📺 Mostrar**).
**Regra do jogo:** na cena 6 desce um **pergaminho do projeto** com 5 linhas (Listar · Decidir · Escrever · Testar · Apresentar) e, ao lado, 3 vagas de regra com dois encaixes cada, QUANDO e FAÇA. Os encaixes QUANDO enchem na 6, os FAÇA na 7; cada regra testada ganha ✓ (duas na 9, a terceira na 12); as linhas do pergaminho ganham ✓ no fim de cada passo.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Telhado curvo, lua enorme; a sombra de um ninja salta de um lado para o outro; uma lanterna de papel acende sozinha quando ele passa; **EVENTOS** com o bambuzal dentro das letras; subtítulo amarelo “QUEM VENCE: O NINJA OU O ALARME?”; faixa “Prof. Welington Laignier” | parallax nos bambus · track matte em EVENTOS |
| 1 | Missão da turma… ninguém na porta! | T2 Problema | Personagem atuando | Sala de informática; na tela da Júlia, um único bloco “tocar a sirene”; Rafa amarra a faixa; a sirene dispara; os dois tapam os ouvidos e olham para a porta, vazia | aproximar no rosto · tremida leve |
| 2 | O que faltou?… alguém pisa | T3 → T4 Lugar | Porta que corre → cenário em camadas | **Plano assinatura:** a porta da sala corre para o lado e vira porta de papel; a câmera desliza pelo corredor atrás do ninja, na ponta do pé; piu! notas e passarinhos saem das tábuas | match cut porta → porta de papel (1/2) · motion blur na porta |
| 3 | Repare: o piso não canta à toa… a ação | T5 Conceito-chave | Close no piso | Tábua parada (respiro de 1 s) → pé pisa: placa **EVENTO** → tábua canta: placa **AÇÃO**; uma seta só, do evento para a ação; a seta ao contrário se desfaz | mask reveal em EVENTO e AÇÃO |
| 4 | Um programa por eventos é assim… conferir a senha | T5 Conceito | Adesivo | Três ladrilhos dormindo acordam na fala: clique, tecla, relógio; depois uma tela de entrada: o botão Entrar é clicado e a senha (bolinhas) é conferida | split text nos três · mask reveal em PROGRAMA POR EVENTOS |
| 5 | E o sapo de pedra… virou estátua | T5 Conceito | Cenário (jardim) | Sapo de pedra com uma lente na barriga; placa SENSOR e três símbolos: movimento, luz, temperatura; Rafa mexe um dedão e os olhos do sapo acendem; Rafa congela com um passarinho pousado na cabeça | holofote do sapo · glow no símbolo falado |
| 6 | Agora, sim, o projeto!… três vezes | T8 Processo | Pergaminho + maquete da sala | O pergaminho desce; na maquete da sala, três pontos acendem: porta (relógio em 18h), teclado com ✓, teclado com ✗✗✗; os três QUANDO enchem | pullback (1/2) da casa para a maquete |
| 7 | Segundo passo… do professor | T8 Processo | Pergaminho | Três fichas de ação voam para o encaixe certo: SIRENE LIGA, SIRENE DESLIGA, AVISO NO CELULAR | split text nas três ações |
| 8 | Terceiro passo… o evento acontece | T7 Tela viva | Editor de blocos redesenhado | Gaveta ⚡ Eventos abre; o bloco “quando acontecer” desce; a setinha abre a lista; “a porta abre depois das 18h”; o bloco “mostrar na tela” encaixa no FAÇA; o bloco pisca cada vez que o evento acontece | mask reveal em REGRA · glow no bloco |
| 9 | Quarto passo: testar… sirene desligou | T5 Demonstração | Personagem atuando (3 tomadas) | Janela com sol: porta abre, silêncio, ✓; janela com lua: porta abre, SIRENE, Rafa pula, ✓; Rafa digita o código (bolinhas) e a sirene murcha, ✓ | wipe entre dia e noite |
| 10 | Faltava a terceira regra… dancinha da vitória | T2 Erro | Personagem atuando | Rafa erra o código seis vezes (contador na mão dele); no canto, o celular do professor dorme com “zzz”; dancinha | aproximar no celular |
| 11 | A Júlia achou o problema… soma mais um | T5 Conceito | Tela viva + objeto | Uma caixinha de madeira com o nome **erros** e um 0 dentro; o bloco “alterar erros por 1” encaixa no “quando errar o código”; a cada erro, 0 → 1 → 2, com som | mask reveal em VARIÁVEL · holofote na caixinha |
| 12 | Logo abaixo… apitou! | T7 + T5 | Tela viva + personagem | Bloco “se erros = 3” encaixa logo abaixo; portãozinho da condição: 1 fechado, 2 fechado, 3 abre; o celular apita; Rafa para no meio da dancinha; terceira regra ✓ | split text em 1, 2, 3 · glow no 3 |
| 13 | Quinto passo: apresentar… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Auditório da turma; o ninja desce por uma corda baixinha, pisa, sirene, holofote; mãos para cima e sorriso; os cinco ✓ do pergaminho; confete | pullback (2/2) |
| 14 | Onde eu uso isso?… ele abre | T15 Onde eu uso | Adesivos do dia a dia | Três adesivos, cada um com QUANDO → FAÇA: tecla e personagem que pula; mensagem e celular que vibra; controle e portão que abre | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 6”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o sapo de pedra pisca um olho, pula e o piso canta uma vez; “Prof. Welington Laignier” em destaque | — |

**Contagem:** 16 cenas · 557 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (1, 10), deslizar pelo corredor (2, plano assinatura), fechar no piso (3), descer ao jardim (5), afastar (6, 13), subir com o pergaminho (6).
**Personagem em cena:** 1, 2, 3 (só os pés e, depois, o rosto), 5, 7 (pequeno), 9, 10, 11, 12, 13, 15 (11 de 16).
**Termos e onde são explicados:** evento, ação (3) · programa por eventos (4) · sensor (5) · regra (8) · testar (9) · variável (11) · bloco se, condição (12).
**Perguntas rápidas:** 1 → cena 3 · 2 → cena 4 · 3 → cena 3 (“Primeiro, o evento. Depois, a ação.”) · 4 → cena 5 · 5 → cena 9.
**Legenda (trocas sugeridas):** `6: [["dezoito horas", "18h"], ["três vezes", "3 vezes"]], 11: [["Alterar erros por um", "Alterar erros por 1"]], 12: [["igual a três", "igual a 3"]]`.

**Testes da metáfora:**
- O piso mostra a ordem certa: nada canta antes da pisada. A sirene da cena 1 é a mesma ideia ao contrário: ação sem evento.
- O piso que canta não é um programa: é madeira que range. A voz usa como comparação, e quem “percebe” no alarme de verdade é o **sensor** (cena 5).
- A regra 3 precisa de duas peças que a apostila ensina juntas: contar com a variável e decidir com o se. O erro da cena 10 mostra para que serve cada uma.

**Cuidados de montagem:** as três regras são exatamente as da tabela da apostila · na cena 9 o relógio mostra outras horas (15h e 19h), não as 20h do Turbo · nenhum código aparece escrito, só bolinhas · nenhuma arma de ninja (nem estrela, nem espada): só faixa, pantufa e corda baixinha · o ninja é da turma, com o professor por perto na sala: ninguém invade a escola de verdade.

**O que eu não tenho certeza (para o professor):**
1. **O piso que canta** não está na apostila. É um fato conhecido: em construções antigas do Japão, como o Castelo de Nijô, em Quioto, o corredor de madeira faz um som de passarinho quando se anda nele (o “piso-rouxinol”). A voz só diz que existe; não diz que foi feito de propósito como alarme, porque isso é discutido.
2. A tabela geral da apostila tem quatro exemplos de evento e ação; a voz usa um (botão Entrar → conferir a senha), e os outros três ficam para o aluno ligar na Mão na massa.
3. No editor do portal, a ação aparece como texto (“mostrar na tela”), porque não há sirene nem celular de verdade ligados. A tela da cena 8 mostra isso.
4. Os nomes dos eventos na setinha mudam de atividade para atividade: conferir no portal antes de desenhar a lista da cena 8.

## O que mudou na montagem (30/12/2026)
- **Cores fixas:** QUANDO / evento = azul; FAÇA / ação = laranja, em placas, painel, etiquetas e cartões.
- **Pergaminho:** fica no alto da tela, igual da cena 6 à 13. Antes da voz, cada passo mostra só o número; o nome entra na palavra (listar, decidir, escrever, testar, apresentar) e o ✓ quando o passo termina. “Testar” só ganha ✓ na 12, quando a terceira regra passa. ✓ das regras: duas na 9, a terceira na 12.
- **Sala única:** a mesma sala (janela, painel, porta de correr com a sirene em cima, relógio, teclado, mesa do professor) serve às cenas 1, 2, 6 a 13. O painel das três regras, grande nas cenas 6 e 7, fica pequeno na parede depois.
- **Cena 0:** o ninja pula de pedra em pedra no jardim, no chão, e não no telhado (altura). As duas lanternas acendem depois que ele passa.
- **Cena 1:** sirene com a porta fechada; um contorno tracejado vazio mostra “ninguém”.
- **Cena 2:** a porta azul vira porta de papel e corre para o lado, no mesmo retângulo (sem usar a peça de corte de forma: 0/2). Ele começa num tapete de palha: ali o chão não canta. Só a madeira pisada canta, sempre um instante depois do pé.
- **Cena 3:** o pé pousa em “pisou”, e um símbolo de pausa segura a cena enquanto a voz explica o evento; o canto só sai em “cantou”. A seta ao contrário saiu, para não ensinar a ordem errada.
- **Cena 4:** entrou o computador que dorme, acorda com o evento e devolve a ação. A senha é só bolinhas.
- **Cena 5:** o ninja sai de trás de uma moita em “mexeu”; a onda chega à lente, e só então os olhos acendem. A lente fica tampada até “sensor”.
- **Cenas 6 e 7:** a maquete é a sala numa moldura, com um boneco cinza (“alguém”). O relógio passa das 18h antes de a porta abrir. Na 7, cada ação acontece na maquete depois do evento, e a ficha voa para o encaixe.
- **Cena 8:** nomes do `js/blocos.js` (gavetas Mostrar, Se, Comparar, Variáveis, Eventos; “quando acontecer … / faça”, “mostrar na tela”). Lista da setinha: código certo, código errado, a porta abre depois das 18h. No fim a porta abre duas vezes, e o bloco roda duas vezes.
- **Cena 9:** o ninja espera atrás da porta e aparece pelo vidro. A prancheta da Júlia tem 4 linhas (tarde, noite, código certo e uma vazia: a terceira regra).
- **Cena 11:** a caixinha vai de 0 a 1, como a voz (“soma mais um”). Aparece também “definir erros para 0”.
- **Cena 12:** o portãozinho virou a pergunta da condição: “1 = 3? não”, “2 = 3? não”, “3 = 3? SIM!”. O ▶ Rodar volta a caixinha a 0 antes do novo teste.
- **Cena 13:** **sem corda** (uma criança poderia imitar). O disfarce do ninja é um vaso de bambu. As três regras funcionam de novo, uma por vez. Relógio em 19:30: a regra 1 só vale depois das 18h.
- **Cena 14:** três cartões lado a lado, cada um com QUANDO e FAÇA.
- **Despedida:** o sapo pisca um olho, pula na passarela, e a tábua canta.
- **Professor** na sala em todas as cenas da brincadeira. Nenhuma arma, nenhuma altura.
- **Sirene:** a luz vai e volta 0,8 vez por segundo, sem piscar.
- **Efeitos:** pullback 1/2 (13) · match cut 0/2 · letra-janela 1 · glitch 0 · holofote 2 (5 e 10) · rastro na ficha que voa (7). Nenhuma peça 3D e nenhum emoji do sistema.
- **Personagem em cena:** Rafa ou Júlia em todas.
- **Cada quadro começa com o pincel zerado:** 40 tempos pedidos sozinhos, em página nova, saíram idênticos aos pedidos em sequência.
- **Legenda (trocas):** 18h, 3 vezes, 3 erros, “Alterar erros por 1”, “mais 1”, “igual a 3”.

### Depois do júri (30/12/2026, nota 8,0)
- **Condição (12):** o cartão ficou neutro, sem ✓: “se for verdadeira → faz a ação”, “se for falsa → não faz”. O ✓ só aparece no teste, em “3 = 3? SIM!”.
- **Um ✗ por erro:** no teclado, o erro é só o visor vermelho; os ✗ ficam no placar da parede (3 nas cenas 6, 7, 12 e 13; 6 na cena 10). O celular mostra AVISO, sem ✗.
- **Regra antes do erro (11):** em “Errou o código?”, só o bloco acende, e o teclado está vazio. Depois que “alterar erros por 1” encaixa, o Rafa digita, erra, o bloco acende e vem o +1.
- **Mostrar na tela = tocar a sirene (8):** a sirene da maquete acende junto com cada “SIRENE!” da telinha, nas duas vezes.
- **Lista da setinha (8):** abre em “evento” e fica até “coloque”, cerca de 1,5 s. O bloco laranja vem por baixo, sem cobrir “quando acontecer”; o raio encolhe ao chegar.
- **Cena 1:** em “disparou”, a sirene está inteira na tela, com a dupla mais afastada; só depois a câmera fecha nos rostos. A Júlia aparece inteira ao lado do monitor. O quadro verde MISSÃO fica na parede nas cenas 1 e 2.
- **Celular quietinho (10):** plano mais aberto, com o Rafa inteiro, foco de luz no celular e no professor, e o placar fora do plano. A prancheta segue na mão da Júlia nas cenas 10 e 11.
- **Caixinha (11):** um contorno tracejado com “?” ocupa o lugar até a voz dizer “caixinha”.
- **Lua (2 e 3):** numa janela só.
- **Cena 3:** uma seta azul liga EVENTO à tábua pisada, e a pausa fica ao lado da tábua.
- **Cena 6:** o pergaminho e a dupla se ajeitam antes; o painel e a maquete entram depois.
- **Painel e relógio** mais baixos, longe do pergaminho; “Apresentar” longe do rolo; o ícone da porta diz “18h”.
- **Cena 13:** a Júlia não cobre mais a terceira regra; o celular segue apitando até “rendeu”.
- **Outros:** título da 14 já na entrada · ninja inteiro na tela do jogo · dupla do final um pouco menor, longe do botão · mão da Júlia dentro do quadro na 4.

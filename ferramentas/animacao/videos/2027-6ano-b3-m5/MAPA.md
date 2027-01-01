# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 5 · Listas e tipos de dados: o varal do polvo goleiro!

**Mundo (uma frase):** na final do futebol de praia, as oito luvas de um **polvo goleiro** secam num **varal com pregadores numerados**: cada luva tem o seu lugar na corda (a lista), e o tipo de cada valor decide o que o programa consegue fazer com ele.

Personagens fixos da série (6º): **Lara** (cabelo comprido, camiseta roxa com estrela; pensa e monta) e **Bruno** (cabelo preto cacheado e curto, camiseta azul, boné do time; tenta primeiro). Coadjuvantes: o **polvo goleiro** (laranja, bigodinho, não fala) e o juiz. Costura: o **siri que se finge de pregador**, no pregador 8, da cena 1 à 15.
Arco do Bruno: animado → apressado → sem graça → orgulhoso → confuso com o tamanho → campeão. Arco da Lara: preocupada → explicando → descobrindo → rápida → feliz.
História: problema (cada luva só serve num braço) → erro 1 (calçar de qualquer jeito: nó) → erro 2 (as oito luvas num texto só) → descoberta (lista, item, posição, tamanho) → corrida contra o relógio (para cada) → vitória (o siri defende o pênalti).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 5 inteira) e com as atividades (`m5`) em 31/12/2026.

**Regra do jogo:** no alto, sempre no mesmo lugar, oito bolinhas numeradas de 1 a 8 com o rótulo **LUVAS NO BRAÇO CERTO**. 0 de 8 (cenas 1 a 9) · 1 de 8, a bolinha 3 (cena 10 em diante) · 8 de 8 (cena 13). Os números do varal, dos braços e das bolinhas são os mesmos.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js` com o Blockly do portal):**
| Cena | Programa | O que a Tela do programa mostra |
|---|---|---|
| 4 | mostrar 5 + 1 · mostrar criar texto com “Super” e “polvo” | 6 / Superpolvo |
| 5 | não vai para a Tela: usar o bloco **se** com a luz do sim ou do não (ver Dúvida 1) | — |
| 6 | definir luvas para “listradaxadrezfofinhafloridaremendadadouradaestreladade bolinhas” · mostrar luvas | a palavra comprida, inteira |
| 8 | definir **varal** para **criar lista com** listrada, xadrez, fofinha, florida, remendada, dourada, estrelada, de bolinhas | (nada: só guarda) |
| 10 | mostrar **em lista varal obter nº 3** | fofinha |
| 11 | mostrar **tamanho de** varal (o da gaveta 📝 Listas) | 8 |
| 12 e 13 | **para cada item na lista varal, faça:** mostrar item | as oito luvas, uma por linha, na ordem |

**Não pode aparecer na voz nem na tela (respostas):** a lista frutas (maçã, uva, caju) e os seus itens 1, 2 e 3 e o tamanho 3 · a chamada “Presente, …!” e a da excursão · somar a lista com total (10, 15 e 7) · a lista lanches · as listas cores e notas do Turbo · a tabela de tipos do Básico (15, “Ana”, “bom dia”, verdadeiro e falso já classificados). Por isso o vídeo **não soma** itens de lista e usa oito itens inventados.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A câmera corre pelo varal, na areia, com as oito luvas balançando; **LISTAS** com o varal dentro das letras; subtítulo amarelo “O VARAL DO POLVO GOLEIRO”; faixa “Prof. Welington Laignier” | parallax · track matte em LISTAS |
| 1 | Final do futebol de praia!… Piscou? | T2 Problema | Personagem atuando | Bandeirinhas e gol na areia; o polvo mostra os oito braços, com números; cada luva acende junto com o braço do mesmo número; os pregadores de 1 a 8; o oitavo, cor-de-rosa, pisca um olho | parallax · aproximar no pregador 8 |
| 2 | Faltavam dez minutos… cara de goleiro | T2 Erro (comédia) | Personagem atuando | Relógio com 10 min; Bruno tira as luvas do varal e calça em qualquer braço; os braços se enrolam; o polvo vira um laço de presente e pisca, tonto | motion blur nas luvas · aproximar no laço |
| 3 | Era preciso guardar a ordem!… dá para fazer | T5 Conceito | Personagem + tela | Lara abre o computador embaixo do guarda-sol; valores soltos na tela ganham etiquetas coloridas; **TIPO DE DADO** | mask reveal em TIPO DE DADO |
| 4 | Número dá para… superpolvo! | T5 Conceito | Adesivo | Cartão 🔢 NÚMERO: 5 + 1 = 6; cartão 🔤 TEXTO: “Super” e “polvo” se juntam; o polvo aparece de capa, ainda com o nó | split text nos cartões |
| 5 | E existe o tipo lógico… Falso | T5 Conceito | Adesivo + personagem | Cartão ✅ LÓGICO com uma chave de duas posições, verdadeiro e falso; a mão aperta as luvas, nem uma gota: verdadeiro; o polvo puxa o nó e nada: falso | mask reveal em LÓGICO |
| 6 | O Bruno teve uma ideia… um texto só | T2 Erro 2 | Tela viva + personagem | Bruno digita tudo emendado; ▶️ Rodar; a palavra sai da tela e atravessa a praia; ele tenta agarrar a terceira luva, e a palavra vem inteira | pullback na palavra (1/2) |
| 7 | Para guardar várias coisas… no seu pregador! | T12 Descoberta | Objeto → conceito | Uma caixinha com nome; ela se estica e vira uma corda com oito divisões; as luvas voltam sozinhas para o varal, cada uma no seu pregador; o nó do polvo se desfaz; cartão 📝 LISTA | match cut caixinha → varal (1/2) · mask reveal em LISTA |
| 8 | Na gaveta Listas… na variável varal | T7 Tela viva | Editor redesenhado | Gaveta 📝 Listas; **criar lista com**; ⚙️ abre e vai a oito espaços; o polvo aponta as luvas e as palavras entram; **definir varal para** abraça a lista | glow na gaveta e na engrenagem |
| 9 | Cada valor da lista… é a posição | T5 Ideia-chave | Adesivo no varal | Os três primeiros pregadores enormes; a luva acende em ITEM, o número acende em POSIÇÃO; 2 s de respiro com a frase “ITEM = a luva · POSIÇÃO = o número” | holofote no pregador · mask reveal |
| 10 | E para pedir uma só?… riu de cócegas | T7 → T2 | Tela viva + personagem | **em lista varal obter nº 3** dentro do mostrar; ▶️; a tela mostra fofinha; a luva 3 desliza para o braço 3; cócegas; bolinha 3 acesa | **plano assinatura:** a câmera viaja da tela, pela corda, até o braço 3 |
| 11 | Falta alguma?… oito braços | T5 Conceito (comédia) | Personagem + tela | Bruno estica uma luva reserva com etiqueta G; Lara balança o dedo aberto da mão inteira; **tamanho de varal**; um contador passa pelos oito pregadores; 8 | — |
| 12 | O juiz já olhava… um de cada vez | T7 Tela viva | Editor + relógio | Um minuto no relógio; gaveta 👉 Para cada; o bloco abraça o mostrar; uma luzinha anda de pregador em pregador, parando em cada um; **UM DE CADA VEZ** | glow na luzinha |
| 13 | Listrada, vapt!… Missão cumprida! | T14 Vitória | Personagem atuando | As luvas voam em ordem para os braços, e a Tela ganha uma linha para cada; na oitava, o pregador abre os olhos: o siri; pênalti em câmera lenta; a bola fura na pinça e cai antes da linha; 8 de 8; confete | motion blur na bola · pullback (2/2) |
| 14 | Onde eu uso isso?… valor lógico! | T15 Onde eu uso | Adesivos do dia a dia | Lista de compras sendo riscada; chamada com linhas sem nome; playlist inventada, com 1, 2, 3 ao lado das músicas; pergunta na tela com SIM e NÃO | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 5”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o siri, de medalha, volta para o varal e pisca | — |

**Contagem:** 16 cenas · 558 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** correr pelo varal (0), aproximar no pregador (1) e no laço (2), afastar da palavra (6), viajar da tela ao braço (10, assinatura), câmera lenta e afastar (13).
**Personagem em cena:** 1, 2, 3, 5, 6, 7 (Lara ao lado), 8, 10, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** programa, valor, tipo de dado (3) · número, texto (4) · lógico, condição (5) · variável, lista (7) · criar lista com (8) · item, posição (9) · obter nº (10) · tamanho (11) · para cada (12) · playlist (14).
**Perguntas rápidas:** 1 → cena 7 · 2 → cenas 9 e 10 (outra lista) · 3 → cena 11 (outra lista) · 4 → cena 4 (“nome é texto”) · 5 → cena 5.
**Legenda (trocas sugeridas):** `4: [["superpolvo", "“Superpolvo”"]], 10: [["obter número", "obter nº"]]`.

**Testes da metáfora:**
- A corda é uma variável só, com vários valores em ordem; o primeiro pregador é o 1, como no editor.
- Pegar o item 3 **não tira** a luva da lista: o bloco obter só lê. Na 10, o braço 3 recebe a luva, e no pregador 3 fica a silhueta dela, com a palavra “fofinha” (o item continua na lista). Por isso o tamanho segue 8 na cena 11.
- O número do pregador é a posição, nunca um número escrito na luva (número de camisa não serve para fazer conta).
- “Tamanho” é a quantidade de itens, e não P, M ou G: a piada da cena 11 é o erro mais comum.

**Cuidados de montagem:**
- Contar sempre oito luvas, oito braços e oito pregadores. O siri é o oitavo pregador desde a cena 1, parado, com um piscar só; **sem** seta nem nome até a 13.
- As luvas 1, 2 e 3 (listrada, xadrez, fofinha) têm desenho bem diferente, igual do começo ao fim.
- Na cena 5, o polvo ainda está com o nó; ele se solta na 7, antes do braço 3 ser usado.
- Na cena 13, só as três primeiras são ditas; as outras cinco passam na tela, com a linha de cada uma.
- A oitava luva entra no braço com o siri na ponta; quem fura a bola é ele.
- A tela da cena 11 mostra “8”, e não “tamanho: 8”.

**Segurança:** a história é toda na areia, longe da água; ninguém encosta no siri de verdade (ele só mexe com a luva e a bola); o varal fica na altura das crianças, e ninguém brinca com a corda.
**Peças 3D sugeridas (só objetos):** luva fofinha, pregador, bola.

**Dúvidas (para o professor):**
1. No editor, mostrar um valor lógico na tela escreve **true** e **false**, em inglês, e não “verdadeiro” e “falso” (rodei para conferir). Nenhuma atividade da missão mostra isso, mas um aluno curioso pode tentar. Por isso a cena 5 não usa a Tela do programa.
2. A apostila chama o bloco de “obter nº”; no editor ele aparece inteiro como “em lista … obter nº …”. O vídeo mostra o bloco inteiro.
3. As gavetas 🔤 Texto e 📝 Listas têm, cada uma, um bloco escrito “tamanho de” (um conta letras, o outro conta itens). Nas atividades com as duas gavetas, vale lembrar o aluno de usar o da gaveta Listas.
4. Polvo goleiro, siri e partida são inventados.

**Revisão independente (31/12/2026):** trocas de texto feitas na voz; vale o `falas.txt`. Se uma linha da tabela citar a frase antiga, siga a voz.

## O que mudou na montagem (31/12/2026)
- **Mundo único:** uma praia só do começo ao fim, da esquerda para a direita: computador do time embaixo do guarda-sol, varal, gol com o polvo e a torcida. O mar fica ao fundo, atrás das dunas. A corda passa acima da cabeça das crianças, com as luvas ao alcance da mão.
- **Polvo:** laranja, bigodinho, faixa do time (verde e amarela) na testa. O número fica numa munhequeira branca em cada braço, na ordem do leque: 1 em cima à esquerda … 8 em cima à direita. No nó, cada luva está num braço errado (nenhuma cai no certo por acaso), e o desenho é sempre o mesmo da cena 2 à 7.
- **Luvas:** penduradas pela ponta dos dedos. Assim, quando a oitava entra no braço, o siri fica mesmo na ponta. 1 vermelha e branca, 2 xadrez azul, 3 roxa e fofinha, 4 verde com flores, 5 azul com remendos, 6 dourada, 7 azul-escura com estrelas, 8 turquesa de bolinhas.
- **Bloco “na lista … obter nº …”:** o editor de verdade escreve **“na lista varal obter nº 3”** (conferido no Blockly do portal, `lib/blockly/pt-br.js`), e não “em lista”. O vídeo mostra o nome real, que é também o que a voz diz. Os outros nomes e as cores saíram da mesma conferência.
- **Cena 1:** o gol começa vazio; o polvo cai na areia em “polvo”. Depois, uma linha pontilhada liga cada luva ao braço do mesmo número. O placar entra em “serve”.
- **Cena 3:** três valores (5, “polvo”, verdadeiro) com a etiqueta “tipo: ?”: os nomes dos tipos só aparecem nas cenas 4 e 5.
- **Cena 4:** entrou “gol” + “aço” = “golaço” em “juntar e mostrar”. Nome, palavra e frase: “Bruno”, “gol”, “Vai, polvo!”.
- **Cena 5:** a chave fica no meio, sem cor, entre uma resposta e outra. Bruno aperta a luva da ponta do nó: “nem uma gota!”.
- **Cena 6:** Bruno pega a “fofinha” com uma redinha de praia (ele não alcançaria a palavra); a palavra vem inteira. No fim ela ganha as aspas do bloco de texto: um texto só. Duas medidas mostram que ela é mais comprida que o polvo.
- **Cena 7:** a caixinha já traz o nome “varal”. A etiqueta “tipo: texto” é riscada em “tipo” e vira em “outro”.
- **Cena 8:** à direita, o varal desliza e a luva da vez para no meio; o polvo aponta com o braço do mesmo número.
- **Cena 10 (plano assinatura):** o editor fica dentro da tela do computador. A câmera sai dela, segue uma luz pela corda (1, 2, 3) e acompanha a luva até o braço 3, sem corte. No pregador 3 fica a silhueta com a palavra “fofinha”.
- **Cena 11:** um contador soma os oito pregadores (o 3 conta, com a silhueta) antes de o programa rodar.
- **Cena 12:** “uma por uma” são oito blocos iguais. Depois, a luzinha para nos oito pregadores, e um quadrinho mostra o valor de item em cada parada. Nada aparece na Tela do programa antes do clique em Rodar, na 13.
- **Cena 13:** no varal ficam as silhuetas (a lista não muda). A bola contorna as luvas de 1 a 7, na ordem. O siri fura a bola, e ela cai murcha na areia, na frente da linha; só então a linha acende com o nome.
- **Cena 14:** lista: arroz, sabonete, escova, leite. Playlist: Onda Boa (Trio Coqueiro), Gol de Areia (Banda Chinelo), Samba do Siri (DJ Maré), tudo inventado.
- **Despedida:** o siri, de medalha, dança no varal sem largar a oitava luva, fecha as garras, vira pregador e pisca.
- **Efeitos:** pullback 2/2 (6 e 13) · match cut 1/2 (7) · letra-janela 1 · glitch 0 · holofote 1 (o siri, na 13) · rastro nas luvas que voam (2, 7, 10 e 13). Sem peça 3D: luva, pregador e bola dobram, enrolam e murcham durante a cena.
- **Personagem em cena:** Lara ou Bruno em 12 das 16 (fora: 0, 4, 9 e 14).
- **Som:** nenhum efeito passa da voz (medido em janelas de 0,4 s, com a voz falando).
- **Legenda (trocas):** 4: “Superpolvo” entre aspas · 10: “obter nº” e “o nº 3”.
- **Cada quadro começa com o pincel zerado:** 50 tempos em ordem inversa e 17 em página nova saíram idênticos.

### Depois do júri (31/12/2026, nota 8,0)
- **Chave do lógico (5):** volta ao meio, cinza, assim que a pergunta troca para “O polvo desfez o nó?”. O suor fica colado na testa.
- **Oito luvas até o fim (15):** o siri nunca larga a luva 8; dança, vira pregador e pisca.
- **Gol mais alto, com a linha na areia na frente do polvo** (em todas as cenas). Na 13, a bola passa rente às luvas 1 a 7 sempre dentro das traves; o siri fica uns 80 px abaixo do travessão e inteiro abaixo do placar.
- **Linha do gol:** acende com a seta de 221,1 a 223,3 s; a bola murcha está na areia, do lado de cá dela.
- **Rosto do polvo** livre da legenda em todos os planos (nó, siri e pênalti). Câmera do pênalti: juiz e Lara inteiros ou fora do quadro; o adversário sai correndo.
- **Cena 1:** Lara e Bruno afastados. **Cena 2:** no close do nó, os dois saem do quadro.
- **Cena 4:** molduras tracejadas esperam o que a voz vai dizer; “Super” e “polvo” aparecem grandes à direita e se juntam no polvo de capa.
- **Cena 6:** Bruno entra e sai andando do editor. **Cena 7:** luvas longe do título; dupla fora da legenda. **Cena 8:** “8 espaços” não cobre os espaços; Lara longe da luva.
- **Blocos:** “definir varal para” com folga antes do bloco roxo, como no editor.
- **Cena 9:** varal mais alto, faixa fina embaixo das luvas, textos centrados, brilho só dentro da faixa.
- **Cena 10:** o Bruno do editor sai antes de a câmera mergulhar para fora. **Cena 11:** a luva G fica nas mãos, no peito, e é guardada depois do “Não, Bruno!”. **Cena 12:** o painel “uma por uma” fica sobre a praia vazia, sem tapar o polvo.
- **Cena 13:** varal acima da Tela do programa; a passagem para o pênalti é uma cortina.

**Voz (31/12/2026):** o programa de conferência ouviu “povo” no lugar de “polvo”; o professor ouviu e confirmou: é “polvo”. Não regravar.

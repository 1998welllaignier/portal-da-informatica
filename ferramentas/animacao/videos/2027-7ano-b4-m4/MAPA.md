# 🗺️ Mapa do vídeo · 7º ano · Missão 4 · Produto digital, gravar e montar: o desfile que começou pelo fim!

**Mundo (uma frase):** numa **avenida em festa**, cada trecho gravado vira um **carro enfeitado** e desfila: o que foi gravado de qualquer jeito desfila apertado, sem rosto e fora de ordem, até a dupla regravar o que precisa e abrir as **cinco bandeiras da montagem**.

**Por que não a cozinha de cinema da ideia do diretor:** cozinha, receita e comida já foram o mundo de quatro vídeos (robô Pé da Letra, pastelaria, rodízio e, agora, o concurso de bolos reservado ao 9º ano). O desfile nasce do próprio assunto: a **linha do tempo é uma avenida**, em que uma coisa vem depois da outra, e é um lugar que se percorre em profundidade.
**O projeto inventado:** o vídeo “Plante uma Árvore!” (o calor · a rua sem sombra · a arvorezinha · o fim). Diferente do celular da apostila e da torneira da Missão 3. **Longe** do Desfile dos Bonecos Gigantes (8º, 4º bim., M3): lá, bonecos com gente dentro são contas; aqui não há boneco gigante nenhum, só **carros enfeitados**, feitos de trechos de vídeo, e a avenida é a linha do tempo. **Longe** também da Corrida dos Carrinhos Malucos (8º, 2º bim., M5: ninguém corre, não há piloto, pneu nem boxe), do desfile de moda do ateliê (6º, 2º bim., M3) e da praça da banda (7º, 3º bim., M7).

**Personagens fixos da série (7º):** **Duda** (cabelo longo; acha a causa de cada defeito) e **Caio** (cabelo curto; arco: confiante → envergonhado → empenhado → orgulhoso). Coadjuvantes: os **quatro carros do filme** (leves, de papelão e papel crepom, com uma figura grande em cima), o **Enrolão** (um novelo de fitas coloridas, redondo e fofinho, com olhos e sorriso; simpático) e a **plateia** (as mesmas oito pessoas nas arquibancadas baixas).
**Regra do jogo:** no arco da avenida, **cinco bandeiras enroladas**, com o rótulo **MONTAGEM** (aparecem na cena 2, sem nome). Abrem-se na palavra: IMPORTAR (8) · ORDENAR (9) · CORTAR (10) · TEXTO E SOM (11) · EXPORTAR (12).
**Elemento que costura:** o Enrolão, a **enrolação na fala** (“tipo assim…”). Anda no meio dos carros, entra escondido no editor, é cortado, vira plateia e é o último a ir embora.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-4bim.md`, Missão 4 inteira), com as atividades (`dados/atividades/informatica-7ano-2027-4bim.js`, m4, revisão, recuperação e melhorias) e com o simulador do editor (`js/simvideo.js`).

## Os carros (sempre os mesmos quatro)
| Cena do filme | Carro enfeitado | Defeito na 1ª vez | O que resolve (cena do vídeo) |
|---|---|---|---|
| 1, o calor | um sol grande e um Caio de papelão com um leque | espremido, fininho feito macarrão | celular deitado (3) |
| 2, a rua sem sombra | uma ruazinha de casas, com um gato procurando sombra | perseguido pelo liquidificador | lugar silencioso (5) |
| 3, a arvorezinha | um Caio de papelão com uma muda num vaso | sem rosto, só sombra | luz de frente (4) |
| 4, o fim | uma árvore com a placa FIM | fala, e ninguém ouve | celular perto (5) |

Ordem do desfile errado (1 e 2): **4, 1, 3, 2**. Ordem certa (9 e 13): **1, 2, 3, 4**.

## 🌍 A avenida (planta vista do alto)
```
 fundo (Z grande)
   GALPÃO DO EDITOR com o PORTÃO
             |
      ARCO com as cinco bandeiras (MONTAGEM)
   casinhas  |   AVENIDA = LINHA DO TEMPO   |  casinhas
             |   (faixas pintadas no chão)  |
   plateia   |                              |  plateia (banco vazio do Enrolão)
             |   cadeiras da dupla          |
 frente (câmera)
```
- **Voo assinatura (9):** vista do alto, a avenida vira a faixa do editor, com os quatro trechos lado a lado; a câmera desce por dentro dela, passa pelo arco e anda com os carros na ordem certa.
- As gravações (3 a 6) são mini cenas em cartões: sala, quintal e cozinha. A avenida fica esperando atrás.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece (na ordem da voz) | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Avenida enfeitada, arco ao fundo, um carro enfeitado visto por trás; **MONTAR** com o desfile dentro das letras; subtítulo amarelo “O DESFILE QUE COMEÇOU PELO FIM!”; faixa “Prof. Welington Laignier” | parallax · track matte em MONTAR |
| 1 | Nesta avenida… embora | T2 Situação + piada | **Avenida em perspectiva** | Um quadradinho de vídeo sai de um celular, cresce e vira carro enfeitado; a dupla na beira da avenida, celular na mão: PLANTE UMA ÁRVORE!; o portão abre; vem o carro da árvore com a placa **FIM**, enorme (2 s); as oito pessoas se levantam e pegam as bolsas | parallax |
| 2 | Esperem, tem mais!… enroladas | T2 Erro | Comédia | Um de cada vez, com 2 s para cada: o fininho feito macarrão, com o Caio de bochecha amassada e sobra de avenida dos dois lados; o do Caio sem rosto, só contorno; o da rua, fugindo de um liquidificador de perninhas; o Enrolão no meio deles, embaraçando as fitas dos enfeites, “tipo assim…”; a câmera sobe ao arco: cinco bandeiras enroladas, rótulo MONTAGEM | aproximar em cada carro |
| 3 | A Duda entendeu… aperto! | T5 Causa e conserto | Lado a lado | Lembrança: celular em pé; no computador, a imagem fina no meio de uma tela **colorida e vazia dos lados (nunca preta)**; a Duda deita o celular: **HORIZONTAL**; a imagem se abre até as bordas; o carro macarrão desamassa, pof!, e ocupa a avenida inteira | match cut (1/2): celular em pé → deitado |
| 4 | O sem rosto?… nariz ali! | T5 Causa e conserto | Mini cena | Sala: janela clara atrás do Caio, rosto escuro; a luz e ele trocam de lado (**ele** dá meia-volta); o rosto acende, e o nariz surge por último; etiqueta LUZ DE FRENTE | glow no rosto |
| 5 | O liquidificador?… forte | T5 Causa e conserto | Mini cenas | Cozinha: um adulto faz vitamina, e o balão da fala treme; porta fechada, sala quieta: SILÊNCIO; no carro da placa, a árvore mexe a boca, balão minúsculo; o celular chega mais perto (numa mesa, sobre livros), e o balão cresce: PERTO | — |
| 6 | Vamos gravar… aparecer | T5 Conceito | Adesivo | Quatro quadrinhos separados; um cai e só ele é refeito; **TOMADA** = cada gravação da mesma cena (3 s); três tomadas da arvorezinha, e a melhor ganha uma estrela; por fim, a Duda mostra a câmera **abaixada** e pergunta; a pessoa faz que sim: **AUTORIZAÇÃO** | mask reveal em TOMADA |
| 7 | Com as tomadas boas… montagem! | T5 Conceito | Tela viva → avenida | Janela simples, sem marca: **EDITOR** = programa que junta, corta e arruma vídeos ou áudios (3 s); crachá EDITOR também na Duda; a janela vira o galpão no fim da avenida, e as cinco bandeiras balançam, ainda sem nome | match cut (2/2): janela → galpão |
| 8 | Primeira bandeira… Tipo assim… | T7 Passo | Avenida + janela pequena | **IMPORTAR** = trazer os arquivos gravados para dentro do programa; as quatro tomadas boas passam pelo portão, com rosto, tamanho e voz; um novelo colorido atrás do último carro: “tipo assim…” | mask reveal em IMPORTAR |
| 9 | Segunda: ordenar… o fim | T7 Passo | **Voo assinatura** | ORDENAR; vista do alto: a avenida = **LINHA DO TEMPO**, a faixa em que os trechos ficam em ordem (3 s); os carros trocam de lugar: o calor, a rua sem sombra, a arvorezinha, o fim; a câmera desce e entra com eles | mask reveal em LINHA DO TEMPO · pullback (1/2) |
| 10 | Terceira: cortar… daqui! | T7 Passo + piada | Comédia | CORTAR = tirar um pedaço que sobra; um trecho vazio e parado some do começo da faixa; o pedaço com o Enrolão se solta, e a faixa se fecha; ele rola até o lugar vazio da plateia e, com calma, termina a frase: “Tipo assim… é bem melhor daqui!” | motion blur no “zip” |
| 11 | Quarta: texto e som… fez | T7 Passo | Avenida | TEXTO E SOM; faixa com o título PLANTE UMA ÁRVORE!; **LEGENDA** = texto na tela com o que está sendo falado (3 s), embaixo do Caio de papelão que fala; uma moça na plateia lê e sorri; notas musicais com a etiqueta MÚSICA LIVRE · CRÉDITO: autor | mask reveal em LEGENDA |
| 12 | Quinta: exportar… arquivo | T7 Passo | Mudança de escala | EXPORTAR = salvar o trabalho pronto num arquivo (3 s); o desfile inteiro encolhe e entra numa caixinha; duas terminações: **.mp4** (vídeo) e **.mp3** (áudio); brilho só nas letras depois do ponto | pullback (2/2) |
| 13 | Aí, o Caio… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagens felizes | Etiqueta “video pronto agora vai” cai num mar de caixinhas iguais; etiqueta nova com quatro espaços: ANO · TURMA · EQUIPE · ASSUNTO; a caixa abre; desfile na ordem; chega a placa FIM: as oito pessoas e o Enrolão continuam sentados, aplaudindo; confete | confete |
| 14 | Onde eu uso isso?… grupo | T15 Onde eu uso | Adesivos do dia a dia | Bolo de aniversário na tela; trabalho em vídeo num computador; celular gravando um áudio | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 4”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** a avenida vazia, as cinco bandeiras ao vento, e o Enrolão sozinho no banco: “Tipo assim… é o fim!”; ele fecha os olhos e cochila, satisfeito; “Prof. Welington Laignier” | — |

**Contagem:** 16 cenas · 559 palavras. **Efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2. **Câmera:** seguir o primeiro carro (1), subir ao arco (2), voo do alto para dentro da avenida (9, plano assinatura), afastar até a caixinha (12), andar com o desfile (13).
**Personagem em cena:** 1, 3, 4, 5, 6, 7, 8, 9 (pequenos, na beira), 10, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** horizontal (3) · tomada e autorização (6) · editor (7) · importar (8) · linha do tempo e roteiro (9) · cortar (10) · legenda, música livre e crédito (11) · exportar, mp4 e mp3 (12).
**Perguntas rápidas:** 1 → cena 3 · 2 → cena 5 · 3 → cena 12 · 4 → cena 9 · 5 → cena 13.
**Legenda (trocas sugeridas):** `12: [["ponto mp4", ".mp4"], ["ponto mp3", ".mp3"]]`.

**Não entrega respostas (não pode aparecer na voz nem na tela):**
- Nomes de arquivo das atividades e da apostila (2027-7A-equipe-verde, “video final final2”, “video-novo-da-turma”, “novo-novo-video”): fora. O nome ruim é inventado, e o bom aparece só como **quatro espaços**, sem ano nem turma escritos.
- “Qual tomada usar?”: não mostrar duas tomadas lado a lado para escolher (rosto claro × escuro, moto × silêncio, em pé × deitado, fala inteira × erro). Na 6, as três tomadas já aparecem com rosto claro, deitadas; muda só o sorriso.
- **Faixas pretas:** entregam o Desafio “O que deu errado na gravação?”. Não podem aparecer **em cena nenhuma**, nem desenhadas: nada de tarja, parede ou borda preta dos lados da imagem, do carro ou do computador (cenas 2 e 3). O vídeo em pé é mostrado como imagem fina numa tela colorida.
- Defeitos do simulador: não repetir a ordem de lá. Aqui: 1 em pé, 2 barulho, 3 luz atrás, 4 longe. Nada de moto, de recreio nem de 5 segundos de silêncio.
- Dicas e motivos são conteúdo da tabela: cada um na sua cena, nunca em tabela de duas colunas.
- A ordem dos passos é cobrada no Básico, mas é o conteúdo central (lista e Resumo): a voz ensina com outro projeto.
- “Que botão do editor?”: não usar as frases dos cartões (“Tira esse ãããh do começo”, “Acabou! Salva em .mp4”).

**Testes da metáfora:**
- Carro enfeitado = trecho de vídeo. Consertar a gravação é **gravar outra tomada**, e não remendar o carro no editor: na 8, entram carros novos. Na 3, o carro que desamassa mostra o resultado do celular deitado, e não um conserto feito depois.
- Linha do tempo: quem vem primeiro na avenida aparece primeiro no vídeo. Por isso o desfile errado começa pelo fim.
- Cortar tira o pedaço **da faixa**, e a faixa se fecha. Nenhuma tesoura chega perto do Enrolão.
- Exportar junta tudo num arquivo só: a caixinha. O desfile volta quando a caixinha abre, como um vídeo que se assiste muitas vezes.
- Celular deitado: a tela do **computador** é larga. Não dizer que todo vídeo do mundo precisa ser deitado.

**Cuidados de montagem:** **o Enrolão é a enrolação na fala, o “tipo assim…” de quem está ganhando tempo; nunca alguém que gagueja:** ninguém repete sílaba, ninguém imita gagueira, e ele não é uma pessoa, é um novelo de fitas · avenida **fechada para o trânsito** (cavaletes nas pontas, vistos já na 1), crianças na beira, atrás da faixa · carros enfeitados sem motor, bem devagar, empurrados por adultos; **nenhuma pessoa em cima deles**, só figuras de papelão · desfile de festa da cidade, sem data, santo, partido ou escola de samba de verdade · os quatro defeitos iguais na 2 e nas cenas 3 a 5 · o Caio sem rosto é uma figura de papelão na **sombra**, sem nada de assustador · quem se grava é o próprio Caio; qualquer outra pessoa só depois do sim · liquidificador com tampa e com um adulto · as bandeiras ficam sem nome até a voz dizer · a plateia tem sempre oito pessoas, e um banco vazio até a 10 · o editor é uma janela inventada, sem nome nem ícone conhecido · nenhuma tela com ano ou turma · a legenda de mentira da cena 11 fica longe da legenda do vídeo · “tipo assim…” na tela sempre com reticências, uma vez por aparição.

**O que eu não tenho certeza (para o professor):**
1. **“Tipo assim…”:** aparece três vezes na voz e é a graça do vídeo. A apostila dá outro exemplo de pedaço que sobra (“ãããh”); a troca evita um som nasal, que já saiu errado na voz, e evita que pareça gagueira.
2. **Ano e turma no nome do arquivo:** a voz diz só as palavras “ano, turma, equipe e assunto”, tiradas do exemplo da apostila; nenhum ano de verdade aparece.
3. **mp4 e mp3:** a apostila não explica as letras; a voz explica para que serve a terminação. A frase “a terminação mostra o tipo do arquivo” é minha.
4. A apostila diz que o texto e o som trazem “títulos, legendas e música livre, com crédito”; “ajuda quem não ouve” é ideia das atividades.
5. Autorização não está no texto da Missão 4, só no da 3 e no da 5. Entrou em uma frase, por segurança.

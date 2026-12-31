# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 1 · Meu primeiro programa: o dinossauro que obedecia demais!

**Mundo (uma frase):** uma **escavação de fósseis**, de dia, em que cada bloco montado no computador do acampamento vira um **osso da coluna** de um dinossauro que acorda e faz, de cima para baixo, exatamente o que a coluna manda.

Personagens fixos da série (6º): **Lara** (cabelo comprido, camiseta roxa com estrela; investiga e conserta) e **Bruno** (cabelo preto cacheado e curto, camiseta azul e **chapéu de explorador**; tenta primeiro e pensa depois). Coadjuvantes: o **dinossauro** (só ossos, grandão e simpático, nunca assustador) e o **calango** (não fala; costura a história da cena 1 à 15).
Arco do Bruno: encantado → barulhento → concentrado → melancia na cara → sem entender → feliz. Arco da Lara: curiosa → explicando → segura → detetive → orgulhosa.
História: problema (faltam três ossos, e ele não acorda) → erro 1 (ordem trocada: melancia de boca fechada) → descoberta (sequência) → erro 2 (bloco solto) → vitória (a foto).
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 1 inteira) e com as atividades (`m1`) em 31/12/2026.

**Regra do jogo:** na coluna do dinossauro há **três vagas tracejadas**, com o rótulo **COLUNA** e a contagem 0 de 3. Aparecem na cena 1, igual em todas as cenas: 2 de 3 (cena 6) e 3 de 3 (cena 13). O editor (à esquerda) e a coluna (à direita) mostram sempre os **mesmos** blocos, na mesma ordem.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js`):**
| Cena | Programa (gaveta 📺 Mostrar, bloco “mostrar na tela”) | O que a Tela do programa mostra |
|---|---|---|
| 5 a 8 | morder a melancia · abrir a boca | morder a melancia / abrir a boca |
| 10 | abrir a boca · morder a melancia | abrir a boca / morder a melancia |
| 11 e 12 | os dois de cima e, **solto**, sorrir | no vídeo: abrir a boca / morder a melancia (⚠️ ver Dúvida 1) |
| 13 | abrir a boca · morder a melancia · sorrir | abrir a boca / morder a melancia / sorrir |

**Não pode aparecer na voz nem na tela (respostas):** “Olá!” e “Eu programo!” · “Meu nome é Bit” e “Eu gosto de programar” · os passos de escovar os dentes · as quatro linhas do bom-dia do robô · “Oi!”, “Tudo bem?”, “Tchau!”. O exemplo “Bom dia / Tchau” da apostila também ficou de fora, por ser parecido com o Desafio.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A câmera desliza pela escavação (barracas, pincéis, fitas); a terra treme com um ronco; poeira sai do chão; **PROGRAMA** com ossos dentro das letras; subtítulo amarelo “O DINOSSAURO QUE OBEDECIA DEMAIS”; faixa “Prof. Welington Laignier” | parallax · track matte em PROGRAMA |
| 1 | Numa escavação… veio espiar | T2 Problema | Personagem atuando | Lara e Bruno varrem a terra com pincéis e o esqueleto aparece, roncando; as três vagas da coluna piscam, uma por vez; a foto dos sonhos num balão; o calango sai de trás de uma pedra | parallax · holofote nas vagas |
| 2 | O Bruno tentou de tudo… um programa | T2 Erro | Personagem atuando (comédia) | Tampas de panela, grito com as mãos em concha: o dinossauro só vira de lado; a Lara acha a frase na tela do computador: “SÓ OBEDEÇO A UM PROGRAMA” | aproximar na tela |
| 3 | Algoritmo é… a gente manda fazer | T5 Conceito | Adesivo | Papel com três linhas de passos = ALGORITMO; o papel entra na tela e vira três blocos vazios = PROGRAMA; um bloco sai e fica grande = BLOCO, uma INSTRUÇÃO | match cut papel → blocos (1/2) · mask reveal em PROGRAMA |
| 4 | E o segredo do dinossauro… uma foto! | T4 Regra do jogo | Tela dividida | **Plano assinatura:** a câmera sai da tela do computador e revela o dinossauro inteiro ao lado; um bloco de exemplo, sem texto, brilha na tela e na vaga; “3 blocos · 3 ossos · 1 foto” | pullback (1/2) |
| 5 | Onde ficam os blocos?… hora do lanche! | T7 Tela viva | Editor redesenhado | As gavetas do editor; a 📺 Mostrar abre; o cursor arrasta o bloco; clica no texto e digita **morder a melancia**; uma melancia espera ao lado do Bruno | glow na gaveta |
| 6 | Arrastou outro bloco… Dois ossos | T5 Conceito | Tela viva + coluna | O segundo bloco gruda embaixo, com faísca; ENCAIXAR; digita **abrir a boca**; na coluna, dois ossos entram (cléc, cléc): 2 de 3 | mask reveal em ENCAIXAR · som de encaixe |
| 7 | Agora, o botão Rodar… Tela do programa | T7 → suspense | Tela viva → personagem | Clique no ▶️ Rodar o programa; RODAR = EXECUTAR; um olho, o outro; o dinossauro se levanta, a terra cai; um telão mostra a 📺 Tela do programa com as duas linhas | mask reveal em EXECUTAR · câmera sobe com ele |
| 8 | Primeira linha… já era tarde | T2 Erro (comédia) | Personagem atuando | A linha 1 acende: ele bate a melancia na boca fechada, ploft, no focinho, na testa e no chapéu; a linha 2 acende: abre a boca, vazia | motion blur na melancia · aproximar no rosto do Bruno |
| 9 | Que dinossauro maluco!… na ordem | T5 Conceito-chave | Adesivo | Uma seta desce pela coluna de blocos, um bloco aceso por vez; o dinossauro repete o gesto de cada um; **SEQUÊNCIA** | mask reveal em SEQUÊNCIA |
| 10 | A Lara arrastou… o resultado também! | T8 Processo | Tela viva + dinossauro | “abrir a boca” sobe para o alto; os ossos da coluna trocam de lugar junto; abre a boca, depois morde: nhac; os dois resultados lado a lado e, com 2 s de respiro: “MESMOS BLOCOS · OUTRA ORDEM · OUTRO RESULTADO” (uma linha por vez) | split text |
| 11 | Só faltava a foto!… pré-história | T2 Tensão | Personagem atuando | Bruno larga o bloco **sorrir** longe dos outros, já olhando para a câmera fotográfica; roda; dinossauro abre, morde e para sério; a coluna continua em 2 de 3 | som de grilo |
| 12 | A Lara contou… encaixado no programa | T12 Descoberta | Personagem + tela | Lara conta 1, 2; a terceira vaga vazia; a câmera desce ao chão: o osso, com o calango dormindo em cima; na tela, o bloco sorrir sozinho; placa **BLOCO SOLTO NÃO RODA** | holofote no osso · mask reveal na placa |
| 13 | Com licença, calango!… Missão cumprida! | T14 Vitória | Personagem feliz | O calango sai do osso de fininho; cléc: 3 de 3; abre, morde, sorri cheio de sementes; clique; a foto enche a tela: o calango no meio, de braços abertos; confete | match cut cena → foto (2/2) · pullback (2/2) |
| 14 | Onde eu uso isso?… estragar tudo! | T15 Onde eu uso | Adesivos do dia a dia | Quatro adesivos, um por frase: jogo inventado; celular com aplicativos inventados; despertador; receita (os ingredientes separados indo ao forno, com um “ops!”) | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 1”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o dinossauro abana o rabo, e o calango dorme de novo, agora na cabeça dele | — |

**Contagem:** 16 cenas · 556 palavras. **Efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2. **Câmera:** deslizar pela escavação (0), aproximar na tela (2), afastar da tela (4, assinatura), subir com o dinossauro (7), descer ao chão (12), afastar da foto (13).
**Personagem em cena:** 1, 2, 4 (pequenos, ao pé do dinossauro), 5, 6, 7, 8, 10, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** algoritmo, programa, bloco, instrução (3) · gaveta (5) · encaixar (6) · rodar, executar (7) · sequência (9) · bloco solto (12) · aplicativo (14).
**Como usar o editor (5 passos da apostila):** abrir a gaveta, arrastar, escrever (5) · encaixar (6) · rodar e ver a tela (7).
**Perguntas rápidas:** 1 → cena 9 · 2 → cena 10 · 3 → cena 3 · 4 → cena 12 · 5 → cena 7.
**Legenda (trocas):** nenhuma necessária.

**Testes da metáfora:** coluna de ossos = coluna de blocos: a mesma ordem, de cima para baixo · osso fora da coluna = bloco fora do programa · o dinossauro não adivinha nem corrige: ele faz o que a Tela mostra. Cuidado com o “obedece à tela”: o bloco se chama **mostrar na tela**; quem faz o gesto é o dinossauro, ao ler a linha.

**Cuidados de montagem:**
- Editor e coluna **sempre iguais**. Na 11, o osso “sorrir” já está no chão (dá para descobrir ao rever), mas **sem** brilho, seta ou nome até a 12.
- Na 11 e na 12, a Tela do programa mostra **só duas linhas**; “sorrir” não pode aparecer nela.
- A melancia da cena 8 é uma; as das cenas 10, 11 e 13 são outras (uma caixa de melancias ao lado explica).
- O texto do bloco é “mostrar na tela” + a frase; a gaveta é “📺 Mostrar”; o botão é “▶️ Rodar o programa”. O editor **não tem** bloco de início: não desenhar um.
- O bloco de exemplo da cena 4 fica sem texto: “sorrir” só aparece na 11.

**Segurança:** ninguém entra em buraco fundo nem mexe em ferramenta cortante; só pincéis; o dinossauro nunca ameaça ninguém.
**Peças 3D sugeridas (só objetos):** osso, melancia e câmera fotográfica (`maquinaFoto` já existe; `despertador` também).

**Dúvidas (para o professor):**
1. ⚠️ **O portal faz o contrário do que a apostila diz sobre o bloco solto.** Rodei o editor de verdade (`js/blocos.js`, função do botão ▶️ Rodar): um “mostrar na tela” solto **também roda** e a frase dele aparece na tela. A apostila, o V/F 4, o Básico 3, a Revisão e a dica do roteiro do professor (“mostre um bloco solto e rode: ele não aparece”) dizem que não roda. O vídeo segue a apostila (cenas 11 e 12). **Precisa ser resolvido no editor antes da aula**, senão a demonstração falha na frente da turma. Não mexi em nada.
   ✅ **Resolvido no editor em 30/12 (💻, versão junta, ainda não publicada):** bloco solto não roda mais. **No desenho das cenas 11 e 12:** o bloco solto aparece **cinza, com a letra legível**, e o aviso é “O bloco cinza está solto e não roda: encaixe no programa ou jogue na lixeira.” Encaixou, volta à cor normal. Conferir em `js/blocos.js` publicado antes de desenhar.
2. A apostila diz “(ou *app*)”. A voz fala só “aplicativo”, para não precisar de guia de pronúncia.
3. O aviso “nunca apague nem mexa nos arquivos dos colegas” (regra do laboratório) ficou fora do vídeo.
4. O dinossauro, o calango e a melancia são inventados, para divertir.

## O que mudou na montagem (31/12/2026)
- **Cenário único:** a mesma escavação em todas as cenas: barracas, computador do acampamento, tripé com a máquina fotográfica, caixa de melancias e a pedra do calango. O dinossauro fica sempre à direita, virado para a Tela do programa. Leitura da esquerda para a direita: programa → Tela → dinossauro.
- **Dinossauro de pé, com a coluna na vertical:** assim os ossos ficam de cima para baixo, como os blocos. Até a cena 7 ele dorme sentado num monte raso de terra (ninguém entra em buraco). As três vagas têm o encaixe dos blocos, e cada osso leva o nome do bloco. A placa COLUNA fica presa ao lado.
- **Cena 0:** o monte treme com o ronco, a terra cai e aparece só o alto da cabeça.
- **Cena 3:** a lista de passos é “tirar uma foto” (ligar a câmera, mirar, apertar o botão): combina com a história e não está em nenhuma atividade. As linhas voam para o computador e viram três blocos com o mesmo texto (feito à mão, sem a peça de corte de forma: 0/2).
- **Cena 4:** o osso de exemplo é um fantasma amarelo, sem nome; a contagem continua em 0 de 3.
- **Gavetas:** só Mostrar e Texto, as que a Missão 1 abre no portal.
- **Bloco que sai da gaveta:** o texto aparece vazio. No portal ele vem com uma frase que é resposta da Mão na massa.
- **Cenas 5, 6 e 12 (segunda parte):** a câmera desliza para a esquerda, e o editor fica maior, sem o dinossauro. Na 6 ela volta na fala “na coluna do dinossauro”, e os dois blocos voam e viram ossos.
- **Cena 7:** o clique é em “Rodar” (115 s); o calango corre do tripé até a pedra; cada linha entra na Tela quando a voz diz “seguir” e “os blocos”.
- **Cena 9:** fundo claro; os pedaços de melancia caem quando ele se sacode, e o calango come.
- **Cena 10:** os cartões se chamam PRIMEIRO TESTE e SEGUNDO TESTE. As três frases ficam até o começo da 11, para dar tempo de ler.
- **Cenas 11 a 13:** o osso cai ao lado do pé, sem nome, som forte nem brilho; o nome só aparece na 12. O bloco solto fica cinza a partir de “largou”, no mesmo lugar do editor nas três cenas. O aviso do portal só entra na 12.
- **Cena 13:** na foto, uma nuvem de poeira com “?” esconde o meio até “O calango!”.
- **Cena 14:** o forno está sozinho; os ingredientes entram separados, e o bolo sai estragado em “estragar”.
- **Cena 15:** ele senta e abana o rabo; o calango sobe pelo rabo e dorme na cabeça dele.
- **Efeitos:** pullback 2/2 (4 e 13) · match cut 0/2 · letra-janela 1 · glitch 0 · holofote 2 (1 e 12) · rastro nos pedaços que caem (8).
- **3D:** nenhuma peça nova; só `maquinaFoto`. Osso, melancia e despertador ficaram em 2D, porque voam, se quebram ou têm ponteiros que andam.
- **Personagem em cena:** 15 de 16 (fora: 14).
- **Primeira conferência:** 30 tempos pedidos sozinhos, em página nova, saíram idênticos aos da sequência; a voz fica acima dos efeitos do começo ao fim.

### Depois do júri (31/12/2026, nota 7,5)
- **Regra nova, vídeo inteiro:** a boca do dinossauro só abre, morde ou sorri quando a linha correspondente acende na Tela do programa. Fora disso, boca fechada e neutra (dormindo, ao levantar, na abertura, nos cartões da 10 e no final): a emoção vem dos olhos, das sobrancelhas, da cabeça, do rabo e das patas. O sorriso só existe a partir de “sorriu” (219 s) e na foto tirada em seguida.
- **1, 2 e 3:** boca neutra antes do Rodar (213,8), na SEQUÊNCIA, em “Só faltava a foto!” e depois do PLOFT. Na cena 9 entrou a Tela do programa, para os dois gestos dele seguirem a linha acesa.
- **4:** etiqueta da cena 8 virou HORA DO LANCHE. **5:** os painéis se apagam antes de a câmera andar (também nas cenas 7, 8 e 11).
- **6:** os “Z” nascem fora da ponta do focinho, do lado em que ele está virado, e somem durante a virada.
- **7:** a melancia da cena 5 virou pensamento do Bruno; a caixa está no cenário desde a 4; o calango fica no pé do tripé; o editor encolhe antes de passar por cima da dupla.
- **8 e 9:** a dupla entra correndo depois que a lista e o monitor saem; o bloco grande diz “mirar”, com UMA INSTRUÇÃO embaixo.
- **10:** cortina diagonal da abertura para a cena 1. **11 e 12:** folga igual em RODAR = EXECUTAR e entre as três frases e as setas; cabeças menores nos cartões.
- **13 e 14:** bloco solto mais perto, longe do aviso, e o cursor pega o bloco pelo alto. Só as gavetas Mostrar e Texto.
- **Cena 4:** clique no Rodar, um traço sem nome acende na Tela, e ele responde dormindo: levanta a pata e abana o rabo.
- **Outros:** câmera desliza da 1 para a 2 · calango só aparece quando espia · gaveta abre antes de cada bloco sair (5, 6 e 11) · a Tela só entra depois que o editor encolhe · tripé na 12 · monitor pequeno com o risquinho cinza · lixeira no editor · BLOCO SOLTO NÃO RODA em duas linhas, longe da mesa · calango e pedra inteiros na tela · “?” e rabinho mexendo na foto · ponteiros do despertador andando · “2 misturar” maior, com a tigela sem uso ao lado do forno · calango sobe pelas costas, longe da placa · osso solto cai sem poeira, com o calango perto do tripé até a 12.

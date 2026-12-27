# 🗺️ Mapa do vídeo · 9º ano · Missão 3 · Cifra de César: a mensagem secreta

**Mundo (uma frase):** o **acampamento das letras**, na Roma antiga: vinte e seis casinhas em **círculo**, uma para cada letra, e cada letra é um **soldado com o escudo pintado**; César grita um número (a **chave**) e todas marcham esse número de casas, então a mensagem se esconde quando os soldados avançam e reaparece quando eles voltam.

**Por que soldados e não só a roda de letras:** a apostila diz que a letra “anda casas”. O soldado que marcha mostra isso com o corpo, e o círculo resolve o Z sem precisar dizer que César usava uma roda (isso não seria verdade).

Personagens fixos da série (9º): **Rafa** (cabelo curto; manda o bilhete aberto e depois marcha para o lado errado) e **Júlia** (cabelo longo; cifra a pista). A outra equipe: três figurantes sem nome. Arco: apressados → passados para trás → curiosos → confiantes → confusos (“erre, á, gê?”) → correndo contra o tempo → vitoriosos.
Texto conferido com a fonte (`fontes/informatica-9ano-2027-2bim.md`, Missão 3 inteira) em 26/12/2026, e com as atividades (`dados/atividades/informatica-9ano-2027-2bim.js`, m3). **Cifras conferidas letra por letra por script**, com o alfabeto da apostila (26 letras, de A a Z):

| Na voz | Conta | Resultado |
|---|---|---|
| A com a chave 3 | passa por B, C e para em D | A → D |
| Z com a chave 3 | passa por A, B e para em C | Z → C |
| L com a chave 3 | passa por M, N e para em O | L → O |
| U com a chave 3 | passa por V, W e para em X | U → X |
| LUA, chave 3 | cifrar | OXD |
| OXD andando mais 3 (o erro do Rafa) | O → R, X → A, D → G | RAG |
| OXD voltando 3 | decifrar | LUA |
| OXD, chave 1 · chave 2 · chave 3 | força bruta | NWC · MVB · LUA |

**Acento:** a apostila só usa palavras sem acento (LUA), e a regra “sem acento e sem ç” aparece apenas no Turbo. A palavra do vídeo não tem acento, e a voz não fala disso.
**Não entrega respostas:** o vídeo usa só LUA/OXD, A → D e Z → C, que já estão na apostila; não aparecem na voz (nem devem aparecer prontas na tela) SOL, ESCOLA, CODIGO, VHJXUR, B → E, M → P nem X → A.
**Regra do jogo:** na cena 4, o círculo das 26 casas e a placa **CHAVE** com um espaço vazio; o 3 entra na cena 5; embaixo, dois trilhos com três vagas cada, TEXTO CLARO e TEXTO CIFRADO, que se enchem nas cenas 7 e 8 e acendem ao contrário na 10.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Um mensageiro a cavalo cruza a colina com um rolo de papel; as letras do rolo saltam e marcham pela estrada; **CÉSAR** com a marcha dentro das letras; subtítulo amarelo “SÓ LÊ QUEM TEM A CHAVE”; faixa “Prof. Welington Laignier” | parallax · track matte em CÉSAR |
| 1 | Caça ao tesouro… lido o bilhete! | T2 Problema | Personagem atuando | Pátio e corredor: o bilhete aberto passa por cinco mãos, e todos leem CORRE PARA A HORTA!; na horta, a outra equipe balança a pista; os dois murcham | motion blur no bilhete · aproximar no rosto |
| 2 | Eles precisavam de criptografia… um general | T5 Conceito | Adesivo | O mesmo bilhete, agora embaralhado, passa pelas mesmas mãos: caras de interrogação; só quem tem a chave sorri; título CRIPTOGRAFIA | mask reveal em CRIPTOGRAFIA |
| 3 | Bem-vindos à Roma antiga!… cifra de César | T3 → T4 Lugar | Mergulho → cenário em camadas | O bilhete enrola e vira um rolo de papel romano; a dupla cai numa estrada de pedra; César entrega o rolo a um mensageiro; um inimigo pega um rolo e não entende nada | match cut bilhete → rolo (1/2) · mask reveal em CIFRA DE CÉSAR |
| 4 | Imagine as letras como soldados… decifrar | T4 Sistema | Cenário visto do alto | **Plano assinatura:** a câmera sobe e revela as 26 casas em círculo; os soldados saem com A a Z nos escudos; placa CHAVE vazia; todos dão um passo juntos | pullback (1/2) · mask reveal em CHAVE |
| 5 | Chave três. Marchem!… escreve dê | T5 Demonstração | Círculo, câmera baixa | O 3 encaixa na placa; o soldado A marcha: B, C, D (uma pegada em cada casa, contador 1, 2, 3); no papel, A vira D | glow na casa falada · som de passo |
| 6 | E o zê, a última letra?… zê vira cê | T5 Demonstração | Círculo | O soldado Z olha para a frente, com medo de cair num buraco; a câmera desliza e mostra o A logo depois; ele marcha A, B, C | som de passo · deslizar pelo círculo |
| 7 | A Júlia achou a próxima pista… mensagem secreta | T5 + T8 Processo | Círculo + trilhos | Júlia escreve LUA; L, U e A marcham um de cada vez, e as três vagas de baixo recebem O, X, D; título CIFRAR | split text nas três letras · mask reveal em CIFRAR |
| 8 | A mensagem normal… cara de paisagem | T5 Comparação | Adesivo (dois cartões) | TEXTO CLARO: LUA; TEXTO CIFRADO: OXD; a outra equipe vira o bilhete de lado, tenta ler e disfarça (o texto do bilhete fica sempre de pé na tela) | mask reveal nos dois nomes |
| 9 | O Rafa já tinha combinado… escondida ainda! | T2 Erro | Personagem atuando | Rafa manda os soldados O, X, D para a frente: R, A, G; os soldados olham para ele, sem entender; ele também | aproximar no rosto |
| 10 | Para decifrar, é o contrário… na normal | T5 Conceito | Círculo + trilhos | Os três voltam para O, X, D, dão meia-volta e recuam três casas; as vagas de cima acendem L, U, A; o contador desce 3, 2, 1; título DECIFRAR | mask reveal em DECIFRAR · glow |
| 11 | Mas a cifra de César tem um ponto fraco… úteis | T11 Número | Círculo visto do alto | Um soldado dá a volta inteira e para na própria porta: 26 = mesma letra (riscado); restam 25 chavinhas num chaveiro | holofote na casa de chegada |
| 12 | E a outra equipe percebeu!… muito mais fortes | T5 + T12 | Dossiê: três tentativas | A outra equipe gira o chaveiro: chave 1, NWC ✗; chave 2, MVB ✗; chave 3, LUA ✓ (susto); relógio correndo; no fim, um cofre moderno enorme ao lado do rolo romano | match cut chaveiro → relógio (2/2) · mask reveal em FORÇA BRUTA |
| 13 | Mas poucos minutos bastaram!… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Corrida pelo corredor da escola; atrás da pintura da lua, a caixa de bombons; a outra equipe chega e acha só o papel; a Júlia oferece o último bombom; confete | motion blur na corrida · pullback (2/2) |
| 14 | Onde eu uso isso?… que a de César | T15 Onde eu uso | Adesivos do dia a dia | Três adesivos: bilhete entre amigos com mapa do tesouro; porta de escape room com relógio; conversa de celular protegida por um cadeado | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 3”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** os soldados L, U e A marcham, fazem continência e saem de cena; “Prof. Welington Laignier” em destaque | — |

**Contagem:** 16 cenas · 558 palavras. **Efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2 (não há falha digital). **Câmera:** aproximar (1, 9), mergulhar no bilhete (3), subir e revelar o círculo (4, plano assinatura), girar com a marcha (5, 6), afastar (4, 13), deslizar pelo corredor (13).
**Personagem em cena:** 1, 2 (pequeno), 3, 4 (pequeno), 5 (pequeno, na arquibancada de madeira), 7, 9, 10, 13, 15 (10 de 16).
**Termos e onde são explicados:** criptografia (2) · cifra de César (3 e 4) · chave (4) · cifrar (7) · texto claro, texto cifrado (8) · decifrar (10) · força bruta (12) · *escape room* (14).
**Perguntas rápidas:** 1 → cena 4 · 2 → cena 5 · 3 → cenas 9 e 10 · 4 → cena 11 · 5 → cena 12.
**Legenda (trocas sugeridas, testadas com a regra do `nucleo.js`):** `5: [["letra á", "letra A"], ["bê, cê, dê", "B, C, D"], ["de á,", "de A,"], ["escreve dê", "escreve D"]], 6: [["o zê", "o Z"], ["do zê", "do Z"], ["á, bê, cê", "A, B, C"], ["zê vira cê", "Z vira C"]], 7: [["pista: lua", "pista: LUA"], ["O éle", "O L"], ["éme, éne, ó", "M, N, O"], ["letra u", "letra U"], ["vê, dáblio, xis", "V, W, X"], ["o á já", "o A já"], ["vira dê", "vira D"], ["ó, xis, dê", "O, X, D"]], 8: [["claro: lua", "claro: LUA"], ["ó, xis, dê", "O, X, D"]], 9: [["erre, á, gê", "R, A, G"]], 10: [["letra ó", "letra O"], ["para éle", "para L"], ["letra xis", "letra X"], ["para u", "para U"], ["letra dê", "letra D"], ["para á", "para A"], ["Lua!", "LUA!"]], 12: [["éne, dáblio, cê", "N, W, C"], ["éme, vê, bê", "M, V, B"], ["três: lua", "três: LUA"]]`.
**Na tela:** as letras cifradas aparecem sempre como letras grandes nos escudos; o nome por extenso (“éle”, “dáblio”) existe só no `falas.txt`.

**O que eu não tenho certeza (para o professor):**
1. **Pergunta rápida 3** (“Para decifrar, as letras andam mais casas para a frente”, Falso): está certa para quem usa a mesma chave, e o vídeo mostra isso. Um aluno esperto pode notar que andar mais 23 casas também decifra (3 + 23 = 26). É uma curiosidade, não um erro.
2. O alfabeto dos romanos não tinha as nossas 26 letras; por isso a voz diz “nosso alfabeto”. O acampamento em círculo é imagem nossa, e a voz diz “imagine”.
3. A outra equipe quebra a cifra e perde só porque chega depois. É de propósito: mostra que a cifra de César atrasa quem espia, mas não protege de verdade.
4. As letras estão escritas pelo nome para a voz não errar (“A” viraria artigo, e “OXD” viraria palavra). Na gravação, conferir no ouvido cada uma, principalmente “éle” e “dáblio”.

## O que mudou na montagem (27/12/2026)
- **Tempos da voz corrigidos** no `palavras.js`/`palavras.json`, conferidos no som e com o Whisper em pedaços crescentes de 0,2 s. O marcador antigo adiantava ou atrasava as letras ditas uma a uma em até 1 s: cena 5 (“três casas: bê, cê, dê. Parou!”), 6 (“á, bê, cê… zê vira cê”), 7 (todas as letras), 8 (“lua”, “ó, xis, dê”), 9 (de “andou” até “Hein?”), 10 (de “contrário” até “Lua!”), 11 (“volta inteira… casa”) e 12 (as três tentativas). Também a cena 3 (“mandava… ler”, “uma das… antigas”).
- **Todas as cifras da tela saem de uma conta** (`cif(texto, n)`), nunca digitadas: CORRE PARA A HORTA! → FRUUH SDUD D KRUWD!; MARCHEM → PDUFKHP; LUA → OXD → RAG; OXD → NWC, MVB, LUA; OI, AMIGO! → RL, DPLJR!. Todas com chave 3 (menos as tentativas 1 e 2). Nenhuma é resposta das atividades.
- **As 26 casas formam um círculo de verdade:** o alfabeto anda no sentido do relógio e o Z é vizinho do A no desenho. De longe e de perto é o mesmo acampamento; a câmera gira em volta dele para chegar ao L, ao U e ao A.
- **Cena 4:** “César dá um número” ganhou um exemplo, o 2: as 26 letras marcham duas casas e, em “decifrar”, voltam. Assim o 3 da cena 5 é novidade, e o aluno vê que a chave pode mudar.
- **Cena 2:** quem pega o bilhete embaralhado é só a outra equipe (boné laranja), para “mãos erradas” ficar claro. O general aparece como vulto e só vira César na cena 3.
- **Cena 3:** o rolo mostra MARCHEM virando PDUFKHP, e o inimigo segura o mesmo texto cifrado.
- **Cena 7:** os trilhos se chamam PISTA e BILHETE, e viram NORMAL e SECRETA quando a voz define “cifrar”. “Texto claro” e “texto cifrado” só aparecem na 8, quando a voz ensina os nomes, e seguem na 10.
- **Cena 8:** a dupla entrou (cartazes no corredor). “Cara de paisagem” virou uma moldura com paisagem que cai atrás da outra equipe.
- **Cena 12:** a dupla entrou espiando de trás de um vaso. O “OXD” continua à vista durante as três tentativas.
- **Cena 13:** o “último bombom” do mapa saiu: a voz diz que só tinha sobrado o papel. No fim, as duas equipes comemoram juntas.
- **Dupla em 15 das 16 cenas**, com o Rafa sempre à esquerda da Júlia. Em Roma, ele usa capacete e ela, coroa de louros.
- **Efeitos:** pullback 1/2 (cena 4; na 13 a câmera só afasta de leve) · match cut 2/2 (bilhete → rolo; chaveiro → relógio) · track matte 1/1 · glitch 0/2 · split text em “LUA → O X D”.
- **3D:** nenhuma peça (os objetos mudam de forma ou de letra).
- **Legenda (trocas):** as da lista do mapa, conferidas uma por uma na tela.

### Depois do júri (27/12/2026)
Na volta (10), o contador também conta 1, 2, 3, com o 3 verde na chegada · “É UM CÍRCULO!” fica até “Depois do Z” e longe da placa · o cavalo sai de cena antes de o inimigo aparecer (3) · a Júlia aponta para o quadro (13) · papéis de bombom abertos e amassados, mais altos · painel das tentativas mais largo · na 4, soldados por cima das casas, soldado A e casa C em amarelo com “A → C”, e “CHAVE” uma vez só, na placa · o 26 legível, com o X no canto (11) · a outra equipe comemora no acerto; o susto fica com a dupla (12) · câmera da cintura para cima no fim da 1 e da 9.

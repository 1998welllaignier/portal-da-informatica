# 🗺️ Mapa do vídeo · 9º ano · Missão 4 · Criptografia hoje: chaves e HTTPS

**Mundo (uma frase):** a internet é o **Mar dos Piratas Curiosos**: cada site é uma **ilha**, cada mensagem viaja de **barco** (aberta, no HTTP; dentro de um **baú trancado**, no HTTPS), e o **gato** da Loja do Gato distribui **cadeados abertos** que qualquer um fecha, mas que só a chave da coleira dele abre.

Personagens fixos da série (9º): **Rafa** (cabelo curto; quer o controle novo e erra três vezes: HTTP, cadeado próprio, ilha falsa) e **Júlia** (cabelo longo; repara na letra que falta, na solução do gato e na placa do rato). Coadjuvantes: o **pirata** (sempre o mesmo, curioso e azarado), o **gato** lojista (coleira com uma chave dourada) e o **rato** fantasiado de gato. Arco do Rafa: empolgado → assustado → sem graça → surpreso (“nem ele consegue”) → enganado pelo cadeadão → atento → feliz.
Texto conferido com a fonte (`fontes/informatica-9ano-2027-2bim.md`, Missão 4 inteira) em 27/12/2026, e com as atividades (`dados/atividades/informatica-9ano-2027-2bim.js`, m4).
**Regra do jogo:** na cena 2 aparece no alto o **mapa da travessia** (Rafa ⛵ — — — 🏝️ loja) com quatro vagas tracejadas de barco: 1) barco aberto, 2) baú com o cadeado do Rafa, 3) baú com o cadeado do gato, 4) a senha. As três primeiras ganham ✗, ✗ e ✓ nas cenas 5, 6 e 10; a quarta só ganha ✓ na 14.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Mar de noite com lua; um barquinho leva um baú que brilha pela fresta; três lunetas de pirata surgem nas ondas; **CHAVES** com o mar dentro das letras; subtítulo amarelo “QUEM ESTÁ ESPIANDO A SUA SENHA?”; faixa “Prof. Welington Laignier” | parallax nas ondas · track matte em CHAVES |
| 1 | O Rafa queria um controle… Que diferença faz? | T2 Problema | Personagem atuando + tela | Quarto do Rafa: a página da Loja do Gato; o dedo dele quase no teclado; Júlia segura a cadeira; no endereço `http://`, abre um espaço tracejado onde faltaria o S | aproximar no rosto · holofote no espaço vazio |
| 2 | Imagine a internet como um mar… pirata ler | T3 Mergulho → T4 Lugar | Mergulho → mar em camadas | **Plano assinatura:** a câmera mergulha na barra do endereço, a barra vira linha do horizonte e o mar se abre: ilhas-sites, barcos-mensagens, o navio do pirata; aparece o mapa da travessia com as 4 vagas | motion blur no mergulho · pullback (1/2) · mask reveal em INTERCEPTAR |
| 3 | Primeiro barco: o HTTP… abre os sites | T6 Termo | Placa do termo na vela | A vela do barquinho mostra H T T P; cada palavra cola na sua letra; duas fichas: PROTOCOLO = regras de comunicação, HIPERTEXTO = texto com links (uma palavra sublinhada pula para outra página) | split text em H-T-T-P |
| 4 | O Rafa fez um teste… tem a chave ler | T2 Erro → T5 Conceito | Personagem atuando | O bilhete OI, LOJA! viaja preso no mastro; o pirata lê com luneta e megafone e acena; Rafa murcha; título CRIPTOGRAFIA com um bilhete que se embaralha; vaga 1 ✗ | mask reveal em CRIPTOGRAFIA |
| 5 | Então, o Rafa trancou… abre também! | T2 Erro | Cenário + ação | Cadeado vermelho do Rafa no baú; na ilha, o gato puxa, morde, desiste; corte para o Rafa com a chave vermelha na mão; versão 2: a chave vai no barco, e o pirata a balança; vaga 2 ✗ | wipe entre as duas tentativas |
| 6 | A Júlia achou a solução… embaralhar a mensagem | T5 Conceito | Cenário claro | Barraca do gato: dezenas de cadeados azuis **abertos** voam de paraquedas para barcos, ilhas e até para o pirata; placa CHAVE PÚBLICA = todos podem ter, serve para fechar | mask reveal em CHAVE PÚBLICA · glow nos cadeados |
| 7 | O Rafa pôs um desses… só o dono | T5 Demonstração | Close no baú | Clac! O bilhete embaralha lá dentro no mesmo instante; Rafa puxa, pendura-se, cai sentado; cinco mãos diferentes fecham cinco cadeados; uma só chave aparece em silhueta | holofote no cadeado |
| 8 | Lá vai o baú!… não abre cadeado! | T8 Viagem | Mar | O pirata pesca o baú com um gancho, sacode, espia pela fechadura: dentro, só letras soltas; tenta enfiar o cadeado azul dele no cadeado azul do baú; o baú volta para a água e segue | motion blur no gancho |
| 9 | Na ilha, o gato tirou… sai da ilha! | T5 Conceito-chave | Adesivo grande (respiro) | A chave dourada sai da coleira; o cadeado abre; as letras se arrumam em OI, LOJA!; dois cartões, um por frase: **PÚBLICA FECHA** e **PRIVADA ABRE** (2 s parados, só com brilho); a chave volta para a coleira; vaga 3 ✓ | mask reveal em CHAVE PRIVADA · split text nos dois cartões |
| 10 | Essa é a ideia do HTTPS… a senha! | T7 Tela viva | Navegador redesenhado (sem marca) | O S encaixa no espaço vazio da cena 1 e o baú vira o cadeado 🔒 da barra; lado a lado: `http://` com barco aberto e placa vermelha, `https://` com baú trancado | match cut baú → cadeado do navegador (1/2) |
| 11 | O Rafa viu uma ilha… sempre o nome! | T12 Alerta | Personagem atuando | Ilha igualzinha à do gato, com um cadeado enorme na porta; a Júlia aponta a placa: a câmera fecha no R de RATO; as orelhas de gato caem; os dois remam para trás depressa | glitch curto na placa (1/2) · aproximar na placa |
| 12 | Nas conversas entre amigos… abre o baú | T5 Conceito | Cenário (dois barcos nas pontas) | Júlia numa ponta e Rafa na outra; no meio, o navio grande da EMPRESA DO APLICATIVO, com capitão bem-educado, carrega o baú; ele espia, dá de ombros e entrega; só o Rafa abre | mask reveal em PONTA A PONTA |
| 13 | O Rafa conferiu… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Três conferências ganham ✓ (HTTPS, cadeado, nome); o baú com a senha cruza o mar; o pirata, de queixo apoiado na mão, vê navios passando; a caixa do controle chega de paraquedas; vaga 4 ✓; confete | pullback (2/2) |
| 14 | Onde eu uso isso?… com HTTPS | T15 Onde eu uso | Adesivos do dia a dia | Três adesivos: banco e loja on-line com lista de conferir; conversa de celular com um baú em cada ponta; página do portal com `https://` | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 4”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o pirata, já amigo, ganha do gato um cadeado de presente, tenta abrir, desiste e acena navegando para o pôr do sol; “Prof. Welington Laignier” em destaque | — |

**Contagem:** 16 cenas · 558 palavras. **Efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2. **Câmera:** aproximar (1, 11), mergulhar (2, plano assinatura), seguir o baú (8), fechar no cadeado (7), subir da ilha para o navegador (10), afastar (2, 13).
**Personagem em cena:** 1, 2 (pequeno, no barco), 3 (pequeno), 4, 5, 6 (pequeno), 7, 9 (pequeno, na praia da ilha), 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** interceptar (2) · HTTP, protocolo, hipertexto, navegador (3) · criptografia (4) · chave pública, cifrar (6) · chave privada, decifrar (9) · HTTPS, *secure* (10) · criptografia de ponta a ponta (12).
**Perguntas rápidas:** 1 → cena 10 · 2 → cena 9 (“secreta, só do dono”, “nunca sai da ilha”) · 3 → cena 11 · 4 → cena 8 · 5 → cena 7.
**Legenda (trocas):** nenhuma.
**Texto cifrado na tela:** a voz não diz nenhum. Dentro do baú, desenhar letras soltas, sem formar palavra e sem parecer a cifra de César (não é uma palavra andada três casas). Não usar DXOD nem XOD, que aparecem nas atividades.

**Testes da metáfora:**
- O cadeado do Rafa (cena 5) existe para mostrar **por que** a chave pública foi inventada: com uma chave só, ela teria de viajar junto. É uma dificuldade verdadeira da criptografia.
- “Nem ele consegue abrir”: certo, quem cifra com a chave pública não decifra com ela.
- O pirata também ganha o cadeado (cena 8): prova que a chave pública pode cair em qualquer mão sem perigo.
- A ilha do rato tem o cadeado **dele**, fechado de verdade: a conversa com o golpista também é cifrada. O erro é falar com a pessoa errada.
- O pirata intercepta e a mensagem continua viagem: interceptar é ver no caminho, não é sempre roubar.

**Cuidados de montagem:** cores fixas do começo ao fim (cadeado vermelho = do Rafa; azul = do gato; dourada = chave privada) · nenhuma arma (o pirata tem luneta, gancho de pesca e megafone) · nenhuma caveira realista · a senha nunca aparece escrita, só bolinhas · parecido com o fundo do mar já usado em outra série? Aqui a ação é toda **na superfície**, de barco: não mostrar nada debaixo d’água.

**O que eu não tenho certeza (para o professor):**
1. **O cadeado do navegador:** a apostila (e a voz) mandam procurar o cadeado. O Chrome trocou o desenho do cadeado, no computador, por um ícone de “ajustes” (duas barrinhas), e muitas vezes esconde o começo `https://` até a pessoa clicar no endereço. O conceito está certo, mas o aluno pode não achar o cadeado. Sugestão: na cena 10, mostrar também o clique no ícone ao lado do endereço, e o professor decide se quer uma frase a mais na apostila.
2. No HTTPS de verdade, as chaves pública e privada servem para começar a conversa e combinar uma chave rápida, que cifra o resto. A apostila simplifica (a mensagem vai direto no cadeado do site), e a voz diz “essa é a **ideia** do HTTPS”.
3. A Loja do Gato, a Loja do Rato e a história do link antigo são inventadas. A voz não diz endereço nenhum.
4. A pergunta 1 do Desafio usa um site com cadeado e nome estranho. O vídeo ensina o conceito com outro exemplo (o rato), sem citar o da atividade.

## O que mudou na montagem (30/12/2026)
- **Vagas do mapa:** seguem a tabela e a fala. 1 ✗ em “oi, Rafa!” (cena 4) · 2 ✗ em “também!” (5) · 3 ✓ em “volta ao normal” (9) · 4 ✓ em “chegou!” (13). Antes da tentativa, cada vaga mostra só o número; o desenho entra quando a voz o diz. O mapa some nas cenas 10, 11 e 12, que não são da travessia.
- **Cores e desenhos, além da cor:** o cadeado azul tem uma patinha, o vermelho tem um R, a chave dourada tem orelhinhas de gato. Na definição de criptografia (4), antes de existir chave pública ou privada, a chave é **prateada**. O cadeadão do rato é **cinza**: é dele, e está fechado de verdade.
- **Texto embaralhado:** letras soltas, tortas e fora de ordem (Z X M W V Q K H; para a senha e a conversa, B P V T K R G N). Não formam palavra nem são letras andadas um número fixo de casas.
- **Visor “dentro do baú”** (7, 12 e 13): mostra a mensagem embaralhar no “clac”, sem abrir o baú.
- **Cena 1:** a página some enquanto a câmera está no endereço, para sobrar só `http` e o espaço vazio. A senha nunca começa a ser digitada: o campo fica vazio. A mão do Rafa só chega ao teclado.
- **Cena 2:** sem personagem a mais no mar: três piratas (um perto e dois longe). O pirata pesca o envelope, olha e devolve: a mensagem segue viagem.
- **Cena 3:** a vela do barco é a tela. H e T = HyperText, T = Transfer, P = Protocol; a tradução entra embaixo, na ordem da voz. Protocolo = “1. pede, 2. responde”.
- **Cena 5:** o gato puxa o cadeado e desiste (sem morder). Na segunda tentativa, a chave vermelha vai amarrada ao baú.
- **Cena 6:** quem ganha cadeado em cena: Rafa, Júlia e o pirata (é o mesmo que ele usa na 8). Os outros descem no mar.
- **Cena 7:** no lugar de mãos soltas, cinco pessoas inteiras fecham cinco cadeados, cada uma numa palavra. Em “só o dono”, a chave dourada brilha na coleira; o nome dela só vem na 9. Ninguém cai: o Rafa só puxa, sentado.
- **Cena 9:** a chave fica no cadeado aberto; volta para a coleira em “nunca sai”, e um cordão dourado cerca a ilha.
- **Cena 10:** o corte de forma saiu (0/2): o S cai no espaço vazio em “HTTPS”, e o cadeado só aparece na barra em “cadeado”. No segundo navegador, um ícone genérico de duas barrinhas. O aviso “NÃO DIGITE A SENHA!” cobre o campo.
- **Cena 11:** uma folha de palmeira tapa o fim da placa até a voz dizer “Rato!”. As etiquetas de cena não entregam a resposta (“OUTRA ILHA”, “O RAFA TESTA”).
- **Cena 12:** refeita depois do júri (ver abaixo).
- **Cena 13:** o pirata fica parado, com a mão no queixo, enquanto cinco barcos passam no horizonte. O resto mudou depois do júri.
- **Cena 14:** os cartões crescem e encolhem no lugar, sem passar pela dupla.
- **Despedida:** o pirata ganha um cadeado **fechado**, tenta abrir, desiste e vai embora acenando, rumo ao pôr do sol.
- **Efeitos:** pullback 2/2 (2 e 13) · match cut 0/2 · letra-janela 1 · glitch 1/2 (11) · holofote 1 (1) · mergulho na barra do endereço (2). 3D: só o controle (peça que já existia).
- **Personagem em cena:** Rafa ou Júlia em todas, menos a capa.
- **Cada quadro começa com o pincel zerado:** 26 tempos pedidos sozinhos, em página nova, saíram idênticos aos pedidos em sequência.
- **Legenda (trocas):** nenhuma.

### Depois do júri (30/12/2026, nota 8,3)
- **Cena 10:** a etiqueta é “A LETRA QUE FALTAVA”. A antiga (“SITE SEGURO”) ficava sobre o `http://`, contradizia a cena do rato e adiantava a palavra “seguro”.
- **Cena 12, com um baú só:** o Rafa entrega à Júlia o cadeado dele **aberto** (etiqueta “cadeado do Rafa”) e fica com a chave. Ela tranca “JOGAMOS?”; o navio vem do horizonte para o meio, sem nome, e o guindaste leva o baú. “JOGAMOS?” aparece no balão de quem manda e, com a chave, no pensamento de quem recebe. Só depois entram a placa EMPRESA DO APLICATIVO, os dois puxões do comandante e o ✗. O Rafa **não** abre o baú em cena: a voz fala dos dois antes da empresa, e não sobra tempo no fim.
- **Cena 13:** o Rafa confere com uma lupa. O baú da senha chega à praia, e o gato o abre com a chave dourada em “chegou!” (dentro, só bolinhas). A caixa nasce na mão do gato, passa por cima da bandeira e cai na mão erguida do Rafa, onde fica o controle.
- **Cena 5:** a mão segura o bilhete pelo canto. O gato dá dois puxões. A câmera chega perto do pirata, e a chave vermelha fica no cadeado aberto.
- **Cena 9:** tudo mais baixo, longe do título; no fim, o cadeado aberto fica na areia, sem encostar no bilhete.
- **Cena 11:** ✓ e ✗ no alto das placas, longe das cabeças. O cadeadão fica inteiro acima da legenda.
- **Outros:** um cadeado só no quadro em que ele vai ao baú (7) · CHAVE PÚBLICA mais baixa, e o baú cresce no lugar (6) · “pegar no meio do caminho” longe da bandeira (2) · “o programa que abre os sites” com seta para “navegador” (3) · o cartão de CRIPTOGRAFIA entra em cortina, sem nascer sobre o pirata (4) · chapéu inteiro no pulo (7).
- **Sem lembrar aplicativo real:** o balãozinho verde virou um envelope, e o celular da 14 é laranja.
- **Nenhum emoji do sistema:** portal (14) e ilhas (2 e 6) com ícones desenhados no nosso traço.

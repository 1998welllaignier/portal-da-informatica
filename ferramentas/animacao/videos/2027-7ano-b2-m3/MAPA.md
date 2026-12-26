# 🗺️ Mapa do vídeo · 7º ano · 2º bimestre · Missão 3 · Grafos de amizades: o Festival das Fitas!

**Mundo (uma frase):** no **Festival das Fitas**, de dia, no pátio colorido da escola, cada amizade é uma fita amarrada no pulso de dois amigos, e a misteriosa **Caixa das Sugestões** cospe fichinhas dizendo quem você talvez conheça; vista do alto, a festa inteira é um grafo.

**Personagens fixos da série (7º):** **Duda** (cabelo longo; recebe a fichinha e investiga) e **Caio** (cabelo curto; palpiteiro, era a resposta do mistério sem saber). Coadjuvantes inventados: **Marina** (apelido Nina), **Iara**, **Beto** e o **Raio Supremo** (capa e chapéu, rosto nunca mostrado). Arco: intrigados → palpites errados → descoberta engraçada → satisfeitos → susto (Raio Supremo) → sábios → felizes.
**Regra do jogo:** na cena 1, a fichinha “TALVEZ VOCÊ CONHEÇA: MARINA” fica presa num quadro com 3 pistas tracejadas: **GRAU**, **AMIGO EM COMUM** e **DISTÂNCIA**. Cada pista ganha ✓ na sua cena (5, 7 e 8), e o carimbo MISTÉRIO RESOLVIDO cai na cena 9.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-2bim.md`, Missão 3 inteira) e com as atividades (`dados/atividades/informatica-7ano-2027-2bim.js`, m3) em 26/12/2026. **Não entrega resposta:** as pessoas e as amizades são outras (nem Ana, Bia, Davi e Eva, nem Lia, Rui, Téo, Mel e Gui).

**Grafo do vídeo (6 vértices, 5 arestas, sem peso):** Duda–Iara · Duda–Beto · Duda–Caio · Caio–Marina · Marina–Raio Supremo. Graus no começo: Duda 3, Caio 2, Marina 2, Iara 1, Beto 1, Raio Supremo 1. Amigos de amigos da Duda: **só a Marina** (por isso a caixa repete o nome na cena 2). Para o Caio, a caixa poderia sugerir Iara, Beto ou o Raio Supremo: a fichinha da cena 11 é uma das três. Na cena 12, a Marina desamarra a fita do Raio Supremo; na 13, nasce Duda–Marina (Duda passa a grau 4; distância de 2 para 1).

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Fitas coloridas cruzam o céu do pátio e se amarram; **AMIZADES** com as fitas dentro das letras; subtítulo amarelo “COMO A CAIXA SABIA?”; faixa “Prof. Welington Laignier” | track matte em AMIZADES · parallax |
| 1 | No Festival das Fitas… esse nome? | T2 Mistério | Personagem atuando | Bandeirinhas, fitas nos pulsos; a Caixa treme e cospe a fichinha; a Duda lê e estranha (câmera no rosto); o quadro das 3 pistas | parallax · som da caixa |
| 2 | O Caio palpitou… olhar de cima? | T2 Tentativa errada | Personagem atuando | O Caio aperta o botão: MARINA, MARINA; placas “SORTEIO?” ✗ e “LÊ PENSAMENTO?” ✗ caem; a Duda aponta para as fitas | split text nas fichinhas · som de “plim” |
| 3 | Do alto da arquibancada… uma fita | T3 Mudar de escala → T5 | Vista de cima → grafo | A câmera sobe; as pessoas viram pontos com o rosto dentro (**VÉRTICE**), as fitas viram linhas (**ARESTA**) | pullback (1/2) · match cut (1/2): festa → grafo |
| 4 | Em alguns grafos… ligado a quem | T5 Comparação | Tela grande | À esquerda, uma rua com “5 min”; à direita, duas fitas, uma comprida e uma curta, com o sinal de igual e **SEM PESO** | mask reveal em SEM PESO |
| 5 | Agora, conte as fitas… a Duda! | T11 Número | Grafo | As fitas da Duda acendem 1, 2, 3; plaquinhas com o **GRAU** de cada um; coroa de papel no maior grau; ✓ na 1ª pista | mask reveal em GRAU · glow na fita contada |
| 6 | E o Caio?… no pulso dele | T2 Descoberta | Personagem atuando | A luz segue a fita do Caio até a Marina de chuteira; os olhos dele saltam (câmera no rosto); balão “NINA?!” | holofote na fita · parallax |
| 7 | O Caio é um amigo em comum… amigas dele | T5 Conceito | Grafo | Duda e Marina, uma de cada lado, e o Caio no meio, com uma fita em cada braço: **AMIGO EM COMUM**; ✓ na 2ª pista | mask reveal em AMIGO EM COMUM |
| 8 | Qual é a distância… Dois passos! | T11 Número | Grafo | Uma trena tenta medir e é dispensada ✗; pegadas andam pela fita: 1, 2; **DISTÂNCIA = 2 passos**; ✓ na 3ª pista | split text nos passos · som de passo |
| 9 | Mistério resolvido!… sugestão de amizade | T9 Por dentro | Caixa aberta | A tampa da Caixa abre: lá dentro há um grafo em miniatura; uma luz sai da Duda, passa pelo Caio e chega à Marina; **SUGESTÃO DE AMIZADE**; carimbo MISTÉRIO RESOLVIDO | mask reveal · carimbo com som |
| 10 | As redes sociais fazem igual… treze anos | T5 Conceito + T12 aviso | Tela grande | A Caixa vira um celular sem marca; o grafo cresce para milhares de pontos; setas de “segue”; placa **13 ANOS** | match cut (2/2): caixa → celular · mask reveal em REDE SOCIAL |
| 11 | Plim!… de confiança! | T12 Alerta | Personagem atuando | Fichinha “RAIO SUPREMO”; vulto de capa e chapéu, de costas; o Caio estica o pulso todo feliz; a fita quase dá o nó | câmera fecha no nó · música baixa de suspense |
| 12 | Mas a Marina gritou… de verdade | T12 Regra | Personagem + placa | A Marina corre, para o nó e desamarra a dela; o Caio recolhe o braço; placa da regra: **SÓ ACEITAR QUEM EU CONHEÇO DE VERDADE** | holofote na placa · som de alerta |
| 13 | E a Duda?… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Os três conversam e jogam bola; a fita nova dá o nó; no grafo, distância 2 → 1 e grau 3 → 4; confete de fitas | pullback (2/2) · confete |
| 14 | Onde eu uso isso?… para pessoa | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos: tela de sugestões sem marca; grupo da turma (todos ligados a um ponto central); cientista com o grafo de contatos da gripe | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 3”; Duda e Caio batem as mãos com a fita no pulso; despedida do mundo: a Caixa cospe a última fichinha, “MISSÃO 3 ✓” | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 2/2 · track matte 1/1 · glitch 0/2 (o Raio Supremo é suspense, não falha digital). **Câmera:** aproximar (1, 6, 11), subir (3), seguir a fita (6, 8), entrar na caixa (9), afastar (13). **Plano assinatura:** a subida da arquibancada, em que a festa vira grafo (3).
**Personagem em cena:** 0 (pequeno), 1, 2, 3 (como vértices), 5, 6, 7, 8, 11, 12, 13, 15 (12 de 16).
**Termos e onde são explicados:** grafo, vértice e aresta (3) · peso, para dizer que aqui não tem (4) · grau (5) · amigo em comum (7) · distância e passo (8) · sugestão de amizade (9) · rede social (10).
**Teste da metáfora:** a fita prende dois pulsos, então a amizade vale para os dois lados, como a aresta da apostila. Comprimento da fita não significa nada (cena 4). O “quem segue quem” das redes, que pode ter um lado só, aparece com seta na cena 10, não com fita.
**Segurança:** a Duda só amarra a fita depois de conhecer a Marina pessoalmente, na escola, apresentada por um amigo. Nenhuma cena pode sugerir encontro com alguém conhecido só pela internet. A Duda e o Caio (12 anos) não aparecem usando rede social: a sugestão deles vem da Caixa do festival.
**Diferente dos outros vídeos:** nada de palco nem de fila de show (6º M3 e 8º M2). E, para não parecer a constelação da Missão 1, troquei os “fios de luz” por fitas de pano, com sol e cores vivas.

**Dúvidas (para o professor):**
1. A apostila diz que a maioria das redes sociais só permite conta a partir dos 13 anos, e a voz repete isso. Além dessa idade, a lei brasileira conhecida como ECA Digital (Lei 15.211, de 2025) trouxe regras para contas de crianças e adolescentes, como o vínculo com a conta de um responsável até os 16 anos. Não pus na voz porque não está na apostila; vale conferir a lei e decidir se entra uma frase lá.
2. O Caio do vídeo tem o mesmo nome do Caio do grafo da apostila (Ana, Bia, Caio, Davi, Eva), mas com outros amigos. Não muda o vídeo; se um aluno puder confundir, dá para trocar o nome na apostila e nas atividades.
3. Os nomes Marina, Nina, Iara e Beto são inventados. Se algum lembrar um aluno da turma, é só trocar antes da voz.

## O que mudou na montagem (26/12/2026)
- **Lugares fixos:** a Duda fica sempre à esquerda do Caio, a Marina sempre à direita dele, e a Caixa à direita da dupla (também no grafo, para o desenho “rimar” com o pátio).
- **As três pistas:** na cena 1 elas aparecem como “pista 1, 2 e 3”, sem nome, para não se adiantar à voz. Da cena 5 à 8 viram três bandeirolas presas no alto da tela: o nome entra na palavra e o ✓ no fim da explicação.
- **Cena 1:** a amizade nasce como um coração, estica, vira fita e dá o nó num pulso e depois no outro. A ficha “MARINA” fica ao lado do rosto da Duda, nunca na frente.
- **Cena 2:** a voz diz “apertou o botão de novo”; saem duas fichinhas MARINA, e é a repetição que põe o ✗ em “É sorteio?”.
- **Cena 3 (plano assinatura):** o match cut virou transformação contínua. A câmera começa na dupla em cima da arquibancada e se afasta (pullback 1/2); cada pessoa vira o ponto que nasce em volta do próprio rosto, e as fitas esticam até virar linhas. A Marina e o Raio ficam **sem nome** no grafo até a voz dizer quem são.
- **Cena 4:** no lugar da tela dividida, o Caio corre para longe e volta: a **mesma** fita fica comprida e curta, e a ligação não muda. A etiqueta “5” cai da fita em “não”.
- **Cena 5:** os números 1, 2 e 3 ficam sobre as fitas; todo mundo ganha a plaquinha de grau antes de a coroa cair na Duda.
- **Cena 6:** o apelido se resolve na placa “Marina = Nina”.
- **Cena 7:** é feita com os três em pé no pátio (e não com o grafo), para o amigo em comum ser visto de corpo inteiro, com uma fita em cada braço.
- **Cena 8:** começa com a trena no pátio e, em “número de arestas”, os três viram pontos ali mesmo; uma Duda pequenina deixa as pegadas.
- **Cena 9:** o carimbo cai no começo (“resolvido!”), e só depois a câmera mergulha na portinha da Caixa.
- **Cena 10:** o match cut caiu: a Caixa e o celular ficam lado a lado, com “=”, e a câmera entra na tela. A placa diz “a maioria das redes sociais só permite conta a partir de 13 ANOS”, com a dupla ao lado da placa (ninguém usa celular).
- **Cenas 11 e 12:** o Raio Supremo aparece mais adiante no pátio, longe da Caixa. O nó no Caio **não chega a ser dado**, e a fita da Marina é desamarrada. A placa verde da regra entra entre os dois lados, sem tapar ninguém.
- **Cena 13:** o céu muda enquanto eles jogam (“a tarde inteira”). O “antes” (2 passos, grau 3) e o “depois” (1 e 4) aparecem num placar que vira na palavra. O Raio já não está no grafo.
- **Cena 14:** os três exemplos ficam numa tela comprida e a câmera desliza; ninguém tem nome. No grafo da gripe, o contágio só anda pelas arestas.
- **Final:** a Caixa cospe a ficha “MISSÃO 3 ✓”, que cresce entre a dupla (à esquerda) e a Caixa (à direita).
- **Efeitos:** pullback 2/2 (cenas 3 e 13), match cut 0/2, letra-janela 1, glitch 0. **Peças 3D:** só `bola` (já existia).
- **Personagem em cena:** a Duda e o Caio aparecem nas 16 cenas.

### Rodada do júri (26/12/2026, nota 8,0)
- **Tabela das fitas (`LACOS`, no `cenas.js`):** diz quem tem qual laço, em que pulso e em que trecho; o `ator()` a lê em todas as cenas, até nos personagens pequenos. Duda: Iara (rosa), Beto (verde), Caio (vermelha, a partir da cena 1) e Marina (azul, a partir da 13). Caio: Marina (roxa, desde o começo: é a pista honesta) e Duda (vermelha, a partir da cena 1). Marina: Caio (roxa), Raio (cinza, até ela desamarrar na 12) e Duda (azul, a partir da 13).
- **Cena 0:** a fita Duda–Caio saiu da abertura, porque ela só é amarrada na cena 1.
- **Cena 4:** “fita comprida = fita curta” fica na tela até o fim da frase. **Cena 6:** uma seta mostra o laço roxo, no lugar da faixa que repetia a legenda.
- **Cena 12:** a Marina chega por trás do Raio, com a fita atrás dos dois, e só abre os braços depois que o Caio recolhe a mão.
- **Cena 13:** no grafo, a fita azul fica tracejada até “para um”; os placares mostram “2 → 1” e “3 → 4”, e o número novo só entra na palavra.
- **Cena 14:** silhuetas dos três exemplos no título, selo “conheço de verdade?” junto do botão “+”, e a dupla se abaixa quando a tela desliza.
- **Enquadramento:** nas aproximações, os pés ficam acima da legenda ou o corte passa pela cintura.

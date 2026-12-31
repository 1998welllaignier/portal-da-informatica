# 🎬 Padrão dos vídeos das missões

> **Como ler este documento (faxina de 20/12/2026, pedido do professor):** a seção **📌 REGRAS EM VIGOR**, logo abaixo, é a lista única e atual. Tudo o que vem depois dela é **registro histórico** (como cada regra nasceu e o fluxo antigo do `video2d`). Onde o histórico conflitar com as Regras em vigor, **valem as Regras em vigor**. Detalhes de estilo por cena: `docs/CARDAPIO-ANIMACAO.md`.

## 📌 REGRAS EM VIGOR (20/12/2026; revistas em 26/12/2026)

**Ferramenta atual:** animação em código (`ferramentas/animacao/`, skill "diretor-de-animacao"), 1920×1080, 30 quadros por segundo, montada com `bash ferramentas/animacao/montar.sh <pasta> --vinheta "MISSÃO N" "TÍTULO" "Nº ANO"`. **Vídeos de referência (modelos para copiar o estilo):** 7º M3 Registros (aprovado: "tá ótimo") e a leva 1 de 2027 já aprovada (`videos/2027-8ano-m3`, `2027-9ano-m1`, `2027-9ano-m2`). Os mais novos, com 3D nos objetos e final animado, são `2027-7ano-m7` a `2027-9ano-m8` (vídeos 22 a 33; o professor ainda não assistiu). Referência de roteiro e emoção: a aula especial "Quem inventou a IA?". O `ferramentas/video2d/` (modelo do cabo submarino, `finalizar.py`, `verificador.py`) é o fluxo **antigo**: só para manutenção de vídeos feitos nele.

### 🎢 Ideia e roteiro
1. **Edutretenimento:** o assunto vira um **mundo** com regras, personagens, humor e surpresa (metáfora). Referência: a Cidade Teclado.
2. **Cada vídeo, um mundo novo**, nascido do assunto, que nunca se repete (só a "engrenagem" se reaproveita).
3. **História que atravessa o vídeo inteiro** (o personagem tenta, erra, descobre e vence): problema → solução.
4. **Todo o conteúdo da apostila**, correto, explicado e demonstrado (não basta citar).
5. Frases curtas, surpresa e humor; uma ideia por cena; **12 a 20 cenas**.
6. **Todo termo e toda sigla explicados na própria voz**; sigla com o que cada letra significa. O roteiro volta para ajuste **antes** da voz se faltar explicação.
7. **Termo em inglês:** em inglês (pronúncia de inglês) → em português → explicação. **A tradução ou a origem da palavra só entra quando faz sentido**, isto é, quando ajuda o aluno a entender ou a lembrar (mouse = rato, por causa do fio; Backspace = espaço para trás; touchscreen = tela de toque; desktop = em cima da mesa). Quando a tradução não diz nada ao aluno, ela **não entra** (ex.: pen drive ≠ "unidade caneta"); o termo é explicado pelo que ele é e faz. Não traduzir "só por fazer" (regra do professor, 20/12/2026). Sigla continua com o significado das letras (regra 6).
8. **Regra do jogo logo no começo:** o que a história vai juntar aparece desde o início (vagas tracejadas, espaço do ✓).
9. **Cada série é uma ilha:** nunca "no 7º você viu…"; explicar de novo, completo.
10. **Vídeo reaproveitável:** sem ano, bimestre, turma ou data dentro do vídeo.
11. **Só fatos verificados** (Regra de ouro 1) e **ortografia revisada** (Regra de ouro 2); linguagem da idade da série (Regra de ouro 3).
12. **"Onde eu uso isso?"** em cena própria e **"Missão cumprida"**.

### 🎙️ Voz (Chilito, oficial desde 15/12/2026)
13. O Claude escreve o roteiro de voz: no topo, `Nome do arquivo: voz-<pasta do vídeo>-v<versão>.mp3`; emoções entre colchetes (a voz não lê); pronúncias; **1 s de pausa entre parágrafos e 2 s antes de "Onde eu uso isso?"**. O texto completo vai no chat, pronto para copiar.
14. **Nunca gerar voz sem o professor pedir.** Ele gera no Chilito, salva em "Áudios do Chilito" (Drive) e avisa "já subi". **Envio sem confusão (26/12/2026, pedido do professor: "eu tô me confundindo demais"):** **uma caixa só por mensagem** (um roteiro, nunca roteiro + autorização); roteiro colado no Chilito **já vai autorizado** (acabou o (a)(b)(c): o Chilito confere sozinho se o texto chegou inteiro e grava); o professor só traz o **"salvou"**; o Claude busca no Drive, confere e manda a próxima caixa, com a tabelinha do que já foi. O "salvou" do Chilito vem numa ficha fixa (✅ ÁUDIO GRAVADO: série e missão, vídeo, arquivo, duração, parágrafos, pausas, pasta, link do Drive): baixar direto pelo link.
15. **Crivo:** transcrever (Whisper local) e comparar palavra por palavra. 🟢 desvio pequeno e inofensivo → a legenda se ajusta; 🔴 número, negação, nome, termo técnico ou palavra trocada → voz nova.
16. **Nunca esticar, cortar nem alterar a voz:** as cenas se encaixam nela. Música baixinha em volume fixo, a voz sempre por cima.

### 🎨 Tela
17. **Abertura "digna de Oscar":** mini cena do próprio mundo + título + subtítulo do problema em amarelo + faixa "Prof. Welington Laignier".
18. **Vinheta de entrada** antes de todo vídeo de missão: desde 25/12/2026, **🔁 rodízio de 8 vinhetas 3D** (10 s; a ferramenta escolhe sozinha pela série, missão e bimestre; ver 🔁 abaixo). **Não há vinheta de saída:** a finalização é o **cartão final** ("AGORA É COM VOCÊS!" + faixa com o nome do professor + personagens acenando) (decisão do professor, 20/12/2026). **🎉 FINAL ANIMADO, padrão desde 24/12/2026** (pedido do professor: "o final está muito seco… algo mais animador"; aprovado: "Agora sim… sem corte seco no final… seguimos como padrão para todos os próximos vídeos"). No `index.html`, `VIDEO.final: 4.4` estende o vídeo **depois da última fala**, só com animação e música (a voz não muda). No cartão final: (1) na fala "abram a Missão N no portal", o botão verde **"▶ Missão N"** aparece pulsando (`botaoMissao` do `efeitos.js`); (2) depois da fala, a **setinha do mouse clica** nele e ele estoura em estrelas e confete; (3) som **"fecho"** (o arpejo que é a marca sonora do fim); (4) os dois personagens da série **correm, pulam e batem as mãos** (`estouro` + confete); (5) uma **despedida do próprio mundo** do vídeo (no aeroporto, o avião decola com a faixa "MISSÃO 5"), longe do título, da faixa do professor e da legenda (a dupla comemora **ao lado**, sem cobrir o desenho: 26/12/2026). Modelo: `ferramentas/animacao/videos/amostra-final-animado/` (cena 14). O vídeo 14 (6º M5) ficou com o final antigo, como o professor decidiu.
19. **Selo** no canto de cima à direita: só "Prof. Welington Laignier" e "Informática · Nº ano", centralizados, com folga dos dois lados, **sem o "W"** (20/12/2026). Só o selo do `nucleo.js`.
20. **Etiqueta da etapa** no canto de cima à esquerda.
21. **Legenda de uma linha**, acendendo na palavra exata (`alinhar.py`), forma escrita certa das siglas, **que nunca cobre nada**. Nada importante abaixo de y = 940 (faixa da legenda), embaixo do selo ou da etapa.
22. **Fonte Poppins**, carregada da pasta `ferramentas/animacao/fontes/` (20/12/2026).
23. **Conceito em letras grandes amarelas** com contorno azul-escuro (palavra-conceito com mask reveal), etiquetas com seta e balões de fala brancos.
24. **Texto nunca encosta** em ícone, emoji, círculo, borda ou outro texto: respiro ≥ 12 px.
25. **Nenhum texto de cabeça para baixo ou espelhado** (20/12/2026).
26. Texto fica na tela ≥ 1,5 s + letras ÷ 15; palavra-conceito ≥ 1,2 s. **Uma leitura de cada vez**; no momento importante, o assunto ocupa ⅓ da altura.
27. Cores vivas e chapadas, contorno azul-escuro, cenário em camadas (fundo, meio, frente). Desenho com papel pedagógico (nada de enfeite solto).
28. Mão nunca com um dedo só em pé (nem o emoji 👆); os dois braços nunca na mesma pose. Nada do boneco Clawd, de mascotes ou de marcas.

### 🧍 Personagem e emoção
29. **O personagem fixo da série aparece em pelo menos metade das cenas**, nem que seja pequeno num canto, olhando ou apontando **para o assunto**.
30. **A emoção segue a fala** (problema → curiosa/preocupada; "de repente" → surpresa; "descobriu" → animada; "conseguiu" → feliz/orgulhosa) e forma **um arco no vídeo inteiro**.
31. Toda mudança: **antecipação → reação → acomodação**, na palavra que a provoca (−0,05 s). Na **reação forte, a câmera fecha no rosto** (cabeça ≥ ⅓ da altura). Nunca parado.

### 🎥 Câmera, efeitos e som
32. **≥ 4 movimentos de câmera** diferentes e **um plano assinatura**; a câmera nunca fica morta.
33. **Transição do próprio meio** em toda troca de mundo/lugar (mergulho, cortina diagonal, íris, wipe, match cut, em rodízio). **Nada de corte seco sem motivo.**
34. **Sempre:** easing em tudo, granulado `VIDEO.grao = .04`, brilho no que está sendo falado (um por vez).
35. **Quando a fala pede:** parallax (cenário), motion blur (algo rápido), **pullback ≤ 2**, **match cut ≤ 2**, **track matte = 1** (título), **glitch ≤ 2** (≤ 0,3 s, só falha digital/golpe, com som), mask reveal (conceito), split text (lista de 3+), holofote (detalhe/alerta).
36. **Toda ação visível tem um som.**
37. **Nada congela** (freezedetect = 0).

### ✅ Conferência e entrega
38. **Máquina pronta** (`ferramentas/preparar_maquina.sh`) antes de montar.
39. **Travas automáticas do `montar.sh`** (não grava se falhar): fonte e selo, `conferir_regras.mjs` (efeitos, personagem, som, texto datado), verificador (legenda, selo, etapa, palavras); depois congelamentos = 0, telas pretas = 0, volume ≈ −16 LUFS.
39b. **⭐ Antes de gravar (26/12/2026):** `bash ferramentas/animacao/conferencia/antes-de-gravar.sh <pasta>` (1 min) e **olhar as 3 folhas do vídeo inteiro**. Gravar leva uns 20 min: defeito se acha antes. Nasceu do 31 (título parado 0,4 s) e do 32 (carro passando por trás dos pés de quem estava na calçada), que tiveram de ser regravados.
40. **Com os olhos:** primeiro **um quadro em tamanho real** (legenda colada, selo, nada invertido); depois a folha de contato, os quadros-chave (emoções, transições, avisos), a primeira e a última letra de cada texto.
41. **Sincronia:** sortear 8 palavras no meio das cenas longas e conferir (Whisper) que a voz diz aquilo no tempo marcado. **A marcação casa pelo começo da palavra:** `wt(k,"Só")` cai em "sobre" e `"um"` cai em "uma", e o desenho entra antes da hora. O `palavras_marcadas.py` avisa com ⚠️; use o número da vez (`wt(k,"Só",1)`) até o aviso sumir (27/12/2026).
42. **Júri independente** em vídeo de mundo novo: um agente que não fez o vídeo dá notas e 5 a 10 consertos; uma rodada de consertos antes de entregar.
43. **Mapa do vídeo** (uma linha por cena) e, em estilo ou mundo novo, **amostra de 20–30 s**: mandar ao professor; se ele não estiver, seguir a régua e **avisar no fim** o que foi decidido.
44. **Entrega:** cartão de arquivo no chat (SendUserFile) com o MP4 e o `POSTAR.txt` (título ≤ 100 caracteres no modelo "Nº ano · Xº bim. 2027 · Missão N: … | Prof. Welington Laignier", descrição, playlist da série e do bimestre, conteúdo para crianças, Não listado), numa pasta "SUBIR dd-mm - Video …" do scratchpad. Nada de MP4 pelo repositório ou pelo Drive. O professor anexa na 🏭 Produção, que posta e liga em `P.videosMissao`. Atualizar o placar em `docs/VIDEOS-A-POSTAR.md`.
44b. **📋 Ficha de conferência em toda entrega** (27/12/2026; o professor contou que, no bate-papo antigo, os vídeos iam saindo do padrão sem ninguém perceber). Antes de desenhar cada vídeo, **reler as REGRAS EM VIGOR deste arquivo e o MAPA do vídeo**, não confiar na memória da conversa. Junto do vídeo pronto, dizer ao professor, em poucas linhas e **só com o que foi feito de verdade**: roteiro igual à apostila · voz conferida · personagens certos da série · verificador zerado · quadros olhados do começo ao fim · pontos do júri e quantos foram consertados · imagem parada, tela branca e som. O que saiu diferente do combinado, ou não foi conferido, aparece na ficha com o motivo.
44c. **Tabela de andamento a cada áudio que chega** (professor, 27/12/2026: "Gostei desse relatório. Toda vez que eu envio um áudio, você marca aí o que está feito, o que precisa ser feito"). Junto com a caixa da próxima voz, sempre: uma tabela curta com cada vídeo da turma e a situação (⏳ esperando o Chilito · 🔎 conferindo a voz · 🎨 desenhando · ⚖️ no júri · 🔧 consertando · 🎬 gravando · ✅ pronto) e o placar das vozes ("5 de 19"). Só com o que aconteceu de verdade.
44d. **Ritmo não mexe na qualidade (decisão do professor, 27/12/2026):** no máximo 2 ajudantes por vez, para o limite de uso durar a semana. Se apertar, o que muda é o prazo: nenhuma etapa é cortada (voz conferida, desenho, júri independente, consertos, olhar da 🎬, imagem e som, ficha 44b). **Exceção:** se estiver sobrando limite perto da renovação (quinta, 23h), a 🎬 olha o painel de uso com o professor e, com o sim dele, pode chegar a 10 ajudantes; para desenhar, a máquina aguenta uns 4, e os outros fazem roteiro e mapa.
44e. **O que o júri mais pegou nos vídeos de 30/12/2026 (conferir antes de mandar para ele):** a imagem prova o CONTRÁRIO da fala (o "na hora" que demorava mais que o atraso; o "4 trabalham" com todos parados) · a etiqueta de cena, a posição ou o nome entrega a resposta antes da voz · a quantidade de bichinhos ou objetos muda de uma cena para outra · o objeto volta ao estado antigo ou some na cena seguinte · criança parada em lugar perigoso (rua, tomada, frente de carrinho) · o traço de um acessório vaza para o rosto (usar save/restore) · texto que some em objeto que continua na tela. **Técnico:** o pincel (lineCap, lineJoin, tracejado, transparência) é zerado no começo de CADA quadro, e um quadro pedido sozinho sai idêntico ao da sequência, porque a gravação usa vários processos.
44f. **Efeito repetido (sirene, alarme, canto) nunca fica mais alto que a voz** (30/12/2026, vídeo 62: a sirene cobria a fala). Depois de gravar, rodar `python3 ferramentas/animacao/conferencia/voz-clara.py <pasta com mix.wav e voz.wav, 16 kHz mono>`: ele lista os segundos em que o som passa da voz; ouvir esses trechos no vídeo pronto e baixar o efeito se atrapalhar.
45. **Vídeo que substitui outro** só entra com o "sim" do professor (com o antes × depois quando ele pedir).
46. Código no repositório (`ferramentas/animacao/videos/<nome>/`); `voz/` e `out/` nunca entram no git.
46b. **Nome de personagem é nome comum, que qualquer voz lê certo** (decisão do professor, 26/12/2026: "melhor do que ficar caçando cabelo em ovo"). Nada de nome com "ã" no fim, grafia rara ou pronúncia duvidosa. Duplas: 6º **Lara e Bruno** (da Missão 2 do 2º bimestre de 2027 em diante; o Kauã fica só nos vídeos já prontos do 1º, e o Miguel só no vídeo 34, a Missão 1 do 2º: o Chilito partiu o nome, "Migu-el"), 7º **Duda e Caio**, 8º **Léo e Bia**, 9º **Júlia e Rafa**. O Bruno é um personagem novo, com visual próprio. **Nome reserva, já testado no Chilito e aprovado pelo ouvido do professor: Lucas** (para um personagem novo). Se um nome sair errado numa voz, troque o nome em vez de insistir; e **nome novo passa antes por um teste de poucos segundos no Chilito** (`teste-nomes-….mp3`), com o professor ouvindo: o Whisper não percebe nome partido.
46c. **Nome de personagem e palavra comum em português vão escritos normais, SEM guia de pronúncia** (professor, 26/12/2026, ao ouvir o vídeo 35: a Duda saiu quase soletrada, "D-U-D-A", e o Caio saiu "K-I-O"). O roteiro trazia "Caio: CAI-o · Duda: DU-da" na lista de PRONÚNCIA; a suspeita do professor é que a palavra partida em pedaços faz a voz ler partido, como já tinha saído "Migu-el" com "mi-GUÉL". Daqui em diante: o nome aparece só no texto, escrito normal, e a lista de PRONÚNCIA fica **só** para inglês, siglas, nomes estrangeiros e palavras que já deram erro. No máximo, uma frase inteira, sem hífen: "Duda e Caio são nomes comuns; leia de uma vez só, como numa conversa". ✅ **Testado e confirmado em 26/12** (`teste-nomes-v2.mp3`, os 8 nomes escritos normais, quase sem instrução): "ele falou as palavras perfeitamente". Era o guia que atrapalhava. Duda e Caio continuam. Os vídeos 38 (canoa) e o do 7º ano M3 (fitas) já tinham a voz gravada com o guia antigo: ficam assim, por decisão dele ("deixa como está, apenas corrigindo para não acontecer nos próximos"). O vídeo 35 fica como está, por decisão dele. **Vale para o roteiro todo** (professor, no mesmo dia: "você está subestimando a inteligência do Chilito e explicando muito uma coisa que deveria ser normal"): não explicar o que qualquer leitor lê certo (igarapé, trapiche, picadeiro, fibra óptica, Wi-Fi, link…). Na dúvida, não explique. A lista de PRONÚNCIA pode até não existir; quando existir, tem poucas linhas, só do que **já saiu errado** ou de nome estrangeiro difícil. ✅ **Confirmado num vídeo de verdade em 27/12/2026** (7º 2º bim. M4): com os nomes escritos normais e as instruções curtas, Duda e Caio saíram certos. Palavras do professor: "realmente o problema estava sendo você subestimar a inteligência do Chilito. Está tudo perfeito."
46d. **O nome do professor na voz é "Uélinton"** (testado e aprovado por ele em 27/12/2026: "1 e 2 ficaram perfeitos, o resto não"). O G é mudo, e o Chilito fala o G quando lê "Welington". No roteiro de voz, escrever **Uélinton** (o "Uélintom" também passou; usar sempre o primeiro). Reprovados por ele: Welinton, Wélinton, Uélito, Uélim Tom, Uéliton. **Na tela, na legenda e em todo texto escrito, o nome é sempre Welington**: no `falas.txt` vai como a voz diz, e o `trocas` do `index.html` põe "Welington" na legenda. É a exceção da regra 46c: esse é um nome que a voz já errou.
46e. **Nome que o conferidor ouve errado é voz errada, até o ouvido humano dizer que não** (professor, 31/12/2026, ao assistir aos vídeos 65 a 72: o Bruno saiu partido, "B r uno", a Lara saiu com R forte, "Larra", e o bug saiu "B u g"). O crivo já tinha ouvido "br 1", "alarra" e "b ag", e a IA leu isso como engano do Whisper. Daqui em diante: (1) depois do crivo, `conferencia/nomes-da-voz.py <pasta> <registro>` marca 🔴 cada nome de personagem (e cada "bug") ouvido diferente e junta esses pedacinhos num áudio curto; (2) com 🔴, **não se desenha**: o professor escuta o áudio curto e decide (serve ou regravar só aquele parágrafo); antes de pedir para regravar, a IA tenta `conferencia/troca-nome.py`, que troca o nome ruim por um bom da mesma voz sem mudar a duração (na Duda, o defeito aparece no espectrograma de dois jeitos: o som escorrega de "dê" para "u", ou o "da" sai comprido e subindo; o conserto só vale com o ouvido do professor); (3) o roteiro leva a regra 5, uma frase inteira e sem palavra partida (46c): "Nomes de pessoas: diga inteiros e de uma vez só, como numa conversa; nunca letra por letra. O R de Lara é fraco, como em cara"; (4) "bug" só quando for a palavra da aula, e uma vez só; no resto, dizer "erro". Os vídeos 65 a 72 ficam como estão, por decisão dele.
47. **Palavra que o Chilito já errou vai escrita do jeito que soa** (20/12/2026, aprovada pelo professor; **não é para todas**: a maioria das palavras em inglês ele fala certo; e a forma escrita sempre busca a pronúncia do inglês de verdade, não a aportuguesada). Lista das que já deram problema: **mouse → "máus"** (saiu "máux"), **Delete → escrito normal, "a tecla Delete", com nota "fale inteira, di-LÍT, nunca soletre"** (sozinho saiu soletrado; escrito "dilít" saiu "diliti"; decisão do professor em 21/12), **Kauã → "Cauã" + nota "ã nasal, como em irmã; igual nas duas vezes"** (saiu "Kaun" no começo e certo no fim do mesmo áudio: a voz muda conforme a frase, por isso o crivo ouve CADA vez que o nome aparece). No roteiro e no `falas.txt` só essas vão escritas assim, e a legenda mostra a grafia certa pelo `VIDEO.trocas` do `index.html` (`[["máus", "mouse"]]`). Evite a palavra no começo da frase quando ela deve sair minúscula na legenda (a troca não diferencia maiúscula). Palavra nova com problema entra nesta lista. **Crivo:** o Whisper "corrige" a pronúncia, então toda palavra em inglês (e sigla) é conferida ouvindo em janela curta antes de dar 🟢. **"Kauã" na legenda é obrigatório** (25/12/2026: os vídeos 14 a 18 saíram com "Cauã"; o professor deixou passar só dessa vez): o `conferir_regras.mjs` agora reprova o vídeo se faltar a troca em alguma cena.

---

# 🗄️ Registro histórico (como as regras nasceram; fluxo antigo do `video2d`)
> Obsoleto ou substituído (não seguir): voz HeyGen/ChatGPT e voz Gemini/Charon como padrão (hoje: Chilito); formato 1280×720 (hoje: 1920×1080); "vinheta de encerramento" (nunca existiu; hoje: cartão final); "copiar o modelo do cabo submarino" e `gravar.py`/`finalizar.py`/`verificador.py` para vídeo novo (hoje: `ferramentas/animacao/`); "2 s entre parágrafos" e "0,7 s de silêncio entre cenas" (hoje: 1 s e 2 s antes do "Onde eu uso isso?", sem mexer na voz); "pasta nova no Downloads" (hoje: cartão de arquivo → 🏭); custos e limites do Gemini; "versão v4".

## Regra nº 1: edutretenimento (pedido do professor em 18/11/2026)
- Referência: o **Especial Teclado** do 6º ano (2027), em que o teclado vira a "Cidade Teclado", com bairros. O professor quer que, quando alguém pensar no Portal da Informática, venha à cabeça esse tipo de vídeo.
- Não é copiar o "bairro": é o **jeito de abordar**. Transformar um assunto que costuma ser explicado de forma tradicional e maçante num "mundo" com regras próprias, personagens, humor e surpresa (cidade, estádio, viagem, caça ao tesouro…). A ferramenta principal é a **metáfora**: explicar o novo por meio de algo que o aluno já conhece.
- O vídeo tem que ser prazeroso de ver e, ao mesmo tempo, rico em conhecimento verificado. O aluno aprende se divertindo, quase sem perceber (**edutretenimento**, *edutainment*; **aprendizagem lúdica**).

## 🎨 Os 3 estilos de vídeo e seus nomes (nomes escolhidos pelo professor em 27/11/2026)
Quando o professor disser o nome, é exatamente este estilo. A voz (Chilito, desde 15/12/2026) e a vinheta pixel de abertura valem para os três.

| Nome | Como é | Referência |
|---|---|---|
| **Clássico** | O padrão atual: 2D com bonequinhos, câmera que se mexe e entra nas coisas, letra lisa, conceito em letras amarelas, selo do professor ("selo Tabajara", descrito neste documento) | `2027-7ano-m3/` (7º ano · M3 Registros) |
| **Pixel Grande** | Pixel art em tela de 320×180 ampliada 4×, letra quadradona (Press Start 2P), zoom e vista explodida. O professor achou o zoom grande demais e a letra difícil de ler de longe: não usar como padrão | `pixel-grande-7ano-b3-m4/` (M4 Golpes) e `pixel-neon-7ano-m3/render.py` |
| **Pixel Neon** | Pixel art com câmera mais aberta (cena em 85% da tela, pixels menores), letra pixel estreita (VT323, lê de longe e mostra acento), títulos curtos em tarja escura, brilho (glow) nos destaques, um assunto por vez. Mascote "faísca" viajando por um fio **só** quando o assunto tem caminho (ler/enviar dado, internet, hardware); sem poste/luz quando não tem a ver. Inspirado num reel de pixel art sobre a fiação da casa | `pixel-neon-7ano-m3/estilo_reel.py` (+ `estilo_cosmos.py`, a cena da faísca) |

- **Situação em 27/11/2026:** o Clássico continua o padrão. O Pixel Neon foi aprovado pelo professor ("ficou muito bom") como teste no 7º ano · M3; falta ele decidir se vira padrão de 2027.
- **Pixel Neon reaproveita a voz** do vídeo Clássico sem gerar de novo (corta a cena pelas pausas de `voz/voz_pausas.wav`): custo zero de voz. Para refazer: copiar `voz/voz_pausas.wav` e `voz/cenas/??.wav` da pasta Clássico para `voz/` e rodar `python3 estilo_reel.py` (os áudios ficam fora do git, como em todas as pastas de vídeo).
- **Cuidado de conteúdo:** ler um campo faz CÓPIA; a ficha continua com o valor (a faísca leva uma cópia, o valor fica na gaveta).
- Fontes em `ferramentas/video2d/fontes/` (VT323 e Press Start 2P, licença livre OFL).

## O que faz o padrão
- **Historinha com bonequinho**, no estilo "problema → solução": o aluno (bonequinho) tem uma dúvida, a câmera vai até onde a coisa acontece e a resposta aparece.
- **Câmera que se mexe e entra nas coisas**: mergulho da superfície até o fundo do mar, câmera andando de lado, zoom que entra dentro do objeto (o cabo, o computador, o roteador…) e mostra o que tem lá dentro.
- **Profundidade sem 3D**: camadas que andam em velocidades diferentes (o que está na frente anda mais rápido), peixes/objetos atravessando, bolhas, luz.
- **Bonequinho vivo**: pisca, mexe os braços, aponta, nada, se surpreende (boca em "O"), comemora. Pode usar acessórios da cena (máscara de mergulho, capacete…).
- **Conceito em letras grandes amarelas** com contorno azul-escuro, entrando com um "pulinho" no momento em que a voz fala dele.
- **Etiquetas amarelas com seta** apontando as partes do desenho (ex.: PROTEÇÃO, AÇO, FIBRA ÓPTICA).
- **Balões de fala brancos** curtos (o que o bonequinho pensa ou diz).
- **Etiqueta da etapa** no canto superior esquerdo (ex.: O PEDIDO, O CABO SUBMARINO, DENTRO DO CABO).
- **Selo do professor sempre visível** no canto superior direito: **só o nome "Prof. Welington Laignier" e, embaixo, "Informática · Nº ano"**, centralizados, com folga dos dois lados. **Sem o "W" redondo** (padrão aprovado pelo professor em 20/12/2026, para todos os vídeos daqui em diante). O nome nunca encosta na borda da caixa (o verificador confere). Cartão final com o nome dele. A escola só aparece em segundo plano.
- Visual: cores vivas e chapadas, fonte Poppins bem grossa, formato horizontal 16:9 (era 1280×720 no `video2d`; na animação em código é **1920×1080**), 30 quadros por segundo.
- 🔤 **Fonte Poppins sempre (20/12/2026):** vem da pasta `ferramentas/animacao/fontes/` do repositório (o `nucleo.js` carrega de lá) e é instalada pelo `ferramentas/preparar_maquina.sh`. Se ela faltar, o `verificador` reprova e nada é gravado (no `video2d`, o quadro sai com uma faixa vermelha). Sinal de fonte trocada: buracos entre as palavras da legenda e nome fora do selo.
- 🙃 **Nenhum texto de cabeça para baixo ou espelhado na tela** (20/12/2026): quando um desenho gira ou vira (ex.: a árvore "de verdade" que vira de cabeça para baixo), os rótulos só aparecem depois que ele termina de virar. Texto invertido parece erro.

## Regras que não mudam (de antes)
- Vídeo só para o professor projetar (aba 🎤 Aula do painel); os computadores dos alunos não têm som.
- Voz (antigo; hoje é o Chilito): o professor gerava no HeyGen (ou no ChatGPT) e mandava o MP3. **Nunca esticar nem alterar a voz**: as cenas é que se ajustam à voz. Música de fundo baixinha, em volume fixo. Vinheta de entrada (a de encerramento nunca existiu: a finalização é o cartão final).
- Toda sigla e todo termo técnico explicados; "Onde eu uso isso?" no fim.
- Cada vídeo pronto vai para o YouTube (não listado, conteúdo para crianças, playlist da série) e o id entra em `P.videosMissao` (`js/historia.js`).

## Como fazer (para o Claude)
1. Copiar `ferramentas/video2d/modelo-cabo-submarino.html` e reaproveitar as peças prontas: `boneco()`, `balao()`, `palavra()`, `etiqueta()`, `chip()`, `selo()`, cenários e a função `render(t)` com a linha do tempo.
2. Escrever as cenas da missão (falas = as da História em `dados/historias/`), uma ideia por cena, com movimento de câmera.
3. Antes de gravar: desenhar alguns quadros nos momentos mais cheios e conferir (nada cobrindo nada, texto legível).
4. Gravar: `python3 ferramentas/video2d/gravar.py <cena.html> <saida.mp4>` (Chrome sem tela + ffmpeg). Depois juntar a voz e a música com `-c:v copy`.
5. Versão: os vídeos v3 (estilo antigo) estão no YouTube; os refeitos neste padrão são a **v4**.

## 💬 Legenda de UMA linha (26/11/2026, pedido do professor)
A legenda do rodapé tem **uma linha só**: o texto da cena é dividido em trechos que cabem numa linha (primeiro frase por frase, depois nas vírgulas, e só então em partes de tamanho parecido); as palavras acendem conforme a voz e, quando o trecho acaba, entra o próximo. Ocupa só a faixa de baixo (y ≈ 640 a 718) e não cobre metade da tela como a de várias linhas. Está no `modelo-v4.html` (função `legenda`); todo `video.html` é gerado de novo com `novo_video.py` para pegar a mudança.

## 🎙️ Voz Gemini e crivo da narração (26/11/2026)
- **⭐ VOZ OFICIAL = CHILITO (decisão do professor, 15/12/2026):** daqui em diante, a voz dos vídeos é a do **Chilito (Muse, a IA da Meta)**, "muito melhor do que a do Gemini e mais fácil de conseguir". O Claude escreve o roteiro de voz (linha `Nome do arquivo:` no topo, emoções entre colchetes, pronúncias), o professor grava com o Chilito e sobe na pasta "Áudios do Chilito" do Drive (regra do nome mais abaixo). O Gemini/Charon descrito nesta seção **não é mais o padrão**: fica só como reserva, se o professor pedir. O crivo da narração (palavras extras, trocadas ou faltando) e a regra de nunca acelerar nem cortar a voz continuam valendo para o áudio do Chilito.
- **🎯 Voz de referência:** a do 7º ano · Missão 3 (Registros). Marcações de emoção automáticas do `narrar.py` (poucas, por bloco); não marcar frase por frase à mão no `emocoes.json`, que deixa a voz artificial (teste pixel de 27/11).
- **Voz:** `gemini-2.5-pro-tts`, voz **Charon**, a mesma para todos os vídeos; o estilo (sorriso na voz, pausas antes das palavras importantes, sem tom de desenho animado) e o ajuste leve por série estão em `ferramentas/video2d/vozes/estilos.json`. A chave fica só em `~/.segredos/` (nunca no repositório).
- **Emoção por momento:** antes de cada trecho vai uma direção entre colchetes — `[suspense]`, `[animado]`, `[explicando]`, `[surpresa]` — que a voz usa e não lê. `narrar.py` marca sozinho (problema = suspense, descoberta = surpresa, conceito = explicando, abertura, "Onde eu uso isso?" e fim = animado); para acertar uma cena à mão: `<pasta>/emocoes.json` com `{"3": "[suspense] texto…"}`.
- **Comando:** `python3 vozes/narrar.py <pasta> <série> --montar <saida.mp4>` (gera cena por cena, passa pelo crivo, junta as cenas e chama `finalizar.py --usar-cortes`, que põe a vinheta).
- **✅ Crivo obrigatório (não deixar passar nada):**
  1. **Palavras extras, trocadas ou faltando:** cada cena é transcrita (Whisper local) e comparada palavra por palavra com o texto (números por extenso e em algarismos contam como iguais). Diferença → a cena é gerada de novo (até 3 vezes); se continuar, o vídeo **não é montado** e a cena é revista. Ex.: no teste de 26/11 a voz disse "na sétima *gaveta*" sem a palavra estar no texto.
  2. **Segundos:** duração e velocidade (palavras por segundo) de cada cena, numa faixa normal; o custo é por segundo de áudio, e o suspense alonga um pouco.
  3. **Gasto:** toda chamada vai para `vozes/custos.csv` (tokens de texto, tokens de áudio, segundos, US$), com limite de segurança (`--limite-usd`, padrão US$ 10) que interrompe a geração; a cada lote, conferir o gasto real no Google Cloud (Faturamento › Relatórios) e avisar o professor. Preço: US$ 1 por milhão de tokens de texto e US$ 20 por milhão de tokens de áudio (cerca de 25 tokens por segundo).
  4. **🟢🔴 Desvio inofensivo vs. desvio que muda o sentido (27/11/2026, `vozes/crivo_verde.py`):** a voz vem primeiro e o vídeo se encaixa nela. Quando a voz foge do texto, o crivo classifica:
     - 🟢 **verde (aceita sem gerar de novo):** até 2 palavras de apoio a mais ou a menos ("já", "bem", "então", "aí", "agora", "né"…), fora do começo da frase. O `narrar.py` corrige o texto para o que a voz falou: `falas.txt`, `emocoes.json`, as constantes `F<n>` e as legendas próprias parecidas (cenas.js/video.html), e registra tudo em `voz/aceitas.json`. Economiza a chamada e o dinheiro.
     - 🔴 **vermelho (gera de novo, como antes):** número, negação ("não", "nunca", "só"…), termo técnico de `vozes/protegidas.txt`, nome próprio, palavra nova que não é de apoio, palavra trocada, mais de 2 palavras, mudança no começo da frase ou em palavra que dispara efeito/placa (`em(F<n>, "…")`).
     - Na dúvida é vermelho. `--sem-verde` desliga o verde. Testado em 27/11 sem gastar nada: 🟢 "já"/"bem" aceitos e textos corrigidos; 🔴 "link"→"site" barrado e parou no limite; pasta sem diferença ficou idêntica.

## Custo
- O primeiro vídeo de cada série gasta um pouco mais (criar cenários novos).
- Os seguintes reaproveitam bonequinho, balões, etiquetas e selo: custo parecido com o da História de antes.
- 3D: o vídeo inteiro em 3D continua fora (gasta muito mais e ficou pior). Desde 25/12/2026 (decisão do professor), entra o 🧊 **3D no nosso estilo só nos objetos**: peças já gravadas, que custam quase nada a mais na montagem (ver `docs/CARDAPIO-ANIMACAO.md`, ficha 4.8).

## Peças prontas e cuidados (6º ano · Missão 1 v4, 09/11/2026)
- `ferramentas/video2d/lib.js`: bonequinho (`boneco`, com `camisa`, `cabelo:"longo"` para meninas), balões, palavras, etiquetas, selo.
- `ferramentas/video2d/6ano-m1/`: o vídeo completo (16 cenas), `audio.py` (música e efeitos sintetizados, sem arquivos de terceiros), `alinhar.py` (acha as pausas da voz e define o tempo de cada cena) e `durs.json` (tempos usados).
- Cuidados aprendidos: o cabelo comprido não pode passar por baixo do queixo (parece barba); mão sempre de desenho animado (estilo emoji 👉, com contorno macio e dobrinhas), apontando de lado com os outros dedos dobrados (`maoApontando`), nunca um dedo sozinho em pé (parece gesto obsceno). Nada importante no rodapé, onde fica a legenda.
- Fluxo: falas → o professor gera o MP3 (pausa de 1 s entre parágrafos) → `alinhar.py` → `gravar.py <saida> durs.json` → `audio.py` → mistura com a voz (música cerca de 18 dB abaixo da voz).

## Abertura de todo vídeo (pedido do professor em 09/11/2026)
- A abertura tem que ser **"digna de um Oscar"**: enquanto a voz fala o título, o título e o problema da aula aparecem **com destaque e efeito**, numa mini cena criada para o tema daquela missão. **Não precisa ser sobre mistério**: cada vídeo tem a sua ideia própria (aventura, desafio, corrida, viagem, alerta…). O exemplo do 6º ano M1 é um mistério: o nome da missão em cima, uma mini cena do mistério no centro (ex.: no 6º M1, o arquivo pisca e some, fica o contorno tracejado e um "?" grande com interrogações voando) e o **subtítulo do problema em letras grandes amarelas** com uma tremidinha (ex.: "O MISTÉRIO DO TRABALHO QUE SUMIU!").
- Recursos que ajudam: holofote, efeito sonoro curto combinando com o clima da abertura (ex.: `misterio` em `audio.py` para suspense) e o bonequinho reagindo no canto.
- O nome **Prof. Welington Laignier** fica em destaque na abertura (faixa amarela embaixo), além do selo de sempre.

## Pausa entre assuntos (pedido do professor em 09/11/2026, a partir do 8º ano)
- Ao trocar de assunto ou tópico (ex.: do último conceito para o "Onde eu uso isso?"), tem que haver uma **pausa perceptível**.
- No texto para a voz: pedir **2 segundos de pausa entre os parágrafos** (cada parágrafo é uma cena).
- Na montagem: além da pausa da voz, inserir **cerca de 0,7 s de silêncio** em cada troca de cena (só separando os trechos da voz, sem esticar nem alterar a voz), com o "vush" de transição e a troca de cena acontecendo nesse respiro.

## A legenda nunca cobre nada (pedido do professor em 09/11/2026)
- A legenda fixa do rodapé **nunca** pode ficar por cima de texto ou informação da cena (no 7º ano, a etiqueta "A NOSSA SALA DE INFORMÁTICA" ficou coberta).
- Regra: **nenhum vídeo é gravado sem passar pelo verificador**: `python3 ferramentas/video2d/verificar_legenda.py <pasta_do_video> <durs.json>`. Ele percorre o vídeo a cada 0,1 s, mede onde a legenda está e onde há texto na cena, e lista cada conflito (texto e segundos). Só gravar quando ele disser "OK".
- O verificador só enxerga textos; para desenhos importantes (bonequinho, telas, objetos), conferir os quadros com `quadros.py` e deixar tudo acima da faixa da legenda (cerca de y = 570 em 720).

## Legenda escrita do jeito certo (pedido do professor em 09/11/2026)
- O texto para a voz pode trazer as siglas escritas do jeito que se fala ("dê ene ésse", "í pê", "tê cê pê barra í pê"), para a narração pronunciar certo.
- A **legenda** do vídeo mostra sempre a forma escrita correta (DNS, IP, TCP/IP, HTTPS, Ctrl + S). Em cada cena: `fala` = texto falado; `legenda` = texto escrito (usado na tela quando existe).

## Legenda sincronizada com a voz (anotado pelo professor em 10/11/2026)
- Nos 8 vídeos de 10/11, voz e efeitos sonoros ficaram no lugar certo, mas **em alguns momentos a legenda ficou fora de sincronia** com a fala.
- Causa: as palavras da legenda acendem num ritmo igual ao longo da cena, e a voz não fala num ritmo igual (respira nas vírgulas e nos pontos, acelera em listas).
- **Feito a partir do vídeo extra do 8º M1 (10/11):** `alinhar_frases.py` alinha cada frase às pausas da voz (rápido, funciona mesmo quando a voz não faz pausa longa entre parágrafos) e confere pelos "núcleos de sílaba" do áudio; `fala_sync.py` grava no `video.html` o início real de cada palavra (`window.FALA`). A legenda acende pela fala real e os desenhos e efeitos são marcados por palavra (`A("palavra")`), então tudo acompanha a voz. Montagem: `alinhar_frases.py` → `fala_sync.py` → `finalizar.py --usar-cortes`.
- Correção para os próximos: usar as pausas que o `finalizar.py` já encontra dentro de cada parágrafo para acender a legenda por trecho (cada trecho entre duas pausas acende no tempo real em que é falado, dividido pelas sílabas) e, antes de entregar, conferir quadros em 2 ou 3 pontos de cada vídeo.

## Vídeo extra "ultra explicado" (combinado em 10/11/2026)
- **Não é o padrão.** O padrão continua sendo o videozinho curto de cada missão.
- O vídeo extra é um reforço que o professor pede **só quando o assunto exigir** (quando ele perceber que a turma vai ter dificuldade mesmo com a explicação e o vídeo curto).
- Como é: explica a missão inteira do começo ao fim, passo a passo, como para uma criança, com historinha (ex.: Bia e o robozinho Bit com cartas numeradas), usando os mesmos exemplos das tarefas do portal. Pode ser mais longo (o do 8º M1 tem cerca de 6 minutos).
- Primeiro: `ferramentas/video2d/8ano-m1-extra/` (Listas: busca sequencial, busca binária e método da bolha).

## ✅ Lista de conferência obrigatória (25/11/2026, cobrança do professor: "não temos motivo para economizar")
Em 25/11/2026 a varredura achou 30 vídeos de 2027 abaixo do padrão (9 a 10 cenas, sem câmera, cara de slide). Nenhum vídeo sai sem cumprir TODOS os itens:

**Roteiro (o vídeo tem que prender E ensinar)**
1. Uma história com começo, meio e fim que atravessa o vídeo inteiro (o personagem tenta, erra, descobre e vence), não só a 1ª e a última cena.
2. Um "mundo" ou metáfora para o tema (ex.: 8º M4 = programa de auditório "Show do Meio"; Especial Teclado = Cidade Teclado).
3. O conteúdo da apostila inteiro e correto: todo conceito, termo e exemplo da missão aparece, explicado e demonstrado (não basta citar).
4. Ritmo: frases curtas, surpresa e humor; uma ideia por cena; 12 a 20 cenas, conforme o conteúdo.

**Visual**
5. Abertura "digna de Oscar": mini cena própria do tema, com o título, o subtítulo do problema e o nome do professor em destaque.
6. Câmera que se mexe: aproxima, afasta, passeia e entra nas coisas (função `camera()`), em quase todas as cenas.
7. Profundidade: cenário em camadas (fundo, meio, frente), luz e objetos atravessando.
8. Mostrar acontecendo: o bonequinho FAZ (as coisas caem, acendem, pulam), em vez de cartão ou tabela de texto. Tabela só como resumo.
9. Bonequinho vivo e presente na maioria das cenas, reagindo (pisca, aponta, comemora, se assusta).
10. Conceito em letras grandes amarelas, etiquetas com seta e balões de fala.
11. Legenda não cobre nada (verificador) e quadros conferidos antes de entregar.
12. **Narração passou no crivo** (`vozes/narrar.py`, 26/11/2026): nenhuma palavra extra, trocada ou faltando; segundos e velocidade de cada cena conferidos; custo registrado em `vozes/custos.csv` e gasto real conferido no Google Cloud a cada lote.

### 🤖 Verificador automático (obrigatório, 25/11/2026)
`python3 ferramentas/video2d/verificador.py <pasta>` (ou `todos`). Desenha o vídeo de verdade e espiona cada texto e cada fundo pintado no canvas. **Só entrega quem sair ✅ APROVADO (zero erros).**
- ❌ Reprova: legenda cobrindo texto; texto maior que o fundo/barra/contorno atrás dele; texto embaixo do selo; abertura sem mini cena; sem cartão final; câmera parada (menos de 40% das cenas); poucos personagens (menos de 30%); poucas palavras-conceito amarelas (menos de 25%); falta "Onde eu uso isso?" em cena própria; cena sem movimento; roteiro curto; conceitos da apostila faltando (mais de 40% das palavras-chave do resumo).
- ⚠️ Avisa: ortografia (dicionário pt-BR do LibreOffice; nomes próprios aceitos ficam em `verificador-palavras.txt`), número por extenso sem legenda em algarismos, texto cortado na borda, textos sobrepostos, poucas setas/balões, cena sem efeito sonoro, sem "Missão cumprida".

Piloto no padrão completo: `ferramentas/video2d/2027-8ano-m4/` (13 cenas, câmera, palco em camadas, plateia que reage).

## 🔁 RODÍZIO DE VINHETAS 3D (decisão do professor, 25/12/2026): cada aula abre com uma diferente
**Regra em vigor, no lugar da vinheta única.** As 8 foram aprovadas pelo professor em 25/12/2026. São 8 vinhetas toda em 3D, de 10 s, com música própria, e 8 missões por bimestre: dentro do bimestre a turma **nunca repete**. Cada série começa num ponto do circuito e, a cada bimestre, a ordem anda uma casa.
1. O Portal (`portal3d`) · 2. A Fábrica (`fabrica3d`) · 3. O Cubo (`cubo3d`) · 4. O Foguete (`foguete3d`) · 5. A Cidade (`cidade3d`) · 6. O Fliperama (`fliperama3d`) · 7. A Impressora 3D (`impressora3d`) · 8. O Fundo do Mar (`mar3d`)

| 1º bimestre | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 |
|---|---|---|---|---|---|---|---|---|
| 6º ano | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| 7º ano | 3 | 4 | 5 | 6 | 7 | 8 | 1 | 2 |
| 8º ano | 5 | 6 | 7 | 8 | 1 | 2 | 3 | 4 |
| 9º ano | 7 | 8 | 1 | 2 | 3 | 4 | 5 | 6 |

- **Ninguém escolhe na mão:** `montar.sh … --vinheta "MISSÃO 7" "TÍTULO" "7º ANO"` lê a série, o bimestre e a missão no nome da pasta (`2027-7ano-m7`, `2027-7ano-b2-m7`) e pega a certa. Tabela dos 4 bimestres: `python3 ferramentas/animacao/vinhetas/rodizio.py --tabela`.
- **Os vídeos já prontos (01–21) ficam com a vinheta que têm**; o rodízio vale do 7º M7 em diante. Forçar uma: `--vinheta-nome <nome>`, só se o professor pedir.
- **Vinheta nova:** `vinhetas/base3d/base.js` tem o que é comum (contorno, luz, letras em 3D, placas, confete); copiar a pasta de uma, escrever o `src.js`, rodar `base3d/montar3d.sh` e compor a música no `jingle.py`. Testar com título curto, comprido, com acento e com pontuação. O professor aprova antes de entrar no rodízio. Cada uma leva uns 5 min para gravar.
- Cada vinheta tem cenário, cores e jeito de montar o título próprios. Só o texto muda de um vídeo para outro.

## ⚡ Vinheta "O circuito" (10 s): oficial de 23 a 25/12/2026; hoje só com `--vinheta-nome circuito`
Placa de circuito no escuro; faíscas douradas correm pelas trilhas e acendem, de cima para baixo, "💻 PORTAL DA INFORMÁTICA", a missão, as letras do título (a faísca passa embaixo delas), o ano e o nome do professor; a placa pulsa e tudo vira luz dourada. Música própria sintetizada (pulso eletrônico + arpejo que sobe com as letras). Só o texto muda em cada vídeo (título longo encolhe a letra sozinho).
- Gerar sozinha: `bash ferramentas/animacao/vinhetas/gerar.sh circuito "MISSÃO 2" "TÍTULO" "6º ANO" vinheta.mp4 [video.mp4 final.mp4]`.
- No vídeo: `montar.sh … --vinheta "MISSÃO 2" "TÍTULO" "6º ANO"` já cola a oficial. A pixel antiga continua disponível com `--vinheta-pixel` (só se o professor pedir).
- Também existem, prontas e não usadas: "A turma chega", "O portal abre" e o "napolitano" (as três juntas) em `ferramentas/animacao/vinhetas/` (o professor viu as quatro; escolheu o circuito).
- Os vídeos 01–13 já feitos continuam com a pixel (não se refaz vídeo só por causa da vinheta).

## 🎮 Vinheta pixel (a antiga: de 25/11 a 23/12/2026; hoje só com --vinheta-pixel)
Antes de todo vídeo de missão: o Prof. Welington em pixel art (o do jogo Byte) corre numa mini fase pegando chips com placar, bate no bloco ?, o balão escreve “BEM-VINDO À MISSÃO!” letra por letra, missão e título digitados (acentos desenhados ponto a ponto), o Byte chega e os dois comemoram, START! e a tela se desfaz em quadradinhos. Música e efeitos de 8 bits do jogo. `python3 ferramentas/video2d/vinheta/gerar_vinheta.py "MISSÃO 6" "TÍTULO" "8º ANO · 1º BIM. 2027" vinheta.mp4 [video.mp4 final.mp4]` — é colada ANTES do vídeo, então a voz e a legenda do vídeo não mudam.

### Selo do professor (26/11/2026)
- O verificador reprova qualquer texto que **encoste** no selo (antes só reprovava quando cobria mais de 15% do texto).
- `palavra()` (lib.js) desvia sozinha do selo: desliza para a esquerda ou, se não couber, desce.
- A placa do "MISSÃO CUMPRIDA!" foi para `rr(70, 92, 860, 112)`, com o texto em (500, 148), longe do selo.

## 🏝️ REGRA: cada série é uma ilha (30/11/2026, pedido do professor)
Um aluno de uma série **não assiste nem lê** o material de outra série, e não lembra o que viu um ano antes. Então:
- **Nunca** escrever "no 7º ano você viu…", "como você aprendeu no 6º ano…", "lembra do ano passado?", nem comparar com o vídeo ou a aula de outra série ("o aviso de vocês é diferente").
- Quando o conteúdo depende de algo de outra série, **explique de novo, completo**, como se fosse a primeira vez ("Uma lista guarda vários dados em ordem…"). No máximo use "Você sabia?" ou "Relembrando:", sem citar a série.
- Vale para apostila (original e ilustrada), roteiro, guia, vídeo, prova e jogos.

## 📢 Vídeos de AVISO (30/11/2026, ideia do professor) — regras próprias e verificador próprio
Aviso = vídeo curto em que o **Prof. Welington em desenho** (o mesmo do pixel da vinheta, no estilo das apostilas: cabelo escuro curto, barba, camisa branca com crachá "PROF", calça azul; função `profW()` em `ferramentas/video2d/aviso-ultima-semana/pecas.js`) dá um recado à turma. Passa no começo da aula, antes do vídeo da aula, em sincronia (projetor + tela dos alunos, com legenda, porque os PCs dos alunos não têm som).
- Pasta começa com `aviso-` e o título da aba com `Aviso · …`; **sem vinheta** (`finalizar.py … --sem-vinheta`).
- 15 a 75 s; a 1ª fala começa com "Atenção…"; o professor aparece em pelo menos metade das cenas; a mensagem principal aparece **escrita na tela** em pelo menos 60% das cenas; a última cena tem um fecho (frase final ou comemoração).
- 🏝️ Cada série é uma ilha: o aviso nunca compara com outras turmas ou séries.
- Não tem "Onde eu uso isso?", abertura de Oscar, cartão final nem "Missão cumprida". As regras visuais (legenda que não cobre nada, texto dentro do fundo, nada cortado, movimento sem travar) e a ortografia valem igual.
- O `verificador.py` reconhece sozinho a pasta `aviso-*` e aplica estas regras (`avisos_regras()`).
- **🔁 Fluxo de um aviso novo (combinado com o professor em 30/11/2026):** (1) ele explica o recado e para quais séries; (2) o Claude escreve o roteiro e ele aprova; (3) o Claude monta o vídeo, passa no verificador, sobe no YouTube (Não listado, para crianças) e entrega numa pasta nova do Downloads; (4) o Claude deixa configurado no painel (🎤 Aula › 🚦 Sala de espera › **📢 Aviso da semana**: códigos dos vídeos, texto da faixa do lobby e data final). Na aula é automático: a faixa aparece no lobby, o 🎬 Começar pelo vídeo toca o aviso e depois o vídeo da aula, e tudo some sozinho depois da data final. O professor pode ajustar sozinho na mesma gaveta.

## 🎨 Animação em código e o cardápio de estilos (03/12/2026, aprovado pelo professor: "que salto gigantesco… ficou muito melhor")
- A partir do teste antes × depois do 6º ano 2027 · M2, os vídeos podem ser feitos com a **animação em código** (`ferramentas/animacao/`): personagem com emoções atuadas (antecipação, reação e acomodação; nunca parado), **isométrico 2.5D** para lugares e caminhos e **adesivo explicativo** (cartões com borda branca, câmera passeando numa tela grande) para conceitos, listas e etapas.
- **Quem escolhe o estilo de cada cena é o Claude**, como diretor de arte, pela régua de `docs/CARDAPIO-ANIMACAO.md` (tipo de cena → estilo). O professor aprova só o **mapa do vídeo** (uma linha por cena) e o resultado. Estilo usado pela primeira vez → amostra de 20–30 s antes.
- Toda conversa de vídeo segue a skill **"diretor-de-animacao"**. Todas as regras deste documento continuam valendo (voz, crivo, legenda, sem congelar, termo em inglês, regra do jogo, nome do professor, cada série é uma ilha, vídeo reaproveitável).
- Montagem e conferências num comando: `bash ferramentas/animacao/montar.sh <pasta> [--vinheta …]` (verificador de legenda/selo/etapa, freezedetect, telas pretas, volume e folha de contato).
- Vídeo feito assim **não substitui** o vídeo atual no portal nem no YouTube sem o "sim" do professor; quando for troca, entregar o **antes × depois**.

## 📌 Regras do professor sobre vídeos (trazidas da memória do Claude em 28/11/2026, para a memória ficar mais leve)

- **📁 Entrega no computador do professor (30/11/2026):** tudo o que vai para a pasta Downloads dele vai **numa pasta nova, só daquela entrega**, com nome bem claro: `SUBIR <dd-mm> - <o que é> (<título>)`, por exemplo `SUBIR 30-11 - Video aula IA 7o ano (Quem inventou a IA)`. Nunca misturar arquivo novo com coisa antiga numa pasta que já existe.
Estas regras valem em toda conversa. A memória do Claude passou a apontar para esta seção.
- Os slides foram substituídos por vídeos narrados das missões, um por missão, no padrão 2D (18/11/2026). Eles são projetados na sala (os PCs dos alunos não têm som) e ficam no painel do professor; quem estuda em casa assiste no portal.
- Vinheta de entrada em todos os vídeos (não há vinheta de saída: a finalização é o cartão final "Agora é com vocês!"), com música baixinha; a de entrada é a de 10 s em pixel art com o professor, no estilo do jogo Byte (ferramentas/video2d/vinheta), desde 25/11/2026.
- **🎙️ Vozes do Chilito e o NOME de cada áudio (06/12/2026, aprovado pelo professor):** as vozes que o professor gera com o Chilito (IA Muse) ficam na pasta **"Áudios do Chilito"** do Google Drive dele. **Quem dá o nome é o Claude, no roteiro:** todo roteiro de voz traz no topo a linha `Nome do arquivo: voz-<pasta do vídeo>-v<versão>.mp3` (a pasta do vídeo é a do portal, ex.: `voz-efeitos-demo-v1.mp3`, `voz-2027-7ano-m3-v1.mp3`); gravou de novo → `v2`, `v3`…; em partes → `-parte1`, `-parte2`. O Chilito salva **exatamente** com esse nome; roteiro sem a linha → ele pergunta; nome que já existe → não substitui e avisa. Quando o professor disser "já subi", a conversa com o Google Drive conectado busca o áudio na pasta pelo nome (não precisa anexar) e faz o crivo. (O código antigo com data e hora, `audio` + DDMMAAAA + HHMM, não vale mais; o único arquivo assim é `audio061220262032.mp3`, a voz do vídeo "Os 12 efeitos".)
- Voz: **Chilito (Muse, da Meta), oficial desde 15/12/2026**; antes era Gemini TTS (gemini-2.5-pro-tts, voz Charon), hoje só reserva. As cenas se encaixam na voz, sem esticar nem alterar a voz; música de fundo baixinha em volume fixo; o nome do professor, com a série e as turmas, em destaque em todos os vídeos.
- Narração um pouco mais animada onde couber, com surpresa e suspense nos momentos certos (direções de emoção entre colchetes, que a voz não lê) (26/11/2026).
- Crivo da narração, sem deixar passar nada: transcrever e comparar com o texto. Um desvio pequeno e inofensivo é aceito e a legenda se ajusta (desde 27/11/2026). Mudou sentido, termo técnico, número ou nome: gerar de novo. Conferir os segundos e o custo (por segundo de áudio) e fiscalizar o gasto real no Google Cloud a cada lote.
- Padrão de qualidade ("selo Tabajara", 09/11/2026): historinha problema → solução, câmera que entra nas coisas, profundidade, bonequinho que pisca, aponta e reage, conceito em letras grandes amarelas, etiquetas com seta, balões e o selo do professor. Abertura "digna de um Oscar": título e problema da aula com uma mini cena própria de cada missão, e o nome do professor em destaque. 3D: só no nosso estilo e só em objetos (decisão de 25/12/2026, no lugar do "3D descartado" de 09/11/2026; ficha 4.8 do cardápio).
- Pausa perceptível ao mudar de assunto; a legenda nunca cobre informação da cena; a legenda fica sincronizada com a voz ao milésimo.
- Duração de até uns 16 min não é problema, desde que prenda a atenção. O vídeo "ultra explicado" é extra, só quando o professor pedir.
- Nunca simplificar o padrão por conta própria: abaixo do padrão, refaz (mesmo que seja preciso refazer o áudio).
- O professor não confere vídeo por vídeo: tudo passa pelo verificador (ferramentas/video2d/verificador.py), e se passar é só avisar e seguir.
- **🎙️ Primeiro a voz, depois a montagem (regra do professor, 29/11/2026):** a voz pode sair com palavrinhas a mais ou a menos ("já", "bem", "então"…), e o crivo 🟢 verde aceita e **muda o texto da fala e da legenda** para ficar igual ao que a voz disse. Por isso a ordem é sempre: (1) roteiro e cenas desenhadas, verificador sem voz; (2) **voz** cena por cena com o crivo completo (`narrar.py`); (3) só então a **montagem final** (`--montar`), o verificador de novo e a conferência dos quadros (legenda e sincronia). Nunca montar, conferir a legenda final, subir no YouTube nem ligar no portal antes de a voz passar no crivo; se a voz for refeita, refazer também a montagem.
- **⭐ Vídeo de referência (30/11/2026):** a aula especial "Quem inventou a IA?" (8º e 9º ano) é o estilo que o professor procurava desde o começo ("agora sim tá no ponto que eu queria"): roteiro em mundo/história, desenhos em camadas, voz Gemini Charon com emoção, legenda na palavra exata e movimentos suaves. Na dúvida sobre o padrão de um vídeo novo, comparar com ela (pastas `especial-ia-8ano` e `especial-ia-9ano`, ramos `aula-especial-ia*`).
- **🇺🇸 Termo em inglês falado em inglês, depois em português, depois a explicação (regra do professor, 30/11/2026):** quando o assunto tiver um termo que nasceu em inglês, a narração diz o termo **em inglês, com pronúncia de inglês** (como "Artificial Intelligence" no vídeo do 9º ano da aula especial da IA, que o professor adorou), depois a **palavra em português** ("inteligência artificial") e só então a **explicação** em português. Na tela, o termo em inglês aparece escrito em destaque junto com a fala. Vale para os próximos vídeos (o do 8º da aula especial não precisa ser refeito). Seguir a regra das traduções: traduzir só quando a tradução faz sentido (ex.: *machine learning* → aprendizado de máquina); quando não há tradução útil (ex.: *software*), dizer o termo em inglês e ir direto para a explicação. Na voz Gemini, escrever o termo em inglês normalmente no texto da fala (ela já pronuncia em inglês) e conferir no crivo que saiu em inglês.
- **🧭 A regra do jogo logo no começo (organizador prévio, regra do professor, 30/11/2026):** toda história com um objetivo que se acumula (peças que voltam ao robô, placas no varal, provas do detetive, figurinhas…) **explica no começo, na fala e na tela, como a aventura funciona** — o que o herói vai juntar, onde isso aparece (ex.: os 8 encaixes vazios no peito do Cronobô) e como fica no fim. Nunca contar com o aluno ter visto o vídeo de outra série (🏝️ cada série é uma ilha). Nasceu do vídeo do 7º da aula de IA, que só dizia no fim que as placas devolviam as peças ao Cronobô; corrigido em 30/11 com a fala da missão e a cena dos encaixes. Conferir isso ao aprovar o roteiro.
- **🎯 Todo vídeo tem a sincronia fina com movimento suave (regra do professor, 30/11/2026 — "ficou muito bom mesmo"):** é o padrão de TODOS os vídeos, novos e refeitos: legenda acendendo na palavra exata da voz e movimentos suaves que acompanham o ritmo da fala, sem parar. Já vem pronto: o `modelo-v4.html` (usado pelo `novo_video.py`) tem o motor com `window.SYNC`, e o `finalizar.py --usar-cortes` roda o `sync_cenas.py` sozinho depois da voz. Vídeo antigo que for remontado ganha o mesmo motor (copiar o bloco do `render()` do modelo para o `video.html` dele).
- **🎬 Movimentos nunca travam (regra do professor, 30/11/2026):** a legenda pode (e deve) seguir a palavra exata que a voz está falando, mas o **relógio dos movimentos/efeitos nunca pode parar** nas pausas da voz (vírgula, ponto, respiração). Ele só pode desacelerar, de forma suave. Erro real que aconteceu: na aula especial "Quem inventou a IA?" (8º e 9º), a sincronia fina fez o relógio da cena seguir a palavra falada; em cada pausa tudo parava e o professor sentiu o vídeo "engasgando, como se estivesse travando". Correção: legenda na palavra exata; efeitos com a média do relógio sincronizado numa janela de 3 s (`sync_cenas.py` + `render()` do `modelo-v4.html`). **Conferência obrigatória antes de entregar** qualquer mudança no tempo do vídeo: contar os congelamentos com `ffmpeg -i video.mp4 -vf "freezedetect=n=0.0005:d=0.4" -map 0:v -f null - 2>&1 | grep -c freeze_start` e comparar com a versão anterior; se subir, há travamento — corrigir antes de mandar.
- **Vídeo reaproveitável (28/11/2026):** dentro do vídeo não vai nada que mude de ano para ano (ano, bimestre, turma, data, "na aula passada"). O vídeo fala só do conteúdo da missão; essas informações aparecem pelo portal, por cima (barra de título, vinheta, letreiro). O nome do professor continua em destaque dentro do vídeo. A Revisão é feita **em partes, uma por missão** ("Rev M1", "Rev M2"…), e o portal emenda a vinheta e só as partes das missões que a turma viu. **Formato aprovado (28/11/2026): 🚂 Trem da Revisão** (cada parte é uma estação, uns 2 min; peças em `ferramentas/video2d/revisao-2026/helpers-revisao.js`, montagem com `revisao-2026/montar.sh`; o verificador tem regra própria para as pastas `rev-*`). Sobe a versão **sem vinheta** (o portal já toca a vinhetinha da Aula ao vivo).
- **🧩 Versões do mesmo assunto para séries diferentes são independentes (29/11/2026, regra do professor, corrigida por ele no mesmo dia):** quando o **mesmo assunto** ganha um vídeo para cada série (ex.: a aula especial "Quem inventou a IA?" no 6º, 7º, 8º e 9º), nenhuma versão é continuação da outra: cada uma apresenta tudo do zero (personagens, mundo, cada termo), como se o aluno nunca tivesse visto as outras. **Já dentro da mesma série**, quando um vídeo é de fato a sequência de outro (ex.: missões seguidas, uma semana depois da outra), ele **pode** continuar a história.

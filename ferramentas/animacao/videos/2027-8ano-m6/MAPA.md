# 🗺️ Mapa do vídeo · 8º ano · Missão 6 · Recursão: o problema dentro do problema

**Mundo (uma frase):** a **Noite de Estreia no Cinema**: uma fila gigante que faz curva no quarteirão (a pergunta "qual é a sua posição?" viaja até o primeiro e a resposta volta somando um), uma matrioska de lembrança, os **dois espelhos frente a frente do saguão** (a recursão sem fim) e o filme do foguete, que começa com a contagem regressiva **3, 2, 1, Fogo!** no telão.

Personagens fixos da série (8º): **Léo** (cabelo curto, quer saber a sua posição na fila) e **Bia** (cabelo longo, traz a matrioska). Arco do Léo: animado → frustrado (perdeu a conta) → curioso → maravilhado ("a fila é uma matrioska!") → tenso (espelhos) → eufórico ("Fogo!") → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M6, em 23/12/2026), com as tarefas (`dados/atividades/informatica-8ano-2027-1bim.js`, m6: "Mão na massa: a contagem recursiva" e "Conserte a recursão que não para") e com os blocos reais do editor (`js/blocos.js` e `lib/blockly/pt-br.js`): gaveta **🧩 Meus blocos**, bloco de definição **"para contar"** e bloco de chamada **"contar"**, **"se … faça … senão"**, **"mostrar na tela"**, **"alterar n por -1"**, **"definir n para 3"**. Exemplos iguais aos da apostila: matrioska, fila do cinema (o primeiro responde "sou o 1", cada um soma 1), dois espelhos, contagem a partir de 3 → 3, 2, 1, Fogo!, pastas dentro de pastas.
**Regra do jogo (organizador prévio):** na cena 4, a tela grande mostra **duas vagas tracejadas**: 🔁 PASSO RECURSIVO e 🛑 CASO BASE; cada exemplo (matrioska 4, fila 6, contagem 8–9, editor 11) preenche as duas vagas com o seu par, e no fim (13) as quatro duplas aparecem carimbadas.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Fachada do cinema com letreiro de lâmpadas; a fila serpenteia; no telão, uma matrioska se abre em outra, e em outra; **RECURSÃO** com as matrioskas dentro das letras; subtítulo amarelo "O PROBLEMA DENTRO DO PROBLEMA!"; faixa "Prof. Welington Laignier" | parallax · track matte em RECURSÃO |
| 1 | Noite de estreia… perdeu a conta duas vezes! | T2 Problema → erro | Personagem atuando | Vista de cima: a fila faz curva no quarteirão; o Léo conta cabeças (contador 1, 2, 3… 17), a fila dobra a esquina e o contador vira "?"; câmera fecha no rosto frustrado | parallax · câmera no rosto |
| 2 | Enquanto isso, a Bia… a última, que não abre | T2 Situação | Personagem atuando | A Bia abre a matrioska: sai uma menor, e outra, e outra, enfileirando-se na mão dela; a última fica fechada com um cadeado desenhado | glow em cada boneca que sai |
| 3 | Isso é recursão… recursivo | T5 Conceito | Adesivo | Tela grande: RECURSÃO; seta circular "ABRIR → FAZER O MESMO COM A DE DENTRO"; etiqueta RECURSIVO = que usa recursão | mask reveal em RECURSÃO |
| 4 | Toda recursão tem duas partes… a bonequinha que não abre | T5 Conceito (regra do jogo) | Adesivo | As 2 vagas tracejadas: 🔁 PASSO RECURSIVO (boneca abrindo, cada vez menor) e 🛑 CASO BASE / CONDIÇÃO DE PARADA (a bonequinha que não abre); a dupla da matrioska carimba ✓ | mask reveal em PASSO RECURSIVO e CASO BASE |
| 5 | O Léo arregalou os olhos… e assim por diante | T2 Descoberta | Personagem atuando | Léo com lâmpada; match cut: as matrioskas enfileiradas viram as pessoas da fila; balões "Qual é a sua posição?" passam de pessoa em pessoa para a frente | match cut (1/2): matrioskas → fila · motion blur nos balões |
| 6 | A pergunta andou até o primeiro… quarenta e dois! | T4 Caminho (ida e volta) | Isométrico 2.5D (o quarteirão) | O balão chega ao primeiro: "SOU O 1!" (CASO BASE acende); a resposta volta somando: 2, 3, 4… o número corre pela fila até o Léo: 42; a dupla da fila carimba ✓ | pullback (1/2) · glow no número que volta |
| 7 | E se não tivesse caso base?… nunca para! | T12 Alerta | Personagem atuando + plano assinatura | Saguão: dois espelhos frente a frente; o Léo entre eles; a câmera entra no corredor de reflexos que não acaba; placa "SEM CASO BASE = NÃO PARA" | holofote nos espelhos · som misterio |
| 8 | O filme começa com uma contagem regressiva… passo recursivo | T5 Conceito | Adesivo (tabela) | Telão vira quadro: "contar a partir de n"; duas linhas: n = 0 → "Fogo!" e parar (CASO BASE); senão → mostrar n e contar a partir de n − 1 (PASSO RECURSIVO) | glow na linha falada |
| 9 | Contar a partir de três… Fogo! | T8 Processo (chamadas encaixadas) | Adesivo (caixas dentro de caixas) | Caixas encaixadas como matrioskas: contar(3) mostra 3 e abre contar(2), que mostra 2 e abre contar(1), que abre contar(0): "FOGO!" explode em letras; a dupla da contagem carimba ✓ | split text em "três, dois, um" · festa no "Fogo!" |
| 10 | Em programação… gaveta Meus blocos | T5 Conceito | Adesivo | Adesivo FUNÇÃO = conjunto de blocos com nome que pode ser chamado; seta que sai do bloco e volta para ele mesmo; a gaveta 🧩 Meus blocos abre | mask reveal em FUNÇÃO |
| 11 | Lá, o bloco para contar… três, dois, um, Fogo! | T7 Como fazer | Blocos do editor (`blocos-editor.js`) | "para contar" com "se n = 0 faça mostrar na tela Fogo! senão mostrar na tela n · alterar n por -1 · contar"; embaixo, "definir n para 3" e "contar"; ▶ Rodar; a tela de saída mostra 3, 2, 1, Fogo!; a dupla do editor carimba ✓ | glow no bloco falado · encaixe com mola · ding no resultado |
| 12 | Mas, se alguém esquece o se… programa terminar | T12 Alerta (erro no programa) | Blocos do editor | O "se" sai do bloco; ▶ Rodar: a saída rola 3, 2, 1, 0, −1, −2… sem parar; falha rápida na tela; o "se" volta e a saída para | glitch (1/2, ≤ 0,3 s, com som) · holofote no "se" |
| 13 | O Léo entrou com a Bia… Missão cumprida! | T14 Vitória (ecoa a 1 e a 9) | Personagem feliz | Sala escura; o telão conta 3, 2, 1, Fogo! e o foguete do filme decola; Léo e Bia comemoram com a pipoca voando; as 4 duplas carimbadas passam num letreiro | parallax · pullback (2/2) · confete |
| 14 | Onde eu uso isso?… uma samambaia menor | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: pasta abrindo e mostrando pastas dentro (contador de arquivos subindo); matrioska e espelhos; folha de samambaia em que cada galho é uma samambaia menor | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com "Prof. Welington Laignier" em destaque; Léo e Bia acenando com os ingressos | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2 (só no programa que não para). **Câmera:** aproximar (1, rosto), deslizar ao longo da fila (5, 6), entrar no corredor dos espelhos (7, plano assinatura), afastar (6, 13), passear na tela grande (3, 4, 8, 9, 10).
**Personagem em cena:** 0 (pequeno), 1, 2, 5, 6, 7, 13, 15 e no canto de 3, 4, 8, 10 (9 de 16 cenas de corpo inteiro ou meio corpo; nas outras, no canto apontando).
**Termos e onde são explicados:** recursão, recursivo (3) · passo recursivo, caso base, condição de parada (4) · recursão sem caso base (7, 12) · n (8: "um número n"; 11: "a variável n, que guarda o número") · função, bloco próprio, gaveta Meus blocos (10) · pasta (14).

**O que eu não tenho certeza (para o professor):**
1. Na fila, o Léo é o "quarenta e dois" (número inventado, para combinar com a fila enorme); a apostila não dá número.
2. Os fractais aparecem no "Onde eu uso isso?" só como exemplo (samambaia), sem citar o número da missão.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos:** matrioska (inteira, tampa e base, por isso ela abre de verdade), pipoca, foguete do filme e pasta. Fila, espelhos, cinema, blocos e letras seguem em 2D.
- **Vinheta:** rodízio (8º M6).
- **Fila (1, 5 e 6):** são 42 pessoas de verdade, em três voltas; a pergunta anda de uma em uma até o primeiro e a resposta volta somando 1 até o Léo.
- **Cena 9:** as chamadas aparecem encaixadas, contar(3) → contar(2) → contar(1) → contar(0).
- **Cenas 10 a 12:** os blocos são os do editor (“para contar”, “se … faça … senão”, “alterar n por -1”, “contar”). Sem o “se”, a tela passa do zero e não para.
- **Samambaia (14):** desenhada por recursão de verdade, com três níveis.
- **Final animado (4,4 s):** as matrioskas abrem uma dentro da outra até a última, que não abre: “CASO BASE!”.

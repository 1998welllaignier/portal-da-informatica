# 🗺️ Mapa do vídeo · 9º ano · Missão 5 · Autômatos: as máquinas de estados

**Mundo (uma frase):** dentro da catraca do ônibus existe um **jogo de tabuleiro secreto**: duas casas pintadas no chão (🔒 Travada e 🔓 Liberada), uma **peça** que está sempre em uma casa (e só em uma) e **setas com etiquetas** (cartão, empurrar) que dizem para onde a peça pula; quando as setas são copiadas para um quadro, o tabuleiro vira a **tabela de transição**.

Personagens fixos da série (9º): **Júlia** (cabelo longo; empurra a catraca sem passar o cartão) e **Rafa** (cabelo curto; está na fila atrás dela e passa junto no fim). Arco da Júlia: apressada → constrangida (a fila ri) → curiosa → atenta → aliviada (“não estava quebrada”) → orgulhosa.
Texto conferido com a fonte (`fontes/informatica-9ano-2027-1bim.md`, Missão 5 inteira: Para começar, O que significa?, Onde eu uso isso?, Perguntas rápidas e Resumo) em 23/12/2026. Exemplo igual ao da apostila: as 4 linhas da tabela da catraca (travada + cartão → liberada, luz verde; travada + empurrar → travada, não gira; liberada + empurrar → travada, uma pessoa passa; liberada + cartão → liberada, já estava), estado inicial travada e a sequência empurrar → cartão → empurrar (travada, liberada, travada). **Não entrega o Básico** (a sequência da tarefa é outra: cartão → empurrar → empurrar → cartão), nem o Desafio (porta automática) nem o Turbo (personagem do jogo): a porta e o personagem só aparecem citados, como no “Onde estão os autômatos” da apostila.
**Regra do jogo:** na cena 6 aparecem as **4 setas tracejadas** do tabuleiro (as 4 linhas da tabela, com o espaço do ✓); cada seta acende e ganha ✓ nas cenas 6 e 7, e na cena 8 as 4 viram as linhas da tabela.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Catraca no escuro com a luz piscando vermelho/verde; uma peça pula entre duas casas brilhantes no chão; **AUTÔMATOS** com o tabuleiro dentro das letras; subtítulo amarelo “POR QUE A CATRACA NÃO GIROU?”; faixa “Prof. Welington Laignier” | parallax · track matte em AUTÔMATOS |
| 1 | A Júlia subiu no ônibus… primeiro, o cartão | T2 Problema | Personagem atuando | Interior do ônibus; Júlia empurra a catraca (tranco, “TUM”), empurra mais forte; a fila ri ao fundo (Rafa entre eles); Júlia constrangida (câmera fecha no rosto) | parallax · tremidinha no tranco |
| 2 | Por que a catraca não obedeceu?… e só numa | T3 Mergulho → T4 Lugar | Mergulho → Isométrico 2.5D | A câmera mergulha pela luz da catraca e cai num tabuleiro isométrico: duas casas (🔒 TRAVADA · 🔓 LIBERADA) e uma peça brilhante | motion blur no mergulho · glow na peça |
| 3 | Cada casa é um estado… autômato, ou máquina de estados | T5 Conceito | Isométrico + adesivo | As casas ganham a etiqueta ESTADO; do lado de fora chegam 3 ícones de ENTRADA (💳 cartão, 🔘 botão, ⏳ tempo); na catraca ficam só 💳 e 🚶; título AUTÔMATO e, menor, “máquina de estados” | mask reveal em ESTADO, ENTRADA e AUTÔMATO · split text em “cartão, botão, tempo” |
| 4 | A peça começa na casa Travada… em que a máquina começa | T5 Conceito | Isométrico | A peça desce com um pouso suave na casa Travada; bandeirinha INÍCIO; etiqueta ESTADO INICIAL | mask reveal em ESTADO INICIAL |
| 5 | Agora, as setas… aconteceu com a Júlia | T4 Caminho | Tabuleiro (setas) | As 4 setas tracejadas aparecem; seta “💳” de Travada para Liberada acende, a peça pula e a luz fica verde ✓; seta “🚶” de Travada volta para a própria Travada (laço): a peça balança e fica ✓; flashback pequeno da Júlia empurrando | holofote no laço · som de “TUM” |
| 6 | Liberada, com empurrar… Já estava! | T4 Caminho | Tabuleiro | Seta “🚶” de Liberada para Travada: a catraca gira, um bonequinho passa, a peça volta ✓; seta “💳” em laço na Liberada: a peça nem se mexe, balão “já estava!” ✓ | glow na seta falada |
| 7 | Cada mudança de um estado para outro… o próximo estado | T5 Conceito | Adesivo (tela grande) | Match cut: as 4 setas saem do tabuleiro e deitam numa tabela Estado atual · Entrada · Próximo estado · O que acontece; etiqueta TRANSIÇÃO numa seta; título TABELA DE TRANSIÇÃO | match cut (1/2): setas → linhas da tabela · mask reveal em TRANSIÇÃO e TABELA DE TRANSIÇÃO · pullback (1/2) |
| 8 | Vamos testar a tabela… trava de novo | T13 Seguir passos | Tabuleiro + tabela de passos | Três cartões de entrada na fila (🚶 💳 🚶); a cada “passo”, um cartão entra, a peça anda (ou fica) e a linha Passo · Estado antes · Entrada · Estado depois se preenche | split text em “empurrar, cartão, empurrar” · glow na linha da vez |
| 9 | Então a catraca não estava quebrada… nunca faz girar | T12 Regra | Personagem + placa da regra | Júlia com lâmpada, aliviada; placa “TRAVADA + EMPURRAR = CONTINUA TRAVADA” em adesivo | holofote na placa · ding |
| 10 | E os autômatos estão por toda parte… máquina de refrigerante também | T5 Lista | Adesivos | 4 mini tabuleiros em adesivo, cada um com a sua peça andando: semáforo (verde → amarelo → vermelho, entrada ⏳), elevador (andares), porta automática (fechada/aberta), máquina de refrigerante | pullback (2/2) · glow no adesivo falado |
| 11 | Até o personagem do videogame… botões do controle | T4 Lugar | Isométrico (fase de jogo) | Uma fase de jogo: o personagem troca de pose (parado → correndo → pulando) quando os botões do controle acendem; as 3 poses viram 3 casas de tabuleiro | motion blur na corrida |
| 12 | No dia seguinte… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Ônibus: Júlia passa o cartão, luz verde, empurra e passa; o Rafa logo atrás faz igual; a fila aplaude; confete | parallax |
| 13 | Onde eu uso isso?… entrega a lata | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos: catraca da escola com a luz verde; elevador com o mostrador de andares; máquina de refrigerante (espera o dinheiro → libera a escolha → entrega a lata) | wipe na entrada |
| 14 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com “Prof. Welington Laignier” em destaque; Júlia e Rafa acenando | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2 (não há falha digital nesta história). **Câmera:** aproximar (1, 9), mergulhar (2, plano assinatura: a luz da catraca vira o tabuleiro), seguir a peça (5, 6, 8), afastar (7, 10), deslizar pela fase do jogo (11).
**Personagem em cena:** 0 (silhueta), 1, 2 (pequena, olhando o tabuleiro), 5, 8, 9, 11, 12, 14 (9 de 15).
**Termos e onde são explicados:** estado (3) · entrada (3) · autômato, máquina de estados (3) · estado inicial (4) · transição (7) · tabela de transição (7). Os estados “verde, vermelho” e as entradas “botão, tempo” da apostila aparecem nas cenas 3 e 10.

**O que eu não tenho certeza (para o professor):**
1. A “fila que ri” é só humor leve; se preferir, troco por um apito da catraca.
2. Peça nova “tabuleiro de estados” (casas, peça e setas com laço): mostro numa amostra de 20–30 s das cenas 5 e 6 antes do vídeo inteiro.

## O que mudou na montagem (26/12/2026)
- 3D no nosso estilo só nos objetos: roleta do ônibus (gira de verdade), validador com luz, cartão, peça do tabuleiro, mão, semáforo, controle, máquina de refrigerante e lata.
- A catraca pequena fica no meio do tabuleiro nas cenas 4 a 8: a luz e o giro mostram, no mesmo segundo, o que a peça faz.
- Cena 14: final animado (padrão): botão da Missão 5, a peça pula para Liberada, a luz fica verde, a roleta gira, “CATRACA LIBERADA!” e a dupla bate as mãos.
- Júri independente: 6 pontos obrigatórios e os opcionais principais consertados (pontas das setas, trocas de cena, luz × casa no mesmo segundo, final sem contradizer a tabela).

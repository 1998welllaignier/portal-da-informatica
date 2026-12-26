# 🗺️ Mapa do vídeo · 8º ano · Missão 8 · Fractais: a parte parece o todo

**Mundo (uma frase):** a **Trilha da Lupa Sem Fim**: numa trilha da mata, a lupa da Bia aproxima sem parar, e a cada aproximação **a mesma forma aparece de novo, menor** (a samambaia dentro da folhinha, o brócolis dentro do pedacinho); o caderno de desenho do Léo vira o lugar onde a **regra se repete nível por nível**, até um ponto que a tela já não mostra.

Personagens fixos da série (8º): **Léo** (cabelo curto, quer desenhar a samambaia do mural) e **Bia** (cabelo longo, a da lupa). Arco do Léo: animado → cansado (o galho não acaba) → surpreso → maravilhado → esperto (prevê o nível 5) → orgulhoso.
Texto conferido com a fonte atual (`fontes/informatica-8ano-2027-1bim.md`, M8, em 23/12/2026), com as tarefas (`dados/atividades/informatica-8ano-2027-1bim.js`, m8: Sierpinski nível 5 = 243; "A árvore fractal com recursão") e com os blocos reais do editor (gaveta **🧩 Meus blocos**, bloco **"para crescer"** que chama **"crescer"**, **"se nivel < 4"**, **"alterar nivel por 1"**, **"definir galhos para galhos × 2"**, **"mostrar na tela"**; saída "Nível 1: 2 galhos" … "Nível 4: 16 galhos"). Números iguais aos da apostila: Sierpinski 1, 3, 9, 27, 81 (× 3), descrito em 1915 pelo matemático polonês Wacław Sierpiński; árvore 2, 4, 8, 16 (× 2); a tela não mostra triângulo menor que um ponto (caso base); bola lisa não é fractal.
**Regra do jogo (organizador prévio):** na cena 6, uma **escada de níveis tracejada** (NÍVEL 0 a 4) com o espaço do número de peças em cada degrau; a cada nível falado, o degrau acende com o número (1, 3, 9, 27, 81) e, na cena 9, uma segunda escada para a árvore (2, 4, 8, 16).
O sobrenome vai sem acento na voz e na tela ("Sierpinski", como na apostila), para a voz não tropeçar no "ń".

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | A lupa passa sobre uma folha de samambaia e o zoom entra, entra, e a mesma folha aparece de novo; **FRACTAIS** com a samambaia dentro das letras; subtítulo amarelo "A PARTE PARECE O TODO!"; faixa "Prof. Welington Laignier" | parallax · track matte em FRACTAIS |
| 1 | Na trilha da mata… não acabava nunca! | T2 Problema → erro | Personagem atuando | Trilha em camadas (árvores ao fundo, samambaias na frente); Léo desenha folha por folha no caderno; contador 10, 20, 50…; o galho no papel continua; Léo cansado (gota) | parallax · câmera fecha no rosto |
| 2 | A Bia chegou com a sua lupa… de novo a mesma forma! | T3 Mergulho (plano assinatura) | Mergulho pela lupa | A câmera entra na lupa: a folhinha cresce e vira uma samambaia inteira; entra de novo, de novo; Léo de boca aberta (surpresa) | motion blur no zoom · match cut (1/2): a lente da lupa vira o círculo do próximo nível |
| 3 | Essas formas se chamam fractais… autossemelhança | T5 Conceito | Adesivo | Tela grande: FRACTAL; um pedaço da samambaia destacado num quadro ao lado da planta inteira, com o sinal "≈"; etiqueta AUTOSSEMELHANÇA | mask reveal em FRACTAL e AUTOSSEMELHANÇA |
| 4 | O brócolis também é assim… a bola inteira | T5 Comparação | Adesivo (dois lados) | Esquerda: brócolis com um pedacinho destacado parecido com o todo (✓ FRACTAL); direita: bola lisa, a lupa aproxima e só aparece uma curva lisa (✗ NÃO É FRACTAL) | glow no pedacinho · som de erro no ✗ |
| 5 | E como se faz um fractal?… iteração | T5 Conceito | Adesivo | Seta circular "A MESMA REGRA, MENOR" (RECURSÃO); um degrau acende: NÍVEL (ITERAÇÃO) | mask reveal em RECURSÃO e NÍVEL |
| 6 | O mais famoso… o do meio é tirado | T5 Conceito (regra do jogo) | Adesivo (lousa de construção) | Placa TRIÂNGULO DE SIERPINSKI com a etiqueta "matemático polonês · 1915" (sem retrato); nível 0: um triângulo amarelo; nível 1: o triângulo do meio sai e ficam 3; escada de níveis tracejada aparece | mask reveal em TRIÂNGULO DE SIERPINSKI · glow no triângulo do meio |
| 7 | No nível dois… multiplica por três | T11 Quantidade | Objetos contáveis | O triângulo se refaz nos níveis 2, 3, 4; a escada acende 9, 27, 81; uma placa "× 3" pula entre os degraus | split text em "nove, vinte e sete, oitenta e um" · pullback (1/2) |
| 8 | Mas o desenho continua para sempre?… menores que um ponto | T12 Regra (caso base) | Holofote no detalhe | A câmera aproxima um canto do triângulo até os pixels da tela aparecerem: um triângulo do tamanho de um ponto; placa CASO BASE = CONDIÇÃO DE PARADA | holofote no ponto · som de parada |
| 9 | Agora, a árvore fractal… multiplica por dois | T11 Quantidade | Objetos contáveis (árvore crescendo) | Tronco no caderno do Léo; galhos brotam 2, 4, 8, 16 em onda; a segunda escada acende; placa "× 2" | glow nos galhos novos · split text nos números |
| 10 | Quando o número de peças cresce… duzentos e quarenta e três | T5 Conceito | Adesivo | Adesivo MULTIPLICAR A CADA NÍVEL; a escada do triângulo ganha um degrau novo: 81 × 3 = 243 numa placa escura; Léo com lâmpada, confiante | mask reveal em MULTIPLICAR A CADA NÍVEL |
| 11 | No editor, o bloco crescer… dezesseis galhos | T7 Como fazer | Blocos do editor (`blocos-editor.js`) | "para crescer" com "se nivel < 4 faça: alterar nivel por 1 · definir galhos para galhos × 2 · mostrar na tela (juntar…) · crescer"; embaixo, "definir nivel para 0", "definir galhos para 1", "crescer"; ▶ Rodar; a saída mostra "Nível 1: 2 galhos" a "Nível 4: 16 galhos"; a árvore cresce ao lado em sincronia | glow no bloco falado · encaixe com mola · ding no resultado |
| 12 | O Léo trocou o desenho… Missão cumprida! | T14 Vitória (ecoa a 1) | Personagem feliz | Volta à trilha: no mural, a samambaia se desenha sozinha, galho que vira galhos menores; Léo e Bia comemoram, confete de folhinhas; câmera recua até o mural inteiro | parallax · pullback (2/2) |
| 13 | Onde eu uso isso?… vários tamanhos | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: natureza (samambaia, brócolis romanesco, raio, floco de neve, rio visto de cima, um por palavra); montanha de jogo nascendo por níveis; antena de celular em forma de fractal com ondas de tamanhos diferentes | wipe na entrada |
| 14 | Agora é com vocês… | T16 Chamada final | Cartão final | Cartão com "Prof. Welington Laignier" em destaque; Léo e Bia acenando, a lupa brilhando | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 0/2. **Câmera:** aproximar (1, rosto; 8, até o ponto), mergulhar pela lupa (2, plano assinatura), passear na tela grande (3–7, 10), afastar (7, 12), deslizar pela trilha (1, 12).
**Personagem em cena:** 0 (pequeno), 1, 2, 4 (no canto), 9, 10, 11 (no canto), 12, 14 e no canto de 3, 5, 6.
**Termos e onde são explicados:** fractal, autossemelhança (3) · o que não é fractal (4) · recursão, nível, iteração (5) · triângulo de Sierpinski (6) · multiplicar por 3 (7) · caso base, condição de parada (8) · árvore fractal, dobrar = multiplicar por 2 (9) · multiplicar a cada nível (10) · bloco que chama a si mesmo (11).

**O que eu não tenho certeza (para o professor):**
1. O ano 1915 (data histórica da apostila, não do vídeo) entra na fala; não é ano letivo nem deixa o vídeo datado. Se a trava do `conferir_regras.mjs` reclamar de número com cara de ano, troco por "há mais de cem anos" antes da voz.
2. A cena 11 mostra a tarefa do Turbo (a árvore com recursão), para o aluno ver o bloco que chama a si mesmo; o Básico é só no portal.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos:** caneta, brócolis (modelado com a regra do fractal: buquê de buquês), bola lisa, floco de neve e antena. A lupa grande, as plantas e os cenários seguem em 2D.
- **Vinheta:** rodízio (8º M8).
- **Fractais de verdade:** samambaia, triângulo de Sierpinski, árvore, rio, raio, montanha e quadrados são desenhados por funções que chamam a si mesmas. O mergulho da cena 2 é uma aproximação sem fim: a folhinha ocupa exatamente o lugar da samambaia inteira.
- **Cena 8:** o triângulo na tela do computador, bem de perto, mostra os pontos (pixels): menor que 1 ponto não dá.
- **Cena 13:** o brócolis romanesco é desenhado em espiral (é diferente do brócolis comum da cena 4).
- **Final animado (4,4 s):** uma árvore fractal cresce nível por nível e floresce: “A REGRA SE REPETE!”.

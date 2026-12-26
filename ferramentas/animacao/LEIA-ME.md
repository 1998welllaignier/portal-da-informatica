# 🎬 Animação em código — biblioteca e passo a passo

A régua de **que estilo usar em cada cena** está em `docs/CARDAPIO-ANIMACAO.md`. Aqui ficam as peças e os comandos.
Toda conversa de vídeo segue a skill **"diretor-de-animacao"**.

## Vídeo novo, em 8 passos
```bash
R=ferramentas/animacao; V=$R/videos/<serie>-<missao>        # ex.: videos/7ano-m3
cp -r $R/modelo $V
cp ferramentas/video2d/<pasta-do-video>/falas.txt $V/         # o texto da voz (um parágrafo por cena)
mkdir -p $V/voz && cp <voz.mp3> $V/voz/voz.mp3 && cp <cortes.json> $V/voz/cortes.json   # a voz que passou no crivo (fora do git)
python3 $R/alinhar.py $V                                       # → palavras.js (tempo de cada palavra, ancorado no que a voz disse)
# (tempos.py = método antigo por sílabas; escorrega em parágrafo longo — use só se o alinhar.py falhar)
python3 $R/mapa_sugerido.py $V                                 # → MAPA-rascunho.md: tipo, estilo, EFEITOS e transição de cada cena (régua 3 + 5.7)
# conferir o rascunho pelo sentido → mapa (seção 6) → escrever as cenas em $V/cenas.js
bash $R/montar.sh $V --de 0 --ate 25 --saida /tmp/amostra.mp4  # amostra (estilo novo ou mundo novo)
bash $R/conferencia/antes-de-gravar.sh $V                       # ⭐ 1 min: reprova o que der para reprovar SEM gravar; olhe as 3 folhas
bash $R/montar.sh $V --vinheta "MISSÃO 3" "TÍTULO" "7º ANO"    # vídeo completo, com vinheta e conferências (uns 20 min)
```
- 🧰🔤 **Máquina e fonte (20/12/2026):** o `montar.sh` roda o `ferramentas/preparar_maquina.sh` e só grava com a máquina pronta. A Poppins fica em `fontes/` (nesta pasta) e o `nucleo.js` carrega de lá (não depende da máquina); o `verificar.mjs` reprova se ela não carregar ou se o nome não couber no selo. Causa: numa máquina nova sem a Poppins, o vídeo 06 saiu com a legenda esburacada e o nome fora do selo. Antes de entregar, olhe **um quadro em tamanho real** (legenda colada, selo sem o W com folga, nenhum texto de cabeça para baixo).
- 🏷️ **Selo (20/12/2026, aprovado):** só o nome e "Informática · Nº ano", centralizados, **sem o W**. Está no `selo()` do `nucleo.js`; não desenhe outro selo nas cenas.
- Os `cortes.json` (onde começa cada cena) vêm da voz: `ferramentas/video2d/finalizar.py --so-alinhar` ou do zip de vozes do professor.
- Se a voz não tem cortes, `python3 ferramentas/video2d/alinhar_frases.py <pasta>` também gera `voz/cortes.json` (precisa de `voz/voz.mp3` e `falas.txt`).

## Como uma cena é escrita
```js
CENAS[3] = { chip: "1 · ENTRADA",                               // etiqueta da etapa (canto superior esquerdo)
  sons() { return [[INI[3] + .05, "whoosh"], [wt(3, "teclas"), "click"]]; },   // um som para cada ação
  draw(t) {                                                     // t = segundos do áudio (o vídeo inteiro)
    const [cx, cy, z] = camAt(t, [[INI[3], 0, 160, .9], [wt(3, "trem"), 300, 140, 1.2]]);   // câmera marcada na palavra
    aplicaCam(cx, cy, z, t);                                    // deriva leve: a câmera nunca para
    /* … desenho do mundo … */
    const P = pose(t, [[INI[3], "curiosa"], [wt(3, "embarcaram") - .05, "animada"]]);
    personagem(HEROI, 400, 600, .5, P, t);
  } };
```
- **Tudo marcado pela palavra:** `wt(cena, "palavra", ocorrência)` dá o segundo exato em que a voz começa a palavra. O verificador acusa palavra que não existe na fala.
- `INI[k]` e `FIMC[k]` = começo e fim da cena k. `seg(t, a, b)` = 0→1 entre a e b. `back`, `eio`, `eout` = suavizações.
- Desenhe em **pixels do mundo** com a câmera aplicada; no fim do `draw`, `g.setTransform(1,0,0,1,0,0)` se for desenhar algo fixo na tela.
- Nada importante abaixo de **y = 940** na tela (faixa da legenda) nem embaixo do selo (canto superior direito) ou da etapa (canto superior esquerdo).
- Cada quadro é função **só de t** (pode ser desenhado em qualquer ordem): nada de `Math.random()` (use `hash(n)`), nada de variável que muda de um quadro para outro.

## Arquivos
| Arquivo | O que tem |
|---|---|
| `nucleo.js` | tempo, legenda, selo, etapa, `palavra`, `balao`, `etiqueta`, `marca`, `confete`, câmera, transições, adesivos, `termoIngles`, verificador interno, `iniciarVideo` |
| `efeitos.js` | ✨ os 12 efeitos de acabamento, escolhidos pela seção 5.7 da régua: `EASE`/`mover` (easing), `comRastro`/`riscosVelocidade` (motion blur), `pullback`, `camCamada` (parallax), `matchCut`, `letraJanela` (track matte), `wipe`, `glitch` (≤ 0,35 s), `palavraMascara` (mask reveal), `textoNaFala` (split text), `grao` (grain: `VIDEO.grao = .04`), `brilho`/`holofote` (glow) |
| `mapa_sugerido.py` | rascunho do mapa a partir do `falas.txt` (o professor não escolhe efeito: o diretor confere o rascunho e segue) |
| `personagem.js` | 13 emoções atuadas, `pose`, `personagem` (cabelo longo ou curto, com ou sem pernas, braços por cima da mesa) |
| `isometrico.js` | projeção 2:1, caixas, ilha, trilhas, pulsos, capacitores, engrenagens, LEDs, céu |
| `pecas3d.js` | 🧊 3D no nosso estilo (25/12/2026): `peca3d(nome, ângulo, x, y, escala)` e `sombra3d`; as peças gravadas ficam em `pecas3d/` e o gerador em `pecas3d/gerador/`. Só para objetos; ver ficha 4.8 do `docs/CARDAPIO-ANIMACAO.md` |
| `alinhar.py` | `palavras.js` a partir da voz, **ancorado pelo Whisper** trecho a trecho (padrão desde 13/12/2026) |
| `tempos.py` | método antigo (sílabas); em parágrafos longos a legenda escorregava até 6 s |
| `sons.js`, `audio.py` | lista de efeitos + música e efeitos sintetizados |
| `verificar.mjs` | conferência de legenda, selo, etapa, bordas e palavras |
| `montar.sh` | tudo num comando, com congelamentos, telas pretas, volume e folha de contato |
| `conferencia/` | ⭐ (26/12/2026) conferir **antes** de gravar: `antes-de-gravar.sh <pasta>` roda tudo (regras, `palavras_marcadas.py`, `fino.mjs` = texto encostando a 20 quadros por segundo, `varre.mjs` = erros, `congela.mjs` = imagem parada, `quadros.mjs` = folha do vídeo inteiro). `erros.mjs` = por que a página não abre. `voz-nova.sh <pasta> <registro>` = a voz do Chilito chegou: cortes, tempo de cada palavra e crivo (`crivo.py`). `fila.sh <fila> <registros>` = grava vários, um por vez |
| `modelo/` | ponto de partida |
| `videos/6ano-m2/` | primeiro vídeo (referência: Lara atuando, cidade isométrica, tela grande dos adesivos) |

O renderizador é o `harness/render.mjs` do `mg-styles-15` (`/home/claude/mg-styles-15`; o `montar.sh` baixa e instala sozinho se faltar).

## 🧩 `blocos-editor.js` (16/12/2026, vídeo 7º M3 · Registros)
Blocos do editor de programação do portal, redesenhados no estilo dos vídeos: `bloco(x, y, partes, k, t, o)` (partes = textos ou `{s, tipo: "num"|"txt"|"var"|"blk", partes, cor, brilho}`; `o` = `{cor, valor, brilho, saida}`), `COR_BLOCO`, `BL_H`, `blocoLargura`, `janelaEditor`, `botaoRodar`, `telaSaida`. Carregar depois do `efeitos.js`. Escreva os blocos com os nomes reais de `js/blocos.js` (ex.: "nova ficha", "na ficha %1 o campo %2 vale %3").

## 📺 `mundo-tv.js` (08/12/2026, vídeo "Novela ou série?")
Peças reaproveitáveis, carregadas depois do `efeitos.js`: sala de casa (`salaTV`), televisão antiga com qualquer cena dentro (`televisao`), sofá com alguém sentado (`noSofa`), controle remoto, estúdio (`estudio`), claquete, sala de informática (`salaAula`, `mesaPC`), robô narrador (`robo`), **fichas com carimbo** (`abreFicha`, `carimbada`, `sonsCarimbada`: a regra do jogo pronta), relógio da aula em fatias (`relogioFatias`), `pilula`, `visto`, `pers`, `maoDe` (onde está a mão do personagem).
`personagem.js` ganhou `barba`, `cracha` (o professor) e os ganchos `corpo(t, P)` e `cabeca(t, P)` (chapéu, touca, boia). Sons novos no `audio.py`: `carimbo`, `tique`, `rasga`, `estatica`.
Vídeo comprido: se a voz ganhar silêncio no começo ou no fim, rode o `tempos.py` **sem** o silêncio do fim e depois corrija só o `FIM` do `palavras.js` (senão a última fala se espalha pelo silêncio). Grave em trechos de 1 min (`--from/--to`) e junte no fim.

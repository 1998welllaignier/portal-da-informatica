# 🎨 Visual mais moderno — protótipo (16/12/2026, 💻 Claude Code)

**Ainda não está no portal.** É o estilo do "depois" da comparação antes × depois que o professor vai aprovar:
https://claude.ai/artifact/14dvwy3PCdsNR1qWfvHPvA (lista de missões, tela da missão e sala de espera).

- **Estudo das 3 direções (16/12/2026):** https://claude.ai/artifact/8s2K2qEzvrB72SmcbXzrr1 (com o montador de mistura).
  `dirA.css` 🅰️ moderno suave (é o "depois" da 1ª comparação) · `dirB.css` 🅱️ jogo/cartoon (letra Nunito) · `dirC.css` 🅲 tecnológico escuro (letra Space Grotesk) · `dirD.css` 🅳 vidro claro (23h de 16/12: o professor gostou da 🅲, mas pediu fundo claro por causa dos monitores fracos do laboratório, cores que se completam, vidro fosco e movimentos suaves).
  As fontes Nunito e Space Grotesk foram embutidas só nas fotos; aprovadas, entram como arquivo em `css/fontes/`, como a PressStart.
  As fotos são tiradas sem o tema de Natal (`localStorage pp-tema = nenhum` no navegador de teste).
- **Variações da 🅳 com mais cor (16/12, meia-noite: o professor achou que estava no caminho, mas pediu cores mais fortes, ainda claro):** `dirD-mais-cor.css` (🅳+: cada missão com a sua cor, faixa colorida sob o topo) e `dirD-cor-forte.css` (🅳++: em cima da 🅳+; topo e capa sólidos com letra branca). São camadas: use `cat dirD.css dirD-mais-cor.css [dirD-cor-forte.css]`.
- **Maquete do menu (17/12):** `maquete-menu.css` + `maquete-menu.js`, inspirada num vídeo que o professor mandou (menu de vidro). São 3 peças, injetadas por cima da 🅳+: a pílula que desliza na trilha da missão, a 🧰 virando uma barrinha que abre e o botão que desliza nos Ajustes. Só maquete: no portal, entram dentro dos próprios `caixa.js`, `ajustes.js` e `portal.js`.
- **Maquete do bento (17/12):** `bento-aluno.css/js` e `bento-painel.css/js`, inspirada em prints de um painel de casa inteligente que o professor mandou. No aluno, um cartão grande “Missão de hoje” com anel de progresso, ao lado de cartões pintados (pontos, Copa, jogos, boletim), e o anel no lugar da barrinha das missões; os números do aluno são DE EXEMPLO (`EX` no js). No painel, as etiquetas do resumo da aula viram cartões, com “Dentro agora” grande. Na maquete do menu, a 🧰 vira uma bolinha embaixo no celular.
- **Maquete da Sala de jogos (17/12):** `sala-jogos.css/js`, inspirada em prints de um lançador de jogos que o professor mandou: saudação com o nome, destaque grande do jogo novo, abas com pílula, cartões com capa colorida e recorde, cartão “Em breve”. Os recordes e os “colegas jogando” são DE EXEMPLO (`EX_REC`, `EX_TURMA`, `EX_ON` no js). Mostrar QUEM está jogando (carinhas) é decisão do professor; na maquete aparece só o número. **Miniaturas (17/12, pedido do professor):** o emoji do cartão vira um `<canvas>` 360×220 desenhado pela própria `demo()` do jogo (a mesma do “👀 Veja como se joga”): quadro parado em `demoDur*0,55`, anima com o mouse em cima, o destaque anima sempre, o ⏳ Em breve fica desbotado; o emoji vira um selinho no canto. Nada para baixar e todo jogo novo já nasce com miniatura. ⭐ Entrou no favorito.
- `movimento.js`: grava um vídeo (webm) do mouse passando e clicando, para mostrar os movimentos. Mesmo uso do `fotos.js` (`CSS=…`, `OUT=pasta/`).
- **PCs da escola (o professor contou em 16/12):** Intel Core i5, 8 GB de RAM, vídeo do próprio processador ou uma GeForce G210 antiga. Teste com `medir.js` (CPU 4× mais lenta, `--disable-gpu`), rolando a lista de missões: hoje 51 quadros/s; 🅳 com vidro em todos os cartões 27 (engasga); 🅳 com vidro só no topo 55. Por isso o `backdrop-filter` fica só no topo e no título da sala de espera, e os cartões são brancos lisos.
- **Cuidados da 🅳:** mesmo assim, no portal entra um controle no painel para tirar o vidro do topo; as animações somem com `prefers-reduced-motion`; letra quase preta (#0f1b33) e texto secundário nunca mais claro que #3d4a66, por causa dos monitores fracos.
- `cel.js`: o mesmo para o celular (390 px: lista e missão).
- `fotos.js`: tira as 3 telas com a turma simulada. Uso (com o servidor de teste ligado na porta 8791):
  `SIM_URL=http://localhost:8791 PFX=dirA CSS=ferramentas/visual-novo/dirA.css OUT=/tmp/ NODE_PATH=/opt/node-tools/node_modules node ferramentas/visual-novo/fotos.js`

Aprovado, o plano é virar `css/visual.css` ligado no `index.html`, em etapas (lista e missão primeiro, sala de espera depois),
com um controle no painel para desligar, e a regressão completa a cada etapa.


## Telas que faltavam (26/12/2026, desenho enviado ao professor; NÃO construir sem o sim dele)
`proposta-telas-restantes.css` e `.js`: maquete injetada por cima das telas reais (boletim, estudo em casa, trilhas, explorador, espera do projetor e prova no celular), com dados de exemplo escritos à mão. História e modo apresentação ficam como estão. Ao construir: textos e números vêm dos dados de verdade; o apelido do Explorador continua; na prova, só o celular muda.

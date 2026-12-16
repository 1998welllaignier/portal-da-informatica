# 🎨 Visual mais moderno — protótipo (16/12/2026, 💻 Claude Code)

**Ainda não está no portal.** É o estilo do "depois" da comparação antes × depois que o professor vai aprovar:
https://claude.ai/artifact/14dvwy3PCdsNR1qWfvHPvA (lista de missões, tela da missão e sala de espera).

- `depois.css`: a camada de estilo usada nas fotos (por cima do `css/portal.css`, sem mexer nele).
- `fotos.js`: tira as 3 telas com a turma simulada. Uso (com o servidor de teste ligado na porta 8791):
  `SIM_URL=http://localhost:8791 PFX=depois CSS=ferramentas/visual-novo/depois.css NODE_PATH=/opt/node-tools/node_modules node ferramentas/visual-novo/fotos.js`
  (ajuste a pasta de saída `OUT` no topo do arquivo).

Aprovado, o plano é virar `css/visual.css` ligado no `index.html`, em etapas (lista e missão primeiro, sala de espera depois),
com um controle no painel para desligar, e a regressão completa a cada etapa.

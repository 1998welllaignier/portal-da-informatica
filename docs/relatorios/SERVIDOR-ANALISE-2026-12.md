# 🖥️ Servidor da turma: varredura do Claude Code (23/12/2026)

Pedido do professor: ver se o servidor de jogos foi bem construído, se é fácil de entender como entrar (são crianças), se funciona e se faz sentido. Foi feito por conversas do bate-papo; esta é a revisão com o Claude Code.

**Como foi feita:**
- **Passeio de criança:** duas crianças simuladas, tela de 1366 × 768, fotos de cada passo. Os passos foram sala de espera, Duo (velha até o fim), Solo, Squad (dominó) e Evento (quiz).
- **Medidor de contraste:** um programa mediu o contraste de todos os textos.
- **Leitura do código:** `js/praca.js`, `js/juntos.js`, `js/espera.js`, `js/mesas-*.js` e `js/coreto.js`. Os pontos graves foram conferidos linha a linha.

## ✅ O que está bom
- Os quatro jeitos de jogar existem e funcionam:
  - 👤 Solo (sozinho);
  - 👥 Duo (dupla);
  - 🛡️ Squad (2 a 4);
  - 🎉 Evento (a turma toda).
- Dentro da partida, as instruções são claras: "👉 SUA VEZ! Clique num quadradinho", com o relógio e "⏳ Vez de Bruno: está pensando…".
- O cartão de cada sala mostra quem está esperando ("⏳ Ana esperando").
- A tela do fim tem 🔁 Revanche, 🎮 Outra sala e 👥 Outro colega, além do 💡 "Você sabia?".
- Os pontos são decididos pelo painel do professor, então o aluno não consegue trapacear.
- Duas crianças tocando no mesmo lugar ao mesmo tempo não dá problema: o painel atende uma de cada vez.

## 🩹 Já corrigido nesta varredura
- **Letra clara sobre caixa clara**, por causa do tema novo de 20/12. Os textos afetados eram a faixa "Vez de…", "VOCÊ VENCEU!", "+5", "Você sabia?", o tutorial, os nomes e os jogadores do squad. Agora: caixa clara tem letra escura. O medidor de contraste confirmou.

## 🧒 Pela ótica da criança: o que confunde
1. **O botão de entrar fica escondido.** A criança toca num jogo e só aparece uma borda amarela. O botão "🎮 Entrar" fica embaixo, fora da tela:
   - no Duo, a 727 px de 768;
   - no Evento, a 857 px.

   Ela precisa rolar a tela sem saber que precisa.
2. **Três regras diferentes para entrar:**
   - Duo: "📨 Chamar um colega", "Entrar e esperar um parceiro" ou "🎁 Parceiro surpresa".
   - Squad: entrar, esperar, "▶️ Começar agora" ou a partida começa sozinha em 45 s.
   - Evento: entrar e esperar uma contagem de 30 s.

   Para uma criança de 11 anos, é muita regra.
3. **Muita coisa na primeira tela:** 4 abas, 5 filtros, 10 jogos, a lista de colegas, "Parceiro surpresa", "Não quero convites" e o mural.
4. **Textos longos** na caixa da sala (como ganhar pontos, mesma dupla, tempo da vez). A criança não lê.
5. O tutorial abre sozinho no primeiro toque. Isso é bom, mas cobre a tela antes de ela entender onde está.

## 🔧 Por dentro: o que pode dar errado numa aula de verdade (conferido no código)
1. **Aluno expulso depois de 30 minutos.** O aluno só avisa "estou aqui" quando entra (`js/praca.js:50`). Depois de 30 min, o painel o tira (`js/juntos.js:316`). Se ele estiver no meio de uma partida, perde com 0 ponto.
2. **Partidas em andamento apagadas.** O painel guarda só 12 partidas de dupla e 6 de grupo. Passou disso, apaga a mais antiga mesmo que ainda esteja em jogo (`js/juntos.js:128` e `232`). Com a turma toda no Duo, alguém perde a partida sem aviso.
3. **Uso do banco (Firebase, plano grátis: 50 mil leituras por dia).** Cada jogada faz o painel regravar o documento inteiro, e cada PC da turma baixa tudo de novo (`js/juntos.js:331-336`). Nos jogos de escrever (Stop) e de pintar (pixel, mural), isso acontece a cada 1 ou 2 segundos por aluno. **Estimativa, ainda não medida:** com 30 alunos, o limite do dia pode acabar em poucos minutos, e aí o portal inteiro para naquele dia.
4. **Dois painéis abertos = dois servidores brigando** (por exemplo, o notebook do professor e o PC da sala, os dois na aba 🎤 Aula).
5. **O professor sai da aba 🎤 Aula:** o servidor para. Na partida, a criança vê o relógio em "0 s" sem explicação, porque o aviso "salas fechadas" só aparece na lista.
6. **Aluno que fecha o PC no meio** continua "presente" por até 30 min. O próximo que entrar na sala pode ser pareado com ele e esperar sem ninguém do outro lado.
7. **Se o PC do aluno recarrega bem na hora do fim**, os pontos daquela partida podem não entrar.

## ⚙️ Complexidade
- **Painel do professor:** 35 escolhas na gaveta do servidor, mais 19 liga/desliga de jogos, ou seja, 54 controles. Fora isso, há uns 8 do lobby.
- **Código duplicado:** o Duo usa um motor (`partidas`); Squad e Evento usam outro (`grupos`). Os dois repetem o fim de partida, os pontos, o tempo e a saída.

## 📋 Plano proposto (cada etapa: antes × depois → OK do professor → testes → publica)
- **A. Consertos de bastidor** (a criança não vê diferença, só para de dar problema):
  - "ainda estou aqui" a cada 2 min e saída automática ao fechar a aba;
  - nunca apagar partida em andamento;
  - painel grava no máximo 1 vez a cada 1 ou 2 s (antes disso, medir as leituras no simulador);
  - só um painel manda;
  - aviso "o professor saiu da aula" dentro da partida;
  - pontos garantidos mesmo se o PC recarregar.
- **B. Simplificar para a criança:**
  - tocou no jogo, o botão **Entrar** aparece ali mesmo, sem rolar;
  - **uma regra só para entrar** nos três tipos: entrar na sala, ver os lugares, começa quando enche ou depois da contagem; "chamar colega" continua como extra no Duo;
  - menos coisas na primeira tela (sem filtros);
  - textos curtos com ícones.
- **C. Painel do professor:** cerca de 10 escolhas à vista e o resto em "⚙️ Avançado".
- **D. (depois) Juntar os dois motores em um só.** O Duo vira uma sala de 2. Fica mais fácil manter e criar jogo novo.

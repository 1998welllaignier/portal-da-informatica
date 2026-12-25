# 📣 Varredura: onde o portal precisa de aviso lido e confirmado (25/12/2026)

Regra do professor (AGENTS.md › Regras permanentes › 📣): tudo o que o aluno ou o professor precisa saber ganha aviso com ✅ Li e entendi, sem trava.
Levantamento feito no código em 25/12/2026 (💻 Claude Code). "Aviso hoje": nenhum / fraco (toast, selo, só na ❓ Ajuda) / sim.

## ✅ Conserto feito em 25/12/2026
- O aviso 🎟️ do visitante só aparece na visita de um dia (`config/liberar_<turma>.outraDia`), não para quem frequenta outra turma sempre (🏫); e chega também a quem já estava no portal.

## ✅ FEITAS em 25/12/2026 (20261225d): as 10 maiores lacunas
Teste: `roteiro-avisos-regras.js` e `-2.js`. O professor vê o que cada aluno confirmou no 📄 Relatório do aluno.
1. **Tarefas fecham sozinhas** no fim do horário + 15 min (sem 🏁 Finalizar). Aluno, 10 min antes: "⏰ A aula termina às HH:MM. Depois disso as tarefas fecham sozinhas. O que você fez fica salvo." Professor (NOVIDADES): "Se não tocar em 🏁 Finalizar, as tarefas fecham sozinhas 15 min depois do fim do horário." (js/trava.js:167-172, js/ajustes.js:44)
2. **Pontos por tentativa**: 1ª inteiro, 2ª metade, 3ª zero; dica −15%, resolução −20%. "🎯 Acertou de primeira: pontos inteiros. Na 2ª tentativa: metade. Pedir dica ou ver a resolução também diminui os pontos." (js/podio.js:424-428)
3. **✔ Visto**: Básico precisa de 70% (Trilha 50%); vale a melhor tentativa. "✔ Para ganhar o visto, acerte pelo menos 70% do Básico. Errou? Use ↺ Refazer: vale a sua melhor tentativa." (js/portal.js:607-618)
4. **Prova**: uma tentativa, envio sozinho no horário, branco = errada, rápido demais trava 15 s, sair da tela cheia fica registrado. Aviso antes da 1ª questão. (js/prova.js:251-262, 159-164, 194, 311)
5. **Placar só conta o de hoje**. "🏆 No placar da aula vale só o que você faz hoje. O que você fez em outros dias continua na sua barra ⚡." (js/podio.js:433-441)
6. **Sala de jogos só depois do Básico** (o botão volta sem explicar). "🎮 A Sala de jogos abre quando você termina o 🟢 Básico da missão de hoje. Faltam N tarefas." (js/portal.js:1554, 1684-1685)
7. **Passou para a 👣 Trilha / voltou** (só toast). "👣 A partir de agora você faz a Trilha Passo a Passo… O que você já fez continua valendo." (js/portal.js:946)
8. **Tela cheia: cada saída é contada para o professor**. "🖥️ Durante a aula, o portal funciona só em tela cheia. Cada vez que você sai, o professor fica sabendo." (js/portal.js:992-995, 1022-1028)
9. **Reposição em casa**: missões liberadas até uma data. "🏠 O professor liberou para você fazer de casa: M2, M3, até DD/MM. Até 2 horas por dia, assistindo ao vídeo antes." (js/trava.js:121-135)
10. **🎒 Agregado incluído na aula de uma turma** (só toast). "🎒 Hoje você está na aula do 7º A: faça a missão deles. Vale pontos e pódio." E no fim: "🏁 A aula do 7º A acabou. Você voltou para as suas missões." (js/portal.js:670-692)

## Outras lacunas
**Feitas:** avatar travado no dia, liberação individual com prazo, presença ⚡ e J🔁 (aluno e professor), 📸 dados do dia (professor).
**Faltam:** faltou à aula avaliativa → 2ª chamada; convites do Servidor recusados 2 vezes; caixa da aula avaliativa gravar quem leu.

- Avatar travado no dia (toast) → aviso 🔒 (js/podio.js:375).
- Liberação individual até uma data: o aluno não sabe o prazo → "🔓 O professor liberou as tarefas para você até DD/MM." (js/trava.js:219-223)
- Presença ⚡ só com o próprio código → aluno, 1 vez: "✅ Sua presença é marcada quando você entra com o SEU código." (js/painel.js:873)
- Falta vira J🔁 quando faz o Básico depois → aluno: "Faltou? Faça o 🟢 Básico da missão daquele dia e a falta vira justificada." Professor: NOVIDADES. (js/painel.js:874, 3593)
- Faltou à aula avaliativa → 2ª chamada pela prova do portal → aviso ao aluno (js/painel.js:2996, 3013).
- Convites do Servidor: "agora não" 2 vezes bloqueia sem aviso → "📨 Fulano não pode agora. Chame outro colega." (js/juntos.js:283-284)
- Professor: 📸 dados lidos 1 vez por dia; o de casa de hoje pode faltar → "Toque em 🔄 Atualizar." (js/painel.js:881)
- Caixa da aula avaliativa (js/avaliativa.js:99) não grava quem leu: trocar por `P.avisoLidoAluno`.
- Cada aviso novo do aluno ganha também uma linha em `NOVIDADES` (professor fica sabendo).
- Prioridade baixa: empate no pódio (quem terminou o Básico primeiro), apostila de outra série bloqueada (toast), entrada expirada (toast).

## Já têm aviso bom (não mexer)
Um computador por código, menino/menina, largada, pontos da sala de espera, próxima etapa, "OK, li o pedido", pausa de 5 s, blocos, missão travada, mudou de turma, pontos do Servidor, tempo de vez, 2 h em casa, agregado uma missão por vez, nota da prova no boletim, recuperação, laboratório.

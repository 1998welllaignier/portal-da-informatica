# 🔎 Varredura do dia a dia da aula (23/12/2026 → em andamento)

Pedido do professor: ver se o 🔴 Ao vivo, a 📖 leitura guiada, o 🎬 vídeo da missão e as 📚 apostilas funcionam como deveriam, a aparência, e as situações da sala (aluno de outra turma/série, trocar de computador, tirar da aula…). Escopo completo no `docs/PLANO-DE-ACAO.md` (23/12/2026).

## Parte 2 — Aguenta a turma? (leitura do código; conferido pelo 💻)
Estimativas para 30 alunos; ainda vou **medir** numa aula simulada com contador de gravações, como no Servidor.

### 🔴 Graves
1. **Leitura guiada grava demais no Firebase** (`js/palco.js`). O aluno regrava o próprio documento a cada mudança da tela do professor, a cada 15 s e a cada 20 s; o professor regrava a aula a cada 20 s mesmo sem mudar nada e **a cada aluno que responde**. Cada gravação do professor gera 30 leituras e 30 gravações dos alunos. Estimativa de 20 min de leitura: ~10 mil gravações (metade da cota do dia) e ~30 mil leituras.
2. **Placar (“rei”) regravado a cada ponto de qualquer aluno** (`js/painel.js` `publicarRei`), e os 30 alunos leem de novo. Com o placar e o 🔴 Ao vivo abertos juntos, grava em dobro. Estimativa: 15 a 30 mil leituras por aula.
3. **Laser e pincel da lousa na leitura guiada gravam 2× por segundo** (`js/lousa.js`), o desenho inteiro, mesmo sem mudar. 1 min de laser ≈ 120 gravações e 3.600 leituras.
4. **Pontos da leitura guiada podem sumir** se o professor reabrir a Aula ao vivo no mesmo dia (F5, outro PC, voltar depois do vídeo): a aula nova começa com os pontos zerados por cima da anterior (`js/palco.js` `abrir`). _A confirmar no teste._

**Conclusão provável:** uma aula com leitura guiada + 🔴 Ao vivo + placar já pode estourar a cota grátis do dia. Os itens 1, 2 e 3 sozinhos cortam mais de 80%.

### 🟠 Médios
5. **Data do Windows errada no PC do aluno** (bateria do relógio fraca): ele fica “aguardando o professor iniciar” a aula toda e aparece como faltou (`js/nuvem.js` `hoje()` usa o relógio do PC; o portal já sabe a hora certa, mas não usa aqui).
6. **Quem entrou hoje conta como “na sala” para sempre**: na pergunta relâmpago, o “todos responderam” nunca chega (fica 25 de 28), a 🎡 roleta sorteia quem já foi embora.
7. **Painel do professor desligou de repente**: o aluno que recarrega fica preso de novo por 3 min na tela “AO VIVO” a cada recarga.
8. **Dois painéis abertos brigam pela Aula ao vivo** (mesmo problema do Servidor): o slide pula e respostas se perdem.
9. e 10. **Ouvintes que nunca desligam** no 🔴 Ao vivo (fechar durante o “Carregando…”, trocar de turma rápido, duplo clique em “Abrir a Aula ao vivo”): continuam lendo e gravando até recarregar.
11. **Agregados perguntam a todas as turmas a cada 15 s**, o dia inteiro (~3.800 leituras por hora por aluno agregado).
12. **O 🔴 Ao vivo lê todo o progresso da turma desde sempre**: em 2027 lê também o de 2026 (custo dobra).
13. **Gravação dupla em toda resposta depois do Básico** (`js/nuvem.js`).

### 🟡 Leves
14. Última resposta antes de fechar a aba pode ficar só no PC. 15. “😴 Parado” usa o relógio do PC do aluno. 16. 📡 Transmitir: PC adiantado 3 min não vê; quadro com imagens grandes para de chegar sem avisar. 17. Aluno com a apostila desatualizada pode ver outro trecho. 18. e 19. ouvintes e consultas a mais (custo pequeno).

### ✅ O que está bem feito
Vídeo sincronizado sem gravações repetidas; aluno solto sozinho em até 3 min quando o professor some; F5 do professor retoma de onde parou; quadro de status desliga ouvintes ao trocar de turma; trava usa a hora do servidor; “Sair” envia tudo antes de sair.

## Parte 1 — Funciona? · Parte 3 — Aparência · Parte 4 — Situações da sala · Parte 5 — Painel de controle da aula (um botão liga/desliga com estado à vista)
_(a fazer: aula simulada com painel e alunos robôs, fotos, e cada situação testada)_

# Publicar as regras do Firebase (passo a passo para o professor)

Quando o Claude muda `docs/firestore.rules` (ex.: 29/11/2026, bloco `boletins` do 📒 Meu boletim), as regras novas só valem
depois de publicadas no console do Firebase. Leva uns 5 minutos.

1. No computador, abra **console.firebase.google.com** e entre com a conta **professorwelingtonlaignier@gmail.com**.
2. Clique no projeto do Portal da Informática.
3. No menu da esquerda: **Firestore Database** → aba **Regras** (Rules).
4. Abra o arquivo `docs/firestore.rules` do portal (o Claude manda o texto pronto ou o link do GitHub), selecione tudo e copie.
5. No console, apague o texto que está lá (Ctrl+A, Delete), cole o novo (Ctrl+V) e clique em **Publicar** (Publish).
6. Avise o Claude: ele confere se o 📒 Boletim passou a gravar (no painel, 📝 Prova › 📒 Boletim dos alunos › 🔄 Atualizar o Boletim dos alunos).

**26/12/2026:** a regra nova fecha os dados da aula para quem não entrou com código. Para conferir: abrir o painel (as turmas aparecem) e entrar com um código de teste numa janela anônima. Se algo falhar, a versão anterior fica no histórico da mesma aba.

Se aparecer erro vermelho ao publicar, não publique: tire um print e mande para o Claude.

## 🧭 Roteiro para mostrar ao professor, UMA etapa por mensagem (preparado em 30/12/2026)

**Para o Claude:** só começar quando o professor disser "Pode mostrar", na conversa 💻. Mandar uma etapa, esperar o "pronto" ou o print dele e só então mandar a próxima. Escolher uma hora sem aula. Antes, conferir que `docs/firestore.rules` da `main` é a versão certa e que os testes das regras passam.

1. **Abrir.** "No computador, abra console.firebase.google.com e entre com a sua conta de professor. Clique no projeto do Portal da Informática. Apareceu a página do projeto?"
2. **Chegar às regras.** "No menu da esquerda, clique em Firestore Database (pode estar dentro de Criação ou Bancos de dados). No alto, clique em Regras. Apareceu um texto com letras de programação?"
3. **Guardar a regra de hoje.** "Clique dentro do texto, aperte Ctrl + A e depois Ctrl + C. Abra o Bloco de Notas, aperte Ctrl + V e salve com o nome regra-antiga. É a nossa volta, se precisar. Salvou?"
4. **Copiar a regra nova.** "Abra este link (o Claude manda o do arquivo `docs/firestore.rules` na `main`) e clique no botão de copiar, no alto do texto, à direita. Copiou?"
5. **Trocar.** "Volte ao Firebase, clique dentro do texto, aperte Ctrl + A, depois Delete, depois Ctrl + V. A primeira linha tem de ser rules_version = '2'; Está assim?"
6. **Publicar.** "Se não houver aviso vermelho, clique em Publicar. Se houver, não publique: mande um print. Publicou?"
7. **Conferir o painel.** "Espere 1 minuto. Abra o portal, entre no painel e veja se as turmas aparecem. Apareceram?"
8. **Conferir o aluno.** "Abra uma janela anônima (Ctrl + Shift + N), entre no portal com o código do aluno de teste e abra uma missão. Abriu?"
9. **Fechar.** Se tudo abriu: anotar no Quadro a data da publicação. **Se algo falhou:** na aba Regras, colar o texto do arquivo regra-antiga e clicar em Publicar. Tudo volta como estava, e nenhum dado de aluno é perdido, porque a regra só diz quem pode ler e gravar.

**✅ 30/12/2026, 14h49:** regra nova publicada pelo professor (179 linhas, idêntica à `docs/firestore.rules` da `main`, conferida pela 🏭 antes e depois). A página inicial abre normal. ✅ **Conferido pelo professor em 31/12/2026, ~14h55:** o painel mostrou as turmas e os alunos com o andamento, e o aluno de teste (🧪 9º Teste) entrou com o código numa janela anônima, e o andamento de hoje chegou ao painel: a Missão 1 (documento antigo) ganhou o dia 31/12 e a Missão 2 foi criada na hora. **Como conferir de verdade:** no painel, parar o mouse em cima do número da missão; a data de hoje tem de aparecer. "Abriu" sozinho não basta; e o número (0/9) só sobe quando o aluno acerta. **Lição:** na 1ª colagem sobrou um pedaço da regra antiga embaixo e a tela não mostrou erro. Apagar tudo, ver o editor vazio, colar e conferir a última linha (179) antes de publicar.

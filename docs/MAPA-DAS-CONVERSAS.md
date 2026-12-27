# 🗺️ Mapa das conversas — quem faz o quê (combinado com o professor em 18/12/2026)

Motivo: estava uma bagunça. O 🎬 vídeo ficava pronto na nuvem e não chegava ao YouTube, porque cada conversa achava que era a outra que postava. **Este arquivo manda.** Se um recado antigo disser outra coisa, vale este mapa.

## Quem é quem
| Conversa | Onde roda | Faz | Não faz |
|---|---|---|---|
| 💻 **Claude Code** (portal) | nuvem | código e visual do portal (`js/`, `css/`, `index.html`, `sw.js`), testes, publicação | vídeo; não posta no YouTube |
| 🎬 **Claude Code · Materiais e vídeos** | nuvem | roteiros, crivo das vozes do Chilito (baixa do Drive, pasta "Áudios do Chilito"), montagem, conferência e **entrega do MP4 no Downloads do PC de casa** | não posta no YouTube; não mexe em `js/`, `css/`, `index.html` |
| 🏭 **Produção 2.0** (bate-papo) | nuvem, **ligada ao PC de casa** (pasta Downloads + navegador do app Claude) | **posta no YouTube** e **liga no portal** (`js/historia.js`, `docs/VIDEOS-A-POSTAR.md`); conserta bagunça e organiza as conversas; dúvidas do professor | não monta vídeo |
| 📤 PC de casa · Áudios e YouTube | — | 🏁 **aposentada em 18/12/2026** (o trabalho dela passou para a 🏭 Produção 2.0) | — |

## O caminho de um vídeo (sem bagunça)
1. 🎬 monta e confere. O professor aprova.
2. 🎬 grava o MP4 aprovado numa pasta **`SUBIR dd-mm - <série e missão> (<título>)`** no Downloads do PC de casa (`C:\Users\V&W\Downloads`), junto com um **`POSTAR.txt`**: título no padrão da playlist, descrição, playlist e "conteúdo para crianças".
   - Jeito 1: a ferramenta que grava arquivo no PC (`device_commit_files`, procure com ToolSearch).
   - Jeito 2 (o normal nas sessões da nuvem, que não gravam no PC): mande o MP4 e o `POSTAR.txt` como arquivo na conversa (cartão de download). O professor salva **em Arquivos** (pelo iPhone mesmo, nunca na galeria de Fotos, que comprime) e anexa na 🏭 Produção 2.0 com "posta o <vídeo>" (o bate-papo aceita até 500 MB por arquivo). A 🏭 grava no Downloads do PC de casa e posta.
   - **Nunca** pelo repositório (é público) e nunca pelo Drive.
3. 🎬 deixa o recado: `DE 🎬 → PARA 🏭 Produção 2.0: posta o <vídeo>, arquivo <nome>`.
4. O professor diz à 🏭 Produção 2.0 "posta" (ou "📬 recados"). Ela pega o arquivo no Downloads, posta pelo passo a passo `docs/COMO-POSTAR-NO-YOUTUBE.md`, liga no portal, atualiza o `VIDEOS-A-POSTAR.md` e conta o link ao professor.
5. A 🏭 Produção 2.0 deixa recado ✅ para a 🎬 com o id do vídeo.

## 📤 Fila do YouTube: onde fica cada coisa (regra do professor, 23/12/2026; substitui as versões anteriores)
**Princípio:** no computador do professor, **só vídeos**; os textos ficam **com o Claude**, no repositório. Assim ele seleciona tudo de uma vez sem desviar de nada, e quem posta confere título e descrição sem se confundir.

1. **Vídeos → uma pasta fixa, sempre a mesma:** `C:\Users\V&W\Downloads\2 - VIDEOS PARA ENVIAR AO YOUTUBE\`. Só MP4, sem texto, sem subpasta, sem número no nome da pasta (o nome nunca muda). Cada arquivo com o número da fila na frente: `NN-<série>-<missão>-<título>.mp4`.
2. **Textos → um arquivo só, no repositório:** `docs/fila-youtube/POSTAR-TODOS.txt`. Um bloco por vídeo, começando pelo **mesmo número e nome do arquivo** (`14 · 14-6o-ano-M5-Tipos-de-dados.mp4`), com título, descrição e playlist. Público e visibilidade iguais para todos: "conteúdo para crianças" e "Não listado". **Nunca** pôr texto na pasta do PC.
3. **Placar → `docs/VIDEOS-A-POSTAR.md`:** o que está na pasta, o que já está no ar (com o id) e o que falta.
4. **Chegou vídeo aprovado** (o professor anexa na 🏭 com o texto da 🎬): a 🏭 grava o MP4 na pasta fixa, acrescenta o bloco no `POSTAR-TODOS.txt` e anota no placar. Não cria pasta nova.
5. **Postar** (só no comando do professor, "posta a fila"): o professor faz o clique (YouTube Studio → Criar → Enviar vídeos → Selecionar arquivos → `2 - VIDEOS PARA ENVIAR AO YOUTUBE` → Ctrl + A → Abrir) e diz "subi"; a 🏭 preenche cada rascunho **conferindo o número do arquivo com o número do bloco**, liga os ids em `P.videosMissao` e manda os links ao professor.
6. **Depois de postar:** no `POSTAR-TODOS.txt`, o bloco ganha "✅ NO AR dd/mm · id" no começo; a 🏭 diz ao professor **quais arquivos já pode apagar** da pasta (nada é apagado sem o OK dele). O que o YouTube segurar pelo limite diário (~6 a 10 por dia) **fica na pasta**. ⚠️ **Antes do próximo Ctrl + A, os que já subiram precisam sair da pasta** (senão sobem de novo, duplicados): a 🏭 passa a lista do que apagar, o professor apaga, a 🏭 confere a pasta e só então libera o clique.
7. **Conferência dupla antes de preencher cada rascunho:** o YouTube cria o rascunho com o **nome do arquivo** como título (ex.: "14 6o ano M5 Tipos de dados"); a 🏭 só preenche quando o **número e o nome** do rascunho batem com o número e o nome do bloco no `POSTAR-TODOS.txt`. Antes de cada lote, confere também que todo MP4 da pasta tem bloco e todo bloco pendente tem MP4; se algo não bater, para e avisa o professor.
8. O navegador do app Claude **não abre a janela de arquivos do Windows** (testado em 23/12): por isso o clique de enviar é do professor.
9. **Vídeo que o professor AINDA NÃO ASSISTIU (regra do professor, 25/12/2026):** fica numa **segunda pasta fixa**, separada: `C:\Users\V&W\Downloads\1 - VIDEOS PARA ASSISTIR\` (só MP4, mesmo padrão de nome `NN-...mp4`). Assim o Ctrl + A da `2 - VIDEOS PARA ENVIAR AO YOUTUBE` nunca pega vídeo não visto. O bloco dele no `POSTAR-TODOS.txt` leva "👀 professor AINDA NÃO ASSISTIU" e o placar (`docs/VIDEOS-A-POSTAR.md`) diz o mesmo. Quando o professor disser que viu e aprovou (ex.: "vi o 15, tá ok"), a 🏭 **move** o MP4 para a `2 - VIDEOS PARA ENVIAR AO YOUTUBE`, troca a marca do bloco para "(aprovado pelo professor em dd/mm)" e atualiza o placar. Se ele pedir conserto, o MP4 fica onde está e a 🏭 deixa recado para a 🎬 com o que mudar. Nada é apagado sem o OK dele.
10. **Três pastas numeradas no PC de casa (nomes aprovados pelo professor em 25/12/2026), na ordem do caminho do vídeo**, dentro de `C:\Users\V&W\Downloads\`: `1 - VIDEOS PARA ASSISTIR` (ainda não vistos) → `2 - VIDEOS PARA ENVIAR AO YOUTUBE` (aprovados, esperando o envio) → `3 - VIDEOS JA POSTADOS (nao enviar de novo)` (já no ar, só cópia guardada). Os nomes antigos (`VIDEOS - AINDA NAO ASSISTI`, `YOUTUBE - PARA SUBIR` e `VIDEOS PARA O YOUTUBE`) não valem mais. Depois de postar e conferir, a 🏭 passa o vídeo da pasta 2 para a 3. Na janela de envio, usar **Organizar › Selecionar tudo** (clicar no título de um grupo, como "Hoje", marca só aquele grupo: foi assim que em 25/12 entraram 7 de 15).
11. **Vídeo pronto vai logo para o PC de casa (regra do professor, 25/12/2026: "cada vídeo que ficar pronto e passar em todos os seus crivos vai direto para a produção, para ser armazenado no computador de casa, para não correr risco de se perder").** Passou na conferência da 🎬 (verificador, júri, congelamento, som), a 🎬 entrega **na mesma hora** o cartão do MP4 e uma caixa com o recado pronto; o professor leva os dois para a 🏭, que grava em `1 - VIDEOS PARA ASSISTIR`. **Guardar não é aprovar:** o vídeo só passa para a pasta 2 (YouTube) quando o professor disser que viu ou que aprova. O texto de postar já fica no `POSTAR-TODOS.txt` (a 🎬 põe).
12. **Confirmação de recebimento (decisão do professor, 25/12/2026: "todo vídeo que eu te entregar você me devolva uma confirmação pra eu entregar pra conversa que cria os vídeos").** A cada vídeo que o professor entrega, a 🏭 grava no PC, traz a cópia de volta, confere (arquivo idêntico, abre, duração) e devolve uma **caixa com botão de copiar**, com: número, arquivo, pasta, duração e situação. O professor leva a caixa para a 🎬, que **registra como recebido** na linha do vídeo em `docs/VIDEOS-A-POSTAR.md`. Vídeo sem confirmação = ainda não chegou: a 🎬 guarda a cópia dela e avisa o professor. Confirmar recebimento **não é aprovar**.
13. **Aviso de vídeo no ar (decisão do professor, 25/12/2026: "quero que a Produção avise quais ela já levou para o YouTube e já estão no portal, para você sempre saber também").** Ao fim de cada leva de postagem, a 🏭 (a) marca a linha de cada vídeo em `docs/VIDEOS-A-POSTAR.md` com **✅ NO AR dd/mm (`código do YouTube`, ligado no portal)**, ou **📤 NO YOUTUBE, falta ligar no portal**, se só a primeira parte estiver feita; e (b) devolve ao professor uma **caixa com botão de copiar** com três listas: no YouTube **e** no portal · só no YouTube · ainda não postados (com o motivo). O professor leva a caixa para a 🎬, que confere cada código em `P.videosMissao` (`js/historia.js`) e avisa se algum estiver faltando ou trocado. São três etapas separadas: **recebido** (regra 12), **aprovado** pelo professor e **no ar** (regra 13).
14. **O que o professor já assistiu (pedido dele, 25/12/2026: "quando eu te perguntar o que eu ainda não vi, você trazer exatamente os que eu não vi").** O controle fica em `docs/VIDEOS-VISTOS.md`: já viu · aprovou sem assistir · sem registro · não viu. **Assistir, aprovar e postar são coisas diferentes.** Todo vídeo novo entra lá como não visto (a 🏭 põe ao receber), e só muda quando ele disser que assistiu.
15. **Aprovados se juntam, um clique só (professor, 26/12/2026: "a gente tem que juntar uma quantidade para dar um clique só").** Vídeo que chega já assistido e aprovado vai direto para a pasta `2 - VIDEOS PARA ENVIAR AO YOUTUBE` e **espera ali**. A 🏭 não abre o envio nem pede clique a cada vídeo: a cada chegada, só diz quantos já estão na pasta. Quando houver 10 (o limite prático do YouTube por dia), ela avisa; o envio também sai antes, quando o professor disser **"posta a fila"**. Aí ele clica uma vez (Ctrl + A › Abrir) e a 🏭 faz o resto. A 🎬 não precisa pedir "poste agora" no recado de cada vídeo. **Um arquivo por mensagem** (🏭, 26/12): a 🎬 entrega um cartão e uma caixa de cada vez; três anunciados juntos chegaram com um só anexado.

## 🔄 Conversa velha pesou? Abra uma nova (regra do professor, 18/12/2026)
Conversa longa fica lenta e esquece coisas. **Nenhuma conversa é insubstituível:** tudo o que ela sabe precisa estar escrito aqui no repositório (Quadro, Recados, Plano, padrões), nunca só "na cabeça" dela. Assim, a qualquer momento, o professor fecha a velha e abre uma nova, que continua do ponto certo.

**Toda conversa, ao terminar cada etapa,** deixa na sua linha do `docs/QUADRO.md` o que fez, o que falta e o próximo passo, escrito para uma conversa nova entender sozinha.

**Frase para colar na conversa nova** (troque só o nome da função):
```
Você é a conversa "<função da tabela acima>" do Portal da Informática. Clone ou atualize o repositório 1998welllaignier/portal-da-informatica, leia AGENTS.md, docs/MAPA-DAS-CONVERSAS.md, a sua linha em docs/QUADRO.md e os recados para você em docs/RECADOS.md. Continue de onde a conversa anterior parou e me diga em poucas linhas o que vai fazer agora.
```
- 🏭 Produção 2.0 nova: abrir no **bate-papo** e ligar ao **PC de casa** (pasta Downloads), para ter o Downloads e o navegador do app.
- 🎬 e 💻 novas: abrir no **Claude Code** (nuvem).
- A conversa nova assume a **mesma linha** do Quadro (não cria outra). A velha não mexe em mais nada.

## Regras que valem para todas
- **Palavras-chave do professor:** "📋 Quadro" (mostrar a situação de todas), "📬 Recados" (ler e cumprir os recados), "🔄 Refresh" (se explicar nos devidos lugares: Quadro, Recados, Plano, placares). Regras no topo do `AGENTS.md`.
- Começo de trabalho: `git pull`, `AGENTS.md`, `docs/QUADRO.md`, `docs/RECADOS.md` e **este mapa**.
- Uma conversa não faz o trabalho da outra. Se precisar, recado.
- Voz e vídeo nunca vão para o repositório.

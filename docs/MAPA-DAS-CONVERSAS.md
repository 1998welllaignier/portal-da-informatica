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

## 📤 Fila do YouTube: uma pasta só com vídeos, postar em lote quando o professor mandar (regra do professor, 19/12/2026; atualizada em 23/12/2026)
- **Pasta dos vídeos:** `C:\Users\V&W\Downloads\VIDEOS PARA O YOUTUBE\`, **só com os MP4** (nada de texto, nada de subpasta), com número na frente: `NN-<série>-<missão>-<título>.mp4`. Assim o professor, se precisar, só entra nela, aperta Ctrl + A e Abrir.
- **Textos de postagem:** `docs/fila-youtube/POSTAR-TODOS.txt` aqui no repositório (um bloco por vídeo: número, arquivo, título, descrição, playlist). Público e visibilidade iguais para todos: "conteúdo para crianças" e "Não listado".
- **Quem põe na fila:** a 🏭 Produção 2.0, quando o professor anexa o vídeo aprovado (com o texto de postagem da 🎬): grava o MP4 na pasta, acrescenta o bloco no `POSTAR-TODOS.txt` e anota em `docs/VIDEOS-A-POSTAR.md`.
- **Quando posta:** só quando o professor der o comando ("posta a fila"). A fila pode passar de 10.
- **Como posta:** o navegador do app Claude **não consegue abrir a janela de arquivos do Windows** (testado em 23/12). Então: o professor faz **um clique** (YouTube Studio → Criar → Enviar vídeos → Selecionar arquivos → pasta `VIDEOS PARA O YOUTUBE` → Ctrl + A → Abrir) e diz "subi"; a 🏭 abre cada rascunho no Studio (navegador do app no PC de casa), preenche tudo pelo `POSTAR-TODOS.txt`, deixa Não listado, liga cada id em `P.videosMissao` e manda os links ao professor numa lista.
- O YouTube trava pelo limite diário (28/11/2026: ~10; 23/12/2026: 6 passaram). Quando sobrar vídeo, a 🏭 cria uma **pasta nova só com os que faltam** (`Downloads\YOUTUBE - FALTAM SUBIR (N videos)`), para o professor não ter de escolher arquivo por arquivo, cancela no Studio o envio que travou, marca dia e hora da próxima tentativa no placar e passa ao professor o texto do lembrete para o Duet.
- Depois de postar, a 🏭 avisa quais arquivos já podem ir para a lixeira (nada é apagado sem o OK dele) e a fila recomeça do 01.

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

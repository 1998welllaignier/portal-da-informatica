# 📤 Como postar um vídeo no YouTube e ligar no portal

Passo a passo para **qualquer IA** (Claude Code, conversas do Claude). Escrito em 18/12/2026 pela 🏭 Produção 2.0, a pedido do professor: "ele sabe fazer o vídeo, mas não sabe postar".
Junto com este arquivo valem: `docs/VIDEOS-A-POSTAR.md` (o que falta subir e o que está no ar) e `docs/PADRAO-VIDEOS-2D.md`.

## 0. Antes de começar
- **Quem posta:** a 🏭 **Produção 2.0** (mapa em `docs/MAPA-DAS-CONVERSAS.md`). As sessões do Claude Code na nuvem **não postam**: deixam a pasta `SUBIR` no Downloads e um recado.
- **Onde:** no **computador de casa** do professor (fica ligado 24 h), pelo **navegador do app Claude** (o login no YouTube, se pedir, o professor faz uma vez). Também serve o Chrome dele com a extensão Claude in Chrome, numa conversa que tenha essas ferramentas.
- **Canal:** "Prof. Welington Laignier" (@professorwelllaignier). Confira no canto superior direito do Studio que é esse canal antes de enviar.
- **O arquivo:** fica numa pasta `SUBIR dd-mm - …` no Downloads do professor (pasta `VER …` = ainda não aprovado).
- **Nunca** digite senha nem código de verificação: se o Google pedir login, pare e peça ao professor. **Nunca** mexa nas configurações do canal, **nunca** apague vídeo antigo (nem versões anteriores).

- **Em lote:** os vídeos esperam na pasta `Downloads\2 - VIDEOS PARA ENVIAR AO YOUTUBE` (só MP4) e sobem quando o professor manda ("posta a fila"). O professor faz o clique de selecionar os arquivos (o navegador do app não abre a janela do Windows); a 🏭 preenche os detalhes. Regra em `docs/MAPA-DAS-CONVERSAS.md`.

## 1. Visibilidade (regra do professor)
| Situação | Visibilidade |
|---|---|
| Ele já aprovou o vídeo (pasta `SUBIR`, ou disse "pode subir") | **Não listado** |
| Ainda não aprovou | **Privado**, e avise: "subi como privado, quando aprovar eu passo para Não listado" |
Vídeos pessoais ou de equipe (ex.: formatura, família) **não vão para o YouTube** sem ele pedir.

## 2. Enviar (YouTube Studio)
1. Abra `https://studio.youtube.com` → botão **Criar** (canto superior direito) → **Enviar vídeos** → **Selecionar arquivos**. Envie o arquivo com a ferramenta de upload de arquivo da extensão (caminho completo do MP4 na pasta `SUBIR`). Use a **versão completa**, não a "versão leve WhatsApp".
   - **No navegador do app Claude (PC de casa), visto em 18/12/2026:** a janela "Abrir" que aparece ao clicar em **Selecionar arquivos** é do próprio app do Claude e o Claude **não consegue clicar nela**: peça ao professor para escolher o arquivo (Downloads › pasta `SUBIR …`) e clicar em **Abrir**. Se o painel do navegador estiver escondido, o menu **Criar** pode não abrir pelo clique: vá direto para `https://studio.youtube.com/channel/<id do canal>/videos/upload?d=ud`, que já abre a janela de envio. A verificação de direitos autorais levou uns 8 min.
2. **Detalhes**
   - **Título (padrão fixo, registrado a pedido do professor em 18/12/2026):**
     `<série> · <bimestre abreviado> <ano> · Missão <N>: <título da missão> | Prof. Welington Laignier`
     - Exemplos que estão no ar: "7º ano · 1º bim. 2027 · Missão 1: Programar com blocos | Prof. Welington Laignier", "7º ano · 1º bim. 2027 · Missão 2: Listas no programa | Prof. Welington Laignier", "7º ano · 1º bim. 2027 · Missão 3: Registros, a ficha de cada personagem! | Prof. Welington Laignier".
     - Separadores: ponto do meio com espaço (` · `) entre série, bimestre e missão; dois-pontos depois de "Missão N"; barra vertical (` | `) antes do nome do professor.
     - Bimestre sempre abreviado: "1º bim. 2027". Série com o ordinal: "7º ano".
     - Se o título da missão já tiver dois-pontos (ex.: "Registros: a ficha…"), troque o segundo por vírgula ("Registros, a ficha…"), para não ficar com dois-pontos duas vezes.
     - Extras e revisão seguem o mesmo molde trocando "Missão N" (ex.: "Missão 1 extra", "Revisão M2"); na dúvida, abra um vídeo do mesmo tipo na playlist e copie.
     - Limite do YouTube: 100 caracteres (o do 7º M3 tem 99). Se passar, encurte o título da missão, nunca tire o nome do professor. Sem erro de português.
   - **Descrição:** 2 ou 3 linhas sobre o assunto + "Vídeo do Prof. Welington Laignier — Portal da Informática". Nada de nome, código ou nota de aluno.
   - **Playlist:** a da série e do bimestre, ex.: "7º ano · 4º bimestre 2026" (se não existir, crie com esse nome).
   - **Público:** **"Sim, é conteúdo para crianças"**.
   - Miniatura: opcional (se houver `capa.png` na pasta, use).
3. **Avançar** em "Elementos do vídeo" e em "Verificações" (espere a verificação de direitos autorais terminar; se acusar algo, **pare e conte ao professor**).
4. **Visibilidade:** a da tabela acima → **Salvar**.
5. Copie o **link** e anote o **id** (as 11 letras depois de `youtu.be/` ou `v=`). Espere o processamento terminar e abra o link para conferir que toca, com som e em HD.
- **Limite diário:** o YouTube trava o envio depois de alguns vídeos no mesmo dia. Se aparecer o aviso de limite, pare e continue no dia seguinte (anote no plano o que faltou).

## 3. Ligar no portal
1. `git pull --rebase` e escreva sua linha no `docs/QUADRO.md` ("Mexe em: js/historia.js, docs/VIDEOS-A-POSTAR.md").
2. Em `js/historia.js`, no objeto certo:
   - vídeo de missão → `P.videosMissao["<id da apostila>"].m<N> = "<id>"`;
   - estação de revisão → `P.videosRevisao`; vídeo do estudo em casa → `videoCasa` em `dados/catalogo.js`.
   - Vídeo que **substitui** outro: só com o "sim" do professor; o antigo pode ficar como versão anterior na lista (veja o exemplo do 6º `m4`).
   - Comentário no fim da linha: data, quem subiu e a duração.
3. `node --check js/historia.js`, `python3 ferramentas/subir_versao.py`, os roteiros ligados (`ferramentas/aula-simulada/`, regressão completa se mexeu em mais coisa).
4. `docs/VIDEOS-A-POSTAR.md`: tire de "Prontos, esperando postar" e ponha o id em "✅ No ar".
5. Commit em português ("Vídeo: 7º M3 no YouTube e ligado no portal"), `git push`, Quadro atualizado e conte ao professor: título, link, visibilidade e onde ligou.

## 4. Jeito automático (API do YouTube) — ainda não montado
Dá para fazer um script (`ferramentas/youtube/subir.py`) com a YouTube Data API v3: projeto no Google Cloud (grátis; **nunca clicar em "Fazer upgrade"**), credencial OAuth "App para computador", login uma vez pelo professor, token só em `~/.segredos/`.
⚠️ O Google avisa que vídeos enviados por projeto **não verificado** podem ficar **travados como privados** até uma auditoria (formulário do YouTube). Antes de adotar: testar com **um** vídeo e mostrar ao professor. Até lá, o jeito oficial é o da seção 2.

**Limite diário medido:** 28/11 parou por volta de 10; 23/12 parou em 6; 25/12 entraram 10 e o 11º deu "O limite diário de envios foi alcançado". 26/12 entraram os 5 enviados, sem aviso. Contar com **no máximo 10 por dia**. Os barrados não criam rascunho: basta enviar de novo no dia seguinte só os que faltaram.

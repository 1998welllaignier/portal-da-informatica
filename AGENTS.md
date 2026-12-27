# Instruções para qualquer IA que for mexer neste projeto

> Vale para o Claude, o ChatGPT/Codex ou qualquer outro assistente.
> Siga o **🚀 Comece por aqui** logo abaixo **antes** de mudar qualquer coisa.

# 🚀 COMECE POR AQUI (toda conversa nova, nesta ordem — faxina de 08/12/2026)
1. `git pull`. Leia **este arquivo** (as regras em ▶ logo abaixo e as seções 1 a 5; a 3 é "onde fica cada coisa" no código, consulte pelo que for mexer).
1b. 🧰 **Máquina nova? Rode `bash ferramentas/preparar_maquina.sh`** (toda conversa nova pode cair numa máquina nova). Ele instala e confere fontes (Poppins!), bibliotecas, o modelo de fala e o Chrome, e termina com "✅ máquina pronta". **Sem isso, não monte vídeo, desenho, PDF nem relatório.** (Regra de 20/12/2026: a máquina antiga tinha a Poppins instalada "por fora"; na máquina nova o vídeo 06 saiu com a legenda esburacada e o nome fora do selo.)
2. `docs/MAPA-DAS-CONVERSAS.md` (qual conversa faz o quê; desde 18/12/2026), `docs/QUADRO.md` (quem está fazendo o quê **agora**; não mexa no que outra conversa declarou que está mexendo) e `docs/RECADOS.md` (o que é para você).
3. A **"📋 Lista única de pendências"** no topo de `docs/PLANO-DE-ACAO.md` e a caixa de ideias (link no plano).
4. A **Parte A** de `docs/PADRAO-DE-QUALIDADE.md` (as regras, ~180 linhas). A Parte B é consulta: procure só o assunto em que vai mexer.
5. Só se o trabalho pedir: vídeo → `docs/PADRAO-VIDEOS-2D.md` + `docs/CARDAPIO-ANIMACAO.md`; atividade → `docs/PADRAO-ATIVIDADES.md`; painel → `docs/MAPA-DO-PAINEL.md` + `docs/PROBLEMAS-DO-PAINEL.md`; controles → `docs/VARREDURA-CONTROLES.md`.
6. Escreva a sua linha no Quadro **antes** de mexer em qualquer arquivo (inclusive a lista "Mexe em:").
7. `docs/historico/` é arquivo morto: só para saber o que foi decidido antes e por quê. **Não é lista de pendências.**

## 🗂️ Onde anotar o quê (uma coisa, um lugar)
| Aconteceu… | Anote em… |
|---|---|
| Comecei, mudei de etapa ou terminei um trabalho | **sua linha** em `docs/QUADRO.md` (com data e hora) |
| Preciso que outra conversa faça algo / ela precisa saber de algo | `docs/RECADOS.md` (recado completo, para ela entender sozinha) |
| O professor aprovou uma regra ou um jeito de fazer | `docs/PADRAO-DE-QUALIDADE.md`: Parte A se vale para todo material; fim da Parte B se é como uma função funciona (no mesmo dia, com a data) |
| Tarefa nova, ou algo que espera decisão do professor | `docs/PLANO-DE-ACAO.md`, na Lista única (fila certa ou "⏳ Esperando o professor") |
| Terminei uma tarefa da fila | tire da fila e ponha **uma linha** em ✅ Feito no fim do plano |
| Problema ou defeito do painel | `docs/PROBLEMAS-DO-PAINEL.md` (número novo; nunca apagar, só marcar ✅) |
| Algo para conferir na sala com os alunos | `docs/TESTES-AO-VIVO.md` |
| Vídeo pronto que falta subir | `docs/VIDEOS-A-POSTAR.md` (como postar e ligar no portal: `docs/COMO-POSTAR-NO-YOUTUBE.md`) |
| Ideia solta do professor, ainda sem plano | caixa de ideias (doc do Claude; link no plano) |
| Fato sobre o professor, a escola ou a vida dele (não sobre o código) | memória do Claude (nunca dado de aluno no repositório) |

## 🏁 Checklist de encerramento (no fim de TODO trabalho, antes de dizer "pronto")
1. Testes: `node --check` + os roteiros ligados ao que mudou + **regressão completa** (`ferramentas/aula-simulada/testar-tudo.sh`) quando mexeu no portal; `docs/CHECKLIST-DE-MUDANCAS.md` (ajuda das abas, versão `?v=`, celular…).
2. Padrão (se o professor aprovou algo novo), plano (fila → ✅ Feito) e problemas atualizados, pela tabela acima.
3. Recados deixados para quem precisa saber (ids de vídeo, arquivos, decisões).
4. Sua linha do Quadro: tirar de "Fazendo agora", escrever em "✅ Feito" (data e hora) e o "Próximo".
5. `git pull --rebase` → commit em português → `git push`. Conferir que subiu.
6. Contar ao professor em poucas linhas: o que mudou, o que **não** mudou, o que foi testado e o que espera dele.

## 👯 Duas ou mais conversas trabalhando ao mesmo tempo (combinado em 08/12/2026)
Pode, desde que cada uma tenha o **seu território** (ex.: uma na fila do portal, outra na fila de materiais e vídeos).
- **Trava no Quadro:** antes de mexer, a conversa escreve na sua linha "Mexe em: <arquivos>". Se outra já declarou o mesmo arquivo, **não mexa**: deixe um recado pedindo a vez ou espere ela terminar.
- **Arquivos comuns** (quase sempre dão conflito): `index.html` (versão), `js/painel.js`, `js/portal.js`, `dados/catalogo.js`, `css/portal.css`. Mexa neles por último, em pouco tempo, com `git pull --rebase` logo antes e `git push` logo depois.
- Trabalho grande que mexe em arquivos comuns: faça num **ramo** próprio e só junte na `main` depois da regressão completa.
- `docs/QUADRO.md`, `docs/RECADOS.md` e `docs/PLANO-DE-ACAO.md` são de todas: edite só o seu pedaço, com `pull` antes e `push` logo depois. Em conflito, **mantenha as duas versões** (nunca apague a linha da outra conversa).
- Duas conversas gastam o limite duas vezes mais rápido: o professor decide quantas ficam abertas.

---

# ▶ Regras permanentes do professor

> 📣 **AVISO LIDO E CONFIRMADO (regra do professor, 25/12/2026, vale para TODO o portal):** "tudo que nós fizermos deve ter um aviso pra mim e pro aluno… bem visível e de uma forma que tenhamos certeza de que foi visto e lido. Mas não significa que deva ter trava." Completado no mesmo dia: "avisos do que o aluno precisa saber ou eu, independente do que seja". Então: **tudo o que o aluno ou o professor precisa saber** ganha um aviso, principalmente o que o portal faz sozinho e muda o que a pessoa ganha ou precisa fazer (tempo, pontos, presença, nota, o que abre ou fecha, tirar ou mudar de lugar, penalidade, decisão tomada por ela) para quem ela afeta, com **✅ Li e entendi**: aluno → `P.avisoLidoAluno([{ id, ic, titulo, texto }], sessão)` (`js/portal.js`; grava em `progresso/<aluno>_avisos`); professor → uma linha na lista `NOVIDADES` (`js/painel.js`; grava em `prof/avisosLidos`) e, quando a regra vale numa hora específica, `P.avisoLido` na hora. Cada aviso aparece **uma vez** (id único; com a data no id se for por dia); vários do mesmo momento vêm juntos num cartão. Bastidor que não muda nada para a pessoa não vira aviso (para não virar clique automático). Nos roteiros do simulador os avisos ficam desligados; quem testa aviso chama `T.comAvisos(pg)` (exemplo: `roteiro-avisos-lidos.js`).

> ⚡ **MEXEU EM `dados/`? (aviso do 💻, 23/12/2026):** antes do commit, rode `python3 ferramentas/subir_versao.py --versoes` (só refaz `dados/versoes.js` e uma linha do `index.html`, sem subir versão). Sem isso, os PCs da sala continuam abrindo a cópia antiga guardada pelo `sw.js`. Atenção: o script **não tem `--help`**; rodar sem `--versoes` sobe a versão do portal (isso é do 💻).
> 🕰️ **Exceção (💻, 27/12/2026):** `dados/catalogo.js`, `dados/explicacoes-prof.js` e `dados/termos-imagens.js` são chamados direto no `index.html`. Mexeu num deles, rode `python3 ferramentas/subir_versao.py` completo. Confira com `python3 ferramentas/auditoria/versao_velha.py` (certo = 0 com versão velha).

> 🎚️ **A HORA DE CADA COISA: MODELO, ESFORÇO E ULTRACODE (regra do professor, 25/12/2026, vale para TODA conversa):** "me dizendo a hora de cada coisa: aumentar o esforço, diminuir, ativar ultracode… tudo com estratégia, sem rasgar limite". A conversa não enxerga nem muda esses botões: ela **recomenda**, o professor toca.
> - **Quando avisar:** no começo de uma tarefa e quando a tarefa mudar de tipo. Se nada mudou, não repita. Uma linha só, em palavras simples, neste formato: `🎚️ Agora: Opus · Esforço Alto · Ultracode desligado · porque vou construir uma tela nova.` Avise **antes** de começar o trabalho grande e avise também a hora de **voltar**. Não pare o trabalho esperando a troca (só espere se for ligar o Ultracode).
> - **Por tarefa:**
>
> | Tarefa | Modelo | Esforço | Ultracode |
> |---|---|---|---|
> | Dúvida, conversa, recado, texto curto, aprovar desenho | Opus (ou Sonnet) | Médio | Desligado |
> | Ajuste pequeno já combinado, trocar texto, atualizar documento | Opus (ou Sonnet) | Médio | Desligado |
> | Produzir em série com receita pronta (vídeos, materiais, atividades no padrão) | Opus | Médio | Desligado |
> | Primeiro item de uma série, desenho novo, decisão que vale para tudo | Opus | Alto | Desligado |
> | Construir ou mudar função do portal; nota, presença, prova; segurança | Opus | Alto | Desligado |
> | 🚒 Socorro na aula | o que já estiver | Médio; Alto se não achar logo | Desligado |
> | Defeito difícil que já resistiu a duas tentativas | Opus; depois Fable | Alto ou mais | Desligado |
> | Varredura do portal inteiro, revisão completa, muitas partes independentes | Opus | Alto | **Ligado** só nessa etapa |
> | Esperar teste, gravação ou resposta | não precisa mudar | — | Desligado |
>
> - **Haiku** só para pergunta rápida, nunca para mexer no portal. **Modo rápido** desligado, salvo pressa de verdade. Nomes de modelo mudam: na dúvida, use a descrição que aparece no menu.
> - **Ultracode** põe vários ajudantes ao mesmo tempo e gasta bem mais: explique o que ele vai fazer, peça foto do medidor (⭕ Uso) e só comece com o sim dele. Uma conversa por vez com ele ligado. ⚠️ **Escrever a palavra "ultracode" na mensagem já pode ligar o modo naquela mensagem:** se o professor só citou a palavra, siga o que ele pediu de fato, sem chamar ajudantes à toa.
> - **Limite:** a conversa não vê o medidor. Se passar de uns 60% da semana, segure os trabalhos pesados e diga o que pode esperar; se estiver sobrando perto de reiniciar, diga o que vale adiantar (a sobra não acumula). Até 03/01/2027 ele está com 2x de uso; a semana reinicia quinta às 23h. Depois disso, volte ao ritmo normal: Alto só para construir.
> - **Não gastar à toa:** juntar pedidos numa mensagem, aprovar em grupo, reler só o necessário, não refazer o que está pronto.

> 🎼 **ORQUESTRAÇÃO LIBERADA (permissão do professor, 23/12/2026):** no Claude Code, a ferramenta de orquestração (Workflow: vários ajudantes trabalhando ao mesmo tempo, cada um na sua parte) pode ser usada sem pedir de novo quando valer a pena (varreduras e revisões grandes). Cuidado com o limite de uso: poucos ajudantes, só o necessário, e **sempre avisar o professor na hora em que a orquestração for usada** (o que está rodando e quantos ajudantes), para ele saber.

> 🧰 **NADA DEPENDE DA MÁQUINA (regra do professor, 20/12/2026, depois do vídeo 06 com a fonte errada):** tudo o que um vídeo, desenho, PDF, relatório ou página precisa (fontes, imagens, bibliotecas, programas) fica **dentro do repositório** (fontes em `ferramentas/animacao/fontes/`, `ferramentas/video2d/fontes/`, `ferramentas/painel-a4/fontes/`, com a licença OFL) **ou** é instalado pelo `ferramentas/preparar_maquina.sh`. Ao usar algo novo (fonte, pacote, programa), acrescente no repositório e no script **no mesmo dia**. Nunca confie no que "já estava instalado". Antes de entregar qualquer coisa visual, olhe **pelo menos um quadro em tamanho real** (miniatura esconde letra trocada, texto espremido ou cortado). Fonte trocada tem cara: palavras da legenda muito separadas, nome do professor saindo da caixa do selo.

> 📋 **NO COMEÇO DE TODA CONVERSA (regra do professor, 28/11/2026, automática, sem ele precisar pedir):** leia a "Lista única de pendências" no topo de `docs/PLANO-DE-ACAO.md` e a caixa de ideias (desde 28/11 é o doc do Claude "📥 Caixa de ideias — Portal da Informática", link no plano; o `docs/CAIXA-DE-IDEIAS.md` está parado).
> - **Conversa de trabalho:** no fim do trabalho do dia, passe as ideias da caixa para o plano (💡 Ideias ou 📋 Pendências, encaixadas pelo calendário), apague da caixa as que passou e mova para ✅ Feito o que terminou. Faça `git pull --rebase` antes de publicar.
> - **Conversa "📥 Anotações e ideias":** só escreve na caixa (uma linha por ideia, com data); não mexe no código nem no plano. Ela é a "dona" desta regra: se o professor perguntar o que dizer numa conversa nova, ela responde.

> 📋 **QUADRO DAS CONVERSAS — OBRIGATÓRIO, sem exceção (regra do professor, 30/11/2026):** nenhuma conversa começa nem termina um trabalho no portal sem se explicar no quadro. cada conversa mantém a **sua linha** em `docs/QUADRO.md` (ramo `main`): o que está **fazendo agora**, em **que etapa**, o **próximo** passo, o que espera do **professor** e o que **terminou** (com data e hora). Atualize ao **começar** um trabalho, ao **mudar de etapa** e ao **terminar** (`git pull` antes, publique logo depois). Só mexa na sua linha. 🔑 **Palavra-chave "📋 Quadro"** (ou só "quadro"), em qualquer conversa: `git pull`, leia o quadro e mostre ao professor a situação de todas, com o que está ⚠️ parado ou esperando decisão dele no topo. Antes de dizer que algo "foi feito" ou "não foi feito" por outra conversa, **confira o quadro** (e o `git log`). Quadro = "estou fazendo"; recados (`docs/RECADOS.md`) = "preciso que você faça".

> 📬 **CAIXA DE RECADOS ENTRE CONVERSAS (regra do professor, 30/11/2026, automática):** o professor não é mais "carteiro" entre as conversas; elas se falam pelo arquivo `docs/RECADOS.md` (ramo `main`).
> - 🔑 **Palavra-chave: quando o professor escrever "📬 Recados" (ou só "recados"), em qualquer conversa:** (1) `git pull`; (2) leia `docs/RECADOS.md`; (3) faça **agora** o que estiver endereçado a você (pelo nome da conversa ou "TODAS"), seguindo as instruções do recado; (4) marque cada recado cumprido com ✅ e a data e mova para o 🗄️ Histórico; (5) se precisar de algo de outra conversa, escreva o recado para ela; (6) publique (`git pull --rebase` antes) e responda ao professor em poucas linhas: o que achou, o que fez e o que deixou para quem.
> - **Também no começo de toda conversa** que trabalhar no portal: leia os recados, mesmo sem a palavra-chave.
> - 🔑 **Palavra-chave: "🔄 Refresh"** (ou só "refresh"), em qualquer conversa (regra do professor, 19/12/2026): a conversa **se explica nos devidos lugares** para as outras saberem o que já foi feito e o que está fazendo: (1) `git pull`; (2) atualiza a **sua linha** no `docs/QUADRO.md` (fazendo agora, próximo, ⏳ esperando o professor, ✅ feito com data e hora), escrita para uma conversa nova entender sozinha; (3) deixa em `docs/RECADOS.md` o que outra conversa precisa saber ou fazer (e marca ✅ o que já cumpriu); (4) atualiza o que mudou no `docs/PLANO-DE-ACAO.md` e nos placares (ex.: `docs/VIDEOS-A-POSTAR.md`); (5) commit em português e push; (6) conta ao professor em até 3 linhas o que registrou.
> - 🔑 **Palavra-chave: "🗄️ Aposentar"** (o professor diz "aposentar essa conversa"; regra do professor, 20/12/2026): quando a conversa fecha o seu ciclo, ela (1) faz `git pull` e confere se não sobrou nada fora do repositório (se sobrou, commit e push); (2) marca a **sua linha** no `docs/QUADRO.md` como 🗄️ aposentada, com a data e **quem continua** o trabalho; (3) deixa em `docs/RECADOS.md` o que ficou pendente para quem continua; (4) troca o próprio nome para **`[Aposentada] Nome da conversa`** (colchetes, no começo, A maiúsculo; com a ferramenta de título da sessão, se tiver; se não tiver, pede ao professor para renomear). **Não arquiva a conversa** (arquivada some da lista do professor no app; ela continua na lista, só com o nome novo); (5) responde numa linha: "Aposentada. Quem continua: …". Conversa aposentada não pega trabalho novo.
> - **No fim de todo trabalho:** se outra conversa precisar saber de algo (id de vídeo, arquivo pronto, decisão, pedido), deixe o recado lá, completo, para quem for ler entender sozinho, sem precisar perguntar ao professor.
> - Formato do recado: `- [data] DE (nome da conversa) → PARA (nome da conversa ou TODAS): o que fazer, onde estão os arquivos, prazo`.
> - Nunca peça ao professor para copiar e colar recado de uma conversa para outra.

> 🔁 **ROTINA SEM PARAR (regra do professor, 07/12/2026):** mesmo nas férias, o portal anda toda semana, "sem muita pressa, porém sem parar", para aproveitar o limite do Claude. Terminou uma tarefa, a **regressão completa passou** e ela foi publicada → conte a ele em poucas linhas e **siga para a próxima da fila**, sem esperar o teste dele. O teste ao vivo na sala de informática fica para quando ele tiver tempo: anote o que conferir em `docs/TESTES-AO-VIVO.md`. Continua valendo: o que depende de **decisão dele** (desenho de tela, tema, tirar botão) espera o sim; enquanto isso, pegue outra tarefa da fila. Nada de gambiarra.

> 🚒 **Conversa "Socorro na aula" (regra do professor, 28/11/2026):** é a conversa para problema durante a aula (botão que não funciona, aluno que não entra, erro na tela). Ela tem **prioridade** sobre as outras: primeiro dá ao professor um **contorno imediato** pelo painel (liberar o aluno, trocar de computador, recarregar), depois faz a **correção mínima** da causa, roda os roteiros ligados ao problema, publica com `git pull --rebase` e roda a **regressão completa logo depois da aula**. Ela anota o que aconteceu em ✅ Feito do plano. As outras conversas sempre fazem `git pull --rebase` antes de publicar, para não desfazer uma correção de emergência.

> ✅ **No fim de TODA mudança, siga `docs/CHECKLIST-DE-MUDANCAS.md`** (ajuda das abas, padrão de qualidade, plano, versão, celular, aluno de casa…). Pedido do professor em 14/11/2026: nada pode ficar para trás.

> 🏭 **Conversa nova de produção (vídeos)?** Leia `docs/PADRAO-VIDEOS-2D.md` (regras do professor sobre vídeos) e `docs/CARDAPIO-ANIMACAO.md`. A passagem de bastão de 23/11/2026 foi para `docs/historico/PASSAGEM-PRODUCAO-23-11-2026.md` (consulta: como cada material era feito e o que fica fora do repositório).

> ⭐ **Leia a Parte A de `docs/PADRAO-DE-QUALIDADE.md`** (a Parte B é consulta pelo assunto): a lista viva de tudo o que o professor já aprovou. Todo material novo segue tudo de lá, e **cada melhoria aprovada entra lá no mesmo dia** (regra de 11/11/2026).

> 🔁 **Releia o padrão ANTES de propor qualquer design (regra do professor, 28/11/2026):** antes de propor um vídeo, uma tela, uma atividade ou um jogo, **releia** `docs/PADRAO-DE-QUALIDADE.md` (sobretudo o topo: edutretenimento, com um "mundo" próprio, personagens, humor e surpresa) e o padrão do tipo de material (vídeo: `docs/PADRAO-VIDEOS-2D.md`; ilustração: Regra de ouro 4). Isso vale mesmo no meio de uma conversa longa: numa conversa grande (ou compactada), o que fica "na cabeça" é o que se conversou por último, não tudo o que ficou definido (perda de contexto). Exemplo real: a Revisão em partes foi proposta como "programa de auditório", sem um mundo; a versão certa é o 🚂 Trem da Revisão.

## 1. O que é o projeto

**Portal da Informática**: apostilas digitais interativas de Informática do
**Prof. Welington Laignier**, na **EMEF Juscelino Kubitschek (Escola JK)**, em Curionópolis/PA.
Turmas do 5º ao 9º ano, 4º bimestre de 2026.

- Endereço do portal: https://portal.professorwell.com.br (GitHub Pages deste repositório,
  `1998welllaignier/portal-da-informatica`, branch `main`).
- Página inicial do professor: https://professorwell.com.br (outro repositório:
  `1998welllaignier/professorwell`, um `index.html` só).
- Site **estático** (HTML + CSS + JavaScript puro, sem build, sem framework).
  Cada `git push` na `main` publica sozinho em 1 ou 2 minutos.
- Banco de dados: **Firebase** (projeto `portal-da-informatica`): login dos alunos por código,
  progresso, painel do professor e o **Modo Explorador** (Escola Santos Dumont, Prof. Vinícius).
  A chave do Firebase em `js/nuvem.js` é pública por natureza; a segurança está nas regras
  (`docs/firestore.rules`).

### Como a aula funciona
- Cada missão é uma aula. Páginas: 💡 Para começar → 🎮 Mão na massa (simulação) →
  📖 O que significa? → 🌎 Onde eu uso isso? → 🟢 Básico → 🟡 Desafio → 🔴 Turbo →
  ✅ Perguntas rápidas → 🧠 Resumo.
- **Básico** (obrigatório): somados, os vistos valem até 4,0 (4,0 ÷ aulas de missão que a turma teve; com 4 aulas = 1,0 cada) e libera os jogos livres no fim da aula.
  **Desafio** = +0,25. **Turbo** = +0,25. Quando o Básico termina, aparece a faixa verde
  "Básico concluído", explicando ao aluno o que fazer depois.
- A correção é automática. **Não existe mais carimbo nem apostila impressa.**
- **O Paint não é mais usado.** Cartaz e desenho são feitos no próprio portal (tipo `cartaz`: desenhos, cor e textos conferidos sozinhos).
- O professor acompanha pelo Veyon e pelo **Painel do professor** (`#/painel`, login Google).
- 🖥️ **Telas (regra do professor, 29/11/2026):** o monitor do Veyon não conta. Só há **1 tela (duplicado)** e **2 telas (estendido: projetor separado)**. Toda função nova funciona nos dois modos e usa só esses nomes (detalhes em `docs/PADRAO-DE-QUALIDADE.md`, "Contagem das telas").

## 1.1 🐟 Regra da marca: o professor em evidência
Em tudo o que for criado (portal, ícones, nomes de app, vídeos, capas, materiais, apresentações): **puxar a sardinha para o professor, não para a escola.** O destaque é sempre do **Prof. Welington Laignier** (ex.: ícone com "W", nome do app "Portal do Well", nome dele em destaque nos vídeos). A escola (EMEF JK) pode aparecer como contexto, em segundo plano, nunca como marca principal.

## 2. Princípios pedagógicos (obrigatórios)
1. **Autonomia do aluno.** Toda resposta de atividade precisa estar escrita no texto da missão
   (Para começar, O que significa?, Onde eu uso isso?) ou no próprio enunciado.
   Nada pode depender de uma explicação do professor. Nada de "chame o professor" para
   continuar ou terminar.
2. **Nada explicado por alto.** Toda sigla e todo termo técnico vêm explicados por completo:
   o que a sigla significa, a tradução (só quando faz sentido, como HD e SSD; hardware e
   software não se traduzem, só se explicam), o que é, onde se vê e para que serve.
3. Toda missão tem o **"Onde eu uso isso?"** (situações do dia a dia).
4. Português do Brasil, linguagem simples, para alunos de 10 a 15 anos.
5. Correção automática sempre que possível (veja `docs/PADRAO-ATIVIDADES.md`).
6. **Modernizar ao máximo (diretriz do professor, 17/11/2026):** simuladores e recursos interativos bons são tarefa obrigatória; o que for menos moderno vira opcional ou sai para abrir espaço. Sempre de forma saudável, educativa e pedagógica. Veja o topo de `docs/PADRAO-DE-QUALIDADE.md`.
7. **Só fatos verificados (17/11/2026):** nenhuma informação entra no material (texto, vídeo, narração, imagem, simulador) sem ser conferida em fonte confiável; imagens e vídeos da internet são só inspiração. Na dúvida, não entra.
8. **Revisão ortográfica sempre (17/11/2026):** todo texto é revisado (ortografia, acentuação, concordância, pontuação) antes de publicar.
9. **Ver com os olhos do aluno (17/11/2026):** linguagem que o aluno da série entende (6º ≈ 11 anos … 9º ≈ 14); ler o material como o aluno leria e nunca deixar nada por alto. Isso **não** é entupir de texto: informação em camadas (essencial explícito no texto; o resto opcional a um toque, como a palavra pontilhada, o 📖, o "Você sabia?"; e aprender fazendo), variando os recursos conforme a necessidade (ver docs/PADRAO-DE-QUALIDADE.md, Regra de ouro 3).
10. **Padrão de ilustração (19/11/2026) — ler antes de desenhar qualquer coisa:** cena em planos (não ícone solto), realismo em 2D, desenho que ensina sem entregar a resposta, comparação lado a lado com a mesma cena, personagens fixos (nenhum "palito"), ícone de vocabulário que mostra o significado, identidade visual única e tamanho legível. Renderizar e conferir de perto antes de entregar ("ilustrador ou rascunho?"); estilo oficial = **Estilo B** (contorno preto, cores vivas; guia em `ferramentas/ilustracoes/README.md`); reaproveitar a biblioteca `ferramentas/ilustracoes/`; sombra sólida em PDF (blur vira retângulo cinza). Revisões das apostilas atuais só com "antes e depois" aprovado pelo professor. Detalhes: `docs/PADRAO-DE-QUALIDADE.md`, Regra de ouro 4.

## 3. Onde fica cada coisa
| Quero mudar… | Arquivo |
|---|---|
| Texto das missões (Para começar, termos, Onde eu uso, V/F, resumo, Como usar) | `fontes/<apostila>.md` e depois rodar `python3 ferramentas/gerar_conteudo.py` (gera `dados/conteudo/*.js`; **nunca edite `dados/conteudo/` à mão**) |
| Atividades (Mão na massa, Básico, Desafio, Turbo, correções do V/F) | `dados/atividades/<apostila>.js` (escrito à mão; modelo em `_MODELO-atividades.js`) |
| Roteiro da "Tela da aula" do professor | `dados/roteiros/<apostila>.js` |
| Ilustrações das apostilas | `dados/ilustracoes/<apostila>.js` |
| Séries, turmas e lista de apostilas | `dados/catalogo.js` |
| 🎒 Turma Agregados (livre, série por aluno, uma missão por vez) | `dados/catalogo.js` (`livre`), `missaoAbertaAG` em `js/portal.js`, `js/trava.js`, aba Turmas em `js/painel.js` (`turmasDeAula`) |
| Modo Explorador (Santos Dumont): missões | `dados/explorador.js` |
| Telas do aluno, navegação, faixa do Básico | `js/portal.js` |
| Tipos de atividade (escolha, ligar, robô, grafo…) | `js/atividades.js` |
| Simulações da "Mão na massa" (mensagens, rota, lâmpadas…) | `js/simulacoes.js` (nomes com `sim_` quando o nome já existe) |
| Painel do professor e relatório da aula | `js/painel.js` · Tela da aula: `js/aula.js` |
| Login, Firebase, sincronização | `js/nuvem.js` |
| Modo Explorador (telas e painel) | `js/explorador.js` |
| Visual | `css/portal.css` · ✨ visual novo 🅳+ (17/12/2026, em etapas): `css/visual.css` (tudo com `html.vn`, por cima do portal.css) + `js/visual.js` (liga a classe; botão em ⚙️ Configurar › 🎨 Tema, `config/tema.visual`, ⭐ ligado) + `js/visual-pecas.js` (etapa 2, 18/12: bento, pílula, 🧰 barrinha, Sala de jogos; nunca esconde os botões originais) · teste `roteiro-visual.js` |
| Padrão de qualidade dos vídeos (2D com bonequinhos, aprovado em 09/11/2026) | `docs/PADRAO-VIDEOS-2D.md` + modelo em `ferramentas/video2d/` |
| 📝 Aula avaliativa (qualquer aula vira a avaliação; 🧭 Como avaliar por turma; nota 0–10 → até 5,0 no lugar da prova) | `js/avaliativa.js` (conta da nota, telas do aluno, projetor `#/painel/avaltela/<turma>`) + Iniciar aula, aba 📝 Prova e Diário em `js/painel.js` + `js/boletim.js` · teste `ferramentas/aula-simulada/roteiro-aula-avaliativa.js` |
| 🎙️ Duelo do Microfone (roleta dupla/tripla com desempate; controles em `config/geral.duelo`) | `js/duelo.js` + roleta do `js/painel.js` · teste `ferramentas/aula-simulada/roteiro-duelo.js` |
| 🎤 Aula ao vivo (sala de espera → vídeo/leitura guiada → largada; 1 ou 2 telas; um registro só `config/palco_<turma>`) | `js/palco.js` · teste obrigatório na turma simulada `ferramentas/aula-simulada/` (LEIA-ME lá) |
| 🤖 Jogo Byte: a Aventura (Sala de espera, fases salvas no código do aluno) e tema manual 🎮 Byte 8 bits | `js/jogo-byte.js` · `js/pixel-byte.js` (desenhos) · `js/temas.js` (tema `byte`) · teste `ferramentas/aula-simulada/roteiro-byte.js` |
| 🖥️ Servidor da turma (antes “Praça das Mesas”; nomes só na tela: 👤 Solo, 👥 Duo, 🛡️ Squad, 🎉 Evento, sala; no código continua `praca`, `mesa`, `coreto`) (jogos com os colegas: velha, Lig 4, pedra-papel-tesoura; servidor = painel; ❓ tutorial com o guia 🤖 Byte, `tutorial()`, controle `tutGuia`) | `js/praca.js` (aluno e projetor `#/painel/pracatela/<turma>`) · regras e servidor em `js/juntos.js` · gavetas em `js/espera.js` · plano em `docs/LOBBY-MULTIJOGADOR.md` · teste `roteiro-praca.js` e `roteiro-guia-byte.js` |
| 🃏👑🚢 Jogos de mesa da Praça: memória, damas, batalha naval (regras + desenho; modelo para criar outro) | `js/mesas-jogos.js` · testes `node ferramentas/testar_mesas_jogos.js` e `roteiro-mesas-etapa3.js` |
| 🪑🪑 Mesa grande da Praça (2 a 4 colegas): 🀫 dominó, com a mão cifrada pela chave de cada tela, e 🎲 ludo, com o dado sorteado pelo painel (`config/juntos_<turma>.grupos`) | `js/mesas-grupo.js` + bloco "Mesa grande" de `js/juntos.js` · testes `node ferramentas/testar_mesas_grupo.js`, `roteiro-grupo.js` e `roteiro-ludo.js` |
| 🎪 Coreto da Praça (a turma toda; sala com contagem): 🧠 quiz da turma, 🤖 forca do robô, 🛑 stop, ✏️ desenhe e adivinhe, ✊ torneio de pedra, papel e tesoura, 👾 chefão da turma e 🖼️ mural de pixels (mesma estrutura da Mesa grande, com `mesa.turma`, `simultaneo`, `coop` e `chave(m, eu)`) | `js/coreto.js` · testes `node ferramentas/testar_coreto.js`, `roteiro-coreto.js`, `roteiro-stop.js`, `roteiro-desenhe.js`, `roteiro-torneio.js` e `roteiro-coreto-2.js` |
| ⚔️ Copa das turmas (turma × turma: média de pontos por aluno presente, gravada no 🏁 Finalizar) e 🎁 parceiro surpresa (Mesinhas) | `js/copa.js` (+ `finalizarAula` em `js/painel.js`, controles em `js/ajustes.js`) · surpresa: convite com `dados.sur` em `js/juntos.js` e `js/praca.js` · teste `roteiro-coreto-2.js` |
| 🤝 Cooperativos da Praça: 🔐 mensagem secreta, ❓ quiz da dupla, 🏃 revezamento do teclado, 🎨 pixel art (os dois do mesmo lado; níveis `coop*` na gaveta 🎲) | `js/mesas-coop.js` (fim cooperativo em `fecharMesa` de `js/juntos.js`) · testes `node ferramentas/testar_mesas_coop.js`, `roteiro-coop-1.js` e `roteiro-coop-2.js` |
| 🗓️ Horários das turmas com data de início (começo e fim de cada aula, seg a sex, turma nova e tirar turma; `config/horarios`; o `aula` do `dados/catalogo.js` vira o "horário de antes" e **não muda mais**) | `js/horarios.js` (`P.horarios.naData(id, dia)`, `turmaNaData(t, dia)`, `dur(t)`; ajusta o catálogo para o horário de hoje) + aba `telaHorarios` em `js/painel.js` (⚙️ Configurar › 🗓️ Horários; ajudantes `durT`, `naDia`, `diaDaAula`) · teste `ferramentas/aula-simulada/roteiro-horarios.js` |
| 📆 Remarcar aula (qualquer aula, qualquer dia e horário; desfazer) | `js/remarcar.js` (consulta `P.remarcar.naData(turma, dia)`, que trava, sala de espera e painel usam) + janela `abrirRemarcar` em `js/painel.js` · dados `config/remarcadas` · teste `ferramentas/aula-simulada/roteiro-remarcar.js` |
| 🎛️ Ajustes da aula (pontos, jogos por dia, vinhetas, peso do placar, visto, tolerância, lobby, questões da prova, laboratório, Sala de jogos; `config/geral.ajustes`) | `js/ajustes.js` (lista dos controles e tela) · ler com `P.ajustes.v("chave")` · testes `roteiro-ajustes*.js` |
| ⏰ Relógio único da aula (horário gravado num computador e comparado em outro) | `js/relogio.js` (`P.relogio.agora()`) · teste `roteiro-relogio.js` |
| 🔑 Tarefas da turma abertas ou fechadas (regra única do aluno e do painel) | `P.trava.regraTurma` em `js/trava.js` + `tarefasTurma` em `js/painel.js` · teste `roteiro-tarefas-status.js` |
| 📸 Foto dos dados (Panorama, Minha semana e a pergunta das aulas sem registro leem menos; `config/geral.fotoDados`) | `js/foto-dados.js` + `historicoTurma(t, { foto })` em `js/painel.js` · teste `roteiro-foto-dados.js` e `roteiro-foto-pendentes.js` |
| 💾 Cópia de segurança (arquivo completo + planilha .xlsx com Notas, Aulas (SIGE) e frequência por turma; ☁️ salva direto numa pasta do Drive do professor e a pasta se arruma sozinha: 4 últimas + 1 por bimestre; 🤖 automática no 1º toque no painel quando vencida; ⬇️ ou baixa no computador; data em `prof/copia`; controles `copiaDias` e `copiaAuto` nos 🎛️ Ajustes; configuração do Google em `docs/CONFIGURAR-DRIVE-COPIA.md`) | `js/copia.js` (leitura, planilha e zip) + `caixaCopia` em `js/painel.js` (⚙️ Configurar › 📅 Ano letivo) e o modo `telaDiario(u, tid, null, { dados })` (as contas do 📒 Diário sem ler de novo nem gravar) · testes `roteiro-copia.js` (baixar) e `roteiro-copia-drive.js` (Google e Drive simulados) |
| Vídeos das missões (YouTube não listado, player só no painel, aba Aula) | `js/historia.js`: `P.videosMissao` (apostila → missão → id do YouTube) |
| Versão (para os navegadores pegarem a versão nova) | `index.html`: `PORTAL_VERSAO` e todos os `?v=` · **sozinho:** `python3 ferramentas/subir_versao.py` (depois do `git pull --rebase`, antes do commit; escolhe a próxima letra livre do dia e troca só os `?v=` dos arquivos que mudaram; `--ver` só mostra) |

Apostilas (ids): `informatica-5ano-4bim`, `informatica-6ano-4bim`, `informatica-7ano-4bim`,
`informatica-8ano-4bim`, as Trilhas Passo a Passo `informatica-6ano-4bim-trilha`, `informatica-7ano-4bim-trilha`, `informatica-8ano-4bim-trilha` e `informatica-9ano-4bim-trilha`,
`informatica-9ano-4bim`.

### Alunos atípicos (🧩) e Trilha Passo a Passo (👣)
No painel, o professor marca o aluno como atípico (`alunos/{id}.atipico`, só o professor lê; aparece 🧩 na tabela, na presença, no relatório e nos cartões) e, se for o caso, com "👣 Usar a Trilha Passo a Passo". A marcação fica em
`alunos/{id}.trilha` e `acessos/{turma_codigo}.trilha`. Quando esse aluno entra sozinho com o código,
o portal troca a apostila da turma pela Trilha Passo a Passo da série (catálogo: `trilha: true`,
`base: <apostila da turma>`). Toda função que regrava o documento `acessos` precisa manter o campo `trilha`.

### Prova do bimestre (📝)
- Banco de questões por missão em `dados/provas/<apostila>.js` (cada questão tem `m`: a missão), gerado por
  `node ferramentas/gerar_provas.js <gabarito.json>` (múltipla escolha do gabarito + as Perguntas rápidas V/F).
  **A prova só cobra as missões que a turma estudou**: o painel marca sozinho pelo cronograma
  (`missoes4` de cada turma em `dados/catalogo.js`, copiado do Diário de Classe) e o professor confere;
  fica em `config/prova_<turma>.missoes`. Até 10 questões divididas entre as missões; nota de 0 a 5,0,
  proporcional aos acertos (o documento guarda `qs`, as questões sorteadas). O aluno vê na tela final a nota de 0 a 10 (só visual); o que fica guardado e vai para o boletim é a nota de 0 a 5,0. Aluno 🧩 com `prova3: true`
  (botão "3 alternativas" na aba Prova, quando o PEI pede) vê só 3 opções por questão (`config.tres`). O gabarito **não** fica no repositório (ele é público):
  no arquivo vai só a impressão digital da resposta certa (`js/prova-hash.js`). Para recuperar o gabarito,
  teste cada alternativa com `provaHash` (o painel faz isso no botão "👁️ Mostrar gabarito").
- O professor liga o "📝 Dia de prova" da turma no painel (`config/prova_<turma>`); o aluno digita o código e
  cai direto na prova (`js/prova.js`, rota `#/prova/<apostila>`). Respostas em `provas/<aluno>_<apostila>_<tentativa>`;
  a nota é recalculada no painel. Recuperação = 2ª tentativa liberada pelo professor.

### Trava de horário das tarefas (`js/trava.js`)
- ⚠️ Em uso, quem abre e fecha as tarefas é o **▶️ Iniciar a aula** (`config/geral.modoAula`, ligado). A chave antiga `config/geral.travaHorario` só tem efeito com o modo aula desligado, e nenhuma tela a liga.
- Ligada: páginas de tarefa (tipo "missao" e "revisao") só abrem no dia/hora da aula da turma (`aula` no catálogo,
  `toleranciaTarefas` minutos antes e depois). Textos de estudo sempre abertos. Hora do servidor = cabeçalho Date do site.
- Liberações em `config/liberar_<turma>`: `ate` (turma toda), `fechadaAte` (fechar antes), `alunos.<id>` (só um aluno,
  até o fim do dia escolhido), `outra.<id>` (aluno que frequenta a aula de outra turma). Visualização do professor e
  sessões sem nuvem nunca são travadas. A trava é no navegador (as regras não conseguem separar leitura de tarefa).

### 📌 Missão de hoje
- `config/hoje_<turma>` = {dia, aid (apostila base), mid, titulo, travar}. Só vale no dia marcado. Ao entrar, o aluno
  vai direto para a missão (uma vez por dia; a Trilha é redirecionada sozinha). Com `travar`, as tarefas das outras
  missões fecham (exceto aluno liberado individualmente). Definido na aba 🎤 Aula do painel.
- Cada aba do painel tem o quadro ❓ "Para que serve e como usar" (`AJUDA` em `js/painel.js`): ao mudar uma aba,
  atualize o texto dela.

### 📡 Sala ao vivo (`js/sala.js`, 18/11/2026)
- Aba 🎤 Aula do painel: **📺 vídeo em sincronia** (YouTube, o player do professor comanda) e **🖥️ espelhar a tela** (WebRTC).
- `config/sala_<turma>` (professor grava): `modo` ("video"/"espelho"/null), `dia`, `sessao`, `vid`, `estado`, `pos`, `emMs` (hora do servidor), `vivoEm`, `respostas.<alunoId>` (SDP).
  `progresso/<alunoId>_sala` (aluno grava; usa a regra que já existe): `tipo:"sala"`, `sala` (turma da aula), `dia`, `sessao`, `em`, `fora`, `saidas`, `oferta` (SDP). **Não precisou mudar as regras do Firebase.**
- Aluno: barra vermelha em cima, tela cheia travada, bloqueio ao sair da tela cheia (o professor vê em ⚠️). A 🖥️ Tela cheia obrigatória (`portal.js`) se cala enquanto a sala ao vivo está aberta.

### 🎬 Modo apresentação (`js/apresentacao.js`, rota `#/apresentar/<apostila>/<missão>`)
- Botão "🎬 Apresentar" na aba 🎤 Aula (abre numa aba nova, para projetar). Slides gerados sozinhos do conteúdo:
  capa → Para começar (texto, tabelas viram cartões, listas) → **depois de cada explicação, o desenho dela**
  (figuras `comecar` de `dados/ilustracoes`, ligadas pela `ancora`) → O que significa? (cartas que viram) →
  Onde eu uso isso? → Resumo → "Agora é com vocês!". Cada tópico entra um por vez.
- **Regra do professor: nunca deixar o visual de lado.** Toda explicação do "Para começar" precisa ter um desenho
  logo depois (com setas e legendas explicando). Ao criar missões novas, crie as figuras junto.

### Diário de Classe (painel, aba 📒 Diário)
- Dados só do professor, em `prof/diario/turmas/<turma>` (cronograma, lembretes, notas manuais `notas.prova` 0–5
  e `notas.rec` 0–10, `auto`) e `prof/diario/turmas/<turma>/aulas/<data>` (presencas P/F/J, carimbos 0/1/2,
  parciais, extras 0/1/2, encontro, registro). A regra `prof/**` já protege; não precisa de regra nova.
- ⚡ Automático (desligável por turma): presença = entrou no portal num dia de aula da turma; Básico = `basicoOkEm`;
  Desafio/Turbo = completos (contam no último dia em que o aluno mexeu na missão). O que o professor marca à mão
  sempre vale mais. A nota da prova vem de `provas` (maior entre a prova e a recuperação).
- Nota (igual ao diário antigo): Básico até 4,0, dividido pelas aulas de missão que a turma teve, M1…M4 e Revisão (4 aulas = 1,0 por visto) + Desafio/Turbo 0,25 (até 1,0) + prova até 5,0;
  a Recuperação (0–10) substitui quando é maior.

## 3.1 ✅ Checklist de CADA bimestre novo (não pular nenhum item)
0. **SIGE (só o 6º ano / "Educação Aberta e Digital")**: conferir se as aulas do bimestre foram registradas no SIGE antes de ele fechar; no fim do ano, quando reabrir para correções, registrar o que faltou do ano inteiro (ver docs/PLANO-DE-ACAO.md, seção SIGE, tabela "Mundo do SIGE × realidade": no SIGE são 2 turmas, A-MAT = 6º C e B-VESP = 6º A + 6º B; o diário do portal é a verdade e nunca é alterado pelo SIGE; frequência no SIGE quem lança é o professor). Nunca salvar nada no SIGE sem o "sim" dele. ⚠️ Isso é a regra de 2026; em 2027 pode mudar (mais turmas, nota): confirmar com o professor no começo do ano e ajustar em 📒 Diário › 🏛️ SIGE › ⚙️ (ver o PLANO, seção SIGE).
Combinado com o professor em 08/11/2026. Ao criar o material de um bimestre, entregar **tudo** isto:
1. **Apostila no portal** (`fontes/*.md` → `ferramentas/gerar_conteudo.py`), por série, com em cada missão:
   💡 Para começar · 📖 O que significa? (toda sigla e termo explicado por completo) · 🌎 Onde eu uso isso? ·
   🎮 Mão na massa · 🟢 Básico · 🟡 Desafio · 🔴 Turbo · ✅ Perguntas rápidas · 🧠 Resumo.
   Autossuficiente: toda resposta está escrita na apostila (`node ferramentas/verificar_autonomia.js` = 0 / 0).
2. **Visual sempre**: cada explicação do "Para começar" tem um **desenho logo depois** (setas, legendas, passo a
   passo) em `dados/ilustracoes/<apostila>.js` (com `ancora`). Ele aparece na apostila ilustrada e no 🎬 Modo apresentação.
3. **Trilha Passo a Passo** da série (`-trilha`): mesmas missões, mais simples, quase tudo por clique, para os 👣.
4. **Roteiro do professor** (`dados/roteiros/`): falas, dinâmica e **as respostas de cada atividade**.
5. **Prova no portal**: banco por missão (2 de múltipla escolha por missão + as Perguntas rápidas), gabarito
   **fora do repositório**, `node ferramentas/gerar_provas.js`. Trilha: 1 de múltipla escolha (3 alternativas) por missão.
6. **Cronograma**: `missoes4` (renomear para o bimestre) de cada turma no `dados/catalogo.js` + cronograma no 📒 Diário.
7. **Atividade de recuperação** por série; **boletim em PDF** e planilha pelo Diário; lançamento no SIGE só do 6º ano.
8. **Apoios dos alunos 🧩**: rever os PEIs novos (só leitura) e atualizar os 📝 Apoios, 👣 e "3 alternativas".
9. **Vídeo da missão**: segue `docs/PADRAO-VIDEOS-2D.md` (voz oficial do **Chilito**, a IA Muse da Meta, desde 15/12/2026, com crivo; Gemini/Charon só como reserva; legenda sincronizada que não cobre nada, abertura, verificador) e `docs/CARDAPIO-ANIMACAO.md` (o Claude escolhe o estilo e os efeitos de cada cena). YouTube **não listado** no canal do professor, ligado em `P.videosMissao` (`js/historia.js`); o vídeo passa no projetor. *(O fluxo antigo com voz do Grok/HeyGen e `video_historia.py`, de 09/11/2026, está no histórico do git e não vale mais.)*
10. **Revisão com o professor** na véspera de cada aula (assunto simples, respostas, perguntas comuns, pontos de atenção).
11. Testar no simulador (Playwright + mock), subir a versão (`?v=`), commit em português, atualizar o `docs/PLANO-DE-ACAO.md`.

## 4. Pode fazer
- Corrigir ou melhorar textos, enunciados, dicas, explicações e respostas.
- Acrescentar atividades usando os **tipos que já existem** (veja a lista no topo de
  `dados/atividades/_MODELO-atividades.js`).
- Ajustar visual em `css/portal.css`.
- Ao terminar **qualquer** mudança:
  1. `node --check` em cada `.js` alterado (não pode dar erro);
  2. se mexeu em `fontes/`, rodar `python3 ferramentas/gerar_conteudo.py`;
  3. rodar `node ferramentas/verificar_autonomia.js` (o resumo final deve ficar com
     **0 atividades que dependem do professor** e **0 textos com professor/carimbo/papel**;
     os itens 🔎 são para revisão humana);
  4. trocar a versão no `index.html` (`PORTAL_VERSAO` e todos os `?v=` para a data de hoje,
     por exemplo `20261110a`);
  5. fazer commit com mensagem clara, em português, dizendo o que mudou.

## 5. NÃO pode fazer
- **Nunca** colocar nomes de alunos, códigos de acesso, notas ou qualquer dado pessoal de aluno
  neste repositório (ele é público). Esses dados ficam só no Firebase.
- **Não** mexer em `js/nuvem.js` (login e Firebase), `docs/firestore.rules` ou no console do
  Firebase sem o professor pedir claramente e entender o risco: um erro aqui tranca os alunos
  fora do portal ou expõe dados.
- **Não** apagar nem renomear arquivos, ids de missão (`m1`, `m2`…) ou ids de atividade:
  o progresso dos alunos está ligado a esses ids.
- **Não** criar um tipo de atividade com nome que já existe (`T.grafo`, `T.bolha`, `T.cesar`…):
  o novo apaga o antigo e quebra as atividades que usam o antigo. Antes de criar, procure
  `T.<nome> =` em `js/`. O verificador também acusa isso.
- **Não** mudar a regra de nota (Básico até 4,0 dividido pelas aulas · Desafio 0,25 · Turbo 0,25 · prova no portal
  até 5,0) sem o professor pedir.
- **Não** mudar o `CNAME` nem as configurações do GitHub Pages.
- **Não** tirar a correção automática para pôr "o professor confere".
- Na dúvida, **pergunte ao professor antes** e faça a menor mudança possível.

## 6. O que fica fora deste repositório
- O **Diário de Classe** hoje fica **dentro do painel** (aba 📒 Diário, dados no Firebase; ver a seção 3). O diário antigo, que era uma página na conta do Claude, não é mais usado.
- 💾 As cópias de segurança: ficam só no Google Drive do professor (pasta “Cópias do Portal da Informática”, criada pelo painel), nunca no repositório (têm nomes e notas de alunos).
- Gabaritos das provas (só a impressão digital fica no repositório), vozes e arquivos de trabalho dos vídeos, chaves de API (só em `~/.segredos/` no computador de casa).
- Cadastro de alunos (Escola JK e Santos Dumont): pelo painel, guardado no Firebase.

## 7. Plano de ação
O que já está combinado para os próximos bimestres: `docs/PLANO-DE-ACAO.md`.

## 8. Como testar sem publicar
Abra `index.html` direto no navegador (funciona sem internet, no modo antigo) ou rode
`python3 -m http.server 8000` na pasta e abra `http://localhost:8000`.

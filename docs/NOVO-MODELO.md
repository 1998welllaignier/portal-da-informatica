# 🌀 Novo modelo das apostilas — "nenhuma aula é uma ilha" (currículo em espiral)

Planta aprovada pelo professor Welington em **20/11/2026**. Piloto: **6º ano · 1º bimestre de 2027** (`modelo: "espiral"` no `dados/catalogo.js`).
Aprovado: desde 22/11/2026 o ano de 2027 inteiro está neste modelo (e as missões do 4º bimestre de 2026 que ainda não tinham sido dadas).

## Por que mudar (avaliação sincera de 20/11/2026)
O modelo de 10 etapas não é falho no desenho, mas falha na **dosagem**: comprido demais para a aula real (1h15), começa lendo em vez de pensando,
cobra mais reconhecer do que fazer, e cada missão é uma ilha (nada volta depois). Cuidado do professor: não deixar o aluno rápido sem o que fazer
→ princípio **piso baixo, teto alto**.

## As 6 etapas da missão
| # | Etapa | O que é | Conta para |
|---|---|---|---|
| 1 | 🔁 **Lembra?** (🔍 *O que você já sabe?* na 1ª missão) | 2 perguntas da missão anterior + 1 de uma mais antiga, geradas sozinhas do V/F e do "O que significa?" (prática de recuperação + repetição espaçada). A 1ª missão do ano usa `lembra` escrito à mão. | XP (50) e a fila |
| 2 | 💡 **Para começar** com ❓ **gancho** | Um probleminha antes do texto (`gancho` na atividade), depois o texto curto | leitura |
| 3 | 🎮 **Mão na massa** | O simulador (com a demonstração obrigatória na 1ª vez) | XP e Básico |
| 4 | 🎯 **Missão**: 🟢 Básico → 🟡 Desafio → 🔴 Turbo → ♾️ **Laboratório sem fim** | Os níveis de sempre; Desafio, Turbo e Laboratório aparecem como sub-itens. O Laboratório gera perguntas sem fim desta missão e das anteriores (+10 XP por acerto, até +150; recorde de sequência). | nota e XP |
| 5 | 🛠️ **Onde eu uso isso?** prático | Situações do dia a dia para APLICAR o assunto (`aplicar` na atividade) + o "toque no que você já viveu" (opcional) | XP (60) |
| 6 | 🏁 **Fechamento** | Perguntas rápidas **misturadas** (desta missão + 2 de missões passadas, prática intercalada), resumo para completar e 🙂 **autoavaliação de carinhas** (vai para o professor e para o relatório da família) | XP (60) |

Fora da fila, sempre abertos: 📖 **O que significa? + 🃏 Álbum de figurinhas** (consulta; ganhar as figurinhas de uma missão = +50 XP) e 📋 **Resumo do que fiz**.

## Em todas as tarefas
- 💬 **Correção que explica** (feedback elaborativo): ao errar, o botão "📖 Ver onde isso está explicado" abre o pedaço do Para começar (da missão de onde a pergunta veio) que mais tem a ver com a pergunta.

## 👣 Trilha Passo a Passo no modelo em espiral (DUA, aprovado em 20/11/2026)
Piloto também na Trilha do 6º · 1º bim 2027. Mesma sequência sempre (rotina previsível, com o quadro "A aula de hoje, nesta ordem"):
🔁 Lembra? com **1 pergunta** (da aula anterior) · ❓ gancho · 🎮 Mão na massa · 🟢 Básico · ♾️ Laboratório **calmo** (opcional, sem recorde nem sequência) ·
🛠️ Onde eu uso prático com **2 situações** · 🏁 Fechamento com **só 1** pergunta de missão passada e 🙂 **carinhas simples** (sem a lista do "o que ficou difícil") ·
📖 álbum (ligar com 3 por rodada). Sem Desafio/Turbo. Gancho e "Onde eu uso" ficam escritos no próprio arquivo de atividades da Trilha.

## 🎯 O que é cada nível (decidido em 20/11/2026: "sugira o que for melhor educacionalmente, eu aceito")
| Nível | Papel | Exemplo |
|---|---|---|
| 🟢 **Básico** | Lembrar e entender, com apoio (robô, demonstração). Todos fazem. | ligar a tecla ao que ela faz |
| 🟡 **Desafio** | O **mesmo assunto numa situação nova**, sem passo a passo (aplicar e analisar; *transferência próxima*) | "qual ação do mouse resolve esta situação?" |
| 🔴 **Turbo** | **Juntar o assunto de hoje com missões passadas** para resolver um problema maior (avaliar e criar; *transferência distante* + prática intercalada 🔁) | "peça, programa ou arquivo?" (Missões 2, 3 e 4) |
Proporção-alvo: Desafio + Turbo com **pelo menos metade** das tarefas de Mão na massa + Básico (o verificador avisa quando não). Depois disso, liga o 🧭 caminho adaptativo.

## ↩️ Voltar atrás
Tudo fica no histórico (git). Ponto de volta do portal **antes** do piloto: commit `862e28f` (marca local `antes-do-modelo-espiral`).
Dá para voltar tudo, só uma parte (um arquivo, uma função) ou desligar o piloto apagando `modelo: "espiral"` no catálogo. O progresso dos alunos fica na nuvem e não é apagado por essas voltas.

## 🎮 Jogo antes do tradicional (20/11/2026)
A maior parte do tempo do aluno em simulador ou jogo; alternativas e V ou F só nas checagens rápidas. Gamificações continuam todas.
🎤 Show do Lembra? (tipo `show`) · 🏎️ corrida no Laboratório · 🛠️ "Onde eu uso isso?" como simulador de situação real (`sim_pc` em `aplicar`; feito na M1, falta M2–M8).

## Ainda para fazer / decidir
- 🧭 **Caminho adaptativo**: os níveis do piloto já estão reequilibrados (20/11/2026); falta montar o teste curto do início.
- 👾 **Chefão do bimestre** no começo da Revisão (✅ feito em 21/11/2026): batalha com perguntas de todas as missões; ver PADRAO-DE-QUALIDADE.md.
- 🎮 **Projeto do ano** (6º: "Meu primeiro jogo") 100% dentro do portal + 🏛️ **Mostra virtual** (culminância digital) com galeria, votação e moderação do professor; ideia de uma "praça 2D" da turma. Roblox: só como extra, não como base.
- Gancho, Lembra? da 1ª missão e "Onde eu uso" prático escritos para as missões m2–m8.
- 🌀 **Ano todo (decisão do professor, 21/11/2026)**: ✅ Etapa 1 — 1º bimestre de 2027 do 7º, 8º e 9º + Trilhas (0 erros, 0 avisos). ✅ Etapa 2 — 2º bimestre de 2027, 6º ao 9º + Trilhas (0 erros, 0 avisos). ✅ Etapas 3 e 4 — 3º e 4º bimestres de 2027 (feitas; ano de 2027 completo). As apostilas de 2026 em uso agora ficam como estão.
- ✅ Verificador automático pronto (ferramentas/verificar_modelo.js). Em 20/11/2026: 378 missões, 0 erros, 25 avisos (todos de Desafio + Turbo curtos).

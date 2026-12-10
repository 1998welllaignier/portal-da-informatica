# Plano de ação — Portal da Informática

> **Como usar este arquivo (faxina de 08/12/2026):** aqui fica só o que **ainda vale**: a fila de pendências, o que espera o professor, as ideias e os planos de longo prazo.
> - O que **terminou** sai da fila e vai, em uma linha com data, para **✅ Feito** (no fim deste arquivo). Quando o ✅ Feito passar de ~30 linhas, mova as linhas antigas para `docs/historico/`.
> - **Quem está fazendo o quê agora** fica no `docs/QUADRO.md`; **pedidos entre conversas**, no `docs/RECADOS.md`; **regras aprovadas**, no `docs/PADRAO-DE-QUALIDADE.md`; **problemas do painel**, no `docs/PROBLEMAS-DO-PAINEL.md`.
> - Todo o plano antigo (07/11 a 07/12/2026), sem nenhuma linha cortada, está em `docs/historico/PLANO-ATE-07-12-2026.md`.

## 📋 LISTA ÚNICA DE PENDÊNCIAS (refeita em 08/12/2026) — LER PRIMEIRO
**Situação:** o professor **encerrou as aulas de Informática de 2026** (decisão dele, início de dezembro); ele segue trabalhando até o fim do calendário (Conselho de Classe 14/12, formatura do 9º 15/12). **Férias = organizar o portal e preparar 2027**, "sem muita pressa, porém sem parar" (🔁 rotina no topo do `AGENTS.md`). Como não há aula, **o que precisa de teste ao vivo vai para `docs/TESTES-AO-VIVO.md`** e é conferido no começo de 2027 (ou quando ele quiser).
**📥 Ideias novas** chegam primeiro na caixa de ideias (doc do Claude "📥 Caixa de ideias — Portal da Informática", https://claude.ai/artifact/8rnfEq4s8TyrSrFecoFcHc). Ao trazer uma ideia para cá, marque lá "✅ levada para o plano em [data]".

### 🚀 MUTIRÃO 2027 (08/12/2026; trilha B, materiais, aprovada e em andamento)
Pedido dele: tirar do papel as funções do portal e o material de 2027, usando bem o limite semanal do Claude. **Não é para terminar tudo até quinta, 10/12** (ele renovou por mais um mês): é adiantar o máximo **e sempre sobrar limite para as demandas da escola** (formatura do 9º, avaliações e o que surgir na semana), que passam na frente. Por isso: blocos pequenos, cada um publicado e anotado, para poder parar a qualquer hora.

**📊 Retrato medido no repositório em 08/12 (não estimado):**
| O quê | Pronto | Falta |
|---|---|---|
| Apostilas interativas 2027 (4 séries × 4 bimestres) | 128 de 128 missões, com 👣 Trilha, prova, recuperação e roteiro; `verificar_modelo.js`: 0 erro | revisão do professor; ✅ as 53 respostas do `verificar_autonomia.js` resolvidas em 10/12 (2027 = 0) |
| BNCC Computação | as 42 habilidades do 6º ao 9º têm missão; 128 de 128 missões com código no roteiro; ✅ **as 6 lacunas fechadas em 09/12** (6º b2 M5, 6º b4 M5, 8º b3 M2, 9º b3 M3 e M4, 9º b4 M3: apostila, trilha, atividades, roteiro e figurinhas) | ✅ código × texto oficial conferido nas 128 missões (08/12); ✅ provas com 2 questões do pedaço novo em cada uma das 6 missões (09/12) |
| 🎬 Vídeos das missões | 5 no ar (6º 1º bim M1–M3; 7º 1º bim M1–M2) | 123. Há pasta com falas e cenas para 77 missões (1º e 2º bim inteiros e 13 do 3º), quase todas anteriores ao padrão de 30/11; 51 não têm nada |
| 🎨 Cenas de abertura | 42 | 85 (+ 1 que fica só com a foto real); pausadas pelo professor |
| 📘 Guia do professor 2027 | nenhum encontrado no repositório | 16 (um por série e bimestre) |

Voz: 72 min gerados custaram US$ 2,32 (`vozes/custos.csv`); 123 vídeos de ~3,5 min dariam perto de US$ 14. O gargalo é desenhar, montar e conferir, não a voz.

**🛤️ Três trilhas em paralelo, sem dividir arquivos:**
- **A · 🎬 Vídeos (🏭 Produção 2.0, computador de casa):** os 27 que faltam do 1º bimestre, na ordem da aula. Roteiros em lote → vozes em lote → montagem um a um com o verificador. Medir tempo e limite do primeiro antes de seguir.
- **B · 📚 Materiais (nuvem):** por bimestre, do 1º ao 4º: ~~código × texto oficial da BNCC~~ ✅ 08/12, ~~53 respostas~~ ✅ 10/12, **português (próximo)**, fatos; depois os 16 guias. Gabarito de prova nunca vai para o repositório público. ✅ **Fontes e `dados/conteudo` iguais nas 114 apostilas desde 09/12/2026** (as 27 correções feitas à mão foram levadas para as `fontes/`): `gerar_conteudo.py` pode rodar sem medo. Corrija sempre na fonte e gere.
- **C · 🛠️ Portal (nuvem):** a 🛠️ Fila do portal, do item 3 em diante. Uma conversa só mexe no código.

### ⏳ Esperando o professor (decisões; nada disso anda sem o sim dele)
1. 🎬 **6º 2027 M2 refeito em animação de código:** comparar o antes × depois (Downloads › "VER 03-12 - Antes x Depois COMPLETO 6o ano M2") e dizer se troca (aí a 🎨 Estudo de Animação sobe no YouTube e liga no portal).
2. 🖥️ **Monte o PC** (jogo cooperativo da Praça, branch `jogo-monte-o-pc-claude`): ver os prints e decidir quando fazer o teste ao vivo.
3. 🗺️ **P31** (telas dos alunos travaram ~15h10–15h28 em 04/12): confirmar o que viu. **P2:** os agregados entraram pelo 🎒 do painel ou sozinhos?
4. 📚 **Revisão do material de 2027** (1º ao 4º bimestre, 4 séries, 128 missões) — por bimestre, começando pelo 1º. Junto: qual editor de vídeo os PCs vão ter (7º, 4º bim, M4).
5. 🔐 **Login dos alunos:** escolher o jeito (código OU data de nascimento; ver a seção 🔐 Login abaixo).
6. 🎚️ **Ritmo do aluno × ritmo do professor:** as 3 decisões da proposta (seção 5, abaixo).
7. 🎮 **Lobby:** o "pacote do lobby" (interações, jogos, categorias) e a proposta do ⌨️ treino de digitação (seção 🎮 abaixo).
9. 👀 **Ver depois (pedido de 10/12):** os prints do 🌟 Modo Helena do 9º de 2027 e das 6 missões da BNCC; a lista está em `docs/TESTES-AO-VIVO.md`, junto com os testes ao vivo.
8. 🔒 Contas: ativar a verificação em duas etapas da conta Google do portal; configurar junto o alerta de uso do Firebase.

### 🛠️ Fila do portal (o Claude faz nesta ordem; cada item nasce com controle no painel e passa pela regressão completa)
1. ✅ 🎛️ Controles fixos no código → gavetas no painel: **os 13 feitos em 08/12** (`docs/VARREDURA-CONTROLES.md`).
2. ✅ 🗺️ Problemas abertos do painel: P14, P15, P18 e P24 fechados em 08/12 (`docs/PROBLEMAS-DO-PAINEL.md`). P2 e P31 só andam com a resposta do professor (item 3 de ⏳ Esperando). P40 fechado em 08/12. **Próximo: o item 3.**
3. 🎮 **Lobby, Etapas 3 a 5:** ✅ memória, damas e batalha naval (08/12) · ✅ os 🤝 cooperativos de dupla: mensagem secreta, quiz da dupla, revezamento e pixel art (09/12). ✅ Etapa 4, parte 1: 🪑🪑 Mesa grande + dominó (09/12, noite). ✅ 🎲 ludo e 🎪 Coreto com 🧠 quiz da turma, 🤖 forca do robô e 🛑 stop (10/12). ✅ ✏️ desenhe e adivinhe e ✊ torneio no Coreto (10/12, tarde). **Próximo:** 👾 chefão, 🖼️ mural, ⚔️ turma × turma e 🎁 parceiro surpresa (desenho de cada um para o professor aprovar antes). O histórico de pódios e vezes no 1º lugar já é gravado no 🏁 Finalizar desde a Etapa 1 (29/11).
4. 🔐 **Segurança** (seção 6 abaixo): limite de tentativas no login, cópia de segurança semanal, carregar mais rápido na sala, ~~script que sobe as versões `?v=` sozinho~~ ✅ 10/12 (`ferramentas/subir_versao.py`). O login novo entra depois da decisão do item 5 acima.
5. 🗓️ **Editor de horários** em ⚙️ Configurar (os horários de 2027 mudam).
6. ⌨️ Treino de digitação · 🃏 cartas colecionáveis · 🟨🟥 Árbitro · 🎮 Byte com a cara da JK (esperar as fotos).
7. 🌟 Modo Helena: ✅ cartas do 9º de 2027 nos 4 bimestres (09/12); falta ele aprovar as telas e os prints · 🎬 faixa "onde estou" na leitura guiada normal · 🎒 Agregados (3 decisões) · 🎨 cores novas do portal · 📋 aba "Plano" no painel (mostrar esta lista no celular).

### 🎬 Fila de materiais e vídeos
1. 🎙️ **Vídeos do 1º bimestre de 2027:** vozes e montagem, em lotes (lembretes: 18/01/2027 leva 1, 01/03/2027 leva 2; tabela na seção 🗓️ Material de 2027). Antes de cada vídeo: `docs/PADRAO-VIDEOS-2D.md` + `docs/CARDAPIO-ANIMACAO.md` (o Claude escolhe os efeitos; o professor não escolhe cena a cena).
2. ⚔️ Vídeo do duelo das redes (8º, 2027): espera a revisão do professor.
3. 🎨 Cenas de abertura de 2027 (conversa 🎨 Ilustrações): **pausadas** por decisão do professor (30/11); retomar com calma (`ferramentas/ilustracoes_2027/CENAS-2027-PLANO.md`).
4. Os vídeos de 2027 sem estourar o limite (preocupação do professor, 30/11): biblioteca de personagens e cenários por apostila; produção em lotes (roteiros → vozes → montagem); roteiro aprovado já com a lista de conferência; medir o tempo do próximo vídeo e mostrar a ele; vídeo grande sempre em conversa nova.

## 💡 IDEIAS PARA O FUTURO (desenhar e aprovar antes de construir)
- **🏙️ Cidade digital em mundo aberto (04/12/2026):** pixel art isométrica; os lugares da cidade guardam as missões. Inspiração: o jogo dos alunos sobre Canaã dos Carajás. Junto: um **simulador de montar a rede** (roteador, switch, cabos e Wi-Fi) para o 8º e o 9º. Detalhes e teste em `ferramentas/estudo-animacao/LEIA-ME.md`.
- **🧊 3D para avaliar em 2027:** three.js e Blender com o Claude (consomem mais recurso; avaliar antes). Notas em `ferramentas/estudo-animacao/LEIA-ME.md`.
- **Guardado para um dia:** a história "aventura" do 6º da aula de IA (vídeo em `ferramentas/video2d/especial-ia-6ano-guardado-aventura`; apostila em `ferramentas/aula_especial/ia-6ano-guardado-aventura`).
- **📋 Aba "Plano" no painel do professor:** mostrar esta lista (pendências, feito e ideias) para ele acompanhar pelo celular (também na fila, item 7).

## 🏛️ SIGE (sistema da prefeitura) — regras que continuam valendo
- Oficialmente ele tem a disciplina **"Educação Aberta e Digital"** (2026: turmas A-MAT 58 alunos e B-VESP 65 alunos; 2025: "Geração Digital" A e B). **Essas turmas não aceitam nota** ("tipo de aprovação não é por notas"): o que o SIGE cobra é **registro de aulas/conteúdos** e frequência (e talvez conceito/parecer: a confirmar).
- 2025: 120/120 aulas registradas em cada turma (confirmar com ele quem registrou). 2026: 0/120 → o SIGE mostra aviso "Falta registrar aulas"; só o 4º bimestre está aberto (1º–3º fechados).
- **No fim do ano o SIGE reabre para correções** → ficar atento à liberação e, quando abrir, registrar **o ano inteiro de 2026** (aulas, conteúdos, frequência e o que mais for exigido). O Claude prepara tudo a partir do diário do portal e só salva turma por turma com o "sim" dele.
- **🌍 Mundo do SIGE × 🏫 realidade (NÃO CONFUNDIR):**
  | | 🌍 No SIGE | 🏫 Na realidade (portal e diário) |
  |---|---|---|
  | Turmas | 2: **Educação Aberta e Digital A-MAT** (60 alunos) e **B-VESP** (65) | 3: **6º A, 6º B e 6º C**, cada uma 1 aula por semana no contraturno |
  | Quem está em cada uma | A-MAT = **todo o 6º C** (33) + 27 alunos que não estão em nenhuma turma do 6º no portal (confirmar com a secretaria) · B-VESP = **6º A + 6º B** (61 de 66; 5 do portal não aparecem no SIGE) | 6º A (33), 6º B (33), 6º C (33) |
  | Aulas | 120 previstas por turma no ano (≈ 3 por semana); **sem horário cadastrado** (qualquer dia letivo aceita registro) | 1 aula por semana por turma |
  | Avaliação | **Sem nota e sem conceito** (só aulas/conteúdos e frequência) | Nota 0–10 no boletim do portal (Básico + Desafio/Turbo + prova) |
  | Frequência | Só abre depois que a aula é registrada; **quem lança é o professor** | A frequência real fica no diário do portal e nunca é alterada pelo que for lançado no SIGE |
  - Regra: o **portal/diário é a verdade da sala**; o SIGE é preenchido à parte, no formato dele. Nada lançado no SIGE muda o diário do portal.
- **Combinado (09/11):** o Claude ajuda em todas as etapas do SIGE (registro das aulas realmente dadas, conteúdos reais das missões, conferência), **menos a frequência: essa é o professor quem lança**.
- Daqui para frente: registrar no SIGE **dentro de cada bimestre** (de preferência toda sexta), para não acumular.
- Análise de 09/11 (só leitura): 2019–2024 sem turmas no nome dele. Conceitos/parecer: a turma não tem componente configurado (nada a lançar). Frequência só existe depois que a aula é registrada (2026: "não existem registros de aulas"). 2025: aulas registradas 2 vezes por semana com conteúdos genéricos por bimestre (ex.: "Uso de ferramentas de criação e colaboração", "Análise de informações e fontes confiáveis", "Direitos autorais e produção de conteúdo", "Início e desenvolvimento dos projetos") e todos os alunos presentes (nenhuma falta lançada).
- Pendente no SIGE: "Avaliação de servidores" liberada (ele avalia a si mesmo e um colega sorteado).

## 3. Cada bimestre seguinte (cerca de 2 semanas antes)
- [ ] Professor passa os assuntos (ou o Claude propõe pela BNCC) e as datas.
- [ ] Um texto-base por série gera:
  - portal (missões com Mão na massa, Básico, Desafio, Turbo, correção automática; rodar `ferramentas/verificar_autonomia.js`);
  - apostila **impressa** ilustrada em PDF, só para alunos que estudam em casa (carimbo só existe no papel);
  - guia do professor, roteiro da aula, prova no portal e atividade de recuperação.
- [ ] Abrir o bimestre no diário com o cronograma de cada turma.
- Durante o bimestre: presença, vistos e boletim automáticos; o professor confere o painel, faz o registro da aula e pede o vídeo da missão na semana da aula.

## 🚀 Modernização contínua (diretriz de 17/11/2026)
- ✅ **18/11:** 📐 Telas sempre visíveis (rolagem única, botões no rodapé fixo, trilha que cabe na tela, plaquinha do tema sem cobrir conteúdo); varredura `ferramentas/telas/auditar_telas.js` com 0 problemas. **Falta:** conferir no painel (quadro 📡) a resolução real dos PCs da sala, depois da próxima aula.
- 🔜 **Fila:** ✏️ pincel sobre a apostila + ⬜ quadro branco (todas as sugestões aceitas; barra embaixo, movível) → depois conversar sobre ritmo do aluno × ritmo do professor (inspirado no Wayground).
- ✅ **18/11:** 📡 Sala ao vivo (vídeo em sincronia + espelhar a tela, `js/sala.js`). **Falta:** teste real na sala de informática (rede das baias, tela cheia nos Windows 10/11, espelho com 19 alunos).
- Em cada missão (2026 e 2027), trocar o que for menos moderno por simuladores e recursos interativos, que passam a ser obrigatórios. Primeiro caso: 7º M1 (🔌 simulador do cabo de rede).
- Ao revisar cada bimestre, fazer a análise "o que é menos moderno aqui?" e propor as trocas ao professor.

## 🗓️ Material de 2027 (conversa de 14/11/2026, noite)
- [x] Chave seletora de bimestre no painel (⚙️ Configurações › Ano letivo e aulas): feita em 14/11.
- [x] Separar Diário, Boletim e Prova por bimestre (feito em 15/11/2026): cada bimestre usa só as aulas com data dentro dele (`catalogo.periodos[].inicio/fim`), o seu cronograma (`cronogramaPor`), as suas notas (`notasPor`), o progresso e as provas das apostilas dele e a sua configuração de prova (`config/prova_<turma>_<bimestre>`; o 4º de 2026 continua em `prova_<turma>`). ⚠️ Acertar as datas de 2027 quando sair o Calendário Escolar da SEMED.
- [x] **Decidido (14/11/2026):** por bimestre e por série, **6 missões fixas + 2 extras (reserva) + 🔁 Revisão**, depois prova e 2ª chamada/recuperação. Extras não usadas passam para o bimestre seguinte (são independentes), servem para reposição/🏠 em casa e para quem termina rápido. Ano: 24 fixas + 8 extras + 4 revisões por série.
- [x] **Decidido (14/11/2026):** adiantar agora o conteúdo (enquanto o plano Max está ativo, até 08/12). O calendário da SEMED de 2027 **não** é necessário para produzir: só entra depois, em `calendarioRede`, para as datas, o dia da prova e a ordem automática no Panorama.
- [x] Proposta v2 enviada (14/11/2026): Claude Doc "Informática 2027: assuntos por bimestre (v2)" (https://claude.ai/artifact/D12v1z76r3XbEide8BFbyp), com 6 fixas (F1–F6) + 2 extras (E1–E2) + 🔁 Revisão por bimestre, 128 missões com código BNCC.
- [x] **Assuntos da v2 aprovados (14/11/2026, 21h).** Produção começa pelo 1º bimestre das quatro séries.
- [x] **Vídeos de 2027 em 2 levas por bimestre (aprovado em 14/11/2026)**, com lembrete por notificação do Claude (tarefas agendadas, 19h10). Datas estimadas; quando o calendário da SEMED sair, ajustar as tarefas:
  | Data | Lembrete |
  |---|---|
  | 11/01/2027 | Preparar o ano: calendário SEMED, horários e alunos de 2027, PEIs novos, editor de blocos, Diário por bimestre |
  | 18/01/2027 | 🎬 1º bim · leva 1 (F1–F3, 12 vídeos) |
  | 01/02/2027 | Virar o portal: Começar novo ano, bimestre em uso 2027-1, importar alunos, cronograma |
  | 01/03/2027 | 🎬 1º bim · leva 2 (F4–F6 + E1–E2, 20 vídeos) |
  | 05/04/2027 | 🎬 2º bim · leva 1 + fim do 1º bim (prova, recuperação, boletim, SIGE do 6º) |
  | 24/05/2027 | 🎬 2º bim · leva 2 + conferir editor de blocos |
  | 05/07/2027 | 🎬 3º bim · leva 1 + fim do 2º bim |
  | 23/08/2027 | 🎬 3º bim · leva 2 |
  | 13/09/2027 | 🎬 4º bim · leva 1 + fim do 3º bim (formatura do 9º) |
  | 01/11/2027 | 🎬 4º bim · leva 2 + prazos do fim do ano |
- [ ] **Produção do 1º bimestre de 2027:**
  - [x] 6º ano (14/11): apostila (`informatica-6ano-2027-1bim`, período 2027-1), atividades M1–M8 + 🔁 Revisão (autonomia 0/0, fracos 0), explicações do professor, roteiro e banco da prova. Falta: ilustrações (desenhos do Para começar), 👣 Trilha e atividade de recuperação.
  - [x] 7º ano (14/11): apostila (`informatica-7ano-2027-1bim`), 8 missões de programação em blocos + 🔁 Revisão (37 atividades de blocos testadas: o programa inicial falha e a solução passa), explicações, roteiro e prova. Faltam: desenhos, 👣 Trilha e recuperação.
  - [x] 8º ano (14/11): apostila (`informatica-8ano-2027-1bim`): listas, inserir/remover/contar, busca sequencial, busca binária, bolha, recursão + extras seleção e fractais; atividades (blocos testados), explicações, roteiro e prova.
  - [x] 9º ano (14/11): apostila (`informatica-9ano-2027-1bim`): grafos, árvores, árvores de decisão, programar com grafos e árvores, autômatos, eventos + extras semáforo e mapa da escola; atividades (blocos com eventos testados), explicações, roteiro e prova.
  - **Material principal do 1º bimestre de 2027 pronto nas 4 séries (14/11/2026).**
  - [x] Depois das 4 séries: desenhos coloridos e pedagógicos, 👣 Trilhas e recuperações (rodada única).
    - [x] Desenhos do 6º ano (20 figuras, 14/11) · [x] 7º (15 figuras) · [x] 8º (15 figuras) · [x] 9º (13 figuras) · [x] Trilhas · [x] Recuperações
    - [x] 👣 Trilhas Passo a Passo das 4 séries (14 e 15/11): `informatica-{6,7,8,9}ano-2027-1bim-trilha` (M1–M8 + Revisão, 4 passos por missão, 3 V/F, roteiro, prova com 3 alternativas, explicações e os desenhos da turma reaproveitados por `ferramentas/ilustracoes_2027/trilha.py`). Autonomia 0/0/0 e fracos 0 nas quatro.
    - [x] 📝 Atividade de recuperação (15/11, escolha do professor: missão no portal + nota automática): missão `rc` em cada apostila e trilha, liberada por aluno no painel (📝 Prova › coluna Atividade de recuperação), só com as missões marcadas, sem dica nem resolução, nota 0 a 10 que entra sozinha (⚡) no 🧮 Boletim; nota digitada pelo professor vale no lugar. Perguntas em `ferramentas/recuperacao_2027/`.
  - [x] 🆕 .jxl (JPEG XL) na M4 do 6º ano, mantendo o .jpg (15/11).
  - [x] ⭐ Aula especial “Meu papel de parede” para o 6º ao 9º ano com o simulador do Windows 10/11 (15/11). Vídeo no ar (`Owm5cWrejQU`).
  - [ ] Próximo: revisão geral do 1º bimestre de 2027 com o professor; depois o 2º bimestre de 2027.
- [x] **Produção do 2º bimestre de 2027** (19/11/2026, noite, com autorização para publicar direto): 6º (Algoritmos) e 7º (Grafos e estruturas) antes; 8º (Internet por dentro) e 9º (Segurança) nesta noite. Cada um com apostila, 👣 Trilha, atividades M1–M8 + 🔁 Revisão + 📝 recuperação, explicações do professor, roteiro, prova e desenhos. Autonomia 0, auditoria 0, smoke test sem erros.
- [x] **Produção do 3º bimestre de 2027** (19/11/2026, noite): 6º (Programação em blocos: 45 atividades de blocos testadas com `ferramentas/testar_blocos.js`), 7º (Rede segura), 8º (Redes sociais; ♻️ M4 = M4 do 8º de 2026) e 9º (Tecnologia e sociedade; ♻️ M5 = M4 do 9º de 2026). Mesmo pacote completo. Fatos novos conferidos na web: Lei 14.811/2024 (cyberbullying é crime), ECA Digital (Lei 15.211/2025, em vigor desde 17/03/2026), resolução do TSE sobre deepfake.
  - [ ] Revisar com o professor (assuntos do plano v2; nenhum dado real de alunos; exemplos de Curionópolis só gerais, sem números da cidade).
  - [ ] Cenas com gente (IA) e fotos reais (Wikimedia/CC) onde couber, como o cabo submarino do 8º 2º bim M3.
- [x] **Produção do 4º bimestre de 2027** (19/11/2026, noite): 9º (Autoria e verdade; bimestre curto por causa da formatura), 8º (Privacidade: dados pessoais, dados sensíveis e LGPD, contas, configurações, projeto guia de privacidade, localização, golpes com dados vazados), 7º (Criar e cuidar: descarte e logística reversa, metais do celular, produto digital roteiro → gravar → documentar → mostra, pixels e amostras, HTML) e 6º (Rede, arquivos e planeta: pacotes, caminho dos pacotes, ♻️ M3 = M4 do 6º de 2026 com o simulador, metadados, obsolescência, lixo eletrônico, ética no grupo, backup). Mesmo pacote completo nas 4 séries; autonomia 0, auditoria 0, smoke test sem erros. Fatos novos conferidos: Global E-waste Monitor 2024 (62 milhões de toneladas em 2022, menos de um quarto reciclado), Lei 12.305/2010 e Decreto 10.240/2020 (logística reversa), cabo EllaLink (Fortaleza–Portugal, 2021).
  - **Com isso, o material dos 4 bimestres de 2027 está pronto nas 4 séries (128 missões).**
  - [ ] Revisar com o professor (mesmos cuidados do 3º bimestre). Atenção: o 7º 4º bim pede um editor de vídeo instalado nos computadores (M4) — conferir qual temos.
  - [x] 📷 1ª foto real (20/11/2026): cabo submarino chegando à praia (Ilhas Crozet; CTBTO · Wikimedia Commons · CC BY 2.0), com etiquetas por código, no 8º 2º bim M3 e no 6º 4º bim M2 (`img/fotos/`, `cenas.foto_cabo_submarino`). Mais 8 fotos aprovadas e colocadas no mesmo dia (`ferramentas/ilustracoes_2027/fotos_reais.py`): data center e fibra óptica (8º 2º bim M3; fibra também no 6º 4º bim M2), HD aberto (6º 4º bim M3), lixo eletrônico (6º 4º bim M6 e 7º 4º bim M1), celular desmontado (7º 4º bim M2), gabinete aberto (6º 1º bim M3), Amazônia vista do satélite da NASA (9º 3º bim M6) e linha braille (9º 3º bim M7, que ganhou a linha braille na tabela de recursos). Logotipos borrados; crédito e licença em cada foto.
- [x] **Editor de programação em blocos** pronto (14/11/2026): atividade `blocos` (js/blocos.js + lib/blockly). Conferir no computador da sala (Chrome/Edge) no 1º teste real. (o 7º ano usa no 1º bimestre; o 6º no 3º).
- [ ] Depois de aprovado: material completo por bimestre, na ordem (1º bimestre primeiro). A 🔁 Revisão já nasce junto com cada bimestre (blocos por missão; o portal mostra só as missões dadas). Vídeos: perto da época, ou adiantados aos poucos para não estourar o limite semanal.

## 4. Início de 2027
- [ ] Turmas novas, listas de alunos e códigos de acesso.
- [ ] Novo quadro de horários.
- [ ] Avaliar código de acesso único na escola (5 ou 6 números), para o aluno entrar só com o código, sem escolher série e turma. Em 08/11 o professor preferiu manter como está (série → turma → código), porque hoje o código só vale dentro da turma.
- [ ] Kit de diagnóstico do 6º ano.
- [ ] O 4º bimestre de 2026 fica guardado como arquivo.

## 5. 💡 Ideia para amadurecer com calma: o portal na rede municipal (09/11/2026)
Sem pressa: primeiro testar até tudo funcionar bem na EMEF JK. Esta seção é só para a ideia não se perder.
- **Sonho:** apresentar o portal à SEMED; cada professor de Informática de cada escola teria o seu painel, usando os materiais criados pelo Prof. Welington.
- **Técnica (viável):** multiescola/multiprofessor, painel de gestão para a SEMED, LGPD (termo de uso, política de privacidade, responsável pelos dados), custo baixo de servidor.
- **Atenção:** servidor do próprio município não pode vender para ele (Lei 14.133/2021, art. 9º, § 1º). Software feito "em razão do cargo" pode ser do empregador (Lei 9.609/98) → proteger a autoria.
- **Caminhos:** (1) na rede de Curionópolis, como projeto/programa (reconhecimento: função ou coordenação), não como venda; (2) venda/licença para outros municípios, por empresa (conferir o estatuto dos servidores); (3) registrar o software no INPI em nome dele e guardar provas de que foi feito com equipamento e tempo próprios.
- **✅ DECIDIDO (09/11): registrar o software no INPI o quanto antes, com a ajuda do Claude.** Passos: (a) separar a prova de autoria: histórico do GitHub (commits com datas), e-mails, equipamento próprio; (b) gerar o resumo hash (SHA-512) do código-fonte, porque o INPI recebe só o hash, não o código; (c) ele mesmo cria o login no e-INPI e paga a GRU (código 730, registro de programa de computador; desconto para pessoa física); (d) preencher o pedido (título, data de criação, linguagem, campo de aplicação, autor e titular = Welington); (e) guardar o certificado. O Claude prepara os dados e o arquivo; o login, o pagamento e o envio são dele.
- **Antes de proposta formal:** consulta com advogado de direito administrativo.
- **Enquanto isso:** juntar resultados reais (frequência, notas, alunos fazendo sozinhos), que são o argumento da apresentação.

### 🎚️ Proposta (19/11/2026, para conversar): ritmo do aluno × ritmo do professor
**Como é no Wayground (antigo Quizizz):** no modo **conduzido pelo professor** (*teacher-led*), toda a turma vê a mesma questão ao mesmo tempo e só avança quando o professor manda. Nos modos **no ritmo do aluno** (*student-paced*: clássico, por equipes, prova, “Mastery Peak”), cada um avança sozinho, e o professor acompanha o progresso ao vivo.
**Como ficaria no portal** (aproveitando a 📡 Sala ao vivo, que já sincroniza a turma pelo `config/sala_<turma>`):
1. No painel, aba 🎤 Aula, um seletor por turma: **🏃 Ritmo do aluno** (como hoje) ou **👨‍🏫 Ritmo do professor**. A escolha fica guardada por turma, porque algumas turmas trabalham melhor num, outras no outro.
2. No ritmo do professor, o aluno vê **só a atividade atual** da missão; quem termina vê “✅ Pronto! Aguarde o professor” (com a próxima bloqueada).
3. O professor vê “**18 de 25 já responderam · 15 acertaram**” e o botão **▶ Próxima atividade**. Opcional: mostrar no projetor o gráfico de acertos antes de avançar (bom para corrigir junto).
4. Quem faltou ou entrou atrasado cai direto na atividade atual; o que ficou para trás abre no fim da aula (ou em casa), para ninguém perder o Básico.
5. Desafio e Turbo continuam no ritmo do aluno (são para quem terminou).
**Decidir com o professor:** (a) vale para a missão inteira ou só para o Básico? (b) mostrar o gráfico de acertos para a turma ou só para ele? (c) o placar/pódio conta pontos por rapidez nesse modo ou não?

## 6. 🔐 Proteção, leituras do Firebase e cópia de segurança (anotado em 22/11/2026, à noite, a pedido do professor)
Situação medida no console (15 a 22/11/2026): **105 mil leituras na semana**; nos dias de aula, entre **21 mil e 30 mil por dia** (pico na segunda, 17/11), para um limite gratuito de **50 mil por dia** (uns 60% no pior dia). Gravações: 3,8 mil na semana (limite de 20 mil por dia). Nada urgente, mas a folga é menor do que parecia.

Fazer (em ordem):
1. ✅ (26/11/2026) **Fechar `#/ver` e `#/testar`** sem login do painel (hoje abrem qualquer apostila inteira). Fazer fora do horário de aula; o botão "👀 Abrir a apostila do aluno" do painel tem que continuar funcionando.
2. **Proteger o login por código** (4 números = 10 mil combinações): limitar tentativas (ex.: esperar 1 min depois de 5 erros) e talvez pedir a turma junto.
3. **Cópia de segurança semanal** do diário, das notas e das provas (planilha ou arquivo no Google Drive do professor).
4. ✅ (07/12/2026, versão 20261207d) **📸 Painel que lê menos** (Panorama e Minha semana com a foto dos dados; detalhes no histórico e no `docs/PADRAO-DE-QUALIDADE.md`).
5. **Alerta de uso** do Firebase (ex.: aviso se passar de 40 mil leituras num dia). Precisa de configuração na conta Google dele: fazer junto com ele.
6. Carregar mais rápido na sala (guardar os arquivos do portal no computador depois da primeira vez).
7. Registrar os códigos da BNCC nos roteiros de 2026 (como em 2027).
8. Mais cenas em rolagem só onde o movimento ensina (M2 do 6º 4º bim 2027 — caminho dos pacotes/DNS; busca e ordenação do 8º; lixo eletrônico).
9. Script para subir as versões (`?v=`) automaticamente a cada publicação.
10. Daqui a uma semana: conversar sobre o painel novo (o que ele usou e o que ficou esquecido).
- Pendência dele: ativar a verificação em duas etapas da conta Google do portal no computador de casa (pede o Firebase; dá para fazer por código SMS, sem Bluetooth).

## 🌟 Modo Helena na leitura guiada (conversa de 27/11/2026 — decidido em parte, falta aprovar as telas)
- **Tela em dupla com colega da apostila tradicional (proposta, aguardando ele):** o texto tradicional fica igual e entra o 🌟 Cartão da Helena (foto + palavra grande) abaixo de cada trecho.
- **Perguntas:** a pergunta equivalente dela é de figuras (2–3 opções, no nível dela). Em dupla, **primeiro a vez da Helena, depois a da dupla**, com a instrução: "<colega>, leia a pergunta para a <nome> e deixe que ela escolha a resposta." Desenho em 3 telas mandado a ele.
- **APROVADO — "Maestra da leitura":** quando a roleta cai num aluno do Modo Helena, aparecem os nomes de todos os que estão online na sala; ela toca em quem vai ler; a escolha aparece na tela de todos; ela ganha os mesmos pontos de quem lê; quem aceita e lê pela escolha dela também ganha pontos. Ela responde as perguntas normalmente, como todo mundo, em todos os trechos (não há pergunta extra só depois da vez dela). Vale automaticamente para todo aluno marcado no Modo Helena, com o nome de quem está logado.
- Oferecido: ler o PEI dela (só leitura) para ajustar a proposta.

## 🎬 Leitura guiada e sala de espera mais explícitas (ideia de 27/11/2026, para fazer depois, com aprovação)
- **"Onde estou e o que vem depois":** faixa clara e curta em cada momento. Ex.: Sala de espera — "Você está na sala de espera. Enquanto a turma entra, você pode: (opções). A qualquer momento o professor pode começar pelo vídeo da missão ou pela leitura guiada." Sem ficar cafona nem repetitivo. Ampliar a sala de espera aos poucos (sugestões bem-vindas).
- ✅ (27/11 e 07/12/2026) **Vinheta curta antes de cada etapa**: feita e trocada pelas vinhetas novas em 07/12 (`docs/PADRAO-DE-QUALIDADE.md`, 🎬📖 Vinhetinhas).
- ✅ (28/11/2026) **Slide de pergunta com cara própria** (cor e som próprios), feito junto com o 🚂 Trem da Revisão.

## 🔐 Login dos alunos: evitar que um entre no perfil do outro (anotado em 27/11/2026, para fazer depois, com aprovação)
- **O problema (contado pelo professor):** nesta semana um aluno muito desatento, sem má intenção, escolheu o código da colega que estava logo acima do nome dele e já ia clicando em "Sim" na pergunta "Fulaninho, é você?" sem ler. O professor viu na hora. Conclusão dele: só a pergunta "é você?" não basta para alguns alunos; é questão de tempo até alguém entrar no perfil do outro, às vezes por desatenção, às vezes de propósito.
- **Prioridade agora:** impedir a troca de perfil entre alunos na sala (desatenção e brincadeira). Segurança "de verdade" (ataque de fora, LGPD mais forte) fica para o futuro, se o portal crescer ou virar produto; hoje é ferramenta de trabalho dele, e as apostilas ainda estão em construção.
- **Próximo passo:** o Claude traz opções para ele escolher (ex.: confirmar com algo que só o aluno sabe ou reconhece, como o próprio avatar ou uma figura secreta; código maior ou pessoal; aviso ao professor quando um perfil entra em dois PCs), pensando nos alunos desatentos e no Modo Helena.
- **Ideias do professor (27/11/2026):** o código precisa ser pessoal e o aluno ter acesso sozinho, sem procurá-lo. Descartados: CPF (há alunos sem CPF e não decoram), nome de usuário escolhido pelo aluno (esquecem no dia seguinte → professor redefinindo senha o dia todo). Dúvida dele: data de nascimento, e se dois nascem no mesmo dia?
- **Sugestão do Claude (aguardando decisão):** A) nome + data de nascimento (dia/mês/ano em botões grandes; a data só confirma o nome escolhido, então coincidência de aniversário quase não importa; guardada embaralhada, nunca em arquivo público; tirada do SIGE uma vez) para todos; B) senha de figuras (3 figuras em ordem, "senha gráfica") só para quem o professor ligar, com botão "🔄 refazer figuras" no painel; extra: aviso no painel quando o mesmo aluno está aberto em dois PCs. O código de 4 dígitos sairia ou viraria reserva.
- **Ideia do professor (27/11/2026, noite):** juntar as duas formas — na entrada o aluno escolhe "código de 4 dígitos OU data de nascimento" (acaba a espera de quem não lembra o código); no cadastro do aluno ficam os dois, editáveis pelo professor. E um "captcha matemático" (continha simples digitada a cada login; a Helena tocaria numa figura, com alguém lendo). **Parecer do Claude:** as duas formas juntas = ótimo, não pesa nada; o captcha não resolve o problema (qualquer aluno resolve a continha, e ela não obriga a ler o nome) e atrasa a entrada da turma; no lugar dele, sugerido "toque no SEU avatar" (3 opções) como confirmação, que obriga a olhar e serve para a Helena. Aguardando decisão.

## 🎮 Sala de espera "mais trabalhada" = lobby de jogo (ideia do professor, 28/11/2026, para desenhar e aprovar)
- A skin (avatar) do aluno num **palquinho** (vitrine do personagem), com os pontos, recordes e conquistas, e as missões de que ele já participou (jornada).
- Dali ele vai para os 🎮 jogos de aquecimento, 👀 espia a missão do dia, 💡 "Você sabia?" etc. (hub).
- Próximo passo: o Claude desenha a tela (com o que já existe no portal: avatar, pontos de aquecimento, pódio, missões, vistos) e manda para ele aprovar antes de construir. **28/11 01h30: o primeiro desenho (Pixel Neon escuro) NÃO agradou ("não gostei do estilo"); o conteúdo continua. Trazer 2–3 estilos diferentes (desenho, estilo e cores) para ele escolher.**
- **Mais do professor (28/11, madrugada):** no lobby, um leve histórico: quantas vezes subiu no pódio, conquistas, missões feitas, presença ("não sei se é pertinente"). Ver o dele e também o da turma. E as **cartas colecionáveis** (com lendárias): definir o que dá cada carta.
- **Proposta do Claude (aguardando escolha):** presença como "sequência de aulas seguidas" + "aulas que veio", sem porcentagem (contraturno oscila; porcentagem baixa expõe e desanima); da turma só o positivo (recordes, pódio, conquistas coletivas), nunca quem está atrás. Cartas = álbum por conquista, nunca por sorteio; raridades comum/rara/épica/lendária ligadas a esforço e aprendizagem; cada carta ensina um fato verificado (peças do PC, pioneiros da computação etc.); "carta do professor" dada à mão (ajudou um colega, superação). Recursos extras: colegas chegando no lobby, desafio do dia (1 pergunta da missão passada), treino de digitação, álbum de cartas, acenos prontos (sem chat).

## 🟨🟥 "Árbitro" na Aula ao vivo (ideia do professor, 28/11/2026, para desenhar e aprovar)
- Cartão amarelo para o aluno que está dando trabalho (sai muito do lugar etc.); amarelos acumulados na mesma aula viram retirada automática (só volta na próxima aula); vermelho direto retira na hora (falta sem perdão). Quer que sirva de exemplo para a turma.
- Pontos levantados pelo Claude (a decidir): no futebol, 2 amarelos = vermelho; o aluno retirado vai para a coordenação (nunca sozinho/sem destino: é menor e está sob responsabilidade da escola); evitar exposição vexatória (ECA); registrar no diário e no relatório; sugerido também um 🟩 cartão verde (*fair play*) para o comportamento bom.
- **Decisões do professor (28/11, madrugada):** cartas colecionáveis entregues no painel do aluno com animação de jogo (a carta vem girando, com o brilho pixel atrás). Árbitro APROVADO para implementar: 🟩 verde (dá algo extra, ex.: pontos), **3 amarelos = vermelho** (o aluno é avisado no 1º: "1º de 3"; o aviso aparece na tela dele, na tela de TODOS os colegas e no projetor, com o nome — decisão do professor), 🟥 vermelho direto = vai para a coordenação; **o nome pode aparecer no projetor** ("Fulano pegou o 1º cartão amarelo de 3", "…pegou o cartão verde", "…o vermelho").
- **✅ 28/11 (manhã): escolheu a A1 "Arena Céu" (selos coloridos nos cartões) e CONSTRUÍDO** (js/espera.js + css/portal.css, teste ferramentas/aula-simulada/roteiro-lobby.js): avatar no pedestal com raios girando, respirando e piscando; nuvens andando; nome; botão laranja "🎨 Trocar meu visual" (+10, abre o editor completo de sempre); pontos da sala de espera em destaque, subindo do 0, com o aviso "quanto mais pontos aqui, mais chances de subir no pódio no fim da aula"; botões dizendo quanto valem (+5 por acerto, sem limite); jornada das missões (✔ com tarefa feita, "hoje" em amarelo); faixa da turma com quem já entrou (o painel publica 1º nome + avatar em config/espera_<turma>, porque o aluno não lê o progresso dos colegas), cada colega chegando com pulinho; na largada, o lobby "sai de campo" animado. Respeita "reduzir movimento".
  - **Ainda não aparecem (sem dados verdadeiros ainda):** pódios, vezes rei e conquistas (o portal não guarda esse histórico; precisa começar a gravar no fim de cada aula), Digitação, Desafio do dia e Álbum (só entram quando ficarem prontos, decisão do professor).
  - **Pedido do professor (28/11):** mais interações divertidas entre quem vai entrando, não só acenar. Ideias do Claude para escolher: figurinhas de reação prontas (sem texto livre), "toca aqui" (+1 para os dois), desafio relâmpago 1×1, dancinha/comemoração do avatar, meta coletiva da turma (barra + confete), animação de entrada em campo; com botão no painel para desligar as interações.
- **⛪ Padre nas profissões (28/11, pedido do professor; um aluno do 6º ano sonha ser padre):** 1º da lista, com batina preta até os pés, colarinho clerical, crucifixo dourado e Bíblia; batina e Bíblia também soltas no editor. Aprovado ("está perfeito") e publicado.
- **🏫 Aba nova na skin: "Personagens da Escola JK" (pedido em 28/11):** Prof. Welington (sai das profissões), diretora Geane, coordenadoras Marcileia e Célia, secretária Railena e Marckeily; mais personagens depois. Aguardando as fotos da equipe para desenhar parecido.
- **Pacote do lobby (aguardando o ok final):** 6 interações, 9 jogos de fazer juntos, 12 jogos de mesa/turma, categorias por número de jogadores (sozinho / dupla / grupo 2 a 4 / turma) com filtros rápidos-longos-contra-juntos, convite + fila de parceiro, tutorial pulável e tela cheia com Sair; meta da turma sugerida: 40/60/80 pontos por aluno (mínimo 120), ajustável no painel. Guia dos tutoriais: o professor não gostou dos desenhos em pixel dele (neon nem os 3 novos); proposta: Byte agora e ele depois, a partir da foto.
- **Treino de digitação no lobby (pedido do professor, 28/11):** valendo pontos, com recordes gravados, velocidade, sequência sem errar, níveis e joguinhos de letras. Proposta do Claude (aguardando escolha): medir PPM (palavras por minuto, 1 palavra = 5 toques, padrão internacional) e precisão (%); "combo" de toques seguidos sem erro; recordes pessoal e da turma gravados no portal; 5 níveis por fileiras do teclado (meio → cima → baixo → acentos/maiúsculas → frases da missão do dia); joguinhos: Chuva de Letras e Digite a palavra (já existem nos aquecimentos), corrida contra o "fantasma" do próprio recorde, nave das letras; SEM teto de pontos (decisão do professor em 28/11: com motivo para ganhar pontos o aluno fica no lugar; a largada fecha a sala de espera e os jogos só voltam depois da tarefa).
- **28/11 manhã:** dos 3 estilos novos (A Arena, B Quarto do jogador, C Perfil claro), o professor escolheu a **A) Arena** (colorido de jogo, contorno grosso, sombra dura) e pediu variações a partir dela. Observação dele: o portal hoje parece o estilo C, mas essa cor "só aconteceu", não foi intenção — **quer mudar as cores do portal quando possível** (anotar como projeto futuro: identidade visual do portal).

## ✅ FEITO (a partir de 08/12/2026; o que veio antes está em `docs/historico/PLANO-ATE-07-12-2026.md`)
- **08/12/2026 — 🧹 Faxina dos documentos de orientação** (🏭 Produção 2.0, pedido do professor): este plano refeito (só o que ainda vale; o antigo guardado inteiro em `docs/historico/`), "🚀 Comece por aqui", "onde anotar o quê", checklist de encerramento e regra das conversas em paralelo no `AGENTS.md`, sumário no topo do `docs/PADRAO-DE-QUALIDADE.md`.
- **08/12/2026 — 🎛️ Ajustes da aula** (20261208a): os 7 controles 🔴 da varredura em ⚙️ Configurar › 🎛️ Ajustes da aula, com o valor de sempre como padrão ⭐. Testes: `roteiro-ajustes.js`; `roteiro-dia-prova.js` com relógio fixo.
- **08/12/2026 — 🎛️ Os 6 controles que faltavam (🟠 e 🟡)** (20261208b): 🎮 lobby vivo (pontos, tempo do desafio, 🛡️ anti-bagunça), 🎲 anti-bagunça da Praça, 📝 questões da prova (congela no Ligar), ♾️ laboratório (ligado, pontos, pausa) e 🎮 Sala de jogos fora da aula. Testes: `roteiro-ajustes-lobby.js` e `roteiro-ajustes-prova.js`.
- **08/12/2026 — 🗺️ Problemas do painel: P14, P15, P18 e P24** (20261208c): ⏰ relógio único da aula (a causa do “0 entraram / ninguém online”), sinal 🔑 Tarefas no 📊 Status com a mesma regra do aluno, nomes da nota separados e “qual botão usar?” para aluno de fora. Testes: `roteiro-relogio.js` e `roteiro-tarefas-status.js`; `testar-tudo.sh` roda em duas filas (`PORTA`).
- **08/12/2026 — 🎲 Praça das Mesas, Etapa 3 (parte 1), e P40** (20261208d): 🃏 memória, 👑 damas e 🚢 batalha naval; mesas antigas cabendo no celular; tutorial de quem é chamado e ❓ Como joga consertados; aba Aula sem rolar para o lado em 360 px. Testes: `testar_mesas_jogos.js` e `roteiro-mesas-etapa3.js`.
- **09/12/2026 — 📐 BNCC 2027: as 6 lacunas fechadas** (20261209a, conversa 📐 BNCC 2027; o texto oficial de cada habilidade foi conferido antes): 6º b2 M5 (EF06CO05: **tipos de dado** e problema como ligação entrada → saída), 6º b4 M5 (EF06CO10: **caminho da produção**, da mina de cobre de Canaã dos Carajás e do cobalto do Congo ao descarte, e **sustentabilidade**), 8º b3 M2 (EF08CO11: **precisão, relevância, adequação, abrangência e viés** da fonte), 9º b3 M3 (EF09CO08: a desigualdade no **mundo**, com os números da UIT 2025, e **equidade, acesso e poder**), 9º b3 M4 (EF09CO07: impactos **socioeconômicos, socioambientais, culturais e políticos** e **propor alternativas** em 3 passos), 9º b4 M3 (EF09CO10: **cada formato, um cuidado**, o **propósito** de quem espalhou e veracidade, credibilidade e relevância). Em cada uma: Para começar com tabela, palavras explicadas com figurinha nova (21), Onde eu uso, resumo, atividades de correção automática (com 🤖 robô), perguntas e respostas no roteiro e a versão simplificada na 👣 Trilha. De carona, 6 apostilas tiveram as correções à mão levadas para as fontes. `verificar_modelo.js` (382 missões, os mesmos 10 avisos antigos), `verificar_autonomia.js` sem mudança; regressão completa 64 de 65 (o `roteiro-byte.js` falha igual sem estas mudanças: o botão `[data-j="byte-aventura"]` não aparece no menu de jogos; já vinha falhando antes, fica para a fila do portal).
- **09/12/2026 — 🤝 Praça das Mesas, Etapa 3 (parte 2): os cooperativos** (20261209b): 🔐 Mensagem secreta (cifra de César), ❓ Quiz da dupla (30 perguntas com explicação), 🏃 Revezamento do teclado e 🎨 Pixel art em dupla; pontos do time iguais para os dois; nível de cada um na gaveta 🎲 (⭐ normal). Testes: `testar_mesas_coop.js`, `roteiro-coop-1.js` e `roteiro-coop-2.js`.
- **09/12/2026 — 🌟 Modo Helena no 9º ano de 2027** (20261209c e 20261209d, conversa 📐 BNCC 2027, autorizado pelo professor para publicar sem esperar os prints): as cartas de um toque dos **4 bimestres** (M1–M8 e Revisão, 5 cartas por missão e 7 na Revisão), no estilo das do 8º, com textos que servem a menino e a menina. A Helena vai para o 9º em 2027 e até então só o 8º 4º bim de 2026 tinha cartas. Teste novo `roteiro-helena-9ano.js` (sozinha em todas as missões, em dupla e aluno comum) passa nos 4 bimestres; os 3 testes antigos do Modo Helena passam.
- **09/12/2026 — 📝 Provas de 2027 com o pedaço novo da BNCC** (conversa 📐 BNCC 2027, autorizado pelo professor): 2 questões de múltipla escolha por missão completada (6º b2 M5, 6º b4 M5, 8º b3 M2, 9º b3 M3 e M4, 9º b4 M3), provas regeradas com `gerar_provas.js`. Os gabaritos completos dessas 5 apostilas estão agora no Drive, na pasta dos gabaritos (antes só havia os do 2º bim do 6º e do 7º); o do 6º b2 entrou como `gab-6ano-2027-2bim (atualizado 09-12-2026).json` (o antigo ficou lá, sem as 2 questões novas). Testes da prova (dia da prova, modo prova, prova ao vivo, ajustes) passam.
- **09/12/2026 — 🧰 Fontes = conteúdo** (conversa 📐 BNCC 2027, autorizado pelo professor): as correções feitas à mão em `dados/conteudo` de 21 apostilas foram levadas para as `fontes/` (somadas às 6 de antes: as 27). Agora `gerar_conteudo.py` gera exatamente o que está no ar (nenhum arquivo de conteúdo mudou). De carona: tirados termos repetidos nas fontes do 7º e do 8º 2027 b2 (o gerador os duplicava no glossário) e o gerador ganhou `{termo=…}` para dar nome próprio a um termo (usado no "Navegador da dupla", que não se confunde com o navegador de internet).
- **09/12/2026 (noite) — 🪑🪑 Praça, Etapa 4 (parte 1): Mesa grande + Dominó** (20261210a): mesas de 2 a 4 colegas com cadeiras e ▶️ Começar; dominó com monte, carroça, bater e trancar; a mão vai cifrada com a chave de cada tela; controles de compra do monte e começo automático. Testes: `testar_mesas_grupo.js` e `roteiro-grupo.js`.
- **10/12/2026 — 🔢 Script que sobe a versão sozinho** (`ferramentas/subir_versao.py`): próxima letra livre do dia e `?v=` só do que mudou; evita duas conversas usarem a mesma versão (aconteceu em 09/12).
- **10/12/2026 — 🎲 Ludo e 🎪 Coreto da Praça** (20261210b, conversa 🎲 Ludo e Coreto): Ludo na 🪑🪑 Mesa grande (tabuleiro em SVG, dado sorteado pelo painel, captura, casas protegidas, tempo da partida, controles de peões, saída e tempo) e o 🎪 Coreto com sala e contagem, 🧠 Quiz da turma (todos ao mesmo tempo, sem bônus de rapidez) e 🤖 Forca do robô (votação, cooperativo); projetor em tela grande; testes `testar_mesas_grupo.js`, `testar_coreto.js`, `roteiro-ludo.js`, `roteiro-coreto.js` + regressão completa.
- **10/12/2026 — 🔎 Autonomia 2027: as 53 respostas resolvidas** (conversa 🔎 Autonomia 2027, trilha B): em cada uma, a resposta agora está escrita na apostila (💡 Para começar, 📖 ou 🌎), corrigida na fonte e gerada com `gerar_conteudo.py`, nas 4 séries e 4 bimestres (apostila e 👣 Trilha). 48 ganharam texto novo ou ajustado; 5 são **aplicação de uma regra do texto** (senhas fortes inventadas, um título caça-cliques) e foram marcadas na atividade com `autonomia: { ok, onde }` (o `verificar_autonomia.js` conta à parte como “conferida à mão”). `verificar_autonomia.js`: 0 resposta para revisar em 2027; `verificar_modelo.js`: 0 erro nas 22 apostilas mexidas.
- **10/12/2026 — 🛑 Stop no Coreto** (20261210d, conversa 🎲 Ludo e Coreto): o aluno digita (decisão do professor); filtro de palavrão (🙊), letra errada e vazia valem 0; 👎 da turma na conferência; 10 · 5 · 0; controles de rodadas, tempo de escrever e de conferir; `roteiro-stop.js` + regressão completa.
- **10/12/2026 — ✏️ Desenhe e adivinhe e ✊ Torneio no Coreto** (conversa ✏️ Coreto: desenhe e torneio): desenhe só com figurinhas (quadro 6 × 4, 4 abas, borracha, 6 palavras com explicação, palavra secreta no painel, +1 quem acerta, até +2 o desenhista); torneio de pedra, papel e tesoura com chave sorteada, passa direto espalhado, partidas ao mesmo tempo, W.O., sorteio que não deixa travar, árvore no projetor; controles `crDesR`, `crDesT`, `crTorM`, `crTorT`. Testes: `testar_coreto.js` (800 partidas e 400 torneios aleatórios), `roteiro-desenhe.js`, `roteiro-torneio.js`.

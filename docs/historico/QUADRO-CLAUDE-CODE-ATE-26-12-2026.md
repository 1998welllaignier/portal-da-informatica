# Linha antiga do 💻 Claude Code no Quadro (guardada em 26/12/2026)

Arquivo morto: só para consulta.

| 💻 **Claude Code** (sessão na nuvem, desde 15/12/2026: o portal e os vídeos passam a ser feitos aqui; o bate-papo fica para a escola e o dia a dia) | 🟢 26/12: **NO AR: 20261226j** (regressão completa, 114 roteiros): 🔀 notas justas, ⚡ portal mais leve (arquivo novo do painel entra como `data-painel` no index.html), 🧼 dados limpos no painel; ⏳ **regra nova do Firebase espera o professor publicar** (docs/firestore.rules). Antes: 🛟 não perder nada, 🎒 virada para 2027, 📊 Relatório da turma no bimestre, 🏛️ SIGE da semana e 🤖 relatório para o Claude (apoio opcional: o portal é independente do SIGE e é o registro de verdade), 🎲 sala de convidados, 📣 avisos com ✅ Li e entendi, 🎟️ aluno de outra turma por extenso, 🚦 sala que solta sozinha, 📄 Relatório da aula. **🔍 Varredura total FEITA (26/12):** 78 itens em 9 grupos numa página particular do professor (claude.ai/artifact/SRyn2cTkcX92sb2QuGdVGA; detalhes em achados.json, na mesma página; não copiar aqui os itens de segurança, o repositório é público). ✅ folhas 1 e 2 (não perder nada; virada) no ar. **PRÓXIMO:** resposta sobre o 5º ano em 2027; folhas 3 (painel) e 4 (aluno), se ele aprovar os desenhos; marcas por aluno em `ajustesAluno/<id>` | 💰 **24/12: Firebase e Aula ao vivo** (✅ 20261224c no ar (regressão 86/86); junto: placar da aula conta só o que o aluno fez HOJE na missão (decisão do professor), pontos iguais em todo lugar — Ao vivo usa a missão do placar, leitura guiada não conta 2× com turmas juntas, “No placar” do aluno acompanha a barra, bolha sem total velho, Ao vivo mostra 0 como o placar): leitura guiada grava ~80% menos (medido 140 → 25), placar no máx. a cada 15 s, laser só no projetor, pontos da leitura não somem ao reabrir, data certa com Windows errado, quem saiu não conta como presente, aluno não fica preso, duas telas não brigam
- 🔤📱🗂️ **23/12 noite: consertos pedidos pela 🎬** ✅ **20261223g no ar** (regressão 84/84; junto: esperas menores (avisos até 15 s, anti-chute 5 s, alarme da prova 15 s)
- datas especiais sem a espera de 1 min 30 s, o desafio continua, e o botão do simulador diz que o aluno já começa): tags no texto (vf, resumo, prova)
- simuladores cabem no celular
- GB no Explorador
- `subir_versao.py --help` seguro
- 🖥️ **Servidor, 23/12** ✅ **20261223d no ar** (regressão 84/84; o teste do lobby foi ajustado para abrir “Mais regras”): ícones desenhados nas 19 salas
- letra legível nas caixas claras (estava ilegível no ar desde 20/12)
- consertos de bastidor (grava no máx. 1×/s: 116 → 38 gravações com 30 alunos; partida em andamento não é apagada; “estou aqui” a cada 2 min; só um painel manda; aviso quando o painel para; pontos garantidos)
- **entrada simples** (aprovada: a sala abre embaixo com o botão Entrar à vista; mesma regra no Duo, Squad e Evento)
- relatório `docs/relatorios/SERVIDOR-ANALISE-2026-12.md`
- ⏭️ C (painel com ~10 escolhas + Avançado) e D (juntar os dois motores) esperando
- 📋 **fila:** varredura do dia a dia da aula (🔴 Ao vivo, leitura guiada, vídeo da missão, apostilas)
- 🔎 ferramenta nova `ferramentas/levantamento/verificar-telas.js` (passada à 🎬 para a varredura das apostilas)
- ✨ **Visual novo em TODAS as telas** (decisão do professor, 20/12: tela sem marca no 📸 levantamento também entra): ✅ etapa 1 (blocos de cor) no ar em 20261220e
- ✅ **20261220m no ar** (regressão 83/83): etapas 2 (aluno), 4 (painel) e 6 (moldura dos jogos), 🖥️ **Servidor da turma** (era Praça das Mesas: 👤 Solo, 👥 Duo, 🛡️ Squad, 🎉 Evento; fundo azul-marinho → verde-água, salas claras), 🏠 página inicial nova (jogo moderno, Agregados por último), 🎨 **cores do professor** (azul-marinho + verde-água) em topo, faixas e botões, 🧰 caixa de ferramentas única = barrinha de vidro
- ⏭️ falta: etapa 3 (boletim, casa, história, trilhas, prova, apresentar, telão, explorador), placar/avaliativa no projetor, temas, impressos
- 📋 recado da 🎬 “Rumo certo” (privacidade, 🔊 Ouvir, teclado, login mínimo…) espera o professor decidir
- 🔤 sugestão da 🎬 (20/12): guardar a fonte Poppins no site (`css/fontes/` + `@font-face`), para o portal não mudar de letra nos computadores sem ela; decido com o professor
- ☁️ Google Drive da cópia quando o professor puder | ☁️ Google Drive da cópia quando puder (📸 levantamento https://claude.ai/artifact/4tkpCAKC6Ltj16JzyhhhNX: ✅ as 4 etapas feitas, 17 a 19/12) | 20/12 noite: ✅ **20261220m**: Servidor da turma, página inicial nova, cores do professor, caixa de vidro única, etapas 2/4/6
- 20/12: ✅ **📚 Revisão do 2º bim. 2027 no ar** (20261220a, regressão 83/83): senha forte pede 12 caracteres em 2027 (2026 continua 8), também no medidor da simulação; labirinto com frase neutra; 📖 Ver onde certo no caminho mais curto; teste novo `roteiro-revisao-2bim.js` (12/12)
- 19/12: ✅ **✨ Visual novo, etapa 4 no ar + 🧱 regra nova dos blocos** (20261219d): telão da prova escuro de novo, cartaz e material com as letras do portal, cores da 🗓️ Horários iguais às da folha, gaveta 🧰 cabe na tela de 1366×768; nos blocos o ▶️ Rodar errado não conta como tentativa (OK do professor), com aviso ao aluno e “🧱 Errando muito nos blocos” no 🔴 Ao vivo; revisão do 1º bim. 2027 publicada; regressão **82/82**
- 19/12: ✅ **✨ Visual novo, etapa 3 no ar** (20261219a): janelas do painel com cantos de 24 px e entrada suave, abas de dentro em pílulas verde-água, tabelas listradas, P/F/J em pílulas, recados como bilhetes; regressão 79/81 + `roteiro-coop-2` e `roteiro-ludo` passaram sozinhos (falham às vezes só com a máquina carregada; não tocam no painel)
- 18/12: ✅ **✨ Visual novo, etapa 2 no ar** (20261218d): bento na lista de missões, pílula na trilha, 🧰 barrinha de atalhos (só no PC), Sala de jogos com miniaturas, painel em cartões; botões originais da 🧰 e da Sala de jogos mantidos; regressão **81/81**
- 17/12 20h25: ✅ **✨ Visual novo 🅳+, etapa 1 no ar** (20261217b; botão ✨ em ⚙️ Configurar › 🎨 Tema; `roteiro-visual.js` 9/9; regressão **81/81**)
- 17/12 19h40: ✅ **🗓️ Editor de horários no ar** (20261217a): ⚙️ Configurar › 🗓️ Horários, vale a partir de uma data; `roteiro-horarios.js` 27/27; regressão **80/80**
- 17/12: 📸 levantamento de 109 telas (PC e celular, sugestão 🅳+, prioridade, caixinha guardada)
- 17/12 17h15: 🗓️ horários 2ª versão (fim de cada aula preenchido pelo professor, dias da semana com aula, turma nova/tirar na tela; seg. a sex.; uma aula por turma, como hoje); 👆 login fica como está
- 17/12 17h: 🎮 Sala de jogos com miniaturas animadas → também favorito
- 17/12 16h: 🎨 🅳 vidro claro (fundo claro, profundidade, vidro só no topo por causa da G210: rolagem 27 → 55 quadros/s), 🅳+/🅳++ mais cor, maquete do menu → favorito: 🅳+
- 16/12 23h: ✅ **⚡ Carregar mais rápido na sala no ar** (20261216c): `sw.js` guarda o portal em cada PC, apostilas pela impressão de cada arquivo (`dados/versoes.js`), 🎛️ Ajustes › ⚡; 2 Mbps simulados: ~19 s/4,4 MB → ~0,5 s/2 KB; regressão 79/79
- 16/12: 3 desenhos para aprovar (visual, entrada do aluno, horários)
- 15/12 22h: ✅ **☁️🤖 Cópia automática no Drive no ar** (20261216b; falta só a configuração do Google): pasta “Cópias do Portal da Informática”, completo .json.gz + planilha, faxina 4 últimas + 1 por bimestre, sozinha no 1º toque no painel; `roteiro-copia-drive.js` 15/15, regressão 78/78
- 15/12 21h15: 💾 cópia de segurança (20261216a)
- 15/12 20h: voz oficial = **Chilito** | 18/12 |

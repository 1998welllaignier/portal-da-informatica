# 🔎 Varredura das apostilas 2027 · 3º e 4º bimestre (6º ao 9º, normal + 👣 Trilha)

23/12/2026 · 🎬 Claude Code · Materiais e vídeos (3) · commit `79f7b5b`

## Como foi feita
1. **Máquinas (sem gastar limite):** `gerar_conteudo.py` (fontes e dados em dia), `verificar_modelo.js`, `verificar_autonomia.js`, o **🤖 aluno robô** (`ferramentas/auditoria/aluno_robo.js`: faz as 1594 atividades sozinho, confere que a resposta certa dá certo, que o vazio não dá certo e se a tela cabe no celular), conferência das **778 questões de prova** pelo hash, e **📱 telas** (`telas_apostila.js`: cada etapa de cada missão aberta como aluno da série, no PC 1366×768 e no celular 390×844).
2. **🎼 Leitura humana (orquestração):** 8 leitores, um por série e bimestre, leram tudo como aluno e como professor.
3. **🎼 Conferência:** 4 revisores, um por série, conferiram cada achado no arquivo de verdade e descartaram os exageros. Por último, eu revisei o diff inteiro e as máquinas rodaram de novo.

## ✅ O que está bom
- As 16 apostilas carregam e o robô faz **1594 atividades com 0 erros**. A resposta certa sempre dá certo, e o vazio nunca dá certo.
- **778 questões de prova**: todas com a resposta certa batendo com a impressão digital (hash).
- Modelo e autonomia limpos: nenhuma atividade depende do professor.
- Telas: as primeiras apostilas abertas no PC e no celular não tiveram nada vazando, nenhuma imagem quebrada, nenhum erro de JavaScript e nenhuma página vazia (a rodada das 16 continua).

## 🧒 O que confundia o aluno (consertado)
- **Perguntas com duas respostas possíveis:** "repita 2 vezes: mostrar oi · mostrar tchau" sem dizer se o tchau está dentro ou fora; "a cópia longe de casa" (nuvem ou outro computador?); "escolha a conexão mais segura" quando a apostila diz que dados móveis são sempre mais seguros; "Se o link veio de um número desconhecido" marcado errado num "marque o que vale conferir".
- **Opções que se eliminam pela gramática** ("é o… Gaveta", "é a: Um aplicativo").
- **Termos usados antes de serem explicados** (HD, SSD, SMS, PIN, empatia, cyberbullying, verificação em duas etapas, senha forte…): agora estão no 📖.
- Frases truncadas ou estranhas ("Compartilha para avisar comprando", "O calor faz com a bateria:", "o colega que não foi perguntado").

## 🔧 O que estava errado ou quebrado (consertado)
- **Definições erradas:** Wi-Fi ≠ "internet sem fio" (é a rede que liga ao roteador); viés na Trilha do 8º diferente da normal; reciclagem; empatia "cuidar de pessoas"; sátira; deepfake só "vídeo".
- **7º 4bim: as tags HTML sumiam da tela** (V/F, resumo e prova: "A tag  faz um título"). O texto foi trocado para funcionar já. A causa no código foi para o 💻.
- **Desatualizado:** o Chrome não mostra mais o cadeado (desde 2023 é um ícone de ajustes); a ANPD agora é **Agência** Nacional de Proteção de Dados (Lei 15.352/2026); o nome "Ver código-fonte da página".
- Regência e concordância ("assistir **a** um vídeo"), nomes "(copia)" → "- Cópia", como o Windows faz.
- Prova com texto diferente da apostila em 4 V/F: igualado.

## 📋 Plano
**A. Consertos (feitos):** 125 consertos, detalhe por série em `varredura-3-4bim-2027/conferido-<série>.md` (antes → depois). 6 achados descartados com motivo.

**B. Para o 💻 (recado em `docs/RECADOS.md`):** escapar tags no gerador e na tela; 5 simuladores que vazam 41 a 90 px no celular; GB no Explorador de mentira; publicar a versão.

**C. Para o gabarito do Drive (recado ao 📐):** 7 questões de múltipla escolha mudaram direto em `dados/provas/`.

**D. ⚠️ Decisões do professor (não mudei sozinho):**
1. **6º 3bim M4 · "parâmetro":** o material chama de parâmetro a variável **nome** definida fora do bloco. Em programação, parâmetro é a entrada do próprio bloco. (a) manter, como ideia simplificada para 11 anos; (b) trocar por "valor que muda"; (c) usar o parâmetro de verdade do editor (refaz as atividades da M4).
2. **9º 4bim M2 · foto do grupo:** "todos disseram pode postar → ✅ Sim" logo depois de ensinar que, para menor de idade, quem autoriza são os pais. Sugestão: "Entre colegas, pergunte a cada um; para uma publicação oficial (site da escola, concurso), quem autoriza são os pais ou responsáveis."
3. **9º 4bim M2 · ordem se a imagem for exposta:** hoje é provas → pedir para retirar → denunciar → contar para um adulto. Pôr "conte para um adulto" em 2º?
4. **9º 4bim M5 · cronograma "Aula 1 plano · Aula 2 produção · Aula 3 apresentação":** o bimestre só tem M5 (planejar) e M6 (apresentar). Ajustar para 2 aulas?
5. **8º LGPD:** "a lei exige a autorização de um dos pais" (letra do art. 14). A ANPD admite outras bases legais no melhor interesse da criança. Trocar para "em geral, a lei exige"?
6. **7º 3bim · nomes fora da turma fixa** (julia2014, pedro, Duda como vítima de montagem, Mia): se algum for de aluno real, trocar.

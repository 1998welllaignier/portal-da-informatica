# 📊 Relatórios do professor: histórico

Padrão adotado pelo Prof. Welington em 19/12/2026. Quando ele pedir “o relatório”, monte um **novo e atualizado** (nunca repita o anterior), no visual destes modelos, e entregue o PNG e o PDF como cartão na conversa.

**Os 3 tipos** (cada um tem a sua numeração):
- **Leva**: a leva de vídeos em produção agora (`modelo-leva.html`).
- **Bimestral 2027**: os 4 bimestres lado a lado, material e vídeos (`modelo-bimestral.html`).
- **Revisão**: revisão do material de um bimestre (erros, correções, parecer pedagógico). Sem modelo fixo: o HTML fica fora do repositório (fala de dados e de aluna).
- **Geral 2027**: todas as frentes do ano: material, vídeos, portal, preparar o ano, SIGE, contas (`modelo-geral.html`).

**Como fazer:**
1. Leia esta tabela: o próximo número de cada tipo e o anterior (número, data e hora).
2. Copie o modelo, atualize o conteúdo pelo estado real (plano, quadro, VIDEOS-A-POSTAR, pastas dos vídeos) e preencha `{{NUM}}`, `{{DATA}}`, `{{HORA}}` (Brasília) e `{{ANTERIOR}}` (ex.: “nº 1, 19/12/2026 às 16h12”).
3. `node docs/relatorios/gerar.js <arquivo.html> <nome-de-saída>` gera o PNG e o PDF.
4. Anote aqui a linha nova. Nada de nome, código ou nota de aluno.

| Tipo | Nº | Entregue em | Anterior | O que mostrou |
|---|---|---|---|---|
| Leva 1 (8º e 9º M1–M3) | 1 | 19/12/2026 16h12 | — (primeiro) | 6/6 roteiros, 6/6 vozes aprovadas, 8º M1 montado e regravando uma cena |
| Bimestral 2027 | 1 | 19/12/2026 16h14 | — (primeiro) | material 128/128; vídeos 6/128 no ar; 1º bim em produção |
| Geral 2027 | 1 | 19/12/2026 16h14 | — (primeiro) | 6 frentes, linha do tempo, 10 decisões esperando o professor |
| Revisão 1º bim 2027 | 1 | 19/12/2026 16h45 | — (primeiro) | 83 achados (7 graves), 78 corrigidos; parecer: modelo bom + 3 ajustes; atenção legal |

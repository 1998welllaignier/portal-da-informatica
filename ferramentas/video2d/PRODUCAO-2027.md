# Produção dos vídeos das missões 2027 (iniciada em 25/11/2026)

## 📍 SITUAÇÃO EM 26/11/2026, 10h30 (pausa até a renovação do limite — leia isto primeiro)

**Vídeos com VOZ Gemini (Charon) prontos e conferidos** (crivo OK, vinheta, legenda de 1 linha), guardados no computador do professor em
`C:\Users\V&W\Downloads\Videos-Missoes-2027\` (mp4 + as vozes em `vozes-gemini-parte1.zip` e `parte2.zip`, para não pagar de novo):
6º b2 M2, M4, M5, M6, M7, M8 · 7º M3. **Ainda NÃO subiram para o YouTube nem para o portal.**

**Fila de voz que ficou parada (nada pela metade):**
- 6º b2 M1 (já tem voz, falta remontar) e 6º b2 M3 (voz falhou no crivo antes do conserto do "as/a"; refazer).
- 7º M4–M8 · 8º M1, M2, M3, M5–M8 · 9º M1–M8 · 7º b2 M1–M8 · 6º M6–M8 · 6º M2–M5 · 7º M1–M2 · 8º M4 · 8º b2 M1–M8.
- 9º b2 M1–M8 · 6º b3 M1–M4 · 7º b3 M1–M3 · 8º b3 M1–M3 · 9º b3 M1–M3.
- Como rodar: `/tmp/finais/lote.sh <pastas…>` (se o /tmp tiver sido apagado, o script está descrito na conversa: narrar.py <pasta> <série> --montar /tmp/finais/<pasta>.mp4, pula quem não tem "erros: 0  avisos: 0").

**Vídeos SEM voz já aprovados (0 erros, 0 avisos, legenda OK, quadros conferidos) e no GitHub:** todos os da lista acima.
**Ainda não feitos:** 7º b3 M4, 8º b3 M4, 9º b3 M4 (Golpes e phishing; Termos de uso; Tecnologia e trabalho) e todo o 4º bimestre de 2027; extras.
**Gasto Gemini até agora:** US$ 1,12 (vozes/custos.csv).

Ordem: por bimestre; 5º ano fica de fora (acompanha a turma da sala).
🎙️ **Ordem (regra de 29/11/2026): primeiro a voz, depois a montagem** — o crivo verde pode ajustar palavrinhas no texto e na legenda, então montagem, verificador final e conferência de quadros só depois da voz aprovada (ver docs/PADRAO-VIDEOS-2D.md).

Fluxo: `cenas.js` → `novo_video.py` → `prever.py` → narração no ChatGPT (HeyGen, voz Murilo) → `voz_link.txt` → baixar MP3 → `finalizar.py` → `verificar_legenda.py` → revisão do professor → YouTube (privado → não listado).

⛔ 25/11/2026 (18h): a franquia mensal gratuita de voz do HeyGen acabou (7º M7 em diante). Esperando a decisão do professor (plano pago, outra voz ou esperar o mês virar).

Download (resolvido em 25/11/2026): os MP3 são baixados pelo Chrome de casa (pacote .tar numa origem neutra) e trazidos pela pasta Downloads.


## 📋 INVENTÁRIO OFICIAL (fonte única da verdade — atualizar a CADA mudança; conferido em 25/11/2026 18h50)
Versões: **v1** = feito no modelo simplificado (9 a 12 cenas, sem câmera) → ABAIXO do padrão, será refeito · **v2** = padrão completo (lista de conferência de docs/PADRAO-VIDEOS-2D.md).
Voz: o código é o começo do id do MP3 no HeyGen (arquivo `voz_link.txt` da pasta). MP4: onde está o vídeo montado. "No ar" = id no YouTube e em `js/historia.js`.

| Vídeo | Pasta | Versão atual | Voz | MP4 | YouTube / portal | Situação |
|---|---|---|---|---|---|---|
| 6º 1ºb M1 Primeiros passos | 2027-6ano-m1-v2 (a v1 é 2027-6ano-m1) | v2 ✅ (23 cenas) | sim (16/11) | – | 9sPLQiecnHc no ar (provavelmente a v2; confirmar a duração no YouTube) | no padrão |
| 6º 1ºb Especial Teclado | 2027-6ano-m1-teclado | ✅ (34 cenas) | sim | – | MGRoBzcxwX8 no ar | no padrão |
| 6º 1ºb M2 Entrada, processamento e saída | 2027-6ano-m2 | **v2 ✅** (15 cenas, "Cidade Computador"; a v1 está no histórico do git) | precisa de voz NOVA (texto mudou) | – | oLgO5Zz0Bbg no ar = **v1** (trocar depois da aprovação) | v2 pronta, esperando voz |
| 6º 1ºb M3 Hardware e software | 2027-6ano-m3 | **v2 ✅** (13 cenas, "A Banda do Computador"; v1 no histórico) | precisa de voz NOVA | – | Z7urMeervDQ no ar = **v1** (trocar depois da aprovação) | v2 pronta, esperando voz |
| 6º 1ºb M4 Pastas e arquivos | 2027-6ano-m4 | v2 ✅ (Armário Gigante, 15 cenas, aprovado no verificador) | voz antiga não serve (roteiro novo) | – | – | falta voz nova |
| 6º 1ºb M5 Tipos de dados | 2027-6ano-m5 | v2 ✅ (Fábrica de Dados, 16 cenas, aprovado no verificador) | voz antiga não serve (roteiro novo) | – | – | falta voz nova |
| 6º 1ºb M6 Boa convivência na rede | 2027-6ano-m6 | v2 ✅ (14 cenas, verificador ok) | cbc67eba | enviado, não postado | – | falta voz nova |
| 6º 1ºb M7 Digitação sem medo | 2027-6ano-m7 | v2 ✅ (15 cenas, verificador ok) | 39975661 | enviado, não postado | – | falta voz nova |
| 6º 1ºb M8 Atalhos | 2027-6ano-m8 | v2 ✅ (14 cenas, verificador ok) | 04ed897e | enviado, não postado | – | falta voz nova |
| 7º 1ºb M1 Programar com blocos | 2027-7ano-m1 | **v2 ✅** (14 cenas, "Monte o seu jogo"; v1 no histórico) | precisa de voz NOVA | – | -Y5vRictuKA no ar = **v1** (trocar depois da aprovação) | v2 pronta, esperando voz |
| 7º 1ºb M2 Listas no programa | 2027-7ano-m2 | **v2 ✅** (14 cenas, "A Barraca da Turma"; v1 no histórico) | precisa de voz NOVA | – | 4Uu1LKUF-YY no ar = **v1** (trocar depois da aprovação) | v2 pronta, esperando voz |
| 7º 1ºb M3 Registros | 2027-7ano-m3 | v2 ✅ (12 cenas, verificador ok) | a9dcb938 | enviado, não postado | – | falta voz nova |
| 7º 1ºb M4 Depurar | 2027-7ano-m4 | v2 ✅ (12 cenas, verificador ok) | be32b934 | enviado, não postado | – | falta voz nova |
| 7º 1ºb M5 Decompor e reaproveitar | 2027-7ano-m5 | v2 ✅ (13 cenas, verificador ok) | c974346d | enviado, não postado | – | falta voz nova |
| 7º 1ºb M6 Programar em dupla | 2027-7ano-m6 | v2 ✅ (12 cenas, verificador ok) | 467f382b | enviado, não postado | – | falta voz nova |
| 7º 1ºb M7 Desafios de depuração | 2027-7ano-m7 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 7º 1ºb M8 O placar do quiz | 2027-7ano-m8 | v2 ✅ (11 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M1 Listas: dados em fila | 2027-8ano-m1 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M2 Inserir, remover e contar | 2027-8ano-m2 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M3 Busca sequencial | 2027-8ano-m3 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M5 O método da bolha | 2027-8ano-m5 | v2 ✅ (12 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M6 Recursão | 2027-8ano-m6 | v2 ✅ (12 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M7 Ordenação por seleção | 2027-8ano-m7 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M8 Fractais | 2027-8ano-m8 | v2 ✅ (11 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 1ºb M4 Busca binária | 2027-8ano-m4 (a v1 ficou fora do repositório) | **v2 ✅ piloto** (13 cenas, câmera) | – | – | – | esperando a opinião do professor e a voz |
| 9º 1ºb M1 Grafos | 2027-9ano-m1 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M2 Árvores | 2027-9ano-m2 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M3 Árvores de decisão | 2027-9ano-m3 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M4 Programar com grafos e árvores | 2027-9ano-m4 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M5 Autômatos | 2027-9ano-m5 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M6 Programação por eventos | 2027-9ano-m6 | v2 ✅ (11 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M7 O semáforo | 2027-9ano-m7 | v2 ✅ (9 cenas, verificador ok) | – | – | – | falta voz nova |
| 9º 1ºb M8 O mapa da escola em grafo | 2027-9ano-m8 | v2 ✅ (11 cenas, verificador ok) | – | – | – | falta voz nova |
| 6º 2ºb M1 Algoritmos do dia a dia | 2027-6ano-b2-m1 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 6º 2ºb M2 Sequência | 2027-6ano-b2-m2 | v2 ✅ (10 cenas, verificador ok) | – | – | – | falta voz nova |
| 8º 2ºb Curiosidade: duelo das redes | 2027-8ano-duelo-redes | (14 cenas; conferir) | sim | sim | – | esperando revisão |

Regras para não confundir: (1) a pasta é sempre a do vídeo; quando houver versão nova na mesma pasta, a antiga vai para o histórico do git (nunca duas pastas "vivas" para o mesmo vídeo, exceto 6º M1, já marcado); (2) ao refazer um vídeo que está no ar, o id antigo só sai de `js/historia.js` depois que o professor aprovar o novo; (3) esta tabela é atualizada no mesmo commit de cada mudança.

## 1º bimestre 2027
| Pasta | Cenas | Voz (link) | MP4 |
|---|---|---|---|
| 6º M1–M3 (+ Especial Teclado) | ok | ok | ✅ no ar |
| 7º M1–M2 | ok | ok | ✅ no ar |
| 2027-6ano-m4 Pastas e arquivos | ok | ok | ok, esperando revisão |
| 2027-6ano-m5 Tipos de dados | ok | ok | ok, esperando revisão |
| 2027-6ano-m6 Boa convivência na rede | ok | ok | ok, esperando revisão |
| 2027-6ano-m7 Digitação sem medo | ok | ok | ok, esperando revisão |
| 2027-6ano-m8 Atalhos | ok | ok | ok, esperando revisão |
| 2027-7ano-m3 Registros | ok | ok | ok, esperando revisão |
| 2027-7ano-m4 Depurar | ok | ok | ok, esperando revisão |
| 2027-7ano-m5 Decompor e reaproveitar | ok | ok | ok, esperando revisão |
| 2027-7ano-m6 Programar em dupla | ok | ok | ok, esperando revisão |
| 2027-7ano-m7 Desafios de depuração | ok | ⛔ franquia HeyGen | – |
| 2027-7ano-m8 O placar do quiz | ok | ⛔ franquia HeyGen | – |
| 8º M1–M8 (2027-8ano-m1…m8) | ok | ⛔ franquia HeyGen | – |
| 9º M1–M8 (2027-9ano-m1…m8) | ok | ⛔ franquia HeyGen | – |

## 2º, 3º e 4º bimestres 2027
Nenhum vídeo de missão ainda (8 por apostila × 4 séries × 3 bimestres = 96). Pronto à parte: ⚔️ curiosidade "O duelo das redes" (8º, 2º bim.), esperando revisão.

## 🎓 Assuntos difíceis: candidatos a vídeo extra "ultra explicado" (levantamento de 25/11/2026)
Referência: o 8º ano · 4º bim. 2026 · M1 "Listas: buscar e ordenar como um computador" precisou do vídeo passo a passo.
- 🔴 Alta (mesma família do que precisou do extra): 8º 1º bim. M4 Busca binária, M5 Método da bolha, M6 Recursão, M7 Ordenação por seleção, M8 Fractais; 9º 1º bim. M5 Autômatos (máquinas de estados); 9º 2º bim. M4 Criptografia hoje (chaves e HTTPS); 6º 3º bim. M3 Variáveis e M4 Um bloco para muitos casos.
- 🟡 Média: 7º 1º bim. M3 Registros e M4 Depurar; 7º 2º bim. M2 Caminho mais curto; 8º 2º bim. M2 DNS e M5 Paralelismo e concorrência; 9º 1º bim. M2–M3 Árvores e M6 Programação por eventos; 7º 3º bim. M1 Protocolos; 6º 2º bim. M4 Seleção (se… então… senão).
- 🟢 Atenção ao vocabulário (texto bem explicado resolve): 8º 4º bim. M2 LGPD e dados sensíveis; 9º 4º bim. M1 Licenças; 6º 4º bim. M3 Bits e bytes.

## 2º bimestre 2027
| Pasta | Cenas | Voz | MP4 |
|---|---|---|---|
| 2027-6ano-b2-m1 Algoritmos do dia a dia | ok | ⛔ | – |
| 2027-6ano-b2-m2 Sequência | ok | ⛔ | – |
| 6º M3–M8, 7º, 8º e 9º | – | – | – |

Peças reaproveitáveis por série (personagens, fichas, telinha, grafo, robô no tabuleiro): `pecas-2027/helpers-<série>ano.js` — colar no começo do cenas.js.

## 🎬 Vídeos extras "bem explicadinhos" (plano de 25/11/2026)
Padrão: o extra de listas do 8º (8ano-m1-extra) como referência de didática (passo a passo, Bia e o robozinho Bit, exemplos da própria apostila), com o visual completo v2 (câmera, profundidade, abertura de Oscar). Uns 5 a 7 min cada.
| Ordem | Série · missão | Tema | História | Situação |
|---|---|---|---|---|
| 1 | 8º 1º bim. M6 | Recursão | O mistério da boneca que nunca acaba (matrioska, fila do cinema, foguete) | ✅ cenas (2027-8ano-m6-extra) · falta voz |
| 2 | 9º 1º bim. M5 | Autômatos (máquinas de estados) | a definir | ⏳ |
| 3 | 9º 2º bim. M4 | Criptografia com chaves e HTTPS | a definir | ⏳ |
| 4 | 6º 3º bim. M3–M4 | Variáveis · um bloco para muitos casos | a definir | ⏳ |
| 5 | 8º 1º bim. M4–M5 | Busca binária e bolha (refazer o extra de 2026 no padrão v2) | a definir | ⏳ |
| 6 | 8º 1º bim. M7–M8 | Ordenação por seleção · fractais | a definir | ⏳ |
| 7+ | 🟡 médios | 6º seleção; 7º registros, depurar, caminho mais curto, protocolos; 8º DNS, paralelismo; 9º árvores, eventos | a definir | ⏳ |

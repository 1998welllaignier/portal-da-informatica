# 🗺️ Mapa do vídeo · 7º ano · Missão 7 · Desafios de depuração: os mistérios do museu!

**Mundo (uma frase):** à meia-noite, o **Museu dos Programas** fica escuro, e cada vitrine guarda um programa que devia funcionar sozinho; quatro vitrines estão piscando errado, e a dupla de detetives Duda e Caio atravessa os corredores com lanterna, caderno de pistas e um **mural de casos** com quatro envelopes esperando o carimbo **RESOLVIDO**.

**Personagens fixos da série (7º):** **Duda** (cabelo longo, a da ideia; aqui é a detetive que enxerga o detalhe) e **Caio** (cabelo curto, herói; aqui o detetive apressado que aprende a testar hipóteses). O vigia do museu aparece só como voz no telefone e lanterna ao longe (sem nome).
**Arco de emoção:** surpresos (o chamado) → concentrados → animados (caso 1) → intrigados (caso 2) → decepcionados com a hipótese errada → animados (caso 3) → impacientes → sábios (caso 4) → orgulhosos (o museu amanhece).
**Regra do jogo (regra 8):** na cena 1, o mural mostra **4 envelopes** com o espaço tracejado do carimbo; cada caso resolvido carimba **RESOLVIDO** (cenas 5, 7, 9 e 11) e, na cena 12, o mural está completo.

Texto conferido com a fonte (`fontes/informatica-7ano-2027-1bim.md`, Missão 7 inteira: Para começar, O que significa?, Onde eu uso isso?, Resumo e Perguntas rápidas) e com as tarefas e os blocos reais (`dados/atividades/informatica-7ano-2027-1bim.js`, M7; `js/blocos.js`: “na lista … obter nº”, “campo … da ficha …”, “para cada item … na lista”, bloco próprio da gaveta 🧩 Meus blocos; o portal escreve “(sem idade)” quando o campo não existe) em **23/12/2026**. Os quatro casos são os do Básico e do Desafio: caju, uva, açaí pedindo a posição 3; “idadee”; o mostrar fora do para cada; “Bom dai!” dentro do bloco saudação. O método do detetive é explicado de novo por inteiro, sem citar outra missão.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Corredor escuro do museu; o facho da lanterna passa por vitrines; uma vitrine pisca em vermelho; **DESAFIOS DE DEPURAÇÃO** com o corredor dentro das letras; subtítulo amarelo “QUATRO PROGRAMAS QUEBRADOS!”; faixa “Prof. Welington Laignier” | track matte no título · holofote da lanterna |
| 1 | Meia-noite no Museu dos Programas… para conquistar | T2 Problema | Personagem atuando | Relógio bate meia-noite; telefone toca; Duda e Caio chegam com lanterna e caderno; o mural com 4 envelopes e os espaços tracejados do carimbo | parallax nas vitrines · som de relógio e telefone |
| 2 | A missão é depurar… testando de novo | T6 Termo + T8 Processo | Placa do termo → Adesivo (4 vagas) | Placa **bug** → “inseto” → erro no programa; **DEPURAR**; depois a lupa passa pelas 4 vagas do método: rodar · comparar (em que linha?) · achar o bloco · mudar uma coisa só e testar | mask reveal em DEPURAR · split text nos 4 passos |
| 3 | Os detetives têm duas ferramentas… mudando uma coisa | T5 Conceito | Adesivo | Duas ferramentas na mesa: a **PISTA** (uma linha da saída acesa em vermelho) e a **HIPÓTESE** (um balão de pensamento com “?” que vira um teste) | mask reveal em PISTA e HIPÓTESE |
| 4 | Caso um… a posição está errada | T2 Caso | Blocos do editor redesenhados em código | Vitrine 1: lista frutas = caju, uva, açaí; esperado “uva”, obtido “açaí”; a linha acende; anotação no caderno “pista: item errado → hipótese: posição” | holofote na saída · glow na pista |
| 5 | O Caio contou… Caso resolvido! | T7 Como fazer no computador | Blocos do editor | Números 1, 2, 3 pulam sobre caju, uva, açaí; o “3” do bloco “na lista frutas obter nº 3” vira “2”; ▶ e aparece uva; carimbo RESOLVIDO no envelope 1 | glow no número · carimbo com som |
| 6 | Caso dois… escrito diferente | T2 Caso | Blocos do editor | Vitrine 2: a ficha aluno com o campo idade = 12; a saída mostra “(sem idade)”; caderno: “pista: (sem …) → nome do campo” | holofote em “(sem idade)” |
| 7 | A Duda olhou de perto… apareceu doze | T7 | Blocos do editor | Lupa sobre “campo idadee da ficha aluno”: o “e” sobrando acende em vermelho e cai; ▶ e aparece 12; carimbo RESOLVIDO no envelope 2 | zoom forte na lupa · carimbo com som |
| 8 | Caso três… fora do lugar | T2 Caso | Blocos do editor | Vitrine 3: esperado caju, uva, açaí (3 linhas); obtido só “açaí”; caderno: “pista: item faltou → lista errada? bloco fora do lugar?” | holofote na linha que falta |
| 9 | Primeira hipótese do Caio… caju, uva e açaí | T12 Erro → acerto | Personagem atuando + blocos | Caio confere a lista: está certa, ✗ na hipótese 1 (Caio murcha, câmera no rosto); hipótese 2: o mostrar embaixo do para cada sobe para dentro; ▶ e saem as 3 frutas; carimbo no envelope 3 | glitch curto (≤ 0,3 s) no ✗ · encaixe com mola · carimbo |
| 10 | Caso quatro… chama quando precisa | T2 Caso | Blocos do editor | Vitrine 4: a saída mostra “Bom dai!” duas vezes (em Ana e em Bia); as duas linhas erradas puxam fios vermelhos que se encontram no bloco roxo “saudação” | holofote no bloco roxo · pulsos nos fios |
| 11 | O Caio já ia consertar em cada lugar… ficaram certas | T12 Regra | Personagem + blocos | Caio corre para a primeira linha; Duda segura o braço dele; ela abre o bloco “saudação” e troca “dai” por “dia” uma vez; as duas linhas ficam “Bom dia!” juntas; carimbo no envelope 4 | match cut (1/2) bloco aberto → saídas certas · carimbo |
| 12 | Quatro carimbos de resolvido… Missão cumprida! | T14 Vitória (ecoa a cena 1) | Personagem feliz + mural | O mural com os 4 envelopes carimbados; palavra **CORRIGIR**; o sol nasce pelas janelas do museu e todas as vitrines acendem verde; Duda e Caio comemoram, confete | pullback (1/2) · confete · mask reveal em CORRIGIR |
| 13 | Onde eu uso isso?… onde errou | T15 Onde eu uso | Adesivos do dia a dia | 3 adesivos com mini cena: mecânico testando uma peça de cada vez; médica com estetoscópio e um caderno de pistas; conta de matemática refeita passo a passo com o erro circulado | wipe na entrada · pullback (2/2) |
| 14 | Agora é com vocês, detetives… | T16 Chamada final | Cartão final | Cartão com “Prof. Welington Laignier” em destaque; Duda e Caio acenando com a lanterna | — |

**Contagem dos efeitos:** pullback 2/2 · match cut 1/2 · track matte 1/1 · glitch 1/2 (cena 9, a hipótese que falha, com som). **Câmera:** passear pelo corredor (0, 1), aproximar (9, 7 com a lupa), deslizar de vitrine em vitrine (4–11), afastar (12, 13), plano assinatura (o facho da lanterna revelando cada vitrine).
**Termos e onde são explicados:** bug e depurar (2) · método do detetive (2) · pista e hipótese (3) · posição começando no 1 (5) · campo e nome do campo, “(sem idade)” e “(sem nome)” (6, 7) · item faltando ou repetido: lista errada ou bloco fora do lugar (8, 9) · erro dentro do bloco próprio, conserto num lugar só (10, 11) · corrigir (12).
**Pronúncia:** bug com nota; os erros de propósito “idadee” e “Bom dai” com nota, para o Chilito não “corrigir”.

**O que eu não tenho certeza (para o professor):**
1. No editor, o bloco do Desafio se chama “saudacao” (sem cedilha, para evitar problema de acento no nome). Na voz e na tela do vídeo ele aparece como “saudação”, que é a palavra certa; se preferir igual ao portal, troco só a legenda.
2. A voz diz “sem idade, entre parênteses” para o aluno reconhecer a mensagem do portal; na tela aparece escrito “(sem idade)”.

## O que mudou na montagem (25/12/2026)
- **🧊 3D nos objetos** (regra de 25/12): lanterna (0, 1, 14), lupa (2, 7, 9, 14), caderno de pistas (1, 3 a 11, 13, 14), carimbo (5, 7, 9, 11, 14), caju, uva e açaí (4, 5, 8, 9 e nas vitrines), chave inglesa e estetoscópio (13). Personagens, cenário e textos seguem em 2D.
- **Vinheta:** O Portal (rodízio, 7º M7).
- **Caso 2:** a tela mostra **“(sem idadee)”**, com o “e” sobrando, porque é isso que o portal escreve de verdade (`js/blocos.js`, função `campo`). A voz diz “sem idade”; o “e” é a pista que a Duda descobre na cena 7.
- **Caso 3:** a linha 1 fica vermelha (a diferença começa nela), e as linhas 2 e 3 ficam vazias e tracejadas, com “faltaram caju e uva”.
- **Final animado (4,4 s):** as ferramentas pulam para fora, o carimbo 3D bate **“É A SUA VEZ!”** no envelope da Missão 7 e a dupla comemora.
- **Pullback:** ficou sem o efeito (a câmera desliza do mural para o corredor na cena 12). Match cut 1, track matte 1, glitch 1.

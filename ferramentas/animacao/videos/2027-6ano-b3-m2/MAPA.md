# 🗺️ Mapa do vídeo · 6º ano · 3º bimestre · Missão 2 · Repita e se: o lava-rápido dos bichos gigantes!

**Mundo (uma frase):** um **lava-rápido de bichos gigantes** (elefante, porco-espinho e girafa), em que a máquina faz cada linha que aparece na Tela do programa: primeiro ela aprende a **repetir** (esfregadas) e depois a **escolher** (escova ou chuveirinho).

**Por que não é o dragão padeiro:** o dragão do tesouro é do 7º ano, e a pastelaria da Missão 4 já é de comida. O lava-rápido nasce do assunto: esfregar é repetir, e olhar o cliente antes de lavar é decidir. O caminhão de sorvete (2º bimestre, seleção) também fica longe: aqui não há estrada, nem placa, nem sorvete.

Personagens fixos da série (6º): **Lara** (cabelo comprido, camiseta roxa com estrela, capa de chuva aberta; monta os blocos que resolvem) e **Bruno** (cabelo preto cacheado e curto, camiseta azul, galochas; põe tudo no lugar errado primeiro). Clientes: **elefante** vaidoso, **porco-espinho** cantor, **girafa** distraída. Costura: o **patinho de borracha** entupido na tromba, que faz “quém!” a cada aparição do elefante e só é revelado na cena 13.
Arco do Bruno: animado → cansado → orgulhoso errado → de queixo caído → rindo → molhado e feliz. Arco da Lara: divertida → pensativa → segura → preocupada → feliz.
História: problema (seis esfregadas, seis blocos) → repita → erro (seis gravatas) → novo problema (a escova virou cacto) → se e senão → girafa e topete (comparar) → espirro (se sem senão) → vitória.
Texto conferido com a fonte (`fontes/informatica-6ano-2027-3bim.md`, Missão 2 inteira) e com as atividades (`m2`) em 31/12/2026.

**Regra do jogo:** no painel da máquina há duas vagas com o rótulo **A MÁQUINA SABE:** — **REPETIR** e **ESCOLHER**, com os nomes **tapados por “?”** até a voz dizer. REPETIR acende na cena 3; ESCOLHER, na 7; as duas ficam ✓ na 13. Ao lado, sempre, a 📺 **Tela do programa**: cada linha que aparece, a máquina faz.

**Programas do vídeo, rodados no motor do portal (`js/blocos.js`):**
| Cena | Programa | O que a Tela do programa mostra |
|---|---|---|
| 3 | repita 6 vezes: [mostrar “esfrega”] | esfrega, seis vezes |
| 4 | repita 6 vezes: [mostrar “esfrega” · mostrar “gravata”] | esfrega / gravata, seis vezes (12 linhas) |
| 5 | repita 6 vezes: [mostrar “esfrega”] · **embaixo:** mostrar “gravata” | esfrega, seis vezes, e gravata, uma vez |
| 7 a 9 | definir espinhos para verdadeiro · se espinhos faça “chuveirinho” senão “escova” | chuveirinho (com falso, daria escova) |
| 10 | altura = 5 · se altura > 3 faça “abre o teto” | abre o teto |
| 11 | altura = 3 · com > nada aparece; com ≥ aparece “abre o teto” | (nada) → abre o teto |
| 12 e 13 | se espirrou faça “lenço” (sem senão) | falso: nada · verdadeiro: lenço |

**Não pode aparecer na voz nem na tela (respostas):** o repita com 5 e “pula”/“fim” · “palma” 4 vezes e “Parabéns!” · guarda-chuva ou boné e a variável chovendo · o semáforo com “Pare!”/“Siga!” · energia = 7, “mais uma!”/“cansei”. O “10 > 5” do V/F também não aparece resolvido. Por isso o repita do vídeo é de **6**, e o “dentro ou fora” usa a gravata.

| Cena | O que a voz diz | Tipo | Estilo | O que acontece | Efeitos (5.7) |
|---|---|---|---|---|---|
| 0 | Título | T1 Abertura | Abertura de Oscar | Rolos de escova girando, bolhas de sabão pequenas de fundo; uma sombra gigante cobre a porta; **REPITA** e **SE** com espuma dentro das letras; subtítulo amarelo “O LAVA-RÁPIDO DOS BICHOS GIGANTES”; faixa “Prof. Welington Laignier” | parallax · track matte em REPITA |
| 1 | A Lara e o Bruno… Quém! | T2 Problema | Personagem atuando | A placa do lava-rápido; a máquina com a Tela do programa; o elefante entra coberto de lama; quém, e ninguém sabe de onde vem | parallax · som “quém” |
| 2 | O Bruno encaixou… fossem cem? | T2 Erro | Tela viva + máquina | Um bloco “esfrega”: a escova passa uma vez e só uma orelha fica limpa; 1 de 6; ele empilha mais dois blocos; no balão da Lara, uma pilha de cem que sai da tela | câmera sobe pela pilha |
| 3 | Ela abriu a gaveta Repita… várias vezes | T5 Conceito | Tela viva + máquina | A gaveta 🔁 Repita; o bloco **repita 6 vezes** abraça o “esfrega”; o contador da máquina vai de 1 a 6, e o elefante fica limpo aos poucos; REPETIÇÃO, ou LAÇO; a vaga REPETIR acende | mask reveal em REPETIÇÃO · glow no contador |
| 4 | Para terminar… no rabo! | T2 Erro (comédia) | Personagem atuando | A gravata entra **dentro** do repita; a cada volta, uma esfregada e uma gravata; no fim, contam-se seis: pescoço, tromba, duas orelhas, uma pata, rabo | aproximar no elefante |
| 5 | O que fica dentro… uma vez | T5 Comparação-chave | Adesivo (dois lados) | A gravata sai do repita e gruda embaixo; as gravatas a mais voltam para a caixa e sobra uma; dois quadros: **DENTRO: repete** · **FORA: uma vez**, um por vez, com 2 s de respiro | split text |
| 6 | Próximo!… era escolher | T2 Novo problema | Personagem atuando | O porco-espinho não cabe na porta; a escova encosta e fica cheia de espinhos (ele acha graça, nada dói); a escova parece um cacto num vaso | motion blur na escova |
| 7 | Para escolher… os dois juntos | T5 Conceito | Tela viva + dois corredores | O bloco **se espinhos faça chuveirinho senão escova**; a máquina ganha dois braços, chuveirinho e escova; só um acende por vez; SELEÇÃO; a vaga ESCOLHER acende | mask reveal em SELEÇÃO |
| 8 | E quem decide?… ela é falsa | T5 Conceito | Adesivo | A pergunta TEM ESPINHOS?; porco-espinho: SIM = VERDADEIRO; elefante: NÃO = FALSO; um de cada vez, com o braço certo aceso | mask reveal em CONDIÇÃO |
| 9 | E como a máquina sabe?… no banho | T7 Tela viva | Editor + máquina | “definir espinhos para verdadeiro”; o bloco redondo **espinhos** sai da gaveta 📦 Variáveis e entra na boca do se; chuveirinho; o porco-espinho canta | glow no bloco redondo |
| 10 | Toc, toc!… O teto abriu | T11 Número | Cenário em corte + régua | Cabeça da girafa por cima do teto; régua na parede, com a marca 3; a gaveta ⚖️ Comparar com =, > e <; “altura > 3”, com altura 5; VERDADEIRO; o teto se abre | **plano assinatura:** a câmera sobe pelo pescoço |
| 11 | E o elefante voltou… Verdadeiro! | T12 Descoberta | Personagem + tela | Topete novo; a régua marca 3 na cabeça; 3 > 3: FALSO; o teto fica parado e o topete amassa; a Lara troca > por ≥; 3 ≥ 3: VERDADEIRO; o teto abre e o topete salta de volta | holofote no sinal |
| 12 | Também existe… atchim! | T5 → suspense | Tela viva → personagem | O bloco **se espirrou faça lenço**, sem senão (o primeiro da gaveta 🔀 Se); girafa parada: a tela fica vazia; a tromba do elefante incha, incha… | câmera lenta aproximando |
| 13 | Da tromba… Missão cumprida! | T14 Vitória | Personagem feliz | O patinho sai voando e pousa na cabeça do Bruno; espuma em todo mundo; chuva de lenços; REPETIR ✓ e ESCOLHER ✓; elefante e porco-espinho de gravata, uma cada um; a girafa sem gravata, porque nenhuma linha “gravata” rodou para ela | pullback (1/2) · motion blur no patinho |
| 14 | Onde eu uso isso?… fim de jogo! | T15 Onde eu uso | Adesivos do dia a dia | Três adesivos: polichinelos com contador até 10; termômetro caindo e o casaco; jogo inventado com a vida zerando e FIM DE JOGO | wipe na entrada |
| 15 | Agora é com vocês… | T16 Chamada final | Cartão final animado | Botão “▶ Missão 2”, clique, estouro; a dupla bate as mãos; **despedida do mundo:** o patinho passa de barquinho na espuma: quém! | — |

**Contagem:** 16 cenas · 552 palavras. **Efeitos:** pullback 1/2 · match cut 0/2 · track matte 1/1 · glitch 0/2. **Câmera:** subir pela pilha (2), aproximar no elefante (4), subir pelo pescoço da girafa (10, assinatura), aproximar na tromba (12), afastar (13).
**Personagem em cena:** 1, 2, 3, 4, 5 (Bruno arrastando a gravata), 6, 7, 9, 10, 11, 12, 13, 15 (13 de 16).
**Termos e onde são explicados:** programa (1) · repetição, laço (3) · dentro e fora (5) · seleção, se, faça, senão (7) · condição, verdadeiro, falso (8) · informação com nome (9) · comparar (10) · maior ou igual (11) · se sem senão (12).
**Perguntas rápidas:** 1 → cenas 3 e 5 · 2 → cenas 3 e 7 · 3 → cena 8 · 4 → cena 5 · 5 → cena 10 (mesma ideia, com outros números).
**Legenda (trocas):** nenhuma necessária.

**Testes da metáfora:** a escova roda uma vez por linha “esfrega” da tela: seis linhas, seis esfregadas · o se segue **um** caminho só: chuveirinho e escova nunca molham juntos · 3 > 3 é falso e 3 ≥ 3 é verdadeiro (conferido no motor) · a régua marca a altura **sem** o topete, como a voz diz.

**Cuidados de montagem:**
- Contar: seis esfregadas, seis gravatas (cena 4), uma gravata (da 5 em diante). O elefante volta na 11 com **uma** gravata e o topete novo.
- O elefante cabe embaixo do teto (3 metros), sem topete, nas cenas 1 a 5. O teto é o mesmo do começo ao fim.
- Na 12, com a girafa, a Tela do programa fica **vazia**; “lenço” só aparece na 13.
- O patinho não aparece antes da 13: antes disso, só o som e um calombinho na tromba.
- O sinal ≥ aparece grande por pelo menos 3 s; o mesmo com >.
- Bolha de sabão é só detalhe de fundo (o mundo das bolhas é do 8º ano).

**Segurança:** a dupla fica atrás de um vidro, com capa e galocha; ninguém entra na máquina nem sobe no bicho; nada de tomada perto da água; o porco-espinho não machuca ninguém.
**Peças 3D sugeridas (só objetos):** patinho de borracha, escova, gravata.

**Dúvidas (para o professor):**
1. Troquei o dragão padeiro pelo lava-rápido (motivo no começo do mapa).
2. O exemplo “se chover, levo guarda-chuva” da apostila é quase a resposta do Básico 2; a voz usa “se esfriar, visto o casaco”.
3. A tabela da apostila mostra quatro comparações; a gaveta do editor tem seis (também ≠ e ≤). O vídeo fala de igual, maior, menor e maior ou igual, como na apostila.
4. As alturas (elefante com 3 metros, girafa com 5) são as dos bichos do vídeo e combinam com as medidas reais desses animais.

## O que mudou na montagem (31/12/2026)
- **Cenário único:** o mesmo lava-rápido em todas as cenas, com escala fixa: 1 metro = 165 px. O teto fica na marca de 3 m, o elefante tem exatamente 3 m sem o topete, e a girafa tem 5 m até a ponta dos chifrinhos. A régua fica na parede desde a cena 1; os números entram na cena 10.
- **Tela, programa e painel sempre no mesmo lugar:** painel A MÁQUINA SABE no alto, Tela do programa à direita, programa à esquerda. Ao montar, o editor abre grande, com as gavetas Mostrar, Repita, Se, Comparar e Variáveis; ao rodar, ele encolhe. Nada roda antes do clique em ▶ Rodar.
- **ESCOLHER:** o nome aparece apagado no fim da cena 6, quando a voz o diz (“o que ela não sabia era escolher”), e só acende na 7. Os ✓ dos dois entram na 13.
- **Esfregadas:** seis lugares (orelha, outra orelha, tromba e cabeça, costas, barriga, patas). Na cena 3, o programa novo começa do primeiro lugar, então a orelha já limpa é esfregada de novo: seis linhas, seis esfregadas.
- **Cena 3:** o bloco sai da gaveta com 3, como no editor de verdade, e muda para 6 em “seis”.
- **Cena 5:** a primeira parte mostra o programa ainda com a gravata dentro (seis voltas) e o lugar de fora vazio. Quando o programa roda de novo, as seis gravatas voltam para a caixa e chega uma.
- **Cena 6:** a máquina cumpre o programa inteiro da cena 5: seis esfregadas e uma gravata no porco-espinho. Por isso ele também termina com uma gravata. Saiu a ideia de não caber na porta (a voz não fala dela); um ônibus tracejado do mesmo comprimento prova o tamanho. Os espinhos ficam no vaso, e a escova sai limpa.
- **Cena 7:** a vaga do se mostra “tem espinhos?”; o bloco redondo só entra nela na 9. Na demonstração dos dois braços só a lâmpada acende: não sai água, porque nada foi rodado.
- **Cena 10:** a girafa espera do lado de fora, no portão dos fundos, com a cabeça acima do teto. O plano sobe das patas até a cabeça.
- **Cena 11:** o elefante também é medido do lado de fora: a cabeça na linha de 3 m e só o topete passando do teto. Ele entra, o teto continua fechado, e o topete amassa. O sinal ≥ aparece grande no editor e depois na conta, com um holofote.
- **Cena 12:** o bloco começa com senão e perde essa parte em “sem senão”. Aparece “definir espirrou para falso” com a girafa e “para verdadeiro” na 13. A Tela do programa fica vazia; o “nada!” está fora dela.
- **Quém:** som também nas pausas das cenas 5 e 11, com o calombinho mexendo. O patinho só aparece na 13.
- **Efeitos:** pullback 1/2 (13) · match cut 0/2 · letra-janela 1 · glitch 0 · holofote 1 (11) · rastro nas gravatas e no patinho. Nenhuma peça 3D, nenhum emoji do sistema.
- **Transições:** 1, 5, 6, 8, 9, 10, 11, 14 e 15; por dentro, nas cenas 5 e 7. As outras continuam no mesmo lugar.
- **Personagem em cena:** 15 de 16 (só a 8 fica com a máquina, o porco-espinho e o elefante).
- **Cada quadro começa com o pincel zerado:** 24 tempos pedidos sozinhos, em página nova, saíram idênticos aos pedidos em sequência.

### Depois do júri (31/12/2026, nota 8,3)
1. **Voltas (3 e 5):** o contador para no 6, com ✓, até a cena acabar.
2. **10 → 11:** transição de verdade (a 11 varre a 10); a Tela do programa já começa vazia para o cliente novo.
3. **Girafa sem gravata** do começo ao fim: gravata só nasce de uma linha da Tela do programa.
4. **“VERDADEIRO!” (13)** menor e à esquerda, longe do focinho.
5. **Selo e girafa:** ela fica mais à esquerda, abaixa a cabeça antes do espirro e só volta com a espuma. A câmera do espirro é uma só nas cenas 12 e 13, sem salto.
6. **Girafa (10):** a dupla sai do quadro na subida, e o plano aberto mostra os dois inteiros, acima da legenda.
7. **Borda esquerda:** Lara inteira ou fora do quadro nas cenas 4, 6, 12 e 13.
8. **Gavetas** com coluna mais larga. 9. **Blocos** menores no editor grande, longe da borda, também ao arrastar.
10. **FALSO (12):** entra em “falsa”; seta, FALSO e “não faz nada” ficam até 213,2 s.
11. **Casaco** com mangas. 12. **Título** com espaço claro entre REPITA, E e SE.
- **Outros:** placa com folga no acento; títulos das cenas 3, 7 e 8 mais baixos; coluna DENTRO/FORA longe da borda; estrelinhas só no corpo do elefante; espuma some aos poucos (9); o 5 voa da régua até “definir altura” (10); topete com mechas; passo do elefante antes de entrar (11); arco do patinho mais baixo; polichinelos mais calmos, com o 10 antes do cartão do frio; “visto o casaco” junto de SELEÇÃO; asteroides somem no FIM DE JOGO; porco-espinho inteiro na comemoração, e a máquina levanta a escova; blocos da janela pequena com 28 px; a caixa de gravatas sai de vez na passagem da 9 para a 10.

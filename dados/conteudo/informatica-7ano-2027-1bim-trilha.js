/* Gerado automaticamente por ferramentas/gerar_conteudo.py a partir de fontes/informatica-7ano-2027-1bim-trilha.md.
   Para mudar o texto, edite a fonte e rode o script de novo. */
PORTAL.registrarConteudo("informatica-7ano-2027-1bim-trilha", {
 "titulo": "Apostila de Informática – 7º Ano – 1º Bimestre de 2027 · Trilha Passo a Passo",
 "comoUsar": [
  {
   "t": "p",
   "h": "Neste bimestre você vai <strong>programar</strong>, montando blocos aqui no portal. São <strong>6 missões</strong>. Se sobrar aula, tem <strong>2 missões extras</strong>. Antes da prova tem a <strong>🔁 Revisão</strong>. São as mesmas missões da sua turma."
  },
  {
   "t": "tabela",
   "cab": [
    "Missão",
    "Tema"
   ],
   "linhas": [
    [
     "🧱 Missão 1 – Programar com blocos: sequência, repetição e seleção",
     "Pensamento Computacional"
    ],
    [
     "📝 Missão 2 – Listas no programa",
     "Pensamento Computacional"
    ],
    [
     "🗂️ Missão 3 – Registros: a ficha de cada coisa",
     "Pensamento Computacional"
    ],
    [
     "🐞 Missão 4 – Depurar: achar e consertar erros",
     "Pensamento Computacional"
    ],
    [
     "🧩 Missão 5 – Decompor e reaproveitar",
     "Pensamento Computacional"
    ],
    [
     "👥 Missão 6 – Programar em dupla",
     "Pensamento Computacional"
    ],
    [
     "🔍 Missão 7 – Extra: Desafios de depuração",
     "Pensamento Computacional"
    ],
    [
     "❓ Missão 8 – Extra: O placar do quiz",
     "Pensamento Computacional"
    ],
    [
     "🔁 Revisão para a prova",
     "Todas as missões estudadas"
    ]
   ]
  },
  {
   "t": "p",
   "h": "<strong>Como funciona o editor de blocos:</strong>"
  },
  {
   "t": "tabela",
   "cab": [
    "Parte",
    "Para que serve"
   ],
   "linhas": [
    [
     "🗄️ Gavetas (à esquerda)",
     "Guardam os blocos. Clique numa gaveta e arraste o bloco para a área branca"
    ],
    [
     "🧱 Área branca",
     "Onde você monta o programa, encaixando um bloco embaixo do outro"
    ],
    [
     "▶️ Rodar o programa",
     "O computador faz os blocos de cima para baixo"
    ],
    [
     "📺 Tela do programa",
     "Mostra o que o programa escreveu. O portal confere se está certo"
    ]
   ]
  },
  {
   "t": "p",
   "h": "<strong>Como funciona a Trilha Passo a Passo:</strong>"
  },
  {
   "t": "lista",
   "ord": false,
   "itens": [
    {
     "nivel": 0,
     "h": "👣 Faça <strong>um passo de cada vez</strong>."
    },
    {
     "nivel": 0,
     "h": "🧱 Nos programas, quase tudo <strong>já vem montado</strong>: você muda só um pedacinho."
    },
    {
     "nivel": 0,
     "h": "✅ Clique em <strong>Verificar</strong> (ou <strong>▶️ Rodar</strong>) quando terminar cada atividade."
    },
    {
     "nivel": 0,
     "h": "🔊 Quer ouvir o texto? Clique em <strong>Ouvir</strong>."
    },
    {
     "nivel": 0,
     "h": "⏸️ Cansou? Pode parar e descansar um pouco. Tudo fica salvo."
    },
    {
     "nivel": 0,
     "h": "🎉 No fim do Básico aparece a faixa <strong>✅ Básico concluído</strong>. Tudo fica registrado sozinho para o professor."
    }
   ]
  },
  {
   "t": "p",
   "h": "🔎 <strong>Todas as respostas estão aqui na apostila.</strong> Errou? Leia de novo com calma e tente outra vez. Você consegue!"
  },
  {
   "t": "p",
   "h": "<strong>Regra importante:</strong> quem conclui o Básico (aparece a faixa verde <strong>✅ Básico concluído</strong>) já pode ficar com os jogos livres no final da aula. 🎮"
  }
 ],
 "missoes": [
  {
   "id": "m1",
   "icone": "🧱",
   "titulo": "Missão 1 – Programar com blocos: sequência, repetição e seleção",
   "objetivo": "montar programas com blocos usando sequência, repetição e seleção.",
   "comecar": [
    {
     "t": "p",
     "h": "Um <strong>algoritmo</strong> é uma lista de <strong>passos em ordem para resolver um problema</strong>, como uma receita. Um <strong>programa</strong> é o algoritmo escrito de um jeito que o computador entende. Aqui, os passos são <strong>blocos</strong> que se encaixam como peças de montar."
    },
    {
     "t": "p",
     "h": "O computador lê os blocos <strong>de cima para baixo</strong>, um de cada vez:"
    },
    {
     "t": "tabela",
     "cab": [
      "Bloco",
      "O que faz",
      "Exemplo"
     ],
     "linhas": [
      [
       "📺 mostrar na tela",
       "Escreve uma mensagem na Tela do programa",
       "mostrar na tela “Olá!” → aparece Olá!"
      ],
      [
       "🔁 repita 3 vezes",
       "Faz os blocos de dentro várias vezes",
       "repita 3 vezes: mostrar “pulo” → pulo, pulo, pulo"
      ],
      [
       "🔀 se … faça … senão",
       "Escolhe um caminho",
       "se nota ≥ 5, mostrar “passou”; senão, mostrar “recuperação”"
      ]
     ]
    },
    {
     "t": "p",
     "h": "São três ideias:"
    },
    {
     "t": "tabela",
     "cab": [
      "Ideia",
      "No bloco",
      "Na vida"
     ],
     "linhas": [
      [
       "➡️ Sequência",
       "Um bloco embaixo do outro",
       "Acordar, escovar os dentes, tomar café"
      ],
      [
       "🔁 Repetição",
       "Blocos dentro do <strong>repita</strong>",
       "Fazer 10 polichinelos"
      ],
      [
       "🔀 Seleção",
       "Blocos dentro do <strong>se</strong>",
       "Se chover, levar guarda-chuva; senão, levar boné"
      ]
     ]
    },
    {
     "t": "p",
     "h": "<strong>Atenção à ordem:</strong> se o “mostrar ‘fim’” ficar <strong>dentro</strong> do repita, ele aparece 3 vezes; se ficar <strong>embaixo</strong> do repita (fora dele), aparece só 1 vez."
    },
    {
     "t": "p",
     "h": "Uma <strong>variável</strong> é uma caixinha com nome que guarda um valor: <strong>definir nota para 7</strong> guarda 7 na caixinha “nota”."
    },
    {
     "t": "p",
     "h": "Para <strong>mudar</strong> o valor da caixinha, use <strong>alterar … por</strong>: <strong>alterar vidas por -1</strong> tira 1 (3 vira 2). É assim que os jogos contam as vidas."
    }
   ],
   "termos": [
    {
     "termo": "Algoritmo",
     "rotulo": "<strong>Algoritmo</strong>",
     "def": "lista de passos em ordem para resolver um problema, como uma receita."
    },
    {
     "termo": "Programa",
     "rotulo": "<strong>Programa</strong>",
     "def": "passos escritos numa linguagem que o computador entende. Todo aplicativo e todo jogo é um programa."
    },
    {
     "termo": "Bloco",
     "rotulo": "<strong>Bloco</strong>",
     "def": "peça do editor que dá uma ordem ao computador. Os blocos se encaixam."
    },
    {
     "termo": "Rodar",
     "rotulo": "<strong>Rodar</strong> (ou <strong>executar</strong>)",
     "def": "fazer o computador seguir os blocos, de cima para baixo."
    },
    {
     "termo": "Repetição",
     "rotulo": "<strong>Repetição</strong>",
     "def": "fazer os blocos de dentro várias vezes, com o <strong>repita</strong>."
    },
    {
     "termo": "Seleção",
     "rotulo": "<strong>Seleção</strong>",
     "def": "escolher o caminho com <strong>se … faça … senão</strong>."
    },
    {
     "termo": "Variável",
     "rotulo": "<strong>Variável</strong>",
     "def": "caixinha com nome que guarda um valor."
    }
   ],
   "ondeUso": {
    "itens": [
     "O <strong>despertador</strong> é um programa com seleção: se for 6h, então toca.",
     "Nos <strong>jogos</strong>, a vida do personagem é uma variável: começa em 3 e diminui.",
     "A <strong>máquina de lavar</strong> segue uma sequência: molhar, bater, enxaguar."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "O computador lê os blocos de cima para baixo.",
    "O bloco repita serve para escolher um caminho.",
    "Uma variável é uma caixinha com nome que guarda um valor."
   ],
   "resumo": {
    "texto": "O **programa** é feito de **blocos**, lidos de cima para baixo. **Sequência**: um bloco depois do outro. **Repetição**: o **repita** faz várias vezes. **Seleção**: o **se** escolhe o caminho. Dentro ou fora do repita muda o resultado. **Variável** é uma caixinha com nome.",
    "chaves": [
     "programa",
     "bloco",
     "rodar",
     "sequência",
     "repetição",
     "seleção",
     "variável"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m2",
   "icone": "📝",
   "titulo": "Missão 2 – Listas no programa",
   "objetivo": "criar uma lista, pegar um item pela posição e saber o tamanho da lista.",
   "comecar": [
    {
     "t": "p",
     "h": "A <strong>lista</strong> é <strong>uma variável só</strong> que guarda <strong>vários itens em ordem</strong>."
    },
    {
     "t": "p",
     "h": "Cada item tem uma <strong>posição</strong>, contada a partir do <strong>1</strong>:"
    },
    {
     "t": "tabela",
     "cab": [
      "Posição",
      "1",
      "2",
      "3",
      "4"
     ],
     "linhas": [
      [
       "Item da lista <strong>frutas</strong>",
       "maçã",
       "uva",
       "caju",
       "açaí"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Com a lista, o programa consegue:"
    },
    {
     "t": "tabela",
     "cab": [
      "Bloco",
      "O que faz",
      "Com a lista frutas"
     ],
     "linhas": [
      [
       "na lista … obter nº",
       "Pega o item de uma posição",
       "item nº 3 → <strong>caju</strong>"
      ],
      [
       "tamanho de",
       "Conta quantos itens a lista tem",
       "tamanho de frutas → <strong>4</strong>"
      ],
      [
       "👉 para cada item … na lista",
       "Repete os blocos <strong>uma vez para cada item</strong>",
       "mostra maçã, uva, caju, açaí"
      ]
     ]
    }
   ],
   "termos": [
    {
     "termo": "Lista",
     "rotulo": "<strong>Lista</strong>",
     "def": "variável que guarda vários itens em ordem, como a lista de chamada."
    },
    {
     "termo": "Item",
     "rotulo": "<strong>Item</strong>",
     "def": "cada valor guardado na lista."
    },
    {
     "termo": "Posição",
     "rotulo": "<strong>Posição</strong>",
     "def": "o número do lugar do item na lista. Aqui começa no 1."
    },
    {
     "termo": "Tamanho",
     "rotulo": "<strong>Tamanho</strong>",
     "def": "quantos itens a lista tem."
    },
    {
     "termo": "Para cada",
     "rotulo": "<strong>Para cada</strong>",
     "def": "bloco que passa por todos os itens da lista, um de cada vez."
    }
   ],
   "ondeUso": {
    "itens": [
     "A <strong>playlist</strong> é uma lista de músicas.",
     "O <strong>carrinho da loja on-line</strong> é uma lista de produtos.",
     "A <strong>lista de chamada</strong> da escola tem um nome em cada posição."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "Uma lista guarda vários itens numa variável só.",
    "Na lista maçã, uva, caju, o item da posição 2 é maçã.",
    "O bloco tamanho de mostra quantos itens a lista tem."
   ],
   "resumo": {
    "texto": "A **lista** guarda vários **itens** em ordem. Cada item tem uma **posição** (começa no 1). O programa pega um item pela posição, conta o **tamanho** e passa por todos com o **para cada**.",
    "chaves": [
     "lista",
     "item",
     "posição",
     "tamanho",
     "para cada"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m3",
   "icone": "🗂️",
   "titulo": "Missão 3 – Registros: a ficha de cada coisa",
   "objetivo": "guardar várias informações sobre uma coisa só numa ficha com campos.",
   "comecar": [
    {
     "t": "p",
     "h": "Para guardar <strong>várias informações diferentes sobre uma coisa só</strong>, como nome, idade e turma de um aluno, usamos um <strong>registro</strong>: uma <strong>ficha</strong> com <strong>campos</strong>."
    },
    {
     "t": "tabela",
     "cab": [
      "Ficha (registro) do aluno",
      ""
     ],
     "linhas": [
      [
       "campo <strong>nome</strong>",
       "Ana"
      ],
      [
       "campo <strong>idade</strong>",
       "12"
      ],
      [
       "campo <strong>turma</strong>",
       "7A"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Cada campo tem um <strong>nome</strong> (idade) e um <strong>valor</strong> (12)."
    },
    {
     "t": "p",
     "h": "<strong>Lista × registro:</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "",
      "📝 Lista",
      "🗂️ Registro (ficha)"
     ],
     "linhas": [
      [
       "Guarda",
       "Vários itens parecidos",
       "Várias informações de uma coisa só"
      ],
      [
       "Acha pela",
       "Posição (1, 2, 3…)",
       "Nome do campo (nome, idade…)"
      ],
      [
       "Exemplo",
       "Nomes da turma",
       "Os dados de um aluno"
      ]
     ]
    }
   ],
   "termos": [
    {
     "termo": "Registro",
     "rotulo": "<strong>Registro</strong>",
     "def": "várias informações sobre uma mesma coisa, guardadas juntas. Aqui chamamos de <strong>ficha</strong>."
    },
    {
     "termo": "Campo",
     "rotulo": "<strong>Campo</strong>",
     "def": "cada informação da ficha, com um nome (idade) e um valor (12)."
    },
    {
     "termo": "Valor",
     "rotulo": "<strong>Valor</strong>",
     "def": "o que está guardado no campo."
    },
    {
     "termo": "Cadastro",
     "rotulo": "<strong>Cadastro</strong>",
     "def": "conjunto de fichas, como o cadastro dos alunos da escola."
    }
   ],
   "ondeUso": {
    "itens": [
     "O <strong>contato do celular</strong> é uma ficha: nome, telefone, aniversário.",
     "No <strong>jogo</strong>, cada personagem tem uma ficha: nome, vida, força.",
     "Na <strong>secretaria da escola</strong>, cada aluno tem uma ficha de matrícula."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "Um registro guarda várias informações sobre uma mesma coisa.",
    "Num registro, achamos a informação pela posição 1, 2, 3.",
    "O contato do celular é um exemplo de registro."
   ],
   "resumo": {
    "texto": "O **registro** (ficha) guarda várias informações sobre uma coisa só. Cada informação é um **campo**, com **nome** e **valor**. Na lista achamos pela **posição**; no registro, pelo **nome do campo**.",
    "chaves": [
     "registro",
     "ficha",
     "campo",
     "valor",
     "cadastro"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m4",
   "icone": "🐞",
   "titulo": "Missão 4 – Depurar: achar e consertar erros",
   "objetivo": "achar e consertar erros nos programas, testando e comparando.",
   "comecar": [
    {
     "t": "p",
     "h": "Todo programador erra! Um erro no programa se chama <strong>bug</strong> (inseto, em inglês). Achar e consertar o erro é <strong>depurar</strong>."
    },
    {
     "t": "p",
     "h": "Os erros mais comuns:"
    },
    {
     "t": "tabela",
     "cab": [
      "Erro",
      "O que acontece",
      "Exemplo"
     ],
     "linhas": [
      [
       "🔃 Ordem trocada",
       "Os passos saem fora de ordem",
       "mostrar “fim” antes do repita"
      ],
      [
       "📦 Bloco no lugar errado",
       "Dentro em vez de fora",
       "“fim” dentro do repita aparece 3 vezes"
      ],
      [
       "🔢 Número errado",
       "Repete demais ou de menos",
       "repita 4 em vez de 3"
      ],
      [
       "⚖️ Condição trocada",
       "Escolhe o caminho errado",
       "se temperatura &lt; 30, mostrar “Beba bastante água!”"
      ]
     ]
    },
    {
     "t": "p",
     "h": "<strong>O método do detetive 🕵️ (4 passos):</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "Passo",
      "O que fazer"
     ],
     "linhas": [
      [
       "1. Rodar",
       "Aperte ▶️ e veja o que aparece"
      ],
      [
       "2. Comparar",
       "Compare com o que <strong>devia</strong> aparecer"
      ],
      [
       "3. Achar",
       "Procure o bloco do erro"
      ],
      [
       "4. Mudar uma coisa só e testar de novo",
       "Uma mudança por vez"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Por que mudar uma coisa só? <strong>Para saber o que resolveu</strong> o erro."
    }
   ],
   "termos": [
    {
     "termo": "Bug",
     "rotulo": "<strong>Bug</strong>",
     "def": "em inglês, “inseto”: um erro no programa."
    },
    {
     "termo": "Depurar",
     "rotulo": "<strong>Depurar</strong>",
     "def": "achar e consertar os erros de um programa."
    },
    {
     "termo": "Testar",
     "rotulo": "<strong>Testar</strong>",
     "def": "rodar o programa para ver se ele faz o que devia."
    },
    {
     "termo": "Condição",
     "rotulo": "<strong>Condição</strong>",
     "def": "a pergunta que o <strong>se</strong> faz para escolher o caminho. Exemplo: nota é 5 ou mais?"
    },
    {
     "termo": "Resultado esperado",
     "rotulo": "<strong>Resultado esperado</strong>",
     "def": "o que o programa <strong>devia</strong> mostrar."
    }
   ],
   "ondeUso": {
    "itens": [
     "Quando um <strong>aplicativo atualiza</strong> “com correções de erros”, alguém depurou o programa.",
     "Quando a <strong>receita</strong> dá errado, você procura o que fez diferente.",
     "Nos <strong>jogos</strong>, os testadores procuram bugs antes de lançar."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "Bug é um erro no programa.",
    "Para depurar, o melhor é mudar tudo de uma vez.",
    "Comparar o que apareceu com o que devia aparecer ajuda a achar o erro."
   ],
   "resumo": {
    "texto": "Erro no programa é **bug**; consertar é **depurar**. Método do detetive: **rodar**, **comparar** com o esperado, **achar** o bloco e **mudar uma coisa só**.",
    "chaves": [
     "bug",
     "depurar",
     "testar",
     "resultado esperado"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m5",
   "icone": "🧩",
   "titulo": "Missão 5 – Decompor e reaproveitar",
   "objetivo": "dividir um problema grande em partes e usar um bloco próprio mais de uma vez.",
   "comecar": [
    {
     "t": "p",
     "h": "Problema grande assusta. O segredo é <strong>decompor</strong>: dividir em partes menores."
    },
    {
     "t": "p",
     "h": "<strong>Exemplo: organizar a festa da turma</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "Parte",
      "Quem resolve"
     ],
     "linhas": [
      [
       "🎈 Decoração",
       "Grupo 1"
      ],
      [
       "🍰 Comida",
       "Grupo 2"
      ],
      [
       "🎵 Música",
       "Grupo 3"
      ],
      [
       "🎮 Brincadeiras",
       "Grupo 4"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Quando uma parte <strong>se repete</strong>, criamos um <strong>bloco nosso</strong> com nome: ele é escrito <strong>uma vez só</strong> e <strong>chamado</strong> quando precisar. Isso é <strong>reaproveitar</strong>."
    },
    {
     "t": "p",
     "h": "<strong>Exemplo: a música com refrão</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "Sem bloco próprio",
      "Com o bloco <strong>refrão</strong>"
     ],
     "linhas": [
      [
       "verso 1 · la la la · verso 2 · la la la",
       "criar o bloco <strong>refrão</strong> (la la la) uma vez só; programa: verso 1 · <strong>refrão</strong> · verso 2 · <strong>refrão</strong>"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Mudou o refrão? Muda <strong>dentro do bloco</strong>, uma vez só, e vale em todos os lugares."
    }
   ],
   "termos": [
    {
     "termo": "Decompor",
     "rotulo": "<strong>Decompor</strong>",
     "def": "dividir um problema grande em partes menores."
    },
    {
     "termo": "Reaproveitar",
     "rotulo": "<strong>Reaproveitar</strong>",
     "def": "usar de novo uma parte que já está pronta."
    },
    {
     "termo": "Bloco próprio",
     "rotulo": "<strong>Bloco próprio</strong>",
     "def": "blocos que você junta e dá um nome. Fica na gaveta 🧩 Meus blocos."
    },
    {
     "termo": "Chamar",
     "rotulo": "<strong>Chamar</strong>",
     "def": "usar o bloco próprio no programa."
    }
   ],
   "ondeUso": {
    "itens": [
     "Num <strong>trabalho em grupo</strong>, cada um faz uma parte.",
     "Na <strong>fábrica de carros</strong>, cada setor monta uma parte.",
     "O <strong>refrão</strong> de uma música é cantado várias vezes, mas foi escrito uma vez só."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "Decompor é dividir um problema grande em partes menores.",
    "O bloco próprio precisa ser escrito de novo cada vez que é usado.",
    "Chamar o bloco é usar o bloco no programa."
   ],
   "resumo": {
    "texto": "**Decompor** é dividir o problema em partes. A parte que se repete vira um **bloco próprio**, escrito uma vez e **chamado** quando precisar: isso é **reaproveitar**.",
    "chaves": [
     "decompor",
     "reaproveitar",
     "bloco próprio",
     "chamar"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m6",
   "icone": "👥",
   "titulo": "Missão 6 – Programar em dupla",
   "objetivo": "programar em dupla com os papéis de piloto e navegador.",
   "comecar": [
    {
     "t": "p",
     "h": "Programadores trabalham muito em <strong>dupla</strong>: um computador, duas cabeças e dois <strong>papéis</strong>:"
    },
    {
     "t": "tabela",
     "cab": [
      "Papel",
      "O que faz",
      "O que NÃO faz"
     ],
     "linhas": [
      [
       "🕹️ Piloto",
       "Fica com o mouse e o teclado e monta os blocos",
       "Não decide tudo sozinho"
      ],
      [
       "🧭 Navegador",
       "Lê, pensa no próximo passo e confere cada bloco",
       "Não pega o mouse"
      ]
     ]
    },
    {
     "t": "p",
     "h": "<strong>A cada 10 minutos, troquem de papel!</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "Passo",
      "O que a dupla faz"
     ],
     "linhas": [
      [
       "1. 📝 Planejar",
       "Ler o problema juntos"
      ],
      [
       "2. 🧱 Montar",
       "O piloto monta; o navegador confere"
      ],
      [
       "3. ▶️ Testar",
       "Rodar depois de cada parte"
      ],
      [
       "4. 🔄 Trocar",
       "Trocar de papel"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Falem com respeito: o erro é <strong>da dupla</strong>, não de um só."
    }
   ],
   "termos": [
    {
     "termo": "Programação em dupla",
     "rotulo": "<strong>Programação em dupla</strong>",
     "def": "duas pessoas programando juntas no mesmo computador."
    },
    {
     "termo": "Piloto",
     "rotulo": "<strong>Piloto</strong>",
     "def": "quem fica com o mouse e o teclado e monta os blocos."
    },
    {
     "termo": "Navegador da dupla",
     "rotulo": "<strong>Navegador</strong> (na dupla)",
     "def": "quem lê, planeja e confere, sem mexer no mouse."
    },
    {
     "termo": "Revezar",
     "rotulo": "<strong>Revezar</strong>",
     "def": "trocar de papel de tempos em tempos."
    }
   ],
   "ondeUso": {
    "itens": [
     "No <strong>carro</strong>, o motorista dirige e quem está ao lado olha o mapa.",
     "Num <strong>jogo cooperativo</strong>, cada um tem uma função no time.",
     "Nas <strong>empresas de tecnologia</strong>, programar em dupla ajuda a errar menos."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "O piloto fica com o mouse e monta os blocos.",
    "O navegador pega o mouse sempre que quiser.",
    "Na programação em dupla, os papéis devem ser revezados."
   ],
   "resumo": {
    "texto": "O **piloto** monta os blocos; o **navegador** lê e confere, sem pegar o mouse. Os dois **revezam** a cada 10 minutos: **planejar**, **montar**, **testar** e **trocar**.",
    "chaves": [
     "programação em dupla",
     "piloto",
     "navegador",
     "revezar"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m7",
   "icone": "🔍",
   "titulo": "Missão 7 – Extra: Desafios de depuração",
   "objetivo": "usar o método do detetive para consertar programas com listas e fichas.",
   "comecar": [
    {
     "t": "p",
     "h": "Hoje é dia de detetive 🕵️! Use o método da Missão 4: <strong>rodar</strong>, <strong>comparar</strong>, <strong>achar</strong> e <strong>mudar uma coisa só</strong>."
    },
    {
     "t": "p",
     "h": "<strong>Pistas dos erros:</strong>"
    },
    {
     "t": "tabela",
     "cab": [
      "Pista",
      "Erro provável"
     ],
     "linhas": [
      [
       "Apareceu o item errado da lista",
       "Posição errada (lembre: começa no 1)"
      ],
      [
       "Apareceu “(sem idade)”",
       "O nome do campo está diferente (idade × idadee)"
      ]
     ]
    }
   ],
   "termos": [
    {
     "termo": "Pista",
     "rotulo": "<strong>Pista</strong>",
     "def": "o sinal que ajuda a achar o erro."
    },
    {
     "termo": "Hipótese",
     "rotulo": "<strong>Hipótese</strong>",
     "def": "o seu palpite sobre onde está o erro."
    },
    {
     "termo": "Corrigir",
     "rotulo": "<strong>Corrigir</strong>",
     "def": "mudar o programa para ele fazer o que devia."
    }
   ],
   "ondeUso": {
    "itens": [
     "O <strong>mecânico</strong> testa uma peça de cada vez até achar o defeito.",
     "O <strong>médico</strong> faz perguntas e exames até descobrir a doença.",
     "Na <strong>conta errada</strong>, você refaz passo a passo para achar onde errou."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "Se apareceu o item errado da lista, a posição pode estar errada.",
    "Uma hipótese é um palpite sobre onde está o erro.",
    "Mudar tudo de uma vez ajuda a saber o que resolveu."
   ],
   "resumo": {
    "texto": "Pistas: item errado = **posição** errada; “(sem idade)” = **nome do campo** diferente. A **hipótese** é o palpite que você testa, mudando uma coisa de cada vez.",
    "chaves": [
     "pista",
     "hipótese",
     "corrigir",
     "posição",
     "campo"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "m8",
   "icone": "❓",
   "titulo": "Missão 8 – Extra: O placar do quiz",
   "objetivo": "contar os acertos de um quiz com uma variável contadora.",
   "comecar": [
    {
     "t": "p",
     "h": "Todo jogo de perguntas (<strong>quiz</strong>) precisa de um programa que <strong>confere as respostas</strong> e <strong>conta os pontos</strong>."
    },
    {
     "t": "p",
     "h": "O programa compara duas listas, posição por posição:"
    },
    {
     "t": "tabela",
     "cab": [
      "Posição",
      "1",
      "2",
      "3",
      "4"
     ],
     "linhas": [
      [
       "Lista <strong>gabarito</strong> (respostas certas)",
       "B",
       "A",
       "D",
       "C"
      ],
      [
       "Lista <strong>respostas</strong> (do jogador)",
       "B",
       "C",
       "D",
       "C"
      ],
      [
       "Acertou?",
       "✅",
       "❌",
       "✅",
       "✅"
      ]
     ]
    },
    {
     "t": "p",
     "h": "Resposta igual ao gabarito: <strong>✅ Acertou</strong>. Resposta diferente: <strong>❌ Errou</strong>."
    },
    {
     "t": "p",
     "h": "Para contar os acertos usamos um <strong>contador</strong>: uma variável que começa em <strong>0</strong> e <strong>aumenta 1</strong> a cada acerto. Aqui são <strong>3 acertos</strong>."
    }
   ],
   "termos": [
    {
     "termo": "Quiz",
     "rotulo": "<strong>Quiz</strong>",
     "def": "jogo de perguntas e respostas."
    },
    {
     "termo": "Gabarito",
     "rotulo": "<strong>Gabarito</strong>",
     "def": "a lista das respostas certas."
    },
    {
     "termo": "Contador",
     "rotulo": "<strong>Contador</strong>",
     "def": "variável que começa em 0 e aumenta de 1 em 1 para contar alguma coisa."
    }
   ],
   "ondeUso": {
    "itens": [
     "O <strong>placar do Wayground</strong> conta os pontos assim.",
     "Na <strong>prova do portal</strong>, o programa compara as suas respostas com o gabarito.",
     "O <strong>contador de passos</strong> do celular soma 1 a cada passo."
    ],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [
    "O gabarito é a lista das respostas certas.",
    "O contador começa em 0 e aumenta a cada acerto.",
    "Para corrigir o quiz, não precisa comparar as listas."
   ],
   "resumo": {
    "texto": "O programa do **quiz** compara o **gabarito** com as **respostas**, posição por posição. O **contador** começa em 0 e soma 1 a cada acerto.",
    "chaves": [
     "quiz",
     "gabarito",
     "contador"
    ]
   },
   "autoavaliacao": []
  },
  {
   "id": "rv",
   "icone": "🔁",
   "titulo": "Revisão para a prova",
   "objetivo": "relembrar as missões que a sua turma estudou, um passo de cada vez.",
   "comecar": [
    {
     "t": "p",
     "h": "Hoje é dia de <strong>revisão</strong>. O portal mostra <strong>só as missões que a sua turma estudou</strong>."
    },
    {
     "t": "p",
     "h": "Em cada missão:"
    },
    {
     "t": "lista",
     "ord": false,
     "itens": [
      {
       "nivel": 0,
       "h": "📚 <strong>leia</strong> o resumo;"
      },
      {
       "nivel": 0,
       "h": "🟢 <strong>faça</strong> as atividades;"
      },
      {
       "nivel": 0,
       "h": "🔁 errou? Leia a explicação e tente de novo."
      }
     ]
    }
   ],
   "termos": [],
   "ondeUso": {
    "itens": [],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [],
   "resumo": null,
   "autoavaliacao": []
  },
  {
   "id": "rc",
   "icone": "📝",
   "titulo": "Atividade de recuperação",
   "objetivo": "mostrar o que você aprendeu e recuperar a nota do bimestre.",
   "comecar": [
    {
     "t": "p",
     "h": "Esta atividade só aparece quando o professor <strong>libera</strong> para você. Ela vale <strong>nota de 0 a 10</strong>."
    },
    {
     "t": "lista",
     "ord": false,
     "itens": [
      {
       "nivel": 0,
       "h": "📚 Tem só as missões que a sua turma estudou."
      },
      {
       "nivel": 0,
       "h": "🎯 Certa de primeira vale o ponto inteiro; cada erro tira um pouco."
      },
      {
       "nivel": 0,
       "h": "🚫 Aqui <strong>não tem dica</strong>: é a hora de mostrar o que você sabe."
      },
      {
       "nivel": 0,
       "h": "🔎 Antes de responder, pode reler o 🧠 Resumo da Aula da missão."
      }
     ]
    },
    {
     "t": "p",
     "h": "<strong>Dica de ouro:</strong> leia com calma e só clique em <strong>Verificar</strong> quando tiver certeza."
    }
   ],
   "termos": [],
   "ondeUso": {
    "itens": [],
    "reflexao": ""
   },
   "alertas": [],
   "vf": [],
   "resumo": null,
   "autoavaliacao": []
  }
 ]
});

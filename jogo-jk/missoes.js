/* ============================================================
   🎯 MISSÕES E FALAS (só dados). Cada passo tem um tipo que o jogo já sabe fazer: falar, pegar, montar.
   As explicações seguem as apostilas: fontes/informatica-7ano-4bim.md (switch, cabo de rede) e
   fontes/informatica-8ano-2027-2bim.md (roteador, pacotes, provedor).
   ============================================================ */
window.JK_MISSOES = {
  passeio: {
    prof: ["A missão já está cumprida! Agora pode passear pela escola à vontade. Já experimentou a bicicleta e o patinete?"],
    geane: ["Que bom ver você por aqui! O pátio é todo seu: ande, explore e converse com as pessoas.", "Quem tiver uma missão para você aparece com a seta amarela em cima."],
    railena: ["Oi! Por aqui vai ter uma missão sobre dados pessoais: o que a gente guarda com cuidado e não sai mostrando por aí. Em breve!"],
    colega1: ["Sabia que a quadra também pode virar missão? Imagina programar o placar do jogo!"],
    vigia: ["Olá! Que bom ver você na Escola JK. Eu cuido da entrada para todo mundo estudar tranquilo.", "Pode entrar e conhecer tudo com calma. Bom passeio!"],
    colega2: ["Ouvi um boato no pátio hoje… Antes de repassar, eu sempre confiro se é verdade."]
  },
  rede: {
    titulo: "A rede caiu!", materia: "Redes de computadores",
    passos: [
      { tipo: "falar", com: "prof", objetivo: "Fale com o Prof. Welington, na frente da Sala de Informática", falas: [
        "Que bom que você chegou! Os computadores da Sala de Informática ficaram sem internet.",
        "As três peças da rede nova chegaram, mas ficaram espalhadas pela escola: o roteador, o switch e o cabo de rede.",
        "Ache as três peças e monte a rede na bancada da sala. Siga a seta amarela. Conto com você!"] },
      { tipo: "pegar", objetivo: "Ache as peças da rede", itens: [
        { id: "roteador", nome: "Roteador", x: 7.1, z: 12.2, y: .78, texto: "É o aparelho que recebe os pacotes (os pedacinhos em que os dados viajam) e escolhe por onde mandá-los. É ele que liga a rede da sala à internet." },
        { id: "switch", nome: "Switch", x: 28, z: 20, y: .5, texto: "É uma caixa com várias entradas de cabo, chamadas portas. Ele divide a rede para vários computadores." },
        { id: "cabo", nome: "Cabo de rede", x: 6.2, z: 30.6, y: .05, texto: "Por dentro ele tem 8 fios de cobre, enrolados de dois em dois. Na ponta fica o plugue, chamado RJ45. Ele leva os dados de um aparelho para o outro." }] },
      { tipo: "montar", objetivo: "Monte a rede na bancada da Sala de Informática", titulo: "Monte a rede",
        pede: "Toque numa peça e depois no lugar dela. Uma das peças não faz parte da rede!",
        comeco: "Internet", fim: "PCs da sala", certo: ["roteador", "cabo", "switch"], sobra: { id: "pendrive", nome: "Pen drive" },
        pistas: ["Quem vem logo depois da internet é o aparelho que escolhe por onde mandar os pacotes.", "Entre os dois aparelhos, falta o que leva os dados de um para o outro.", "Antes dos computadores, entra a caixa com várias portas, que divide a rede."],
        errado: { pendrive: "O pen drive guarda arquivos. Ele não liga computadores em rede. Deixe ele de fora!" },
        pronto: "Isso! Os pacotes chegam da internet ao roteador, passam pelo cabo até o switch, e o switch entrega para cada computador." },
      { tipo: "falar", com: "prof", objetivo: "Conte a novidade ao Prof. Welington", pergunta: {
        texto: "Os computadores voltaram! Para fechar: qual aparelho escolhe por onde mandar os pacotes?",
        opcoes: ["O roteador", "O pen drive", "O cabo de rede"], certa: 0,
        dica: "Quase! Lembre: o cabo só leva os dados e o pen drive guarda arquivos. Quem escolhe o caminho é outro. Tente de novo!" },
        falas: ["É isso mesmo! O roteador escolhe o caminho, o cabo leva e o switch divide entre os computadores.", "Missão cumprida! Você montou a rede da sala inteira."] }
    ],
    selo: "Técnico da Rede", seloF: "Técnica da Rede"
  }
};

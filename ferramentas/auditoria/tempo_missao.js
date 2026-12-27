#!/usr/bin/env node
/* ⏱️ TEMPO ESTIMADO DE CADA MISSÃO (27/12/2026) — uso: node ferramentas/auditoria/tempo_missao.js 2027-2bim
   Conta do docs/PADRAO-DE-QUALIDADE.md: 15 s por item, 25 s por passo de simulador, 5 min por programa de blocos, leitura a 110 palavras por minuto.
   É ESTIMATIVA (aluno que não erra): serve para comparar missões, não para prometer minutos. Faixa procurada, com Bônus: 20 a 42 min
   (na aula entram ainda o vídeo, a leitura, os erros e as novas tentativas). */
global.window = global; const A = {}, C = {}, fs = require("fs"), path = require("path"), R = path.join(__dirname, "../../dados");
global.PORTAL = { registrarConteudo: (i, d) => C[i] = d, registrarAtividades: (i, d) => A[i] = d, atividades: A, conteudo: C };
const filtro = process.argv[2] || "2027"; ["conteudo", "atividades"].forEach(k => fs.readdirSync(path.join(R, k)).filter(f => f.includes(filtro) && !/trilha/.test(f)).forEach(f => require(path.join(R, k, f))));
const pal = x => String(typeof x === "string" ? x : JSON.stringify(x || "")).replace(/<[^>]+>/g, " ").split(/\s+/).length, n = x => (x || []).length;
const seg = a => { const base = pal(a.enunciado) / 110 * 60; switch (a.tipo) {
  case "blocos": return 300; case "sim_pc": case "lista_ops": return base + n(a.passos) * 25; case "robo": case "pintura": return base + 120; case "teclado": return base + 120; case "cesar": case "cesar_livre": return base + 100; case "senha": case "medidor_senha": return base + 90;
  case "grafo": case "sim_grafo": case "bolha": case "sequencial": case "busca_binaria": case "sim_bolha": case "sim_adivinhe": return base + 75; case "grafo_montar": return base + n(a.arestas) * 12 + 20; case "arvore": return base + n(a.perguntas) * 20;
  case "escolha": return base + n(a.perguntas) * 20; case "classificar": case "ordenar": case "mensagens": return base + n(a.itens) * 15; case "sinais": return base + n(a.opcoes) * 10; case "ligar": return base + n(a.pares) * 12; case "memoria": return base + n(a.pares) * 22; case "caca": return base + n(a.palavras) * 25;
  case "rota": return base + n(a.etapas) * 12; case "tabela": return base + JSON.stringify(a.linhas || "").split('"r"').length * 15; case "completar": return base + (String(a.texto).split("**").length - 1) / 2 * 15; case "duplo_clique": case "baloes": case "explorador_pastas": return base + 90; default: return base + 60; } };
const fora = []; for (const id in A) for (const m in A[id]) { if (!/^m\d/.test(m)) continue; const o = A[id][m], c = (C[id].missoes || []).find(x => x.id === m) || {}, s = l => (l || []).reduce((t, a) => t + seg(a), 0) / 60;
  const ler = pal(c.comecar) / 110, B = s(o.pratica) + s(o.basico), X = s(o.desafio) + s(o.turbo), F = s(o.lembra) + s(o.aplicar) + 1.5 + n(o.vf) * .25, bo = s(o.bonus), t = B + X + F + bo; if (t < 20 || t > 42) fora.push(m);
  console.log(`${id.replace("informatica-", "")} ${m}  tarefas ${t.toFixed(0)} min (Mão na massa + Básico ${B.toFixed(0)} · Desafio + Turbo ${X.toFixed(0)} · Onde uso + Fechamento ${F.toFixed(0)} · Bônus ${bo.toFixed(0)}) + leitura ${ler.toFixed(0)}${t < 20 ? "  ⬇️ curta" : t > 42 ? "  ⬆️ comprida" : ""}`); }
console.log(`\n${fora.length} missão(ões) fora da faixa de 20 a 42 min.`);

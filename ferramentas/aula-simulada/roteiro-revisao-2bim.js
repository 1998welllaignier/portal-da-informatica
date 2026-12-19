/* 🧪 Roteiro (19/12/2026, combinado 💻 + 🎬 na revisão do 2º bim. 2027):
   🔐 senha forte e medidor de senha com mínimo pela atividade (`min`): 2026 continua pedindo 8; 7º 2027 3º bim e 9º 2027 2º bim pedem 12;
   🧭 labirinto com frase neutra ("Parou em…", sem "Ela"/"O robô"); 📖 Ver onde no tipo "grafo" usa a missão da tarefa (lá o `de` é o vértice). */
const { chromium } = require("playwright"); const T = require("./turma.js"); const fs = require("fs"), path = require("path");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const pg = await T.pagina(b, "x"); await pg.goto(T.BASE + "/"); await pg.waitForTimeout(1500);
  const r = await pg.evaluate(async () => { const P = window.PORTAL, out = {};
    const ctx = () => ({ st: {}, salvar() {}, errou(m) { this.err = m; }, feedback() {}, concluir(s) { this.ok = s; }, el: document.body });
    const rotulos = (tipo, at) => { const d = document.createElement("div"); document.body.appendChild(d); const c = ctx(); P.tipos[tipo].render(d, at, c); const t = d.innerText; d.remove(); return { t, c, d }; };
    const tem = (tipo, at, n) => new RegExp("\\b" + n + " caracteres ou mais").test(rotulos(tipo, at).t);
    out.senhaPadrao8 = tem("senha", { id: "x1", n: 1 }, 8);
    out.senhaMin12 = tem("senha", { id: "x2", n: 1, min: 12 }, 12);
    out.medidorPadrao8 = tem("medidor_senha", { id: "x3" }, 8);
    out.medidorMin12 = tem("medidor_senha", { id: "x4", min: 12 }, 12);
    // senha de 10 caracteres: forte com 8, ainda não com 12
    { const d = document.createElement("div"); document.body.appendChild(d); const c = ctx(); c.st = { s: { 0: "Gat0#Azul9" }, pq: { 0: "porque sim" } };
      P.tipos.senha.render(d, { id: "x5", n: 1, min: 12 }, c); c.verificar(); out.dezNaoBastaCom12 = /12 caracteres/.test(c.err || "");
      const c2 = ctx(); c2.st = { s: { 0: "Gat0#Azul9" }, pq: { 0: "porque sim" } }; P.tipos.senha.render(d, { id: "x6", n: 1 }, c2); c2.verificar(); out.dezBastaCom8 = c2.ok === "certo"; d.remove(); }
    // dados: quem usa o medidor e com que mínimo
    const usa = {};
    for (const aid of ["informatica-6ano-4bim", "informatica-7ano-2027-3bim", "informatica-9ano-2027-2bim"]) { await P.carregarApostila(aid);
      const lista = []; const anda = o => { if (Array.isArray(o)) o.forEach(anda); else if (o && typeof o === "object") { if (o.tipo === "senha" || o.tipo === "medidor_senha") lista.push(o.tipo + ":" + (o.min || 8)); Object.values(o).forEach(anda); } };
      anda(P.atividades[aid]); usa[aid] = lista.join(","); }
    out.dados = usa;
    out.dados2026Com8 = /senha:8/.test(usa["informatica-6ano-4bim"]) && !/:12/.test(usa["informatica-6ano-4bim"]);
    out.dados2027Com12 = ["informatica-7ano-2027-3bim", "informatica-9ano-2027-2bim"].every(k => usa[k] && !/:8/.test(usa[k]) && /senha:12/.test(usa[k]) && /medidor_senha:12/.test(usa[k]));
    return out; });
  const fonte = fs.readFileSync(path.join(__dirname, "../../js/atividades.js"), "utf8"), portal = fs.readFileSync(path.join(__dirname, "../../js/portal.js"), "utf8");
  r.labirintoNeutro = /`Parou em \$\{cols/.test(fonte) && !/"Ela" : "O robô"/.test(fonte);
  r.verOndeGrafoUsaMissao = /\(at\.tipo !== "grafo" && at\.de\) \|\| mid/.test(portal);
  console.log("CONFERE:", JSON.stringify(r, null, 1).replace(/"/g, ""));
  console.log("erros", pg.erros); await b.close(); })();

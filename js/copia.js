/* ============================================================
   💾 CÓPIA DE SEGURANÇA (15/12/2026, fila do portal, item 4 · Segurança)
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   Um botão no painel (⚙️ Configurar › 📅 Ano letivo › 💾 Cópia de segurança) baixa DOIS arquivos:
   1. Arquivo completo (.json): tudo o que o professor lê no Firebase (alunos, acessos, progresso, provas,
      boletins, config, o 📒 Diário com as aulas de cada turma, o Modo Explorador quando dá para ler).
      Serve para restaurar, se um dia algo se perder. (Restaurar NÃO existe ainda: grava no Firebase e
      só será feito junto com o professor, se for preciso.)
   2. Planilha (.xlsx, abre no Excel e no Google Planilhas): 📖 Leia-me · 🧮 Notas (todas as turmas) ·
      🗓️ Aulas (data, conteúdo, registro, presentes e faltas: o que o SIGE pede) · uma aba de
      frequência por turma (aluno × dia, P/F/J). Notas e frequência = bimestre em uso, com as MESMAS
      contas do 📒 Diário (o painel passa a função resumoTurma).
   - Só LÊ o Firebase (cada documento uma vez). A única gravação é a data da cópia: prof/copia.
   - Lembrete: aviso 🔔 do painel quando passa de N dias sem cópia (🎛️ Ajustes › 💾, padrão 7 dias).
   - Teste: ferramentas/aula-simulada/roteiro-copia.js
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};

  /* ---------- 📦 zip sem compressão (o .xlsx é um zip de arquivos XML) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(arquivos) {   // arquivos: [[nome, texto]]
    const enc = new TextEncoder(), partes = [], centrais = []; let pos = 0;
    const u16 = n => [n & 255, (n >>> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    arquivos.forEach(([nome, texto]) => {
      const nm = enc.encode(nome), dados = enc.encode(texto), c = crc32(dados);
      const cab = new Uint8Array([...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(dados.length), ...u32(dados.length), ...u16(nm.length), ...u16(0)]);
      partes.push(cab, nm, dados);
      centrais.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(dados.length), ...u32(dados.length), ...u16(nm.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(pos)]), nm);
      pos += cab.length + nm.length + dados.length;
    });
    const tamC = centrais.reduce((s, x) => s + x.length, 0);
    const fim = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(arquivos.length), ...u16(arquivos.length), ...u32(tamC), ...u32(pos), ...u16(0)]);
    return new Blob([...partes, ...centrais, fim], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  /* ---------- 📊 planilha .xlsx (abas: [{ nome, linhas: [[célula…]], larguras? }]) ---------- */
  const xml = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const col = n => { let s = ""; n++; while (n) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
  function nomeAba(nome, usados) {   // até 31 letras, sem : \ / ? * [ ], sem repetir
    let b = String(nome).replace(/[:\\/?*\[\]]/g, "-").slice(0, 31) || "Aba", n = b, k = 2;
    while (usados.has(n.toLowerCase())) { const suf = " (" + k++ + ")"; n = b.slice(0, 31 - suf.length) + suf; }
    usados.add(n.toLowerCase()); return n;
  }
  function planilha(abas) {
    const usados = new Set(); abas = abas.map(a => ({ ...a, nome: nomeAba(a.nome, usados) }));
    const folha = a => {
      const linhas = a.linhas.map((l, i) => `<row r="${i + 1}">` + l.map((v, j) => {
        const ref = col(j) + (i + 1), st = i < (a.cabecalho || 1) ? ' s="1"' : "";
        if (v == null || v === "") return "";
        if (typeof v === "number" && isFinite(v)) return `<c r="${ref}"${st}><v>${v}</v></c>`;
        return `<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
      }).join("") + "</row>").join("");
      const larg = (a.larguras || []).map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${w}" customWidth="1"/>`).join("");
      const fixa = a.fixar ? `<sheetViews><sheetView workbookViewId="0"><pane ${a.fixar.c ? `xSplit="${a.fixar.c}" ` : ""}ySplit="${a.fixar.l}" topLeftCell="${col(a.fixar.c || 0)}${a.fixar.l + 1}" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>` : "";
      return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${fixa}${larg ? "<cols>" + larg + "</cols>" : ""}<sheetData>${linhas}</sheetData></worksheet>`;
    };
    const arq = [
      ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${abas.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`],
      ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${abas.map((a, i) => `<sheet name="${xml(a.nome)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`],
      ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${abas.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${abas.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ["xl/styles.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE8FB"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
      ...abas.map((a, i) => ["xl/worksheets/sheet" + (i + 1) + ".xml", folha(a)])];
    return zip(arq);
  }

  /* ---------- 📥 leitura de tudo (cada documento uma vez) ---------- */
  // Timestamp do Firebase → texto com a data (o JSON não guarda objetos do Firebase)
  const limpo = v => {
    if (v == null || typeof v !== "object") return v;
    if (typeof v.toDate === "function") { try { return { "⏱": v.toDate().toISOString() }; } catch (e) { return null; } }
    if (Array.isArray(v)) return v.map(limpo);
    const o = {}; Object.keys(v).forEach(k => { o[k] = limpo(v[k]); }); return o;
  };
  // coleções que o professor lê (docs/firestore.rules); "sessoes" fica de fora (é só "estou aqui agora")
  const COLECOES = ["alunos", "acessos", "progresso", "provas", "boletins", "config", "turmas", "professores", "prof"];
  const EXPLORADOR = ["exp_escolas", "exp_alunos", "exp_privado", "exp_progresso"];   // 🧭 Modo Explorador: entra se der para ler
  const DIARIO = "prof/diario/turmas";

  async function lerTudo(db, turmaIds, aoAndar) {
    const out = {}, falhas = [];
    const ler = async (caminho, opcional) => {
      try { const q = await db.collection(caminho).get(); const o = {}; q.docs.forEach(d => { o[d.id] = limpo(d.data()); }); out[caminho] = o; }
      catch (e) { if (!opcional) falhas.push(caminho + ": " + (e.message || e)); }
      aoAndar && aoAndar(caminho);
    };
    for (const c of COLECOES) await ler(c);
    for (const c of EXPLORADOR) await ler(c, true);
    // 📒 Diário: o documento de cada turma e as aulas (a pasta "aulas" pode existir mesmo sem o documento da turma)
    await ler(DIARIO);
    const ids = [...new Set([...Object.keys(out[DIARIO] || {}), ...(turmaIds || [])])].sort();
    for (const id of ids) await ler(DIARIO + "/" + id + "/aulas", true);
    Object.keys(out).forEach(k => { if (/\/aulas$/.test(k) && !Object.keys(out[k]).length) delete out[k]; });
    return { dados: out, falhas };
  }

  /* ---------- 🧮 abas da planilha ---------- */
  const dataBR = d => d ? d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4) : "";
  const n2 = v => v == null || v === "" || isNaN(v) ? "" : Math.round(+v * 100) / 100;
  function abasDaPlanilha(R, info) {   // R: [{ turma, nome, bim, linhas: [{a, b, fr}], dias, pres(d,id), encontro(d), registro(d) }]
    const abas = [];
    const contagem = Object.entries(info.contagem).map(([k, n]) => [k, n]);
    abas.push({ nome: "Leia-me", larguras: [34, 90], cabecalho: 1, linhas: [
      ["💾 Cópia de segurança do Portal da Informática", "Prof. Welington Laignier"],
      ["Feita em", info.quando],
      ["Bimestre em uso", info.bim],
      ["O que tem aqui", "Notas: o boletim de cada aluno, com as mesmas contas do 📒 Diário (bimestre em uso)."],
      ["", "Aulas (SIGE): cada aula de cada turma, com o conteúdo, o registro, os presentes e as faltas (o que o SIGE pede)."],
      ["", "As abas “Freq.”: a frequência de cada turma, aluno por aluno e dia por dia (P = presente · F = falta · J = falta justificada)."],
      ["Arquivo completo", "O outro arquivo (.json), baixado junto, guarda TUDO o que está no Firebase. Guarde os dois juntos, na mesma pasta do Drive."],
      ["⚠️ Atenção", "Esta planilha tem nomes e notas de alunos: guarde só no seu Drive, nunca no GitHub nem em grupo."],
      [], ["Documentos copiados", ""], ...contagem,
      ...(info.falhas.length ? [[], ["⚠️ Não consegui ler", ""], ...info.falhas.map(f => ["", f])] : [])] });
    abas.push({ nome: "Notas", larguras: [12, 5, 34, 11, 10, 12, 10, 12, 12, 9, 13, 9, 24, 30], fixar: { l: 1, c: 3 }, linhas: [
      ["Turma", "Nº", "Aluno", "Frequência", "Básico (vistos)", "Básico (até 4,0)", "Desafio/Turbo", "Apostila (até 5,0)", "Prova (até 5,0)", "Nota", "Recuperação (0 a 10)", "Final", "Situação", "O que falta"],
      ...R.flatMap(T => T.linhas.map(({ a, b, fr }, i) => [T.nome, i + 1, a.nome, fr.pct == null ? "" : fr.pct + "%", b.bas + "/" + (b.nAulas || 4), n2(b.basC), b.ext, n2(b.A), b.B == null ? "" : n2(b.B), n2(b.nota), b.r == null ? "" : n2(b.r), n2(b.final), (b.sit || {}).t || "", (b.falta || []).join(" · ")]))] });
    abas.push({ nome: "Aulas (SIGE)", larguras: [12, 11, 34, 50, 10, 8, 8, 60], fixar: { l: 1 }, linhas: [
      ["Turma", "Data", "Conteúdo (encontro)", "Registro da aula", "Presentes", "Faltas", "Justif.", "Quem faltou"],
      ...R.flatMap(T => T.dias.map(d => { let p = 0, f = 0, j = 0; const quem = [];
        T.linhas.forEach(({ a }) => { const v = T.pres(d, a.id); if (v === "P") p++; else if (v === "F") { f++; quem.push(a.nome); } else if (v === "J") { j++; quem.push(a.nome + " (J)"); } });
        return [T.nome, dataBR(d), T.encontro(d), T.registro(d) || "", p, f, j, quem.join(", ")]; }))] });
    R.forEach(T => abas.push({ nome: "Freq. " + T.nome, larguras: [5, 34, 11].concat(T.dias.map(() => 7)), fixar: { l: 2, c: 2 }, cabecalho: 2, linhas: [
      ["Nº", "Aluno", "Frequência", ...T.dias.map(d => dataBR(d).slice(0, 5))],
      ["", "Conteúdo →", "", ...T.dias.map(d => T.encontro(d))],
      ...T.linhas.map(({ a, fr }, i) => [i + 1, a.nome, fr.pct == null ? "" : fr.pct + "%", ...T.dias.map(d => T.pres(d, a.id) || "")])] }));
    return abas;
  }

  /* ---------- ⬇️ baixar ---------- */
  function baixar(nome, blob) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  /* op: { db, turmas: [{ id, nome }], resumoTurma: async (tid, dados) => R | null (usa os dados já lidos, sem ler de novo), bim, aoAndar(texto) }
     devolve { arquivos: [nomes], contagem, falhas } e grava prof/copia */
  async function gerar(op) {
    const agora = new Date(), carimbo = agora.toISOString().slice(0, 10) + "_" + String(agora.getHours()).padStart(2, "0") + "h" + String(agora.getMinutes()).padStart(2, "0");
    const andar = t => op.aoAndar && op.aoAndar(t);
    andar("📥 Lendo os dados…");
    let n = 0; const { dados, falhas } = await lerTudo(op.db, op.turmas.map(t => t.id), () => andar(`📥 Lendo os dados… (${++n})`));
    const contagem = {}; Object.keys(dados).forEach(k => { contagem[k] = Object.keys(dados[k]).length; });
    andar("🧮 Fazendo as contas das notas…");
    const R = [];
    for (const t of op.turmas) { try { const r = await op.resumoTurma(t.id, dados); if (r && r.linhas.length) R.push(Object.assign({ nome: t.nome }, r)); } catch (e) { falhas.push("notas de " + t.nome + ": " + (e.message || e)); } }
    const quando = agora.toLocaleString("pt-BR");
    const completo = { portal: "Portal da Informática", professor: "Prof. Welington Laignier", formato: 1, geradoEm: agora.toISOString(), bimestre: op.bim || "", contagem, falhas, colecoes: dados };
    const nJson = `Copia-Portal-${carimbo}-completo.json`, nXlsx = `Copia-Portal-${carimbo}-planilha.xlsx`;
    andar("📦 Montando os arquivos…");
    baixar(nJson, new Blob([JSON.stringify(completo)], { type: "application/json" }));
    baixar(nXlsx, planilha(abasDaPlanilha(R, { quando, bim: op.bim || "", contagem, falhas })));
    const total = Object.values(contagem).reduce((s, x) => s + x, 0);
    try { await op.db.collection("prof").doc("copia").set({ ultimaEm: Date.now(), total, turmas: R.length, falhas: falhas.length }, { merge: true }); } catch (e) { falhas.push("data da cópia: " + (e.message || e)); }
    return { arquivos: [nJson, nXlsx], contagem, total, turmas: R.length, falhas };
  }

  async function ultima(db) { try { const sn = await db.collection("prof").doc("copia").get(); return sn.exists ? sn.data() : {}; } catch (e) { return {}; } }

  P.copia = { gerar, ultima, planilha, lerTudo, _zip: zip, _crc32: crc32 };
})();

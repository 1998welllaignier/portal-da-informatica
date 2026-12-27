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
   - ☁️ Drive (15/12/2026): salva direto numa pasta do Drive do professor e apaga as antigas; 🤖 automática no 1º toque
     no painel quando a cópia está vencida (veja o bloco GOOGLE DRIVE abaixo).
   - Testes: ferramentas/aula-simulada/roteiro-copia.js e roteiro-copia-drive.js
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

  // 🛟 26/12/2026 (varredura): sem internet ou sem cota, as listas voltavam vazias, sem erro, e a cópia saía vazia dizendo que deu certo
  const SEM_REDE = "o servidor parou de responder no meio da leitura. A cópia NÃO foi feita e as antigas continuam guardadas. Confira a internet e tente de novo";
  async function lerTudo(db, turmaIds, aoAndar) {
    const out = {}, falhas = [];
    const ler = async (caminho, opcional) => {
      try { const q = await db.collection(caminho).get(); const o = {}; q.docs.forEach(d => { o[d.id] = limpo(P.guarda ? P.guarda.cru(d) : d.data()); }); out[caminho] = o; }
      catch (e) { if (P.guarda && P.guarda.semServidor(e)) throw Object.assign(new Error(SEM_REDE), { code: "sem-servidor" }); if (!opcional) falhas.push(caminho + ": " + (e.message || e)); }
      aoAndar && aoAndar(caminho);
    };
    let feitas = 0, total = COLECOES.length + EXPLORADOR.length + 1 + (turmaIds || []).length; const avisa = aoAndar; aoAndar = c => { feitas++; if (avisa) avisa(c, Math.min(1, feitas / total)); };
    for (const c of COLECOES) await ler(c);
    for (const c of EXPLORADOR) await ler(c, true);
    // 📒 Diário: o documento de cada turma e as aulas (a pasta "aulas" pode existir mesmo sem o documento da turma)
    await ler(DIARIO);
    const ids = [...new Set([...Object.keys(out[DIARIO] || {}), ...(turmaIds || [])])].sort();
    for (const id of ids) await ler(DIARIO + "/" + id + "/aulas");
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
  // 🗜️ o arquivo completo vai compactado para o Drive (.json.gz, umas 10 vezes menor)
  const gz = async texto => typeof CompressionStream === "function" ? await new Response(new Blob([texto]).stream().pipeThrough(new CompressionStream("gzip"))).blob() : null;

  /* ---------- ☁️ GOOGLE DRIVE (15/12/2026, pedido do professor: "vamos automatizar") ----------
     - Permissão "drive.file": o portal só vê e apaga os arquivos que ELE criou (a pasta "Cópias do Portal da Informática"
       e as cópias dentro dela). O resto do Drive do professor fica fora do alcance.
     - O ID do cliente Google (público por natureza, como a chave do Firebase) vem de CLIENTE_GOOGLE ou de
       config/geral.copiaDrive.cliente. Sem ele, a cópia continua só no "Baixar no computador".
     - O navegador só deixa pedir a permissão do Google num CLIQUE da pessoa: pedirToken() precisa ser chamado
       logo no começo do clique, antes de qualquer await. A permissão vale ~1 hora (guardada só nesta aba).
     - 🧹 Faxina: ficam as 4 cópias mais recentes + a mais recente de cada bimestre (a "foto" do fim do bimestre);
       as outras vão para a lixeira do Drive (o Drive apaga de vez em 30 dias). */
  const CLIENTE_GOOGLE = "";   // ⚙️ preencher depois da configuração do Google feita com o professor
  const ESCOPO = "https://www.googleapis.com/auth/drive.file", API = "https://www.googleapis.com";
  const PASTA_NOME = "Cópias do Portal da Informática", MANTER = 4;
  let cliente = CLIENTE_GOOGLE, tokCli = null, gsi = null;
  const configurar = cfg => { const c = ((cfg || {}).copiaDrive || {}).cliente; if (c) cliente = String(c); };
  const driveOk = () => !!cliente;
  function prepararDrive() {   // carrega o "Entrar com o Google" (só quando for usar) e deixa o pedido de permissão pronto
    if (!driveOk()) return Promise.resolve(false);
    if (!gsi) gsi = new Promise(ok => {
      const pronto = () => { try { tokCli = window.google.accounts.oauth2.initTokenClient({ client_id: cliente, scope: ESCOPO, callback: () => {} }); ok(true); } catch (e) { ok(false); } };
      if (window.google && window.google.accounts && window.google.accounts.oauth2) return pronto();
      const sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true;
      sc.onload = pronto; sc.onerror = () => { gsi = null; ok(false); }; document.head.appendChild(sc);
    });
    return gsi;
  }
  const tokGuardado = () => { try { const t = JSON.parse(sessionStorage.getItem("painel:driveTok") || "null"); return t && t.ate > Date.now() + 60e3 ? t.tok : null; } catch (e) { return null; } };
  function pedirToken() {   // ⚠️ chamar no começo do clique (sem await antes)
    const ja = tokGuardado(); if (ja) return Promise.resolve(ja);
    if (!tokCli) return Promise.reject(new Error("o acesso ao Google Drive ainda não carregou; tente de novo em alguns segundos"));
    return new Promise((ok, nao) => {
      tokCli.callback = r => { if (r && r.access_token) { try { sessionStorage.setItem("painel:driveTok", JSON.stringify({ tok: r.access_token, ate: Date.now() + (+r.expires_in || 3600) * 1000 })); } catch (e) {} ok(r.access_token); }
        else nao(new Error((r && (r.error_description || r.error)) || "o Google não deu a permissão")); };
      tokCli.error_callback = e => nao(new Error(e && e.type === "popup_closed" ? "a janela do Google foi fechada antes de terminar" : e && e.type === "popup_failed_to_open" ? "o navegador bloqueou a janela do Google" : "o Google não deu a permissão"));
      try { tokCli.requestAccessToken({ prompt: "" }); } catch (e) { nao(e); }
    });
  }
  async function api(tok, metodo, url, corpo, tipo) {
    const r = await fetch(API + url, { method: metodo, headers: Object.assign({ Authorization: "Bearer " + tok }, tipo ? { "Content-Type": tipo } : {}), body: corpo });
    if (r.status === 401) { try { sessionStorage.removeItem("painel:driveTok"); } catch (e) {} }
    if (!r.ok) throw new Error("Google Drive respondeu " + r.status + (r.status === 401 ? " (a permissão venceu: toque de novo)" : ""));
    return r.status === 204 ? null : r.json();
  }
  async function pasta(tok, id) {
    if (id) { try { const f = await api(tok, "GET", `/drive/v3/files/${encodeURIComponent(id)}?fields=id,trashed`); if (f && !f.trashed) return id; } catch (e) {} }
    const f = await api(tok, "POST", "/drive/v3/files?fields=id", JSON.stringify({ name: PASTA_NOME, mimeType: "application/vnd.google-apps.folder", appProperties: { portal: "pasta-copias" } }), "application/json");
    return f.id;
  }
  async function enviar(tok, pastaId, nome, blob, props) {
    const b = "copia" + Math.random().toString(36).slice(2), meta = { name: nome, parents: [pastaId], appProperties: props };
    const corpo = new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: ${blob.type || "application/octet-stream"}\r\n\r\n`, blob, `\r\n--${b}--`]);
    return api(tok, "POST", "/upload/drive/v3/files?uploadType=multipart&fields=id,name,size", corpo, "multipart/related; boundary=" + b);
  }
  // 🧹 quais conjuntos ficam: os MANTER mais recentes + o mais recente de cada bimestre
  function escolherFicar(conjuntos) {
    const ord = conjuntos.slice().sort((a, b) => b.em < a.em ? -1 : 1), fica = new Set(ord.slice(0, MANTER).map(c => c.id)), visto = new Set();
    ord.forEach(c => { const p = c.periodo || "?"; if (!visto.has(p)) { visto.add(p); fica.add(c.id); } });
    return fica;
  }
  async function faxina(tok, pastaId) {
    const q = encodeURIComponent(`'${pastaId}' in parents and trashed = false and appProperties has { key='portal' and value='copia' }`);
    const r = await api(tok, "GET", `/drive/v3/files?q=${q}&fields=files(id,name,appProperties)&pageSize=1000`);
    const por = {}; (r.files || []).forEach(f => { const a = f.appProperties || {}, id = a.copia || f.id; (por[id] = por[id] || { id, em: a.em || "", periodo: a.periodo || "", arquivos: [] }).arquivos.push(f.id); });
    const conj = Object.values(por), fica = escolherFicar(conj); let apagados = 0;
    for (const c of conj) if (!fica.has(c.id)) for (const fid of c.arquivos) { await api(tok, "PATCH", `/drive/v3/files/${encodeURIComponent(fid)}`, JSON.stringify({ trashed: true }), "application/json"); apagados++; }
    return { ficaram: fica.size, apagados };
  }

  /* op: { db, turmas: [{ id, nome }], resumoTurma: async (tid, dados) => R | null (usa os dados já lidos, sem ler de novo), bim, periodo,
         aoAndar(texto), drive: Promise<token> (salvar no Drive) ou nada (baixar no computador), auto: true (cópia automática) }
     devolve { arquivos: [nomes], contagem, total, turmas, falhas, pastaLink?, faxina? } e grava prof/copia */
  async function gerar(op) {
    const agora = new Date(), carimbo = agora.toISOString().slice(0, 10) + "_" + String(agora.getHours()).padStart(2, "0") + "h" + String(agora.getMinutes()).padStart(2, "0");
    const andar = (t, f) => op.aoAndar && op.aoAndar(t, f);   // f: 0 a 1 (✨ o botão vira a barra)
    andar("📥 Lendo os dados…");
    let n = 0; const { dados, falhas } = await lerTudo(op.db, op.turmas.map(t => t.id), (c, f) => andar(`📥 Lendo os dados… (${++n})`, .05 + f * .6));
    const contagem = {}; Object.keys(dados).forEach(k => { contagem[k] = Object.keys(dados[k]).length; });
    // a cópia tem de vir inteira: sem alunos, ou bem menor que a anterior, algo faltou
    const somaDocs = Object.values(contagem).reduce((s, x) => s + x, 0), anterior = await ultima(op.db);
    if (!contagem.alunos) throw new Error("a lista de alunos veio vazia. A cópia NÃO foi feita. Tente de novo em alguns minutos");
    if (anterior.total > 50 && somaDocs < anterior.total * 0.6) falhas.push(`Atenção: esta cópia tem ${somaDocs} documentos e a anterior tinha ${anterior.total}. As cópias antigas do Drive foram mantidas.`);
    const inteira = !falhas.length;
    andar("🧮 Fazendo as contas das notas…", .7);
    const R = [];
    for (const t of op.turmas) { try { const r = await op.resumoTurma(t.id, dados); if (r && r.linhas.length) R.push(Object.assign({ nome: t.nome }, r)); } catch (e) { falhas.push("notas de " + t.nome + ": " + (e.message || e)); } }
    const quando = agora.toLocaleString("pt-BR");
    const completo = { portal: "Portal da Informática", professor: "Prof. Welington Laignier", formato: 1, geradoEm: agora.toISOString(), bimestre: op.bim || "", contagem, falhas, colecoes: dados };
    andar("📦 Montando os arquivos…", .8);
    const texto = JSON.stringify(completo), xlsx = planilha(abasDaPlanilha(R, { quando, bim: op.bim || "", contagem, falhas }));
    const total = Object.values(contagem).reduce((s, x) => s + x, 0), reg = Object.assign({ turmas: R.length, falhas: falhas.length }, inteira ? { ultimaEm: Date.now(), total } : { parcialEm: Date.now() });   // só a cópia inteira conta como "feita" (o 🔔 continua lembrando)
    let arquivos, extra = {};
    if (op.drive) {
      const tok = await op.drive, ant = await ultima(op.db);
      andar("☁️ Enviando para o seu Google Drive…", .85);
      const pid = await pasta(tok, ant.pastaId), z = await gz(texto), props = { portal: "copia", copia: carimbo, em: agora.toISOString(), periodo: op.periodo || "" };
      const nJson = `Copia-Portal-${carimbo}-completo.json${z ? ".gz" : ""}`, nXlsx = `Copia-Portal-${carimbo}-planilha.xlsx`;
      await enviar(tok, pid, nJson, z || new Blob([texto], { type: "application/json" }), Object.assign({ tipo: "completo" }, props));
      await enviar(tok, pid, nXlsx, xlsx, Object.assign({ tipo: "planilha" }, props));
      andar("🧹 Arrumando a pasta (apagando as cópias antigas)…", .95);
      if (inteira) try { extra.faxina = await faxina(tok, pid); } catch (e) { falhas.push("faxina da pasta: " + (e.message || e)); }
      arquivos = [nJson, nXlsx]; extra.pastaLink = "https://drive.google.com/drive/folders/" + pid;
      Object.assign(reg, { destino: "drive", pastaId: pid, auto: !!op.auto });
    } else {
      const nJson = `Copia-Portal-${carimbo}-completo.json`, nXlsx = `Copia-Portal-${carimbo}-planilha.xlsx`;
      baixar(nJson, new Blob([texto], { type: "application/json" })); baixar(nXlsx, xlsx);
      arquivos = [nJson, nXlsx]; reg.destino = "baixou";
    }
    try { await op.db.collection("prof").doc("copia").set(reg, { merge: true }); } catch (e) { falhas.push("data da cópia: " + (e.message || e)); }
    return Object.assign({ arquivos, contagem, total, turmas: R.length, falhas }, extra);
  }

  async function ultima(db) { try { const sn = await db.collection("prof").doc("copia").get(); return sn.exists ? sn.data() : {}; } catch (e) { return {}; } }

  P.copia = { gerar, ultima, planilha, lerTudo, configurar, driveOk, prepararDrive, pedirToken, tokGuardado, escolherFicar, PASTA_NOME, _zip: zip, _crc32: crc32 };
})();

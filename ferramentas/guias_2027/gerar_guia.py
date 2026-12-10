"""📘 Gera o Guia do Professor de 2027 (um .docx por série e bimestre) a partir da apostila ATUAL do portal.
Uso: python3 gerar_guia.py <bimestre> [série...]   (antes: servidor da turma simulada ligado + node ferramentas/guias_2027/ler_portal.js <b> + node ferramentas/guias_2027/prova.js <b>; tudo vai para /tmp/guias)
Guia = planejamento e correção (cronograma, BNCC, tempo, missões com Onde eu uso isso? e gabarito completo, avaliação,
revisão, recuperação). A condução da aula fica no Roteiro do professor (Tela da aula). Gabarito da PROVA não entra aqui."""
import json, re, sys, html
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH

import os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = "/tmp/guias"; os.makedirs(T, exist_ok=True)
B = sys.argv[1]
SERIES = sys.argv[2:] or ["6", "7", "8", "9"]
VERSAO = re.search(r'PORTAL_VERSAO\s*=\s*"([^"]+)"', open(f"{R}/index.html", encoding="utf-8").read()).group(1)
D = json.load(open(f"{T}/dados-{B}bim.json", encoding="utf-8"))

BNCC = {}
for l in open(f"{R}/ferramentas/bncc/gerar_pdf.js", encoding="utf-8"):
    m = re.match(r"\s*(EF0\dCO\d\d): \['(\w\w)', '(.*)'\]", l)
    if m: BNCC[m.group(1)] = (m.group(2), m.group(3))
EIXO = {"PC": "Pensamento Computacional", "MD": "Mundo Digital", "CD": "Cultura Digital"}
PER = {"1": ("01/01", "04/04"), "2": ("05/04", "04/07"), "3": ("05/07", "12/09"), "4": ("13/09", "31/12")}
TURMAS = {"6": "6º A, 6º B e 6º C", "7": "7º A, 7º B, 7º C e 7º D", "8": "8º A, 8º B, 8º C e 8º D", "9": "9º A, 9º B, 9º C e 9º D"}
TEMPO = [("🚦", "Chegada e sala de espera", 5), ("🎬", "Vídeo da missão", 8), ("📖", "Leitura guiada com roleta (com o Onde eu uso isso?)", 15),
         ("🏁", "Largada: missão no portal (Mão na massa → Básico → Desafio → Turbo)", 35), ("🏆", "Finalizar e pódio", 5), ("🎮", "Sala de jogos (quem concluiu o Básico)", 7)]

def limpa(s):
    s = re.sub(r"<[^>]+>", "", str(s or "")); s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()

def faixa(ab): return f"{ab[0]} questão" if ab == [1, 1] else (f"{ab[0]} questões" if ab[0] == ab[1] else f"{ab[0]} a {ab[1]} questões")

def e_lista(x): return x[0] if len(x) == 1 else ", ".join(x[:-1]) + " e " + x[-1]

def codigos(m): return re.findall(r"EF0\dCO\d\d", m.get("datas", ""))

def palavras_fonte(serie):
    """Palavras do 💡 Para começar de cada missão, contadas na fonte (é o texto que vira a leitura guiada)."""
    s = open(f"{R}/fontes/informatica-{serie}ano-2027-{B}bim.md", encoding="utf-8").read(); out = {}
    for parte in re.split(r"\n## ", s)[1:]:
        t = re.match(r".*?Missão (\d+)", parte.split("\n")[0])
        x = re.search(r"### 💡 Para começar\n(.*?)\n### ", parte, re.S)
        if t and x:
            txt = re.sub(r"[|*#>]", " ", x.group(1)); out["m" + t.group(1)] = len([w for w in txt.split() if re.search(r"\w", w)])
    return out

def tamanho(n):
    if n < 250: return "🟢 Curta"
    if n <= 450: return "🟡 Normal"
    if n <= 650: return "🔴 Grande"
    return "⚠️ Acima de 650"

# ---------------- docx ----------------
def novo():
    doc = Document()
    st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(11)
    for s in doc.sections: s.left_margin = s.right_margin = Cm(2); s.top_margin = s.bottom_margin = Cm(2)
    return doc

def par(doc, texto, negrito_ini=None, estilo=None):
    p = doc.add_paragraph(style=estilo) if estilo else doc.add_paragraph()
    if negrito_ini:
        r = p.add_run(negrito_ini); r.bold = True
    p.add_run(texto.lstrip() if negrito_ini else texto)
    return p

def bullet(doc, texto, negrito_ini=None, nivel=0):
    p = doc.add_paragraph(style="List Bullet" if nivel == 0 else "List Bullet 2")
    if negrito_ini:
        r = p.add_run(negrito_ini); r.bold = True
    p.add_run(texto.lstrip() if negrito_ini else texto); return p

def tabela(doc, cab, linhas):
    t = doc.add_table(rows=1, cols=len(cab)); t.style = "Table Grid"
    for i, c in enumerate(cab):
        cel = t.rows[0].cells[i]; cel.text = ""; r = cel.paragraphs[0].add_run(c); r.bold = True
    for l in linhas:
        cs = t.add_row().cells
        for i, v in enumerate(l): cs[i].text = str(v)
    doc.add_paragraph()
    return t

ORDEM = ["🎮 Mão na massa", "🟢 Básico", "🟡 Desafio", "🔴 Turbo", "🌎 Onde eu uso isso?", "✔✖ Perguntas rápidas e fechamento", "📖 O que significa?", "🔁 Lembra? (missões anteriores)"]
def rot(g): return re.sub(r"\s*\(\d+\)\s*$", "", g["rot"]).strip()

def gabarito(doc, m):
    gs = sorted(m["grupos"], key=lambda g: ORDEM.index(rot(g)) if rot(g) in ORDEM else 99)
    for g in gs:
        doc.add_heading(rot(g), level=4)
        for at in g["ats"]:
            tit = re.sub(r"^[✔👀]\s*", "", at["tit"]).strip()
            p = doc.add_paragraph(); r = p.add_run(("👀 " if at["prof"] else "") + tit); r.bold = True
            for l in at["txt"]:
                bullet(doc, l, nivel=1 if False else 0)

def guia(serie):
    A = D[serie]; ms = A["missoes"]; fixas = [m for m in ms if re.fullmatch(r"m[1-6]", m["id"])]
    extras = [m for m in ms if m["id"] in ("m7", "m8")]; rv = next(m for m in ms if m["id"] == "rv"); rc = next(m for m in ms if m["id"] == "rc")
    pal = palavras_fonte(serie)
    doc = novo()
    titulo = f"Guia do Professor – Informática – {serie}º ano – {B}º bimestre de 2027"
    doc.add_heading(titulo, level=0)
    par(doc, "Prof. Welington Laignier · Portal da Informática · EMEF Juscelino Kubitschek, Curionópolis (PA)")
    par(doc, " planejamento e correção do bimestre: cronograma, habilidades da BNCC, tempo da aula, o que cada missão ensina, o "
        "🌎 Onde eu uso isso?, o gabarito completo de cada atividade, a avaliação, a revisão e a recuperação. Para conduzir a aula "
        "(falas, dinâmicas, manejo da turma e as respostas na hora), abra o Roteiro do professor: painel › 🎤 Aula › Tela da aula.", "📌 Para que serve: ")
    par(doc, f" feito da apostila que está no portal (versão {VERSAO}, conferida em 10/12/2026: missões, BNCC, gabaritos, português e fatos). "
        "Se a apostila mudar, o guia é gerado de novo. O gabarito da prova não fica neste guia: no painel, aba 📝 Prova › 👁️ Mostrar gabarito.", "🔎 De onde vem: ")

    # 📅 Cronograma
    doc.add_heading("📅 Cronograma do bimestre", level=1)
    ini, fim = PER[B]
    par(doc, f"São 6 aulas de missão, 1 aula de 🔁 Revisão e a prova no portal. As 2 missões extras (⭐ 7 e 8) só entram onde sobrar aula. "
        f"Turmas: {TURMAS[serie]}, cada uma com 1 aula por semana, no contraturno.")
    par(doc, f" entram quando sair o Calendário Escolar 2027 da SEMED. No portal, o {B}º bimestre vai, por enquanto, de {ini} a {fim}/2027. "
        "Com o calendário e os horários de 2027 cadastrados, o 🗺️ Panorama do painel monta sozinho a ordem das aulas de cada turma, "
        "e o 📒 Diário recebe o cronograma.", "Datas: ")
    lin = []
    for i, m in enumerate(fixas, 1):
        lin.append([f"Aula {i}", limpa(m["titulo"]), (lambda o: o[:1].upper() + o[1:])(limpa(m["objetivo"]).rstrip(".")), " · ".join(codigos(m))])
    lin.append([f"Aula {len(fixas)+1}", "🔁 Revisão para a prova", "Retomar as missões que a turma estudou (o painel escolhe pelo Diário)", "todas"])
    lin.append([f"Aula {len(fixas)+2}", "📝 Prova no portal", "Até 10 questões, só das missões que a turma estudou", "—"])
    lin.append(["Depois da prova", "📝 Atividade de recuperação", "Para quem não fechou 5,0; liberada aluno por aluno no painel", "—"])
    for m in extras:
        lin.append(["⭐ Se sobrar aula", limpa(m["titulo"]), (lambda o: o[:1].upper() + o[1:])(limpa(m["objetivo"]).rstrip(".")), " · ".join(codigos(m))])
    tabela(doc, ["Quando", "Missão", "O aluno aprende a…", "BNCC"], lin)
    par(doc, " entram quando a turma está adiantada ou quando o calendário dá uma semana a mais; também servem para reposição, "
        "para quem termina rápido e para o 🏠 estudo em casa. Uma extra que não for usada passa para o bimestre seguinte (cada missão é independente).", "⭐ Missões extras: ")
    par(doc, " cada missão é uma aula completa. Quem faltou faz a próxima normalmente e recupera a missão perdida pelo 🏠 em casa ou numa extra.", "Aluno que faltou: ")

    # 📚 BNCC
    doc.add_heading("📚 Habilidades da BNCC (Computação)", level=1)
    par(doc, "Códigos conferidos com o texto oficial da BNCC Computação em 08/12/2026. Na tabela, a habilidade vem resumida em linguagem simples.")
    fonte = open(f"{R}/fontes/informatica-{serie}ano-2027-{B}bim.md", encoding="utf-8").read()
    temas = {"m" + k: v.strip() for k, v in re.findall(r"\| \S+ Missão (\d) – [^|]*\| ([^|]+) \|", fonte)}
    usos = {}
    for m in fixas + extras:
        for c in codigos(m): usos.setdefault(c, []).append(("⭐ " if m in extras else "") + "M" + m["id"][1:])
    tabela(doc, ["Código", "Eixo", "Habilidade (resumo)", "Missões"],
           [[c, EIXO[BNCC[c][0]], BNCC[c][1], ", ".join(usos[c])] for c in sorted(usos)])
    dif = [m for m in fixas + extras if temas.get(m["id"]) and temas[m["id"]] not in {EIXO[BNCC[c][0]] for c in codigos(m)}]
    if dif:
        par(doc, f"na tabela “Como usar esta apostila”, a apostila mostra o tema de cada missão. Em {e_lista(['M' + m['id'][1:] for m in dif])}, o tema escrito "
            f"({', '.join(sorted({temas[m['id']] for m in dif}))}) não é o eixo da habilidade escolhida ({', '.join(sorted({EIXO[BNCC[c][0]] for m in dif for c in codigos(m)}))}). "
            "Não muda nada na aula; fica anotado para o professor decidir se troca o nome do tema na apostila.", "Observação: ")

    # ⏱️ Tempo
    doc.add_heading("⏱️ A aula de 1h15, passo a passo", level=1)
    par(doc, "Este é o tempo padrão da Tela da aula (75 minutos). O intervalo de 15 minutos entre uma turma e outra não entra na conta.")
    tabela(doc, ["", "Momento", "Minutos"], [[i, t, m] for i, t, m in TEMPO] + [["", "Total", sum(x[2] for x in TEMPO)]])
    lin = []
    for m in fixas + extras:
        n = pal.get(m["id"], 0); v = m.get("video")
        lin.append([("⭐ " if m in extras else "") + "M" + m["id"][1:], f"{n} palavras · {tamanho(n)}",
                    "✅ no ar" if v else "⏳ na fila dos vídeos de 2027"])
    par(doc, "Tamanho da leitura guiada (regra de 30/11/2026: curta até 250 palavras, normal de 250 a 450, grande de 450 a 650) e vídeo de cada missão:")
    tabela(doc, ["Missão", "💡 Para começar (leitura guiada)", "🎬 Vídeo"], lin)

    # 🗺️ Missões
    doc.add_heading("🗺️ As missões, uma por uma", level=1)
    par(doc, "Para cada missão: o objetivo, a habilidade da BNCC, as palavras do 📖 O que significa?, o 🌎 Onde eu uso isso? e o gabarito de todas as atividades, "
        "na ordem em que o aluno faz. ✔ = o portal corrige sozinho; 👀 = o professor confere. Cada aula abre com o 🔁 Lembra? (perguntas de missões anteriores) e "
        "fecha com as Perguntas rápidas e o resumo para completar.")
    for m in fixas + extras:
        doc.add_heading(("⭐ " if m in extras else "") + limpa(m["titulo"]), level=2)
        par(doc, limpa(m["objetivo"]), "Objetivo: ")
        cs = codigos(m)
        par(doc, "; ".join(f"{c} – {BNCC[c][1]}" for c in cs), "BNCC: ")
        if m.get("termos"): par(doc, ", ".join(limpa(t) for t in m["termos"]) + ".", "📖 Palavras explicadas: ")
        o = m.get("ondeUso") or {}
        if o:
            p = doc.add_paragraph(); r = p.add_run("🌎 Onde eu uso isso?"); r.bold = True
            for it in o.get("itens", []): bullet(doc, limpa(it))
            if o.get("reflexao"): bullet(doc, "💭 " + limpa(o["reflexao"]))
        al = [limpa(a) for a in (m.get("alertas") or [])]
        if al: par(doc, " ".join(al), "⚠️ Aviso da apostila: ")
        p = doc.add_paragraph(); r = p.add_run("✅ Gabarito"); r.bold = True
        gabarito(doc, m)

    # 🔁 Revisão
    doc.add_heading("🔁 Revisão para a prova", level=1)
    par(doc, "Última aula antes da prova (o 🗺️ Panorama marca sozinho). O portal mostra só as missões que a turma estudou. Gabarito, por nível:")
    gabarito(doc, rv)

    # 📝 Avaliação
    doc.add_heading("📝 Avaliação", level=1)
    par(doc, "A nota do bimestre vai de 0 a 10 e a média para aprovação é 5,0. Tudo é calculado sozinho no 📒 Diário e no boletim.")
    tabela(doc, ["Parte", "Como conta", "Máximo"], [
        ["A · 🟢 Básico (o visto)", "Até 4,0, divididos pelas aulas de missão que a turma teve (as extras e a Revisão contam quando houve)", "4,0"],
        ["A · 🟡 Desafio e 🔴 Turbo", "0,25 cada um completo", "1,0"],
        ["B · 📝 Prova no portal", "Proporcional aos acertos (até 10 questões, só das missões estudadas)", "5,0"],
        ["Nota do bimestre", "A + B", "10,0"]])
    par(doc, " o visto da missão sai quando o aluno termina o 🟢 Básico (o 🎮 Mão na massa entra junto) com pelo menos 70% de aproveitamento: "
        "cada tarefa certa de primeira vale 100% e cada erro antes de acertar tira um pouco. Na 👣 Trilha Passo a Passo o mínimo é 50%. "
        "Abaixo disso, o aluno vê “🎯 Quase lá!” e a lista do que refazer. Os dois números podem ser mudados em ⚙️ Configurar › 🎛️ Ajustes da aula. "
        "A Revisão e a recuperação não entram nessa regra. O visto marcado à mão no Diário sempre vale.", "🎯 Visto com domínio: ")
    pr = json.load(open(f"{T}/prova-{B}.json", encoding="utf-8"))[serie]
    por = f"{pr['min']} por missão" if pr['min'] == pr['max'] else f"de {pr['min']} a {pr['max']} por missão"
    par(doc, f" o banco tem {pr['total']} questões ({por}; {pr['me']} de múltipla escolha e {pr['vf']} de verdadeiro ou falso, das Perguntas rápidas). "
        "Na aba 📝 Prova o painel marca sozinho as missões que a turma estudou (pelo cronograma do Diário) e o professor confere. "
        "Aluno 🧩 com “3 alternativas” vê só 3 opções por questão.", "Prova: ")
    par(doc, " no lugar da prova, o professor pode escolher a 📝 Aula avaliativa ou “só tarefas” em 📝 Prova › 🧭 Como avaliar este bimestre?", "Outros jeitos de avaliar: ")

    # 📝 Recuperação
    doc.add_heading("📝 Atividade de recuperação", level=1)
    par(doc, "A recuperação é contínua: a atividade fica no portal e só aparece para o aluno que o professor libera (painel › 📝 Prova › coluna Atividade de recuperação). "
        "Vale de 0 a 10, só das missões que a turma estudou, sem dica e sem resolução comentada; o aluno pode reler a missão antes de responder. "
        "Certa de primeira vale o ponto inteiro; cada erro tira um pouco. A nota vai sozinha para o boletim e substitui a do bimestre quando for maior. "
        "Outro caminho, no mesmo lugar: “Liberar recuperação” abre uma 2ª tentativa da prova só para aquele aluno (vale a maior nota).")
    gabarito(doc, rc)

    pr = json.load(open(f"{T}/prova-{B}.json", encoding="utf-8"))[serie]
    # 👣 / 🧩
    doc.add_heading("👣 Trilha Passo a Passo e alunos 🧩", level=1)
    par(doc, "O aluno marcado com 👣 no painel abre sozinho a Trilha Passo a Passo desta série: as mesmas missões, mais simples, quase tudo por clique, "
        "sem Desafio e Turbo, com uma pergunta só no 🔁 Lembra? e duas situações no 🌎 Onde eu uso isso?. As respostas da Trilha aparecem na Tela da aula "
        f"quando o professor abre a apostila da Trilha. Na prova, a Trilha tem, por missão, {faixa(pr['trilha']['me'])} de {pr['trilha']['alt']} alternativas e {faixa(pr['trilha']['vf'])} de verdadeiro ou falso.")
    par(doc, "Os 📝 Apoios de cada aluno 🧩 (PEI) ficam no painel e são revistos no começo do ano, com os PEIs novos (só leitura).")

    out = f"{T}/Guia do Professor - Informatica - {serie}o ano - {B}o bimestre de 2027.docx"
    doc.save(out); print("ok", out)
    return titulo

for s in SERIES: guia(s)

#!/usr/bin/env python3
"""📝 VERIFICADOR DE PORTUGUÊS das apostilas (10/12/2026, conversa 🔎 Autonomia 2027, revisão de português de 2027).

Ajuda a revisão ortográfica rigorosa (regra de ouro do professor). NÃO substitui a leitura atenta: ele só aponta
suspeitos. Cada apontamento é conferido à mão (muitos são de propósito: erros dos exercícios de "ache o bug",
nomes de variáveis sem acento, palavras de caça-palavras, endereços falsos de golpes de exemplo).

Uso (na raiz do portal):
    pip install --break-system-packages spylls          # uma vez
    (cd /tmp && npm i dictionary-pt-br)                   # uma vez: dicionário pt-BR do LibreOffice (VERO)
    node ferramentas/portugues/extrai.js . informatica-6ano-2027-1bim informatica-6ano-2027-1bim-trilha > /tmp/seg.json
    python3 ferramentas/portugues/verificar_portugues.py /tmp/seg.json            # ortografia + padrões
    python3 ferramentas/portugues/verificar_portugues.py /tmp/seg.json --so-padroes

Dicionário: procura em $DIC_PT_BR, depois em /tmp/node_modules/dictionary-pt-br/index, depois em ./node_modules.
Palavras aceitas (termos técnicos, nomes): ferramentas/portugues/aceitas.txt (uma por linha).

Os PADRÕES vêm dos erros que a revisão de 2027 encontrou (ver docs/PADRAO-DE-QUALIDADE.md › Português):
  • pronome reto como objeto (troque ele, chama ele, faz ela girar) → forma culta (troque-o, o chama, a faz girar)
  • regência: chegar a (não "chegar no/na/num"), responder a (uma pergunta, aos colegas), precisar de + nome,
    ligar a (porta USB), gostar de (que você deve gostar → de que você deve gostar)
  • mistura de você com te (não te representa → não representa você)
  • frase começando por pronome oblíquo (Se espalha → Espalha-se)
"""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))

PADROES = [
    (r"\b(troque|coloque|pegue|chame|mova|arraste|guarde|use|abra|feche|salve|mostre|apague|leve|ponha|deixe|chamar|usar|colocar|pegar|achar|mostrar|abrir|executa|chama|usa|pega|coloca|mostra|troca|arrasta|deixa|faz|fazer)\*{0,2} (ele|ela|eles|elas)\b(?! mesm)", "pronome reto como objeto (troque ele → troque-o)"),
    (r"\bcheg\w* (na|no|nas|nos|num|numa) (?!ordem|hora|tempo|mesmo|mesma|fim|final)", "regência: chegar a (não chegar no/na/num)"),
    (r"\brespond\w* (uma|um|o|os|as) (pergunta|perguntas|condição|colegas|questão|questões|mensagem|mensagens)\b", "regência: responder a"),
    (r"\b(o que|ao que|no que|assunto que) (você |eu |a gente )?(não )?precis\w*\b(?! \w+(ar|er|ir)\b)", "regência: precisar de + nome"),
    (r"\blig\w* (na|no) (porta|entrada|tomada)\b", "regência: ligar a"),
    (r"(?<!de )\bque você (deve |vai )?gost\w*\b", "regência: gostar de (de que você gosta)"),
    (r"\bte (represent|ajud|mostr|deix|cham|avis)\w*", "mistura de você com te"),
    (r"(^|[\"|] ?|\. )(Se|Me|Te) (espalha|repete|chama|esconde|disfarça|prende|parece|conecta|move|transforma|junta)\b", "começo com pronome oblíquo (Se espalha → Espalha-se)"),
    (r"\b(\w{3,}) \1\b", "palavra repetida (confira: la la la, toc toc são de propósito)"),
    (r"\bPorque\b[^.!?]*\?", "pergunta com 'Porque' (o certo é 'Por que')"),
    (r"\b(derrepente|concerteza|agente (?:vai|faz|pode|tem|precisa)|menas|seje|a nível de|afim de|ao invés de)\b", "erro comum"),
    (r"\bà (partir|ele|ela|eles|elas|você|vocês|um|uma|cada|qualquer|todo|toda|esse|essa|este|esta|isso|isto|mim)\b", "crase indevida"),
]


def dicionario():
    from spylls.hunspell import Dictionary
    for base in [os.environ.get("DIC_PT_BR"), "/tmp/node_modules/dictionary-pt-br/index", os.path.join(os.getcwd(), "node_modules/dictionary-pt-br/index")]:
        if base and os.path.exists(base + ".dic"):
            return Dictionary.from_files(base)
    sys.exit("Dicionário não achado: rode (cd /tmp && npm i dictionary-pt-br) ou defina DIC_PT_BR.")


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    segs = json.load(open(sys.argv[1]))
    so_padroes = "--so-padroes" in sys.argv
    limpa = lambda t: re.sub(r"<[^>]+>|https?://\S+|&[a-z]+;", " ", t)
    if not so_padroes:
        d = dicionario()
        aceitas = set()
        f = os.path.join(AQUI, "aceitas.txt")
        if os.path.exists(f):
            aceitas = {l.strip().lower() for l in open(f, encoding="utf8") if l.strip() and not l.startswith("#")}
        cache = {}
        def ok1(w):
            if w.lower() in aceitas: return True
            if w not in cache: cache[w] = d.lookup(w) or d.lookup(w.lower())
            return cache[w]
        ach = {}
        for onde, t in segs:
            t = re.sub(r"[\w.-]+\.(com|br|org|jpg|png|docx|pdf|txt|exe|webp|mp3|mp4|html|gif|xlsx|pptx|zip|js|md|xyz|net|apk)\b", " ", limpa(t), flags=re.I)
            for m in re.finditer(r"[A-Za-zÀ-ÖØ-öø-ÿ]+(?:-[A-Za-zÀ-ÖØ-öø-ÿ]+)*", t):
                w = m.group()
                if len(w) < 2 or (len(w) <= 6 and w.isupper()) or ok1(w) or ("-" in w and all(ok1(p) for p in w.split("-") if p)):
                    continue
                e = ach.setdefault(w, [0, []]); e[0] += 1
                if len(e[1]) < 2: e[1].append(f"{onde}: …{t[max(0, m.start() - 40):m.end() + 30]}…".replace("\n", " "))
        print(f"## 🔤 Ortografia: {len(ach)} palavra(s) fora do dicionário (confira cada uma)")
        for w, (n, ex) in sorted(ach.items(), key=lambda x: (-x[1][0], x[0])):
            print(f"{w} ×{n}"); [print("    " + e) for e in ex]
    print("\n## ✍️ Padrões de gramática (confira cada um)")
    k = 0
    for onde, t in segs:
        t2 = limpa(t)
        for pat, nome in PADROES:
            for m in re.finditer(pat, t2, flags=0 if nome.startswith("pergunta") or nome.startswith("começo") else re.I):
                if nome.startswith("palavra repetida") and m.group(1).lower() in ("la", "toc", "tum", "passo", "polichinelo", "lê", "para", "pula", "correr"):
                    continue
                k += 1
                print(f"[{nome}] {onde}: …{t2[max(0, m.start() - 50):m.end() + 40]}…".replace("\n", " "))
    print(f"\n{k} apontamento(s) de padrão.")


if __name__ == "__main__":
    main()

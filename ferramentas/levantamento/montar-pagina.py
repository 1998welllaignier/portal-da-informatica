#!/usr/bin/env python3
"""📸 Monta a página do levantamento das telas (17/12/2026).
Uso: python3 ferramentas/levantamento/montar-pagina.py <pasta das fotos (telas.json + png)> <pasta de saída>
Gera <saída>/levantamento.html + <saída>/f/<id>-pc.webp e -cel.webp (publicar como artifact com os arquivos de f/)."""
import json, os, subprocess, sys, html
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(out, "f"), exist_ok=True)
aqui = os.path.dirname(os.path.abspath(__file__))
SUG = json.loads(subprocess.check_output(["node", "-e", f"process.stdout.write(JSON.stringify(require({json.dumps(os.path.join(aqui, 'sugestoes.js'))})))"]))
telas = json.load(open(os.path.join(src, "telas.json")))
itens = []
for t in telas:
    fotos = {}
    for k, w in (("pc", 1100), ("cel", 390)):
        p = os.path.join(src, f"{t['id']}-{k}.png")
        if not os.path.exists(p):
            continue
        im = Image.open(p).convert("RGB")
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(os.path.join(out, "f", f"{t['id']}-{k}.webp"), "WEBP", quality=62, method=6)
        fotos[k] = f"f/{t['id']}-{k}.webp"
    chave = "jogo" if t["id"].startswith("jogo-") else t["id"]
    pri, sug = SUG.get(chave, ["baixa", ""])
    itens.append({"id": t["id"], "g": t["g"], "n": t["nome"], "pri": pri, "sug": sug, "f": fotos})
dados = json.dumps(itens, ensure_ascii=False).replace("<", "\\u003c")
modelo = open(os.path.join(aqui, "pagina-modelo.html"), encoding="utf8").read()
open(os.path.join(out, "levantamento.html"), "w", encoding="utf8").write(modelo.replace("/*DADOS*/[]", dados))
print(len(itens), "telas")

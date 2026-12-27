#!/usr/bin/env python3
"""🕰️ VERSÃO VELHA (27/12/2026): acha arquivo que foi ao ar mudado, mas com o mesmo ?v= no index.html
(o navegador que já visitou o portal continuaria com o antigo). Aconteceu com dados/explicacoes-prof.js de 30/11 a 27/12.
Uso: python3 ferramentas/auditoria/versao_velha.py   (compara a cópia atual com as publicações do main; certo = 0)"""
import re, subprocess, sys
g = lambda *a: subprocess.run(["git", *a], capture_output=True, text=True).stdout
pega = lambda t: dict(re.findall(r'(?:src|href)="([^"?]+)\?v=([^"]+)"', t))
arvore = lambda c: {l.split("\t")[1]: l.split()[2] for l in g("ls-tree", "-r", c, "js", "css", "dados").splitlines()}
atual = pega(open("index.html", encoding="utf-8").read())
atual.pop("dados/versoes.js", None)
hoje = {f: g("hash-object", f).strip() for f in atual}
faltam, ruins, visto = set(atual), {}, 0
for c in g("log", "--first-parent", "--format=%h", "origin/main").split():
    if not faltam: break
    v = pega(g("show", c + ":index.html")); visto += 1
    faltam = {f for f in faltam if v.get(f) == atual[f]}
    if not faltam: break
    a = arvore(c)
    for f in list(faltam):
        if a.get(f) and a[f] != hoje[f]: ruins[f] = c; faltam.discard(f)
for f, c in ruins.items(): print("✗", f, "?v=" + atual[f], "já foi ao ar com outro conteúdo em", c)
print(f"{len(atual)} arquivos, {visto} publicações olhadas, {len(ruins)} com versão velha"); sys.exit(1 if ruins else 0)

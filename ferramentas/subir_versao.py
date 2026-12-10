#!/usr/bin/env python3
"""🔢 Sobe a versão do portal sozinho (fila do portal, item 🔐 Segurança, 10/12/2026).

Uso (na pasta do portal, DEPOIS do `git pull --rebase` e ANTES do commit):
    python3 ferramentas/subir_versao.py            # troca de verdade
    python3 ferramentas/subir_versao.py --ver      # só mostra o que faria

O que faz:
1. Escolhe a versão nova: data de hoje + a próxima letra livre (20261210a, b … z, za, zb…), olhando a versão que já está no
   index.html (assim duas conversas no mesmo dia não repetem a mesma versão).
2. Troca o `window.PORTAL_VERSAO` e o `?v=` SÓ dos arquivos .js/.css que mudaram (em relação ao último commit, mais os novos ainda
   não guardados), para os navegadores dos alunos baixarem só o que mudou.
3. Avisa se algum arquivo .js novo ainda não foi ligado no index.html.
"""
import re, subprocess, sys, datetime, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ver = "--ver" in sys.argv

def git(*a):
    return subprocess.run(["git", *a], cwd=RAIZ, capture_output=True, text=True).stdout

def proxima(atual, hoje):
    if not atual.startswith(hoje):
        return hoje + "a"
    suf = atual[len(hoje):] or "a"
    if suf[-1] < "z":
        return hoje + suf[:-1] + chr(ord(suf[-1]) + 1)
    return hoje + suf + "a"   # depois do z vem za, zb…

idx = os.path.join(RAIZ, "index.html")
s = open(idx, encoding="utf-8").read()
atual = re.search(r'PORTAL_VERSAO = "([0-9a-z]+)"', s).group(1)
nova = proxima(atual, datetime.date.today().strftime("%Y%m%d"))
mudou = set(l[3:].strip() for l in git("status", "--porcelain").splitlines()) | set(git("diff", "--name-only", "HEAD").split())
mudou = sorted(f for f in mudou if re.match(r"^(js|css|dados)/.*\.(js|css)$", f))
trocados, novos = [], []
for f in mudou:
    padrao = re.escape(f) + r"\?v=[0-9a-z]+"
    if re.search(padrao, s):
        s = re.sub(padrao, f + "?v=" + nova, s); trocados.append(f)
    elif f.endswith(".js") and f.startswith("js/") and f not in s:
        novos.append(f)
s = re.sub(r'PORTAL_VERSAO = "[0-9a-z]+"', 'PORTAL_VERSAO = "%s"' % nova, s)
print("Versão: %s → %s" % (atual, nova))
for f in trocados: print("  ?v= trocado:", f)
for f in novos: print("  ⚠️ arquivo novo que o index.html ainda não carrega:", f)
if not trocados: print("  (nenhum .js/.css mudou: só a PORTAL_VERSAO)")
if not ver:
    open(idx, "w", encoding="utf-8").write(s)
    print("✅ index.html atualizado.")

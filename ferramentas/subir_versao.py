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
4. ⚡ (16/12/2026) Refaz `dados/versoes.js`: a impressão digital (8 letras) de cada arquivo que o portal carrega na hora
   (apostilas, atividades, ilustrações, roteiros, histórias, provas e o Blockly). Os computadores só baixam de novo o
   arquivo cuja impressão mudou (js/rapido.js › vDados). Só refazer, sem subir versão: `--versoes`.
"""
import re, subprocess, sys, datetime, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 23/12/2026: --help (ou qualquer opção desconhecida) só mostra o uso, sem trocar nada
_desconhecidas = [x for x in sys.argv[1:] if x not in ("--ver", "--versoes")]
if _desconhecidas:
    print(__doc__)
    if any(x not in ("-h", "--help") for x in _desconhecidas):
        print("❌ Opção desconhecida:", " ".join(_desconhecidas), "— nada foi trocado.")
        sys.exit(2)
    sys.exit(0)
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

PASTAS_DADOS = ["dados/conteudo", "dados/atividades", "dados/ilustracoes", "dados/roteiros", "dados/historias",
                "dados/provas", "dados/provas-explicacoes", "lib/blockly"]
def versoes_dados():
    """⚡ monta dados/versoes.js; devolve a impressão do próprio arquivo (vai no ?v= dele no index.html)"""
    import hashlib, json
    m = {}
    for pasta in PASTAS_DADOS:
        d = os.path.join(RAIZ, pasta)
        for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            if f.endswith(".js"):
                m[pasta + "/" + f] = hashlib.md5(open(os.path.join(d, f), "rb").read()).hexdigest()[:8]
    txt = ("/* ⚡ GERADO por ferramentas/subir_versao.py (não editar à mão): a impressão digital de cada arquivo de dados.\n"
           "   O portal pede cada arquivo com ?v=<impressão> (js/rapido.js › vDados); arquivo que não mudou não é baixado de novo. */\n"
           "window.PORTAL_VERSOES = " + json.dumps(m, separators=(",", ":"), sort_keys=True) + ";\n")
    alvo = os.path.join(RAIZ, "dados", "versoes.js")
    if not ver:
        open(alvo, "w", encoding="utf-8").write(txt)
    return hashlib.md5(txt.encode("utf-8")).hexdigest()[:8], len(m)

idx = os.path.join(RAIZ, "index.html")
if "--versoes" in sys.argv:
    h, n = versoes_dados(); s = open(idx, encoding="utf-8").read()
    s = re.sub(r"dados/versoes\.js\?v=[0-9a-z]+", "dados/versoes.js?v=" + h, s); open(idx, "w", encoding="utf-8").write(s)
    print("⚡ dados/versoes.js: %d arquivos, impressão %s" % (n, h)); sys.exit(0)
s = open(idx, encoding="utf-8").read()
atual = re.search(r'PORTAL_VERSAO = "([0-9a-z]+)"', s).group(1)
nova = proxima(atual, datetime.date.today().strftime("%Y%m%d"))
mudou = set(l[3:].strip() for l in git("status", "--porcelain").splitlines()) | set(git("diff", "--name-only", "HEAD").split())
mudou |= set(git("diff", "--name-only", "origin/main", "HEAD").split())   # ⚡ 16/12: também o que já está em commit e ainda não subiu (ramo)
mudou = sorted(f for f in mudou if re.match(r"^(js|css|dados)/.*\.(js|css)$", f) and f != "dados/versoes.js")
trocados, novos = [], []
for f in mudou:
    padrao = re.escape(f) + r"\?v=[0-9a-z]+"
    if re.search(padrao, s):
        s = re.sub(padrao, f + "?v=" + nova, s); trocados.append(f)
    elif f.endswith(".js") and f.startswith("js/") and f not in s:
        novos.append(f)
s = re.sub(r'PORTAL_VERSAO = "[0-9a-z]+"', 'PORTAL_VERSAO = "%s"' % nova, s)
hv, nv = versoes_dados()
s = re.sub(r"dados/versoes\.js\?v=[0-9a-z]+", "dados/versoes.js?v=" + hv, s)
print("Versão: %s → %s" % (atual, nova))
for f in trocados: print("  ?v= trocado:", f)
for f in novos: print("  ⚠️ arquivo novo que o index.html ainda não carrega:", f)
if not trocados: print("  (nenhum .js/.css mudou: só a PORTAL_VERSAO)")
print("  ⚡ dados/versoes.js: %d arquivos, impressão %s" % (nv, hv))
if not ver:
    open(idx, "w", encoding="utf-8").write(s)
    print("✅ index.html atualizado.")

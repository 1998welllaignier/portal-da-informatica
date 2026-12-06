#!/usr/bin/env python3
"""🗺️ Rascunho do mapa do vídeo, com o TIPO, o ESTILO e os EFEITOS de cada cena escolhidos pela régua.

uso:  python3 ferramentas/animacao/mapa_sugerido.py <pasta_do_video>      (lê <pasta>/falas.txt)
      → escreve <pasta>/MAPA-rascunho.md e mostra na tela

Para que serve (pedido do professor, 06/12/2026): ele não escolhe efeito nenhum. Este script aplica as
regras escritas do docs/CARDAPIO-ANIMACAO.md (seção 3: tipo → estilo; seção 5.7: efeitos de acabamento)
lendo a fala de cada cena, e entrega um rascunho. O diretor de arte (skill "diretor-de-animacao") revisa
o rascunho com o olho de quem entende o assunto (o script só acha sinais nas palavras), acerta o que
precisar e segue. Os efeitos COMPLEMENTAM o estilo da cena; nunca o substituem.
"""
import re, sys, unicodedata, pathlib

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")

# ---- seção 3 da régua: sinais na fala → tipo de cena (a ordem é a prioridade quando dois aparecem) ----
TIPOS = [
    ("T15", "Onde eu uso isso?", "Adesivos do dia a dia", r"onde eu uso"),
    ("T16", "Chamada final", "Cartão final", r"agora e com voces|abram a missao|abra a missao"),
    ("T14", "Vitória", "Personagem feliz + confete", r"missao cumprida|conseguiu|conseguimos|agora (voce )?sabe"),
    ("T13", "Recapitular", "Volta à tela grande com tudo carimbado", r"viu o caminho|resumindo|recapitul|a viagem completa|em resumo"),
    ("T12", "Alerta / regra", "Personagem atuando + placa da regra", r"cuidado|nunca |regra de ouro|perdeu|perigo|golpe|virus|hacker|atencao"),
    ("T17", "Pergunta para a turma", "Show de perguntas", r"e voce,? sabe|qual dest|adivinh|voce sabia"),
    ("T7", "Como fazer no computador", "Tela viva", r"aperte|apertando|clique|clicando|abra o|control|contro[lu]|ctrl|atalho"),
    ("T3", "Mergulho / mudar de escala", "Mergulho", r"vamos entrar|la dentro|por dentro|dentro do cabo|entrar no|saiu do computador"),
    ("T9", "Peça por dentro", "Vista explodida 2D", r"dentro do gabinete|as partes d|camadas d|e feit[oa] de"),
    ("T10", "Rede, rotas", "Mapa de metrô / placa de circuito", r"internet|roteador|wi-?fi|o pacote|servidor|rede "),
    ("T11", "Número, tamanho", "Objetos contáveis", r"mil vezes|quanto cabe|megabyte|gigabyte|byte|bits?\b|milh(ao|oes)"),
    ("T8", "Processo em sequência", "Linha de montagem", r"primeiro.*depois|em seguida|no fim|vira |virou "),
    ("T4", "Lugar / sistema / caminho", "Isométrico 2.5D", r"parece uma cidade|cada parte|vai de|passa por|chegou na|estacao|parada|deposito|fabrica|cidade"),
    ("T6", "Termo em inglês", "Placa do termo", r"touch|software|hardware|download|upload|mouse|pen drive|online|e-?mail|link\b|site\b|app\b"),
    ("T5", "Conceito / lista / comparação", "Adesivo explicativo", r"etapas|tipos|a diferenca|sao pecas|existem|exemplo|\w+, \w+ e \w+|quer dizer|e como uma|chamad[oa]"),
    ("T2", "Problema / mistério", "Personagem atuando", r"o que aconteceu|mas por que|por que|arregal|de repente|sumiu|travou|\bfez\b|digitou|abriu"),
]
VELOZ = r"viaj|corre|voa|trem|pacote|rapido|piscar de olhos|relampago|disparou|embarc"
TODO = r"parece uma cidade|cada parte|todo computador|o caminho|mapa|a viagem completa|resumindo"
QUEBRA = r"virus|golpe|hacker|erro|deepfake|falso|fake|travou|apag|perdeu|pirata|invad"
CONCEITO = r"quer dizer|chama|chamad[oa]|o nome|isso e|e a |e o |sao |etapas"

def tipos_da_cena(i, n, f):
    if i == 0:
        return [("T1", "Abertura", "Abertura de Oscar no próprio mundo")]
    achados = []
    for prio, (c, nome, est, rx) in enumerate(TIPOS):
        m = re.search(rx, f)
        if m: achados.append((m.start(), prio, (c, nome, est)))
    # os dois sinais mais fortes (prioridade da régua), na ordem em que aparecem na fala
    fortes = sorted(achados, key=lambda a: a[1])[:2]
    return [a[2] for a in sorted(fortes)] or [("T5", "Conceito / lista / comparação", "Adesivo explicativo")]

def efeitos(i, n, f, tipos, cont):
    cods = {t[0] for t in tipos}; e = []
    # 1 easing e 10 split text valem sempre (não entram na lista para não poluir o mapa)
    if cods & {"T1", "T2", "T4", "T14"}: e.append("parallax (fundo .3 · ação 1 · frente 1.4)")
    if re.search(VELOZ, f) or "T3" in cods or "T10" in cods: e.append("motion blur no que viaja (comRastro)")
    if cont["pullback"] < 2 and ("T13" in cods or ("T4" in cods and re.search(TODO, f))):
        e.append("pullback: do detalhe para o todo"); cont["pullback"] += 1
    if "T1" in cods and cont["matte"] < 1: e.append("track matte: a palavra-chave do título com o mundo dentro"); cont["matte"] += 1
    if cont["glitch"] < 2 and "T12" in cods and re.search(QUEBRA, f):
        e.append("glitch ≤ 0,3 s no susto (+ som 'glitch')"); cont["glitch"] += 1
    if cods & {"T5", "T6", "T9"} and re.search(CONCEITO, f): e.append("mask reveal na palavra-conceito")
    if cods & {"T5", "T13"} and re.search(r"\w+, \w+ e \w+", f): e.append("split text: a lista entra na palavra (textoNaFala)")
    foco = "holofote no detalhe" if cods & {"T9", "T11", "T12"} else "glow no que está sendo falado"
    e.append(foco)
    return e

def transicao(i, falas, tipos, cont, ult):
    if i >= len(falas) - 1: return "—"
    a, b = falas[i], falas[i + 1]
    ult_a = re.findall(r"[a-z]{5,}", a.split(".")[-2] if a.count(".") > 1 else a)
    ini_b = set(re.findall(r"[a-z]{5,}", b.split(".")[0]))
    comuns = [w for w in ult_a if w in ini_b and w not in ("quando", "agora", "aqui", "computador")]
    if cont["match"] < 2 and (comuns or re.search(r"\bvir(a|ou)\b|transforma", a)):
        cont["match"] += 1; return f"match cut ({(comuns or ['a forma que vira'])[0]})"
    if any(t[0] == "T3" for t in tipos[i]) or any(t[0] == "T3" for t in tipos[i + 1]): return "mergulho / clarão"
    opcoes = ["cortina diagonal", "wipe reto", "íris no que vem a seguir"]   # rodízio: nunca a mesma duas vezes seguidas
    cont["rod"] = cont.get("rod", -1) + 1
    return opcoes[cont["rod"] % 3]

def main():
    pasta = pathlib.Path(sys.argv[1]); txt = (pasta / "falas.txt").read_text(encoding="utf-8")
    falas_orig = [p.strip() for p in re.split(r"\n\s*\n", txt) if p.strip()]
    falas = [norm(p) for p in falas_orig]
    cont = {"pullback": 0, "matte": 0, "glitch": 0, "match": 0}
    tipos = [tipos_da_cena(i, len(falas), f) for i, f in enumerate(falas)]
    linhas = ["# 🗺️ Mapa do vídeo — RASCUNHO da régua (revisar antes de usar)", "",
              "> Gerado por `ferramentas/animacao/mapa_sugerido.py` a partir das falas. O diretor de arte confere cada linha",
              "> pelo sentido (o script só acha sinais nas palavras), acerta o mundo e as emoções e só então escreve as cenas.",
              "> **Sempre, em todas as cenas:** easing em tudo que se move · legenda palavra por palavra · granulado leve do",
              "> vídeo todo (`VIDEO.grao = .04`) · um som para cada ação.", "",
              "**Mundo:** (uma frase: a metáfora nascida do assunto)", "",
              "| Cena | O que a voz diz | Tipo | Estilo | Efeitos (régua 5.7) | Transição para a próxima |",
              "|---|---|---|---|---|---|"]
    ult = ""
    for i, f in enumerate(falas):
        tp = tipos[i]; ef = efeitos(i, len(falas), f, tp, cont); tr = transicao(i, falas, tipos, cont, ult); ult = tr
        resumo = falas_orig[i][:70] + ("…" if len(falas_orig[i]) > 70 else "")
        linhas.append(f"| {i} | {resumo} | {' → '.join(c + ' ' + n for c, n, _ in tp)} | {' → '.join(s for *_, s in tp)} | {' · '.join(ef)} | {tr} |")
    linhas += ["", f"Contagem do vídeo: pullback {cont['pullback']}/2 · track matte {cont['matte']}/1 · glitch {cont['glitch']}/2 · match cut {cont['match']}/2"]
    out = "\n".join(linhas) + "\n"; (pasta / "MAPA-rascunho.md").write_text(out, encoding="utf-8"); print(out)

if __name__ == "__main__":
    main()

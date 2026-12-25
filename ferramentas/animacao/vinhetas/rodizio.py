"""🔁 RODÍZIO DAS VINHETAS 3D (professor, 25/12/2026): cada aula abre com uma vinheta diferente, em ordem fixa por turma.
São 8 vinhetas e 8 missões por bimestre: dentro do bimestre a turma nunca repete. Cada série começa num ponto do circuito
(para o professor também não ver a mesma em todas as turmas) e, a cada bimestre, a ordem anda uma casa.
uso: python3 rodizio.py 2027-7ano-m5        → nome da vinheta (pela pasta do vídeo; sem -bN = 1º bimestre)
     python3 rodizio.py --tabela            → a tabela dos 4 bimestres
Vinheta nova: só ACRESCENTAR no fim muda a conta de todas; vídeo já feito não se refaz por causa disso."""
import re, sys
ORDEM = ["portal3d", "fabrica3d", "cubo3d", "foguete3d", "cidade3d", "fliperama3d", "impressora3d", "mar3d"]
NOMES = {"portal3d": "O Portal", "fabrica3d": "A Fábrica", "cubo3d": "O Cubo", "foguete3d": "O Foguete", "cidade3d": "A Cidade",
         "fliperama3d": "O Fliperama", "impressora3d": "A Impressora 3D", "mar3d": "O Fundo do Mar"}
INICIO = {6: 0, 7: 2, 8: 4, 9: 6}

def vinheta(serie, missao, bim=1):
    return ORDEM[(INICIO[serie] + (missao - 1) + (bim - 1)) % len(ORDEM)]

def da_pasta(nome):
    m = re.search(r"([6-9])ano(?:-b([1-4]))?-m(\d+)", nome)
    if not m: raise SystemExit(f"⛔ rodízio: não achei série e missão em '{nome}' (use --vinheta-nome <ideia>)")
    return vinheta(int(m[1]), int(m[3]), int(m[2] or 1))

if __name__ == "__main__":
    if sys.argv[1:] == ["--tabela"]:
        for b in range(1, 5):
            print(f"{b}º bimestre"); [print(f"  {s}º ano: " + " · ".join(f"M{m} {NOMES[vinheta(s, m, b)]}" for m in range(1, 9))) for s in INICIO]
    else: print(da_pasta(sys.argv[1]))

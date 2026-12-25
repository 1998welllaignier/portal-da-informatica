"""🎵 Música própria de cada vinheta nova (sintetizada aqui mesmo, sem arquivos de terceiros) + os efeitos da página.
uso: python3 jingle.py <turma|portal|circuito|napolitano|portal3d|fabrica3d|cubo3d> <duração> sons.json saida.wav
Cada vinheta tem a sua cara: turma = festa alegre (palmas, baixo saltitante, sininho); portal = abertura de
programa (crescendo, brilho e um acorde grande quando a tela vira o portal); circuito = eletrônica com pulso e
arpejo subindo, como a faísca correndo."""
import json, sys, os, numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from audio import SR, tt, env, lp, bp, nota, ruido, fx  # os mesmos efeitos dos vídeos

def tom(m, d, forma="sen", vol=.3, a=.005, r=.15):
    t = tt(d); f = nota(m)
    if forma == "sen": y = np.sin(2 * np.pi * f * t)
    elif forma == "quad": y = np.sign(np.sin(2 * np.pi * f * t)) * .6
    elif forma == "serra": y = 2 * (t * f % 1) - 1
    elif forma == "sino": y = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t) + .2 * np.sin(2 * np.pi * f * 3.98 * t)) * np.exp(-t * 4)
    elif forma == "pluck": y = (2 * (t * f % 1) - 1) * np.exp(-t * 9)
    return y * env(len(t), a, min(r, d * .9)) * vol
def poe(out, t0, x):
    if t0 < 0: x = x[int(-t0 * SR):]; t0 = 0  # som que "começou antes" do quadro 0: entra já andando
    s = int(t0 * SR); e = min(len(out), s + len(x))
    if e > s: out[s:e] += x[:e - s]
def bumbo(): t = tt(.35); return np.sin(2 * np.pi * (50 + 120 * np.exp(-t * 30)) * t) * np.exp(-t * 9) * .9
def caixa(): n = ruido(.2); return (bp(n, 1200, 7000) * .6 + np.sin(2 * np.pi * 190 * tt(.2)) * .4) * np.exp(-tt(.2) * 22) * .6
def palma(): n = ruido(.18); return bp(n, 900, 4500) * (np.exp(-tt(.18) * 40) + .5 * np.exp(-np.maximum(0, tt(.18) - .012) * 40) * (tt(.18) > .012)) * .7
def chimbal(): n = ruido(.06); return bp(n, 7000, 14000) * np.exp(-tt(.06) * 70) * .35
def prato(): n = ruido(1.6); return bp(n, 3000, 15000) * np.exp(-tt(1.6) * 2.4) * .45

def turma(d):
    out = np.zeros(int(SR * (d + 2))); bpm = 128; b = 60 / bpm
    # I–V–vi–IV em Sol, com baixo saltitante, palmas no 2 e 4, sininho na melodia
    prog = [[55, 59, 62], [62, 66, 69], [64, 67, 71], [60, 64, 67]]
    mel = [79, 81, 83, 86, 83, 81, 79, 74, 76, 79, 81, 79, 83, 81, 79, 0]
    nbeats = int(d / b) + 1
    for i in range(nbeats):
        t0 = i * b; ac = prog[(i // 4) % 4]
        poe(out, t0, bumbo() * (.9 if i % 2 == 0 else .55))
        if i % 2 == 1: poe(out, t0, palma())
        poe(out, t0 + b / 2, chimbal())
        poe(out, t0, tom(ac[0] - 12, b * .45, "pluck", .5)); poe(out, t0 + b / 2, tom(ac[0], b * .4, "pluck", .3))
        if i % 4 == 0:
            for m in ac: poe(out, t0, tom(m, 4 * b, "sen", .07, .05, .4))
        m = mel[i % 16]
        if m and i >= 2: poe(out, t0, tom(m, b * .9, "sino", .22))
    # final: acorde grande e prato quando a câmera mergulha no cartão
    tf = d - .9
    poe(out, tf, prato())
    for m in (67, 71, 74, 79): poe(out, tf, tom(m, 1.2, "sino", .2))
    return out

def portal(d):
    out = np.zeros(int(SR * (d + 2)))
    # 0–1,3 s: zumbido elétrico e crescendo (a tela ligando)
    t = tt(2.0); sw = np.sin(2 * np.pi * (55 + 30 * t) * t) * .25 + np.sin(2 * np.pi * 110 * t) * .08
    poe(out, 0, sw * np.linspace(0, 1, len(t)) ** 2 * env(len(t), .05, .3))
    # 1,25–2,9 s: órbita = arpejo brilhante rápido sobre um pad
    for i, m in enumerate([72, 76, 79, 84, 79, 76] * 8):
        tt0 = 1.75 + i * .1
        if tt0 < 3.1: poe(out, tt0, tom(m + (i // 6) * 2 % 5, .22, "sino", .14))
    for m in (60, 64, 67, 71): poe(out, 1.7, tom(m, 2.4, "serra", .02, .6, .5))
    # subida até o clarão do logo
    t = tt(.8); poe(out, 3.2, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 1400, len(t))) / SR) * .15 * np.linspace(0, 1, len(t)))
    # 3,35 s: acorde grande (o portal aparece) + bumbo + prato
    for m in (48, 60, 64, 67, 72, 76): poe(out, 4.0, tom(m, 2.4, "serra" if m < 60 else "sino", .07 if m < 60 else .17, .01, 1.4))
    poe(out, 4.0, bumbo()); poe(out, 4.0, prato())
    # 4,25 s em diante: batida leve e melodia curta (o cartão e o professor)
    b = 60 / 120
    for i in range(int((d - 5.6) / b) + 1):
        t0 = 5.6 + i * b; poe(out, t0, bumbo() * .6); poe(out, t0 + b / 2, chimbal())
        if i % 2 == 1: poe(out, t0, caixa() * .5)
    for i, m in enumerate([76, 79, 84, 83, 84, 0, 79, 84]):
        if m: poe(out, 5.95 + i * .3, tom(m, .35, "sino", .2))
    for m in (60, 64, 67, 72): poe(out, d - .9, tom(m, 1.0, "sino", .16))
    poe(out, d - .9, prato() * .7)
    return out

def circuito(d):
    out = np.zeros(int(SR * (d + 2))); b = 60 / 124
    # pulso eletrônico: baixo em colcheias (quadrada filtrada) + bumbo no tempo
    for i in range(int(d / (b / 2)) + 1):
        t0 = i * b / 2; m = [45, 45, 52, 45, 48, 45, 52, 55][i % 8]
        poe(out, t0, lp(tom(m, b / 2 * .9, "quad", .22, .003, .05), 900))
        if i % 2 == 0 and t0 > .1: poe(out, t0, bumbo() * .7)
        if i % 2 == 1: poe(out, t0, chimbal())
    # arpejo subindo junto com a faísca (0,1–2,1 s): cada nota uma letra acendendo
    esc = [69, 72, 76, 79, 81, 84, 88, 91]
    for i in range(16): poe(out, 1.9 + i * .16, tom(esc[i % 8] + 12 * (i // 8), .18, "pluck", .16))
    for i, m in enumerate([81, 76, 72, 69]): poe(out, .05 + i * .2, tom(m, .2, "pluck", .1))  # o PORTAL e a MISSÃO acendendo
    # zaps elétricos nas ramificações
    for t0 in (.05, .75, 4.1, 4.75):
        z = tt(.12); poe(out, t0, np.sin(2 * np.pi * np.cumsum(np.linspace(2400, 600, len(z))) / SR) * np.exp(-z * 30) * .2)
    # pulso da placa: acorde + prato
    for m in (57, 64, 69, 72, 76): poe(out, 6.1, tom(m, 2.0, "sino", .15, .01, 1.2))
    poe(out, 6.1, prato())
    t = tt(.9); poe(out, d - .95, np.sin(2 * np.pi * np.cumsum(np.linspace(200, 2000, len(t))) / SR) * .12 * np.linspace(0, 1, len(t)))
    return out

def napolitano(d):
    """os três estilos em sequência, como a imagem: circuito (0–2,35) → portal (2,35–5,9) → turma (5,9–10)"""
    out = np.zeros(int(SR * (d + 2)))
    # ATO 1 · circuito: baixo pulsando e arpejo subindo enquanto as faíscas correm
    b = 60 / 124
    for i in range(int(1.95 / (b / 2))):
        t0 = i * b / 2; m = [45, 45, 52, 45, 48, 45, 52, 55][i % 8]
        poe(out, t0, lp(tom(m, b / 2 * .9, "quad", .22, .003, .05), 900))
        if i % 2 == 0 and t0 > .1: poe(out, t0, bumbo() * .6)
        if i % 2 == 1: poe(out, t0, chimbal())
    esc = [69, 72, 76, 79, 81, 84, 88, 91]
    for i in range(9): poe(out, .0 + i * .12, tom(esc[i % 8], .16, "pluck", .15))
    for t0 in (1.05, 1.15, 1.05, 1.1):
        z = tt(.12); poe(out, t0, np.sin(2 * np.pi * np.cumsum(np.linspace(2400, 600, len(z))) / SR) * np.exp(-z * 30) * .2)
    # ATO 2 · portal: zumbido da tela ligando, arpejo brilhante da órbita, subida e acorde grande no logo
    t = tt(.9); poe(out, 1.9, (np.sin(2 * np.pi * 110 * t) * .12 + np.sin(2 * np.pi * 55 * t) * .2) * np.linspace(0, 1, len(t)) * env(len(t), .05, .2))
    for m in (60, 64, 67, 71): poe(out, 2.0, tom(m, 1.8, "serra", .02, .5, .5))
    for i, m in enumerate([72, 76, 79, 84, 79, 76] * 3):
        tt0 = 2.45 + i * .04
        if tt0 < 2.98: poe(out, tt0, tom(m, .16, "sino", .13))
    t = tt(.45); poe(out, 2.95, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 1400, len(t))) / SR) * .14 * np.linspace(0, 1, len(t)))
    for m in (48, 60, 64, 67, 72, 76): poe(out, 3.4, tom(m, 1.8, "serra" if m < 60 else "sino", .07 if m < 60 else .17, .01, 1.2))
    poe(out, 3.4, bumbo()); poe(out, 3.4, prato() * .8)
    for i, m in enumerate([76, 79, 84, 79]): poe(out, 4.05 + i * .22, tom(m, .3, "sino", .12))  # brilho enquanto o logo fica na tela
    t = tt(.6); poe(out, 5.15, np.sin(2 * np.pi * np.cumsum(np.linspace(200, 1800, len(t))) / SR) * .13 * np.linspace(0, 1, len(t)))  # o mergulho na tela
    # ATO 3 · turma: festa (bumbo, palmas, baixo saltitante e sininho)
    bt = 60 / 128; prog = [[55, 59, 62], [62, 66, 69], [64, 67, 71], [60, 64, 67]]; mel = [79, 81, 83, 86, 83, 81, 79, 74, 76, 79, 81, 79, 83, 81, 79, 0]
    for i in range(int((d - 5.75) / bt) + 1):
        t0 = 5.75 + i * bt; ac = prog[(i // 4) % 4]
        poe(out, t0, bumbo() * (.9 if i % 2 == 0 else .55))
        if i % 2 == 1: poe(out, t0, palma())
        poe(out, t0 + bt / 2, chimbal())
        poe(out, t0, tom(ac[0] - 12, bt * .45, "pluck", .5)); poe(out, t0 + bt / 2, tom(ac[0], bt * .4, "pluck", .3))
        if i % 4 == 0:
            for m in ac: poe(out, t0, tom(m, 4 * bt, "sen", .07, .05, .4))
        m = mel[i % 16]
        if m and i >= 1: poe(out, t0, tom(m, bt * .9, "sino", .22))
    poe(out, 8.55, prato())
    for m in (67, 71, 74, 79): poe(out, 9.55, tom(m, .9, "sino", .2))
    poe(out, 9.55, bumbo()); poe(out, 9.55, prato() * .6)  # batida final
    return out

def portal3d(d):
    """O Portal em 3D: voo pelo túnel crescendo (0–2,8) → clarão e acorde grande ao atravessar → a MISSÃO cai (bumbo) →
    arpejo subindo com as letras do título (3,95–5,45) → série e professor → confete (prato) → batida leve → acorde final"""
    out = np.zeros(int(SR * (d + 2)))
    t = tt(2.9); sw = np.sin(2 * np.pi * np.cumsum(np.linspace(70, 260, len(t))) / SR) * .22 + np.sin(2 * np.pi * 55 * t) * .12
    poe(out, 0, sw * np.linspace(0, 1, len(t)) ** 1.6 * env(len(t), .05, .2))
    for i in range(22):  # as teclas passando: um tique por objeto, cada vez mais rápido
        tt0 = 2.8 * (1 - (1 - i / 22) ** 1.6)
        poe(out, tt0, tom([72, 76, 79, 83][i % 4] + 12 * (i // 11), .12, "pluck", .09))
    for m in (60, 64, 67, 71): poe(out, .6, tom(m, 2.3, "serra", .018, .9, .3))
    t = tt(.6); poe(out, 2.22, np.sin(2 * np.pi * np.cumsum(np.linspace(400, 2200, len(t))) / SR) * .14 * np.linspace(0, 1, len(t)))
    for m in (48, 55, 60, 64, 67, 72, 76, 79): poe(out, 2.8, tom(m, 2.2, "serra" if m < 60 else "sino", .07 if m < 60 else .15, .01, 1.3))
    poe(out, 2.8, bumbo()); poe(out, 2.8, prato())
    poe(out, 3.44, bumbo() * .9)
    esc = [72, 74, 76, 79, 81, 84, 86, 88, 91]
    for i in range(9): poe(out, 4.2 + i * .165, tom(esc[i], .3, "sino", .17))
    poe(out, 5.7, tom(88, .5, "sino", .2)); poe(out, 5.7, tom(84, .5, "sino", .12))
    for m in (60, 64, 67, 72): poe(out, 6.1, tom(m, 1.4, "sino", .12, .01, .8))
    b = 60 / 120
    for i in range(int((d - 6.75) / b) + 1):
        t0 = 6.75 + i * b; poe(out, t0, bumbo() * .55); poe(out, t0 + b / 2, chimbal())
        if i % 2 == 1: poe(out, t0, palma() * .5)
    poe(out, 6.75, prato() * .8)
    for i, m in enumerate([79, 84, 88, 86, 84, 0, 88, 91]):
        if m: poe(out, 7.1 + i * .28, tom(m, .32, "sino", .15))
    t = tt(.7); poe(out, d - .8, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 2400, len(t))) / SR) * .12 * np.linspace(0, 1, len(t)))
    for m in (60, 64, 67, 72, 76): poe(out, d - .55, tom(m, .9, "sino", .16))
    poe(out, d - .55, prato() * .6)
    return out

def fabrica3d(d):
    """A Fábrica: escuro com zumbido → botão (0,55) → o motor pega embalo e entra um ritmo de máquina (bumbo, martelada de metal e
    chimbal em colcheias) com baixo saltitante → letreiro aceso (6,72) = acorde de festa e melodia de sino → acorde final"""
    out = np.zeros(int(SR * (d + 2))); b = 60 / 132
    def metal(f, v): t = tt(.22); return sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, .5), (2.76, .35), (5.4, .2), (8.9, .1))) * np.exp(-t * 22) * v
    t = tt(.6); poe(out, 0, (np.sin(2 * np.pi * 50 * t) + .4 * np.sin(2 * np.pi * 100 * t)) * .1 * env(len(t), .05, .1))
    t = tt(1.35); poe(out, .58, lp(np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(35, 150, len(t))) / SR)) * .16 * np.linspace(.4, 1, len(t)) * env(len(t), .02, .2), 700))
    poe(out, .55, bumbo()); poe(out, .57, metal(420, .35))
    bx = [45, 45, 57, 45, 48, 48, 60, 48, 50, 50, 62, 50, 52, 52, 64, 55]
    for i in range(int((d - 1.9) / (b / 2)) + 1):
        t0 = 1.9 + i * b / 2; festa = t0 >= 6.7
        poe(out, t0, lp(tom(bx[i % 16], b * .42, "quad", .24, .003, .05), 1100))
        if i % 2 == 0: poe(out, t0, bumbo() * .75)
        else: poe(out, t0, chimbal())
        if i % 4 == 2: poe(out, t0, metal(520 if i % 8 == 2 else 640, .3)); poe(out, t0, palma() * (.6 if festa else .25))
        if not festa and i % 8 == 7: poe(out, t0, metal(980, .16))
    esc = [69, 72, 74, 76, 79, 81, 84, 86, 88, 91, 93]
    for i in range(11): poe(out, 2.6 + i * .3, tom(esc[i], .22, "pluck", .11))
    poe(out, 6.12, tom(84, .5, "sino", .16)); poe(out, 6.72, prato())
    for m in (57, 60, 64, 69, 72, 76): poe(out, 6.72, tom(m, 1.8, "serra" if m < 60 else "sino", .06 if m < 60 else .14, .01, 1.0))
    for i, m in enumerate([81, 84, 88, 84, 86, 91, 88, 93]): poe(out, 6.95 + i * b * .75, tom(m, .34, "sino", .15))
    t = tt(.7); poe(out, d - .8, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 2400, len(t))) / SR) * .11 * np.linspace(0, 1, len(t)))
    for m in (57, 64, 69, 73, 76, 81): poe(out, d - .55, tom(m, .9, "sino", .15))
    poe(out, d - .55, prato() * .6)
    return out

def cubo3d(d):
    """O Cubo: elegante. Notas de vidro caindo enquanto os cubinhos se juntam → um acorde novo a cada giro (quatro, subindo) →
    respiração → abertura (4,42) com acorde largo, prato e arpejo das letras → batida macia → acorde final"""
    out = np.zeros(int(SR * (d + 2)))
    esc = [62, 66, 69, 73, 74, 78, 81, 85, 86, 90]
    for i in range(18): poe(out, .08 + i * .07, tom(esc[(i * 3) % 10] + 12, .5, "sino", .07 + .004 * i))
    for m in (50, 57, 62): poe(out, .1, tom(m, 1.6, "serra", .022, .6, .4))
    poe(out, 1.36, bumbo()); poe(out, 1.36, tom(86, .8, "sino", .16))
    for t0, ac in zip((1.95, 2.6, 3.25, 3.9), ((50, 62, 66, 69), (47, 62, 66, 71), (43, 59, 62, 71), (45, 61, 64, 73))):
        for m in ac: poe(out, t0 + .3, tom(m, .75, "serra" if m < 55 else "sino", .07 if m < 55 else .15, .008, .4))
        poe(out, t0 + .3, bumbo() * .8); poe(out, t0 + .3, chimbal()); n = ruido(.3); poe(out, t0, bp(n, 900, 5000) * np.sin(np.pi * np.linspace(0, 1, len(n))) * .1)
    t = tt(.5); poe(out, 3.95, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 1900, len(t))) / SR) * .1 * np.linspace(0, 1, len(t)))
    for m in (38, 50, 57, 62, 66, 69, 74, 78, 81): poe(out, 4.44, tom(m, 2.6, "serra" if m < 60 else "sino", .055 if m < 60 else .13, .01, 1.6))
    poe(out, 4.44, bumbo()); poe(out, 4.44, prato())
    for i, m in enumerate([74, 78, 81, 85, 86, 90, 93, 97]): poe(out, 5.0 + i * .13, tom(m, .35, "sino", .14))
    poe(out, 5.95, tom(90, .5, "sino", .14)); b = 60 / 112
    for i in range(int((d - 6.75) / b) + 1):
        t0 = 6.75 + i * b; poe(out, t0, bumbo() * .5); poe(out, t0 + b / 2, chimbal() * .8); poe(out, t0, lp(tom([38, 43, 45, 38][i % 4] + 12, b * .8, "quad", .12, .01, .1), 600))
        if i % 2 == 1: poe(out, t0, palma() * .35)
    poe(out, 6.75, prato() * .8)
    for i, m in enumerate([86, 85, 81, 78, 81, 85, 86, 90]): poe(out, 6.95 + i * b * .55, tom(m, .5, "sino", .12))
    t = tt(.7); poe(out, d - .8, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 2400, len(t))) / SR) * .1 * np.linspace(0, 1, len(t)))
    for m in (50, 62, 66, 69, 74, 78): poe(out, d - .55, tom(m, .9, "sino", .15))
    poe(out, d - .55, prato() * .6)
    return out

if __name__ == "__main__":
    ideia, d, sons, saida = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4]
    mus = {"turma": turma, "portal": portal, "circuito": circuito, "napolitano": napolitano, "portal3d": portal3d, "fabrica3d": fabrica3d, "cubo3d": cubo3d}[ideia](d)
    mus = mus / (np.max(np.abs(mus)) + 1e-9) * .55
    efe = np.zeros(len(mus))
    for t0, tipo in json.load(open(sons)):
        if t0 < 0: continue  # efeito marcado antes do quadro 0 (faísca que já vinha correndo)
        x = fx(tipo) * .45; s = int(t0 * SR); e = min(len(efe), s + len(x))
        if e > s: efe[s:e] += x[:e - s]
    mix = (mus + efe)[:int(SR * d)]
    fade = int(SR * .25); mix[-fade:] *= np.linspace(1, 0, fade)
    mix = np.clip(mix / (np.max(np.abs(mix)) + 1e-9) * .9, -1, 1)
    wavfile.write(saida, SR, (np.stack([mix, mix], 1) * 32767).astype(np.int16))
    print("ok", ideia, round(d, 2), "s")

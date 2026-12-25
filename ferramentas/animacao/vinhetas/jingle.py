"""🎵 Música própria de cada vinheta nova (sintetizada aqui mesmo, sem arquivos de terceiros) + os efeitos da página.
uso: python3 jingle.py <turma|portal|circuito|napolitano|portal3d|fabrica3d|cubo3d|foguete3d|cidade3d|fliperama3d|impressora3d|mar3d> <duração> sons.json saida.wav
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
    poe(out, 6.4, tom(90, .5, "sino", .14)); b = 60 / 112
    for i in range(int((d - 6.75) / b) + 1):
        t0 = 6.75 + i * b; poe(out, t0, bumbo() * .5); poe(out, t0 + b / 2, chimbal() * .8); poe(out, t0, lp(tom([38, 43, 45, 38][i % 4] + 12, b * .8, "quad", .12, .01, .1), 600))
        if i % 2 == 1: poe(out, t0, palma() * .35)
    poe(out, 6.75, prato() * .8)
    for i, m in enumerate([86, 85, 81, 78, 81, 85, 86, 90]): poe(out, 6.95 + i * b * .55, tom(m, .5, "sino", .12))
    t = tt(.7); poe(out, d - .8, np.sin(2 * np.pi * np.cumsum(np.linspace(300, 2400, len(t))) / SR) * .1 * np.linspace(0, 1, len(t)))
    for m in (50, 62, 66, 69, 74, 78): poe(out, d - .55, tom(m, .9, "sino", .15))
    poe(out, d - .55, prato() * .6)
    return out

def _varre(f0, f1, dur, vol): t = tt(dur); return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR) * vol * np.linspace(0, 1, len(t))
def _acorde(out, t0, notas, dur, vg=.06, va=.14):
    for m in notas: poe(out, t0, tom(m, dur, "serra" if m < 60 else "sino", vg if m < 60 else va, .01, dur * .5))
def _final(out, d, notas):
    """subida e acorde de fechamento (0,55 s antes do fim), igual em todas: é a assinatura das vinhetas"""
    poe(out, d - .8, _varre(300, 2400, .7, .11)); _acorde(out, d - .55, notas, .9); poe(out, d - .55, prato() * .6)

def foguete3d(d):
    """O Foguete: bipes da contagem (3, 2, 1) → ignição grave → subida com caixa de marcha crescendo → espaço: pad largo, sinos e uma
    melodia heroica nas passadas do foguete → fogos em 6,75"""
    out = np.zeros(int(SR * (d + 2)))
    for t0, m in ((.03, 69), (.5, 69), (.97, 69), (1.45, 81)): poe(out, t0, tom(m, .22 if m < 80 else .6, "sen", .3)); poe(out, t0, tom(m + 12, .15, "sen", .08))
    poe(out, 0, tom(33, 1.5, "serra", .03, .3, .2)); n = ruido(2.2); poe(out, 1.45, lp(n, 260) * env(len(n), .08, 1.3) * 1.6); poe(out, 1.45, bumbo() * 1.1)
    for i in range(20): poe(out, 1.5 + i * .078, caixa() * (.08 + .02 * i))
    poe(out, 1.7, _varre(180, 1500, 1.4, .13)); _acorde(out, 3.0, (41, 53, 60, 65, 69, 72, 77), 2.4); poe(out, 3.0, bumbo()); poe(out, 3.0, prato())
    b = 60 / 126
    for i in range(int((d - 3.4) / b) + 1):
        t0 = 3.4 + i * b; f = [41, 41, 46, 48][(i // 2) % 4]; poe(out, t0, lp(tom(f, b * .9, "quad", .2, .004, .06), 800)); poe(out, t0, bumbo() * (.7 if t0 > 6.7 else .45)); poe(out, t0 + b / 2, chimbal())
        if i % 2 == 1: poe(out, t0, caixa() * (.5 if t0 > 6.7 else .28))
    for t0, m, l in ((3.45, 65, .25), (3.7, 69, .25), (3.95, 72, .5), (4.45, 77, .45), (4.6, 74, .25), (4.85, 72, .25), (5.1, 77, .3), (5.35, 81, .5), (5.65, 72, .25), (5.9, 77, .25), (6.15, 81, .25), (6.45, 84, .5)): poe(out, t0, tom(m, l + .15, "sino", .19)); poe(out, t0, tom(m - 12, l, "serra", .03))
    poe(out, 6.75, prato()); _acorde(out, 6.75, (41, 53, 65, 69, 72, 77, 81), 1.8)
    for i, m in enumerate([84, 81, 84, 86, 89, 86, 84, 89]): poe(out, 7.0 + i * b * .62, tom(m, .34, "sino", .13))
    _final(out, d, (53, 65, 69, 72, 77, 81)); return out

def cidade3d(d):
    """A Cidade: cliques e notas de circuito → um acorde por leva de prédios → balanço urbano (baixo sincopado, estalos, piano elétrico)"""
    out = np.zeros(int(SR * (d + 2))); b = 60 / 108
    for i in range(16): poe(out, .05 + i * .09, tom([76, 79, 83, 88, 86, 83, 79, 74][i % 8], .13, "pluck", .08 + .004 * i))
    poe(out, .1, tom(40, 1.4, "serra", .035, .3, .3)); poe(out, .95, _varre(200, 1100, .5, .1))
    for t0, ac in ((1.4, (40, 64, 67, 71)), (1.72, (45, 64, 69, 72)), (2.04, (50, 66, 69, 74)), (2.36, (47, 66, 71, 75))): _acorde(out, t0, ac, .6, .06, .13); poe(out, t0, bumbo() * .85)
    ac = [(52, 67, 71, 74), (45, 67, 72, 76), (50, 66, 69, 72), (43, 66, 71, 74)]
    for i in range(int((d - 2.75) / (b / 2)) + 1):
        t0 = 2.75 + i * b / 2; k = (i // 8) % 4; r = ac[k][0] - 12
        if i % 8 in (0, 3, 6): poe(out, t0, lp(tom(r + (12 if i % 8 == 6 else 0), b * .6, "quad", .26, .004, .08), 850))
        if i % 4 == 0: poe(out, t0, bumbo() * .75)
        if i % 4 == 2: poe(out, t0, palma() * .6)
        poe(out, t0 + (.03 if i % 2 else 0), chimbal() * (.9 if i % 2 else .6))
        if i % 8 in (0, 3): _acorde(out, t0, ac[k][1:], .5, 0, .09)
    for i, m in enumerate([76, 79, 83, 86, 88, 86, 91, 88, 83, 86]): poe(out, 3.55 + i * .175, tom(m, .3, "sino", .13))
    poe(out, 6.4, tom(83, .4, "sino", .14)); poe(out, 6.75, prato()); _acorde(out, 6.75, (40, 52, 64, 67, 71, 76), 1.6)
    for i, m in enumerate([88, 86, 83, 86, 88, 91, 93, 95]): poe(out, 7.0 + i * b * .52, tom(m, .36, "sino", .13))
    _final(out, d, (52, 64, 68, 71, 76, 80)); return out

def fliperama3d(d):
    """O Fliperama: tilintar da ficha girando → "blim" da ficha → a tela liga e a câmera mergulha → chiptune de verdade (duas vozes
    quadradas + baixo + ruído) que sobe um tom na festa"""
    out = np.zeros(int(SR * (d + 2))); b = 60 / 150; q = lambda m, l, v=.13: lp(tom(m, l, "quad", v, .002, .03), 3800)
    for i in range(9): poe(out, .06 + i * .085, tom(91 + (i % 2) * 5, .12, "sino", .06))
    poe(out, .9, q(83, .09, .22)); poe(out, .99, q(88, .4, .22)); poe(out, 1.1, tom(33, .9, "serra", .05, .05, .3))
    for i in range(16): poe(out, 1.3 + i * .052, q([57, 60, 64, 69, 72, 76, 81, 84][i % 8] + 12 * (i // 8), .06, .1))
    poe(out, 2.15, bumbo()); poe(out, 2.15, prato() * .8)
    mel = [76, 0, 76, 79, 81, 79, 76, 72, 74, 0, 74, 77, 79, 77, 74, 71, 72, 0, 72, 76, 79, 84, 81, 79, 77, 79, 81, 83, 84, 0, 83, 84]; bx = [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 43, 43, 55, 43]
    for i in range(int((d - 2.3) / (b / 2)) + 1):
        t0 = 2.3 + i * b / 2; up = 2 if t0 >= 6.7 else 0; m = mel[i % 32]
        if m: poe(out, t0, q(m + up, b * .42)); poe(out, t0, q(m + up - (4 if m % 3 else 3), b * .4, .055))
        poe(out, t0, lp(tom(bx[(i // 2) % 16] + up, b * .45, "quad", .2, .002, .03), 900)); poe(out, t0, chimbal() * .7)
        if i % 4 == 0: poe(out, t0, bumbo() * .7)
        if i % 4 == 2: poe(out, t0, caixa() * .5)
    poe(out, 6.75, prato()); 
    for i, m in enumerate([74, 78, 81, 86, 90, 93]): poe(out, 6.72 + i * .05, q(m, .1, .13))
    _final(out, d, (50, 62, 66, 69, 74, 78)); return out

def impressora3d(d):
    """A Impressora 3D: o "canto" dos motores (notas curtas de passo) vira a própria melodia; cada camada sobe um degrau na escala;
    100% = acorde aberto e palmas"""
    out = np.zeros(int(SR * (d + 2))); b = 60 / 120; motor = lambda m, l, v: lp(tom(m, l, "quad", v, .006, .02) * (1 + .3 * np.sin(2 * np.pi * 38 * tt(l))[:len(tt(l))]), 1900)
    for i, m in enumerate([62, 66, 69, 74, 69, 66, 62, 57, 62, 66, 69, 78]): poe(out, .05 + i * .1, motor(m, .095, .15))
    poe(out, 1.25, tom(90, .4, "sino", .16)); poe(out, 1.3, _varre(200, 900, .7, .08)); poe(out, 2.1, bumbo()); _acorde(out, 2.1, (50, 62, 66, 69), .8)
    esc = [50, 52, 54, 57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81]
    for i in range(26):
        t0 = 2.4 + i * .12; k = i // 2; poe(out, t0, motor(esc[min(13, k)] + 12, .11, .11)); poe(out, t0 + .06, motor(esc[min(13, k)] + (19 if i % 2 else 16), .05, .06))
    for i in range(int((d - 2.4) / b) + 1):
        t0 = 2.4 + i * b; f = [38, 38, 43, 45][(i // 2) % 4]; poe(out, t0, bumbo() * .6); poe(out, t0 + b / 2, chimbal()); poe(out, t0, lp(tom(f + 12, b * .5, "quad", .18, .004, .06), 800)); poe(out, t0 + b * .75, lp(tom(f + 24, b * .2, "quad", .1, .004, .03), 1000))
        if i % 2 == 1: poe(out, t0, palma() * (.65 if t0 > 6.7 else .35))
    poe(out, 5.55, tom(86, .5, "sino", .18)); poe(out, 5.62, tom(90, .5, "sino", .16)); poe(out, 6.75, prato()); _acorde(out, 6.75, (38, 50, 62, 66, 69, 74, 78), 1.8)
    for i, m in enumerate([81, 86, 90, 88, 86, 90, 93, 98]): poe(out, 6.95 + i * b * .55, tom(m, .36, "sino", .14))
    _final(out, d, (50, 62, 66, 69, 74, 78)); return out

def mar3d(d):
    """O Fundo do Mar: grave abafado, bolhas e sonar → harpa que sobe em ondas → balanço de marimba quando o farol acende as letras"""
    out = np.zeros(int(SR * (d + 2))); b = 60 / 104
    def bolha(f, v): t = tt(.13); return np.sin(2 * np.pi * np.cumsum(np.linspace(f, f * 2.3, len(t))) / SR) * np.exp(-t * 26) * v
    marimba = lambda m, v: (np.sin(2 * np.pi * nota(m) * tt(.45)) + .35 * np.sin(2 * np.pi * nota(m) * 3.9 * tt(.45)) * np.exp(-tt(.45) * 30)) * np.exp(-tt(.45) * 9) * v
    n = ruido(2.4); poe(out, 0, lp(n, 320) * env(len(n), .3, 1.2) * 1.1); poe(out, 0, tom(38, 2.6, "sen", .2, .4, .8))
    for i in range(26): poe(out, .1 + (i * .377) % 9.2, bolha(320 + (i * 137) % 700, .13))
    for t0 in (.5, 1.6): poe(out, t0, tom(83, 1.2, "sen", .14, .004, 1.0)); poe(out, t0 + .28, tom(83, .9, "sen", .05, .004, .8))
    for i, m in enumerate([50, 57, 62, 65, 69, 74, 77, 81, 86]): poe(out, 1.85 + i * .07, tom(m, .9, "sino", .11))
    for t0, ac in ((2.4, (50, 62, 65, 69)), (3.55, (46, 62, 65, 70)), (4.7, (53, 60, 65, 69)), (5.85, (48, 60, 64, 67))):
        for m in ac: poe(out, t0, tom(m, 1.5, "serra", .02, .25, .5))
    mel = [74, 77, 81, 77, 79, 77, 74, 72, 74, 77, 81, 84, 81, 79, 77, 76]
    for i in range(int((d - 2.9) / (b / 2)) + 1):
        t0 = 2.9 + i * b / 2; f = [38, 34, 41, 36][(i // 4) % 4] + 12; poe(out, t0, marimba(mel[i % 16], .2)); poe(out, t0, chimbal() * .35)
        if i % 2 == 0: poe(out, t0, bumbo() * (.6 if t0 > 6.7 else .38)); poe(out, t0, lp(tom(f, b * .8, "sen", .26, .01, .1), 500))
        if i % 4 == 2: poe(out, t0, palma() * (.45 if t0 > 6.7 else .15))
    poe(out, 6.75, prato()); _acorde(out, 6.75, (38, 50, 62, 65, 69, 74, 77), 1.8)
    for i, m in enumerate([86, 89, 93, 89, 91, 89, 86, 93]): poe(out, 7.0 + i * b * .5, tom(m, .4, "sino", .12))
    _final(out, d, (50, 62, 66, 69, 74, 78)); return out

if __name__ == "__main__":
    ideia, d, sons, saida = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4]
    mus = {"turma": turma, "portal": portal, "circuito": circuito, "napolitano": napolitano, "portal3d": portal3d, "fabrica3d": fabrica3d, "cubo3d": cubo3d, "foguete3d": foguete3d, "cidade3d": cidade3d,
           "fliperama3d": fliperama3d, "impressora3d": impressora3d, "mar3d": mar3d}[ideia](d)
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

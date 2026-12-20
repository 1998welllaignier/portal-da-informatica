"""🎯 Sincronia por reconhecimento de fala: tempo de cada palavra ancorado no que a voz REALMENTE disse em cada trecho.
uso: python3 alinhar.py <pasta_do_video>   (mesmas entradas do tempos.py: falas.txt, voz/voz.mp3, voz/cortes.json)
Por que existe (13/12/2026): o tempos.py distribui as palavras pelas sílabas dentro de cada frase; em parágrafos
longos, quando o narrador para no meio de uma frase ou corre num trecho, a legenda pode escorregar alguns segundos.
Aqui cada trecho de fala entre pausas é transcrito pelo Whisper (no próprio computador) e casado com o roteiro;
assim cada trecho de 1 a 8 s fica preso ao lugar certo, e só dentro dele as palavras se repartem pelas sílabas.
Grava palavras.js/palavras.json no mesmo formato do tempos.py e mostra a diferença para a versão anterior."""
import sys, os, re, json, subprocess, unicodedata, difflib, wave
import numpy as np
from num2words import num2words
sys.argv += [] ; pasta = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__))
par = [p.strip() for p in open(f"{pasta}/falas.txt").read().split("\n\n") if p.strip()]
cortes = json.load(open(f"{pasta}/voz/cortes.json"))
VOG = r"[aeiouáéíóúâêôãõàüy]+"
def syl(w):
    lim = re.sub(r"[^\wÀ-ÿ]", "", w)
    if not lim: return 1
    if lim.isdigit(): return 2 * len(lim)
    # sigla soletrada (20/12/2026): "SMS" = és-se-ê-me-és-se; consoante ~2 sílabas, vogal 1 (antes contava 1 e a legenda atrasava ~0,7 s)
    if lim.isupper() and 2 <= len(lim) <= 5 and lim.isalpha(): return sum(1 if c in "AEIOU" else 2 for c in lim)
    return max(1, len(re.findall(VOG, lim.lower())))
def norm(w):
    w = unicodedata.normalize("NFD", w.lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]", "", w)
def palavras_asr(txt):
    out = []
    for w in txt.replace("-", " ").split():
        m = re.match(r"^(\d+)", w)
        if m:
            try: out += [norm(x) for x in num2words(int(m.group(1)), lang="pt_BR").replace("-", " ").split()]
            except Exception: out.append(norm(w))
        else:
            n = norm(w)
            if n: out.append(n)
    return out
# ---------- voz ----------
wav16 = f"{pasta}/voz/v16.wav"
subprocess.run(f"ffmpeg -loglevel error -y -i {pasta}/voz/voz.mp3 -ac 1 -ar 16000 {wav16}", shell=True, check=True)
w = wave.open(wav16); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768; END = len(a) / 16000
H = 160; fr = len(a) // H; env = np.sqrt((a[:fr * H].reshape(fr, H) ** 2).mean(1)); db = 20 * np.log10(env + 1e-6)
db = np.convolve(db, np.ones(3) / 3, "same"); topo = np.percentile(db, 95); fala = db > topo - 30
def trechos(a0, b0, pmin=float(os.environ.get("ALINHA_PMIN", .18)), tmin=float(os.environ.get("ALINHA_TMIN", .9)), tmax=9.0):
    seg, i0, ini = [], None, None
    for i in range(int(a0 * 100), min(int(b0 * 100), len(fala))):
        if fala[i]:
            if ini is None: ini = i
            if i0 is not None and (i - i0) / 100 >= pmin and ini is not None and ini < i0: seg.append([ini / 100, i0 / 100]); ini = i
            i0 = None
        elif i0 is None: i0 = i
    if ini is not None: seg.append([ini / 100, (i0 if i0 is not None and i0 > ini else int(b0 * 100)) / 100])
    # junta trechos curtos ao vizinho e quebra os longos na menor energia
    out = []
    for s in seg:
        if out and (s[1] - s[0] < tmin or out[-1][1] - out[-1][0] < tmin) and s[1] - out[-1][0] < tmax: out[-1][1] = s[1]
        else: out.append(s)
    fim = []
    for s in out:
        while s[1] - s[0] > tmax + 4:
            j0, j1 = int((s[0] + tmax * .6) * 100), int((s[0] + tmax * 1.2) * 100); j = j0 + int(np.argmin(db[j0:j1])); fim.append([s[0], j / 100]); s = [j / 100, s[1]]
        fim.append(s)
    return fim
import sherpa_onnx
d = "/root/asr/sherpa-onnx-whisper-small/"
R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + "small-encoder.int8.onnx", decoder=d + "small-decoder.int8.onnx", tokens=d + "small-tokens.txt", language="pt", task="transcribe")
def ouvir(s0, s1):
    st = R.create_stream(); st.accept_waveform(16000, a[max(0, int((s0 - .08) * 16000)):int((s1 + .08) * 16000)]); R.decode_stream(st); return st.result.text
ABS, relatorio = [], []
for k, p in enumerate(par):
    a0 = cortes[k - 1][1] if k > 0 else 0.0; b0 = cortes[k][0] if k < len(cortes) else END
    segs = trechos(a0, b0); ws = p.split(); S = [norm(x) for x in ws]
    A, sid = [], []
    for j, (s0, s1) in enumerate(segs):
        pa = palavras_asr(ouvir(s0, s1)); A += pa; sid += [j] * len(pa)
    sm = difflib.SequenceMatcher(None, S, A, autojunk=False); dono = [None] * len(S)
    for blk in sm.get_matching_blocks():
        for t in range(blk.size): dono[blk.a + t] = sid[blk.b + t]
    # também casa palavras parecidas (nomes que o Whisper escreve diferente)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "replace":
            for t in range(i2 - i1):
                jj = j1 + min(t * (j2 - j1) // max(1, i2 - i1), j2 - j1 - 1)
                if dono[i1 + t] is None and jj < len(sid): dono[i1 + t] = sid[jj]
    # preenche o que faltou e garante ordem crescente
    ult = 0
    for i in range(len(S)):
        if dono[i] is None or dono[i] < ult: dono[i] = ult
        ult = dono[i]
    casou = sum(1 for blk in sm.get_matching_blocks() for _ in range(blk.size)) / max(1, len(S))
    relatorio.append((k, len(segs), round(casou * 100)))
    tw = [0.0] * len(ws)
    for j, (s0, s1) in enumerate(segs):
        idx = [i for i in range(len(ws)) if dono[i] == j]
        if not idx: continue
        ss = [syl(ws[i]) for i in idx]; tot = sum(ss); acc = 0
        for i, s in zip(idx, ss): tw[i] = s0 + (s1 - s0) * acc / tot; acc += s
    for i in range(1, len(tw)): tw[i] = max(tw[i], tw[i - 1] + .05)
    ABS.append([round(t, 3) for t in tw])
ant = None
if os.path.exists(f"{pasta}/palavras.json"): ant = json.load(open(f"{pasta}/palavras.json"))
json.dump(ABS, open(f"{pasta}/palavras.json", "w"))
open(f"{pasta}/palavras.js", "w").write("window.FALAS=" + json.dumps(par, ensure_ascii=False) + ";\nwindow.TEMPOS=" + json.dumps(ABS) + ";\nwindow.CORTES=" + json.dumps(cortes) + ";\nwindow.FIM=" + str(round(END, 3)) + ";\n")
print("palavras.js gravado (alinhado pela fala):", len(par), "cenas, fim", round(END, 3))
print("por cena (cena, trechos, % de palavras casadas):", relatorio)
if ant and len(ant) == len(ABS):
    for k in range(len(ABS)):
        if len(ant[k]) == len(ABS[k]):
            dif = np.abs(np.array(ant[k]) - np.array(ABS[k])); i = int(dif.argmax())
            print(f"cena {k}: diferença para a versão anterior média {dif.mean():.2f}s, máx {dif.max():.2f}s (palavra '{par[k].split()[i]}' em {ABS[k][i]:.1f}s)")

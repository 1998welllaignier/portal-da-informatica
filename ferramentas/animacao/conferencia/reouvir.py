# reouvir.py <pasta> "palavra" [antes] [depois]: transcreve só o pedacinho em volta de CADA vez que a palavra aparece (o Whisper "corrige" em trecho longo)
import sys, json, re, subprocess, tempfile, os, wave, unicodedata, numpy as np, sherpa_onnx
V, alvo = sys.argv[1], sys.argv[2]; an = float(sys.argv[3]) if len(sys.argv)>3 else 1.0; de = float(sys.argv[4]) if len(sys.argv)>4 else 1.4
n = lambda s: re.sub(r"[^a-z0-9]","","".join(c for c in unicodedata.normalize("NFKD",s.lower()) if not unicodedata.combining(c)))
W = os.path.join(tempfile.mkdtemp(),"a.wav"); subprocess.run(["ffmpeg","-y","-loglevel","error","-i",V+"/voz/voz.mp3","-ac","1","-ar","16000",W],check=True)
w = wave.open(W); x = np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
d="/root/asr/sherpa-onnx-whisper-small/"; R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"small-encoder.int8.onnx",decoder=d+"small-decoder.int8.onnx",tokens=d+"small-tokens.txt",language="pt",task="transcribe",num_threads=4)
P=json.load(open(V+"/palavras.json"))
def achar(o,out):
    if isinstance(o,dict):
        for v in o.values(): achar(v,out)
    elif isinstance(o,list):
        out.append(o)
        for v in o: achar(v,out)
F=[p.strip() for p in open(V+"/falas.txt",encoding="utf8").read().split("\n\n") if p.strip()]; tempos=[l for l in (P if isinstance(P,list) else P.get("t") or P.get("palavras") or P.get("PAL") or [])]
for k,f in enumerate(F):
    ws=f.split(); ts=tempos[k]
    for i,p in enumerate(ws):
        if n(p).startswith(n(alvo)):
            t=ts[i] if isinstance(ts[i],(int,float)) else ts[i][0] if isinstance(ts[i],list) else ts[i].get("t")
            r=[]
            for a,b in ((an,de),(.35,.9),(an+.8,de+.8)):
                s=R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(4800,np.float32),x[int(max(0,t-a)*16000):int((t+b)*16000)],np.zeros(4800,np.float32)])); R.decode_stream(s); r.append(s.result.text.strip())
            print(f"cena {k} {t:7.2f}s  …{' '.join(ws[max(0,i-2):i+4])}…  → {r}")

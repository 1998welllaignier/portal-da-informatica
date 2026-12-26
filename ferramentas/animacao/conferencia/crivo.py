# crivo.py <voz.mp3> <falas.txt>: transcreve a voz (Whisper local, do preparar_maquina.sh) e compara palavra por palavra com o roteiro
import sys, subprocess, re, wave, numpy as np, sherpa_onnx, difflib, unicodedata
mp3, falas = sys.argv[1], sys.argv[2]
import tempfile, os
wav = os.path.join(tempfile.mkdtemp(), "a.wav")
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",mp3,"-ac","1","-ar","16000",wav],check=True)
w = wave.open(wav); x = np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768; sr=16000
# cortes em silêncios: energia em janelas de 20 ms
fr = 320; e = np.array([np.sqrt(np.mean(x[i:i+fr]**2)) for i in range(0,len(x)-fr,fr)])
sil = e < 0.01
cuts=[0]; last=0
i=0
while i < len(sil):
    if sil[i]:
        j=i
        while j<len(sil) and sil[j]: j+=1
        mid=(i+j)//2*fr
        if j-i>=15 and mid-last>8*sr: cuts.append(mid); last=mid
        i=j
    else: i+=1
cuts.append(len(x))
# força pedaço < 28 s
cc=[cuts[0]]
for c in cuts[1:]:
    while c-cc[-1]>28*sr: cc.append(cc[-1]+25*sr)
    cc.append(c)
d="/root/asr/sherpa-onnx-whisper-small/"
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"small-encoder.int8.onnx",decoder=d+"small-decoder.int8.onnx",tokens=d+"small-tokens.txt",language="pt",task="transcribe")
txt=[]
for a,b in zip(cc,cc[1:]):
    if b-a<sr*0.3: continue
    s=R.create_stream(); s.accept_waveform(sr,x[a:b]); R.decode_stream(s); txt.append(s.result.text.strip())
ouv=" ".join(txt)
def norm(t):
    t=unicodedata.normalize("NFKD",t.lower()); t="".join(c for c in t if not unicodedata.combining(c))
    return re.findall(r"[a-z0-9]+",t)
esc=open(falas).read()
esc=re.sub(r"\[[^\]]*\]","",esc)
A,B=norm(esc),norm(ouv)
print(f"duração {len(x)/sr:.1f}s · roteiro {len(A)} palavras · ouvido {len(B)} palavras")
for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if op!="equal": print(f"{op:8} roteiro: {' '.join(A[max(0,i1-3):i2+3])!r:70}  ouvido: {' '.join(B[max(0,j1-3):j2+3])!r}")

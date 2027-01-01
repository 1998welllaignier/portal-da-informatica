#!/usr/bin/env python3
# nomes-da-voz.py <pasta do vídeo> <registro do crivo.txt> [saida.mp3]   (regra 46e do PADRAO-VIDEOS-2D)
# 🔴 = nome de personagem (ou "bug") que o conferidor ouviu diferente; junta esses pedaços num áudio curto para o professor escutar ANTES de desenhar.
import sys,re,json,subprocess,unicodedata,os
NOMES='lara bruno duda caio leo bia julia rafa ana davi marta pedro joao lucas pingo uelinton bug bugs'.split()
NATURAL={'leo':{'leu'},'bia':{'abia','ebia'},'julia':{'ajulia','ejulia'},'rafa':{'orafa','erafa'}}  # jeito normal de falar: o professor escutou o Léo (8º b3 M3 e M4, 31/12/2026) e disse 'certinho'; os outros são só o artigo grudado
n=lambda t: re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',t.lower()).encode('ascii','ignore').decode())
P,R=sys.argv[1].rstrip('/'),sys.argv[2]; saida=sys.argv[3] if len(sys.argv)>3 else P+'/voz/nomes-duvidosos.mp3'
s=open(P+'/palavras.js').read(); F=json.loads(re.search(r'window\.FALAS=(\[.*?\]);\s*\n',s,re.S)[1]); T=json.loads(re.search(r'window\.TEMPOS=(\[\[.*?\]\]);',s,re.S)[1])
W=[(n(w),t,k) for k,(f,tt) in enumerate(zip(F,T)) for w,t in zip([w for w in f.split() if n(w)],tt)]
achou={}
for l in open(R):
    m=re.search(r"roteiro: '(.*?)'\s+ouvido: '(.*?)'",l)
    if not m: continue
    a,b=m[1].split(),m[2].split()
    for x in NOMES:
        if a.count(x)>b.count(x)+sum(b.count(v) for v in NATURAL.get(x,())):
            for i in range(len(W)):  # acha o trecho do roteiro na voz
                if [w[0] for w in W[i:i+len(a)]]==a:
                    for j,w in enumerate(a):
                        if w==x and W[i+j][1] not in achou: achou[W[i+j][1]]=(x,' '.join(b))
if not achou: print('✅ nomes: nenhum ouvido diferente'); sys.exit()
sel=''; 
for i,(t,(x,o)) in enumerate(sorted(achou.items())):
    print(f'🔴 {int(t//60)}:{t%60:05.2f}  {x}  · ouvido: {o}'); sel+=f"[0]atrim={max(0,t-.35)}:{t+1.1},asetpts=PTS-STARTPTS,apad=pad_dur=0.7[a{i}];"
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',P+'/voz/voz.mp3','-filter_complex',sel+''.join(f'[a{i}]' for i in range(len(achou)))+f'concat=n={len(achou)}:v=0:a=1','-b:a','160k',saida],check=True); print('🔊',os.path.abspath(saida))

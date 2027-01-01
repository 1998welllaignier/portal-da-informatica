# recorta-voz.py <pasta do vídeo>: corta da voz os trechos de VIDEO.recortes (index.html), com emenda macia, e confere o total com VIDEO.menos.
# Guarda a voz original em voz/voz-inteira.mp3 (fora do git) e troca o voz/voz.mp3. Pode rodar de novo: parte sempre da inteira.
import re,sys,os,shutil,subprocess,wave,numpy as np
V=os.path.dirname(os.path.abspath(__file__))+'/../videos/'+sys.argv[1]; I=V+'/voz/voz-inteira.mp3'; O=V+'/voz/voz.mp3'
h=open(V+'/index.html').read(); R=[{k:float(v) for k,v in re.findall(r'\b(a|b|fica): *([0-9.]+)',x)} for x in re.findall(r'\{([^{}]*\ba: *[0-9.]+[^{}]*)\}',h[h.index('recortes'):])]
if not os.path.exists(I): shutil.copy(O,I)
t='/tmp/recorta.wav'; subprocess.run(['ffmpeg','-loglevel','error','-y','-i',I,'-ac','1','-ar','44100',t],check=True); w=wave.open(t); sr=44100; x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
n=int(.012*sr)
# remendos: [{ de, ate, em, fim }]: palavra que saiu torta; copia [de, ate] (a mesma palavra, boa, noutro ponto da voz inteira) no lugar de [em, fim], encostada no fim; a duração não muda
inteira=x.copy()
for q in re.findall(r'\{([^{}]*\bem: *[0-9.]+[^{}]*)\}',h[h.index('remendos'):] if 'remendos' in h else ''):
    e={k:int(float(v)*sr) for k,v in re.findall(r'\b(de|ate|em|fim): *([0-9.]+)',q)}; y=inteira[e['de']:e['ate']].copy(); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n)
    assert len(y)<=e['fim']-e['em'],'o remendo não cabe'; x=x.copy(); x[e['em']-n:e['em']]*=np.linspace(1,0,n); x[e['em']:e['fim']]=0; x[e['fim']-len(y):e['fim']]=y
P=[];ini=0;tot=0
for r in R: P+=[x[ini:int(r['a']*sr)],np.zeros(int(r.get('fica',0)*sr))]; ini=int(r['b']*sr); tot+=r['b']-r['a']-r.get('fica',0)
P.append(x[ini:]); S=[]
for i,p in enumerate(P):
    p=p.copy()
    if len(p)>2*n:
        if i: p[:n]*=np.linspace(0,1,n)
        if i<len(P)-1: p[-n:]*=np.linspace(1,0,n)
    S.append(p)
y=np.concatenate(S); m=float(re.search(r'menos: *([0-9.]+)',h)[1]); assert abs(m-tot)<.002,(m,tot)
w=wave.open(t,'wb'); w.setparams((1,2,sr,0,'NONE','')); w.writeframes(np.clip(y,-32768,32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',t,'-b:a','192k',O],check=True); print('tirados %.3f s: %.2f -> %.2f s'%(tot,len(x)/sr,len(y)/sr))

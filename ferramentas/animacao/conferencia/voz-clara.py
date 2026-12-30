# voz-clara.py <pasta com mix.wav e voz.wav>: em janelas de 2 s, quanto a voz fica acima do resto (música + efeitos); lista os piores
import sys,wave,numpy as np
W=sys.argv[1]+'/'
def L(f):
    w=wave.open(W+f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
m,v=L('mix.wav'),L('voz.wav'); sr=16000
x=v[40*sr:60*sr]; y=m[49*sr:73*sr]; n=1<<20; c=np.fft.irfft(np.fft.rfft(y,n)*np.conj(np.fft.rfft(x,n)),n)[:4*sr]; o=9*sr+int(np.argmax(np.abs(c))); print('deslocamento',o/sr)
R=[]
for a in np.arange(0,len(v)/sr-2,1.):
    i=int(a*sr); x=v[i:i+2*sr]; y=m[i+o:i+o+len(x)]
    if len(y)<len(x) or (x**2).mean()<2e-4: continue
    g=np.dot(x,y)/np.dot(x,x); r=y-g*x; R.append((10*np.log10(((g*x)**2).mean()/(r**2).mean()),a))
R.sort(); print('mediana %.1f dB'%np.median([r for r,_ in R])); print('piores:',' · '.join('%.0f s: %.1f'%(a,r) for r,a in R[:10]))

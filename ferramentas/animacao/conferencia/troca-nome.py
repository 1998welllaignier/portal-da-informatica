#!/usr/bin/env python3
# troca-nome.py: troca um nome que a voz soletrou por outro bom, da MESMA voz, sem mudar a duração (os desenhos continuam no tempo certo). Regra 46e.
# uso: troca-nome.py <voz.mp3> <a1-a2> <b1-b2> <voz doadora.mp3> <c1-c2> <d1-d2> <saida.mp3>
#   a = silêncio antes do nome ruim · b = pausa logo depois dele · c e d = o mesmo no nome bom. Em cada faixa o corte cai no instante mais silencioso.
#   Leve junto o "A" ou "O" de antes do nome ("A Duda"). A sobra vira pausa antes da frase. Depois: reouvir, ver o espectrograma e mandar ao professor.
import sys,subprocess,numpy as np
sr=24000
L=lambda p: np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
quieto=lambda x,f,j=.012: min(np.arange(*map(float,f.split('-')),.002),key=lambda t:(x[int((t-j)*sr):int((t+j)*sr)]**2).mean())
def forte(y): q=np.abs(y); return np.sqrt((y[q>.3*q.max()]**2).mean())
v,fa,fb,dv,fc,fd,sai=sys.argv[1:8]; x,d=L(v),L(dv); a,b,c,e=quieto(x,fa),quieto(x,fb),quieto(d,fc),quieto(d,fd)
velho=x[int(a*sr):int(b*sr)]; g=d[int(c*sr):int(e*sr)].copy(); g*=np.clip(forte(velho)/forte(g),.7,1.3); r=np.linspace(0,1,120); g[:120]*=r; g[-120:]*=r[::-1]
falta=len(velho)-len(g); assert falta>=0,'o nome bom é mais comprido que o ruim: escolha outro doador'
i=int(a*sr); y=np.concatenate([x[:i],np.resize(x[i-2400:i][::-1],falta),g,x[int(b*sr):]]); assert len(y)==len(x)
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','160k',sai],input=y.tobytes(),check=True)
print('nome: %.0f ms → %.0f ms · agora começa em %.2f s (acerte palavras.js/json se o vídeo ainda não foi gravado)'%(len(velho)/sr*1e3,len(g)/sr*1e3,b-len(g)/sr))

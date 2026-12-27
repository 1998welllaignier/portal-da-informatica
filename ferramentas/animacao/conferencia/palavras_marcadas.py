# palavras_marcadas.py <pasta>: confere se cada wt(cena, "palavra") existe na fala
import re,sys,unicodedata
def norm(s): s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if not unicodedata.combining(c)); return re.sub(r'[^a-z0-9]','',s)
d=sys.argv[1]; F=[p.strip() for p in open(d+'/falas.txt').read().split('\n\n') if p.strip()]
js=open(d+'/cenas.js').read(); bad=0; alerta=0; vistos=set()
for m in re.finditer(r'wt\((\d+),\s*"([^"]+)"(?:,\s*(\d+))?\)',js):
    k,w,n=int(m.group(1)),m.group(2),int(m.group(3) or 0)
    if k>=len(F): print('cena inexistente',k,w); bad+=1; continue
    c=sum(1 for x in F[k].split() if norm(x).startswith(norm(w)))
    if c<=n: print(f'❌ cena {k}: "{w}" n={n} (só {c})'); bad+=1; continue
    # o wt() casa pelo COMEÇO da palavra: "Só" cai em "sobre", "um" cai em "uma". Se a palavra exata vem depois, o desenho está entrando antes da hora
    P=F[k].split(); L=[i for i,x in enumerate(P) if norm(x).startswith(norm(w))]; i=L[n]
    if norm(P[i])!=norm(w) and any(norm(P[j])==norm(w) for j in L[n+1:]) and (k,w,n) not in vistos: vistos.add((k,w,n)); alerta+=1; print(f'⚠️ cena {k}: "{w}" n={n} está caindo em "{P[i]}" ({" ".join(P[max(0,i-3):i+3])}); a palavra exata vem depois')
print(d,'problemas:',bad,'· palavra trocada pelo começo:',alerta)

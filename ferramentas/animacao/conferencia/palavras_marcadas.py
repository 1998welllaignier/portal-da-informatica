# palavras_marcadas.py <pasta>: confere se cada wt(cena, "palavra") existe na fala
import re,sys,unicodedata
def norm(s): s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if not unicodedata.combining(c)); return re.sub(r'[^a-z0-9]','',s)
d=sys.argv[1]; F=[p.strip() for p in open(d+'/falas.txt').read().split('\n\n') if p.strip()]
js=open(d+'/cenas.js').read(); bad=0
for m in re.finditer(r'wt\((\d+),\s*"([^"]+)"(?:,\s*(\d+))?\)',js):
    k,w,n=int(m.group(1)),m.group(2),int(m.group(3) or 0)
    if k>=len(F): print('cena inexistente',k,w); bad+=1; continue
    c=sum(1 for x in F[k].split() if norm(x).startswith(norm(w)))
    if c<=n: print(f'❌ cena {k}: "{w}" n={n} (só {c})'); bad+=1
print(d,'problemas:',bad)

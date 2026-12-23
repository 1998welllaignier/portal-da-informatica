import urllib.parse, sys
N="#0c2a4a"; T="#0f766e"; T2="#134e6f"; C="#e8553f"; A="#f5b400"; BG="#e6f4f1"
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{body}</svg>'
def X(cx,cy,r=6): return f'<path d="M{cx-r} {cy-r}L{cx+r} {cy+r}M{cx+r} {cy-r}L{cx-r} {cy+r}" stroke="{C}" stroke-width="4.5" stroke-linecap="round"/>'
def O(cx,cy,r=6): return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{T}" stroke-width="4.5"/>'
I={}
# jogo da velha: grade + X O, com linha da vitória
g=f'<rect x="2" y="2" width="60" height="60" rx="14" fill="{BG}"/>'+''.join(f'<path d="M{a} 10V54M10 {a}H54" stroke="{N}" stroke-width="3.5" stroke-linecap="round"/>' for a in (25,39))
g+=O(17,17)+X(47,17)+O(32,32)+X(47,32,5)+O(47,47)+X(17,47)+f'<path d="M10 10L54 54" stroke="{A}" stroke-width="5" stroke-linecap="round" opacity=".9"/>'
I["velha"]=g
# lig 4: tabuleiro azul com fichas
g=f'<rect x="4" y="8" width="56" height="48" rx="9" fill="{T2}"/><rect x="2" y="54" width="60" height="6" rx="3" fill="{N}"/>'
cor={(0,3):C,(1,3):A,(2,3):C,(3,3):C,(1,2):A,(2,2):C,(1,1):A,(3,2):A,(2,1):A}
for c in range(4):
  for r in range(4):
    f=cor.get((c,r),"#e6eef6"); g+=f'<circle cx="{14+c*12}" cy="{17+r*11}" r="4.6" fill="{f}"/>'
I["lig4"]=g
# damas: tabuleiro 4x4 + peças, uma dama
g=f'<rect x="2" y="2" width="60" height="60" rx="12" fill="{BG}"/>'
for r in range(4):
  for c in range(4):
    if (r+c)%2: g+=f'<rect x="{6+c*13}" y="{6+r*13}" width="13" height="13" fill="{T}"/>'
g+=f'<rect x="6" y="6" width="52" height="52" rx="3" fill="none" stroke="{N}" stroke-width="2.5"/>'
for (c,r,f) in [(1,0,C),(3,0,C),(0,3,N),(2,3,N),(3,2,C)]: g+=f'<circle cx="{12.5+c*13}" cy="{12.5+r*13}" r="5" fill="{f}" stroke="#fff" stroke-width="1.5"/>'
g+=f'<circle cx="25.5" cy="38.5" r="5.5" fill="{N}" stroke="#fff" stroke-width="1.5"/><path d="M21.5 40l1-5 2 2 1-3 1 3 2-2 1 5z" fill="{A}"/>'
I["damas"]=g
# batalha naval: mar, grade, navio, acerto
g=f'<rect x="2" y="2" width="60" height="60" rx="14" fill="{T2}"/>'
g+=''.join(f'<path d="M{a} 6V58M6 {a}H58" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>' for a in (19,32,45))
g+=f'<path d="M10 36h36l-5 9H15z" fill="#e6eef6"/><rect x="20" y="28" width="14" height="8" rx="2" fill="#e6eef6"/><rect x="25" y="21" width="3" height="8" fill="#e6eef6"/>'
g+=f'<path d="M6 50q5-4 10 0t10 0 10 0 10 0 12 0" stroke="#7dd3c8" stroke-width="2.5" fill="none"/>'
g+=f'<circle cx="47" cy="17" r="9" fill="{A}" opacity=".35"/><path d="M47 9l2.5 5.5 6-1-4 4.5 4 4.5-6-1L47 27l-2.5-5.5-6 1 4-4.5-4-4.5 6 1z" fill="{C}"/>'
I["naval"]=g

P="#7c5cf0"; W="#ffffff"; G="#22c55e"
def tile(fill=BG): return f'<rect x="2" y="2" width="60" height="60" rx="14" fill="{fill}"/>'
def txt(x,y,t,size,fill,w=800): return f'<text x="{x}" y="{y}" font-family="Arial,Helvetica,sans-serif" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="middle">{t}</text>'
# pedra, papel e tesoura: três peças num triângulo com setas
g=tile()+f'<path d="M32 14a18 18 0 0 1 16 27M44 48a18 18 0 0 1-25 0M14 40a18 18 0 0 1 12-25" stroke="{T}" stroke-width="2.5" fill="none" stroke-dasharray="3 3"/>'
g+=f'<path d="M24 8h14l4 4v14H24z" fill="{W}" stroke="{N}" stroke-width="2.2"/><path d="M28 15h9M28 19h9M28 23h6" stroke="{T}" stroke-width="1.8"/>'
g+=f'<path d="M8 46q0-8 8-9t11 6q2 8-6 10t-13-7z" fill="#94a3b8" stroke="{N}" stroke-width="2.2"/>'
g+=f'<circle cx="44" cy="52" r="4" fill="none" stroke="{C}" stroke-width="3"/><circle cx="54" cy="47" r="4" fill="none" stroke="{C}" stroke-width="3"/><path d="M47 49l10-15M51 45l-12-11" stroke="{N}" stroke-width="3" stroke-linecap="round"/>'
I["ppt"]=g
# memória: 2 cartas viradas (?) e 2 com a mesma figura
g=tile()
for (x,y,up) in [(7,7,False),(33,7,True),(7,33,True),(33,33,False)]:
  if up: g+=f'<rect x="{x}" y="{y}" width="24" height="24" rx="5" fill="{W}" stroke="{T}" stroke-width="2.5"/><path d="M{x+12} {y+5}l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z" fill="{A}"/>'
  else: g+=f'<rect x="{x}" y="{y}" width="24" height="24" rx="5" fill="{N}"/>'+txt(x+12,y+18,"?",16,"#7dd3c8")
I["memoria"]=g
# mensagem secreta: envelope + cadeado
g=tile(T2)+f'<rect x="8" y="16" width="40" height="28" rx="4" fill="{W}"/><path d="M8 18l20 14 20-14" stroke="{N}" stroke-width="2.5" fill="none"/>'
g+=f'<path d="M41 38v-5a7 7 0 0 1 14 0v5" stroke="{N}" stroke-width="3.5" fill="none"/><rect x="37" y="37" width="22" height="18" rx="4" fill="{A}" stroke="{N}" stroke-width="2"/><circle cx="48" cy="45" r="2.5" fill="{N}"/><path d="M48 46v4" stroke="{N}" stroke-width="2.5"/>'
I["cifra"]=g
# quiz da dupla: dois balões, ? e !
g=tile()+f'<path d="M6 10h30a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H18l-7 6v-6H6a4 4 0 0 1-4-4z" fill="{T}" transform="translate(2 0)"/>'+txt(23,30,"?",20,W)
g+=f'<path d="M58 28H30a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h16l7 6v-6h5a4 4 0 0 0 4-4V32a4 4 0 0 0-4-4z" fill="{C}" transform="translate(-2 0)"/>'+txt(42,47,"!",18,W)
I["quizdupla"]=g
# revezamento do teclado: teclado + setas de troca
g=tile()+f'<rect x="5" y="30" width="54" height="26" rx="5" fill="{N}"/>'
for r in range(3):
  for c in range(7 if r<2 else 1):
    if r<2: g+=f'<rect x="{9+c*7}" y="{34+r*7}" width="5" height="5" rx="1" fill="{W}"/>'
g+=f'<rect x="16" y="48" width="32" height="5" rx="1.5" fill="{A}"/>'
g+=f'<path d="M14 22q18-16 36 0" stroke="{C}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 22l-7 1 5-7z" fill="{C}"/><path d="M14 22l1-7 5 5z" fill="{C}"/>'
I["revez"]=g
# pixel art em dupla: coração em pixels, metade de cada cor
g=tile()
hz=["0110110","1111111","1111111","0111110","0011100","0001000"]
for r,l in enumerate(hz):
  for c,ch in enumerate(l):
    if ch=="1": g+=f'<rect x="{11+c*6}" y="{14+r*6}" width="6" height="6" fill="{C if c<4 else P}" stroke="{BG}" stroke-width=".8"/>'
g+=f'<path d="M32 8v48" stroke="{N}" stroke-width="1.5" stroke-dasharray="3 3"/>'
I["pixel"]=g
# dominó
g=tile(T2)+f'<g transform="rotate(-18 32 32)"><rect x="20" y="6" width="24" height="52" rx="6" fill="{W}" stroke="{N}" stroke-width="2.5"/><path d="M22 32h20" stroke="{N}" stroke-width="2.5"/>'
for (x,y) in [(26,13),(38,25),(32,19),(26,39),(38,39),(26,51),(38,51)]: g+=f'<circle cx="{x}" cy="{y}" r="2.8" fill="{N}"/>'
g+='</g>'
I["domino"]=g
# ludo: tabuleiro em cruz com 4 cantos coloridos
g=f'<rect x="4" y="4" width="56" height="56" rx="10" fill="{W}" stroke="{N}" stroke-width="2.5"/>'
for (x,y,f) in [(8,8,C),(38,8,G),(8,38,"#3b82f6"),(38,38,A)]: g+=f'<rect x="{x}" y="{y}" width="18" height="18" rx="4" fill="{f}"/><circle cx="{x+9}" cy="{y+9}" r="4" fill="{W}"/>'
g+=f'<path d="M32 26l6 6-6 6-6-6z" fill="{N}"/><path d="M28 8v18M36 8v18M28 38v18M36 38v18M8 28h18M8 36h18M38 28h18M38 36h18" stroke="{N}" stroke-opacity=".25" stroke-width="1.5"/>'
I["ludo"]=g
# quiz da turma: balão grande ? + 3 cabecinhas
g=tile()+f'<rect x="10" y="5" width="44" height="32" rx="10" fill="{P}"/><path d="M28 36l4 7 4-7z" fill="{P}"/>'+txt(32,30,"?",26,A)
for i,f in enumerate([C,T,"#3b82f6"]): g+=f'<circle cx="{16+i*16}" cy="50" r="5" fill="{f}"/><path d="M{8+i*16} 61a8 7 0 0 1 16 0z" fill="{f}"/>'
I["quizt"]=g
# forca do robô: forca + cabeça de robô + tracinhos
g=tile()+f'<path d="M10 56h22M16 56V8h22v8" stroke="{N}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
g+=f'<rect x="28" y="16" width="20" height="16" rx="4" fill="{T}"/><circle cx="34" cy="24" r="2.5" fill="{W}"/><circle cx="42" cy="24" r="2.5" fill="{W}"/><path d="M38 16v-3" stroke="{T}" stroke-width="2"/><circle cx="38" cy="12" r="2" fill="{C}"/>'
g+=''.join(f'<path d="M{36+i*7} 54h5" stroke="{N}" stroke-width="3" stroke-linecap="round"/>' for i in range(3))+txt(38.5,50,"A",10,C)
I["forca"]=g
# stop: placa octogonal
g=tile()+f'<path d="M22 6h20l14 14v20L42 54H22L8 40V20z" fill="{C}" stroke="{W}" stroke-width="3"/>'+txt(32,36,"STOP",14,W,900)
g+=f'<path d="M30 54h4v6h-4z" fill="{N}"/>'
I["stop"]=g
# desenhe e adivinhe: quadro com rabisco + lápis
g=tile()+f'<rect x="6" y="8" width="44" height="40" rx="5" fill="{W}" stroke="{N}" stroke-width="2.5"/>'
g+=f'<path d="M12 38q6-18 12-6t10-8 10 10" stroke="{T}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
g+=f'<g transform="rotate(40 46 40)"><rect x="40" y="22" width="10" height="30" rx="2" fill="{A}" stroke="{N}" stroke-width="2"/><path d="M40 52l5 9 5-9z" fill="#fde7c2" stroke="{N}" stroke-width="2"/><rect x="40" y="18" width="10" height="6" rx="2" fill="{C}"/></g>'
I["desenhe"]=g
# torneio: troféu
g=tile(T2)+f'<path d="M20 10h24v12a12 12 0 0 1-24 0z" fill="{A}"/><path d="M20 14h-7a7 7 0 0 0 9 12M44 14h7a7 7 0 0 1-9 12" stroke="{A}" stroke-width="3.5" fill="none"/>'
g+=f'<rect x="29" y="33" width="6" height="9" fill="{A}"/><rect x="20" y="42" width="24" height="7" rx="2" fill="{A}"/><rect x="16" y="49" width="32" height="6" rx="2" fill="{W}"/>'+txt(32,26,"1",13,N)
I["torneio"]=g
# chefão: monstrinho em pixels + corações
g=tile(N)
inv=["00100000100","00010001000","00111111100","01101110110","11111111111","10111111101","10100000101","00011011000"]
for r,l in enumerate(inv):
  for c,ch in enumerate(l):
    if ch=="1": g+=f'<rect x="{10+c*4}" y="{12+r*4}" width="4" height="4" fill="{P if r!=3 else P}"/>'
g+=f'<rect x="21" y="24" width="4" height="4" fill="{A}"/><rect x="37" y="24" width="4" height="4" fill="{A}"/>'
for i in range(3): g+=f'<path d="M{16+i*12} 51a3 3 0 0 1 6 0 3 3 0 0 1 6 0q0 4-6 8-6-4-6-8z" fill="{C if i<2 else "#475569"}"/>'
I["chefao"]=g
# mural de pixels: grade colorida numa moldura
g=f'<rect x="2" y="2" width="60" height="60" rx="12" fill="{N}"/><rect x="8" y="8" width="48" height="48" rx="3" fill="{W}"/>'
import itertools
pal=[T,C,A,P,"#3b82f6",G,BG]
pat="0123456 1234560 2345601 3456012 4560123 5601234 6012345".split()
for r in range(6):
  for c in range(6):
    g+=f'<rect x="{9+c*7.7}" y="{9+r*7.7}" width="7.3" height="7.3" fill="{pal[int(pat[r][c])]}"/>'
I["mural"]=g

css="/* 🖼️ PROPOSTA: ícones desenhados no Servidor da turma (no lugar dos emojis) */\n"
css+='html.vn .pr-mesa .pr-mic.ic-svg{font-size:0!important;display:block;width:64px;height:64px;margin:2px auto 6px;background:center/contain no-repeat}\n'
for k,b in I.items():
  u=urllib.parse.quote(svg(b),safe=" =:/(),.-")
  css+=f'html.vn .pr-mesa[data-m="{k}"] .pr-mic,html.vn .pr-mesa[data-g="{k}"] .pr-mic,html.vn .pr-mesa[data-c="{k}"] .pr-mic,html.vn .pr-sheet[data-j="{k}"] > .pr-mic{{font-size:0!important;display:block;width:64px;height:64px;margin:2px auto 6px;background:url("data:image/svg+xml,{u}") center/contain no-repeat}}\n'
  open(k+".svg","w").write(svg(b))
css+='html.vn .pr-mesa[data-g] .pr-mic > *,html.vn .pr-mesa[data-c] .pr-mic > *,html.vn .pr-sheet > .pr-mic > *{display:none!important}\n'
open(sys.argv[1],"w").write(css)

#!/usr/bin/env python3
"""Relatório visual dos vídeos (PDF do professor). Lê docs/VIDEOS-VISTOS.md e docs/VIDEOS-A-POSTAR.md: nada é digitado aqui.
Uso (na raiz do portal): python3 ferramentas/relatorio-videos/gerar.py [saida.pdf]
Vídeo novo recebido: antes, a miniatura:
  ffmpeg -ss 34 -i ARQUIVO.mp4 -frames:v 1 -vf scale=384:-1 -q:v 4 ferramentas/relatorio-videos/miniaturas/NN.jpg"""
import re,sys,os,subprocess,base64,tempfile,html
from pathlib import Path
A=Path(__file__).resolve().parent;D=A.parents[1]/'docs'
sai=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else 'Relatorio dos videos recebidos.pdf')
post={m[1]:m[0] for m in re.finditer(r'^\| (\d\d) \|.*$',(D/'VIDEOS-A-POSTAR.md').read_text(),re.M)}
R=[];F=[];S={};sec=''
for l in (D/'VIDEOS-VISTOS.md').read_text().split('\n'):
    m=re.match(r'## (\d)\)',l)
    if m: sec={'1':'V','2':'A','3':'S','4':'N'}[m[1]]
    m=re.match(r'\| (\d\d) \| (\d)º (\d)º bim M(\d) · ([^|]+?) \|',l)
    if not m or not sec: continue
    n,s,b,mi,t=m.groups();p=post[n];d=re.search(r'\(([1-9]:\d\d)',p)[1]
    S[n]='ar' if 'NO AR' in p else 'fa' if 'RECEBIDO' not in p else 'sg' if 'SEGURADO' in p or 'vale SÓ a' in p else 'ap' if 'APROVADO' in p or 'pasta `2 - VIDEOS' in p else 'as'
    (F if S[n]=='fa' else R).append([n,s,b,mi,html.escape(t),d,sec])
assert len(R)+len(F)==len(post),('linhas que não batem entre os dois documentos',set(post)-set(S))
R.sort();F.sort(key=lambda r:r[0]);st=S.get
C={'ar':'#1f9d55','as':'#e08a00','ap':'#2563eb','fa':'#c2263d','sg':'#6b5b95'}
mp={(r[1],r[2],r[3]):(r[0],st(r[0])) for r in R};mp.update({(r[1],r[2],r[3]):(r[0],'fa') for r in F});mp[('7','1','3')]=('sem nº','ar')
def grade(b,ms):
    h=f'<table class=g><tr><th></th>'+''.join(f'<th>M{m}</th>' for m in ms)+'</tr>'
    for s in '6789':
        h+=f'<tr><th>{s}º ano</th>'+''.join((lambda x:f'<td style="background:{C[x[1]]}">{x[0]}</td>' if x else '<td class=v></td>')(mp.get((s,b,str(m)))) for m in ms)+'</tr>'
    return h+'</table>'
im=lambda n:'data:image/jpeg;base64,'+base64.b64encode((A/'miniaturas'/f'{n}.jpg').read_bytes()).decode()
V={'V':'Você viu','A':'Aprovou sem ver','S':'Sem registro de que viu','N':'Você ainda não viu'}
def lista(k,tit,sub):
    x=[r for r in R if st(r[0])==k]
    h=f'<h2 style="background:{C[k]}">{tit} <span>{len(x)+(k=="ar")} vídeos</span></h2><p class=s>{sub}</p><div class=c>'
    for n,s,b,m,t,d,v in x: h+=f'<div class=k style="border-color:{C[k]}"><img src="{im(n)}"><b class=n style="background:{C[k]}">{n}</b><div class=t>{t}</div><div class=i>{s}º ano, {b}º bim., Missão {m} ({d})</div><div class=i>{V[v]}</div></div>'
    if k=='ar': h+=f'<div class=k style="border-color:{C[k]}"><div class=semf>sem nº</div><div class=t>Registros</div><div class=i>7º ano, 1º bim., Missão 3 (4:17)</div><div class=i>Você viu</div></div>'
    return h+'</div>'
leg=lambda k,t:f'<span class=l><i style="background:{C[k]}"></i>{t}</span>'
fal=''.join(f'<tr><td><b>{n}</b></td><td>{t}{" (só a versão -v2)" if "vale SÓ a" in post[n] or "SEGURADO" in post[n] else ""}</td><td>{s}º ano, {b}º bim., Missão {m}</td><td>{d}</td></tr>' for n,s,b,m,t,d,_ in F)
falta=f'<h2 style="background:{C["fa"]}">Falta me enviar <span>{len(F)} {"vídeo" if len(F)==1 else "vídeos"}</span></h2><p class=s>O Claude Code já terminou estes, mas eles ainda não chegaram aqui.</p><table class=f>{fal}</table>' if F else ''
prox=f' O próximo é o <b>{F[0][0]}</b>.' if F else ''
o=[f'{n} ({s}º ano, {b}º bimestre, Missão {m})' for n,s,b,m,*_ in R+F if b not in '123']
outros='Fora dos mapas: '+', '.join(o)+'. ' if o else ''
H=f'''<meta charset=utf8><style>
*{{box-sizing:border-box}}body{{font:11pt Poppins;color:#182033;margin:0;-webkit-print-color-adjust:exact}}
h1{{font-size:23pt;line-height:1.15;margin:0}}.topo{{background:#1b2a6b;color:#fff;border-radius:14px;padding:16px 20px;margin-bottom:12px}}.topo p{{margin:6px 0 0}}
.r{{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:12px}}.r div{{color:#fff;border-radius:12px;padding:9px 11px;font-size:10pt;line-height:1.25}}.r b{{display:block;font-size:26pt;line-height:1.1}}
h2{{color:#fff;font-size:14pt;border-radius:10px;padding:6px 13px;margin:12px 0 5px;break-after:avoid}}h2 span{{float:right;font-weight:400;font-size:11pt}}h3{{font-size:12.5pt;margin:10px 0 4px}}
.s{{margin:0 0 7px;font-size:10pt;break-after:avoid}}table.g{{width:100%;border-collapse:separate;border-spacing:3px;table-layout:fixed}}.g td{{color:#fff;font-weight:700;text-align:center;border-radius:7px;height:27px;font-size:10.5pt}}.g th{{font-size:10pt}}.g td.v{{background:#e9ecf4}}
.l{{margin-right:14px;font-size:10pt;white-space:nowrap}}.l i{{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px}}
.a{{background:#fff3cf;border-radius:12px;padding:10px 14px;margin-top:11px;font-size:10.5pt}}.a ol{{margin:3px 0 0;padding-left:20px}}
.c{{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}}.k{{border:2px solid;border-radius:10px;overflow:hidden;position:relative;break-inside:avoid;padding-bottom:6px}}.k img,.semf{{width:100%;aspect-ratio:16/9;display:block}}.semf{{background:#dcebe2;display:grid;place-items:center;font-weight:700;color:#1f7a45}}.n{{position:absolute;left:5px;top:5px;color:#fff;border-radius:7px;padding:0 8px;font-size:12pt}}.t{{font-weight:700;font-size:10pt;line-height:1.2;padding:5px 7px 2px}}.i{{font-size:10pt;line-height:1.25;padding:0 7px}}
table.f{{width:100%;border-collapse:collapse;font-size:10.5pt}}.f td{{padding:5px 7px;border-bottom:1px solid #e3c3c8}}
</style>
<div class=topo><h1>Vídeos que você já me enviou</h1><p>Prof. Welington Laignier. Atualizado em HORA.</p></div>
<div class=r><div style="background:{C['ar']}"><b>{sum(r[0] in S and S[r[0]]=='ar' for r in R)+1}</b>no YouTube e no portal</div><div style="background:{C['ap']}"><b>{sum(r[0] in S and S[r[0]]=='ap' for r in R)}</b>aprovados, esperando subir</div><div style="background:{C['as']}"><b>{sum(r[0] in S and S[r[0]]=='as' for r in R)}</b>esperando você assistir</div><div style="background:{C['sg']}"><b>{sum(v=='sg' for v in S.values())}</b>segurados, esperando a versão nova</div><div style="background:{C['fa']}"><b>{len(F)}</b>prontos, mas ainda não chegaram</div></div>
<p class=s style="font-size:11pt"><b>Já recebi {len(R)+1} vídeos do modelo novo:</b> os {len(R)} com número e mais um sem número (7º ano, Registros). Se o número está em verde, azul, laranja ou roxo, <b>não precisa enviar de novo</b>.</p>
<h3>Mapa do 1º bimestre de 2027 (M = Missão)</h3>{grade('1',range(1,9))}
<h3>Mapa do 2º bimestre de 2027</h3>{grade('2',range(1,9))}
<h3>Mapa do 3º bimestre de 2027</h3>{grade('3',range(1,9))}
<p class=s style="margin-top:6px">{outros}Quadrado cinza: não recebi vídeo do modelo novo.</p>
<p style="margin:6px 0">{leg('ar','No ar')}{leg('ap','Aprovado, na fila')}{leg('as','Para você assistir')}{leg('sg','Segurado')}{leg('fa','Falta me enviar')}</p>
<div class=a><b>Antes de me enviar um vídeo</b><ol><li>Olhe o número no começo do nome do arquivo.</li><li>Se ele está verde, azul ou laranja no mapa, eu já tenho.{prox}</li><li>Só reenvie um número antigo se o vídeo foi refeito, e me avise que é versão nova.</li><li>Pode mandar vários juntos: eu confiro se chegaram todos.</li></ol></div>
<div style="break-before:page"></div>
{falta}
{lista('ap','Aprovados, esperando subir','Pasta "2 - VIDEOS PARA ENVIAR AO YOUTUBE". Sobem juntos com 10, ou quando você disser "posta a fila".')}
{lista('as','Para você assistir','Pasta "1 - VIDEOS PARA ASSISTIR".')}
{lista('sg','Segurados: não postar','O Claude Code vai mandar a versão corrigida, com "-v2" no nome.') if 'sg' in S.values() else ''}
{lista('ar','No YouTube e no portal','Pasta "3 - VIDEOS JA POSTADOS (nao enviar de novo)". O Registros está na pasta "SUBIR 18-12 - Video 7o ano M3 (Registros)".')}
'''
h=subprocess.check_output("TZ=America/Sao_Paulo date '+%d/%m/%Y, às %Hh%M'",shell=True,text=True).strip()
T=tempfile.mkdtemp();Path(T,'r.html').write_text(H.replace('HORA',h))
Path(T,'p.js').write_text("""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.argv[2]);await p.waitForTimeout(800);await p.pdf({path:process.argv[3],format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<i></i>',footerTemplate:'<div style="font:9pt Poppins;width:100%;text-align:center">Página <span class="pageNumber"></span> de <span class="totalPages"></span></div>',margin:{top:'11mm',bottom:'15mm',left:'12mm',right:'12mm'}});await b.close()})()""")
subprocess.run(['node',T+'/p.js',T+'/r.html',sai],check=True,env={**os.environ,'NODE_PATH':os.environ.get('NODE_PATH','/opt/npm-tools/node_modules')})
print('ok',sai,{k:sum(v==k for v in S.values()) for k in ('ar','ap','as','sg','fa')},'+ Registros')

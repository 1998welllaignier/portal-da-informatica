#!/bin/bash
# ver-nomes.sh <pasta do vídeo> <Nome> <saida.png>: um espectrograma de 1 s de cada vez que a voz diz o nome (regra 46e)
# "Duda" boa: o som começa já grave (du) e o "da" é curto. Ruim: escorrega de cima para baixo (dê-u) ou o "da" sai comprido e subindo.
P=$1; N=$2; T=$(mktemp -d); i=0
for t in $(python3 - "$P" "$N" <<'PY'
import sys,re,json
s=open(sys.argv[1]+'/palavras.js').read(); F=json.loads(re.search(r'window\.FALAS=(\[.*?\]);\s*\n',s,re.S)[1]); T=json.loads(re.search(r'window\.TEMPOS=(\[\[.*?\]\]);',s,re.S)[1])
print(*[round(t,2) for f,tt in zip(F,T) for w,t in zip(f.split(),tt) if re.match(sys.argv[2]+r'\b',w)])
PY
); do i=$((i+1)); ffmpeg -loglevel error -y -ss $(python3 -c "print(max(0,$t-.25))") -t 1 -i "$P/voz/voz.mp3" -lavfi "aresample=16000,showspectrumpic=s=500x300:stop=4000:legend=0:gain=3,drawtext=text='$i  $t':x=8:y=8:fontsize=26:fontcolor=white" "$T/$(printf %02d $i).png"; done
ffmpeg -loglevel error -y -i "$T/%02d.png" -vf "tile=4x$(( (i+3)/4 )):padding=6" -frames:v 1 "$3"; echo "$i vezes → $3"

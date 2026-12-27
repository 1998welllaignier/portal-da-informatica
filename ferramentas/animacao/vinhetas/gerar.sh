#!/bin/bash
# 🎞️ Gera uma VINHETA NOVA de abertura (amostras de 23/12/2026; nenhuma substitui a pixel até o professor aprovar).
# uso: bash ferramentas/animacao/vinhetas/gerar.sh <turma|portal|circuito|napolitano|portal3d|fabrica3d|cubo3d|foguete3d|cidade3d|fliperama3d|impressora3d|mar3d> "MISSÃO 2" "TÍTULO" "7º ANO" saida.mp4 [video.mp4 final.mp4]
#   com video.mp4 e final.mp4: cola a vinheta antes do vídeo (como o --vinheta do montar.sh faz com a pixel).
# Passos: biblioteca no mg-styles-15 (pasta própria, não briga com o montar.sh) → sons da página → imagem → música
#         própria da vinheta (jingle.py) + efeitos → volume −15 LUFS e pico abaixo de −1 dBTP → conferências.
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); LIB=$(cd "$AQUI/.." && pwd); MG=${MG:-/home/claude/mg-styles-15}
IDEIA=$1; MIS=$2; TIT=$3; SER=$4; SAIDA=$5; VID=$6; FINAL=$7
[ -d "$AQUI/$IDEIA" ] || { echo "ideia desconhecida: $IDEIA (existem: $(cd "$AQUI" && ls -d */ | grep -v base3d | tr -d / | tr "\n" " "))"; exit 2; }
bash "$LIB/../preparar_maquina.sh" --conferir >/dev/null 2>&1 || { echo "⛔ máquina não está pronta (bash ferramentas/preparar_maquina.sh)"; exit 2; }
[ -f "$MG/harness/render.mjs" ] || { echo "⛔ falta o mg-styles-15 (rode o montar.sh uma vez)"; exit 2; }
# trava: comentário "//" no meio de uma linha engole o código que vem depois (já quebrou a câmera do circuito em 23/12)
if [ -f "$AQUI/$IDEIA/cenas.js" ] && grep -nE '//[^"\x27`]*\b(g\.[a-zA-Z]+\(|txt\(|const |if \()' "$AQUI/$IDEIA/cenas.js" "$AQUI/base-depois.js" | grep -vE '^[^:]+:[0-9]+:\s*//'; then echo "⛔ comentário // no meio de uma linha com código depois (troque por /* */)"; exit 2; fi
MGV="$MG/demos/anim-v"; rm -rf "$MGV"; mkdir -p "$MGV"
( cd "$LIB" && find . -maxdepth 1 -type f -exec cp {} "$MGV/" \; ); cp -r "$LIB/fontes" "$MGV/fontes"; cp -r "$AQUI" "$MGV/vinhetas"
PAG="$MGV/vinhetas/$IDEIA"
node -e 'const [m,t,s]=process.argv.slice(1);process.stdout.write("window.VINHETA = Object.assign(window.VINHETA || {}, "+JSON.stringify({missao:m,titulo:t,serie:s})+");\n")' "$MIS" "$TIT" "$SER" > "$PAG/params.js"
DUR=$(node -e "global.window={};require('$PAG/config.js');console.log(window.VINHETA.dur)")
TMP=$(mktemp -d)
node "$AQUI/sons.cjs" "$PAG/index.html" > "$TMP/sons.json"
GPU="--no-sandbox"; [ -f "$AQUI/$IDEIA/3d" ] && GPU="--no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist"  # vinheta toda em 3D (WebGL sem placa de vídeo)
(cd "$MG" && MG_CHROME=${MG_CHROME:-/usr/bin/google-chrome} MG_GPU_ARGS="$GPU" node harness/render.mjs "demos/anim-v/vinhetas/$IDEIA" --noaudio --workers ${WORKERS:-4} --out "$TMP/mudo.mp4" | tail -1)
python3 "$AQUI/jingle.py" "$IDEIA" "$DUR" "$TMP/sons.json" "$TMP/som.wav"
ffmpeg -loglevel error -y -i "$TMP/mudo.mp4" -i "$TMP/som.wav" -filter_complex "[1:a]alimiter=limit=0.9:level=false,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=176400,alimiter=limit=0.78:level=false,aresample=44100[a]" \
  -map 0:v -map "[a]" -c:v libx264 -crf 16 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$TMP/vin.mp4"
if [ -n "$VID" ]; then
  ffmpeg -loglevel error -y -i "$TMP/vin.mp4" -i "$VID" -filter_complex "[0:v]fps=30,setsar=1[v0];[1:v]fps=30,setsar=1[v1];[0:a]aresample=44100[a0];[1:a]aresample=44100[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][ac];[ac]alimiter=limit=0.84:level=false[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$FINAL"; fi
cp "$TMP/vin.mp4" "$SAIDA"
CONG=$(ffmpeg -i "$SAIDA" -vf "freezedetect=n=0.0005:d=0.4" -map 0:v -f null - 2>&1 | grep -c freeze_start || true)
PRETO=$(ffmpeg -i "$SAIDA" -vf "blackdetect=d=0.3:pix_th=0.05" -an -f null - 2>&1 | grep -c black_start || true)
EBU=$(ffmpeg -i "$SAIDA" -af ebur128=peak=true -f null - 2>&1); LUFS=$(echo "$EBU" | grep -E "^\s+I:" | tail -1 | awk '{print $2}'); TP=$(echo "$EBU" | grep -A1 "True peak" | grep Peak | tail -1 | awk '{print $2}')
echo "🎞️ $SAIDA ($DUR s) · congelamentos: $CONG · pretos: $PRETO · volume: $LUFS LUFS · pico: $TP dBTP"
# tela branca (o 3D caiu durante a gravação): 3 quadros brancos seguidos ou mais, fora do clarão do fim; 1 quadro só é clarão de propósito
BRANCO=$(ffmpeg -loglevel error -i "$SAIDA" -vf "scale=320:180,signalstats,metadata=print:file=-" -an -f null - | python3 -c "
import sys,re
t=0;s=0;m=0
for l in sys.stdin:
    a=re.search(r'pts_time:([\d.]+)',l); b=re.search(r'YLOW=(\d+)',l)
    if a: t=float(a[1])
    if b:
        s=s+1 if int(b[1])>=228 and t<float(sys.argv[1])-.7 else 0; m=max(m,s)
print(m)" "$DUR")
rm -rf "$TMP"
[ "$CONG" = "0" ] || { echo "⛔ congelamento"; exit 1; }
[ "$BRANCO" -lt 3 ] || { echo "⛔ tela branca: $BRANCO quadros seguidos (o 3D caiu durante a gravação)"; exit 1; }
awk -v p="$TP" 'BEGIN { exit !(p == "" || p + 0 > -1.0) }' && { echo "⛔ pico acima de −1 dBTP"; exit 1; }
exit 0

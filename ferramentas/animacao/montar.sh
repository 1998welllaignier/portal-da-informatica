#!/bin/bash
# 🎬 Monta um vídeo de animação em código, do começo ao fim, com todas as conferências.
#
# uso:  bash ferramentas/animacao/montar.sh <pasta_do_video> [opções]
#   --de 7.0 --ate 37.2        só um trecho (amostra); sem isso, o vídeo inteiro
#   --saida arquivo.mp4        onde gravar (padrão: <pasta>/out/video.mp4)
#   --vinheta "MISSÃO 2" "TÍTULO" "6º ANO"   cola a VINHETA DO RODÍZIO antes (professor, 25/12/2026: 8 vinhetas
#                                             em 3D, 10 s; vinhetas/rodizio.py escolhe pela série, missão e bimestre da PASTA do vídeo)
#   --vinheta-nome circuito    força uma vinheta (junto com --vinheta), só se o professor pedir
#   --vinheta-pixel "MISSÃO 2" "TÍTULO" "6º ANO"   a vinheta antiga (pixel, ferramentas/video2d/vinheta), se o professor pedir
#   --pular-verificador        (não use para entregar)
#
# A pasta do vídeo tem: index.html, cenas.js, falas.txt, palavras.js (de tempos.py) e voz/voz.mp3 (fora do git).
# Passos: 1) copia a biblioteca para o mg-styles-15  2) verificador (legenda/selo/etapa/cortes/palavras)
#         3) grava a imagem  4) música + efeitos (audio.py) + voz  5) conferências: congelamentos (freezedetect),
#         telas pretas (blackdetect), volume (ebur128)  6) folha de contato (um quadro a cada 2 s) para olhar.
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); PASTA=$(cd "$1" && pwd); shift; NOME=$(basename "$PASTA")
MG=${MG:-/home/claude/mg-styles-15}
DE=""; ATE=""; SAIDA="$PASTA/out/video.mp4"; VIN=(); PULA=0; VINHETA_OFICIAL=${VINHETA_OFICIAL:-rodizio}
while [ $# -gt 0 ]; do case "$1" in
  --de) DE=$2; shift 2;; --ate) ATE=$2; shift 2;; --saida) SAIDA=$2; shift 2;;
  --vinheta) VIN=("$2" "$3" "$4"); shift 4;; --vinheta-pixel) VIN=("$2" "$3" "$4"); VINHETA_OFICIAL=pixel; shift 4;; --vinheta-nome) VINHETA_OFICIAL=$2; shift 2;; --pular-verificador) PULA=1; shift;; *) echo "opção desconhecida: $1"; exit 2;; esac; done
[ -f "$PASTA/voz/voz.mp3" ] || { echo "falta $PASTA/voz/voz.mp3 (a voz já aprovada no crivo)"; exit 2; }
[ -f "$PASTA/palavras.js" ] || { echo "falta palavras.js: rode  python3 $AQUI/tempos.py $PASTA"; exit 2; }
# 🧰 TRAVA DA MÁQUINA (20/12/2026): fontes (Poppins!), bibliotecas e programas conferidos ANTES de gravar.
# Numa máquina sem a Poppins, a legenda saiu com buracos e o nome saiu do selo (vídeo 06, 1ª entrega). Ver ferramentas/preparar_maquina.sh.
bash "$AQUI/../preparar_maquina.sh" --conferir >/dev/null 2>&1 || bash "$AQUI/../preparar_maquina.sh" | grep -E "❌|⛔|✅ máquina" || true
bash "$AQUI/../preparar_maquina.sh" --conferir >/dev/null 2>&1 || { echo "⛔ máquina não está pronta (rode: bash ferramentas/preparar_maquina.sh): nada foi gravado."; exit 2; }
if [ ! -f "$MG/harness/render.mjs" ]; then
  echo "baixando o mg-styles-15 (renderizador)…"; git clone -q --depth 1 --filter=blob:limit=8m https://github.com/Vincentwei1021/mg-styles-15.git "$MG"; (cd "$MG" && npm install --no-audit --no-fund >/dev/null); fi
# 1) biblioteca + vídeo dentro do mg-styles-15 (o renderizador serve os arquivos de lá)
rm -rf "$MG/demos/animacao"; mkdir -p "$MG/demos/animacao/videos"
( cd "$AQUI" && find . -maxdepth 1 -type f -exec cp {} "$MG/demos/animacao/" \; ); cp -r "$AQUI/fontes" "$MG/demos/animacao/fontes"; cp -r "$PASTA" "$MG/demos/animacao/videos/$NOME"; rm -rf "$MG/demos/animacao/videos/$NOME/out"
[ -d "$AQUI/pecas3d" ] && mkdir -p "$MG/demos/animacao/pecas3d" && cp "$AQUI"/pecas3d/*.js "$MG/demos/animacao/pecas3d/"
FIM=$(node -e "const s=require('fs').readFileSync('$PASTA/palavras.js','utf8');console.log(s.match(/FIM=([0-9.]+)/)[1])")
# 🎉 final animado (24/12/2026): VIDEO.final no index.html = segundos de animação depois da última fala
EXTRA=$(grep -o 'final: *[0-9.]*' "$PASTA/index.html" | grep -o '[0-9.]*$' || true); EXTRA=${EXTRA:-0}
MENOS=$(grep -o 'menos: *[0-9.]*' "$PASTA/index.html" | grep -o '[0-9.]*$' || true)   # ✂️ recortes (VIDEO.recortes): segundos tirados da voz
FIM=$(python3 -c "print(round($FIM + $EXTRA - ${MENOS:-0}, 3))")
DE=${DE:-0}; ATE=${ATE:-$FIM}
mkdir -p "$PASTA/out"; TMP=$(mktemp -d)
# 1b) 📏 regras do cardápio (20/12/2026): efeitos, personagem, som, transições, mão, texto datado
node "$AQUI/conferir_regras.mjs" "$PASTA" || { echo "⛔ regras do cardápio quebradas: nada foi gravado."; exit 1; }
# 2) verificador
if [ $PULA = 0 ]; then (cd "$MG" && node demos/animacao/verificar.mjs "demos/animacao/videos/$NOME" "$DE" "$ATE" 0.1) || { echo "⛔ verificador reprovou: nada foi gravado."; exit 1; }; fi
# 3) imagem
(cd "$MG" && MG_CHROME=${MG_CHROME:-/usr/bin/google-chrome} MG_GPU_ARGS="--no-sandbox" node harness/render.mjs "demos/animacao/videos/$NOME" --from "$DE" --to "$ATE" --noaudio --workers ${WORKERS:-4} --out "$TMP/mudo.mp4" | tail -1)
# 4) som (20/12: alimiter com level=false; o padrão "level" reamplificava até 0 dB e o pico passava de 0 dBTP; volume acertado com loudnorm em −15 LUFS, pico −1,5 dBTP): efeitos e música sintetizados + a voz, cortados no mesmo trecho
node "$AQUI/sons.js" "$PASTA" > "$TMP/sons.json"; python3 "$AQUI/audio.py" "$TMP/sons.json" "$FIM" "$TMP/fundo.wav" >/dev/null
ffmpeg -loglevel error -y -ss "$DE" -to "$ATE" -i "$PASTA/voz/voz.mp3" -ss "$DE" -to "$ATE" -i "$TMP/fundo.wav" -i "$TMP/mudo.mp4" \
  -filter_complex "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0,apad[v];[v][1:a]amix=inputs=2:normalize=0:duration=shortest,alimiter=limit=0.9:level=false,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100[a]" \
  -map 2:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$TMP/final.mp4"
if [ ${#VIN[@]} = 3 ]; then
  if [ "$VINHETA_OFICIAL" = rodizio ]; then VINHETA_OFICIAL=$(python3 "$AQUI/vinhetas/rodizio.py" "$NOME") || exit 1; echo "🔁 rodízio: vinheta $VINHETA_OFICIAL"; fi
  if [ "$VINHETA_OFICIAL" = pixel ]; then python3 "$AQUI/../video2d/vinheta/gerar_vinheta.py" "${VIN[0]}" "${VIN[1]}" "${VIN[2]}" "$TMP/vin.mp4" >/dev/null
  else VOK=0; for n in 1 2 3; do if bash "$AQUI/vinhetas/gerar.sh" "$VINHETA_OFICIAL" "${VIN[0]}" "${VIN[1]}" "${VIN[2]}" "$TMP/vin.mp4" > "$TMP/vin.log" 2>&1; then VOK=1; fi; grep -v MaxListeners "$TMP/vin.log" | tail -1; [ $VOK = 1 ] && break; echo "🔁 vinheta com defeito: gravando de novo ($n)"; done
    [ $VOK = 1 ] || { echo "⛔ a vinheta não saiu boa em 3 tentativas"; exit 1; }; fi
  ffmpeg -loglevel error -y -i "$TMP/vin.mp4" -i "$TMP/final.mp4" -filter_complex "[0:v]scale=1920:1080:flags=neighbor,fps=30,setsar=1[v0];[1:v]fps=30,setsar=1[v1];[0:a]aresample=44100[a0];[1:a]aresample=44100[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][ac];[ac]aresample=192000,alimiter=limit=0.76:attack=1:release=60:level=false,aresample=44100[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart "$TMP/com_vinheta.mp4"
  mv "$TMP/com_vinheta.mp4" "$TMP/final.mp4"; fi
mv "$TMP/final.mp4" "$SAIDA"
# 5) conferências do arquivo final
CONG=$(ffmpeg -i "$SAIDA" -vf "freezedetect=n=0.0005:d=0.4" -map 0:v -f null - 2>&1 | grep -c freeze_start || true)
PRETO=$(ffmpeg -i "$SAIDA" -vf "blackdetect=d=0.3:pix_th=0.05" -an -f null - 2>&1 | grep -c black_start || true)
EBU=$(ffmpeg -i "$SAIDA" -af ebur128=peak=true -f null - 2>&1); LUFS=$(echo "$EBU" | grep -E "^\s+I:" | tail -1 | awk '{print $2}'); TP=$(echo "$EBU" | grep -A1 "True peak" | grep Peak | tail -1 | awk '{print $2}')
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SAIDA")
# 6) folha de contato (um quadro a cada 2 s)
python3 - "$SAIDA" "$PASTA/out/folha.png" <<'PY'
import sys, subprocess, tempfile, os, glob
from PIL import Image, ImageDraw
v, out = sys.argv[1:3]; d = tempfile.mkdtemp()
subprocess.run(["ffmpeg", "-loglevel", "error", "-i", v, "-vf", "fps=1/2,scale=480:-1", f"{d}/q%04d.png"], check=True)
fs = sorted(glob.glob(f"{d}/q*.png")); cols = 6; w, h = 480, 270
im = Image.new("RGB", (w * cols, h * ((len(fs) + cols - 1) // cols)), "white")
for n, f in enumerate(fs):
    a = Image.open(f).convert("RGB"); ImageDraw.Draw(a).text((6, 6), f"{n*2}s", fill="red"); im.paste(a, ((n % cols) * w, (n // cols) * h))
im.save(out)
PY
echo "────────────────────────────────────────"
echo "🎬 $SAIDA  ($(printf %.1f "$DUR") s)"
echo "   congelamentos (freezedetect): $CONG   ← tem de ser 0"
echo "   trechos pretos: $PRETO   ← tem de ser 0 (ou só os de propósito)"
echo "   volume integrado: $LUFS LUFS · pico real: $TP dBTP   ← pico tem de ficar abaixo de −1"
echo "   folha de contato: $PASTA/out/folha.png  ← OLHE antes de entregar"
rm -rf "$TMP"
[ "$CONG" = "0" ] || { echo "⛔ há congelamento: corrija (algo tem de se mexer sempre)"; exit 1; }
# 🔊 trava do pico (20/12/2026, decisão do professor: o pico acima de 0 dBTP não pode voltar). Reprova acima de −1 dBTP.
awk -v p="$TP" 'BEGIN { exit !(p == "" || p + 0 > -1.0) }' && { echo "⛔ pico real do som em $TP dBTP (tem de ficar abaixo de −1): NÃO entregue; confira o alimiter (level=false) e o loudnorm no passo 4"; exit 1; }
exit 0

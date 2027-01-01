#!/bin/bash
# re-som.sh <pasta do vídeo>: refaz SÓ o som (efeitos + música + voz) de um vídeo já gravado, sem regravar a imagem.
# Use quando o voz-clara.py mostrar um efeito acima da voz (regra 44f): conserte o sons() da cena e rode isto. A vinheta (10 s) fica como está.
set -e; A=$(cd "$(dirname "$0")/.." && pwd); P="$A/videos/$1"; M="$P/out/video.mp4"; W=$(mktemp -d)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$M"); F=$(python3 -c "print($D-10)")
node "$A/sons.js" "$P" > "$W/sons.json"; python3 "$A/audio.py" "$W/sons.json" "$F" "$W/fundo.wav" >/dev/null
ffmpeg -loglevel error -y -t "$F" -i "$P/voz/voz.mp3" -t "$F" -i "$W/fundo.wav" -filter_complex "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0,apad[v];[v][1:a]amix=inputs=2:normalize=0:duration=shortest,alimiter=limit=0.9:level=false,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100[a]" -map "[a]" "$W/novo.wav"
ffmpeg -loglevel error -y -i "$M" -i "$W/novo.wav" -filter_complex "[0:a]atrim=0:10,asetpts=PTS-STARTPTS,aresample=44100[a0];[1:a]aresample=44100[a1];[a0][a1]concat=n=2:v=0:a=1,aresample=192000,alimiter=limit=0.76:attack=1:release=60:level=false,aresample=44100[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 256k -movflags +faststart "$W/f.mp4"
E2=$(ffmpeg -i "$W/f.mp4" -af ebur128=peak=true -f null - 2>&1); TP=$(echo "$E2" | grep -A1 "True peak" | grep Peak | tail -1 | awk '{print $2}'); echo "LUFS $(echo "$E2" | grep -E '^\s+I:' | tail -1 | awk '{print $2}') · pico $TP · $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$W/f.mp4") s (antes $D)"
awk -v p="$TP" 'BEGIN { exit !(p + 0 > -1.0) }' && { echo "⛔ pico alto: não troquei"; exit 1; }
mv "$W/f.mp4" "$M"; rm -r "$W"

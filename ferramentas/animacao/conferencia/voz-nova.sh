#!/bin/bash
# voz-nova.sh <pasta do vídeo> <registro.txt>: a voz do Chilito chegou (já em <pasta>/voz/voz.mp3) → cortes das cenas, tempo de cada palavra e crivo palavra por palavra
# espera a vez se outra voz estiver sendo conferida (o Whisper usa a máquina toda)
D=$(cd "$(dirname "$0")" && pwd); V=$(cd "$1" && pwd); R=$(realpath -m "$2"); cd "$D/../../.."
while ps -C python3 -o args= | grep -qE "crivo|alinhar"; do sleep 8; done
nice -n 15 python3 ferramentas/video2d/alinhar_frases.py "$V" > "$R.cortes.log" 2>&1
(cd ferramentas/animacao && nice -n 15 python3 alinhar.py "$V" > "$R.palavras.log" 2>&1)
nice -n 15 python3 "$D/crivo.py" "$V/voz/voz.mp3" "$V/falas.txt" 2>&1 | grep -v Warning > "$R"
python3 "$D/nomes-da-voz.py" "$V" "$R" "$R.nomes.mp3" > "$R.nomes.log" 2>&1; cat "$R.nomes.log" >> "$R"; cat "$R"   # 🔴 regra 46e: nome ouvido diferente = o professor escuta ANTES de desenhar

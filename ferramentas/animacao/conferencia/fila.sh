#!/bin/bash
# fila.sh <arquivo da fila> <pasta dos registros>: grava os vídeos um por vez, sem parar
# cada linha da fila: pasta|MISSÃO N|TÍTULO|Nº ANO   · a última linha é FIM · dá para acrescentar linhas com a fila rodando (sempre antes do FIM)
# "PRONTO" só quer dizer que existe um vídeo: LEIA o registro (congelamento, pico) e olhe a folha antes de entregar. NUNCA edite o montar.sh com a fila rodando.
# ⚠️ duas filas ao mesmo tempo: cada uma com a SUA pasta de trabalho (cp -al ~/mg-styles-15 ~/mg-b; MG=~/mg-b bash fila.sh …). Na mesma pasta, uma apaga os arquivos da outra (31/12/2026).
Q=$(realpath "$1"); L=$(realpath "$2"); cd "$(dirname "$0")/.."; n=1
while true; do X=$(sed -n "${n}p" "$Q"); if [ -z "$X" ]; then sleep 10; continue; fi; [ "$X" = FIM ] && break
IFS='|' read -r P A B C <<< "$X"
# 💾 a imagem de um vídeo ocupa até 20 GB em /tmp/render-* enquanto grava; gravação interrompida deixa a sobra lá (31/12/2026)
pgrep -f harness/render.mjs >/dev/null || rm -rf /tmp/render-*; while [ "$(df --output=avail -BG / | tail -1 | tr -dc 0-9)" -lt 20 ]; do echo "$P $(date -u +%H:%M) SEM ESPAÇO: menos de 20 GB livres" >> "$L/fila-espaco.txt"; sleep 60; done
rm -f "videos/$P/out/video.mp4"; bash montar.sh "videos/$P" --vinheta "$A" "$B" "$C" > "$L/montar-$P.log" 2>&1
E=PRONTO; [ -s "videos/$P/out/video.mp4" ] || E=FALHOU; grep -q "⛔" "$L/montar-$P.log" && E=REPROVADO; echo "$P $(date -u +%H:%M) $E" >> "$L/fila-feito.txt"; n=$((n+1)); done

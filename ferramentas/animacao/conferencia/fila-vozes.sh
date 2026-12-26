#!/bin/bash
# fila-vozes.sh <arquivo da fila> <pasta dos registros>: confere as vozes uma por vez, sem parar
# cada linha: pasta|nome do personagem para reouvir   · a última linha é FIM · dá para acrescentar linhas com a fila rodando
D=$(cd "$(dirname "$0")" && pwd); Q=$(realpath "$1"); L=$(realpath "$2"); cd "$D/.."; n=1
while true; do X=$(sed -n "${n}p" "$Q"); if [ -z "$X" ]; then sleep 5; continue; fi; [ "$X" = FIM ] && break
IFS='|' read -r P N <<< "$X"; bash "$D/voz-nova.sh" "videos/$P" "$L/crivo-$P.txt" > /dev/null 2>&1
{ tail -2 "$L/crivo-$P.txt.palavras.log"; for w in $N; do python3 "$D/reouvir.py" "videos/$P" "$w" 2>&1 | grep cena; done; echo PRONTO; } >> "$L/crivo-$P.txt"; n=$((n+1)); done

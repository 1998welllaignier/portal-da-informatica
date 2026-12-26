#!/bin/bash
# antes-de-gravar.sh <pasta do vídeo>: tudo o que dá para reprovar SEM gravar (1 a 2 min, em vez de 20 min de gravação perdida)
# regras do cardápio · palavras marcadas · texto encostando (20 quadros por segundo) · erro na página · trecho parado · folha do vídeo inteiro
D=$(cd "$(dirname "$0")" && pwd); V=$(cd "$1" && pwd); H=$V/index.html; O=$(mktemp -d); mkdir -p "$V/out"
node "$D/../conferir_regras.mjs" "$V" > $O/regras 2>&1 & python3 "$D/palavras_marcadas.py" "$V" > $O/palavras 2>&1 & wait
( node "$D/fino.mjs" "$H" 0 .34 & node "$D/fino.mjs" "$H" .34 .67 & node "$D/fino.mjs" "$H" .67 1 & wait ) 2>&1 | grep -v MaxListeners > $O/fino
( node "$D/varre.mjs" "$H" & node "$D/congela.mjs" "$H" 0 .5 & node "$D/congela.mjs" "$H" .5 1 & wait ) 2>&1 | grep -v MaxListeners > $O/varre
T=$(node -e 'global.window=global;try{eval(require("fs").readFileSync(process.argv[1],"utf8"))}catch(e){};' "$V/palavras.js" 2>/dev/null; grep -oE '"dur": [0-9.]+' $O/varre | grep -oE '[0-9.]+' | head -1); T=${T:-240}
for a in 0 1 2; do node "$D/quadros.mjs" "$H" "$V/out/antes-$a.jpg" 5 $(python3 -c "d=$T;print(*[round(d*$a/3+.6+i*d/120,2) for i in range(40) if d*$a/3+.6+i*d/120<d])") & done; wait
grep -E "⛔|❌|⚠️|✅ regras" $O/regras; cat $O/palavras $O/fino $O/varre; echo "👀 olhe as 3 folhas: $V/out/antes-0.jpg, antes-1.jpg e antes-2.jpg"; rm -rf $O

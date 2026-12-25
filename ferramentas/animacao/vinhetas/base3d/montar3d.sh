#!/bin/bash
# junta o three.js com o código de cada vinheta 3D: bash montar3d.sh [portal3d mar3d ...]   (sem nome = todas as que têm src.js)
set -e
V=$(cd "$(dirname "$0")/.." && pwd); G="$V/../pecas3d/gerador"
[ -d "$G/node_modules/three" ] || (cd "$G" && npm install --no-audit --no-fund)
TODAS=$(cd "$V" && ls -d */src.js | xargs -n1 dirname)
for i in ${@:-$TODAS}; do NODE_PATH="$G/node_modules" "$G/node_modules/.bin/esbuild" "$V/$i/src.js" --bundle --format=iife --minify --outfile="$V/$i/vinheta.min.js" --log-level=warning; echo "ok $i"; done

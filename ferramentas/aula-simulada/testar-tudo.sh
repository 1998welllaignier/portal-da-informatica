#!/bin/bash
# 🧪 Roda TODOS os roteiros da aula simulada, um por um, e mostra no fim quem passou e quem falhou (26/11/2026).
# Regra combinada com o professor: nada vai para o ar sem passar aqui. Uso: bash ferramentas/aula-simulada/testar-tudo.sh
cd "$(dirname "$0")"
# 👯 08/12/2026: duas filas ao mesmo tempo, cada uma com o seu servidor: PORTA=8791 SO="roteiro-a.js roteiro-b.js" bash testar-tudo.sh
PORTA=${PORTA:-8790}; export SIM_URL="http://localhost:$PORTA"
pkill -f "servidor.js $PORTA" 2>/dev/null; (node servidor.js $PORTA > /tmp/srv-$PORTA.log 2>&1 &); sleep 2
ok=0; ruim=""
# 🕘 08/12/2026: estes roteiros abrem o ▶️ Iniciar a aula do 9º A; rodando no horário de aula de outra turma (seg a qui, 7h às 17h59), o painel
#    sugere a turma certa daquela hora e o teste falha sem o portal ter defeito. Nessas horas eles rodam com outro fuso (madrugada ou noite do mesmo dia).
h=$((10#$(date +%H))); FUSO=""; if [ $h -ge 7 ] && [ $h -le 14 ]; then FUSO="TZ=Etc/GMT+$((h-2))"; elif [ $h -ge 15 ] && [ $h -le 17 ]; then FUSO="TZ=Etc/GMT-2"; fi
for f in ${SO:-roteiro-*.js}; do
  timeout $( [ "$f" = roteiro-relogio.js ] && echo 420 || echo 240 ) env NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules} $( [ "$f" = roteiro-vinheta.js ] && echo VINHETA=1 ) $( case "$f" in roteiro-remarcar.js|roteiro-aula-avaliativa.js) echo $FUSO;; esac ) node -r ./relogio-testes.js "$f" > "/tmp/teste-$f.txt" 2>&1; s=$?
  falhou=0
  [ $s -ne 0 ] && falhou=1                                                   # o roteiro quebrou ou passou do tempo
  grep -qE "erros.*\[ *['\"]" "/tmp/teste-$f.txt" && falhou=1                # erro de JavaScript na página (lista de erros com texto)
  # conferência com "false": só dentro do bloco CONFERE (outros "false" do relatório podem ser o resultado esperado)
  awk '/CONFERE/{c=1} c&&/: false,?$/{f=1} c&&/^ *}/{c=0} END{exit !f}' "/tmp/teste-$f.txt" && falhou=1
  if [ $falhou -eq 1 ]; then ruim="$ruim $f"; echo "❌ $f (veja /tmp/teste-$f.txt)"; else ok=$((ok+1)); echo "✅ $f"; fi
done
pkill -f "servidor.js $PORTA" 2>/dev/null
echo; echo "Passaram: $ok"; [ -n "$ruim" ] && { echo "FALHARAM:$ruim"; exit 1; } || echo "Tudo certo ✅"

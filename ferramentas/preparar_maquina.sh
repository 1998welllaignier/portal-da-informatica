#!/usr/bin/env bash
# 🧰 PREPARAR A MÁQUINA — rode no começo de TODA conversa nova (cada conversa nova pode cair numa máquina nova).
#   bash ferramentas/preparar_maquina.sh            → instala o que falta e confere tudo
#   bash ferramentas/preparar_maquina.sh --conferir → só confere (não instala nada)
#
# POR QUE EXISTE (20/12/2026): a máquina antiga tinha a fonte Poppins instalada "por fora" (em
# /usr/share/fonts/truetype/google-fonts/) e isso não estava escrito em lugar nenhum. A primeira conversa numa
# máquina nova montou o vídeo 06 sem a Poppins: o navegador trocou de fonte, a legenda saiu com buracos entre as
# palavras e o nome do professor saiu da caixa do selo. REGRA: tudo o que um vídeo, desenho, relatório ou página
# precisa (fontes, programas, bibliotecas) fica DENTRO do repositório ou é instalado por ESTE script. Nada pode
# depender do que "já estava" numa máquina.
set -u
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"; SO_CONFERIR=0; [ "${1:-}" = "--conferir" ] && SO_CONFERIR=1
OK=0; RUIM=0; ok() { echo "✅ $1"; OK=$((OK+1)); }; ruim() { echo "❌ $1"; RUIM=$((RUIM+1)); }

# 1) FONTES — guardadas no repositório (licença OFL), instaladas no sistema para os scripts em Python e no Chrome
FONTES=( "$RAIZ"/ferramentas/animacao/fontes/*.ttf "$RAIZ"/ferramentas/video2d/fontes/*.ttf "$RAIZ"/ferramentas/painel-a4/fontes/*.ttf* )
if [ $SO_CONFERIR = 0 ]; then
  mkdir -p ~/.fonts /usr/share/fonts/truetype/google-fonts 2>/dev/null
  for f in "${FONTES[@]}"; do cp -f "$f" ~/.fonts/ 2>/dev/null; done
  # caminho fixo que alguns scripts antigos usam (ex.: video2d/vinhetas-etapa/desenho.py)
  for f in "$RAIZ"/ferramentas/animacao/fontes/Poppins-*.ttf; do cp -f "$f" /usr/share/fonts/truetype/google-fonts/ 2>/dev/null; done
  fc-cache -f >/dev/null 2>&1
fi
for nome in "Poppins:style=Black" "Poppins:style=ExtraBold" "Poppins:style=Bold" "Poppins:style=SemiBold" "VT323" "Press Start 2P" "Baloo 2" "Lilita One"; do
  fc-list "$nome" | grep -q . && ok "fonte $nome" || ruim "fonte $nome (está no repositório? rode sem --conferir)"; done

# 2) PYTHON — bibliotecas dos vídeos (voz, alinhamento, vinheta, desenhos)
if [ $SO_CONFERIR = 0 ]; then
  pip install -q --break-system-packages sherpa-onnx scipy pillow playwright reportlab >/dev/null 2>&1
  pip install -q --break-system-packages --no-deps num2words >/dev/null 2>&1; pip install -q --break-system-packages docopt >/dev/null 2>&1
fi
for m in sherpa_onnx scipy PIL playwright num2words reportlab numpy; do python3 -c "import $m" 2>/dev/null && ok "python: $m" || ruim "python: $m"; done

# 3) MODELO DE FALA (Whisper small, para o crivo e o alinhamento da voz) — vem do GitHub
W=/root/asr/sherpa-onnx-whisper-small
if [ ! -f "$W/small-encoder.int8.onnx" ] && [ $SO_CONFERIR = 0 ]; then
  mkdir -p /root/asr && (cd /root/asr && curl -sL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 && tar xjf w.tar.bz2 && rm w.tar.bz2); fi
[ -f "$W/small-encoder.int8.onnx" ] && ok "modelo de fala (Whisper small)" || ruim "modelo de fala (Whisper small)"

# 4) PROGRAMAS
for p in ffmpeg ffprobe node git; do command -v $p >/dev/null && ok "programa: $p" || ruim "programa: $p"; done
[ -x /usr/bin/google-chrome ] && ok "Chrome (/usr/bin/google-chrome)" || ruim "Chrome em /usr/bin/google-chrome (o renderizador dos vídeos usa esse caminho)"

# 5) PROVA REAL: o navegador desenha com a Poppins? (mede o nome do professor com a Poppins e com outra fonte)
if command -v node >/dev/null && node -e "require('playwright')" 2>/dev/null || NODE_PATH=$(npm root -g) node -e "require('playwright')" 2>/dev/null; then
  R=$(NODE_PATH=$(npm root -g) node -e "
    const { chromium } = require('playwright'); (async () => { const b = await chromium.launch(); const p = await b.newPage();
    await p.setContent('<canvas id=c></canvas>'); await p.evaluate(() => document.fonts.load('800 33px Poppins'));
    const r = await p.evaluate(() => { const g = document.getElementById('c').getContext('2d'); g.font = '800 33px Poppins, monospace'; const a = g.measureText('Prof. Welington Laignier').width; g.font = '800 33px monospace'; const m = g.measureText('Prof. Welington Laignier').width; return [Math.round(a), Math.round(m)]; });
    console.log(r.join(' ')); await b.close(); })();" 2>/dev/null)
  set -- $R; if [ -n "${1:-}" ] && [ "$1" != "$2" ] && [ "$1" -ge 400 ] && [ "$1" -le 420 ]; then ok "navegador desenha com a Poppins (nome do professor = $1 px; o certo é cerca de 409)"; else ruim "navegador NÃO está usando a Poppins (nome = ${1:-?} px; o certo é cerca de 409)"; fi
fi

echo "────────────────────────────────────────"
if [ $RUIM = 0 ]; then echo "✅ máquina pronta ($OK conferências)."; else echo "⛔ $RUIM problema(s). NÃO monte vídeo, desenho nem relatório antes de resolver."; exit 1; fi

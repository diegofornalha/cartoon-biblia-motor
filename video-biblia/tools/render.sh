#!/bin/sh
# tools/render.sh <cena> <audio.mp3> <saida.mp4>
#   <cena> = a pasta com index.html (ou o nome dela em exemplos/, cenas/ ou historias/).
#   Renderiza a página com o lemo-opuscar (LEMO_DIR; padrão ~/.local/share/meu-bot-video/fontes/lemo-opuscar), junta o áudio e deixa 0,8 s de respiro no fim.
#   Um render por vez na máquina: a trava fica em /tmp/render-videos-biblia.lock (RENDER_TRAVA muda o caminho); os outros esperam a vez.
#   RENDER_WORKERS (padrão 4) = quantas abas renderizam em paralelo.
set -e
M="$(cd "$(dirname "$0")/.." && pwd)"
[ $# -eq 3 ] || { echo "uso: tools/render.sh <cena> <audio.mp3> <saida.mp4>" >&2; exit 2; }
H="$1"; A="$2"; O="$3"
for c in "$1" "$M/exemplos/$1" "$M/cenas/$1" "$M/historias/$1" "$M/../exemplos/$1" "$M/../cenas/$1" "$M/../historias/$1"; do [ -f "$c/index.html" ] && { H="$(cd "$c" && pwd)"; break; }; done
[ -f "$H/index.html" ] || { echo "não achei index.html em \"$1\"" >&2; exit 2; }
[ -f "$A" ] || { echo "não achei o áudio \"$A\"" >&2; exit 2; }
L="${LEMO_DIR:-$HOME/.local/share/meu-bot-video/fontes/lemo-opuscar}"
[ -f "$L/core/render/video.mjs" ] || { echo "lemo-opuscar não encontrado em $L (defina LEMO_DIR ou rode o instalar.sh)" >&2; exit 2; }
for c in ffmpeg ffprobe node python3; do command -v $c >/dev/null || { echo "falta o programa: $c" >&2; exit 2; }; done
# o servidor do lemo serve só a pasta da cena: lib/ e vendor/ entram por links relativos
node -e "import('$M/tools/comum.mjs').then(m => m.garanteLinks(process.argv[1]))" "$H"
# trava: um render por vez na máquina (os outros esperam a vez)
TRAVA="${RENDER_TRAVA:-/tmp/render-videos-biblia.lock}"
while ! mkdir "$TRAVA" 2>/dev/null; do
  dono=$(cat "$TRAVA/pid" 2>/dev/null); if [ -n "$dono" ] && ! kill -0 "$dono" 2>/dev/null; then rm -rf "$TRAVA"; continue; fi
  sleep 5
done
echo $$ > "$TRAVA/pid"; trap 'rm -rf "$TRAVA"' EXIT INT TERM
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A")
(cd "$L" && node core/render/video.mjs "$H" --fps 30 --workers "${RENDER_WORKERS:-4}" --size 1080x1920 --out "$H/out/video.mp4" | tail -1)
mkdir -p "$(dirname "$O")"
# respiro final: 0,8 s de imagem parada e silêncio depois do fim do áudio (a última palavra nunca fica cortada)
FIM=$(python3 -c "print(round($DUR + 0.8, 3))")
ffmpeg -v error -y -i "$H/out/video.mp4" -i "$A" -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=1.5[v];[1:a]apad=pad_dur=1.0[a]" -map "[v]" -map "[a]" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -t "$FIM" -movflags +faststart "$O"
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 "$O"; echo "→ $O"

#!/bin/sh
# render.sh <historia> <audio.mp3> <saida.mp4>
set -e
M="$(cd "$(dirname "$0")" && pwd)"; H="$M/historias/$1"; A="$2"; O="$3"
L="$HOME/.local/share/meu-bot-video/fontes/lemo-opuscar"
# trava: um render por vez na máquina (os outros esperam a vez)
TRAVA=/tmp/render-videos-biblia.lock
while ! mkdir "$TRAVA" 2>/dev/null; do
  dono=$(cat "$TRAVA/pid" 2>/dev/null); if [ -n "$dono" ] && ! kill -0 "$dono" 2>/dev/null; then rm -rf "$TRAVA"; continue; fi
  sleep 5
done
echo $$ > "$TRAVA/pid"; trap 'rm -rf "$TRAVA"' EXIT INT TERM
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A")
(cd "$L" && node core/render/video.mjs "$H" --fps 30 --workers 4 --size 1080x1920 --out "$H/out/video.mp4" | tail -1)
mkdir -p "$(dirname "$O")"
# respiro final: 0,8 s de imagem parada e silêncio depois do fim do áudio (a última palavra nunca fica cortada)
FIM=$(python3 -c "print(round($DUR + 0.8, 3))")
ffmpeg -v error -y -i "$H/out/video.mp4" -i "$A" -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=1.5[v];[1:a]apad=pad_dur=1.0[a]" -map "[v]" -map "[a]" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -t "$FIM" -movflags +faststart "$O"
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 "$O"; echo "→ $O"

# sh historias/138-romanos14-senhor/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (5 colunas)  [saída só no scratchpad do v139]
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; case "$O" in /private/tmp/claude-503/*/scratchpad/v139/*) ;; *) echo "saida fora do scratchpad"; exit 1;; esac; rm -rf "$O"; mkdir -p "$O"
perl -e 'alarm 600; exec @ARGV' node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/138-romanos14-senhor "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/138-romanos14-senhor/partes/sheet.py "$O" "$O/folha.jpg" ${COLS:-6} 270

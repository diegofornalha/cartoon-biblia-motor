# sh historias/111-jesus-anda-aguas/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (5 colunas)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; mkdir -p $O   # (nunca apaga: use uma pasta nova a cada vez)
node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/111-jesus-anda-aguas "$@" --size 1080x1920 --out $O 2>&1 | grep -iv "ms$" | head -20
python3 historias/111-jesus-anda-aguas/partes/sheet.py $O $O/folha.jpg 6 270

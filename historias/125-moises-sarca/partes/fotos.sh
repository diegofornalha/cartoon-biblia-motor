# sh historias/125-moises-sarca/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (6 colunas)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; mkdir -p $O; rm -f $O/*.png $O/*.jpg
node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/125-moises-sarca "$@" --size 1080x1920 --out $O 2>&1 | grep -iv "ms$" | head -20
python3 historias/125-moises-sarca/partes/sheet.py $O $O/folha.jpg 6 270

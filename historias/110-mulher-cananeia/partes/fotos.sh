# sh historias/110-mulher-cananeia/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (5 colunas)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; rm -rf $O; mkdir -p $O
node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/110-mulher-cananeia "$@" --size 1080x1920 --out $O 2>&1 | grep -iv "ms$" | head -20
python3 historias/110-mulher-cananeia/partes/sheet.py $O $O/folha.jpg 6 270

# bash historias/114-mateus14-22-33/partes/lote.sh <saida_dir> : a AUDIT inteira em 4 faixas paralelas (faixa.sh), para iterar mais depressa que o audit.mjs
D=$(cd "$(dirname "$0")" && pwd); O=$1; mkdir -p $O
for r in "0 16.1" "16.1 32.6" "32.6 47.3" "47.3 63.92"; do set -- $r; sh $D/faixa.sh $1 $2 > $O/f_$1.txt 2>&1 & done; wait
cat $O/f_0.txt $O/f_16.1.txt $O/f_32.6.txt $O/f_47.3.txt

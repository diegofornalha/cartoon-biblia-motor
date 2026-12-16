# bash historias/111-jesus-anda-aguas/partes/lote.sh <saida_dir> : a AUDIT inteira em 4 faixas paralelas (faixa.sh), para iterar mais depressa que o audit.mjs
D=$(cd "$(dirname "$0")" && pwd); O=$1; mkdir -p $O
for r in "0 16.5" "16.5 32.5" "32.5 50.4" "50.4 67.84"; do set -- $r; sh $D/faixa.sh $1 $2 > $O/f_$1.txt 2>&1 & done; wait
cat $O/f_0.txt $O/f_16.5.txt $O/f_32.5.txt $O/f_50.4.txt

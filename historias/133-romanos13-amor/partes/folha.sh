# sh folha.sh <dir com t_*.jpg> <saida_prefixo> : folhas de 15 (5x3), ordem numérica
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v134   # [123] arquivos temporários no scratchpad (nunca em /tmp direto)
D=$1; O=$2; cd $D; ls t_*.jpg | sed 's/t_//;s/.jpg//' | sort -n | sed 's/^/t_/;s/$/.jpg/' > $S/_l_$$; split -l 15 $S/_l_$$ $S/_g_$$_; i=0
for g in $S/_g_$$_*; do i=$((i+1)); args=""; n=0; while read f; do args="$args -i $f"; n=$((n+1)); done < $g
 ffmpeg -v error -y $args -filter_complex "$(for k in $(seq 0 $((n-1))); do printf "[$k]scale=270:480[v$k];"; done)$(for k in $(seq 0 $((n-1))); do printf "[v$k]"; done)xstack=inputs=$n:layout=$(python3 -c "print('|'.join(f'{(k%5)*270}_{(k//5)*480}' for k in range($n)))"):fill=black" ${O}_$i.jpg; echo ${O}_$i.jpg; cat $g | tr '\n' ' '; echo; done; rm -f $S/_g_$$_* $S/_l_$$

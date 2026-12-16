# sh folha.sh <dir com t_*.jpg> <saida_prefixo> : folhas de 15 (5x3), ordem numérica
D=$1; O=$2; cd $D; ls t_*.jpg | sed 's/t_//;s/.jpg//' | sort -n | sed 's/^/t_/;s/$/.jpg/' > /tmp/_l_$$; split -l 15 /tmp/_l_$$ /tmp/_g_$$_; i=0
for g in /tmp/_g_$$_*; do i=$((i+1)); args=""; n=0; while read f; do args="$args -i $f"; n=$((n+1)); done < $g
 ffmpeg -v error -y $args -filter_complex "$(for k in $(seq 0 $((n-1))); do printf "[$k]scale=270:480[v$k];"; done)$(for k in $(seq 0 $((n-1))); do printf "[v$k]"; done)xstack=inputs=$n:layout=$(python3 -c "print('|'.join(f'{(k%5)*270}_{(k//5)*480}' for k in range($n)))"):fill=black" ${O}_$i.jpg; echo ${O}_$i.jpg; cat $g | tr '\n' ' '; echo; done; rm -f /tmp/_g_$$_* /tmp/_l_$$

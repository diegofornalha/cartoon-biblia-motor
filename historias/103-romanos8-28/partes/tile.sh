# tile.sh out.jpg imgs... : 5 colunas, cada uma 324x576, com o nome do quadro
O=$1; shift; args=""; f=""; i=0
for im in "$@"; do args="$args -i $im"; lab=$(basename $im .jpg); f="$f[$i:v]scale=324:576[v$i];"; i=$((i+1)); done
n=$i; while [ $((i % 5)) -ne 0 ]; do f="$f color=c=white:s=324x576:d=1[v$i];"; i=$((i+1)); done
cols=5; rows=$((i/5)); lay=""; for j in $(seq 0 $((i-1))); do x=$(( (j%cols)*324 )); y=$(( (j/cols)*576 )); lay="$lay${lay:+|}${x}_${y}"; done
ins=""; for j in $(seq 0 $((i-1))); do ins="$ins[v$j]"; done
ffmpeg -v error -y $args -filter_complex "$f${ins}xstack=inputs=$i:layout=$lay[o]" -map "[o]" -frames:v 1 -q:v 3 $O

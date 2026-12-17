#!/bin/zsh
# it.sh <de> <ate> <tempos> [passo]  — monta, faz a folha (partes/tmp/f.jpg) e audita o trecho (erros agrupados; partes/tmp/a.txt)
cd "/Users/meu-box/Desktop/vídeos/motor"
H=historias/109-multiplicacao-paes; T=$H/partes/tmp; mkdir -p $T
python3 $H/partes/montar.py >/dev/null || exit 1
[ -n "$3" ] && node tools/folha.mjs $H --tempos $3 --saida $T/f.jpg >/dev/null 2>&1
node tools/audit.mjs $H ${4:-0.033333333} --de $1 --ate $2 --tudo 2>&1 | grep -v "^\[page\]" > $T/a.txt
python3 - $T/a.txt <<'P'
import sys,re,collections
for line in open(sys.argv[1]):
    if line.strip().startswith('✗'):
        items=line.strip()[1:].split(' | ')
        c=collections.Counter(); first={}
        for it in items:
            m=re.match(r'\s*([\d.]+) (.*)',it)
            if not m: c[it.strip()[:150]]+=1; continue
            key=re.sub(r'-?\d+(\.\d+)?','#',m.group(2))[:140]
            c[key]+=1; first.setdefault(key,(m.group(1),m.group(2)[:160]))
        for k,n in c.most_common(): f=first.get(k,('',k)); print(f'   {n:4d}x  {f[0]} {f[1]}')
    elif not line.startswith('   '): print(line.rstrip()[:300])
P

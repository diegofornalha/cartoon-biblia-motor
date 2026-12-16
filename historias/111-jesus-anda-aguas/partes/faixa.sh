# sh historias/111-jesus-anda-aguas/partes/faixa.sh a b [passo]  → os erros da AUDIT de a a b, sem repetição (o tipo de erro + 1ª e última vez), para iterar plano a plano
cd /Users/meu-box/Desktop/vídeos/motor
node ferramentas/audit-teste.mjs historias/111-jesus-anda-aguas nada $1 $2 2>&1 | grep -v Canvas2D | python3 -c "
import sys,re
seen={}
for line in sys.stdin:
    if '✗' not in line: 
        if re.match(r'^\d\d',line): print(line.rstrip()[:90])
        continue
    for e in line.split('✗',1)[1].split(' | '):
        e=e.strip(); m=re.match(r'([\d.]+) (.*)',e)
        if not m: continue
        k=re.sub(r'-?\d+(\.\d+)?','#',m.group(2))[:110]
        if k not in seen: seen[k]=[m.group(1),m.group(2)[:200]]
for k,(t,e) in seen.items(): print('  ',t,e)
"

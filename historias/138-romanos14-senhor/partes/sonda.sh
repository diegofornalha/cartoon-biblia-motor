# sh partes/sonda.sh a b : AUDIT só de a a b (sem caso de teste): por plano, os TIPOS de erro distintos (sem o tempo) com a contagem e o 1º tempo
cd "/Users/meu-box/Desktop/vídeos/motor"; perl -e 'alarm 900; exec @ARGV' node ferramentas/audit-teste.mjs historias/138-romanos14-senhor nenhum $1 $2 2>&1 | python3 -c "
import sys,re,collections
for l in sys.stdin:
  l=l.rstrip()
  if '✗' not in l: print(l[:200]); continue
  c=collections.OrderedDict()
  for e in l.split('✗',1)[1].split(' | '):
    e=e.strip(); m=re.match(r'([\d.]+) (.*)',e); t,x=(m.group(1),m.group(2)) if m else ('',e); k=re.sub(r'[\d.]+','#',x)[:110]
    if k not in c: c[k]=[t,x,0]
    c[k][2]+=1
  for k,(t,x,n) in c.items(): print('   ✗',n,'x desde',t,':',x[:230])
"

# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 130_carta-de-sao-paulo-aos-romanos-13-8-10, 38,06 s)
#   [133] os tempos vêm de partes/tempos_133.json (o JSON original vinha deslocado até ~0,6 s em algumas palavras: refeito com whisper.cpp + silencedetect em partes/corrigir_tempos.py)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P=[(w['word'],w['start'],w['end']) for w in json.load(open(D+'tempos_133.json'))['timestamps']]
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [133 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187), dos tempos CONFERIDOS (partes/tempos_133.json)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F))

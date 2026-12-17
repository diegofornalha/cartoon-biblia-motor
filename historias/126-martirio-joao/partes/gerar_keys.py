# [125] python3 partes/gerar_keys.py → partes/keys.js (KEYS_I e FALA_W dos tempos CONFERIDOS partes/tempos_126.json; ver corrigir_tempos.py)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
d=json.load(open(D+'tempos_126.json'))['timestamps']
K=[];F=[]
for w in d:
  n=len(re.sub(r'[^\wÀ-ú]','',w['word']))
  a,b=round(w['start']+0.001,3),round(w['end']+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [126 · W13] KEYS_I montada dos tempos CONFERIDOS (partes/tempos_126.json: whisper.cpp + pausas; o JSON da narração 123_martirio-joao-batista errava até 4,5 s no começo: "joão encara" 5,59 → 10,10, "não te é" 6,78 → 11,64; o resto até 0,4 s) com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o); print(len(K),len(F))

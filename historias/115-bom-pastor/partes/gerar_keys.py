# python3 partes/gerar_keys.py → partes/keys.js (KEYS_I e FALA_W do JSON da narração 112_bom-pastor-ovelha-perdida)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
d=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/112_bom-pastor-ovelha-perdida_timestamps.json'))['timestamps']
K=[];F=[]
for w in d:
  n=len(re.sub(r'[^\wÀ-ú]','',w['word']))
  a,b=round(w['start']+0.001,3),round(w['end']+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [115 · W13] KEYS_I montada do JSON (112_bom-pastor-ovelha-perdida_timestamps.json) com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o); print(len(K),len(F))

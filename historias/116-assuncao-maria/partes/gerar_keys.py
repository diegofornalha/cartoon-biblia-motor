# python3 partes/gerar_keys.py → partes/keys.js (KEYS_I e FALA_W da narração 113_assuncao-de-maria)
# [116] os tempos do JSON (Whisper alinhado ao roteiro, ~74% casados, o resto interpolado) foram CONFERIDOS contra um 2º Whisper (whisper.cpp medium, palavra a palavra:
#   partes/whisper_medium.json) e o envelope do áudio (silêncios). Cada palavra entra na KEYS_I com a UNIÃO dos dois intervalos (min início, max fim): o filtro de piscada
#   cobre as duas estimativas. FALA_W (as palavras que precisam de chave) usa o mesmo intervalo da união.
import json,re,os,difflib
D=os.path.dirname(os.path.abspath(__file__))+'/'
d=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/113_assuncao-de-maria_timestamps.json'))['timestamps']
w=[s for s in json.load(open(D+'whisper_medium.json'))['transcription'] if s['text'].strip()]
norm=lambda s: re.sub(r'[^\wÀ-ú]','',s.lower()).replace('12','doze').replace('3','três')
A=[norm(x['word']) for x in d]; B=[norm(s['text']) for s in w]
m=difflib.SequenceMatcher(None,A,B,autojunk=False); par={}
for a,b,n in m.get_matching_blocks():
  for i in range(n): par[a+i]=b+i
K=[];F=[];cas=0
for i,x in enumerate(d):
  n=len(re.sub(r'[^\wÀ-ú]','',x['word']))
  a,b=x['start'],x['end']
  if i in par: s=w[par[i]]; a=min(a,s['offsets']['from']/1000); b=max(b,s['offsets']['to']/1000); cas+=1
  a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [116 · W13] KEYS_I montada do JSON (113_assuncao-de-maria_timestamps.json) UNIDO ao 2º Whisper (partes/whisper_medium.json): TODAS as palavras de 2+ letras (sem buraco: a última também é chave, regra 187)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o); print(len(K),len(F),'casadas',cas)

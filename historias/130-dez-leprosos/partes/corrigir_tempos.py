# [130] tempos CONFERIDOS: o JSON 127_cura-dez-leprosos_timestamps.json (alinhado automaticamente, pode estar deslocado) vs whisper.cpp (ggml-medium, -l pt -ml 1:
#   partes/whisper_medium.json, os pedaços de palavra juntados pelo espaço inicial) + as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt).
#   O whisper ouviu "pros" como "para os" (junta os dois); "tá" como "está" e "pra" como "para" (mesma palavra falada). Cada palavra começa no fim da pausa anterior
#   e termina no início da seguinte.   python3 partes/corrigir_tempos.py  → partes/tempos_130.json
import json,re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/127_cura-dez-leprosos_timestamps.json'))
J=J['timestamps'] if isinstance(J,dict) else J
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]
novo=True   # o token ' "' (aspas soltas) abre palavra nova: o pedaço seguinte começa sem espaço
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not n(tx):
    if tx.strip() in ('"','“'): novo=True
    continue
  if tx.startswith(' ') or not W or novo: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
  novo=False
X=[]
for w in W:
  if X and n(X[-1][0])=='para' and n(w[0])=='os': X[-1][0]='pros'; X[-1][2]=w[2]
  else: X.append(w)
W=X
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
Jw=[j for j in J if n(j['word'])]
assert len(W)==len(Jw),(len(W),len(Jw))
out=[]
for j,(tx,a,b) in zip(Jw,W):
  nj,nw=n(j['word']),n(tx)
  assert nj[:2]==nw[:2] or (nj,nw) in [('ta','esta'),('pra','para')],(j['word'],tx)
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1
    if a<s0<b and s1>b-0.08: b=s0
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start']})
json.dump({'timestamps':out},open(D+'tempos_130.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')
print(); print('maior diferença JSON × conferido:',max(abs(o['start']-o['json']) for o in out))

# [125] tempos CONFERIDOS: o JSON 122_vocacao-de-moises_timestamps.json (~75% Whisper, resto interpolado) vs whisper.cpp (ggml-medium, -l pt -ml 1: partes/whisper_medium.json,
#   os pedaços de palavra juntados pelo espaço inicial) + as pausas do silencedetect (−35 dB, 0,12 s: partes/silencios.txt). Alinhamento por difflib (o whisper ouviu
#   "eu sou o que enviou" no lugar de "EU SOU te enviou": "te" fica entre os vizinhos). Cada palavra começa no fim da pausa anterior e termina no início da seguinte.
#   python3 partes/corrigir_tempos.py  → partes/tempos_125.json
import json,re,os,unicodedata,difflib
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/122_vocacao-de-moises_timestamps.json'))['timestamps']
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
W=[]; novo=True   # (um pedaço só de pontuação com espaço, como ' "', abre a palavra seguinte: senão ela grudava na anterior)
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a,b=s['offsets']['from']/1000,s['offsets']['to']/1000
  if not n(tx): novo=novo or tx.startswith(' '); continue
  if tx.startswith(' ') or novo or not W: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
  novo=False
J=[j for j in J if n(j['word'])]
AL={'horebe':'oreb','isaque':'isaac','arao':'arao'}
A=[AL.get(n(j['word']),n(j['word'])) for j in J]; B=[n(w[0]) for w in W]
sm=difflib.SequenceMatcher(None,A,B,autojunk=False); mp={}
for tag,i1,i2,j1,j2 in sm.get_opcodes():
  if tag=='equal' or (tag=='replace' and i2-i1==j2-j1):
    for k in range(i2-i1): mp[i1+k]=j1+k
sil=[tuple(map(float,l.split())) for l in open(D+'silencios.txt') if l.strip()]
out=[]
for i,j in enumerate(J):
  if i in mp: tx,a,b=W[mp[i]]
  else:   # sem par no whisper: entre o fim do anterior e o começo do seguinte casados
    p=max([k for k in mp if k<i],default=None); q=min([k for k in mp if k>i],default=None)
    a=W[mp[p]][2] if p is not None else 0; b=W[mp[q]][1] if q is not None else a+0.3; tx='?'
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1
    if a<s0<b and s1>b-0.08: b=s0
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start'],'w':tx})
json.dump({'timestamps':out},open(D+'tempos_125.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f}{'' if n(o['w'])==n(o['word']) else ' w:'+o['w']})",end=' ')
print(); print('sem par:',[J[i]['word'] for i in range(len(J)) if i not in mp])

# [119] tempos CONFERIDOS: o JSON 116_mt-15-21-28_timestamps.json (~75% Whisper, resto interpolado) adiantava até 0,4 s ("ela vê" 6,85 → 7,26) e
#   juntava "e corta o ar" num ponto só (29,98). Refeito com whisper.cpp (ggml-medium, -ml 1) + as pausas do silencedetect (−35 dB, 0,12 s):
#   cada palavra começa no fim da pausa anterior e termina no início da seguinte.  python3 partes/corrigir_tempos.py <whisper.json> <silencios.txt>
import json,re,sys,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/116_mt-15-21-28_timestamps.json'))['timestamps']
W=[]
for s in json.load(open(sys.argv[1]))['transcription']:
  tx=s['text'].strip()
  if tx: W.append([tx,s['offsets']['from']/1000,s['offsets']['to']/1000])
sil=[tuple(map(float,l.split())) for l in open(sys.argv[2]) if l.strip()]
n=lambda w: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
assert len(W)==len(J),(len(W),len(J))
out=[]
for j,(tx,a,b) in zip(J,W):
  assert n(j['word'])[:3]==n(tx)[:3],(j['word'],tx)
  for s0,s1 in sil:
    if a<s1<b and s0<a+0.1: a=s1            # começa depois da pausa
    if a<s0<b and s1>b-0.08: b=s0            # termina antes da pausa
  if n(j['word'])=='ele' and 32.9<a<33.0: b=33.22   # [conferido] "ele:" acaba na pausa 33,22–33,47
  if n(j['word'])=='nao' and 33.7<a<33.8: a=33.47   # "não é certo" começa no fim dessa pausa
  if n(j['word'])=='fica' and 14.1<a<14.3: a,b=14.62,14.7   # "do nada… fica": a pausa 14,31–14,62 vem ANTES de "fica"
  if n(j['word'])=='em' and 14.6<a<14.65: a,b=14.7,14.78
  if n(j['word'])=='silencio' and 14.6<a<14.75: a=14.78
  out.append({'word':j['word'],'start':round(a,3),'end':round(max(b,a+0.03),3),'json':j['start']})
json.dump({'timestamps':out},open(D+'tempos_119.json','w'),ensure_ascii=False,indent=0)
for o in out: print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{o['json']:.2f})",end=' ')

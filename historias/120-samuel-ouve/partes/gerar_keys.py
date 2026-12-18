# python3 partes/gerar_keys.py → partes/keys.js (KEYS_I e FALA_W da narração 117_jovem-samuel-ouve-deus) + partes/tempos_120.txt (a tabela conferida, para planejar)
# [120] os tempos do JSON (Whisper alinhado ao roteiro, ~75% casados, o resto interpolado) foram CONFERIDOS contra um 2º Whisper (whisper.cpp medium, -ml 1, palavra
#   a palavra: partes/whisper_medium.json, os pedaços de palavra emendados) e o envelope do áudio (silencedetect −35 dB / 0,12 s: partes/silencios.txt).
#   Cada palavra entra na KEYS_I com a UNIÃO dos dois intervalos (min início, max fim): o filtro de piscada cobre as duas estimativas. FALA_W usa o mesmo intervalo.
import json,re,os,difflib,unicodedata
D=os.path.dirname(os.path.abspath(__file__))+'/'
d=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/117_jovem-samuel-ouve-deus_timestamps.json'))['timestamps']
W=[]   # palavras do 2º Whisper: um pedaço que começa com espaço abre palavra nova
for s in json.load(open(D+'whisper_medium.json'))['transcription']:
  tx=s['text']; a=s['offsets']['from']/1000; b=s['offsets']['to']/1000
  if not tx.strip(): continue
  if re.fullmatch(r'\s*[^\wÀ-ú]+\s*',tx): continue
  if tx.startswith(' ') or not W: W.append([tx.strip(),a,b])
  else: W[-1][0]+=tx.strip(); W[-1][2]=b
norm=lambda s: re.sub(r'[^a-z]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
A=[norm(x['word']) for x in d]; B=[norm(x[0]) for x in W]
m=difflib.SequenceMatcher(None,A,B,autojunk=False); par={}
for a,b,n in m.get_matching_blocks():
  for i in range(n): par[a+i]=b+i
# palavras entre aspas ou com dois-pontos que o casamento não pegou: o intervalo do 2º Whisper / do envelope (RMS a cada 50 ms), conferido à mão
MAN={47:(13.98,14.44),48:(14.70,15.30),53:(16.23,16.56),54:(16.76,17.08),62:(18.90,19.23),63:(19.29,19.74),83:(25.47,25.74),84:(25.70,26.07),96:(29.06,29.73),97:(29.97,30.14),
 104:(31.79,32.38),105:(32.51,32.92),118:(36.86,37.50),119:(37.70,38.55),120:(39.02,39.75),123:(40.02,40.90),124:(40.96,41.30),184:(56.94,57.42),185:(57.41,58.25),206:(64.90,65.56),207:(65.76,66.01)}
K=[];F=[];cas=0;tab=[]
for i,x in enumerate(d):
  n=len(re.sub(r'[^\wÀ-ú]','',x['word']))
  a,b=x['start'],x['end']; wa=wb=None
  if i in par: wa,wb=W[par[i]][1],W[par[i]][2]; a=min(a,wa); b=max(b,wb); cas+=1
  if i in MAN: a=min(a,MAN[i][0]); b=max(b,MAN[i][1]); wa,wb=MAN[i]
  a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n]); tab.append(f"{x['word']:>14} json {x['start']:6.2f} whisper {('%6.2f'%wa) if wa is not None else '   -  '}  união {a:6.2f}–{b:6.2f}")
  if n>=2: K.append([a,b])
o='// [120 · W13] KEYS_I montada do JSON (117_jovem-samuel-ouve-deus_timestamps.json) UNIDO ao 2º Whisper (partes/whisper_medium.json): TODAS as palavras de 2+ letras (sem buraco: a última também é chave, regra 187)\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o); open(D+'tempos_120.txt','w').write('\n'.join(tab)+'\n'); print(len(K),len(F),'casadas',cas,'de',len(d))

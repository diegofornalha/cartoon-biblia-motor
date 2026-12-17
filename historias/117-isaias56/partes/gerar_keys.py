# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 114_is-56-1-6-7)
#   [117] a 1ª parte (0–12,4 s) veio ZERADA no JSON: os tempos dela foram medidos à mão no envelope de energia do próprio áudio (pausas: 0,88–1,01 · 2,97–3,18 ·
#   4,86–5,00 · 5,62–5,77 · 6,38–6,74 · 7,73–8,00 · 10,23–10,37 · 12,06–12,38) e conferidos com o Whisper medium; a 2ª parte (≥ 12,38) vem do JSON (alinhado ao roteiro,
#   conferido nas pausas 18,20–18,55 · 18,88–19,18 · 19,72–19,98 · 20,95–21,16 · 24,66–24,94 · 27,46–27,72 · 33,36–33,63 · 37,89–38,54 · 42,87–43,18 · 45,40–45,73)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P1=[('o',0.06,0.12),('senhor',0.14,0.38),('tá',0.44,0.52),('ali,',0.56,0.88),('olhando',1.00,1.36),('o',1.46,1.50),('povo',1.50,1.94),('e',1.96,2.00),('a',2.02,2.06),
 ('vida',2.06,2.30),('tá',2.34,2.42),('seguindo,',2.46,2.96),('mas',3.18,3.30),('ele',3.32,3.46),('já',3.50,3.64),('vem',3.68,3.86),('com',3.88,3.97),('aquele',4.04,4.20),
 ('clima',4.26,4.56),('de',4.58,4.84),('“atenção,',5.00,5.60),('vai',5.76,5.86),('virar”.',5.88,6.36),('ele',6.74,6.90),('chega',6.92,7.24),('e',7.26,7.32),('manda:',7.34,7.72),
 ('“guardem',8.00,8.30),('o',8.32,8.38),('direito',8.40,8.80),('e',8.86,8.94),('pratiquem',9.00,9.34),('a',9.40,9.44),('justiça,',9.46,10.22),('porque',10.36,10.50),
 ('minha',10.52,10.80),('salvação',10.84,11.40),('tá',11.42,11.50),('pra',11.54,11.64),('chegar”.',11.66,12.06),('e',12.38,12.44)]
d=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/114_is-56-1-6-7_timestamps.json'))['timestamps']
P2=[(w['word'],w['start'],w['end']) for w in d if w['start']>=12.44]
P=P1+P2
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [117 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187). 1ª parte medida no áudio (o JSON veio zerado), 2ª do JSON\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F),len(P1),len(P2))

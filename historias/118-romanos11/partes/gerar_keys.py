# python3 partes/gerar_keys.py → partes/keys.js e partes/palavras.json (KEYS_I e FALA_W da narração 115_rom-11-13-15-29-32, 54,06 s)
#   [118] o JSON veio ~75% casado: de 0 a 12,0 s ele está ADIANTADO (até 0,9 s: "cabeça" 5,69 no JSON, 6,28 no áudio). Essa parte vem do faster-whisper small
#   (palavra a palavra) conferido nas pausas do envelope (silencedetect −35 dB: 1,06–1,22 · 2,61–2,78 · 6,82–7,12 · 8,75–9,02 · 10,41–10,69); de 12,0 s em diante
#   o JSON e o Whisper batem (±0,05 s) e ficam os do JSON (pausas 15,45–15,71 · 17,82–18,11 · 20,85–21,03 · 22,48–22,78 · 24,53–24,79 · 26,34–26,64 · 32,31–32,52 ·
#   38,23–38,93 · 40,64–40,93 · 43,97–44,36 · 49,01–49,17 · 51,76–52,03)
import json,re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
P1=[('paulo',0.00,0.20),('tá',0.20,0.40),('ali',0.40,0.54),('na',0.54,0.64),('dele,',0.64,0.96),('apóstolo',1.24,1.76),('dos',1.76,1.98),('gentios,',1.98,2.44),
 ('fazendo',2.78,2.98),('o',2.98,3.14),('corre',3.14,3.34),('do',3.34,3.46),('ministério',3.46,4.04),('e',4.04,4.22),('honrando',4.22,4.66),('isso,',4.66,4.98),
 ('sem',5.20,5.34),('largar',5.34,5.64),('o',5.64,5.78),('povo',5.78,5.94),('dele',5.94,6.16),('da',6.16,6.28),('cabeça.',6.28,6.72),
 ('aí',7.12,7.22),('ele',7.22,7.36),('chega',7.36,7.58),('pros',7.58,7.78),('gentios',7.78,8.22),('e',8.22,8.38),('manda:',8.38,8.72),
 ('"tô',9.02,9.08),('falando',9.08,9.32),('com',9.32,9.50),('vocês',9.50,9.86),('mesmo;',9.86,10.28),('eu',10.69,10.74),('faço',10.74,10.92),('isso',10.92,11.18),
 ('com',11.18,11.36),('gosto,',11.36,11.74)]
d=json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/115_rom-11-13-15-29-32_timestamps.json'))['timestamps']
P2=[(w['word'],w['start'],w['end']) for w in d if w['start']>=11.99]
P=P1+P2
K=[];F=[]
for w,a,b in P:
  n=len(re.sub(r'[^\wÀ-ú]','',w)); a,b=round(a+0.001,3),round(b+0.001,3)
  F.append([a,b,n])
  if n>=2: K.append([a,b])
o='// [118 · W13] KEYS_I com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187). 0–12 s do Whisper (o JSON veio adiantado), o resto do JSON\n'
o+='const KEYS_I = '+json.dumps(K,separators=(',',':'))+';\n'
o+='const FALA_W = '+json.dumps(F,separators=(',',':'))+';\n'
open(D+'keys.js','w').write(o)
json.dump([[w,a,b] for w,a,b in P],open(D+'palavras.json','w'),ensure_ascii=False)
print(len(K),len(F),len(P1),len(P2), P2[0])

# [128] tempos CONFERIDOS: JSON 125_..._timestamps.json (alinhado automaticamente) refeito com whisper.cpp (ggml-medium, -ml 1, partes/whisper_medium.json) + silencedetect (−35 dB, 0,12 s, partes/silencios.txt). python3 partes/corrigir_tempos.py → partes/tempos_128.json
# [128] tempos CONFERIDOS: JSON 125_..._timestamps.json (alinhado automaticamente) refeito com whisper.cpp (ggml-medium, -ml 1, partes/whisper_medium.json) + silencedetect (−35 dB, 0,12 s, partes/silencios.txt). python3 partes/corrigir_tempos.py → partes/tempos_128.json
# [128] tempos CONFERIDOS: JSON 125_..._timestamps.json (alinhado automaticamente) refeito com whisper.cpp (ggml-medium, -ml 1, partes/whisper_medium.json) + silencedetect (−35 dB, 0,12 s, partes/silencios.txt). python3 partes/corrigir_tempos.py → partes/tempos_128.json
# [128] tempos CONFERIDOS: JSON 125_..._timestamps.json (alinhado automaticamente) refeito com whisper.cpp (ggml-medium, -ml 1, partes/whisper_medium.json) + silencedetect (−35 dB, 0,12 s, partes/silencios.txt). python3 partes/corrigir_tempos.py → partes/tempos_128.json
#   python3 partes/corrigir_tempos.py  → partes/tempos_128.json
import json, re, os, unicodedata, difflib
D = os.path.dirname(os.path.abspath(__file__)) + '/'
J = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/125_carta-de-sao-paulo-aos-romanos-12-1-2_timestamps.json'))['timestamps']
n = lambda w: re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
W = []; nova = True
for s in json.load(open(D + 'whisper_medium.json'))['transcription']:
  tx = s['text']; a, b = s['offsets']['from'] / 1000, s['offsets']['to'] / 1000
  if not n(tx):
    if tx.startswith(' '): nova = True
    continue
  if tx.startswith(' ') or nova or not W: W.append([n(tx), a, b])
  else: W[-1][0] += n(tx); W[-1][2] = b
  nova = False
sil = [tuple(map(float, l.split())) for l in open(D + 'silencios.txt') if l.strip()]
jw = [n(j['word']) for j in J]; ww = [w[0] for w in W]
sm = difflib.SequenceMatcher(None, jw, ww, autojunk=False)
par = {}
for bl in sm.get_matching_blocks():
  for i in range(bl.size): par[bl.a + i] = bl.b + i
# casamentos à mão onde o Whisper partiu ou trocou a palavra
for i, j in enumerate(jw):
  if i in par: continue
  # procura a palavra do Whisper mais próxima que começa igual (3 letras), entre os vizinhos casados
  lo = max([par[k] for k in par if k < i], default=-1); hi = min([par[k] for k in par if k > i], default=len(W))
  cand = [q for q in range(lo + 1, hi) if W[q][0][:3] == j[:3]]
  if cand: par[i] = cand[0]
out = []
for i, j in enumerate(J):
  if i in par: _, a, b = W[par[i]]
  else: a = b = None
  out.append([j['word'], a, b])
# buracos (sem par): entre o fim do anterior e o começo do seguinte, repartido
for i, o in enumerate(out):
  if o[1] is None:
    k0 = i; k1 = i
    while k1 < len(out) and out[k1][1] is None: k1 += 1
    a = out[k0 - 1][2] if k0 > 0 else 0; b = out[k1][1] if k1 < len(out) else a + 0.3
    m = k1 - k0
    for q in range(m): out[k0 + q][1] = a + (b - a) * q / m; out[k0 + q][2] = a + (b - a) * (q + 1) / m
    print('INTERPOLADA:', [out[k0 + q][0] for q in range(m)])
res = []
for w, a, b in out:
  for s0, s1 in sil:
    if a < s1 < b and s0 < a + 0.1: a = s1            # começa depois da pausa
    if a < s0 < b and s1 > b - 0.08: b = s0           # termina antes da pausa
  res.append({'word': w, 'start': round(a, 3), 'end': round(max(b, a + 0.03), 3)})
json.dump({'timestamps': res}, open(D + 'tempos_128.json', 'w'), ensure_ascii=False, indent=0)
for o, j in zip(res, J): print(f"{o['word']}@{o['start']:.2f}-{o['end']:.2f}(j{j['start']:.2f})", end=' ')
print()

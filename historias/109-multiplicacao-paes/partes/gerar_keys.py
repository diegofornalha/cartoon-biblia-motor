# gera keys.js (KEYS_I e FALA_W) do JSON de tempos da narração (regras 66/108/172/187)
import json, re
ts = json.load(open('/Users/meu-box/Desktop/vídeos/audio/batepapo/106_mateus-14-13-21_timestamps.json'))['timestamps']
K, F = [], []
for w in ts:
    n = len(re.sub(r'[^a-zA-ZÀ-ÿ]', '', w['word'])); a, b = round(w['start'], 2), round(w['end'], 2)
    F.append(f'[{a},{b},{n}]')
    if n >= 2: K.append(f'[{a},{b}]')
open('keys.js', 'w').write('// [109] palavras-chave montadas do JSON (gerar_keys.py): KEYS_I = TODAS as palavras de 2+ letras; FALA_W = todas as palavras [início, fim, letras]\n'
  f'const KEYS_I = [{",".join(K)}];\nconst FALA_W = [{",".join(F)}];\n')
print(len(K), len(F))

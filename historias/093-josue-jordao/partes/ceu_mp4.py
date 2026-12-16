# céu medido SÓ nos pixels de céu do MP4, em faixas de 5%: max−min RGB ≥ 25 quando lum < 230
import json, subprocess, sys
V, M = sys.argv[1], json.load(open(sys.argv[2])); w, h = 108, 192
raw = subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
fs = w*h*3; n = len(raw)//fs; ruins = []; amostras = 0; pior = (999, None)
for ts, bits in M.items():
    f = round(float(ts)*30)
    if f >= n: continue
    o = f*fs
    for b in range(20):
        px = [(raw[o+3*(y*w+x)], raw[o+3*(y*w+x)+1], raw[o+3*(y*w+x)+2]) for y in range(b*h//20, (b+1)*h//20) for x in range(w) if bits[y*w+x] == '1']
        if len(px) < 30: continue
        r = sum(p[0] for p in px)/len(px); g = sum(p[1] for p in px)/len(px); bb = sum(p[2] for p in px)/len(px)
        mm = max(r,g,bb)-min(r,g,bb); lum = .299*r+.587*g+.114*bb; amostras += 1
        if lum < 230 and mm < pior[0]: pior = (mm, (ts, b*5, round(lum)))
        if mm < 25 and lum < 230: ruins.append((ts, b*5, round(mm), round(lum)))
print('faixas de céu medidas:', amostras, '| cinzas:', len(ruins), '| menor max−min:', round(pior[0]), pior[1]); print(ruins[:10])

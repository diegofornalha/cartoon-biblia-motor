# monta historias/125-moises-sarca/main.js a partir do main.js APROVADO da 115-bom-pastor (partes/base115.js, cópia fiel, com todas as trocas da 115 já aplicadas)
#   + as partes [125] (p_*125.js); o FOGO (chamaCv) e a rocha (rochaTx) de 112-elias-brisa ficam em p_lugares125.js (copiados sem mudar o desenho)
#   (o mesmo esquema da 116/120: base115 + partes; as pastas de origem não são tocadas)
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base115.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(1, '// 115 · Lucas 15'), (15, 'import * as THREE'), (16, "import { drawRobed, INK, desenhaSaco }"), (18, 'const W = 1080, H = 1920, DUR = 53.44'), (627, 'const HD = '),
       (1138, 'const CITA = ['), (1152, '];'), (1783, 'Object.assign(AMB, {'), (1788, '});'), (1789, '// [115 · W13] KEYS_I'), (1791, 'const FALA_W'), (1794, 'const KEYS = '),
       (1795, 'const CORTES'), (1798, 'const DIR = '), (2237, 'function render(t) {'), (2288, '  const parab = '), (2289, '  if (t < 2.38) {'), (2531, '  }'),
       (2532, '  if (MOLDURA.visible) moldura(true);'), (2653, '  auditoria115(res, vis);'), (2687, 'const ALIANCA'), (2695, '    if (divina && (!ALIANCA'),
       (3103, 'const _virAnt'), (3105, "if (TESTE === 'keysBuraco')"), (3110, 'function testeQuebra(T, t) {'), (3287, '}'), (3288, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head125.js'); o += L(15, 17)
o += ["const W = 1080, H = 1920, DUR = 76.64;   // áudio (75,84) + respiro de 0,8 s do render.sh"]
o += L(19, 627)
o += P('p_elenco125.js')
o += L(628, 1137)
o += ["// [125 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_125.json)",
      "const CITA = [",
      "  [0.07, 0.49, ['moises']],       // \"moisés\"",
      "  [2.93, 3.28, ['jetro']],        // \"jetro\"",
      "  [5.96, 6.29, ['moises']],       // \"ele chega\"",
      "  [10.81, 11.02, ['moises']],     // \"ele fica\"",
      "  [16.35, 17.67, ['moises']],     // \"moisés! moisés!\"",
      "  [18.16, 18.20, ['moises']],     // \"ele:\"",
      "  [27.41, 27.79, ['moises']],     // \"moisés cobre\"",
      "  [40.68, 40.92, ['moises']],     // \"moisés,\"",
      "  [49.09, 49.39, ['moises']],     // \"moisés pergunta\"",
      "  [56.03, 56.39, ['moises']],     // \"moisés tenta\"",
      "  [61.57, 61.86, ['moises']],     // \"(na mão) dele\"",
      "  [64.69, 64.85, ['moises']],     // \"ele pede\"",
      "  [67.44, 67.68, ['arao']],       // \"arão\"",
      "  [68.36, 68.62, ['moises']],     // \"por ele\"",
      "  [70.10, 70.67, ['moises']],     // \"moisés engole\"",
      "];"]
o += L(1153, 1788)
o += P('p_amb125.js')
o += P('keys.js')
o += ["// instantes de AÇÃO (a palma de Jetro, para, vira, o fogo pega, pera, anda, pulsos da voz, assusta, mão no peito, para, recua, sai das sandálias, cobre, ergue o rosto,",
      "//   baixa o braço, mão no peito, a luz chega, a palma, concorda, escapa, a palma, a mão sobe, a luz na mão, no cajado, concorda, pede, cresce, recua, Aarão, engole, aceita)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.95, 6.95, 7.2, 7.96, 8.4, 11.65, 12.3, 13.6, 14.81, 16.4, 18.5, 20.85, 21.0, 21.95, 22.65, 27.95, 33.3, 34.2, 36.6, 41.55,",
      "  44.8, 50.2, 54.65, 55.9, 56.9, 57.8, 60.35, 61.3, 61.4, 62.1, 63.5, 64.5, 66.5, 66.7, 67.5, 70.9, 71.75, 71.9];",
      "const CORTES = [0, 2.44, 4.05, 5.85, 7.50, 10.68, 13.80, 16.22, 17.85, 19.32, 22.08, 24.20,   /* [r2] sem 8,90 (o 05 e o 06 juntos), o corte 21,62 passa a 22,08 e sai o 22,75 (o 12); */ 27.10, /* [r4 · 1] sem 29,40 (o 15 e o 16 juntos) */ 30.85, 32.80, 33.85, 36.20, 37.45, 40.30, 43.15,",
      "  45.40, 48.45, 51.30, 53.30, 55.30, 57.30, 60.03, 62.62, 64.10, 66.18, 67.00, 69.00, 72.25, 74.55];"]
o += L(1796, 1797)
o += ["const DIR = { vai: 1 };   // [regra 104] Moisés chega ao Horeb andando para a DIREITA (04)"]
o += L(1799, 2236)
o += P('p_lugares125.js')
o += P('p_pos125.js')
o += L(2237, 2288)
o += P('p_render125.js')
o += L(2532, 2653)
o += ['  auditoria125(res, vis);']
o += L(2654, 2686)
o += ["// [125] LUZ DIVINA (o pool 'p': a luz quente atrás dos ombros e os sinais) só nos planos dela, depois do instante em que ela chega: \"contigo\" (23), \"te enviou\" (27),",
      "//   os SINAIS (30), \"ensinar\" (31) e o fim (37); fora deles = ERRO. (O FOGO da sarça são as chamas desenhadas e o brilho QUENTE 'q': conferidos na auditoria125)",
      "const LUZ_PLANOS = [['23', 44.5], ['27', 53.3], ['30', 60.55], ['31', 62.62], ['37', 74.55]];"]
o += L(2688, 2694)
o += ["    if (divina && !LUZ_PLANOS.some(([c, a]) => _cena.startsWith(c) && _t >= a)) res.caixas.push('LUZ DIVINA fora dos planos da luz (LUZ_PLANOS: só depois do instante de cada um)'); }"]
o += L(2696, 3102)
o += P('p_audit125.js')
o += L(3103, 3104)
o += P('p_teste125.js')
o += L(3288, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# [r2 · 6] o JUMP CUT também compara o OBJETO-CHAVE: a mesma peça dos dois lados do corte com tamanho e lugar quase iguais é jump cut (o 05 → 06 da sarça reprovado)
rep("  out.sonho = false; return out; }", "  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c && !c.atras) out.obj = { nome: _obj[0], alt: (c.y1 - c.y0) / 2, x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2 }; }   // [125 r2] o objeto-chave entra no corte\n  out.sonho = false; return out; }")
rep("function jumpCut(A, Bs) { const err = [];", "function jumpCut(A, Bs) { const err = [];\n  if (A.obj && Bs.obj && A.obj.nome === Bs.obj.nome) { const a = A.obj, b = Bs.obj, dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);   // [125 r2] o OBJETO-CHAVE no corte\n    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT do objeto-chave ${a.nome} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT do objeto-chave ${a.nome} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`); }")
# [r3] a pose guarda o rostoChao (a checagem do DISCO DA NUCA, regra 125, usa)
rep("perg: !!p.pergaminho });", "perg: !!p.pergaminho, rostoChao: !!p.rostoChao });")
# [120] o _obj desenhado (função) não tem caixa 3D (de 116)
# [125 · aviso do coordenador] a borda INTERNA da moldura MEDIDA no render (a linha preta vai de x 41 a 47 e de 1032 a 1038 em 1080; de y 72 a 84 e de 1835 a 1847
#   em 1920): o quadro útil começa em 48/1080 = 0,0444 (e 85/1920 = 0,0443). O 0,0257 herdado de 115 deixava o limite de 5% em ~3,3% na prática
rep("function MOLD_IN() { return MOLDURA.visible ? 0.0257 : 0; }", "function MOLD_IN() { return MOLDURA.visible ? 0.0444 : 0; }   // [125] medida no render: a linha preta interna termina em x 47 / 1032 (de 1080)")
rep("  if (_obj) for (const O of _obj[1]) {", "  if (_obj && typeof _obj[1] !== 'function') for (const O of _obj[1]) {")
# [125] (P1 · regra 59) a MOLDURA dourada é da VISÃO (o Egito, a terra boa, Aarão): aqui o rebanho é REAL (o de Jetro, no deserto), então a regra de 115 "ovelha só na
#   parábola" vira "a VISÃO só dentro da moldura": o povo da visão (_visaoEG) e Aarão (que ainda não está no Horeb) à vista = moldura obrigatória; fora da visão, sem moldura
rep("  const temParab = cards.pastor.m.visible || OVELHA_P.G.visible || REBANHO.some(a => a.G.visible);\n  if (temParab && !MOLDURA.visible) res.caixas.push('PARÁBOLA (pastor/ovelhas) fora da MOLDURA dourada (regra 59)');",
    "  const temParab = cards.pastor.m.visible || OVELHA_P.G.visible || cards.arao.m.visible || !!_visaoEG;   // [125] a VISÃO (o povo do Egito/da terra boa, Aarão) no lugar da parábola\n  if (temParab && !MOLDURA.visible) res.caixas.push('VISÃO (o povo do Egito, a terra boa, Aarão) fora da MOLDURA dourada (regra 59)');")
# [125] o quadro SEM BRILHO da AUDIT (_semBrilho) esconde também as CHAMAS da sarça: o contraste do fogo é medido em pixel, com − sem (S2)
rep("  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);", "  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); FOGO_S.visible = false; }")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

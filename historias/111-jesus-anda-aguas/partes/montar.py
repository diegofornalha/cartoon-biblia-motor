# monta historias/111-jesus-anda-aguas/main.js a partir do main.js aprovado da 107 (partes/base107.js, cópia fiel) + as partes [111]
#   python3 partes/montar.py   (rodar de qualquer lugar). As trocas genéricas de 110 (solas, regra 78 no corte, ARESTA até a orelha) entram com rep().
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base107.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(15, ''), (16, 'import * as THREE'), (584, '// ——— [107] ELENCO'), (612, 'const HD = '), (622, 'const arestaY0'), (887, 'const CITA = ['), (892, '];'),
       (1522, '// [107 · regras 15/99/111] TABELA'), (1526, '});'), (1527, '// [107 · W13] KEYS_I'), (1529, 'const FALA_W'), (1531, 'const KEYS = '), (1532, 'const CORTES'),
       (1533, 'const inicioPlano'), (1535, 'const DIR = '), (1683, '// ═════════ [107] posições'), (1786, 'const bocaCaminho2'), (1827, 'function render(t) {'),
       (1858, '  FONTE.visible = true;'), (1873, '  // efeitos presos'), (2131, '  }'), (2132, '  if (MOLDURA.visible) moldura(true);'),
       (2251, '  auditoria107(res, vis);'), (2402, '}'), (2403, 'const H_W'), (2404, "if (TESTE === 'keysBuraco')"), (2492, '}'), (2493, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head.js'); o += L(15, 583)
o += P('p_elenco.js')
o += L(613, 622)
o += P('p_lugares.js')
o += L(623, 886)
o += ["const CITA = [",
      "  [0.08, 0.40, ['jesus']],     // \"jesus tá vindo\"",
      "  [5.28, 5.44, ['jesus']],     // \"ele só quer\"",
      "  [8.16, 8.24, ['jesus']],     // \"ele insiste\"",
      "  [9.12, 9.44, ['pedro', 'd3', 'd4']],   // \"os discípulos\"",
      "  [19.41, 19.68, ['pedro', 'd3']],   // \"eles olham\"",
      "  [26.72, 26.96, ['jesus']],   // \"jesus chega perto\"",
      "  [33.72, 34.05, ['pedro']],   // \"pedro\"",
      "  [38.24, 38.91, ['jesus']],   // \"e jesus\"",
      "  [39.92, 40.16, ['pedro']],   // \"pedro sai\"",
      "  [43.71, 43.76, ['pedro']],   // \"ele repara\"",
      "  [49.48, 49.84, ['jesus']],   // \"jesus puxa\"",
      "  [50.24, 50.40, ['pedro']],   // \"puxa ele\"",
      "  [54.72, 55.04, ['jesus', 'pedro']],   // \"os dois\"",
      "];"]
o += L(893, 1521)
o += ["// [111 · regras 15/99/111/172] TABELA DE LUMINÂNCIA: a beira e o monte ao ENTARDECER (azul → azul-claro, sem laranja: nada de faixa cinza no céu) e o lago à NOITE",
      "//   (azul-escuro, nunca preto nem cinza; a luz do cartão quase igual nas duas: a cor do rosto não salta no corte 04 → 05, regra 194)",
      "Object.assign(AMB, {",
      "  tardeL: { top: '#3552a8', hor: '#a6b6e6', hs: '#ffe4cc', hg: '#5a5048', hi: 1.2, kc: '#ffd0a8', ki: 1.0, luz: '#f8eee6', fog: '#8a98c8', nuv: '#e0d8f0' },",
      "  tardeE: { top: '#2a4090', hor: '#7c90cc', hs: '#e8dcd8', hg: '#4a4450', hi: 1.1, kc: '#f0c8a8', ki: 0.92, luz: '#f8eee6', fog: '#6a78b0', nuv: '#b8b4d8' },   // o fim da tarde (04b): a ponte de brilho para a noite (regra 172: ≤ 30 no corte)",
      "  noite: { top: '#20368a', hor: '#5a80d0', hs: '#c4d4fa', hg: '#34405e', hi: 1.3, kc: '#dce2ff', ki: 1.0, luz: '#eceef8', fog: '#3a5498', nuv: '#6a7cb0' },",
      "});"]
o += P('keys.js')
o += ["// instantes de AÇÃO (sobe, ora, \"vão\", o barco sai, a noite, as ondas, olham, anda na água, o susto, o grito, chega, a palma, coragem, a virada, Pedro pede, venha,",
      "//   sai do barco, anda, repara, trava, afunda, grita/estende, puxa, pouca fé, solta, sobem, o vento para, o silêncio, ajoelham, verdadeiramente, Filho de Deus)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.0, 6.9, 8.5, 9.6, 10.6, 16.3, 19.84, 21.0, 23.9, 25.3, 27.1, 28.6, 29.1, 32.6, 35.6, 38.9, 40.2, 42.2, 43.9, 45.5, 46.5, 47.3, 49.9, 51.5, 52.7, 55.1, 57.7, 59.8, 61.9, 63.3, 64.0, 65.9];",
      "const CORTES = [0, 3.42, 5.96, 8.14, 9.0, 10.4, 11.68, 15.0, 18.0, 20.2, 22.22, 24.72, 26.70, 29.08, 31.70, 33.66, 38.10, 39.72, 43.50, 45.40, 46.92, 49.34, 51.40, 54.46, 56.24, 58.48, 61.46, 62.95, 64.40];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1 };   // [regra 104] (sem cortejo nesta história: a chave fica para a regra)"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; BARCO.visible = false; ONDA_F.visible = false; ONDA_1.visible = false; ESPUMA_C.visible = false; ONDAS.forEach(G => G.visible = false); VENTOS.forEach(m => m.visible = false); RESP.forEach(m => m.visible = false); JATO_A.forEach(m => m.visible = false); ANEIS.forEach(m => m.visible = false); _ai = 0;",
      "  for (const k in NO_BARCO) delete NO_BARCO[k]; Object.assign(NO_BARCO, NO_B0); _bc = { x: XN, z: ZN, hv: 0, pt: 0, rl: 0 };",
      "  _sobreAgua = []; _pegaPunho = null; _afunda = null; _segPunho = null; _ventoPara = null; _ajoelha = null; _medo = []; _fantasma = false; _ondaH = null; _pes = false; _passa = [];"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria111(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 29.09) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (\"coragem\" sem proteção)", '']
o += P('p_teste.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [de 110 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [de 110 · regra 78]")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [de 110 · regra 109] o contorno vai até a ponta da ORELHA (u 476) */")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 67.84;   // áudio (67,04) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = [];   // [111] nenhuma luz divina nesta história")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [111] o ajoelhar em 3/4 é conferido no V1 (auditoria111)")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [111] só para depurar"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

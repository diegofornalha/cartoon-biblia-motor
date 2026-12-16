# [v115] monta historias/114-mateus14-22-33/main.js (cópia da 111 aprovada no v112, replanificada para a narração 111_mateus-14-22-33)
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
      "  [0.08, 0.48, ['jesus']],     // \"jesus tá vindo\"",
      "  [8.52, 8.96, ['pedro', 'd3', 'd4']],   // \"os discípulos\"",
      "  [22.00, 22.16, ['pedro', 'd3']],   // \"eles veem\"",
      "  [22.40, 22.88, ['jesus']],   // \"veem jesus\"",
      "  [27.52, 27.76, ['jesus']],   // \"jesus já corta\"",
      "  [32.80, 33.12, ['pedro']],   // \"pedro vira\"",
      "  [37.20, 37.92, ['jesus']],   // \"e jesus\"",
      "  [38.88, 39.20, ['pedro']],   // \"pedro sai\"",
      "  [44.00, 44.08, ['pedro']],   // \"ele já vai afundando\"",
      "  [47.52, 47.84, ['jesus']],   // \"jesus estica\"",
      "  [49.60, 49.92, ['pedro']],   // \"segura ele\"",
      "  [53.64, 53.92, ['jesus', 'pedro']],   // \"eles sobem\"",
      "  [57.44, 57.84, ['jesus', 'pedro', 'd3', 'd4']],   // \"geral\"",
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
o += ["// [v115] instantes de AÇÃO (sobe, ORAR, MANDA, irem, o barco parte, a onda BATENDO, ninguém controla, VEEM, ANDANDO, o fantasma, CORTA, a palma, CORAGEM, VIRA, me chama,",
      "//   VEM, SAI, ANDAR, REPARA, o medo PEGA, AFUNDANDO, SALVA-ME, ESTICA, SEGURA, pouca fé, duvidou, SOBEM, PARA, geral, ajoelham, d4 ajoelha, verdadeiramente, Filho de Deus)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.4, 5.5, 8.2, 9.1, 10.0, 14.6, 17.6, 22.25, 23.4, 26.5, 28.2, 29.4, 30.4, 33.35, 35.5, 38.3, 39.3, 40.9, 41.7, 43.4, 44.9, 46.4, 48.2, 49.1, 51.4, 52.9, 54.1, 56.6, 57.6, 58.6, 59.5, 60.6, 62.2];",
      "const CORTES = [0, 2.20, 3.90, 5.32, 7.40, 8.48, 9.40, 10.85, 13.45, 16.10, 19.06, 20.98, 22.38, 24.68, 27.40, 30.02, 32.60, 37.12, 38.80, 41.32, 42.86, 45.64, 47.30, 51.10, 53.62, 55.30, 57.25, 58.30, 59.22, 60.08];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1 };   // [regra 104] (sem cortejo nesta história: a chave fica para a regra)"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; BARCO.visible = false; ONDA_F.visible = false; ONDA_1.visible = false; ESPUMA_C.visible = false; ONDAS.forEach(G => G.visible = false); VENTOS.forEach(m => m.visible = false); RESP.forEach(m => m.visible = false); JATO_A.forEach(m => m.visible = false); ANEIS.forEach(m => m.visible = false); _ai = 0;",
      "  for (const k in NO_BARCO) delete NO_BARCO[k]; Object.assign(NO_BARCO, NO_B0); _bc = { x: XN, z: ZN, hv: 0, pt: 0, rl: 0 };",
      "  _sobreAgua = []; _cestoPao = null; _pegaPunho = null; _afunda = null; _segPunho = null; _ventoPara = null; _ajoelha = null; _medo = []; _fantasma = false; _ondaH = null; _pes = false; _passa = [];"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria111(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 30.05) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (\"coragem\", 30,05, sem proteção)", '']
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
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 63.92;   // áudio 111_mateus-14-22-33 (63,12) + respiro de 0,8 s do render.sh")
rep("if (b.cot[1] < 470 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1;", "if (b.cot[1] < b.sh[1] + 41 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1;   /* [v115 rev 1 · regras 132/176] o cotovelo medido contra o OMBRO do desenho: o braço a ≥ 70° da vertical (cotovelo até 41 px abaixo do ombro) com o antebraço caído = T (o PEND do v115, cotovelo em v 474, escapava do limite fixo 470) */")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = [];   // [111] nenhuma luz divina nesta história")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [111] o ajoelhar em 3/4 é conferido no V1 (auditoria111)")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [111] só para depurar"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

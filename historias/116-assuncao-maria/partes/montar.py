# monta historias/116-assuncao-maria/main.js a partir do main.js APROVADO da 115-bom-pastor (partes/base115.js, cópia fiel, com todas as trocas da 115 já aplicadas)
#   + as partes [116] (p_*116.js) e o feixeDesce/luzAtras de 108-romanos8-35 (em p_lugares116.js)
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
       (3103, 'const _virAnt'), (3110, 'function testeQuebra(T, t) {')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head116.js'); o += L(15, 15)
o += ["import { drawRobed, INK, desenhaSaco, bebe } from './toon2.js';   // [116] + o bebê enrolado de 019/078 (o adereço que sobe na luz)"]
o += L(17, 17)
o += ["const W = 1080, H = 1920, DUR = 77.046;   // áudio (76,246) + respiro de 0,8 s do render.sh"]
o += L(19, 627)
o += P('p_elenco116.js')
o += L(628, 1137)
o += ["// [116 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos conferidos no áudio",
      "const CITA = [",
      "  [0.05, 0.40, ['maria']],          // \"maria\"",
      "  [6.12, 6.62, ['isabel']],         // \"ver isabel\"",
      "  [7.0, 7.3, ['maria']],            // \"ela entra\"",
      "  [9.4, 9.85, ['isabel']],          // \"isabel ouve\"",
      "  [12.45, 12.8, ['isabel']],        // \"e isabel fica\"",
      "  [15.72, 16.2, ['isabel']],        // \"isabel já manda\"",
      "  [17.8, 18.1, ['maria']],          // \"você\"",
      "  [21.45, 22.25, ['maria']],        // \"a mãe do meu Senhor\"",
      "  [28.16, 28.5, ['maria']],         // \"você que creu\"",
      "  [30.76, 31.1, ['maria']],         // \"maria\"",
      "  [41.1, 41.9, ['rico']],           // \"poderosos\"",
      "  [42.32, 42.95, ['pobre']],        // \"humildes\"",
      "  [43.34, 43.8, ['pobre']],         // \"famintos\"",
      "  [44.3, 44.6, ['rico']],           // \"rico\"",
      "  [46.8, 47.2, ['abraao']],         // \"abraão\"",
      "  [50.86, 51.2, ['mulher']],        // \"uma mulher\"",
      "  [64.0, 64.3, ['mulher']],         // \"a mulher\"",
      "  [68.33, 68.55, ['maria']],        // \"maria\"",
      "  [69.05, 69.45, ['isabel']],       // \"isabel\"",
      "];"]
o += L(1153, 1788)
o += P('p_amb116.js')
o += P('keys.js')
o += ["// instantes de AÇÃO (levanta, vai, entra, oi, ouve, salta, cheia, Espírito, você, fruto, mãe, mim, pulou, saudação/mãos, respira, alma, serva, louvor, derruba, levanta,",
      "//   enche, deixa, vazias, estrelas, céu, aparece, sol, lua, coroa, doze, dragão, esperando, some, nasce, arrebatado, foge, preparado, sustentada, três, volta, sabe)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.6, 3.05, 7.0, 8.25, 9.9, 11.45, 13.05, 13.6, 17.75, 18.6, 21.5, 22.75, 26.12, 28.1, 31.1, 32.8, 35.5, 37.0, 40.95, 41.98,",
      "  43.3, 43.95, 44.85, 46.2, 47.4, 49.35, 49.9, 51.95, 52.5, 53.6, 53.9, 56.9, 59.0, 60.4, 61.3, 61.95, 64.35, 66.05, 66.9, 69.55, 70.6, 73.1];",
      "const CORTES = [0, 3.95, 5.62, 6.82, 8.64, 10.86, 12.32, 15.62, 18.42, 20.42, 23.27, 27.42, 30.74, 34.42, 36.32, 40.47, 43.02, 45.62, 48.47, 49.57, 53.37, 56.66, 61.28,",
      "  63.92, 65.67, 68.32, 69.52, 72.07];"]
o += L(1796, 1797)
o += ["const DIR = { ida: 1, foge: -1, volta: -1 };   // [regra 104] Maria VAI para a DIREITA (01, 02a, 03) e VOLTA para a ESQUERDA (26); a mulher FOGE para a esquerda (23, 24)"]
o += L(1799, 2236)
o += P('p_lugares116.js')
o += P('p_pos116.js')
o += L(2237, 2288)
o += P('p_render116.js')
o += L(2532, 2653)
o += ['  auditoria116(res, vis);']
o += L(2654, 2686)
o += ["// [116] LUZ DIVINA só nos planos dela, depois do instante em que ela chega (o Espírito sobre Isabel, a alma que engrandece, as ações de Deus no Magnificat, o menino",
      "//   arrebatado, o lugar preparado, o fim); fora deles = ERRO",
      "const LUZ_PLANOS = [['06', 12.3], ['12', 33.0], ['15', 40.47], ['16', 42.7], ['22', 61.35], ['24', 65.85], ['27', 73.3]];"]
o += L(2688, 2694)
o += ["    if (divina && !LUZ_PLANOS.some(([c, a]) => _cena.startsWith(c) && _t >= a)) res.caixas.push('LUZ DIVINA fora dos planos da luz (LUZ_PLANOS: só depois do instante de cada um)'); }"]
o += L(2696, 3102)
o += P('p_audit116.js')
o += L(3103, 3104)
o += P('p_teste116.js')
o += L(3288, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# [116] o objeto DESENHADO no cartão (_obj = [nome, função], forma de 066 que a AUDIT já mede) não tem caixa 3D: a I11 (bordas) pula só esse caso (o cartão já é medido inteiro)
rep("drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx", "drawRobed(c.g, p, ELENCO[k]); _semSombra[k] = !!p.semSombra; _barriga[k] = !!p.barriga; c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx")
# [revisão v117 r3 · 1] a mão POUSADA NA BARRIGA de grávida (dentro do contorno desenhado da barriga, elipse (300, 660) 128 × 108, e acima de v 690) não é a 'virilha':
#   é o gesto de quem carrega o bebê. Abaixo de v 690 ou fora da barriga continua ERRO (?teste=virilhaBarriga)
rep("z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105),", "z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105 && !(_barriga[k] && v < 690 && ((u - 300) / 128) ** 2 + ((v - 660) / 108) ** 2 < 1)),")   # [revisão v117 · 2] a S11 sabe quem tem sombra de chão
# [revisão v117 r2 · 1] o cesto POUSADO no chão (o fundo a < 3 cm do chão, marcado no plano) não está "solto no ar"
rep("noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25;", "noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25 || (A.m.userData.chao && Math.abs(ptAdereco(A, A.wpx / 2, A.hpx - 10).y) < 0.03);")
rep("  if (_obj) for (const O of _obj[1]) {", "  if (_obj && typeof _obj[1] !== 'function') for (const O of _obj[1]) {")
# [116 · o feixeDesce de 108 com a exceção APROVADA de 108 (lá no plano 18)] as peças ALONGADAS do feixe (razão ≥ 1,6) ATRÁS de quem está no _foco não contam como
#   "luz sobre a cabeça": é a luz que desce por trás dela (regra 13). Aqui nos planos onde o feixe desce sobre alguém: 06 (Isabel cheia do Espírito) e 24 (o lugar preparado)
rep("    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);\n",
    "    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && (_cena.startsWith('06 ') || _cena.startsWith('15 ') || _cena.startsWith('16 ') || _cena.startsWith('24 ')) && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);\n    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);\n")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }",
    "      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }")
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

# monta historias/126-martirio-joao/main.js a partir do main.js APROVADO da 115-bom-pastor (partes/base115.js: cópia FIEL do main.js de 17/12 10:31, já com as
#   correções finais da 115: MOLD_IN medido 0,0445, ovelha e cajado pelo DESENHO; regra 190) + as partes [126] (p_*126.js), no esquema de 120/125 (base115 + partes;
#   as pastas de origem não são tocadas). Os cenários novos são COPIADOS de histórias aprovadas (100-ester, 084-jose-farao, 037-prisao-pedro, 092-rico-lazaro,
#   025-lazaro) em p_lugares126.js, sem mudar o desenho (regra 191).
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base115.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(1, '// 115 · Lucas 15'), (15, 'import * as THREE'), (16, "import { drawRobed, INK, desenhaSaco }"), (18, 'const W = 1080, H = 1920, DUR = 53.44'), (627, 'const HD = '),
       (1144, 'const CITA = ['), (1158, '];'), (1789, 'Object.assign(AMB, {'), (1794, '});'), (1795, '// [115 · W13] KEYS_I'), (1797, 'const FALA_W'), (1800, 'const KEYS = '),
       (1801, 'const CORTES'), (1804, 'const DIR = '), (2243, 'function render(t) {'), (2294, '  const parab = '), (2295, '  if (t < 2.38) {'), (2537, '  }'),
       (2538, '  if (MOLDURA.visible) moldura(true);'), (2659, '  auditoria115(res, vis);'), (2693, 'const ALIANCA'), (2701, '    if (divina && (!ALIANCA'),
       (3121, 'const _virAnt'), (3123, "if (TESTE === 'keysBuraco')"), (3128, 'function testeQuebra(T, t) {'), (3310, '}'), (3311, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head126.js'); o += L(15, 17)
o += ["const W = 1080, H = 1920, DUR = 70.86;   // áudio (70,06) + respiro de 0,8 s do render.sh"]
o += L(19, 627)
o += P('p_elenco126.js')
o += L(628, 1143)
o += ["// [126 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_126.json)",
      "const CITA = [",
      "  [0.05, 0.79, ['joao']],          // \"joão batista\"",
      "  [5.24, 5.70, ['herodes']],       // \"herodes (manda prender)\"",
      "  [7.20, 7.28, ['joao']],          // \"(acorrentar) ele\"",
      "  [7.90, 8.38, ['herodias']],      // \"herodias\"",
      "  [9.33, 9.75, ['herodes']],       // \"(tá com) herodes\"",
      "  [10.10, 11.19, ['joao', 'herodes']],   // \"joão encara herodes\"",
      "  [14.69, 15.14, ['herodias']],    // \"herodias (fica guardando rancor)\"",
      "  [18.63, 19.76, ['herodes', 'joao']],   // \"herodes teme joão\"",
      "  [24.72, 24.96, ['herodes']],     // \"(aniversário de) herodes\"",
      "  [27.00, 27.30, ['jovem']],       // \"(a) filha\"",
      "  [27.42, 27.96, ['herodias']],    // \"(de) herodias\"",
      "  [30.58, 31.03, ['herodes']],     // \"herodes (se empolga)\"",
      "  [32.22, 32.28, ['jovem']],       // \"(pra) ela\"",
      "  [37.24, 37.43, ['jovem']],       // \"ela (sai correndo)\"",
      "  [39.09, 39.15, ['herodias']],    // \"(pra) mãe\"",
      "  [40.20, 40.91, ['herodias']],    // \"herodias, (seca)\"",
      "  [43.26, 43.96, ['joao']],        // \"joão batista\" (João na cela)",
      "  [44.48, 44.67, ['jovem']],       // \"ela (volta)\"",
      "  [49.50, 49.90, ['herodes']],     // \"herodes (fica profundamente triste)\"",
      "  [55.11, 55.25, ['herodes']],     // \"ele (manda)\"",
      "  [55.72, 56.11, ['s1']],          // \"soldado\"",
      "  [59.92, 60.12, ['jovem']],       // \"jovem\"",
      "  [60.99, 61.64, ['herodias']],    // \"herodias\"",
      "  [62.36, 63.16, ['d1', 'd3']],    // \"os discípulos\"",
      "];"]
o += L(1159, 1788)
o += P('p_amb126.js')
o += P('keys.js')
o += ["// instantes de AÇÃO (o olhar para os soldados, a ordem, a corrente presa, o encarar, o \"não\", o rosto que baixa, o passo do soldado, a palma que protege, Herodes chega,",
      "//   a jovem entra, a dança, as mãos que se abrem, o \"tu\", a mão no peito, o braço aberto, o \"te dou\", a corrida, a pergunta, a reza, a volta, o choque, a tristeza,",
      "//   o olhar aos convidados, a ordem, o soldado sai, o corredor, a cela vazia, o rosto que vira, os discípulos, o túmulo)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [4.15, 5.8, 7.15, 10.4, 11.8, 17.95, 19.6, 20.2, 23.8, 27.2, 28.6, 31.1, 32.0, 33.8, 35.75, 36.5, 37.6, 39.1, 43.5,",
      "  44.9, 48.0, 50.5, 51.8, 55.4, 56.1, 57.0, 58.0, 60.8, 62.5, 64.5];",
      "const CORTES = [0, 1.30, 3.30, 4.88, 6.48, 7.78, 10.00, 11.60, 14.45, 18.30, 20.66, 23.10, 25.00, 26.90, 28.35, 30.10, 31.70, 33.48, 35.25, 37.00, 38.15, 40.05, 43.20,",
      "  44.40, 45.95, 47.78, 51.35, 53.05, 54.95, 56.50, 57.72, 59.20, 60.15, 61.70, 63.65, 67.35];"]
o += L(1802, 1803)
o += ["const DIR = { vai: 1, corre: -1, volta: 1 };   // [regra 104] a jovem ENTRA e VOLTA para a DIREITA (Herodes) e CORRE para a ESQUERDA (a mãe); o soldado e os discípulos vão para a DIREITA (a cela)"]
o += L(1805, 2242)
o += P('p_lugares126.js')
o += P('p_pos126.js')
o += L(2243, 2294)
o += P('p_render126.js')
o += L(2538, 2659)
o += ['  auditoria126(res, vis);']
o += L(2660, 2692)
o += ["// [126] Deus NÃO aparece nesta história (nem como luz): a luz da cela é só a LUZ PRÁTICA da janela (malhas próprias, nunca os pools 'p'/'e', colunas ou orbes).",
      "//   Qualquer luz divina à vista = ERRO",
      "const ALIANCA = [];"]
o += L(2694, 2700)
o += ["    if (divina) res.caixas.push('LUZ DIVINA à vista (Deus não aparece nesta história: só a luz prática da janela da cela)'); }"]
o += L(2702, 3120)
o += P('p_audit126.js')
o += L(3121, 3122)
o += P('p_teste126.js')
o += L(3311, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# [120] o _obj desenhado (função) não tem caixa 3D (de 116)
rep("  if (_obj) for (const O of _obj[1]) {", "  if (_obj && typeof _obj[1] !== 'function') for (const O of _obj[1]) {")
# [126] o quadro SEM BRILHO da AUDIT (_semBrilho) esconde também a LUZ DA JANELA (o retângulo do chão e o feixe): o contraste dela é medido em pixel, com − sem (P9)
rep("  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);", "  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); LUZ_CHAO.visible = false; FEIXE_JAN.visible = false; }")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

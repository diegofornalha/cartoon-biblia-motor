# monta historias/120-samuel-ouve/main.js a partir do main.js APROVADO da 115-bom-pastor (partes/base115.js, cópia fiel, com todas as trocas da 115 já aplicadas)
#   + as partes [120] (p_*120.js); o feixe/luzAtras de 108-romanos8-35 e a porta com argola de 080-reis19 ficam em p_lugares120.js / p_pos120.js
#   (o mesmo esquema da 116-assuncao-maria: base115 + partes; as pastas de origem não são tocadas)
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
o += P('p_head120.js'); o += L(15, 17)
o += ["const W = 1080, H = 1920, DUR = 82.49;   // áudio (81,69) + respiro de 0,8 s do render.sh"]
o += L(19, 627)
o += P('p_elenco120.js')
o += L(628, 1137)
o += ["// [120 · regra 6 · revisão 1] quem a frase CITA (inteiro, o rosto livre), TODAS as citações — tempos conferidos no áudio (partes/tempos_120.txt). Quem está DEITADO",
      "//   ou SENTADO no catre 2D é conferido no DESENHO do catre (catreFig: a cabeça e o tronco dentro do quadro, a ≥ 5% das bordas; D1 em p_audit120.js)",
      "const CITA = [",
      "  [0.0, 0.40, ['samuel']],         // \"samuel\"",
      "  [0.73, 1.12, ['samuel']],        // \"menino\"",
      "  [2.23, 2.70, ['eli']],           // \"eli\"",
      "  [7.66, 7.88, ['eli']],           // \"eli tá deitado\" (no catre)",
      "  [9.64, 10.04, ['samuel']],       // \"samuel também deita\" (no catre)",
      "  [14.70, 15.30, ['samuel']],      // \"samuel!\" (o chamado; ele no catre)",
      "  [15.62, 15.85, ['samuel']],      // \"ele levanta\" (no catre)",
      "  [18.08, 18.70, ['eli']],         // \"corre pro eli e eli fica tipo\" (Eli no catre)",
      "  [23.48, 23.98, ['samuel']],      // \"samuel indo\"",
      "  [25.00, 25.74, ['eli']],         // \"e eli: pera\" (no catre, dos dois lados do corte)",
      "  [27.80, 28.07, ['eli']],         // \"até que eli se liga\" (no catre)",
      "  [34.76, 35.26, ['samuel']],      // \"samuel deita\" (no catre)",
      "  [37.70, 38.55, ['samuel']],      // \"samuel!\" (no catre)",
      "  [39.02, 39.75, ['samuel']],      // \"samuel!\" (no catre)",
      "  [39.73, 40.18, ['samuel']],      // \"e ele responde\" (no catre)",
      "  [49.90, 50.09, ['eli']],         // \"casa de eli\" (no catre)",
      "  [50.58, 50.80, ['eli']],         // \"porque eli\" (no catre: o corte 22 → 23 depois dele)",
      "  [53.98, 54.37, ['samuel']],      // \"samuel abre\"",
      "  [56.76, 56.95, ['eli']],         // \"eli chama\"",
      "  [57.41, 58.25, ['samuel']],      // \"samuel!\" (o chamado de Eli)",
      "  [61.36, 61.84, ['samuel']],      // \"samuel solta\"",
      "  [63.72, 63.99, ['eli']],         // \"eli só respira\"",
      "  [65.83, 66.01, ['eli']],         // \"ele é o Senhor\" (quem fala)",
      "  [69.07, 69.55, ['samuel']],      // \"samuel\" (o menino, até o corte de \"cresce\")",
      "  [69.55, 69.64, ['samuelJ']],     // \"cresce\" (o jovem)",
      "  [72.04, 72.90, ['anc2', 'am1']],   // \"israel inteiro\" [revisão 2: os dois de perto do arco]",
      "  [73.70, 74.09, ['samuelJ']],     // \"ele tá confirmado\"",
      "];"]
o += L(1153, 1788)
o += P('p_amb120.js')
o += P('keys.js')
o += ["// instantes de AÇÃO (deita, chama, a luz pousa, senta, eis-me, corre, para, a palma \"não\", volta, acontece, de novo, chega, pera, se liga, senta, ensina, servo, deita,",
      "//   a luz vem, chega perto, samuel!, senta, samuel!, servo, bomba, sério, esmaece, a mão na argola, abre, medo, chama, vira, solta, respira, aceita, mão no peito, cresce,",
      "//   Deus junto, reconhece, palma, dentro)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [10.7, 14.0, 14.55, 15.95, 16.9, 17.6, 18.75, 19.5, 20.5, 21.6, 22.4, 22.84, 24.95, 26.6, 28.1, 28.75, 30.2, 33.45, 35.1,",
      "  35.8, 37.1, 37.75, 38.4, 39.15, 41.5, 43.3, 45.4, 52.9, 53.8, 54.37, 55.1, 55.6, 57.65, 57.85, 61.65, 64.35, 65.1, 66.05, 69.55, 70.4, 72.92, 72.5, 80.3];",
      "const CORTES = [0, 2.80, 4.95, 6.95, 9.55, 11.65, 13.25, 15.50, 17.55, 19.25, 21.35, 23.40, 25.45, 29.85, 32.45, 34.65, 37.60, 39.95, 42.65, 46.40, 48.90,",
      "  50.80, 53.30, 55.25, 56.55, 58.45, 61.20, 63.65, 65.70, 68.25, 69.55, 72.00, 75.50, 77.90];"]
o += L(1796, 1797)
o += ["const DIR = { vai: 1 };   // [regra 104] o menino vai até Eli sempre para a DIREITA (09 e 12)"]
o += L(1799, 2236)
o += P('p_lugares120.js')
o += P('p_pos120.js')
o += L(2237, 2288)
o += P('p_render120.js')
o += L(2532, 2653)
o += ['  auditoria120(res, vis);']
o += L(2654, 2686)
o += ["// [120] LUZ DIVINA só nos planos dela, depois do instante em que ela chega: a voz (07, 11, 17–21, 23) e a luz atrás do jovem Samuel (32, 35); fora deles = ERRO",
      "const LUZ_PLANOS = [['07', 13.95], ['11', 21.5], ['17', 35.55], ['18', 37.6], ['19', 39.95], ['20', 42.65], ['21', 46.4], ['23', 50.80], ['32', 69.95], ['35', 77.9]];"]
o += L(2688, 2694)
o += ["    if (divina && !LUZ_PLANOS.some(([c, a]) => _cena.startsWith(c) && _t >= a)) res.caixas.push('LUZ DIVINA fora dos planos da luz (LUZ_PLANOS: só depois do instante de cada um)'); }"]
o += L(2696, 3102)
o += P('p_audit120.js')
o += L(3103, 3104)
o += P('p_teste120.js')
o += L(3288, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# [120] o CATRE 2D de 084/105/110 com QUEM está deitado como parâmetro (est.k: Eli ou Samuel; o desenho, o estrado e a coberta são os mesmos) e o catre VAZIO (est.vazio)
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.filha); o.setTransform(1, 0, 0, 1, 0, 0);", "if (!est.vazio) drawRobed(o, { ...p, semSombra: true }, ELENCO[est.k || 'filha']); o.setTransform(1, 0, 0, 1, 0, 0);")
rep("+(est.p.bendR || 0).toFixed(3), !!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);",
    "+(est.p.bendR || 0).toFixed(3), !!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2), est.k || 'filha', !!est.vazio, +(est.p.queixo || 0).toFixed(2), est.p.palmas || 0, est.p.concha || 0]);")
rep("_cama = { th: est.th, p: est.p }; }", "_cama = { th: est.th, p: est.p, k: est.k || 'filha' }; }")
rep("if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };", "if (CAMA2D.m.visible && _cama) out.cama = { k: _cama.k, e: _cama.p.e };   // [120] o catre é de quem está deitado nele (Eli ou Samuel)")
rep("{ const ea = A.cama ? A.cama.e : A.ks.filha && A.ks.filha.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.filha && Bs.ks.filha.e;",
    "{ const kc = (A.cama || Bs.cama || {}).k, ea = A.cama && A.cama.k === kc ? A.cama.e : A.ks[kc] && A.ks[kc].e, eb = Bs.cama && Bs.cama.k === kc ? Bs.cama.e : Bs.ks[kc] && Bs.ks[kc].e;   // [120] o MESMO personagem dos dois lados do corte")
rep("err.push(`EXPRESSÃO da filha salta no corte", "err.push(`EXPRESSÃO de ${kc} salta no corte")
# [120 · revisão 1] quem a frase cita e está no CATRE (desenho, não cartão) vale pelo desenho do catre: dentro do quadro, a ≥ 5% das bordas (D1 confere o resto)
rep("for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(", "for (const k of nomes) if (!_foco.includes(k) && !(CAMA2D.m.visible && _cama && _cama.k === k)) res.caixas.push(")
rep("for (const [a, b, ks] of CITA) if (_t >= a && _t < b) for (const k of ks) { const c = cards[k];",
    "for (const [a, b, ks] of CITA) if (_t >= a && _t < b) for (const k of ks) { const c = cards[k]; if (CAMA2D.m.visible && _cama && _cama.k === k) { const F = catreFig(); if (!F || F.borda < 0.05) res.caixas.push(`CITADO ${k} (no catre) cortado ou encostado na borda`); continue; }")
# [120 · revisão 1] a ALMOFADA de encosto de Eli no catre (recostado em diagonal sem apoio lia como flutuando): gira com o tronco, atrás dele, dos ombros ao quadril
rep("  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0);",
    "  /* v121 r3: SEM o encosto atrás de Eli (lia como poltrona / disco) */\n  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0);")
# [120 · revisão 1] o DESENHO do catre entra na checagem do CORTE (jump cut) como 'catre:<quem>': o tamanho (cabeça → quadril) e o centro da cabeça, na tela
rep("  out.sonho = false; return out; }", "  { const F = catreFig(); if (F) { out.ks['catre:' + F.k] = { e: _cama.p.e, alt: F.tam, x: F.cab.px[0] / W * 2 - 1, y: 1 - F.cab.px[1] / H * 2, maos: null }; out.foco.push('catre:' + F.k); } }\n  out.sonho = false; return out; }")
# [120] o _obj desenhado (função) não tem caixa 3D (de 116)
rep("  if (_obj) for (const O of _obj[1]) {", "  if (_obj && typeof _obj[1] !== 'function') for (const O of _obj[1]) {")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

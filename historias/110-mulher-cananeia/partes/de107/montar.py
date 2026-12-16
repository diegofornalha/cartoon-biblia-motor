# monta historias/107-isaias55/main.js a partir do main.js aprovado da 105 (partes/base105.js, cópia fiel) + as partes [107]
#   python3 partes/montar.py   (rodar de qualquer lugar)
import os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
src = open(D + 'base105.js').read().split('\n')
L = lambda a, b: src[a - 1:b]
P = lambda n: open(D + n).read().rstrip('\n').split('\n')
chk = [(14, ''), (15, 'import * as THREE'), (126, 'function desenhaCesto(g) {'), (134, 'const CESTO_PEGA'), (506, 'cidade(AX, -26'), (507, '// ——— [105] ELENCO'),
       (532, 'const CASAS_A'), (797, 'const CITA = ['), (804, '];'), (1434, '// [105 · regras 15/99/111] TABELA'), (1441, '});'), (1442, '// [105 · W13] KEYS_I'),
       (1446, 'const CORTES'), (1447, 'const inicioPlano'), (1449, 'const DIR = '), (1597, 'const C0 = '), (1602, 'const SOLD'), (1643, 'function render(t) {'),
       (1672, '  CAMA2D.m.visible = false;'), (1686, ''), (1687, '  if (t < 3.84) {'), (1950, '}'), (2062, '  auditoria105(res, vis);'), (2091, '// ═════════ [105] AUDIT própria'),
       (2169, "if (TESTE === 'keysBuraco')"), (2171, '// casos que PRECISAM falhar'), (2255, '}'), (2256, '// câmera parada de um close')]
for n, s in chk: assert src[n - 1].startswith(s), (n, src[n - 1][:70])
o = []
o += P('p_head.js'); o += L(14, 125)
o += ["// [107] o CESTO: e === 'v' = VAZIO (sem pão nenhum; a boca aberta mostra o FUNDO escuro e o trançado por dentro — o vazio se lê sem som)",
      "function desenhaCesto(g, e) {",
      "  if (e !== 'v') { _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');",
      "    for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); } }"]
o += L(129, 132)
o += ["  if (e === 'v') { _ell(g, 125, 84, 113, 30, '#4a2a14', 8); g.save(); g.beginPath(); g.ellipse(125, 84, 108, 26, 0, 0, 7); g.clip();",
      "    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(150,100,50,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 60); g.lineTo(40 + i * 21, 110); g.stroke(); }",
      "    _ell(g, 125, 98, 70, 12, '#6a4220', 0); g.restore(); g.lineWidth = 10; g.strokeStyle = '#c48a44'; g.beginPath(); g.ellipse(125, 84, 113, 30, 0, 0, 7); g.stroke();",
      "    g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 80); g.bezierCurveTo(40, 14, 210, 14, 220, 80); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c48a44'; g.stroke();   // a ALÇA (por onde a mão segura)",
      "    g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.ellipse(125, 84, 119, 35, 0, 0, 7); g.stroke(); }",
      "  else { g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } }"]
o += ["const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 30];   // [107] o topo da ALÇA do cesto vazio (onde a mão segura)"]
o += L(135, 506)
o += P('p_lugares.js'); o += P('p_elenco.js')
o += L(533, 796)
o += ["const CITA = [",
      "  [8.84, 9.28, ['isaias']],      // \"aí ele chega\"",
      "  [16.24, 16.32, ['isaias']],    // \"e ele ainda solta\"",
      "  [26.40, 26.48, ['isaias']],    // \"ele confronta\"",
      "  [34.76, 35.28, ['isaias']],    // \"aí ele\"",
      "];"]
o += L(805, 1433)
o += ["// [107 · regras 15/99/111] TABELA DE LUMINÂNCIA: a praça do mercado de dia (~140 em todos os planos: um só lugar, uma só hora)",
      "Object.assign(AMB, {",
      "  praca: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "});"]
o += P('keys.js')
o += ["// instantes de AÇÃO (a corrida, as moedas caem, as mãos vazias, a palma de Isaías, a água na concha, beber, a recusa, o cálice, o rosto que muda, o cesto, o pão na boca, o brilho, as gotas de luz…)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.56, 5.70, 6.0, 7.56, 9.44, 10.5, 12.40, 13.25, 14.28, 14.95, 15.6, 16.72, 19.6, 20.24, 21.16, 21.6, 24.8, 26.6, 29.3, 29.92, 31.1, 33.15, 35.0, 36.96, 37.3, 38.1, 40.3, 43.0, 44.5, 45.6, 47.6, 48.08, 50.5, 50.76, 51.08, 51.4, 56.7, 59.6, 59.75];",
      "const CORTES = [0, 2.50, 4.70, 8.60, 10.12, 12.20, 14.70, 16.16, 18.68, 21.10, 23.20, 25.79, 27.60, 30.90, 34.44, 36.70, 39.80, 42.70, 44.30, 46.80, 49.50, 52.70, 54.88, 58.04];"]
o += L(1447, 1448)
o += ["const DIR = { fonte: 1 };   // [regra 104] quem vai para a fonte e para o mercado anda da ESQUERDA para a DIREITA"]
o += L(1450, 1596)
o += P('p_pos.js')
o += L(1603, 1672)
o += ["  _jato = null; JATO.visible = false; RESPINGO.forEach(m => m.visible = false); ANEL.visible = false; GOTA_M.forEach(m => m.visible = false); _gotasMao = []; POCA_MAO.visible = false;",
      "  FONTE.visible = true; BANCAS.visible = true; _tracos = []; _objRosto = null; MOEDAS3.forEach(m => m.visible = false); CESTO_E.m.visible = false; PAO.m.visible = false; _fonte = false; _semDinheiro = null; _beber = null; _semPreco = null; _cestoVazio = null; _come = null; _ouve = null; _alma = null; _luzAlianca = false;"]
o += L(1673, 1686)
o += P('p_render.js')
o += L(1951, 2061); o += ['  auditoria107(res, vis);']; o += L(2063, 2090)
o += P('p_audit.js'); o += ['']
o += P('p_teste.js'); o += L(2256, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora,", "ora: !!p.ora, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null,")
rep("const W = 1080, H = 1920, DUR = 66.56;   // áudio (65,76) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh")
rep("const MX = 0;", "const MX = 0;   // (o monte de 099, longe)")
# [revisão v108] a BOCA do desenho (u 300, v 395 sem queixo), o CHAMA com o cotovelo junto do corpo (nunca no meio do peito), o pool da luz 'p' maior (os traços da chuva)
rep("const CHAMA = t => ({ ...SOLTO_O, ...ikRamo(-1, 150 + 50 * Math.max(0, Math.sin(t * 7)), 548, 1), concha: 'e' });", "const CHAMA = t => ({ ...SOLTO_O, ...ikBaixo(-1, 112 + 28 * Math.max(0, Math.sin(t * 7)), 522), concha: 'e' });   // [revisão v108] a palma para cima ao lado do peito, balançando para si; o cotovelo JUNTO do corpo (u ≈ 225–245), nunca no meio do peito")
rep("p: mkPool(14, [255, 236, 170])", "p: mkPool(70, [255, 236, 170])")
# [revisão v108] a cor do rosto amostrada na bochecha INCLINADA (p.cabeca) e a migalha "parada" medida de verdade (mesma altura no quadro seguinte, fora do chão)
rep("const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z);", "const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z);")
rep("if (_t > 33.8 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }",
    "const py = m.userData.py, pt = m.userData.pt; m.userData.py = m.position.y; m.userData.pt = _t; if (pt !== undefined && Math.abs(_t - pt - 1 / 30) < 0.005 && Math.abs(m.position.y - py) < 0.0005 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }")
rep("const qa = proj(ex, 0, ez), qb = proj(ex, hh + 0.2, ez);", "const qa = proj(ex, arestaY0(c6, sz), ez), qb = proj(ex, hh + 0.2, ez);")   # [2ª revisão v108] casas atrás do muro: a aresta só aparece acima dele
rep("if (_fora) for (const [x, z, w, hh, d] of CASAS_A)", "if (_fora) for (const c6 of CASAS_A) for (const [x, z, w, hh, d] of [c6])")
rep("res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109)`)", "res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109; quina x ${(ex - AX).toFixed(2)}, z ${ez.toFixed(2)}, a ${((Math.abs(xe - qf[0]) - r) * 50).toFixed(1)}% do contorno)`)")
rep("for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }", "for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.material.color.setRGB(1, 1, 1); }); _gi[tp] = 0; }")   # [2ª revisão v108] a tinta fria dos traços não vaza
rep("function cidade(x, z, s = 1, larg = 34, completa = true) {", "function cidade(x, z, s = 1, larg = 34, completa = true, torres = true) {")
rep("  for (const sg of [-1, 1]) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro)", "  for (const sg of torres ? [-1, 1] : []) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro)")
rep("cidade(AX, -26, 1.0, 40, true);", "const TORRES_ON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';   // [2ª revisão v108 · regra 109] a muralha SEM as torres e sem as casas por cima (as quinas delas atravessavam as cabeças em quase todos os planos da praça); só o caso de teste as devolve\ncidade(AX, -26, 1.0, 40, TORRES_ON, TORRES_ON);")
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))


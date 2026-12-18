# [129] monta historias/129-mateus16-cruz/main.js: as partes da 124-mateus16-chaves (APROVADA hoje: copiadas, pasta de origem intacta) sobre o main.js aprovado da 107
#   (partes/base107.js, cópia fiel) + as partes [129] (posições, os 21 planos nos tempos CONFERIDOS de 126_mateus-16-21-27, AUDIT e casos de teste próprios)
#   + as regras novas de 128-romanos12 (aprovada hoje): OLHOS fechado↔aberto no corte (rep abaixo), C2/T2/M2 em p_audit.js
#   python3 partes/montar.py   (rodar de qualquer lugar)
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
      "  [0.04, 0.32, ['jesus']],               // \"jesus\" (tá ali)",
      "  [0.83, 1.66, ['pedro', 'd3']],         // \"os discípulos\" (os dois que andam com ele)",
      "  [3.06, 3.22, ['jesus']],               // \"ele\" (começa a falar)",
      "  [5.93, 6.19, ['jesus']],               // \"ele\" (solta)",
      "  [13.84, 14.20, ['pedro']],             // \"o pedro\"",
      "  [14.44, 14.62, ['jesus']],             // \"puxa ele\"",
      "  [19.73, 20.11, ['jesus']],             // \"jesus\" (vira)",
      "  [20.52, 20.72, ['pedro']],             // \"pra ele\"",
      "  [28.23, 28.40, ['jesus']],             // \"ele\" (olha pra geral)",
      "  [35.45, 35.79, ['jesus']],             // \"ele\" (completa)",
      "  [46.30, 47.05, ['jesus']],             // \"o Filho do Homem\"",
      "  [54.66, 54.86, ['jesus']],             // \"seguir ele\"",
      "];"]
o += L(893, 1521)
o += ["// [110 · regras 15/99/111] TABELA DE LUMINÂNCIA: a rua de Tiro (de 105: cafar), o quarto da filha (de 105) e o dourado da imagem dos cachorrinhos (lembraQ)",
      "Object.assign(AMB, {",
      "  cafar: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarW: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.08, kc: '#fff0d4', ki: 0.86, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  quarto: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.5, kc: '#ffc890', ki: 1.7, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },",
      "  cafarP: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.9, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  quartoA: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.15, kc: '#ffc890', ki: 1.45, luz: '#fff4e8', fog: '#3a2a20', nuv: '#5a4a60' },",
      "  lembraQ: { top: '#c0904c', hor: '#f0d8a0', hs: '#ffe8c0', hg: '#8a6a40', hi: 2.4, kc: '#ffd890', ki: 1.6, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },",
      "});"]
o += P('keys.js')
o += ["// [129] instantes de AÇÃO (o rosto sério, a parada, o olhar para a cidade, Pedro aflito, o rosto erguido, Pedro anda, a mão no braço, o puxão, solta, a palma do \"não\",",
      "//   o balançar, o virar, o recuo, o olhar para o grupo, o \"vem\", o virar para o caminho, o andar, os que seguem, o virar para eles, a palma, o rosto erguido,",
      "//   as moedas largadas, o rosto aliviado, o rosto erguido, a luz chega, a palma, a luz se recolhe, o rosto erguido, o aceno, o andar do fim)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [3.3, 4.4, 7.78, 10.75, 12.6, 13.62, 14.2, 14.42, 15.9, 18.1, 19.0, 20.1, 23.7, 28.4, 30.9, 33.3, 33.45, 34.5, 35.6, 37.0, 40.95, 44.3, 44.75, 46.0, 47.7, 49.2, 50.3, 53.4, 53.9, 54.35];",
      "const CORTES = [0, 2.55, 5.80, 8.40, 10.20, 13.55, 16.50, 19.55, 21.75, 23.55, 27.65, 30.45, 32.95, 36.40, 39.25, 41.65, 42.80, 45.15, 47.08, 51.35, 54.20];"]
o += L(1533, 1534)
o += ["const DIR = { segue: -1 };   // [regra 104] o grupo anda para a ESQUERDA na tela (para Jerusalém, como em 124), em 01, 02, 13 e 21"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _naoConta = null; _luzPai = null; _serioJ = null; _metafora = false; _moedas = null; _anda = null; _maoBraco = null; _recua = null; _segue = null;"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria129(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 44.241) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"perder\")", '']
o += P('p_teste.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("oliveira(HX + 9.5, -4.5, 1.1);", "oliveira(HX + 14.0, -6.0, 1.1);")
rep("if (CAMA2D.m.visible && _cama) out.cama = { k: 'servo', e: _cama.p.e };", "if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };   // [110] o catre é a FILHA")
rep("const ea = A.cama ? A.cama.e : A.ks.servo && A.ks.servo.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.servo && Bs.ks.servo.e;", "const ea = A.cama ? A.cama.e : A.ks.filha && A.ks.filha.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.filha && Bs.ks.filha.e;")
rep("err.push(`EXPRESSÃO do servo salta no corte", "err.push(`EXPRESSÃO da filha salta no corte")
rep("function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };", "function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [revisão v111 · regra 78] o ÂNGULO da câmera (graus) entra no corte")
rep("    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);",
    "    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);\n    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera")
rep("  add(scene, new THREE.Mesh(box(1.6, 0.07, 0.32), toon('#7a5434')), TX - 1.6, 2.1, -2.8, 0.02);   // a prateleira com dois jarros\n", "")
rep("  for (let i = 0; i < 2; i++) add(scene, new THREE.Mesh(cil(0.1, 0.13, 0.34 + 0.06 * i, 10), toon(['#c06a3a', '#b8885a'][i])), TX - 2.0 + i * 0.6, 2.3, -2.78, 0.015);\n", "")
rep("  add(scene, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n", "{ const LG = new THREE.Group(); LG.visible = false; scene.add(LG);   // [revisão v111 · regra 68] a prateleira e a lamparina de 105 saem do quarto (cortadas na borda dos planos 02/03/20/21)\n  add(LG, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte\n")
rep("  add(scene, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n", "  add(LG, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);\n")
rep("  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); }", "  add(LG, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); } }")
rep("  const [x, z, w, h, d, c] = CASA_C; casa(x, z, w, h, d, c);", "  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 58.23;   // [129] áudio (57,43) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = ['19'];   // [129] a luz de Deus só na GLÓRIA do Pai (19), atrás de Jesus")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| (_cena.startsWith('19') && _t < 47.7))) res.caixas.push('LUZ DIVINA fora da glória (só no 19, depois de \"glória\")'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
_ex = "    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);"
rep(_ex, _ex + "\n    else if (FECHA.includes(a.e) !== FECHA.includes(b.e)) err.push(`OLHOS de ${k} ${FECHA.includes(a.e) ? 'fechados → abertos' : 'abertos → fechados'} no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regras 81/188, a mesma família não basta: o olho DESENHADO muda)`);   // [128 rev 2 → 129]")
rep("  return err; }\n\n// ═════════ [107] AUDIT própria", "  err.push(...olhoCorte(A, Bs));   // [129 revisão 2] o olho DESENHADO (pálpebra e sobrancelha) é o mesmo dos dois lados do corte\n  return err; }\n\n// ═════════ [107] AUDIT própria")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

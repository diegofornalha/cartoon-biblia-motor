# [130] monta historias/130-dez-leprosos/main.js: a ESTRUTURA da 124-mateus16-chaves (aprovada hoje: partes copiadas, pasta de origem intacta) sobre o main.js aprovado
#   da 107 (partes/base107.js, cópia fiel) + as partes [130] (elenco: os dez e o samaritano; os panos; a luz; os planos nos tempos CONFERIDOS de 127_cura-dez-leprosos,
#   AUDIT e casos de teste próprios; das 128-romanos12 vêm C2/T2/O1/K3/N1, da 124 M1/C1)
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
      "  [0.04, 0.29, ['jesus']],               // \"jesus\" (tá só seguindo viagem)",
      "  [6.26, 6.46, ['jesus']],               // \"ele\" (entra numa aldeia)",
      "  [8.67, 9.41, [...LEP]],                // \"dez leprosos\"",
      "  [14.63, 14.85, ['jesus']],             // \"ele\" (nem chega perto)",
      "  [19.53, 19.95, ['lp9', 'lp2']],        // \"eles vão\"",
      "  [26.41, 26.54, ['sam']],               // \"um\" (percebe)",
      "  [30.98, 31.34, ['jesus']],             // \"jesus\" (aos pés de)",
      "  [33.86, 34.08, ['sam']],               // \"ele\" (é samaritano)",
      "  [35.28, 35.68, ['jesus']],             // \"jesus\" (fica tipo)",
      "  [40.79, 41.58, ['sam']],               // \"esse estrangeiro\"",
      "  [42.39, 42.66, ['jesus']],             // \"ele\" (olha)",
      "  [43.24, 43.55, ['sam']],               // \"esse\" (que voltou)",
      "  [52.14, 52.28, ['sam']],               // \"um\" (só um escolhe voltar)",
      "];"]
o += L(893, 1521)
o += ["// [130 · regras 15/99/111] TABELA DE LUMINÂNCIA: a rua da aldeia (de 110/124: cafar, cafarC dos closes, cafarW do fim), a estrada com a câmera BAIXA (cafarL: o céu atrás",
      "//   das cabeças, um pouco mais baixo, para a luz que passa se ler: regras 42/91) e o CAMPO de 099 (campoV: casado com a rua, medido nos cortes 02→03 e 25→26→27)",
      "Object.assign(AMB, {",
      "  cafar: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarW: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.08, kc: '#fff0d4', ki: 0.86, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  cafarL: { top: '#2f6cc0', hor: '#a8c8e4', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "  campoV: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff2e0', hg: '#7a7450', hi: 1.3, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#d6e0dc', nuv: '#ffffff' },",
      "});"]
o += P('keys.js')
o += ["// [130] instantes de AÇÃO (o pé que para, a cabeça que se ergue, a mão do clamor, as palmas da súplica, a virada, o braço do \"vão\", a partida, cada pano que cai,",
      "//   a parada do samaritano, o louvor, a volta, o ajoelhar, as mãos postas, a virada do \"pera\", a palma, a palma que desce, o olhar, a palma baixa, o levantar, o fim)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [7.3, 9.75, 10.4, 13.5, 16.3, 17.8, 19.85, 21.6, 21.81, 24.43, 24.64, 26.4, 27.5, 27.3, 29.85, 30.5, 36.5, 37.3, 40.7, 42.8, 44.4, 45.0, 47.45];",
      "const CORTES = [0, 2.44, 6.19, 7.73, 10.18, 12.32, 14.60, 16.10, 17.60, 19.53, 21.40, 23.15, 26.14, 27.14, 29.47, 31.98, 33.15, 35.28, 37.16, 38.40, 39.56, 42.30, 44.69, 45.84, 47.22, 49.44, 51.09];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1, volta: -1 };   // [regra 104] a viagem e a partida dos dez: da ESQUERDA para a DIREITA; a volta do samaritano: da DIREITA para a ESQUERDA"]
o += L(1536, 1786)
o += P('p_pos.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _olharTela = null; _luzCura = null; _panos = []; _louvor = null; _conta10 = null; _longe = null; _levantaS = null; _anda130 = null; _estrada = null; for (const k of LEP) PANO[k].visible = false; POOLS.p.forEach(m => m.userData.luzDe = null);"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria130(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 24.511) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"limpos\")", '']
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
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 54.63;   // áudio (53,83) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = ['11', '12'];   // [130] a luz de Deus só na ESTRADA, quando ela passa pelos dez (11 e 12, de 21,4 a 26,0)")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| _t < 21.4 || _t > 26.14)) res.caixas.push('LUZ DIVINA fora da estrada (só quando ela passa pelos dez: 11/12, 21,4–26,14)'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = new URLSearchParams(location.search).get('teste') === 'muroPonta' ? 64 : 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro); o caso muroPonta devolve a de 64 m (a ponta atrás da cabeça do d4 no 09)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
rep("{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX, 0, -6, 0);",
    "{ { const ch = add(scene, new THREE.Mesh(box(120, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX + 30, 0, -6, 0); ch.material.map.repeat.set(24, 12); }   // [130] o MESMO chão de terra da rua, mais comprido para a direita (a estrada por onde os dez vão: a borda nunca entra no quadro)")
rep("const OLHOS_FALA = { falaChoque: 'choque',", "const OLHOS_FALA = { falaPerplexo: 'perplexo', falaChoque: 'choque',")
rep("perplexo: 'duvida', confuso: 'duvida',", "perplexo: 'duvida', falaPerplexo: 'duvida', confuso: 'duvida',")
rep("  const ok = new Set(ks), spec = _camSpec, a = ab ? ab[0] : spec.a, b = ab ? ab[1] : spec.b;", "  const ok = new Set(ks), spec = _camSpec, a = ab ? ab[0] : spec.a, b = ab ? ab[1] : spec.b, _vden = {};")
rep("      if (den && fora) ok.delete(k); if (qt[2] < 1", "      _vden[k] = (_vden[k] || 0) + den; if (den && fora) ok.delete(k); if (qt[2] < 1")
rep("  spec.f(_t); _visCache[key] = ok; return ok; }", "  for (const k of ks) if (!_vden[k]) ok.delete(k);   // [revisão v131] quem fica TODO fora do quadro nas 7 amostras não é desenhado (as checagens de vizinhança só valem para quem aparece)\n  spec.f(_t); _visCache[key] = ok; _visTira[key] = { posFn, ks: ks.filter(k => !ok.has(k)) }; return ok; }   // [revisão v131] quem o plano TIRA (a AUDIT confere que ninguém some com parte no quadro)")
rep("  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;", "  err.push(...olhoCorte(A, Bs));   // [revisão v131 · de 129] o OLHO DESENHADO é o mesmo dos dois lados do corte\n  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

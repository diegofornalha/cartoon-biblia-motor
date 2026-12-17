# monta historias/122-isaias22-chave/main.js: a montagem da 115-bom-pastor APROVADA (as trocas de 110/115 ficam) a partir do main.js aprovado da 107 (partes/base107.js, cópia fiel)
#   + as partes [110]/[115] + as partes [122] (p_lugares122.js, p_pos122.js, p_render.js novo, p_audit122.js e os casos [122] em p_teste.js)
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
o += P('p_lugares.js'); o += P('p_lugares122.js')
o += L(623, 886)
o += ["const CITA = [",
      "  [0.06, 0.38, ['sobna']],      // \"sobna\"",
      "  [1.85, 2.73, ['sobna']],      // \"administrador\"",
      "  [6.81, 7.02, ['sobna']],      // \"ele\"",
      "  [15.93, 16.76, ['eliacim']],  // \"servo eliacim\"",
      "  [17.36, 17.91, ['hilquias']], // \"hilquias\"",
      "  [21.06, 21.57, ['eliacim']],  // \"eliacim\"",
      "  [23.22, 23.54, ['sobna']],    // \"sobna\"",
      "  [25.17, 25.50, ['eliacim']],  // \"dele\"",
      "  [32.05, 32.43, ['eliacim']],  // \"dele\"",
      "  [44.53, 44.94, ['hilquias', 'esposa']],   // \"família\"",
      "  [49.40, 49.64, ['sobna']],    // \"sobna\"",
      "  [49.90, 50.53, ['eliacim']],  // \"eliacim\"",
      "];"]
o += L(893, 1521)
o += ["// [122 · regras 15/99/111] TABELA DE LUMINÂNCIA: o SALÃO do palácio (o de 101: sem céu, a luz quente de dentro) e a RUA de Jerusalém (de 110/115), casados no corte",
      "Object.assign(AMB, {",
      "  salao: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.45, kc: '#ffe0b0', ki: 0.95, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },",
      "  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "});"]
o += P('keys.js')
o += ["// instantes de AÇÃO (vira, recua, tira o manto, pousa, a luz chega, a mão no peito, o pai sorri, chega à mesa, pega o manto, abre, veste, toca a chave, pega, pai,",
      "//   chave, ombros, abre, fecha, como assim, a luz pousa, as faíscas chegam, crava, trono, família, reconhecido, sai, assume, muda, a mão no peito)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = [6.32, 8.66, 10.05, 12.4, 15.46, 15.93, 17.36, 19.95, 20.85, 21.79, 22.75, 24.25, 24.62, 27.27, 29.84, 31.68, 33.84, 35.87, 37.6, 39.4, 40.55, 40.62, 43.69, 44.53, 46.10, 49.64, 50.53, 52.18, 52.8];",
      "const CORTES = [0, 3.46, 5.56, 8.16, 11.75, 14.26, 18.05, 20.38, 23.57, 25.75, 28.70, 32.68, 37.20, 38.40, 41.62, 43.25, 45.38, 47.16, 51.02];"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1, busca: -1, volta: 1, vem: -1, sai: -1 };   // [122 · regra 104] Eliacim VEM até a mesa e Sobna SAI, os dois para a ESQUERDA"]
o += L(1536, 1786)
o += P('p_pos.js'); o += P('p_pos122.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _parabola = false; _carrega = null; _semBronca = null; _cochicha = null; _semGraca = null; _arrepende = null; _festa = null; _ovProt = null; _pegaOv = null; MESA_RG.visible = false;"]
o += L(1859, 1872)
o += P('p_render.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria115(res, vis);', '  auditoria122(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js'); o += P('p_audit122.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 15.461) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"chamar\")", '']
o += P('p_teste.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("  if (_fora) for (const c6 of CASAS_A)", "  if (_fora || _cena) for (const c6 of CASAS_A)")   # [122] a ARESTA (regra 109) vale também no salão (cortinas, batentes, trono, pilar), onde _fora = false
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
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }",
    "      if (!(m.userData.feixe && _feixe && _feixe.k === k && _feixe.ms.includes(m) && m.position.clone().sub(cards[k].m.position).dot(cam.getWorldDirection(new THREE.Vector3())) > 0.01) && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }   // [122] a exceção aprovada de 108: o feixe DELE (feixeDesce), atrás do cartão, é a luz que desce sobre ele")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 55.20;   // áudio (54,40) + respiro de 0,8 s do render.sh")
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = ['03', '04', '05', '06', '07', '08', '09', '10', '12', '14', '15'];   // [122] a LUZ do Senhor só nos planos em que ele chama, fala, veste, entrega e crava")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| _t < 5.6)) res.caixas.push('LUZ DIVINA fora dos planos do Senhor (03–10, 12, 14, 15)'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro)   // [115 · revisão 1] sem o caso muroPonta (o 09 da 110 não existe aqui): o código dele saiu\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
rep("_juntas[k] = br.mao[0] - bl.mao[0]; }", "_juntas[k] = br.mao[0] - bl.mao[0]; }   /* [115 · revisão 1 · 4] as duas mãos nas PATAS da ovelha nos ombros (po.patas) também não */")
rep("&& !po.obede && !po.carta) _juntas", "&& !po.obede && !po.carta && !(po.patas && bl.mao[1] <= 560 && br.mao[1] <= 560)) _juntas")   # [revisão 2 · d] a exceção das PATAS só com as duas mãos no PEITO (v <= 560)
rep("if (ak && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais", "if (ak && !_pega.animal && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais")   # [115 · revisão 1] a ovelha é um ANIMAL (a régua dela é o rebanho: regra 157), não um objeto de mão
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

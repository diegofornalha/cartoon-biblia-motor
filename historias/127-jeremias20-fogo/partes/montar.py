# monta historias/127-jeremias20-fogo/main.js: a MESMA montagem da 122-isaias22-chave APROVADA (17/12, com as regras novas K3/A1/F2/C1 da revisão 2 dela),
#   a partir do main.js aprovado da 107 (partes/base107.js, cópia fiel) + as partes [110]/[115]/[122] copiadas SEM mudança (p_lugares.js, p_lugares122.js,
#   p_pos.js, p_pos122.js, p_audit.js, p_audit122.js) + as partes [127] (p_head127.js, p_elenco127.js, p_pos127.js, p_render127.js, p_audit127.js, p_teste127.js).
#   As pastas de origem não são tocadas. O lugar é a RUA de Jerusalém de 110/115/122 (regra 191: nenhum cenário novo).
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
o += P('p_head127.js'); o += L(15, 583)
o += P('p_elenco127.js')
o += L(613, 622)
o += P('p_lugares.js'); o += P('p_lugares122.js')
o += L(623, 886)
o += ["// [127 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_127.json)",
      "const CITA = [",
      "  [0.04, 0.57, ['jeremias']],     // \"jeremias\"",
      "  [2.46, 2.61, ['jeremias']],     // \"(a vida) dele\"",
      "  [6.19, 6.40, ['jeremias']],     // \"ele (solta)\"",
      "  [13.15, 13.35, ['jeremias']],   // \"ele (olha em volta)\"",
      "  [14.35, 14.88, ['cort1', 'pv1', 'pv3']],   // \"todo mundo\"",
      "  // (15,15 \"rindo DELE\": o plano 06 mostra só o povo que ri, olhando e apontando para a esquerda, para Jeremias fora do quadro; ele está no 05, logo antes)",
      "  [20.31, 20.48, ['jeremias']],   // \"ele (abre a boca)\"",
      "  [26.35, 26.77, ['jeremias']],   // \"pra ele\"",
      "  [27.81, 28.01, ['jeremias']],   // \"ele (decide)\"",
      "  [37.75, 37.95, ['jeremias']],   // \"ele (tenta)\"",
      "];"]
o += L(893, 1521)
o += ["// [127 · regras 15/99/111] TABELA DE LUMINÂNCIA: só a RUA de Jerusalém (a de 110/115/122), de dia, em todos os planos (nenhum corte de ambiente)",
      "Object.assign(AMB, {",
      "  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },",
      "});"]
o += P('keys.js'); o += P('p_tempos127.js')
o += ["// instantes de AÇÃO (para, a luz chega, o peso, ergue o rosto, a palma 'tu', ganhou, olha em volta, riem, apontam, 'sério isso?', abre a boca, o braço para a cidade,",
      "//   violência, destruição, afronta, escárnio, 'chega', vira o rosto, cobre a boca, a mão desce ao peito, o brilho acende, coração, ossos, segura, não dá, ergue,",
      "//   fala de novo, param, silêncio, contra)",
      "const KEYS = KEYS_I.map(x => x[0]), ACOES = ACOES127;",
      "const CORTES = CORTES127;"]
o += L(1533, 1534)
o += ["const DIR = { segue: 1, afasta: -1 };   // [127 · regra 104] Jeremias SEGUE pela rua para a DIREITA (01) e se AFASTA do povo para a ESQUERDA (10)"]
o += L(1536, 1786)
o += P('p_pos.js'); o += P('p_pos122.js'); o += P('p_pos127.js')
o += L(1787, 1858)
o += ["  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];",
      "  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;",
      "  _parabola = false; _carrega = null; _semBronca = null; _cochicha = null; _semGraca = null; _arrepende = null; _festa = null; _ovProt = null; _pegaOv = null; MESA_RG.visible = false;"]
o += L(1859, 1872)
o += P('p_render127.js')
o += L(2132, 2250); o += ['  auditoria107(res, vis);', '  auditoria110(res, vis);', '  auditoria115(res, vis);', '  auditoria122(res, vis);', '  auditoria127(res, vis);']; o += L(2252, 2402)
o += P('p_audit.js'); o += P('p_audit122.js'); o += P('p_audit127.js')
o += L(2403, 2403)
o += ["if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 21.901) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // um buraco como o reprovado no v102 (uma palavra-chave sem proteção: \"violência\")", '']
o += P('p_teste127.js'); o += L(2493, len(src))
s = '\n'.join(o)
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
# ——— as trocas de 110/115/122 (as mesmas da montagem aprovada da 122) ———
rep("ora: !!p.ora, calice:", "ora: !!p.ora, solas: p.solas || false, calice:")
rep("  if (_fora) for (const c6 of CASAS_A)", "  if (_fora || _cena) for (const c6 of CASAS_A)")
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
rep("  const [x, z, w, h, d, c] = CASA_C; casa(x, z, w, h, d, c);", "  { const [x, z, w, h, d, c] = CASA_C; const bc = barro.clone(); bc.needsUpdate = true; bc.repeat.set(4, 1.3); add(scene, new THREE.Mesh(box(w, h, d), toon(c, { map: bc })), x, h / 2, z, 0.04);   /* [127 · revisão 1] a textura de BARRO do motor na parede (o fundo dos closes 12–14 era bege liso) */ add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)")
rep("      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }",
    "      if (!(m.userData.feixe && _feixe && _feixe.k === k && _feixe.ms.includes(m) && m.position.clone().sub(cards[k].m.position).dot(cam.getWorldDirection(new THREE.Vector3())) > 0.01) && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }   // [122] a exceção aprovada de 108: o feixe DELE (feixeDesce), atrás do cartão, é a luz que desce sobre ele")
rep("const W = 1080, H = 1920, DUR = 61.04;   // áudio (60,24) + respiro de 0,8 s do render.sh", "const W = 1080, H = 1920, DUR = 50.06;   // áudio (49,26) + respiro de 0,8 s do render.sh")
rep("  if (_cena.startsWith('14')) { const id = _cena, S = _estacaVista[id]", "  if (_cena.startsWith('14') && ESTACA.visible) { const id = _cena, S = _estacaVista[id]")   # [127] a estaca de 122 nunca aparece: a regra dela (o plano 14 de 122) só vale com ela à vista
rep("const ALIANCA = ['21', '22'];", "const ALIANCA = ['02', '03', '04'];   // [127] a LUZ do Senhor (a PALAVRA que ele carrega) só em \"palavra do senhor\" (02) e na fala com ele (03/04)")
rep("|| _t < 50.3)) res.caixas.push('LUZ DIVINA fora da aliança (só em \"aliança eterna\" e \"misericórdias\")'); }", "|| _t < 3.55)) res.caixas.push('LUZ DIVINA fora dos planos do Senhor (02–04, depois de \"palavra\")'); }")
rep("if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }",
    "if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO (regra 196: ninguém senta nem ajoelha nesta história)`); }   // [127] a 122 só aceitava o ajoelhar de perfil; aqui ninguém ajoelha")
rep("const mold = new THREE.MeshBasicMaterial({ color: '#b4a6ea', fog: false });", "const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (nunca à vista nesta história)")
rep("drawRobed(o, { ...p, semSombra: true }, ELENCO.servo)", "drawRobed(o, { ...p, semSombra: true }, ELENCO.filha)")
rep("!!est.p.manchas]);", "!!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);")
rep("morros(HX, -80, 6, 170); cidade(HX + 4, -30, 1.0, 40, true);",
    "morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa")
rep("const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;",
    "const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */")
rep("const PORTA_C = V3(HX - 2.3, 0, -1.48);", "const PORTA_C = V3(HX - 2.3, 0, -1.48);\nconst TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';\nconst MURO_L = 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro)\n//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve")
rep("_juntas[k] = br.mao[0] - bl.mao[0]; }", "_juntas[k] = br.mao[0] - bl.mao[0]; }   /* [115 · revisão 1 · 4] as duas mãos nas PATAS da ovelha nos ombros (po.patas) também não */")
rep("&& !po.obede && !po.carta) _juntas", "&& !po.obede && !po.carta && !(po.patas && bl.mao[1] <= 560 && br.mao[1] <= 560)) _juntas")
rep("if (ak && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais", "if (ak && !_pega.animal && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais")
# ——— [127] ———
# (aviso do coordenador · revisões de 115/125) a borda INTERNA da moldura MEDIDA no render: 0,0445 (o 0,0257 herdado deixava o limite de 5% em ~3,3%). Nesta história a
#   moldura nunca aparece (nenhuma lembrança ou parábola), mas o valor fica certo
rep("function MOLD_IN() { return MOLDURA.visible ? 0.0257 : 0; }", "function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // [127] a borda interna medida no render (de 115/125)")
# [127] a MÃO NA BOCA é o desenho APROVADO maoBoca (035): o braço DIREITO desenhado é fixo (ombro 386,455 → cotovelo 446,572 → mão 326,380, descendo junto com a
#   cabeça no queixo). A AUDIT mede esse DESENHO (regra 188): o bracoPos devolve a geometria desenhada quando o cartão está com a maoBoca (arms.mb), e o braço conta
#   como o da FRENTE (por cima do rosto). O dedo da mão ESQUERDA (dedoE) também entra na pose auditada
rep("arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };", "arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) } };")
rep("dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null,", "dedo: !!p.dedo, dedoE: !!p.dedoE, maoBoca: !!p.maoBoca, blink: !!p.blink, frente: p.bracoFrente || (p.maoBoca ? 'd' : null),")
rep("_maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao;",
    "_maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3, ...(p.maoBoca ? { mb: p.maoBoca === true ? 1 : p.maoBoca, mbq: p.queixo || 0 } : {}) }, sd).mao;")
rep("function bracoPos(p, side, desc = 0) { const sx = OMBRO[side],", "function bracoPos(p, side, desc = 0) { if (side > 0 && p.mb) { const k = Math.min(1, p.mb), d = 58 * Math.min(1, p.mbq || 0), a1 = p.armR, a2 = a1 + p.bendR, E0 = [386 + Math.sin(a1) * 120, 455 + Math.cos(a1) * 120], H0 = [E0[0] + Math.sin(a2) * 120, E0[1] + Math.cos(a2) * 120], L = (A, B, s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], seg = (A, M, B) => k < 0.5 ? L(A, M, k / 0.5) : L(M, B, (k - 0.5) / 0.5), E = seg(E0, [428, 588], [446, 572 + d]), Hh = seg(H0, [352, 552], [326, 380 + d]); return { sh: [386, 455 + d * k + desc], cot: [E[0], E[1] + desc], mao: [Hh[0], Hh[1] + desc] }; }   // [127] a maoBoca DESENHADA (k = 1: o desenho da [035]; 0 < k < 1: a animação de toon2, do braço do ik pela frente do corpo até a boca)\n  const sx = OMBRO[side],")
s += "\nif (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)"
open(D + '../main.js', 'w').write(s + '\n'); print(len(s.split('\n')))

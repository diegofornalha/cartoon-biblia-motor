// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128 REMAPEADOS para os planos da 133 e os novos [133] no fim (no LIMITE: regra 140)
//   os planos da 133: Paulo na casa 01/03/06/09/11/13/15 · a rua 02/04/05/12/14 · a estrada 07/08/10. Os cortes com a MESMA pessoa dos dois lados: nenhum na história; os
//   testes de corte usam o 07 → 08 com o ANCIÃO (povo1 já está posto no 07, ao lado das tábuas, fora do quadro): no teste a câmera do 07 o enquadra
//   (retirados por não haver cena: o FEIXE de 108/118/123, a OFERTA (O1) e o PASSO (N1) de 128 — nenhum plano da 133 tem feixe, oferta nem gente andando)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pp = _pose.paulo;
  // os testes de CORTE no 07 → 08 (o ancião dos dois lados): no 07 (o insert das tábuas, sem ninguém) o ancião é posto SÓ no teste, no lugar dele (P1E)
  const CORTE = ['tingeCorte', 'exprCorte', 'olhosCorte', 'olhoCorte', 'poseSalta', 'poseSalta61', 'poseSaltaBaixa'], JC = ['jumpCut', 'jumpCut14', 'jumpCutAngulo', 'jumpCutAnguloLimite'];
  if ((CORTE.includes(T) || JC.includes(T)) && em('07')) { pessoa('povo1', ...P1E, { e: 'serenoN', look: -0.4, ...SOLTO_O }, '#ffffff'); _foco = ['povo1']; }
  const P1 = _pose.povo1;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('11')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('13') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('09') && Pp && Math.abs(t - 20.85) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('11')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('09')) { hemi.intensity *= 1 + 4 * ease(t, 20.5, 20.8); key.intensity *= 1 + 4 * ease(t, 20.5, 20.8); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('15')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 09: Paulo sozinho)
  if (T === 'fatia' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('09')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('13') && t > 32.5) cards.paulo.m.material.color.set('#c0a080');
  // ——— a câmera do 07 nos testes de corte: outro ângulo (40°) e outro tamanho que a do início do 08 (CAM8_0): só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('07')) camAt(cAng(AL8, YAW8 + 40, 4.0, 12), AL8, 36, false);
  if (T === 'tingeCorte' && em('08')) cards.povo1.m.material.color.set('#b09070');
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('07')) camAt(CAM8_0(), AL8, 36, false);
  // (a câmera do 08 olha de cima e o alvo não é o ancião: os casos giram/aproximam a câmera EM VOLTA DO ANCIÃO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(P1E[0], 0.9, P1E[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM8_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL8).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('07')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 08 deslizada 0,26 m de lado no 07, e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('07')) orbita(0, 1, 0.26);
  if (T === 'jumpCutAnguloLimite' && em('07')) orbita(14.9, 1, 0.26);
  if (T === 'exprCorte' && em('08') && P1 && t < 16.3) P1.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && P1) { if (em('07')) P1.e = 'serenoSorri'; if (em('08') && t < 16.3) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('07') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('07') && t > 15.4) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('08') && t < 16.3) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('13') && Pp && t > 32.0) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));   // perto do LIMITE (v 495)
  if (T === 'maoMeio' && em('13') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('15')) { brilha('paulo', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('13')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('13') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('09') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('15')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('09') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('09') && Pp) Pp.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('09') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('13')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && P1) { if (em('07') && t > 15.4) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('08') && t < 16.3) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('13') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('15') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('09') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('15') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && P1) { if (em('07') && t > 15.4) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('08') && t < 16.3) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 09)
  if (T === 'lamparina' && em('09')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, A1, L1, M1, D1, C2, T2), cada uma com o caso no LIMITE ═════════
  // K3: a câmera desliza de lado até o objeto DESENHADO ficar a 'alvo' da borda mais perto (bissecção na própria medida objBorda128: o resultado fica logo ABAIXO do alvo)
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('01')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('06')) bordaObj(PERG, 0.0499);
  if (T === 'k3PaoLimite' && em('05') && visivel(PAO12.m)) bordaObj(PAO12.m, 0.0499);
  // A1: o pão à vista sem mão (tira o registro dele) e o pão com DOIS donos (o caso no limite de "exatamente um": um a mais)
  if (T === 'paoSemMao' && em('05')) for (let i = _segura.length - 1; i >= 0; i--) if (_segura[i].nome === 'pão') _segura.splice(i, 1);
  if (T === 'paoDoisDonos' && em('05')) { const s = _segura.find(sg => sg.nome === 'pão'); if (s) _segura.push({ ...s, P: s.P.clone() }); }
  // L1: a luz atrás de Paulo (13) a 15% e os casos no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('13') && _luzMente) _luzK('paulo').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('13') && _luzMente) luzLim('paulo');
  if (T === 'luzRuaLimite' && em('14') && _luzMente) luzLim('moco');
  if (T === 'luzDentroLimite' && em('15') && _luzMente) luzLim('paulo');
  // M1: a mão de Paulo no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // D1: a DÚVIDA do ancião (08) com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  if (T === 'duvidaOferta' && em('08') && _duvida && t >= _duvida.desde && P1) Object.assign(P1.arms, { ...OFERTA });
  if (T === 'duvidaAlegre' && em('08') && _duvida && t >= _duvida.desde && P1) P1.e = 'alegre';
  if (T === 'duvidaNeutra' && em('08') && _duvida && t >= _duvida.desde) for (const k of _duvida.ks) if (_pose[k]) _pose[k].e = 'serenoN';
  // C2: o braço do pobre (05, ele recebe o pão com a mão ESQUERDA: o espelho do caso de 128) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  const pb = _pose.pobre;
  if (T === 'bracoMenor' && em('05') && t > 10.2 && pb) Object.assign(pb.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('05') && t > 10.2 && pb) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(pb.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do ancião no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('povo1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };   // (a câmera do 08 olha de cima: a 4 m o arbusto ficava debaixo do chão)
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('povo1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('08')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('08')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] os casos das regras próprias (auditoria133), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 13 (Paulo parado), a partir do quadro 978 (32,6 s) a mão esquerda fica numa pose PARADA a 8% da largura (na tela) da do quadro anterior; e o LIMITE:
  //   a mistura dos ângulos achada por bissecção na própria medida da tela, logo ACIMA de 5% (5,05%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('13') && Pp && Math.round(t * 30) >= 978) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('09') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('09') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W: as duas mãos altas e abertas para os lados (o antebraço sobe 35: < 40, não é B2) no 08; o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(P1.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('08') && P1 && t < 17.0) punW();
  if (T === 'punhosWLimite' && em('08') && P1) { const f = Math.round(t * 30); if (f >= 485 && f <= 488) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08, o ancião sem nada na mão): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('08') && P1 && t < 17.0) Object.assign(P1.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('08') && P1 && t < 17.0) Object.assign(P1.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('08') && P1 && t < 17.0) P1.concha = 'e';
  if (T === 'darOmbrosLimite' && em('08') && P1 && t < 17.0) { Object.assign(P1.arms, ikBaixo(-1, 130, 601)); P1.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('08') && P1 && t < 17.0) { Object.assign(P1.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); P1.concha = true; }
  // E2 CONTRAPLANO (09): Paulo olhando para o MESMO lado do ancião; o LIMITE: para o lado certo, mas só 0,29 (< 0,3); e o ancião quase sem virar (0,29) no fim do 08
  if (T === 'contraplano' && em('09') && Pp) Pp.look = 0.2;
  if (T === 'contraplanoLimite' && em('09') && Pp) Pp.look = -0.29;
  if (T === 'contraplanoAnciao' && em('09') && _contra133) _contra133.look = 0.29;
  // K4 (borda ≥ 5% no desenho): a bolsa (04), a tigela (12), as tábuas e a pedra (07), cada uma no LIMITE (0,0499)
  if (T === 'k4Bolsa' && em('04') && visivel(BOLSA.m)) bordaObj(BOLSA.m, 0.0499);
  if (T === 'k4Tigela' && em('12') && visivel(TIG)) bordaObj(TIG, 0.0499);
  if (T === 'k4Tabuas' && em('07') && visivel(TABUAS)) bordaObj(TABUAS, 0.0499);
  if (T === 'k4Rocha' && em('07') && visivel(PEDRA_T)) bordaObj(PEDRA_T, 0.0499);
  // A2: a bolsa sem mão; a bolsa com DOIS donos (o limite de "exatamente um"); a tigela sem a água; a tigela LONGE da mão no LIMITE (2,51%: bissecção na própria medida)
  if (T === 'bolsaSemMao' && em('04')) for (let i = _segura.length - 1; i >= 0; i--) if (_segura[i].nome === 'bolsa') _segura.splice(i, 1);
  if (T === 'bolsaDoisDonos' && em('04')) { const s = _segura.find(sg => sg.nome === 'bolsa'); if (s) _segura.push({ ...s, P: s.P.clone() }); }
  if (T === 'tigelaSemAgua' && em('12') && visivel(TIG)) TIG.userData.boca.material = BOCA_VAZIA;
  if (T === 'tigelaLonge' && em('12') && visivel(TIG)) { const sg = _segura.find(s => s.nome === 'tigela'); if (sg) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = TIG.position.clone(), Hm = maoW(sg.dono, sg.sd);
      const dd = dx => { TIG.position.copy(P0).addScaledVector(Rt, dx); TIG.updateMatrixWorld(true); const a = SPx(Hm), b = SPx(TIG.getWorldPosition(V3(0, 0, 0))); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
      const sd = dd(0.01) > dd(-0.01) ? 1 : -1; let lo = 0, hi = 0.5; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(sd * md) >= 0.0251) hi = md; else lo = md; } dd(sd * hi); } }
  // T3 as TÁBUAS (07): com TEXTURA; SEM APOIO (8 cm acima do chão) e no LIMITE (3,25 cm: > 3,2); LONGE da rocha (as costas a 2 mm dela: o LIMITE do encosto) e a ROCHA que
  //   ATRAVESSA a face (as tábuas 1 mm para trás do ponto em que o contorno toca a face: o LIMITE); PEQUENAS na palavra (a câmera recua: 10%) e no LIMITE (14,9%); a LUZ
  //   fraca (×0,15) e no LIMITE (bissecção no próprio pixel: 39,5–40 < 40)
  if (T === 'tabuasTextura' && em('07') && visivel(TABUAS)) { const m = TABUAS.children.find(c => c.isMesh); if (m) { m.material = m.material.clone(); m.material.map = new THREE.CanvasTexture(document.createElement('canvas')); } }
  const ergueTab = gap => { const bb = new THREE.Box3().setFromObject(TABUAS); TABUAS.position.y += gap - (bb.min.y - CHAO_Y); TABUAS.updateMatrixWorld(true); };
  if (T === 'tabuasSemApoio' && em('07') && visivel(TABUAS)) ergueTab(0.08);
  if (T === 'tabuasSemApoioLimite' && em('07') && visivel(TABUAS)) ergueTab(0.0325);
  const anda = (f, alvo) => { let lo = 0.05, hi = 1.2; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeTabuas(md); if (f() < alvo) lo = md; else hi = md; } return [lo, hi]; };
  if (T === 'tabuasLonge' && em('07') && visivel(TABUAS)) { const [, hi] = anda(() => Math.min(...faceTabuas(-TAB_E / 2).map(dentroRocha)), 0.002); poeTabuas(hi); }
  if (T === 'rochaAtravessa' && em('07') && visivel(TABUAS)) { const [lo] = anda(() => Math.min(...faceTabuas(TAB_E / 2).map(dentroContorno)), 0); poeTabuas(lo - 0.001); }
  const recua = alvo => { const P0 = cam.position.clone(), fw = cam.getWorldDirection(V3(0, 0, 0)), h = s => { cam.position.copy(P0).addScaledVector(fw, -s); cam.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(TABUAS);
      const ys = [bb.min.y, bb.max.y].map(y => SPx(V3((bb.min.x + bb.max.x) / 2, y, (bb.min.z + bb.max.z) / 2))[1]); return Math.abs(ys[0] - ys[1]) / H; };
    let lo = 0, hi = 30; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (h(md) >= alvo) lo = md; else hi = md; } h(hi); };
  if (T === 'tabuasPequenas' && em('07') && _tabChave && t >= _tabChave.desde) recua(0.10);
  if (T === 'tabuasPequenasLimite' && em('07') && _tabChave && t >= _tabChave.desde) recua(0.1495);
  const luzTab = () => POOLS.p.filter(g => g.visible && g.userData.tabuas);
  if (T === 'luzTabuasFraca' && em('07') && _tabuas && _tabuas.o >= 0.999) luzTab().forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzTabuasLimite' && em('07') && _tabuas && _tabuas.o >= 0.999) { const ms = luzTab(), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzTabuas133(); if (v == null) break; if (v < TAB_LUZ_MIN - 0.5) lo = md; else hi = md; } poe(lo); }
  // T1 (herdada) a MÃO NO OMBRO do 10: o alvo 0,26 m abaixo do ombro (TESTE === 'ombro10' em maoOmbro); e MÃOS DADAS: antes do gesto (23,5–24,2) as mãos dos dois juntas
  //   entre eles à altura da cintura (_maos refeito com a pose nova, como pessoa() faz)
  if (T === 'maosDadas' && em('10') && t < OMB_T0 && _pose.fiel && P1) { const M = cards.fiel.m.position.clone().lerp(cards.povo1.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.fiel.m.scale.x;
    const [u1, v1] = noDesenho('fiel', M, 0, 0), [u2, v2] = noDesenho('povo1', M, 0, 0); Object.assign(_pose.fiel.arms, ikBaixo(-1, u1, v1)); Object.assign(P1.arms, ikBaixo(1, u2, v2));
    for (const k of ['fiel', 'povo1']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  // [rev 2] T4 a ROCHA e a LUZ (07/08): 'luzFrenteRocha' DESFAZ a correção (a rocha e as tábuas de volta à fila normal: a luz aditiva soma por cima delas, como no render
  //   reprovado) e precisa acusar ROCHA LAVADA; 'rochaTintaLimite' pinta o contorno da rocha a lum 41 (logo acima de 40); 'contrasteLimite' clareia a rocha (bissecção na
  //   própria medida) até a diferença tábua × rocha ficar em 39 (logo abaixo de 40)
  // [rev 3] L5 a coluna CORTADA no chão (07/08): 'glowChao' desfaz a subida das peças (a de baixo volta a atravessar a estrada, como no render reprovado) e precisa acusar;
  //   'glowChaoLimite' faz o mesmo com a força das peças baixada (bissecção na própria medida) até o degrau ficar em 8,0–8,3 (logo no limite); 'glowChaoOk' em 7,7–7,99 (não acusa)
  if ((em('07') || em('08')) && ['glowChao', 'glowChaoLimite', 'glowChaoOk'].includes(T)) { globalThis.GLOW_NO_CHAO = true; POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzTabuas(_tabuas.o || 1);
    if (T !== 'glowChao') { const ms = POOLS.p.filter(m => m.visible && m.userData.tabuas), o0 = ms.map(m => m.material.opacity), alvo = T === 'glowChaoLimite' ? 8.0 : 7.99;
      let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= alvo) hi = md; else lo = md; }
      const k = T === 'glowChaoLimite' ? hi : lo; ms.forEach((m, j) => m.material.opacity = o0[j] * k); }
    globalThis.GLOW_NO_CHAO = false; }
  if ((em('07') || em('08')) && visivel(PEDRA_T)) {
    if (T === 'luzFrenteRocha') { frenteDaLuz(PEDRA_T, false); frenteDaLuz(TABUAS, false);   // e a coluna PUXADA para a frente da rocha (no raio de cada peça, 0,4 m mais perto que a rocha, mesmo tamanho na tela)
      const fw = cam.getWorldDirection(V3(0, 0, 0)), dep = P => P.clone().sub(cam.position).dot(fw), d0 = dep(PEDRA_T.position) - 0.4;
      POOLS.p.filter(g => g.visible && g.userData.tabuas).forEach(g => { const d = dep(g.position); if (d <= d0) return; const k = d0 / d; g.position.sub(cam.position).multiplyScalar(k).add(cam.position); g.scale.multiplyScalar(k); g.updateMatrixWorld(true); }); }
    if (T === 'rochaTintaLimite') PEDRA_T.children[0].material.color.setStyle('rgb(41,41,41)');
    if (T === 'rochaTintaOk') PEDRA_T.children[0].material.color.setStyle('rgb(39,39,39)');
    if (T === 'contrasteLimite' || T === 'contrasteOk') { const c = PEDRA_T.material.color, c0 = PEDRA_T.userData.cor0 ?? (PEDRA_T.userData.cor0 = c.clone()), alvo = T === 'contrasteLimite' ? 39.5 : 40.5;
      let lo = 1, hi = 2.2; for (let i = 0; i < 14; i++) { const md = (lo + hi) / 2; c.copy(c0).multiplyScalar(md); const d = rochaTabuas133().dif; if (d == null) break; if (d >= alvo) lo = md; else hi = md; }
      c.copy(c0).multiplyScalar(T === 'contrasteLimite' ? hi : lo); } }
  // K6 a BOLSA (04): achatada (escala y) até a altura ficar logo ABAIXO de 10% (bissecção na própria medida: 9,95%) e estreitada (escala x) até a moeda ficar abaixo de 3% (2,99%);
  //   e os casos francos: a bolsa na escala de antes (0,0011) e as moedas pela metade
  const medeB = () => { const q = (u, v) => SPx(ptAdereco(BOLSA, u, v)), a = q(150, MOEDAS[2][1] - MOEDA_RY), b = q(150, 241); const mw = Math.min(...MOEDAS.map(([x, y]) => { const l = q(x - MOEDA_RX, y), r = q(x + MOEDA_RX, y); return Math.hypot(l[0] - r[0], l[1] - r[1]) / W; }));
    return { h: Math.hypot(a[0] - b[0], a[1] - b[1]) / H, mw }; };
  const escB = (eixo, alvo, chave) => { const s0 = BOLSA.m.scale[eixo]; let lo = 0.3, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; BOLSA.m.scale[eixo] = s0 * md; BOLSA.m.updateMatrixWorld(true); if (medeB()[chave] < alvo) lo = md; else hi = md; } BOLSA.m.scale[eixo] = s0 * lo; BOLSA.m.updateMatrixWorld(true); };
  if (em('04') && visivel(BOLSA.m)) {
    if (T === 'bolsaPequena') { BOLSA.m.scale.multiplyScalar(0.0011 / BOLSA_ESC); BOLSA.m.updateMatrixWorld(true); }
    if (T === 'bolsaPequenaLimite') escB('y', 0.0995, 'h');
    if (T === 'moedaPequena') { BOLSA.m.scale.x *= 0.5; BOLSA.m.updateMatrixWorld(true); }
    if (T === 'moedaPequenaLimite') escB('x', 0.0299, 'mw'); }
  // K5 a PRATELEIRA com os jarros de volta no 06 (a câmera do alto corta um jarro pela borda de cima) e o LIMITE: o nicho no 11 com a câmera deslizada até a borda dele passar
  //   0,1% para fora do quadro (bissecção na própria caixa)
  if (T === 'prateleira' && em('06')) PRATELEIRA.forEach(m => m.visible = true);
  if (T === 'nichoLimite' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // [rev 2] K5 nos adereços da ESCRIVANINHA (o vasinho saía cortado no 15): no 15, a câmera deslizada para a esquerda (bissecção) até a borda direita do adereço passar 0,2% da
  //   borda do quadro (x1 = 1,002): 'vasoLimite', 'tinteiroLimite', 'pergaminhoLimite'; e 'vasoAntes', a câmera do 15 de antes da correção (o alvo PQ + 0,12, fov 34)
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('15')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('15')) { const a15 = [PQ[0] + 0.12, 1.2, PQ[1]]; camMove(t, 36.55, DUR, pos(a15, 12, 4.7, 0.05), pos(a15, 9, 4.4, 0.05), a15, a15, 34); }
}
// (K6 e K5 ficam em testeQuebra2, chamada no fim de testeQuebra)
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

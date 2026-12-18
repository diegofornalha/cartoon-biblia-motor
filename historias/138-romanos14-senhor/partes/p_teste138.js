// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133 REMAPEADOS para os planos da 138 e os novos [138] no fim (no LIMITE: regra 140)
//   os planos da 138: Paulo na casa 01/03/05/09/12/15/17 · a rua 02/04/11/16 · a estrada dourada 06/07/08/10 · o caminho do amanhecer 13/14 (Jesus).
//   O corte com as MESMAS pessoas dos dois lados: 07 → 08 (o ancião e o moço): os testes de corte usam ele.
//   (retirados por não haver cena: os da BOLSA, da TIGELA, do PÃO, das TÁBUAS e da ROCHA de 133 — k3PaoLimite, paoSemMao, paoDoisDonos, k4Bolsa, k4Tigela, k4Tabuas,
//   k4Rocha, bolsa*, moeda*, tigela*, tabuas*, rochaAtravessa, luzTabuas*, luzFrenteRocha, rochaTintaLimite, contrasteLimite: nenhum desses objetos existe na 138)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pp = _pose.paulo, P1 = _pose.povo1, Ps = _pose.sozinho;
  // a câmera do INÍCIO do 08 (a do plano aberto da estrada) e o alvo dela
  const AL8 = [(CRI[0] + MOC[0]) / 2, 0.95, ZE], CAM8_0 = () => pos(AL8, 7, 8.0, -0.2);
  const CORTE = ['tingeCorte', 'exprCorte', 'olhosCorte', 'olhoCorte', 'poseSalta', 'poseSalta61', 'poseSaltaBaixa'];
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('05')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('12') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('15') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('12') && Pp && Math.abs(t - 30.6) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('05')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('12')) { hemi.intensity *= 1 + 4 * ease(t, 30.5, 30.8); key.intensity *= 1 + 4 * ease(t, 30.5, 30.8); }
  if (T === 'brilhoCorte' && em('09')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 12: Paulo sozinho)
  if (T === 'fatia' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('12')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('15') && t > 39.5) cards.paulo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 07 → 08 (o ancião e o moço dos dois lados): a câmera do 07 vai para outro ângulo (40°) e outro tamanho: só o que o teste quebra acusa ———
  if (CORTE.includes(T) && em('07')) camAt(cAng(AL8, 47, 4.0, 12), AL8, 36, false);
  if (T === 'tingeCorte' && em('08')) cards.povo1.m.material.color.set('#b09070');
  // o JUMP CUT 07 → 08: o 07 com a câmera do INÍCIO do 08 e os casos no LIMITE (14% de tamanho; o mesmo ângulo deslizado; girado 14,9°)
  if (T === 'jumpCut' && em('07')) camAt(CAM8_0(), AL8, 40, false);
  const orbita = (ang, k, dd) => { const F = V3(ANC[0], 0.9, ANC[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM8_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL8).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 40, false); } };
  if (T === 'jumpCut14' && em('07')) orbita(0, 0.86, 0);
  if (T === 'jumpCutAngulo' && em('07')) orbita(0, 1, 0.40);
  if (T === 'jumpCutAnguloLimite' && em('07')) orbita(14.9, 1, 0.40);
  if (T === 'exprCorte' && em('08') && P1 && t < 18.8) P1.e = 'sad';
  if (T === 'olhosCorte' && P1) { if (em('07')) P1.e = 'serenoSorri'; if (em('08') && t < 18.8) P1.e = 'alegre'; }
  if (T === 'olhoCorte' && em('07') && P1) P1.e = 'calmo';
  if (T === 'poseSalta' && P1) { if (em('07') && t > 18.0) Object.assign(P1.arms, ikRamo(-1, 200, 450, -1)); if (em('08') && t < 18.8) Object.assign(P1.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('15') && Pp && t > 39.0) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('12') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));
  if (T === 'maoMeio' && em('15') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('17')) { brilha('paulo', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('15')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('15') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('12') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('17')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('12') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('12') && Pp) Pp.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('12') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('15')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && P1) { if (em('07') && t > 18.0) Object.assign(P1.arms, ikRamo(-1, 200, 540, -1)); if (em('08') && t < 18.8) Object.assign(P1.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('15') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('17') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('12') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('17') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && P1) { if (em('07') && t > 18.0) Object.assign(P1.arms, ikRamo(-1, 190, 640, -1)); if (em('08') && t < 18.8) Object.assign(P1.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  if (T === 'lamparina' && em('12')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] K3, L1, M1, D1, C2, T2 (remapeados), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('01')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('03')) bordaObj(PERG, 0.0499);
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('15') && _luzMente) _luzK('paulo').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('15') && _luzMente) luzLim('paulo');
  if (T === 'luzRuaLimite' && em('10') && _luzMente) luzLim('crianca');
  if (T === 'luzDentroLimite' && em('17') && _luzMente) luzLim('paulo');
  if (T === 'luzJesusLimite' && em('13') && _luzMente) luzLim('jesus');
  if (T === 'maoPeito' && em('12') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('12') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // D1: a DÚVIDA do homem (11) com o gesto da OFERTA; ele SORRINDO na dúvida; e o LIMITE: só neutro (ninguém lê dúvida)
  if (T === 'duvidaOferta' && em('11') && _duvida && t >= _duvida.desde && Ps) Object.assign(Ps.arms, { ...OFERTA });
  if (T === 'duvidaAlegre' && em('11') && _duvida && t >= _duvida.desde && Ps) Ps.e = 'alegre';
  if (T === 'duvidaNeutra' && em('11') && _duvida && t >= _duvida.desde) for (const k of _duvida.ks) if (_pose[k]) _pose[k].e = 'serenoN';
  // C2: o braço do fiel (04, a palma do "vem" com a mão DIREITA) em "<" e no LIMITE (o cotovelo 40 para dentro do ombro, bissecção no alvo da mão)
  const pf = _pose.fiel;
  if (T === 'bracoMenor' && em('04') && t > 11.2 && pf) Object.assign(pf.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('04') && t > 11.2 && pf) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(pf.arms, ikRamo(1, lo, 525, -1)); }
  // T2: o ARBUSTO posto atrás da cabeça do ancião no 07 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('povo1'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('povo1', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('07')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('07')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] B1, B2, B2b, P3, D2, E2 (remapeados), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 15 (Paulo parado), a partir do quadro 1180 (39,33 s) a mão esquerda numa pose PARADA a 8% da largura; e o LIMITE (5,05%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('15') && Pp && Math.round(t * 30) >= 1180) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('paulo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Pp.arms, { armL: A.armL, bendL: A.bendL }); }
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('12') && Pp) Object.assign(Pp.arms, armW(0));
  if (T === 'bracosWLimite' && em('12') && Pp) Object.assign(Pp.arms, armW(30.9 * Math.PI / 180));
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('11') && Ps && t < 26.3) punW();
  if (T === 'punhosWLimite' && em('11') && Ps) { const f = Math.round(t * 30); if (f >= 765 && f <= 768) punW(); }
  if (T === 'punhosJuntos' && em('11') && Ps && t < 26.3) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('11') && Ps && t < 26.3) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  if (T === 'darOmbros' && em('11') && Ps && t < 26.3) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('11') && Ps && t < 26.3) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('11') && Ps && t < 26.3) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // E2 CONTRAPLANO (12): Paulo olhando para o MESMO lado do homem; o LIMITE: o lado certo, mas 0,29 (< 0,3); e o homem quase sem virar (−0,29) no fim do 11
  if (T === 'contraplano' && em('12') && Pp) Pp.look = -0.2;
  if (T === 'contraplanoLimite' && em('12') && Pp) Pp.look = 0.29;
  if (T === 'contraplanoAnciao' && em('12') && _contra133) _contra133.look = -0.29;
  // T1 (herdada) a MÃO NO OMBRO do 07 (TESTE === 'ombro10' em maoOmbro: o alvo 0,26 m abaixo do ombro); e MÃOS DADAS: antes do gesto (16,7–17,3) as mãos do moço e do
  //   ancião juntas entre eles à altura da cintura
  if (T === 'maosDadas' && em('07') && t < 17.35 && _pose.moco && P1) { const M = cards.moco.m.position.clone().lerp(cards.povo1.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.moco.m.scale.x;
    const [u1, v1] = noDesenho('moco', M, 0, 0), [u2, v2] = noDesenho('povo1', M, 0, 0); Object.assign(_pose.moco.arms, ikBaixo(-1, u1, v1)); Object.assign(P1.arms, ikBaixo(1, u2, v2));
    for (const k of ['moco', 'povo1']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 o glow CORTADO no chão: 'glowChao' desliga o semChao() (a peça de baixo do contraluz atravessa o chão, como no 1º render da 138) no 14 (Jesus) e no 17 (Paulo) e
  //   precisa acusar; 'glowChaoLimite' baixa a força das peças (bissecção na própria medida) até o degrau ficar em 8,0–8,3 (logo no limite)
  if ((em('14') || em('17')) && (T === 'glowChao' || T === 'glowChaoLimite')) { globalThis.GLOW_NO_CHAO = true;
    const k = em('14') ? 'jesus' : 'paulo'; POOLS.p.forEach(m => { if (m.userData.luzDe === k) m.visible = false; }); luzAtras(k, 1); contraluzDe(k, 1);
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible && m.userData.luzDe === k), o0 = ms.map(m => m.material.opacity);
      let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, j) => m.material.opacity = o0[j] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); }
    globalThis.GLOW_NO_CHAO = false; }
  // K5 a PRATELEIRA com os jarros de volta (o 01, do alto: um jarro sai pela borda de cima) e o LIMITE: o nicho no 12 com a câmera deslizada até a borda dele passar
  //   0,1% para fora do quadro (bissecção na própria caixa)
  if (T === 'prateleira' && em('01')) PRATELEIRA.forEach(m => m.visible = true);
  if (T === 'nichoLimite' && em('12')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // K5 nos adereços da ESCRIVANINHA no 17: a câmera deslizada para a esquerda (bissecção) até a borda direita do adereço passar 0,2% da borda do quadro; e 'vasoAntes': a
  //   câmera do 17 do 2º rascunho da 138 (o alvo PQ + 0,24, yaw −12 → −10 a 4,6 → 4,4 m), que cortava o vasinho pela direita
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('17')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('17')) { const a17 = [PQ[0] + 0.24, 1.2, PQ[1]]; camMove(t, 44.3, DUR, pos(a17, -12, 4.6, 0.05), pos(a17, -10, 4.4, 0.05), a17, a17, 36); }

  // ═════════ [138] os casos das regras próprias (auditoria138), cada uma com o caso no LIMITE ═════════
  // C1 o céu do pôr do sol: VERMELHO-ESCURO (o porDoSol escurecido) e CINZA; o LIMITE: o céu dourado escurecido (bissecção no próprio pixel) até a lum da pior linha ficar
  //   logo ABAIXO de 110 (109,5–110)
  if (_ceuOuro && (T === 'ceuVermelho' || T === 'ceuCinza' || T === 'ceuLimite')) {
    if (T === 'ceuVermelho') { skyMat.uniforms.top.value.set('#6a1e18'); skyMat.uniforms.hor.value.set('#a8402a'); }
    if (T === 'ceuCinza') { skyMat.uniforms.top.value.set('#9a9a98'); skyMat.uniforms.hor.value.set('#c8c6c2'); }
    if (T === 'ceuLimite') { const t0 = skyMat.uniforms.top.value.clone(), h0 = skyMat.uniforms.hor.value.clone(), pior = () => Math.min(...ceu138().map(([, [r, g, b]]) => 0.299 * r + 0.587 * g + 0.114 * b));
      const poe = f => { skyMat.uniforms.top.value.copy(t0).multiplyScalar(f); skyMat.uniforms.hor.value.copy(h0).multiplyScalar(f); };
      let lo = 0.2, hi = 1; for (let i = 0; i < 24; i++) { const md = (lo + hi) / 2; poe(md); if (pior() >= CEU_LUM_MIN - 0.5) hi = md; else lo = md; } poe(lo); } }
  // S1 o homem sozinho JUNTO da galera no 02 (0,8 m do fiel) e o LIMITE: deslizado (bissecção na própria medida) até a razão ficar logo abaixo de 1,6
  if (_aParte && (T === 'aParte' || T === 'aParteLimite')) { const m = cards.sozinho.m, x0 = m.position.x, mede = () => { const cx = k => SPx(rostoCartao(k))[0], xs = ['vizinha', 'fiel'].map(cx); return Math.abs(cx('sozinho') - xs[1]) / Math.abs(xs[1] - xs[0]); };
    const poeX = x => { m.position.x = x; m.updateMatrixWorld(true); };
    if (T === 'aParte') poeX(RG3.fiel[0] + 0.8);
    else { let lo = RG3.fiel[0] + 0.5, hi = x0; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeX(md); if (mede() >= APARTE_RAZAO) hi = md; else lo = md; } poeX(lo); } }
  // E1 a criança com outra escala (0,8) e no LIMITE (0,7251: 0,0051 acima da régua)
  if (T === 'criancaEscala' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.8);
  if (T === 'criancaEscalaLimite' && cards.crianca.m.visible) cards.crianca.m.scale.setScalar(0.7251);
  // V1 o ancião de olhos FECHADOS ('sereno') no 07 e o LIMITE: UMA piscada de um único quadro no 08 (o quadro 573 = 19,1 s)
  if (T === 'anciaoDorme' && em('07') && _anciao && _pose.povo1) _pose.povo1.e = 'sereno';
  if (T === 'anciaoPiscaLimite' && em('08') && _anciao && _pose.povo1 && Math.round(t * 30) === 573) _pose.povo1.blink = true;
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

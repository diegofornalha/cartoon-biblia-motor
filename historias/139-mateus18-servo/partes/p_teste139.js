// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133/137 REMAPEADOS para os planos da 139 e os novos [139] no fim (no LIMITE: regra 140)
//   os planos da 139: o servo SOZINHO no 07 (17,2–20,4) recebe os casos de pose/corpo; o corte com a MESMA pessoa dos dois lados é o 20 → 21 (o rei, 52,45 s); a luz do fim
//   e o pôr do sol no 23; o rolo no 12; o QUIETO no 02 (Pedro); a palma do não no 04 (Jesus)
//   (retirados por não haver cena: o FEIXE de 108/118/123, a OFERTA, o PASSO e a DÚVIDA de 128; de 133 o pão, a bolsa, a tigela, as tábuas e o contraplano; de 137 a TRANCA,
//   a luz da CASA, o AFASTAR, o COCHICHO, a PORTA com tranca, o NICHO e os adereços da escrivaninha, a MÃO NO OMBRO, a PENA e o SEGURA — as regras ficam na AUDIT, sem cena)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.servo, Pr = _pose.rei;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('07')) { cards.servo.m.position.x -= 1.6; cards.servo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && _pose.pedro && Math.abs(t - 0.2) < 0.05) _pose.pedro.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('07')) { hemi.intensity *= 1 + 4 * ease(t, 18.0, 18.3); key.intensity *= 1 + 4 * ease(t, 18.0, 18.3); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('07')) camAt([SV[0], 0.6, SV[1] + 2.2], [SV[0], 0.45, SV[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('07')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.servo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.servo.m.position.x - Rt.x * (hw + 0.05), cards.servo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('07')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.servo.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('07')) { cards.servo.m.material.transparent = true; cards.servo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('13') && t > 35.0) cards.servo.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [REI[0] + 0.33, 1.15, REI[1]], CAM9_0 = () => pos(AL9, 10, 4.0, 2.45);   // (139: o corte 20 → 21, a câmera do INÍCIO do 21 [rev: de cima], o REI dos dois lados, 52,45 s)
  if (T === 'tingeCorte' && em('21')) cards.rei.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('20')) camAt(CAM9_0(), AL9, 38, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(REI[0], 0.9, REI[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 38, false); } };
  if (T === 'jumpCut14' && em('20')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('20')) orbita(0, 1, -0.22);
  if (T === 'jumpCutAnguloLimite' && em('20')) orbita(14.9, 1, -0.22);
  if (T === 'exprCorte' && em('21') && Pr && t < 52.9) Pr.e = 'falaN';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Pr) { if (em('20')) Pr.e = 'serenoSorri'; if (em('21') && t < 52.9) Pr.e = 'alegre'; }
  if (T === 'olhoCorte' && em('20') && Pr) Pr.e = 'calmo';
  if (T === 'poseSalta' && Pr) { if (em('20') && t > 52.0) Object.assign(Pr.arms, ikRamo(-1, 200, 450, -1)); if (em('21') && t < 52.75) Object.assign(Pr.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('07') && Ps && t > 18.0) Object.assign(Ps.arms, ikRamo(-1, 292, 440, -1));   // (o servo não tem barba: a mão no queixo)
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('07') && Ps) { const D = ELENCO.servo, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('servo', 300, 400), s1 = poseCartao('servo', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('23')) { brilha('pedro', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'pedro') g.position.x += 1.2; }); }
  if (T === 'bordaObj' && em('12')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('07') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('07') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('23')) { const R0 = rostoCartao('pedro'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('07') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('07') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && _pose.pedro) _pose.pedro.perg = true;
  if (T === 'arma' && em('07') && Ps) Ps.lanca = true;
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pr) { if (em('20') && t > 52.0) Object.assign(Pr.arms, ikRamo(-1, 200, 540, -1)); if (em('21') && t < 52.75) Object.assign(Pr.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('12') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('07') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('servo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('07') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('servo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('07') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('servo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pr) { if (em('20') && t > 52.0) Object.assign(Pr.arms, ikRamo(-1, 190, 640, -1)); if (em('21') && t < 52.75) Object.assign(Pr.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('07')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('12')) bordaObj(PERG, 0.0499);
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  // (139: as luzes de TODOS os do _luzMente baixam juntas — a luz de Jesus também soma no halo de Pedro, como a AUDIT mede: luzContraste128 com a lista inteira)
  const luzLim = k => { const ms = _luzMente.ks.flatMap(_luzK), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128(_luzMente.ks)[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('23') && _luzMente) _luzMente.ks.flatMap(_luzK).forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('23') && _luzMente) luzLim('pedro');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('07') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('07') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('07') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('servo'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('servo', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('02')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('02')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('07') && Ps && Math.round(t * 30) >= 541) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('servo', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('07') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('07') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('07') && Ps && t < 19.0) punW();
  if (T === 'punhosWLimite' && em('07') && Ps) { const f = Math.round(t * 30); if (f >= 540 && f <= 543) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('07') && Ps && t < 19.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('07') && Ps && t < 19.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('07') && Ps && t < 19.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('07') && Ps && t < 19.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('07') && Ps && t < 19.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  const Ph = _pose.servo, Pv = _pose.colega;
  if (T === 'maosDadas' && em('13') && Ph && Pv && t > 35.5) { const M = cards.servo.m.position.clone().lerp(cards.colega.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.servo.m.scale.x;
    const [u1, v1] = noDesenho('servo', M, 0, 0), [u2, v2] = noDesenho('colega', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['servo', 'colega']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
  testeQuebra139(T, t, em);
}
function testeQuebra2(T, t, em) {
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('23') && (T === 'glowChao' || T === 'glowChaoLimite') && t >= LUZ139_T[0]) { const kl = ease(t, ...LUZ139_T); POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('pedro', 0.47 * kl); contraluzDe('pedro', 0.39 * kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.pedro.m.position.clone().addScaledVector(Rt, 0.45), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'pedro'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}
// ═════════ [137] os casos das regras próprias (auditoria137), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Ps = _pose.servo, Pp = _pose.pedro, Pj = _pose.jesus;
  // Q1 QUIETO (07, depois de 19,6): o sábio FALA; a mão em v 559 (logo acima de 560); o olhar 0,299 (< 0,3); a cabeça 2,99 (< 3); o queixo 0,149 (< 0,15)
  if (em('02') && _quieto && Pp) {
    if (T === 'quietoFala') Pp.e = 'falaN';
    if (T === 'quietoMaoLimite') Object.assign(Pp.arms, ikBaixo(1, 470, 559));
    if (T === 'quietoOlharLimite') Pp.look = -0.299;
    if (T === 'quietoCabecaLimite') Pp.cabeca = -2.99;
    if (T === 'quietoQueixoLimite') Pp.queixo = 0.149; }
  // N2 [rev 1] a PALMA DO NÃO no CINTO (13): a pose reprovada (dobra133(1, 612): o punho em v 612) e no LIMITE (o punho em v 541, logo abaixo de 540)
  // [rev 2] o 04 não tem mais palma (o "não" é a cabeça): os casos da N2 PÕEM a palma aberta (palmas 'd', palmasK 1) no Jesus e a levam ao cinto
  const palmaJ = A => { Object.assign(Pj.arms, A); Pj.palmas = 'd'; Pj.palmasK = 1; };
  if (T === 'naoCinto' && em('04') && Pj && t > 10.85) palmaJ(dobra133(1, 612));
  // [rev · regra 140] o LIMITE com EXATAMENTE 7 quadros (> 6) com o punho em v 541 (logo abaixo de 540): os quadros 330..336 (11,00–11,20 s); a conta é UMA por quadro
  //   (antes contava em dobro e o caso passava com 4 quadros)
  if (T === 'naoCintoLimite' && em('04') && Pj) { const f = Math.round(t * 30); if (f >= 330 && f <= 336) palmaJ(ikBaixo(1, 372, 541)); }
  // [rev] o mesmo com 6 quadros (330..335): NÃO pode acusar a N2 (rodado à parte: a conta não dobra)
  if (T === 'naoCinto6' && em('04') && Pj) { const f = Math.round(t * 30); if (f >= 330 && f <= 335) palmaJ(ikBaixo(1, 372, 541)); }
  // G2 [rev 1] GLOW COM BORDA DURA (19): uma peça de glow posta com o centro NA PAREDE do fundo (a parede corta a peça numa linha, como o glow da porta reprovado) e no
  //   LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('06')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // R1 RAIVA (14): o servo com o rosto 'firme' (família da raiva) cobrando
  if (T === 'raivaServo' && em('14') && Ps) Ps.e = 'firme';
  // S1 PÔR DO SOL (08): o céu CINZA (as cores do céu trocadas pela própria luminância); no LIMITE: o céu misturado com o cinza (bissecção no próprio pixel) até R − B ficar em 39
  const cinza = (c0, k) => { const l = 0.299 * c0.r + 0.587 * c0.g + 0.114 * c0.b; return c0.clone().lerp(new THREE.Color(l, l, l), k); };
  if ((T === 'solCinza' || T === 'solLimite') && em('23') && _sol) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o quadro como o render o desenha: o céu e as nuvens no lugar)
    const U = skyMat.uniforms, T0 = U.top.value.clone(), H0 = U.hor.value.clone(), mix = k => { U.top.value.copy(cinza(T0, k)); U.hor.value.copy(cinza(H0, k)); };
    if (T === 'solCinza') mix(1); else { let lo = 0, hi = 1; for (let i = 0; i < 16; i++) { const md = (lo + hi) / 2; mix(md); const m = ceuSol137('pedro'); if (!m) break; if (m.rb >= SOL_QUENTE) lo = md; else hi = md; } mix(hi); } }
}
// ═════════ [139] os casos das regras próprias (auditoria139), cada uma com o caso no LIMITE (bissecção na PRÓPRIA medida da regra) ═════════
function testeQuebra139(T, t, em) {
  const Ps = _pose.servo, Pc = _pose.colega, Pr = _pose.rei;
  const mover = (k, dx) => { cards[k].m.position.x += dx; cards[k].m.updateMatrixWorld(true); };
  const bis = (f, alvo, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const md = (lo + hi) / 2; if (f(md) < alvo) lo = md; else hi = md; } return [lo, hi]; };   // f crescente
  // AG a MANGA: o colega afastado 0,3 m depois de agarrada (a mão fica no ar); no LIMITE: afastado até a mão ficar a 3,01% da manga
  if (T === 'agarraLonge' && em('14') && _agarra) mover('colega', 0.3);
  if (T === 'agarraLimite' && em('14') && _agarra) { const x0 = cards.colega.m.position.x, f = dx => { cards.colega.m.position.x = x0 + dx; cards.colega.m.updateMatrixWorld(true); return dTela139(maoW('servo', 1), mangaDe('colega')); };
    const [, hi] = bis(f, 0.0301, 0, 0.5); f(hi); }
  // AF a mão do servo no PESCOÇO do colega; no LIMITE: a mão levada do pescoço para fora (de lado) até ficar a 5,99% dele
  if ((T === 'maoPescoco' || T === 'maoPescocoLimite') && em('14') && Ps) { mover('colega', -0.3); const N = poseCartao('colega', 300, 410), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { const P = N.clone().addScaledVector(Rt, -s); Object.assign(Ps.arms, maoNoB('servo', 1, P)); return dTela139(maoW('servo', 1), N); };
    if (T === 'maoPescoco') f(0); else { const [lo] = bis(f, 0.0599, 0, 0.6); f(lo); } }
  // CB a palma de COBRAR alta (v 470: à altura do rosto); no LIMITE: em v 489 (logo acima de 490)
  if (T === 'cobraAlta' && em('14') && _cobra && Ps) Object.assign(Ps.arms, ikBaixo(1, 500, 470));
  if (T === 'cobraLimite' && em('14') && _cobra && Ps) Object.assign(Ps.arms, ikBaixo(1, 500, 489));
  // AL o "manda prender" com o braço erguido (a mão acima da cabeça: o gesto de mandar com força); no LIMITE: a linha ombro → mão a 30,5°
  if (T === 'apontaAlto' && em('16') && _apontaLonge && Ps) Object.assign(Ps.arms, ikBaixo(1, 520, 330));
  if (T === 'apontaLimite' && em('16') && _apontaLonge && Ps) { const r = 150, a = 30.5 * Math.PI / 180; Object.assign(Ps.arms, ikBaixo(1, OMBRO[1] + r * Math.cos(a), 455 - r * Math.sin(a))); }
  // ES a ESCOLTA: o guarda encostado no colega (0,25 m); no LIMITE: aproximado até a mão de um ficar a 7,99% do outro; e o grupo que anda POUCO (o fim puxado para trás:
  //   ganho em 33,2%)
  if (T === 'escoltaToque' && em('18') && _escolta) { cards.guarda.m.position.x = cards.colega.m.position.x + 0.25; cards.guarda.m.updateMatrixWorld(true); }
  if (T === 'escoltaToqueLimite' && em('18') && _escolta) { const xc = cards.colega.m.position.x, gl = () => escGap139('colega', 'guarda').d;
    const f = d => { cards.guarda.m.position.x = xc + d; cards.guarda.m.updateMatrixWorld(true); return gl(); }; const [lo] = bis(f, 0.0799, 0.1, 0.9); f(lo); }
  if (T === 'escoltaCurta' && em('18') && _escolta && _escolta.dx >= _escolta.d - 1e-6) { const x0 = SPx(V3(ESC0.colega[0], cards.colega.m.position.y, ESC0.colega[1]))[0], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), A0 = cards.colega.m.position.clone(), G0 = cards.guarda.m.position.clone();
    const f = s => { cards.colega.m.position.copy(A0).addScaledVector(Rt, -s); cards.guarda.m.position.copy(G0).addScaledVector(Rt, -s); cards.colega.m.updateMatrixWorld(true); cards.guarda.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.colega.m.position)[0] - x0) / W; };
    const [, hi] = bis(f, -(SAI_MIN - 0.001), 0, 1); f(hi); }
  // RO o ROLO fecha com a mão do rei SOLTA (longe); no LIMITE: a mão deslocada até 2,51% do rolo
  if (T === 'roloSemMao' && em('12') && _rolo139 && _rolo139.ativo && Pr) Object.assign(Pr.arms, { armR: SOLTO_O.armR, bendR: SOLTO_O.bendR });
  if (T === 'roloLimite' && em('12') && _rolo139 && _rolo139.ativo && Pr) { const P = _rolo139.P, f = s => { Object.assign(Pr.arms, maoNoB('rei', 1, P.clone().add(V3(0, s, 0)))); return dTela139(maoW('rei', 1), P); };
    const [, hi] = bis(f, 0.0251, 0, 0.3); f(hi); }
  // LV o servo que NÃO se levanta (fica de joelhos); no LIMITE: o fim do levantar com o joelho a meio, até a cabeça subir só 14,9% do corpo
  if (T === 'levantaNao' && em('11') && _levanta139 && Ps) Ps.aj = 1;
  if (T === 'levantaLimite' && em('11') && _levanta139 && Ps && t >= _levanta139.b) { const f = a => { Ps.aj = a; return -(_lv139[_cena] - SPx(topoCartao('servo'))[1]) / (Math.abs(SPx(poseCartao('servo', 300, 975))[1] - SPx(poseCartao('servo', 300, 150))[1]) || 1); };
    const [, hi] = bis(f, -(LEVANTA_MIN - 0.001), 0, 1); f(hi); }
  // SA o servo que mal sai (no fim, de volta para perto do começo); no LIMITE: ganho de 33,2% da largura
  if ((T === 'saiPouco' || T === 'saiLimite') && em('22') && _sai139 && _sai139.ka >= 0.999 && _sa139[_cena] !== undefined) { const X1 = cards.servo.m.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const f = s => { cards.servo.m.position.copy(X1).addScaledVector(Rt, s); cards.servo.m.updateMatrixWorld(true); return -Math.abs(SPx(cards.servo.m.position)[0] - _sa139[_cena]) / W; };
    if (T === 'saiPouco') f(0.9); else { const [, hi] = bis(f, -(SAI_MIN - 0.001), 0, 1.5); f(hi); } }
  // K9 a MESA do rei fatiada: o 06 com a câmera deslizada até a borda direita da mesa passar 0,2% para fora do quadro (bissecção na própria caixa) e a versão grosseira (0,5 m)
  if ((T === 'mesaFatiada' || T === 'mesaLimite') && em('06')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela([MESA_RG, PERG]); return c ? c.x1 : -9; };
    if (T === 'mesaFatiada') mv(-0.8); else { let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); } }
  // P5 a pele do SERVO bem mais escura (× 0,6) e no LIMITE (a 30,05 de luminância da média dos outros)
  if ((T === 'peleServo' || T === 'peleServoLimite') && em('07')) { const c0 = window._pele0 || (window._pele0 = ELENCO.servo.pele), base = new THREE.Color(c0), med = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 6;
    const poe = s => { ELENCO.servo.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.servo.pele) - med; };
    if (T === 'peleServo') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
  // E9 Jesus com o sorriso (serenoSorri) no 04 e o rei com os olhos a meio ('calmo') no 10
  if (T === 'jesusSorri' && em('04') && _pose.jesus) _pose.jesus.e = 'serenoSorri';
  if (T === 'reiCalmo' && em('10') && Pr) Pr.e = 'calmo';
  // [rev] E9 do SERVO: o serenoSorri de olhos fechados do 11 reprovado, e no LIMITE só os olhos fechados sem sorriso ('sereno', da lista FECHA)
  if (T === 'servoSorri' && em('11') && Ps && t > 30.9) Ps.e = 'serenoSorri';
  if (T === 'servoFecha' && em('11') && Ps && t > 30.9) Ps.e = 'sereno';
  // [rev] OI a palma de pé AO LADO do ombro (a do "não" de 137, u 499, v 515, reprovada como "oi") no 04; no LIMITE: o punho levado para fora até ficar 30,0x unidades
  //   além da linha do ombro (bissecção na própria medida, v 532)
  const Pjo = _pose.jesus, emNao = em('04') && Pjo && t > 10.95 && t < 11.15;
  if (T === 'naoOi' && emNao) { Object.assign(Pjo.arms, ikBaixo(1, 499, 515)); Pjo.palmas = 'd'; Pjo.palmasK = 1; }
  if (T === 'naoOiLimite' && emNao) { Pjo.palmas = 'd'; Pjo.palmasK = 1; const f = u => { Object.assign(Pjo.arms, ikBaixo(1, u, 532)); return bracoPos(Pjo.arms, 1).mao[0] - OMBRO[1]; };
    let lo = 386, hi = 470; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) > OI_FORA) hi = md; else lo = md; } f(hi); }
  // [rev 2] NG o "não" SEM balançar a cabeça (nega 0); no LIMITE da amplitude: a nega cortada em ±7,99 (< 8); no LIMITE das trocas: o 3º lobo virado para o MESMO lado
  //   do 2º (só 1 troca de lado); e a MÃO ERGUIDA no "não" (o punho em v 500, ao lado do peito) e no LIMITE (v 559,x: logo acima de 560)
  const emNg = em('04') && Pjo && _nao139 && t >= _nao139.a && t <= _nao139.b;
  if (T === 'naoSemNega' && emNg) Pjo.nega = 0;
  if (T === 'naoNegaLimite' && emNg) Pjo.nega = clamp(Pjo.nega || 0, -7.99, 7.99);
  if (T === 'naoTrocaLimite' && emNg && t - _nao139.a > 2 * Math.PI / 15) Pjo.nega = -Math.abs(Pjo.nega || 0);
  if (T === 'naoErguida' && emNg) Object.assign(Pjo.arms, ikBaixo(1, 420, 500));
  if (T === 'naoErguidaLimite' && emNg) { const f = v => { Object.assign(Pjo.arms, ikBaixo(1, 430, v)); return bracoPos(Pjo.arms, 1).mao[1]; }; let lo = 540, hi = 580; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (f(md) < NG_V - 0.05) lo = md; else hi = md; } f(lo); }
  // [rev · regras 109/139] a FAIXA da cortina rente à COROA: a régua da faixa (FAIXAS139) posta VERTICAL atrás do rei no 10, a 3,9% da largura do contorno da cabeça
  //   (o contorno da A13: o rosto ao topo da COROA, v 47), na altura do centro da cabeça — precisa acusar ARESTA vertical
  if (T === 'faixaCoroa' && em('10')) { const m = FAIXAS139[0], F0 = rostoCartao('rei'), qf = proj(F0.x, F0.y, F0.z), E0 = poseCartao('rei', 450, 292), qe = proj(E0.x, E0.y, E0.z), T0 = topoCartao('rei'), qt = proj(T0.x, T0.y, T0.z);
    const r = Math.abs(qe[0] - qf[0]) * W / 2, ry = Math.abs(qt[1] - qf[1]) * H / 2, dx = r * (1 + 0.039 * W / Math.min(r, ry)), fw2 = cam.getWorldDirection(V3(0, 0, 0)), d = F0.clone().sub(cam.position).dot(fw2) + 1.0;
    const dir = V3(qf[0] + 2 * dx / W, qf[1], 0.5).unproject(cam).sub(cam.position).normalize(), E = cam.position.clone().addScaledVector(dir, d / dir.dot(fw2));
    m.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), Math.PI / 2)); m.scale.set(2.0 / m.geometry.parameters.width, 1, 1); m.position.copy(E); m.updateMatrixWorld(true); window.__fx = { r, ry, dx }; }
  // J9 Jesus posto DENTRO da parábola (o cartão dele no salão, ao lado do rei, no 06)
  if (T === 'jesusMoldura' && em('06')) P_teste('jesus', REI[0] - 0.9, REI[1] + 0.2);
  // A13 medida no DESENHO da coroa: uma aresta horizontal de cenário 3,9% acima do topo da COROA do rei no 10 (2 cm acima do topo da cabeça desenhada seria folga
  //   grande; a coroa sobe até v 47): precisa acusar ARESTA
  if (T === 'arestaCoroa' && em('10') && _scen) { const m = (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
    if (m) { const F0 = rostoCartao('rei'), qf = proj(F0.x, F0.y, F0.z), T0 = topoCartao('rei'), qt = proj(T0.x, T0.y, T0.z), d = F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) + 1.0;
      const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(qf[0], qt[1] + 2 * 0.039 * W / H, 0.5).unproject(cam).sub(cam.position).normalize(), E = cam.position.clone().addScaledVector(dir, d / dir.dot(fw2));
      let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(8.0 / g.width, 2.0 / g.height, 0.02 / g.depth); m.position.copy(m.parent.worldToLocal(E.clone().add(V3(0, -1.0, -0.01)))); m.updateMatrixWorld(true); } }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

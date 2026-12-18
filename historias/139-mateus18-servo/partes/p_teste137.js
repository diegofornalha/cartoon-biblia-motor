// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os herdados de 128/133 REMAPEADOS para os planos da 137 e os novos [137] no fim (no LIMITE: regra 140)
//   os planos da 137: o sábio na casa 01/02/05/07/18/19 · o pôr do sol 08/09 · a rua 03/04/06/10–17/20–22. O corte com a MESMA pessoa dos dois lados: o 08 → 09 (o sábio
//   no pôr do sol, 26,4 s): os testes de corte usam esse par (sem figurante posto só para o teste)
//   (retirados por não haver cena: o FEIXE de 108/118/123, a OFERTA (O1), o PASSO (N1) e a DÚVIDA (D1) de 128, e de 133 o pão, a bolsa, a tigela, as tábuas na rocha e o
//   CONTRAPLANO E2 (_contra133) — nenhum plano da 137 tem esses adereços nem essas marcas: as regras ficam na AUDIT, mas sem cena para acusar)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Ps = _pose.sabio, Ph = _pose.homem;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('11')) { cards.sabio.m.position.x -= 1.6; cards.sabio.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('01') && Ps && Math.abs(t - 0.2) < 0.05) Ps.blink = true;
  if (T === 'fala' && em('11')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('11')) { hemi.intensity *= 1 + 4 * ease(t, 32.0, 32.3); key.intensity *= 1 + 4 * ease(t, 32.0, 32.3); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('19')) camAt([SP[0], 0.6, SP[1] + 2.2], [SP[0], 0.45, SP[1] - 1], 40, false);
  // um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 11: o sábio sozinho)
  if (T === 'fatia' && em('11')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.sabio.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.sabio.m.position.x - Rt.x * (hw + 0.05), cards.sabio.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('11')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), S = cards.sabio.m.position; P_teste('fiel', S.x - Rt.x * 0.45, S.z - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('11')) { cards.sabio.m.material.transparent = true; cards.sabio.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('13') && t > 37.0) cards.sabio.m.material.color.set('#c0a080');
  // ——— os testes de CORTE no 08 → 09 (o sábio dos dois lados, 26,4 s) ———
  const AL9 = [SS[0], 1.2, SS[1]], CAM9_0 = () => pos(AL9, 22, 3.9, 0.5);
  if (T === 'tingeCorte' && em('09')) cards.sabio.m.material.color.set('#b09070');
  // o JUMP CUT 08 → 09: o 08 com a câmera do INÍCIO do 09 e o caso no LIMITE (14% de tamanho, mesmo lugar)
  if (T === 'jumpCut' && em('08')) camAt(CAM9_0(), AL9, 36, false);
  // (a câmera gira/aproxima EM VOLTA DO SÁBIO, para ele ficar no mesmo lugar da tela)
  const orbita = (ang, k, dd) => { const F = V3(SS[0], 0.9, SS[1]), rot = v => v.applyAxisAngle(V3(0, 1, 0), ang * Math.PI / 180), C = F.clone().add(rot(V3(...CAM9_0()).sub(F)).multiplyScalar(k)), L = F.clone().add(rot(V3(...AL9).sub(F)).multiplyScalar(k));
    camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); if (dd) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); C.addScaledVector(Rt, dd); L.addScaledVector(Rt, dd); camAt([C.x, C.y, C.z], [L.x, L.y, L.z], 36, false); } };
  if (T === 'jumpCut14' && em('08')) orbita(0, 0.86, 0);
  // o JUMP CUT de MESMO ÂNGULO (regra 78): a câmera do início do 09 deslizada 0,18 m de lado no 08 (o deslocamento na tela entre 10% e 15%; o sábio do 09 está mais perto que o ancião da 133: com 0,26 m ele saía cortado), e o LIMITE: girada 14,9° (< 15°)
  if (T === 'jumpCutAngulo' && em('08')) orbita(0, 1, -0.18);
  if (T === 'jumpCutAnguloLimite' && em('08')) orbita(14.9, 1, -0.18);
  if (T === 'exprCorte' && em('09') && Ps && t < 26.9) Ps.e = 'sad';
  // os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre) e o OLHO DESENHADO de 129 ('calmo' → 'serenoN': mesma família "neutro", pálpebra diferente)
  if (T === 'olhosCorte' && Ps) { if (em('08')) Ps.e = 'serenoSorri'; if (em('09') && t < 26.9) Ps.e = 'alegre'; }
  if (T === 'olhoCorte' && em('08') && Ps) Ps.e = 'calmo';
  if (T === 'poseSalta' && Ps) { if (em('08') && t > 26.0) Object.assign(Ps.arms, ikRamo(-1, 200, 450, -1)); if (em('09') && t < 26.7) Object.assign(Ps.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('11') && Ps && t > 32.0) Object.assign(Ps.arms, ikRamo(-1, 292, 486, -1));
  // W13 no LIMITE: as duas mãos (punhos) abaixo da barba, v achado por bissecção na MESMA medida da W13 (o contorno desenhado da cabeça com a barba) até a folga ficar em 2,99%
  if (T === 'maoBarbaAberto' && em('11') && Ps) { const D = ELENCO.sabio, top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
    const s0 = poseCartao('sabio', 300, 400), s1 = poseCartao('sabio', 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const folga = v => { const A = { ...Ps.arms, ...ikRamo(-1, 290, v, -1), ...ikRamo(1, 310, v, 1) }, dv = (Ps.aceno || 0) + 58 * Math.min(1, Ps.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      return { A, d: Math.min(...[-1, 1].map(sd => { const [u, vv] = bracoPos(A, sd).mao; return (Math.hypot((u - 300) / ax, (vv - 19 - cv) / ay) - 1) * Math.min(ax, ay) * esc / W; })) }; };
    let lo = 455, hi = 640; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (folga(md).d < 0.0299) lo = md; else hi = md; } Object.assign(Ps.arms, folga(lo).A); }
  if (T === 'maoMeio' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('22')) { brilha('homem', 0.4); GLOWS.forEach(g => { if (g.userData.dono === 'homem') g.position.x += 1.2; }); }
  if (T === 'seguraLonge' && em('18')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('05')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('11') && Ps) Ps.sd = 1;
  if (T === 'ajoelhadoFora' && em('11') && Ps) { Ps.aj = 0.6; Ps.solas = true; }
  if (T === 'luzFrente' && em('22')) { const R0 = rostoCartao('homem'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('11') && Ps) Ps.e = 'firme';
  if (T === 'figuraLuz' && em('11') && Ps) Ps.luz = true;
  if (T === 'letra' && em('01') && Ps) Ps.perg = true;
  if (T === 'arma' && em('11') && Ps) Ps.lanca = true;
  if (T === 'penaAr' && em('05')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Ps) { if (em('08') && t > 26.0) Object.assign(Ps.arms, ikRamo(-1, 200, 540, -1)); if (em('09') && t < 26.7) Object.assign(Ps.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('05') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('11') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('sabio'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('07') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('sabio'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('11') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('sabio'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Ps) { if (em('08') && t > 26.0) Object.assign(Ps.arms, ikRamo(-1, 190, 640, -1)); if (em('09') && t < 26.7) Object.assign(Ps.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 07)
  if (T === 'lamparina' && em('07')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] as regras de 128 que valem aqui (K3, L1, M1, C2, T2), cada uma com o caso no LIMITE ═════════
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('01')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('05')) bordaObj(PERG, 0.0499);
  // L1: a luz atrás do homem que ora (22) a 15% e o caso no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('22') && _luzMente) _luzK('homem').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('22') && _luzMente) luzLim('homem');
  // M1: a mão do sábio no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('11') && Ps) Object.assign(Ps.arms, ikRamo(-1, 237, 538, -1));
  // C2: o braço esquerdo do sábio (11) em "<" e no LIMITE (o cotovelo 40x para dentro do ombro, bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('11') && Ps) Object.assign(Ps.arms, ikBaixo(-1, 600 - 395, 540));
  if (T === 'bracoMenorLimite' && em('11') && Ps) { const ins = u => bracoPos({ ...SOLTO_O, ...ikRamo(-1, u, 525, 1) }, -1).cot[0] - OMBRO[-1];
    let lo = 80, hi = 200; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) hi = md; else lo = md; } Object.assign(Ps.arms, ikRamo(-1, hi, 525, 1)); }
  // T2: o ARBUSTO posto atrás da cabeça do sábio no 08 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('sabio'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 1.5).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('sabio', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('08')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('08')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }

  // ═════════ [133] as regras de 133 que valem aqui (B1, B2, B2b, P3, D2, T1, K5, L5), cada uma com o caso no LIMITE ═════════
  // B1 MÃO SALTA: no 11 (o sábio parado), a partir do quadro 975 (32,5 s) a mão esquerda fica numa pose PARADA a 8% da largura da do quadro anterior; e o LIMITE: 5,05%
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('11') && Ps && Math.round(t * 30) >= 975) { const alvo = T === 'maoSalta' ? 0.08 : 0.0505, B0 = { ...SOLTO_O, ...ikBaixo(-1, 120, 560) };
    const q = A => SPx(poseCartao('sabio', ...bracoPos(A, -1).mao)), q0 = q(SOLTO_O), dd = k => { const a = q(angMix(SOLTO_O, B0, k)); return Math.hypot(a[0] - q0[0], a[1] - q0[1]) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (dd(md) >= alvo) hi = md; else lo = md; } const A = angMix(SOLTO_O, B0, hi); Object.assign(Ps.arms, { armL: A.armL, bendL: A.bendL }); }
  // B2 BRAÇOS EM W: os dois antebraços a PRUMO (o cotovelo 30° para fora); o LIMITE: os antebraços inclinados 30,9° (tan 0,599 < 0,6)
  const armW = th => { const a1 = Math.PI / 6, a2 = Math.PI - th; return { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }; };
  if (T === 'bracosW' && em('11') && Ps) Object.assign(Ps.arms, armW(0));
  if (T === 'bracosWLimite' && em('11') && Ps) Object.assign(Ps.arms, armW(30.9 * Math.PI / 180));
  // B2b PUNHOS ALTOS EM W (no 08, o sábio sem nada na mão); o LIMITE: só 4 quadros (o menor número que passa de 3)
  const punW = () => { const a1 = 0.349, a2 = Math.PI - Math.acos(35 / 120); Object.assign(Ps.arms, { armR: a1, bendR: a2 - a1, armL: a1, bendL: a2 - a1 }); };
  if (T === 'punhosW' && em('08') && Ps && t < 25.0) punW();
  if (T === 'punhosWLimite' && em('08') && Ps) { const f = Math.round(t * 30); if (f >= 700 && f <= 703) punW(); }
  // P3 PUNHOS JUNTOS no meio do peito (no 08): as mãos a 40 uma da outra; o LIMITE: a 59 (< 60)
  if (T === 'punhosJuntos' && em('08') && Ps && t < 25.0) Object.assign(Ps.arms, ikRamo(-1, 280, 540, -1), ikRamo(1, 320, 540, 1));
  if (T === 'punhosJuntosLimite' && em('08') && Ps && t < 25.0) Object.assign(Ps.arms, ikRamo(-1, 270.5, 540, -1), ikRamo(1, 329.5, 540, 1));
  // D2 DAR DE OMBROS (no 08): a palma esquerda para cima com a mão SOLTA no quadril; e os LIMITES: a palma no quadril em v 601 (> 600); as duas palmas em v 531 (> 530)
  if (T === 'darOmbros' && em('08') && Ps && t < 25.0) Ps.concha = 'e';
  if (T === 'darOmbrosLimite' && em('08') && Ps && t < 25.0) { Object.assign(Ps.arms, ikBaixo(-1, 130, 601)); Ps.concha = 'e'; }
  if (T === 'darOmbros2Limite' && em('08') && Ps && t < 25.0) { Object.assign(Ps.arms, ikBaixo(-1, 150, 531), ikBaixo(1, 450, 531)); Ps.concha = true; }
  // T1 (herdada) a MÃO NO OMBRO do 21: o alvo 0,26 m abaixo do ombro (TESTE === 'ombro10' em maoOmbro); e MÃOS DADAS (no 20): as mãos dos dois juntas entre eles à altura
  //   da cintura (_maos refeito com a pose nova, como pessoa() faz)
  const Pv = _pose.vizinho;
  if (T === 'maosDadas' && em('20') && Ph && Pv) { const M = cards.homem.m.position.clone().lerp(cards.vizinho.m.position, 0.5); M.y = (1000 - 560) * 0.002 * cards.homem.m.scale.x;
    const [u1, v1] = noDesenho('homem', M, 0, 0), [u2, v2] = noDesenho('vizinho', M, 0, 0); Object.assign(Ph.arms, ikBaixo(1, u1, v1)); Object.assign(Pv.arms, ikBaixo(-1, u2, v2));
    for (const k of ['homem', 'vizinho']) _maos[k] = [-1, 1].map(sd => poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao)); }
  testeQuebra2(T, t, em);
  testeQuebra137(T, t, em);
}
function testeQuebra2(T, t, em) {
  // K5 o NICHO da lamparina no 07 com a câmera deslizada até a borda dele passar 0,2% para fora do quadro (bissecção na própria caixa)
  if (T === 'nichoLimite' && em('07')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(NICHO); return c ? c.x0 : 9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) < -1.002) hi = md; else lo = md; } mv(hi); }
  // K5 nos adereços da ESCRIVANINHA (no 02 o vasinho saía cortado com a câmera girada -13°): no 02, a câmera deslizada para a esquerda (bissecção) até a borda direita do
  //   adereço passar 0,2% da borda do quadro (x1 = 1,002): 'vasoLimite', 'tinteiroLimite', 'pergaminhoLimite'; e 'vasoAntes', a câmera do 02 da versão reprovada (−13°)
  const K5E = { vasoLimite: 'o vaso', tinteiroLimite: 'o tinteiro', pergaminhoLimite: 'o pergaminho' };
  if (K5E[T] && em('02')) { const ms = PECAS_K5().find(([n]) => n === K5E[T])[1], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone();
    const mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela(ms); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > 1.002) lo = md; else hi = md; } mv(lo); }
  if (T === 'vasoAntes' && em('02')) { const alS = [SQ[0] + 0.25, 1.2, SQ[1]]; camMove(t, 4.6, 6.45, pos(alS, -13, 4.1, 0.1), pos(alS, -13, 3.95, 0.1), alS, alS, 40); }
  // L5 a luz atrás do homem que ora (22) SEM a subida das peças (glowSemChao desfeito: a peça de baixo do contraluz atravessa o chão) e no LIMITE (a força baixada por
  //   bissecção na própria medida até o degrau ficar em 8,0–8,3)
  if (em('22') && (T === 'glowChao' || T === 'glowChaoLimite') && t >= LUZ137_T[0]) { const kl = ease(t, ...LUZ137_T); POOLS.p.forEach(m => { m.visible = false; }); _gi.p = 0; luzAtras('homem', kl); contraluzDe('homem', kl);
    { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cards.homem.m.position.clone().addScaledVector(Rt, 0.75), m = glowT('p', P.x, 0.25, P.z, 0.9, 0.5 * kl, 1.4); if (m) m.userData.luzDe = 'homem'; }   // (uma peça do contraluz ao LADO dele, à vista, com a borda de baixo ATRAVESSANDO o chão, como no render reprovado de 133)
    if (T === 'glowChaoLimite') { const ms = POOLS.p.filter(m => m.visible), o0 = ms.map(m => m.material.opacity); let lo = 0, hi = 1;
      for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; ms.forEach((m, k) => m.material.opacity = o0[k] * md); const d = degrauGlow133(); if (d && d.v >= 8.0) hi = md; else lo = md; }
      ms.forEach((m, j) => m.material.opacity = o0[j] * hi); } }
}
// ═════════ [137] os casos das regras próprias (auditoria137), cada uma com o caso no LIMITE ═════════
function testeQuebra137(T, t, em) {
  const Ps = _pose.sabio;
  // Q1 QUIETO (07, depois de 19,6): o sábio FALA; a mão em v 559 (logo acima de 560); o olhar 0,299 (< 0,3); a cabeça 2,99 (< 3); o queixo 0,149 (< 0,15)
  if (em('07') && _quieto && Ps) {
    if (T === 'quietoFala') Ps.e = 'falaN';
    if (T === 'quietoMaoLimite') Object.assign(Ps.arms, ikBaixo(1, 470, 559));
    if (T === 'quietoOlharLimite') Ps.look = 0.299;
    if (T === 'quietoCabecaLimite') Ps.cabeca = 2.99;
    if (T === 'quietoQueixoLimite') Ps.queixo = 0.149; }
  // K7 a TRANCA (18): andando SEM a mão (o registro tirado); a mão a 2,51% da ponta (a trave deslocada de lado, bissecção na própria medida); a trave FORA do suporte (19);
  //   e não trancada depois de "porta": a ponta esquerda a 4,9 cm do suporte da esquerda (o limite é 5 cm)
  if (T === 'trancaSemMao' && em('18')) for (let i = _segura.length - 1; i >= 0; i--) if (_segura[i].nome === 'tranca') _segura.splice(i, 1);
  if (T === 'trancaMaoLimite' && em('18') && _segura.find(s => s.nome === 'tranca')) { const x0 = TRANCA.position.x, Hm = maoW('sabio', -1), mv = dx => { TRANCA.position.x = x0 + dx; TRANCA.updateMatrixWorld(true); return dTela137(Hm, pontaTranca()); };
    const sd = mv(0.01) > mv(-0.01) ? 1 : -1; let lo = 0, hi = 0.5; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (mv(sd * md) >= 0.0251) hi = md; else lo = md; } mv(sd * hi); }
  if (T === 'trancaSemApoio' && em('19')) { TRANCA.position.x += 1.5; TRANCA.updateMatrixWorld(true); }
  if (T === 'trancaAbertaLimite' && em('19')) { TRANCA.position.x = DX - TR_S - 0.05 + TR_L / 2 + 0.001; TRANCA.updateMatrixWorld(true); }
  // L6 [rev 1] a LUZ DA CASA (16): a luz que NÃO baixa (o escurecimento desfeito) e no LIMITE (no fim, a luz devolvida por bissecção no próprio pixel até a queda ficar
  //   logo abaixo de 12)
  if (T === 'casaNaoBaixa' && em('16') && _luzCasa) { const fl = lerp(1, CASA_16, _luzCasa.k); hemi.intensity /= fl; key.intensity /= fl; }   // (só a queda desfeita: a sala fica na luz do começo)
  if (T === 'casaLimite' && em('16') && _luzCasa && _luzCasa.k >= 0.999 && _lc137[_cena] !== undefined) { const h0 = hemi.intensity, k0 = key.intensity, poe = f => { hemi.intensity = h0 * f; key.intensity = k0 * f; };
    let lo = 1, hi = 1 / CASA_16; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; poe(md); if (_lc137[_cena] - lumQuadro137() >= LUZ_CASA_MIN) lo = md; else hi = md; } poe(hi); }
  // N2 [rev 1] a PALMA DO NÃO no CINTO (13): a pose reprovada (dobra133(1, 612): o punho em v 612) e no LIMITE (o punho em v 541, logo abaixo de 540)
  if (T === 'naoCinto' && em('13') && Ps && Ps.palmas && t > 37.7) Object.assign(Ps.arms, dobra133(1, 612));
  if (T === 'naoCintoLimite' && em('13') && Ps && Ps.palmas && t > 37.7) Object.assign(Ps.arms, ikBaixo(1, 499, 541));
  // G2 [rev 1] GLOW COM BORDA DURA (19): uma peça de glow posta com o centro NA PAREDE do fundo (a parede corta a peça numa linha, como o glow da porta reprovado) e no
  //   LIMITE (a força baixada por bissecção na própria medida até o salto ficar em 12,0–12,3)
  if ((T === 'glowDuro' || T === 'glowDuroLimite') && em('19')) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0.45, 0.35), cam);
    const h = rc.intersectObjects(scene.children, true).find(x => x.object.isMesh && visivel(x.object) && !Object.values(cards).some(c => deQuem(x.object, c.m)) && !(x.object.material && x.object.material.transparent));
    if (h) { const m = glowT('q', h.point.x, h.point.y, h.point.z, 0.9, 0.8, 0.9);
      if (m && T === 'glowDuroLimite') { let lo = 0, hi = 0.8; for (let i = 0; i < 20; i++) { const md = (lo + hi) / 2; m.material.opacity = md; const g = bordaGlow137(); if (g && g.v >= GLOW_DURO) hi = md; else lo = md; } m.material.opacity = hi; } } }
  // A3 AFASTAR (15): os dois cartões trazidos um para o outro no fim (bissecção na própria medida: o ganho em 33,2%, < 1/3); o homem olhando para longe só 0,299
  if (T === 'afastaLimite' && em('15') && _afasta && _afasta.dx >= AMIGOS_D - 1e-6) { const [a, b] = _afasta.ks, A0 = cards[a].m.position.clone(), B0 = cards[b].m.position.clone(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const a0 = SPx(V3(AMIGOS0[a][0], 0, AMIGOS0[a][1]))[0], b0 = SPx(V3(AMIGOS0[b][0], 0, AMIGOS0[b][1]))[0];
    const g = s => { cards[a].m.position.copy(A0).addScaledVector(Rt, s); cards[b].m.position.copy(B0).addScaledVector(Rt, -s); cards[a].m.updateMatrixWorld(true); cards[b].m.updateMatrixWorld(true);
      return (Math.abs(SPx(cards[a].m.position)[0] - SPx(cards[b].m.position)[0]) - Math.abs(a0 - b0)) / W; };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (g(md) >= AFASTA_MIN - 0.001) lo = md; else hi = md; } g(hi); }
  if (T === 'afastaOlharLimite' && em('15') && _pose.homem && t > AFASTA_T[0] + 0.2) _pose.homem.look = -0.299;
  // C1 COCHICHO (14): o caluniador 0,6 m para longe; no LIMITE (deslizado de lado até 1,301 × a soma dos raios); olhando para o vizinho só 0,299
  const rCo = () => { const { de, para } = _cochicho, qa = SPx(rostoCartao(de)), qb = SPx(rostoCartao(para)), r = k => { const a = SPx(rostoCartao(k)), b = SPx(rostoCartao(k, 150, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    return Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) / (r(de) + r(para)); };
  if (T === 'cochichoLonge' && em('14') && _cochicho) { cards.falador.m.position.x += 0.6; cards.falador.m.updateMatrixWorld(true); }
  if (T === 'cochichoLimite' && em('14') && _cochicho) { const X0 = cards.falador.m.position.x, mv = dx => { cards.falador.m.position.x = X0 + dx; cards.falador.m.updateMatrixWorld(true); return rCo(); };
    let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (mv(md) > COCHICHO_MAX + 0.001) hi = md; else lo = md; } mv(hi); }
  if (T === 'cochichoOlharLimite' && em('14') && _pose.falador) _pose.falador.look = -0.299;
  // R1 RAIVA (12): o homem com o rosto 'firme' (família da raiva) na discussão
  if (T === 'raivaHomem' && em('12') && _pose.homem) _pose.homem.e = 'firme';
  // S1 PÔR DO SOL (08): o céu CINZA (as cores do céu trocadas pela própria luminância); no LIMITE: o céu misturado com o cinza (bissecção no próprio pixel) até R − B ficar em 39
  const cinza = (c0, k) => { const l = 0.299 * c0.r + 0.587 * c0.g + 0.114 * c0.b; return c0.clone().lerp(new THREE.Color(l, l, l), k); };
  if ((T === 'solCinza' || T === 'solLimite') && em('08') && _sol) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);   // (o quadro como o render o desenha: o céu e as nuvens no lugar)
    const U = skyMat.uniforms, T0 = U.top.value.clone(), H0 = U.hor.value.clone(), mix = k => { U.top.value.copy(cinza(T0, k)); U.hor.value.copy(cinza(H0, k)); };
    if (T === 'solCinza') mix(1); else { let lo = 0, hi = 1; for (let i = 0; i < 16; i++) { const md = (lo + hi) / 2; mix(md); const m = ceuSol137('sabio'); if (!m) break; if (m.rb >= SOL_QUENTE) lo = md; else hi = md; } mix(hi); } }
  // K8 PORTA FATIADA: o 02 com a câmera da versão reprovada (+6° → +4°: a porta cortada na borda esquerda); no LIMITE: no 19 a câmera deslizada até a borda direita da porta
  //   entrar 0,2% no quadro (bissecção na própria caixa)
  if (T === 'portaFatiada' && em('02')) { const alS = [SQ[0] + 0.25, 1.2, SQ[1]]; camMove(t, 4.6, 6.45, pos(alS, 6, 4.1, 0.1), pos(alS, 4, 3.95, 0.1), alS, alS, 40); }
  if (T === 'portaLimite' && em('19') && visivel(PORTA_C)) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), L0 = _alvo.clone(), mv = dx => { cam.position.copy(P0).addScaledVector(Rt, dx); cam.lookAt(L0.clone().addScaledVector(Rt, dx)); cam.updateMatrixWorld(true); const c = caixaTela([PORTA_C, TRANCA]); return c ? c.x1 : -9; };
    let lo = -4, hi = 0; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (mv(md) > -0.998) lo = md; else hi = md; } mv(lo); }
  // P4 PELE (qualquer plano: a medida é na cor do elenco): o homem bem mais escuro (×0,6) e no LIMITE (a 30,05 de luminância da média dos outros)
  if ((T === 'peleEscura' || T === 'peleLimite') && em('03')) { const c0 = window._pele0 || (window._pele0 = ELENCO.homem.pele), base = new THREE.Color(c0), med = ['sabio', 'vizinho'].map(k => lumHex(ELENCO[k].pele)).reduce((a, b) => a + b, 0) / 2;
    const poe = s => { ELENCO.homem.pele = '#' + base.clone().multiplyScalar(s).getHexString(); return lumHex(ELENCO.homem.pele) - med; };
    if (T === 'peleEscura') poe(0.6); else { let lo = 0.3, hi = 1; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; if (poe(md) < -30.05) lo = md; else hi = md; } poe(lo); } }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const BARBA_V = 495;

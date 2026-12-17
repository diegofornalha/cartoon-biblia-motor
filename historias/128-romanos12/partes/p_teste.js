// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os de 118/108/123 REMAPEADOS para os planos da 128 e os novos [128] no fim (no LIMITE: regra 140)
//   os planos da 128: Paulo na casa 01/03/04/07/08/14/15/17 · a rua 02/09/16 · a estrada 05/06 (o FEIXE no fiel)/10/11/12/13/18
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pp = _pose.paulo;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('07')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('04') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('04') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('14') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('04') && Pp && Math.abs(t - 9.65) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('08')) { hemi.intensity *= 1 + 4 * ease(t, 20.5, 20.8); key.intensity *= 1 + 4 * ease(t, 20.5, 20.8); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // [123] um figurante posto SÓ para o teste: fatia na borda, cabeças encostadas, translúcido (no 08: Paulo sozinho)
  if (T === 'fatia' && em('08')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('08')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('08')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('14') && t > 38.5) cards.paulo.m.material.color.set('#c0a080');
  if (T === 'tingeCorte' && em('08')) cards.paulo.m.material.color.set('#b09070');   /* o corte 07 → 08: Paulo nos dois planos */
  // o JUMP CUT 07 → 08: o 08 com a câmera do FIM do 07 (a camA: yaw 12, 6,25 m) e o caso no LIMITE (14% de tamanho, mesmo lugar)
  const alA = [PQ[0] + 0.15, 1.1, PQ[1]];
  if (T === 'jumpCut' && em('08')) camAt(pos(alA, 12, 6.25, 0.05), alA, 34, false);
  if (T === 'jumpCut14' && em('08')) camAt(pos(alA, 12, 6.25 / 0.86, 0.05), alA, 34, false);
  // [128] o JUMP CUT de MESMO ÂNGULO (regra 78, portado de 120/122): a câmera do fim do 07 deslizada 0,26 m de lado (Paulo anda ~12% < 15%, mas ≥ 10%: a regra de tamanho/lugar
  //   não pega) e o caso no LIMITE: a câmera girada 14,9° (< 15°)
  const deslizaJC = (yaw, dd) => { camAt(pos(alA, yaw, 6.25, 0.05), alA, 34, false); const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P = cam.position.clone().addScaledVector(Rt, dd), L = V3(...alA).addScaledVector(Rt, dd); camAt([P.x, P.y, P.z], [L.x, L.y, L.z], 34, false); };
  if (T === 'jumpCutAngulo' && em('08')) deslizaJC(12, 0.26);
  if (T === 'jumpCutAnguloLimite' && em('08')) deslizaJC(12 + 14.9, 0.26);
  if (T === 'exprCorte' && em('08') && Pp && t < 20.0) Pp.e = 'sad';
  // [128 rev 2] os OLHOS que abrem no corte com a MESMA família (serenoSorri → alegre: o 05 → 06 da revisão 1) PRECISAM falhar
  if (T === 'olhosCorte' && em('06') && t < 13.8 && _pose.fiel) _pose.fiel.e = 'alegre';
  if (T === 'poseSalta' && Pp) { if (em('07') && t > 19.4) Object.assign(Pp.arms, ikRamo(-1, 200, 450, -1)); if (em('08') && t < 20.0) Object.assign(Pp.arms, { ...SOLTO_O }); }
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('14') && Pp && t > 38.0) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('08') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));   // [rev 1 de 123] perto do LIMITE (v 495)
  if (T === 'maoMeio' && em('14') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('18')) GLOWS.forEach(g => { if (g.userData.dono === 'fiel') g.position.x += 1.2; });
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('14')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('14') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('08') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('17')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('08') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('08') && Pp) Pp.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('08') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('07')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'poseSalta61' && Pp) { if (em('07') && t > 19.4) Object.assign(Pp.arms, ikRamo(-1, 200, 540, -1)); if (em('08') && t < 20.0) Object.assign(Pp.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'roloCortado' && em('14') && visivel(PERG)) bordaX([PERG], 1.02);
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('17') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('08') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('17') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pp) { if (em('07') && t > 19.4) Object.assign(Pp.arms, ikRamo(-1, 190, 640, -1)); if (em('08') && t < 20.0) Object.assign(Pp.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // o FEIXE (os casos de 108/118/123, agora no plano 06 da 128: o feixe sobre o FIEL na estrada, FEIXE_T1 = 13,95: chega em 14,95, a poça em 15,35)
  if (T === 'haloAntes' && em('06') && t < 14.6) brilha('fiel', 0.02);
  const _largos = () => _feixe ? _feixe.ms.filter(m => m.userData.feixe === 'largo') : [];
  const _laranja = (f = 2.5) => _largos().forEach(m => { m.material.color.set('#ffc000'); m.material.opacity = Math.min(1, m.material.opacity * f); });
  if (T === 'colunaCinza' && em('06') && _feixe) _feixe.ms.forEach(m => m.material.color.set('#b0b8ff'));
  if (T === 'colunaNeutra' && em('06')) _laranja();
  if (T === 'colunaBranca' && em('06') && _feixe) { _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * 3)); _feixe.ms.filter(m => m.userData.feixe === 'meio').forEach(m => m.material.opacity *= 0.1); }
  if (T === 'colunaTubo' && em('06') && _feixe) { _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * TUBO[0])); _feixe.ms.filter(m => m.userData.feixe === 'meio').forEach(m => m.material.opacity *= TUBO[1]); }
  if (T === 'colunaDescendo' && em('06') && t < 14.9) _laranja();
  if (T === 'colunaLaranja' && em('06')) _largos().forEach(m => { m.material.color.set('#ff7a1a'); m.material.opacity = Math.min(1, m.material.opacity * 2.5); });
  if (T === 'pocaSem' && em('06') && t > 15.4) POCA_H.visible = false;
  if ((T === 'cone' || T === 'coneLimite') && em('06') && _feixe) { const hw = Math.max(..._feixe.ms.map(m => 0.4 * m.scale.x)), s = ESC.moco || 1, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const dx = T === 'cone' ? 0.5 : hw + 0.25 * s - 0.02; P_teste('moco', FE[0] - Rt.x * dx, FE[1] - Rt.z * dx); }   // no limite: o corpo do moço 2 cm DENTRO da meia-largura do feixe
  // B7: a luz de Deus fraca (todas as peças a 15%) e o caso no LIMITE (o fator achado por bissecção no próprio pixel: o halo em 39,5–40 < 40)
  const _luzes = () => [...(_feixe ? _feixe.ms : []), ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'fiel' || g.userData.luzDe === 'fiel'))];
  if (T === 'luzFraca' && em('06') && _feixe && _feixe.kd >= 0.999) _luzes().forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzFracaLimite' && em('06') && _feixe && _feixe.kd >= 0.999) { const ms = _luzes(), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const c = feixeContraste(); if (c.halo == null) break; if (c.halo < FEIXE_CONTRASTE - 0.5) lo = md; else hi = md; }
    poe(lo); }
  // B9: a POÇA ligada mas FRACA (×0,15) e o caso no LIMITE (bissecção no próprio pixel: 39,5–40 < 40)
  if (T === 'pocaFraca' && em('06') && _feixe && _feixe.kd >= 0.999 && t >= _feixe.tPoca) POCA_H.material.opacity *= 0.15;
  if (T === 'pocaFracaLimite' && em('06') && _feixe && _feixe.kd >= 0.999 && t >= _feixe.tPoca) { const o0 = POCA_H.material.opacity, poe = f => POCA_H.material.opacity = o0 * f;
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = pocaContraste(); if (v == null) break; if (v < POCA_CONTRASTE - 0.5) lo = md; else hi = md; }
    poe(lo); }
  // B8: a lamparina volta ao quadro (um plano da casa: o 08)
  if (T === 'lamparina' && em('08')) { LAMPA2.visible = true; CHAMA2.visible = true; }

  // ═════════ [128] os casos das regras novas (K3, A1, L1, M1, N1, D1), cada uma com o caso no LIMITE ═════════
  // K3: a câmera desliza de lado até o objeto DESENHADO ficar a 'alvo' da borda mais perto (bissecção na própria medida objBorda128: o resultado fica logo ABAIXO do alvo)
  const bordaObj = (O, alvo) => { const c = cenaTela128([O]); if (!c) return; const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), P0 = cam.position.clone(), sd = (c.x0 + c.x1) / 2 < W / 2 ? 1 : -1;
    const m = dx => { cam.position.copy(P0).addScaledVector(Rt, sd * dx); cam.updateMatrixWorld(true); return objBorda128(O); };
    let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, v = m(md); if (v === null || v < alvo) hi = md; else lo = md; } m(hi); };
  if (T === 'k3Pena' && em('01')) bordaObj(PENA, 0.03);
  if (T === 'k3PenaLimite' && em('01')) bordaObj(PENA, 0.0499);
  if (T === 'k3PergLimite' && em('04')) bordaObj(PERG, 0.0499);
  if (T === 'k3PaoLimite' && em('09') && visivel(PAO12.m)) bordaObj(PAO12.m, 0.0499);
  // A1: o pão à vista sem mão (tira o registro dele) e o pão com DOIS donos (o caso no limite de "exatamente um": um a mais)
  if (T === 'paoSemMao' && em('09')) for (let i = _segura.length - 1; i >= 0; i--) if (_segura[i].nome === 'pão') _segura.splice(i, 1);
  if (T === 'paoDoisDonos' && em('09')) { const s = _segura.find(sg => sg.nome === 'pão'); if (s) _segura.push({ ...s, P: s.P.clone() }); }
  // L1: a luz da renovação (13) a 15% e os casos no LIMITE: o fator achado por bissecção no próprio pixel (luzContraste128) que deixa o melhor ponto em 39,5–40 (< 40)
  const _luzK = k => Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const luzLim = k => { const ms = _luzK(k), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = luzContraste128([k])[k]; if (v == null) break; if (v < LUZ_CONTRASTE - 0.5) lo = md; else hi = md; } poe(lo); };
  if (T === 'luzMenteFraca' && em('13') && _luzMente) _luzK('fiel').forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzMenteLimite' && em('13') && _luzMente) luzLim('fiel');
  if (T === 'luzRuaLimite' && em('16') && _luzMente) luzLim('moco');
  if (T === 'luzDentroLimite' && em('18') && _luzMente) luzLim('fiel');
  // M1: a mão de Paulo no meio do peito, e no CANTO da caixa (u 237, v 538: 2 unidades para dentro)
  if (T === 'maoPeito' && em('08') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('08') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));
  // N1: um fora de fase (0,5 rad) e no LIMITE (a menor diferença acima da tolerância); um andando para TRÁS e no LIMITE (vx = 0); o fiel que devia estar parado e anda
  if (T === 'passoFase' && em('10') && _pose.povo2) _pose.povo2.walk += 0.5;
  if (T === 'passoFaseLimite' && em('10') && _pose.povo2) _pose.povo2.walk += 2 * PASSO_TOL;
  // N1 (rev 1 v129: a direção MEDIDA na tela): o moço anda para TRÁS no cartão desenhado; e o LIMITE: ele acompanha a câmera (Δx na tela = 0 px)
  if (T === 'andaContra' && em('10')) { cards.moco.m.position.x -= 1.2 * (t - 26.3); cards.moco.m.updateMatrixWorld(true); }
  if (T === 'andaContraLimite' && em('10')) { const c0 = pos([MX + DXA - 1.45, 1.0, ZE], 0, 9.15, 0.5); cards.moco.m.position.x = ANDA_X0.moco + (cam.position.x - c0[0]); cards.moco.m.updateMatrixWorld(true); }
  if (T === 'paradoAnda' && em('11') && _anda && _anda.parado && _pose.fiel) Object.assign(_pose.fiel, { anda: true, ...passo(t, ANDA_F) });
  // [rev 1 v129] O1: a OFERTA com o gesto da DÚVIDA (CONCHA_B); no LIMITE (as mãos da CONCHA_B 59 unidades mais altas: 59 < 60); a mão na cintura (v 521 > 520);
  //   o rosto quase erguido (0,29 < 0,3); sem sorriso; e a DÚVIDA (12) com o gesto da OFERTA
  const fp = _pose.fiel;
  if (T === 'ofertaDuvida' && em('06') && fp) Object.assign(fp.arms, { ...CONCHA_B });
  if (T === 'ofertaDuvidaLimite' && em('06') && fp) Object.assign(fp.arms, ikBaixo(-1, 125, 545 - 59), ikBaixo(1, 475, 545 - 59));
  if (T === 'ofertaCintura' && em('06') && fp) Object.assign(fp.arms, ikRamo(-1, 115, 521, 1), ikRamo(1, 485, 521, -1));
  if (T === 'ofertaSemErguer' && em('06') && fp) fp.ergue = 0.29;
  if (T === 'ofertaSemSorriso' && em('06') && fp) fp.e = 'serenoN';
  if (T === 'duvidaOferta' && em('12') && _duvida && t >= _duvida.desde && _pose.moco) Object.assign(_pose.moco.arms, { ...OFERTA });
  // [rev 1 v129] C2: o braço do pão em "<" (o PAO12_GUARDA antigo, [395, 540]) e no LIMITE (o cotovelo 40,0x para dentro do ombro, achado por bissecção no alvo da mão)
  if (T === 'bracoMenor' && em('09') && t > 25.0 && _pose.pobre) Object.assign(_pose.pobre.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('09') && t > 25.0 && _pose.pobre) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(_pose.pobre.arms, ikRamo(1, lo, 525, -1)); }
  // [rev 1 v129] T2: o ARBUSTO posto atrás da cabeça do moço no 12 e no LIMITE (deslizado de lado até a folga ficar em 0,59 raio: bissecção na própria medida)
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao('moco'), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = () => Math.min(...arb().children.map(m => copaFolga128('moco', m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('12')) poeArb(0);
  if (T === 'copaCabecaLimite' && em('12')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb(md); if (folgaArb() < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb(lo); }
  // D1: a mulher SORRINDO na dúvida; e o LIMITE: os dois só neutros (ninguém lê dúvida)
  if (T === 'duvidaAlegre' && em('12') && _duvida && t >= _duvida.desde && _pose.povo2) _pose.povo2.e = 'alegre';
  if (T === 'duvidaNeutra' && em('12') && _duvida && t >= _duvida.desde) for (const k of _duvida.ks) if (_pose[k]) _pose[k].e = 'serenoN';
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const TUBO = [2.5, 1], BARBA_V = 495;

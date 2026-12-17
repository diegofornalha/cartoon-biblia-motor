// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os de 118/108 mapeados para os planos da 123 e os novos [123] no fim (no LIMITE: regra 140)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const Pp = _pose.paulo;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('11')) { cards.paulo.m.position.x -= 1.6; cards.paulo.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('06') && Pp) Object.assign(Pp.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('06') && Pp) Object.assign(Pp.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('15') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('06') && Pp && Math.abs(t - 9.65) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('09')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('07')) { hemi.intensity *= 1 + 4 * ease(t, 13.0, 13.3); key.intensity *= 1 + 4 * ease(t, 13.0, 13.3); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) camAt([PQ[0], 0.6, PQ[1] + 2.2], [PQ[0], 0.45, PQ[1] - 1], 40, false);
  // [123] um figurante posto SÓ para o teste (a história só tem Paulo): fatia na borda, cabeças encostadas, translúcido
  if (T === 'fatia' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = cam.position.distanceTo(cards.paulo.m.position), hw = d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; P_teste('fiel', cards.paulo.m.position.x - Rt.x * (hw + 0.05), cards.paulo.m.position.z - Rt.z * (hw + 0.05)); }
  if (T === 'cabecas' && em('09')) { const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); P_teste('fiel', PQ[0] - Rt.x * 0.45, PQ[1] - Rt.z * 0.45 - 0.05); }
  if (T === 'translucido' && em('09')) { cards.paulo.m.material.transparent = true; cards.paulo.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('17') && t > 42.5) cards.paulo.m.material.color.set('#c0a080');
  if (T === 'tingeCorte' && em('12')) cards.paulo.m.material.color.set('#b09070');   /* o corte 11 → 12: Paulo nos dois planos */
  const al02 = [PQ[0] + 0.15, 1.2, PQ[1]];
  if (T === 'jumpCut' && em('12')) camAt(pos(al02, 18, 3.6, 0.05), al02, 34, false);   // o 12 com a câmera do FIM do 11
  if (T === 'exprCorte' && em('12') && Pp && t < 25.1) Pp.e = 'sad';
  if (T === 'poseSalta' && em('12') && Pp && t < 25.1) Object.assign(Pp.arms, { ...SOLTO_O });
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('15') && Pp && t > 33.5) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('09') && Pp) Object.assign(Pp.arms, ikRamo(-1, 290, BARBA_V, -1), ikRamo(1, 310, BARBA_V, 1));   // [rev 1] perto do LIMITE (v 495; era 485)
  if (T === 'maoMeio' && em('15') && Pp) Object.assign(Pp.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('17')) GLOWS.forEach(g => { if (g.userData.dono === 'paulo') g.position.x += 1.2; });
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('14')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('15') && Pp) Pp.sd = 1;
  if (T === 'ajoelhadoFora' && em('09') && Pp) { Pp.aj = 0.6; Pp.solas = true; }
  if (T === 'luzFrente' && em('17')) { const R0 = rostoCartao('paulo'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'raiva' && em('11') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('09') && Pp) Pp.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('09') && Pp) Pp.lanca = true;
  if (T === 'penaAr' && em('13')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  if (T === 'roloSemMao' && em('14') && _fechaRolo && _fechaRolo.ativo) _fechaRolo.P = _fechaRolo.P.clone().add(V3(0.25, 0, 0));
  // ——— casos no LIMITE (regra 140) herdados ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'poseSalta61' && Pp) { if (em('11') && t > 24.6) Object.assign(Pp.arms, ikRamo(-1, 200, 540, -1)); if (em('12') && t < 25.1) Object.assign(Pp.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'jumpCut14' && em('12')) camAt(pos(al02, 18, 3.6 / 0.86, 0.05), al02, 34, false);   // o 11 termina em yaw 18, d 3,6: 1 − 0,86 = 14% de tamanho, mesmo lugar
  if (T === 'roloCortado' && em('15') && visivel(PERG)) bordaX([PERG], 1.02);
  if (T === 'obj19Pequeno' && em('14')) { const al = [PQ[0] + 0.15, 1.15, PQ[1] + 0.15]; camAt(cAng(al, 11, 7.4, 24), al, 38, false); }
  if (T === 'arestaCenario' && em('17') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('paulo'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('11') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('17') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pp) { if (em('11') && t > 24.6) Object.assign(Pp.arms, ikRamo(-1, 190, 640, -1)); if (em('12') && t < 25.1) Object.assign(Pp.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // o FEIXE (os casos de 108/118, agora no plano 17 da 123: o feixe sobre Paulo na casa escurecida)
  if (T === 'haloAntes' && em('17') && t < 40.45) brilha('paulo', 0.02);
  const _largos = () => _feixe ? _feixe.ms.filter(m => m.userData.feixe === 'largo') : [];
  if (T === 'colunaCinza' && em('17') && _feixe) _feixe.ms.forEach(m => m.material.color.set('#b0b8ff'));
  const _laranja = (f = 2.5) => _largos().forEach(m => { m.material.color.set('#ffc000'); m.material.opacity = Math.min(1, m.material.opacity * f); });
  if (T === 'colunaNeutra' && em('17')) _laranja();
  if (T === 'colunaBranca' && em('17') && _feixe) { _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * 3)); _feixe.ms.filter(m => m.userData.feixe === 'meio').forEach(m => m.material.opacity *= 0.1); }   // [123] na parede escura o ×2,5 de 118 não estoura: o TUBO (bordas fortes, miolo apagado) é o que a regra pega
  // [rev 1] o TUBO de neon (o caso de 118): a parede CLARA (o plano 17 sem escurecer: TESTE colunaTubo no p_render) e as peças largas ×2,5: a borda MAIS CLARA/ESTOURADA (o caso que espera "MAIS CLARA": o detector de tubo continua provado)
  if (T === 'colunaTubo' && em('17') && _feixe) { _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * TUBO[0])); _feixe.ms.filter(m => m.userData.feixe === 'meio').forEach(m => m.material.opacity *= TUBO[1]); }
  if (T === 'colunaDescendo' && em('17') && t < 40.5) _laranja();
  if (T === 'colunaLaranja' && em('17')) _largos().forEach(m => { m.material.color.set('#ff7a1a'); m.material.opacity = Math.min(1, m.material.opacity * 2.5); });
  if (T === 'pocaSem' && em('17') && t > 41.1) POCA_H.visible = false;
  if ((T === 'cone' || T === 'coneLimite') && em('17') && _feixe) { const hw = Math.max(..._feixe.ms.map(m => 0.4 * m.scale.x)), s = ESC.fiel || 1, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const dx = T === 'cone' ? 0.5 : hw + 0.25 * s - 0.02; P_teste('fiel', PQ[0] - Rt.x * dx, PQ[1] - Rt.z * dx); }   // no limite: o corpo dele 2 cm DENTRO da meia-largura do feixe
  if (T === 'brotoSeco' && em('13')) brotoVida(0.69);    // G−R = 39,93 < 40 (0,691 já dá 40,02)
  // ═════════ [123] os casos das regras novas (B7, B8), cada um com o caso no LIMITE ═════════
  // B7: a luz de Deus fraca (todas as peças a 15%) e o caso no LIMITE (o fator, achado por bissecção no próprio pixel, que deixa o halo em 39,5–40 < 40)
  const _luzes = () => [...(_feixe ? _feixe.ms : []), ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === 'paulo' || g.userData.luzDe === 'paulo'))];
  if (T === 'luzFraca' && em('17') && _feixe && _feixe.kd >= 0.999) _luzes().forEach(m => m.material.opacity *= 0.15);
  if (T === 'luzFracaLimite' && em('17') && _feixe && _feixe.kd >= 0.999) { const ms = _luzes(), o0 = ms.map(m => m.material.opacity), poe = f => ms.forEach((m, i) => m.material.opacity = o0[i] * f);
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const c = feixeContraste(); if (c.halo == null) break; if (c.halo < FEIXE_CONTRASTE - 0.5) lo = md; else hi = md; }
    poe(lo); }
  // B9: a POÇA ligada mas FRACA (opacidade ×0,15) e o caso no LIMITE (o fator achado por bissecção no próprio pixel: 39,5–40 < 40)
  if (T === 'pocaFraca' && em('17') && _feixe && _feixe.kd >= 0.999 && t >= _feixe.tPoca) POCA_H.material.opacity *= 0.15;
  if (T === 'pocaFracaLimite' && em('17') && _feixe && _feixe.kd >= 0.999 && t >= _feixe.tPoca) { const o0 = POCA_H.material.opacity, poe = f => POCA_H.material.opacity = o0 * f;
    let lo = 0, hi = 1; for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; poe(md); const v = pocaContraste(); if (v == null) break; if (v < POCA_CONTRASTE - 0.5) lo = md; else hi = md; }
    poe(lo); }
  // B8: a lamparina volta ao quadro (o plano 09, a casa)
  if (T === 'lamparina' && em('09')) { LAMPA2.visible = true; CHAMA2.visible = true; }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
const TUBO = [2.5, 1], BARBA_V = 495;

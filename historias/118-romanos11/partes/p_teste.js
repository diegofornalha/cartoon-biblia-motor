// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh) — os de 108 mapeados para os planos da 118 e os novos [118] no fim (no LIMITE: regra 140)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const F = _pose.fiel, Pp = _pose.paulo, V1 = _pose.povo1, Mo = _pose.moco;
  // (gerais, herdados de 099/101/104/108)
  if (T === 'cortado' && em('07')) { cards.povo1.m.position.x -= 1.6; cards.povo1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && V1) Object.assign(V1.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('07') && V1) Object.assign(V1.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('22') && Mo) Object.assign(Mo.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('05') && Pp && Math.abs(t - 11.45) < 0.05) Pp.blink = true;
  if (T === 'fala' && em('13')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('20')) { hemi.intensity *= 1 + 4 * ease(t, 42.0, 42.3); key.intensity *= 1 + 4 * ease(t, 42.0, 42.3); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('22')) { const M = G5.povo1;   /* [rev] o 22 tem três, a 0,95 m: a câmera baixa e perto, no ANCIÃO do meio */ camAt([M[0], 0.6, M[1] + 2.2], [M[0], 0.45, M[1] - 1], 40, false); }
  if (T === 'fatia' && em('04') && cards.moco.m.visible) { cards.moco.m.position.x += 1.15; cards.moco.m.updateMatrixWorld(); }
  if (T === 'cabecas' && em('04') && cards.moco.m.visible) { cards.moco.m.position.x -= 0.62; cards.moco.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('04')) { cards.vizinha.m.material.transparent = true; cards.vizinha.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('22') && t > 52.5) cards.moco.m.material.color.set('#c0a080');
  if (T === 'tingeCorte' && em('07')) cards.povo1.m.material.color.set('#b09070');   /* [rev] o corte 06 → 07: o ancião nos dois planos */
  const al01 = [PQ[0] + 0.25, 1.2, PQ[1]];
  if (T === 'jumpCut' && em('02')) camAt(pos(al01, 10, 4.8, 0.35), al01, 36, false);   // o 02 com a câmera do FIM do 01
  if (T === 'exprCorte' && em('03') && Pp && t < 5.3) Pp.e = 'sad';
  if (T === 'poseSalta' && em('03') && Pp && t < 5.3) Object.assign(Pp.arms, { ...SOLTO_O });
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('19') && Pp && t > 39.5) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('04') && F) Object.assign(F.arms, ikRamo(-1, 290, 505, -1), ikRamo(1, 310, 505, 1));
  if (T === 'maoMeio' && em('22') && Mo) Object.assign(Mo.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('15')) GLOWS.forEach(g => { if (g.userData.dono === 'fiel') g.position.x += 1.2; });
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('21')) _borda5.push(['pergaminho', [PERG]]), PERG.position.x -= 1.9;
  // de 108
  if (T === 'sentado' && em('22') && Mo) Mo.sd = 1;
  if (T === 'ajoelhadoFora' && em('07') && V1) { V1.aj = 0.6; V1.solas = true; }
  if (T === 'luzFrente' && em('07')) { const R0 = rostoCartao('povo1'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'luzSome' && em('20') && t > 42.0) POOLS.p.forEach(m => { if (m.userData.luzDe) m.visible = false; });
  if (T === 'luzNaFrente' && em('20')) POOLS.p.forEach(m => { if (m.userData.luzDe) { const P = frente(cards[m.userData.luzDe].m.position.clone().setY(m.position.y), 0.3); m.position.copy(P); } });
  if (T === 'raiva' && em('13') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('07') && V1) V1.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('04') && Mo) Mo.lanca = true;
  if (T === 'chuvaRosto' && em('20') && visivel(TEMP)) { const R0 = rostoCartao('povo1'); TEMP.position.set(R0.x, R0.y + 0.9, R0.z - 0.3); TEMP.scale.setScalar(0.9); TEMP.updateMatrixWorld(true); }
  if (T === 'penaAr' && em('13')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  if (T === 'roloSemMao' && em('21') && _fechaRolo && _fechaRolo.ativo) _fechaRolo.P = _fechaRolo.P.clone().add(V3(0.25, 0, 0));
  if (T === 'insertMetade' && em('12')) { const C = cam.position.clone().lerp(BROTO2.getWorldPosition(V3(0, 0, 0)), 0.5), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), o = 0.35;   /* [rev 1] o insert da 118 é de perto (d 0,8): no meio do caminho e 0,35 m de lado ele fica com METADE no quadro */ P_teste('paulo', C.x + Rt.x * o, C.z + Rt.z * o); }
  if (T === 'insertSalta' && em('12') && t > 23.5 && t < 23.6) { camAt([ESCR.x + 0.9, ESCR_H + 0.3, ESCR.z + 0.6], [ESCR.x + 0.6, ESCR_H + 0.1, ESCR.z - 0.13], 34, false); }
  // ——— casos no LIMITE (regra 140) herdados de 108 ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'chuvaPingo' && em('20') && visivel(TEMP)) { const R0 = rostoCartao('povo1', 0, -40), m = CHUVA[0]; m.visible = true; TEMP.updateMatrixWorld(true);
    const d = m.localToWorld(V3(0, 0.375, 0)).sub(m.getWorldPosition(V3(0, 0, 0))); m.position.copy(TEMP.worldToLocal(R0.clone().sub(d))); TEMP.updateMatrixWorld(true); }
  if (T === 'poseSalta61' && Pp) { if (em('02') && t > 4.9) Object.assign(Pp.arms, ikRamo(-1, 200, 540, -1)); if (em('03') && t < 5.3) Object.assign(Pp.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'jumpCut14' && em('02')) camAt(pos(al01, 10, 4.8 / 0.86, 0.35), al01, 36, false);   // o 01 termina em yaw 10, d 4,8: 1 − 0,86 = 14% de tamanho, mesmo lugar
  if (T === 'fatiaLimite' && em('04') && cards.moco.m.visible) { cards.moco.m.position.x += 0.33; cards.moco.m.updateMatrixWorld(); }
  if (T === 'luzLonge' && _luzEmVolta) POOLS.p.forEach(m => { if (m.userData.luzDe === _luzEmVolta.k) { const P = cards[m.userData.luzDe].m.position; m.position.x = P.x + 0.62; m.position.z = P.z - 0.05; } });
  if (T === 'insertBorda' && em('12') && _obj) { bordaX(_obj[1], 0.92); bordaX(_obj[1], 0.92); }   /* duas vezes: a 1ª ainda erra pela perspectiva do objeto perto */
  if (T === 'roloCortado' && em('13') && visivel(PERG)) bordaX([PERG], 1.02);
  if (T === 'obj19Pequeno' && em('21')) { const al = [PQ[0] + 0.15, 1.15, PQ[1] + 0.15]; camAt(cAng(al, 11, 7.4, 24), al, 38, false); }
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if (T === 'arestaCenario' && em('22') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);
    if (o) { const m = o.m, F0 = rostoCartao('povo1'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 1.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('19') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5)); window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('22') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('povo1'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 1.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 8.0, 2.0, 0.02); } }
  if (T === 'poseSaltaBaixa' && Pp) { if (em('02') && t > 4.9) Object.assign(Pp.arms, ikRamo(-1, 190, 640, -1)); if (em('03') && t < 5.3) Object.assign(Pp.arms, ikRamo(-1, 190 + 82, 640, -1)); }
  // o FEIXE (os casos de 108 no plano 18 dela = o 18 da 118, o mesmo céu de tarde; e o colunaNeutra15 no 15, sobre a rua de Roma)
  if (T === 'haloAntes' && em('18') && t < 36.95) brilha('povo1', 0.02);
  const _largos = () => _feixe ? _feixe.ms.filter(m => m.userData.feixe === 'largo') : [];
  if (T === 'colunaCinza' && em('18') && _feixe) _feixe.ms.forEach(m => m.material.color.set('#b0b8ff'));
  const _laranja = (f = 2.5) => _largos().forEach(m => { m.material.color.set('#ffc000'); m.material.opacity = Math.min(1, m.material.opacity * f); });
  if (T === 'colunaNeutra' && em('18')) _laranja();
  if (T === 'colunaNeutra15' && em('15')) _laranja();
  if (T === 'colunaBranca' && em('18')) _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * 2.5));
  if (T === 'colunaDescendo' && em('18') && t < 37.5) _laranja();
  if (T === 'colunaLaranja' && em('18')) _largos().forEach(m => { m.material.color.set('#ff7a1a'); m.material.opacity = Math.min(1, m.material.opacity * 2.5); });
  if (T === 'pocaSem' && em('15') && t > 30.3) POCA_H.visible = false;   // [118] a poça depois de chegar, no tempo do feixe do 15 (F.tPoca)
  // ═════════ [118] os casos das regras novas (B1–B4) e do broto (regra 29), cada um com o caso no LIMITE ═════════
  if (T === 'luzTodos' && em('22') && t > 51.0) POOLS.p.forEach(m => { if (m.userData.luzDe === 'moco') m.visible = false; });
  if (T === 'luzTodosLimite' && em('22') && t > 51.0) POOLS.p.forEach(m => { if (m.userData.luzDe === 'moco') m.material.opacity = 0.099; });   // 0,099 < 0,1 (por um milésimo)
  if (T === 'luzTodosFrente' && em('17')) POOLS.p.forEach(m => { if (m.userData.luzDe === 'vizinha') { const P = frente(cards.vizinha.m.position.clone().setY(m.position.y), 0.0); m.position.copy(P); } });   // NO plano do cartão (0 > −0,03)
  if (T === 'recebe' && em('15') && t > 29.8 && F) F.concha = null;
  if (T === 'recebeLimite' && em('15') && F && _recebe && t < 29.9 + 1 / 30 - 1e-6) F.concha = null;   // UM quadro só (o 1º com _recebe, 29,90) sem a concha
  if ((T === 'cone' || T === 'coneLimite') && em('18') && _feixe) { const hw = Math.max(..._feixe.ms.map(m => 0.4 * m.scale.x)), s = ESC.povo2 || 1, P = PV.povo1;
    const dx = T === 'cone' ? 0.5 : hw + 0.25 * s - 0.02; P_teste('povo2', P[0] + dx, P[1]); }   // no limite: o corpo dela 2 cm DENTRO da meia-largura do feixe
  if (T === 'brotoCedo' && em('08')) brotoVida(0.257);   // G−R = +0,09 > 0 (por um décimo; 0,255 dá −0,10)
  if (T === 'brotoSeco' && em('13')) brotoVida(0.69);    // G−R = 39,93 < 40 (0,691 já dá 40,02)
  if ((T === 'brotoPequeno' || T === 'brotoPequenoLimite') && em('12') && _transf) { const a = altObj([BROTO2]), alvo = T === 'brotoPequeno' ? 0.08 : 0.148, fw = cam.getWorldDirection(V3(0, 0, 0)), Pb = BROTO2.getWorldPosition(V3(0, 0, 0)), d = Pb.clone().sub(cam.position).dot(fw);
    cam.position.addScaledVector(fw, -d * (a / alvo - 1)); cam.updateMatrixWorld(true); }   // a câmera RECUA até o broto ficar com 14,8% (8%) da altura
  if ((T === 'brotoParado' || T === 'brotoParadoLimite') && em('12') && _transf && _transf.fim) { const P0 = _transf.P0, P = _transf.P, a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
    _transf.P = T === 'brotoParado' ? P0.clone() : P0.clone().lerp(P, 0.147 / d); }   // a ponta anda só 14,7% da altura
  // [118 · revisão 1] B6: a luz que não pousa no objeto (o raio de antes, que acabava na parede) e o caso no LIMITE (a ponta plena 2% + 0,2% acima da caixa do broto)
  if (T === 'raioParede' && em('12') && RAIO.visible) { RAIO.position.y += 0.35; RAIO.updateMatrixWorld(true); }
  if (T === 'raioLimite' && em('12') && RAIO.visible && _obj && t >= 23.06) { const c = caixaTela(_obj[1]), Lb = RAIO.localToWorld(V3(0, RAIO_PLENO, 0)), q = proj(Lb.x, Lb.y, Lb.z);
    for (let it = 0; it < 30; it++) { const L2 = RAIO.localToWorld(V3(0, RAIO_PLENO, 0)), q2 = proj(L2.x, L2.y, L2.z), alvo = c.y1 + 2 * (RAIO_FOLGA + 0.002); if (Math.abs(q2[1] - alvo) < 1e-4) break;
      const U = V3(0, 1, 0).applyQuaternion(cam.quaternion); RAIO.position.addScaledVector(U, (alvo - q2[1]) * 0.15); RAIO.updateMatrixWorld(true); } }
  // [118 · revisão 2] B6b: o raio fraco demais na terra (opacidade 0,1) e o caso no LIMITE (a opacidade que deixa o pouso em 39,5 < 40, achada por bissecção no próprio pixel)
  if (T === 'raioFraco' && em('12') && RAIO.visible) RAIO.material.opacity = 0.1;
  if (T === 'raioContrasteLimite' && em('12') && RAIO.visible && t >= 23.06) { let lo = 0, hi = RAIO.material.opacity;
    for (let it = 0; it < 18; it++) { const md = (lo + hi) / 2; RAIO.material.opacity = md; const c = raioContraste(); if (c == null) break; if (c < RAIO_CONTRASTE - 0.5) lo = md; else hi = md; }
    RAIO.material.opacity = lo; }
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }

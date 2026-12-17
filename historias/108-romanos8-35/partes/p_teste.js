// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const F = _pose.fiel, Pp = _pose.paulo;
  // (gerais, herdados de 099/101/104)
  if (T === 'cortado' && em('05')) { cards.fiel.m.position.x -= 1.6; cards.fiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('27') && F) Object.assign(F.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('27') && F) Object.assign(F.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('29') && F) Object.assign(F.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('17') && F && Math.abs(t - 33.7) < 0.05) F.blink = true;
  if (T === 'fala' && em('13')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 48.5, 48.8); key.intensity *= 1 + 4 * ease(t, 48.5, 48.8); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('29')) camAt([FE[0], 0.6, FE[1] + 2.2], [FE[0], 0.45, FE[1] - 1], 40, false);
  if (T === 'fatia' && em('02') && cards.moco.m.visible) { cards.moco.m.position.x += 1.15; cards.moco.m.updateMatrixWorld(); }
  if (T === 'cabecas' && em('02') && cards.moco.m.visible) { cards.moco.m.position.x -= 0.62; cards.moco.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('02')) { cards.vizinha.m.material.transparent = true; cards.vizinha.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('28') && t > 55.0) cards.fiel.m.material.color.set('#c0a080');
  if (T === 'tingeCorte' && em('28')) cards.fiel.m.material.color.set('#b09070');
  if (T === 'jumpCut' && em('28')) closeAt(FE, t, 4, 2.95, 1.35);
  if (T === 'exprCorte' && em('28') && F && t < 53.7) F.e = 'sad';
  if (T === 'poseSalta' && em('28') && F && t < 53.7) Object.assign(F.arms, { ...SOLTO_O });
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('20') && Pp && t > 40.0) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('02') && F) Object.assign(F.arms, ikRamo(-1, 290, 505, -1), ikRamo(1, 310, 505, 1));
  if (T === 'maoMeio' && em('29') && F) Object.assign(F.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('18')) GLOWS.forEach(g => { if (g.userData.dono === 'fiel') g.position.x += 1.2; });
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('09')) _borda5.push(['tigela', [TIG]]), TIG.position.x -= 1.9;
  // [108] as regras novas
  if (T === 'sentado' && em('28') && F) F.sd = 1;
  if (T === 'ajoelhadoFora' && em('27') && F) { F.aj = 0.6; F.solas = true; }
  if (T === 'semSolas' && em('12') && F && t > 21.2) F.solas = false;
  if (T === 'ajoelhadoBaixo' && em('12') && t > 21.2) camAt([FE[0] + 0.6, 1.0, FE[1] + 4.6], [FE[0], 0.7, FE[1]], 36, false);
  if (T === 'luzFrente' && em('27')) { const R0 = rostoCartao('fiel'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'pulsoAsa' && em('27')) _ondas.forEach(m => m.scale.x *= 1.6);
  if (T === 'pulsoLargo' && em('27')) _ondas.forEach(m => m.scale.multiplyScalar(1.9));
  if (T === 'luzSome' && em('26') && t > 49.0) POOLS.p.forEach(m => { if (m.userData.luzDe) m.visible = false; });
  if (T === 'luzNaFrente' && em('24')) POOLS.p.forEach(m => { if (m.userData.luzDe) { const P = frente(cards.fiel.m.position.clone().setY(m.position.y), 0.3); m.position.copy(P); } });
  if (T === 'raiva' && em('13') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('05') && F) F.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('11') && _pose.moco) _pose.moco.lanca = true;
  if (T === 'vencedorJoelho' && em('17') && F) F.aj = 0.3;
  if (T === 'vencedorSemErgue' && em('17') && F) F.ergue = 0;
  if (T === 'vencedorSemSorriso' && em('17') && F) F.e = 'serenoN';   // [rev 5] o brilho saiu do 17 (luz antes da fonte): a vitória agora exige o SORRISO — sem ele, acusa
  if (T === 'chamaVolta' && em('21') && _vela) CHAMA2.visible = true;
  if (T === 'luzApaga' && em('21') && _vela) _vela.luz = 0;
  if (T === 'morteGente' && em('21')) { P_teste('paulo', ESCR.x + 0.05, ESCR.z - 0.6); }
  if (T === 'murinhoPerto' && em('29')) { cards.fiel.m.position.set(MURINHO.x - 0.4, 0, MURINHO.z + 0.9); cards.fiel.m.updateMatrixWorld(); }
  if (T === 'pedraAr' && em('29') && t > 60.0) { PEDRAS_M[1].position.y = 0.6; }
  if (T === 'chuvaRosto' && em('07') && visivel(TEMP)) { const R0 = rostoCartao('fiel'); TEMP.position.set(R0.x, R0.y + 0.9, R0.z - 0.3); TEMP.scale.setScalar(0.9); TEMP.updateMatrixWorld(true); }
  if (T === 'tigelaLonge' && em('09')) { TIG.position.x += 0.5; TIG.updateMatrixWorld(true); }
  if (T === 'tigelaSemConcha' && em('09') && _pose.vizinha) _pose.vizinha.concha = null;
  if (T === 'penaAr' && em('13')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  if (T === 'roloSemMao' && em('19') && _fechaRolo && _fechaRolo.ativo) _fechaRolo.P = _fechaRolo.P.clone().add(V3(0.25, 0, 0));
  if (T === 'insertMetade' && em('21')) { P_teste('paulo', ESCR.x + 0.13, ESCR.z - 0.55); }
  if (T === 'insertSalta' && em('21') && t > 41.5 && t < 41.6) { camAt([ESCR.x + 0.6, ESCR_H + 0.3, ESCR.z + 0.6], [ESCR.x + 0.6, ESCR_H + 0.1, ESCR.z - 0.13], 34, false); }
  if (T === 'levantaPouco' && em('16')) camAt(cAng([FE[0], 0.85, FE[1]], 18, 9.0, 38), [FE[0], 0.85, FE[1]], 34, false);
  // ——— [rev 1] casos no LIMITE (regra 140): cada um passa só um pouco do mínimo ———
  const bordaX = (objs, alvo) => { const c = caixaTela(objs); if (!c) return; const P = new THREE.Box3(); for (const o of objs) P.expandByObject(o, true); const Pc = P.getCenter(V3(0, 0, 0)), d = Pc.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0)));
    const hw = Math.tan(cam.fov * Math.PI / 360) * cam.aspect * d, dx = (alvo - c.x1) * hw, Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion); cam.position.addScaledVector(Rt, -dx); cam.updateMatrixWorld(true); };
  if (T === 'chuvaPingo' && em('07') && visivel(TEMP)) { const R0 = rostoCartao('fiel', 0, -40), m = CHUVA[0]; m.visible = true; TEMP.updateMatrixWorld(true);   // o pingo cruza a cabeça ENTRE a ponta de cima e o meio (as pontas e o meio ficam fora)
    const d = m.localToWorld(V3(0, 0.375, 0)).sub(m.getWorldPosition(V3(0, 0, 0))); m.position.copy(TEMP.worldToLocal(R0.clone().sub(d))); TEMP.updateMatrixWorld(true); }
  if (T === 'poseSalta61' && F) { if (em('27') && t > 53.3) Object.assign(F.arms, ikRamo(-1, 200, 540, -1)); if (em('28') && t < 53.7) Object.assign(F.arms, ikRamo(-1, 200, 601, -1)); }
  if (T === 'levanta14' && em('16')) camAt(cAng([FE[0], 0.85, FE[1]], 18, 4.3, 38), [FE[0], 0.85, FE[1]], 34, false);
  if (T === 'jumpCut14' && em('28')) closeAt(FE, t, 4, 3.42, 1.35);   // o 27 termina em yaw 4, d 2,95: 1 − 2,95/3,42 ≈ 14% de tamanho, mesmo lugar
  if (T === 'fatiaLimite' && em('02') && cards.moco.m.visible) { cards.moco.m.position.x += 0.33; cards.moco.m.updateMatrixWorld(); }
  if (T === 'pulsoFrente' && em('27')) _ondas.forEach(m => { const k = m.userData.ondaDe; if (!k) return; const c = cards[k].m, a = yawDe(c), d = (m.position.x - c.position.x) * Math.sin(a) + (m.position.z - c.position.z) * Math.cos(a);
    m.position.x -= d * Math.sin(a); m.position.z -= d * Math.cos(a); });   // no PLANO do cartão (0 > −0,03)
  if (T === 'pulsoCoroa' && em('27')) _ondas.forEach(m => { const k = m.userData.ondaDe; if (k) m.position.y = topoCartao(k).y - 0.09 - 0.4 * m.scale.y; });
  if (T === 'luzLonge' && _luzEmVolta) POOLS.p.forEach(m => { if (m.userData.luzDe) { const P = cards[m.userData.luzDe].m.position; m.position.x = P.x + 0.62; m.position.z = P.z - 0.05; } });
  if (T === 'insertBorda' && em('21') && _obj) bordaX(_obj[1], 0.92);
  if (T === 'roloCortado' && em('13') && visivel(PERG)) bordaX([PERG], 1.02);
  if (T === 'pedraPerto' && em('29') && t > 59.8) { const p = PEDRAS_M[0].position, hz = Math.sqrt(Math.max(0, 1.15 * 1.15 - p.y * p.y)); cards.fiel.m.position.set(p.x, 0, p.z + hz); cards.fiel.m.updateMatrixWorld(); }
  if (T === 'obj19Pequeno' && em('19')) { const al = [PQ[0] + 0.15, 1.15, PQ[1] + 0.15]; camAt(cAng(al, 11, 7.4, 24), al, 38, false); }
  if (T === 'anjoSemAsa' && em('22')) ASAS.anjo2.forEach(a => a.m.visible = false);
  if (T === 'luzMesmaOrigem' && em('21') && t > 41.5) raioSobre(chamaW2().add(V3(0.11, 0, 0)), 0.75);
  if (T === 'bracoDentro' && em('09')) { const fw = cam.getWorldDirection(V3(0, 0, 0)), P = TIG.getWorldPosition(V3(0, 0, 0)), dT = P.clone().sub(cam.position).dot(fw), dC = maoW(_tigela ? _tigela.k : 'vizinha', -1).sub(cam.position).dot(fw); TIG.position.addScaledVector(fw, dC - 0.02 - dT); TIG.updateMatrixWorld(true); }
  if (T === 'arestaCenario' && em('28') && _scen) { const o = _scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.geometry.parameters.height * s.m.getWorldScale(V3(0, 0, 0)).y >= 2.5 && s.m.geometry.parameters.width * s.m.getWorldScale(V3(0, 0, 0)).x <= 12);   // um bloco do cenário (fora de CASAS_A) 3 m atrás da cabeça,
    if (o) { const m = o.m, F0 = rostoCartao('fiel'), P = F0.clone().addScaledVector(F0.clone().sub(cam.position).normalize(), 3.0), Ws = m.getWorldScale(V3(0, 0, 0)), sx = m.geometry.parameters.width * Ws.x, sy = m.geometry.parameters.height * Ws.y;   //   a aresta da esquerda 5 cm ao lado do meio do rosto
      let p = m; while (p) { p.visible = true; p = p.parent; } m.rotation.set(0, 0, 0); m.position.copy(m.parent.worldToLocal(V3(P.x + sx / 2 + 0.05, sy / 2, P.z - m.geometry.parameters.depth * Ws.z / 2))); m.updateMatrixWorld(true); } }   // (a quina da frente no raio do rosto)
  // ——— [rev 2] casos no LIMITE da revisão 2 ———
  const naTela = (sx, sy, dd) => { const fw2 = cam.getWorldDirection(V3(0, 0, 0)), dir = V3(sx, sy, 0.5).unproject(cam).sub(cam.position).normalize(); return cam.position.clone().addScaledVector(dir, dd / dir.dot(fw2)); };
  const cabeca = k => { const F0 = rostoCartao(k), T0 = topoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qt = proj(T0.x, T0.y, T0.z), qe = proj(E0.x, E0.y, E0.z);
    return { qf, qt, r: Math.abs(qe[0] - qf[0]) * W / 2, d: F0.clone().sub(cam.position).dot(cam.getWorldDirection(V3(0, 0, 0))) }; };
  const poeBloco = (m, C, w, h, d) => { let p = m; while (p) { p.visible = true; p = p.parent; } const g = m.geometry.parameters; m.rotation.set(0, 0, 0); m.scale.set(w / g.width, h / g.height, d / g.depth); m.position.copy(m.parent.worldToLocal(C.clone())); m.updateMatrixWorld(true); };
  const blocoDe = () => _scen && (_scen.find(s => !s.escuro && s.m.geometry.type === 'BoxGeometry' && s.m.parent === scene && !s.m.userData.teste) || {}).m;
  if ((T === 'arestaDentro' || T === 'arestaMeioEscondida') && em('20') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('paulo'), fr = T === 'arestaDentro' ? 0.03 : 0.02;   // DENTRO de casa: a aresta vertical a 3% (2%) do contorno
      const E = naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qf[1], c.d + 1.0); poeBloco(m, E.clone().add(V3(1.0, 0, -0.01)), 2.0, 3.0, 0.02);
      if (T === 'arestaMeioEscondida') { if (!window._tapa) { window._tapa = new THREE.Mesh(box(0.5, 0.14, 0.05), toon('#c89a64')); scene.add(window._tapa); }   // uma tábua tapa a aresta SÓ na altura do topo da cabeça
        window._tapa.visible = true; window._tapa.position.copy(naTela(c.qf[0] + 2 * (c.r + fr * W) / W, c.qt[1], c.d + 0.5));   // (a altura onde a checagem antiga olhava: o topo da cabeça)
        window._tapa.updateMatrixWorld(true); } } }
  if (T === 'arestaHorizontal' && em('28') && _scen) { const m = blocoDe(); if (m) { const c = cabeca('fiel'), E = naTela(c.qf[0], c.qt[1] + 2 * 0.03 * W / H, c.d + 2.0); poeBloco(m, E.clone().add(V3(0, -1.0, -0.01)), 3.0, 2.0, 0.02); } }   // a aresta de cima a 3% acima da cabeça
  // [rev 3] casos-limite novos (regra 140): borda CARAMELO sobre fundo claro (não escurece o fundo, só o matiz a denuncia); franja NEUTRA clara (lum 200–230, max−min < 25); defeito só DURANTE A DESCIDA
  //   [rev 4] com a MISTURA REAL (sem forçar blendDst): só a cor da orla (corB) muda
  if (T === 'haloAntes' && em('18') && t < 35.2) brilha('fiel', 0.02);   // [rev 5] um halo FRACO (0,02) antes de a coluna chegar
  // [rev 6] casos da LUZ (o feixe de 105/110, mistura REAL somada): só a cor/força das peças LARGAS (as que fazem a borda) ou de todas muda
  const _largos = () => _feixe ? _feixe.ms.filter(m => m.userData.feixe === 'largo') : [];
  if (T === 'colunaCinza' && em('18') && _feixe) _feixe.ms.forEach(m => m.material.color.set('#b0b8ff'));   // a cor das peças × a do pool = 176,170,170: max−min < 25 (sem cor)
  const _laranja = (f = 2.5) => _largos().forEach(m => { m.material.color.set('#ffc000'); m.material.opacity = Math.min(1, m.material.opacity * f); });
  if (T === 'colunaNeutra' && em('18')) _laranja();   // borda AMARELA e forte demais (sem azul): somada ao azul do céu vira CINZA
  //   (colunaBorda / colunaCaramelo SAÍRAM: com a luz SOMADA do feixe, marrom e caramelo só somam menos luz — a borda fica azul-clara, nunca marrom; os ramos continuam na AUDIT)
  if (T === 'colunaBranca' && em('18')) _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * 2.5));   // borda forte demais: estoura em branco
  if (T === 'colunaDescendo' && em('18') && t < 35.75) _laranja();   // [rev 7] a MESMA força do colunaNeutra (× 2,5)   // o mesmo amarelo, SÓ enquanto desce (antes da chegada em 35,8)
  if (T === 'colunaLaranja' && em('18')) _largos().forEach(m => { m.material.color.set('#ff7a1a'); m.material.opacity = Math.min(1, m.material.opacity * 2.5); });   // [rev 7] LARANJA forte nas bordas: somado ao MORRO (linha dos ombros) — o ramo marrom/caramelo
  if (T === 'poseSaltaBaixa' && F) { if (em('27') && t > 53.3) Object.assign(F.arms, ikRamo(-1, 190, 640, -1)); if (em('28') && t < 53.7) Object.assign(F.arms, ikRamo(-1, 190 + 82, 640, -1)); }   // mão BAIXA (v 640) que anda 82 px no corte
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }

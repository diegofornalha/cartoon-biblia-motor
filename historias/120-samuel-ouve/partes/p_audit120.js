// ═════════ [120] regras próprias desta história (pedido + regras 16/20/24/28/41/42/50/63/103/131/164), cada uma com um caso NO LIMITE em testeQuebra (partes/testes.sh) ═════════
const _a120 = { topo: {}, vozO: {}, pix: {}, cl: {} };
// a caixa de um objeto 3D na TELA (px) (de 116)
function bbTela(O) { const b = new THREE.Box3().setFromObject(O); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = SPx(V3(x, y, z)); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; }
// a coluna da VOZ na tela: o eixo (x em px), o topo e a base (y em px) das peças visíveis
function vozTela() { if (!_voz || !_voz.ms.length) return null; const ms = _voz.ms.filter(m => m.material.opacity > 0.02); if (!ms.length) return null;   // (também no quadro _semBrilho, em que as peças ficam escondidas: a posição vale)
  let top = 1e9, bot = -1e9, xs = 0; for (const m of ms) { const U = V3(0, 1, 0).applyQuaternion(cam.quaternion), a = SPx(m.position.clone().addScaledVector(U, 0.5 * m.scale.y * 0.7)), b = SPx(m.position.clone().addScaledVector(U, -0.5 * m.scale.y * 0.7)); top = Math.min(top, a[1]); bot = Math.max(bot, b[1]); xs += SPx(m.position)[0]; }
  const meio = ms.find(m => m.userData.feixe === 'meio') || ms[0], w = 0.35 * meio.scale.x * fPx() / cam.position.distanceTo(meio.position);
  return { x: xs / ms.length, top, bot, w, meio }; }
// a luminância média 5 × 5 px em volta de (x, y) da tela (px, y de cima), lida no quadro já desenhado
function lumPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 25; }
// [120 · revisão 1] o DESENHO de quem está no catre, na TELA (px): a elipse da cabeça (o mesmo contorno do cabecaTela dos cartões: turbante/cabelo até a barba) e o tronco
//   até o quadril (o desenho é cortado no quadril, v 720: as pernas ficam sob a coberta); os pontos medem a borda e o tamanho (a cabeça → o quadril)
function catreFig() { if (!CAMA2D.m.visible || !_cama || !_cama.k || _cama.k === 'filha') return null; const D = ELENCO[_cama.k], po = _cama.p || {};
  const top = D.turbante ? 58 : 129, bot = D.barba ? 452 : 420, ax = 178, ay = (bot - top) / 2, cv = (top + bot) / 2 + 58 * Math.min(1, po.queixo || 0), pts = [];
  for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; pts.push(SPx(ptCatre(300 + ax * Math.cos(a), cv + ay * Math.sin(a)))); }
  for (const [u, v] of [[110, 560], [490, 560], [130, 720], [470, 720], [300, 720]]) pts.push(SPx(ptCatre(u, v)));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  const T = SPx(ptCatre(300, top)), Q = SPx(ptCatre(300, 720)), C = SPx(ptCatre(300, cv)), X = SPx(ptCatre(300 + ax, cv)), Y = SPx(ptCatre(300, cv - ay));
  return { k: _cama.k, x0, x1, y0, y1, tam: Math.hypot(T[0] - Q[0], T[1] - Q[1]) / H, cab: { px: [C[0], C[1]], ax: Math.hypot(X[0] - C[0], X[1] - C[1]), ay: Math.hypot(Y[0] - C[0], Y[1] - C[1]) },
    borda: Math.min(x0, W - x1, y0, H - y1) / W }; }
// [120 · revisão 1] as ARESTAS DESENHADAS da PORTA da entrada (os montantes, a verga e a folha conforme abre), no mundo: [nome, A, B]
function arestasPorta() { const L = [], zf = ZE + 0.2, h = VAO_E.h, xs = [-1, 1].flatMap(s => [VAO_E.x + s * VAO_E.w / 2, VAO_E.x + s * (VAO_E.w / 2 + 0.14)]);
  for (const x of xs) L.push(['batente', V3(x, 0, zf), V3(x, h, zf)]);
  for (const y of [h, h + 0.22]) L.push(['verga', V3(VAO_E.x - VAO_E.w / 2 - 0.25, y, zf), V3(VAO_E.x + VAO_E.w / 2 + 0.25, y, zf)]);
  for (const s of [-1, 1]) L.push(['verga', V3(VAO_E.x + s * (VAO_E.w / 2 + 0.25), h, zf), V3(VAO_E.x + s * (VAO_E.w / 2 + 0.25), h + 0.22, zf)]);
  if (FOLHA_E.visible) { const M = FOLHA_E.matrixWorld, P = (x, y) => V3(x, y, 0.04).applyMatrix4(M), hh = h - 0.04;
    L.push(['folha', P(-PWE, 0), P(-PWE, hh)], ['folha', P(-PWE, hh), P(0, hh)], ['folha', P(0, 0), P(0, hh)]); }
  return L; }
// a menor folga (px; negativa = por dentro) entre um segmento do mundo e a elipse de uma cabeça na tela, só nos pontos do segmento ATRÁS de quem está a dist dc da câmera
function folgaCab(A, B, E, dc) { let m = 1e9; for (let i = 0; i <= 60; i++) { const P = A.clone().lerp(B, i / 60); if (cam.position.distanceTo(P) < dc) continue; const q = SPx(P); if (q[2] >= 1) continue;
  const rn = Math.hypot((q[0] - E.px[0]) / E.ax, (q[1] - E.px[1]) / E.ay); m = Math.min(m, (rn - 1) * Math.min(E.ax, E.ay)); } return m; }
// [revisão 2] a PUPILA DESENHADA de k: o centróide dos pixels escuros (tinta) dentro de 15 px do centro de cada olho, no canvas do cartão; devolve o deslocamento
//   médio em x (px do desenho, no referencial da cabeça inclinada) — o mesmo traço que o espectador vê (o look só vira olhar se a pupila sai do meio)
function pupilaDx(k) { const c = cards[k], po = _pose[k] || {}, q = c.q, a = (po.cabeca || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), out = [];
  for (const s of [-1, 1]) { const [u, v] = rotCab(po, s * 40, 287 - 26 * (po.ergue || 0) - 430), x0 = Math.floor((u + 100 - 16) * q), y0 = Math.floor((v - 16) * q), n = Math.ceil(32 * q);
    const d = c.g.getImageData(x0, y0, n, n).data; let sx = 0, m = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const du = (x0 + i) / q - 100 - u, dv = (y0 + j) / q - v; if (du * du + dv * dv > 225) continue; const o = 4 * (j * n + i);
      if (d[o + 3] > 200 && 0.299 * d[o] + 0.587 * d[o + 1] + 0.114 * d[o + 2] < 70) { sx += du * ca + dv * sa; m++; } }
    if (m > 10) out.push(sx / m); }
  return out.length ? out.reduce((p, x) => p + x, 0) / out.length : null; }
function auditoria120(res, vis) {
  const f = Math.round(_t * 30), em = n => _cena.startsWith(n), V = vozTela();
  // (V1 · regras 50/103) a ORIGEM da voz fica FORA do quadro (o topo da coluna acima da borda de cima) e, pousada (kd = 1), a coluna é contínua até a POÇA, à vista
  if (V && _voz.kd >= 0.999 && _voz.o >= 0.1) { if (V.top > 0) res.caixas.push(`VOZ: o topo da coluna DENTRO do quadro (${(V.top / H * 100).toFixed(1)}% abaixo da borda: a origem tem de vir de fora, regra 50)`);
    if (!POCA_V.visible || POCA_V.material.opacity < 0.05) res.caixas.push('VOZ pousada SEM a poça no chão (regra 103)'); }
  // (V2 · regra 41) o EIXO da coluna a ≥ 15% da largura das bordas
  if (V && (V.x < 0.15 * W || V.x > 0.85 * W)) res.caixas.push(`VOZ a ${(Math.min(V.x, W - V.x) / W * 100).toFixed(1)}% da borda (< 15%: regra 41)`);
  // (V3 · regra 42) CONTRASTE medido em PIXEL: no miolo da coluna, a luminância COM a luz menos a do MESMO ponto SEM os brilhos (o quadro _semBrilho) ≥ 40
  if (V) { const y = clamp(SPx(V.meio.position)[1], 0.08 * H, 0.92 * H), x = V.x;
    if (_semBrilho) _a120.pix[f] = { x, y, l: lumPx(x, y) };
    else { const A = _a120.pix[f]; if (A && Math.abs(A.x - x) < 2 && Math.abs(A.y - y) < 2 && _voz.o >= 0.5 && _voz.kd >= 0.999) { const d = lumPx(x, y) - A.l; if (d < 40) res.caixas.push(`VOZ com CONTRASTE ${d.toFixed(0)} < 40 de luminância sobre o fundo (regra 42)`); } } }
  // (V4 · regras 13/116) a coluna NUNCA sobre a cabeça de quem está no catre: o eixo a ≥ (raio da cabeça + 3% da largura) do centro da cabeça desenhada
  if (V && CAMA2D.m.visible && _cama) { const C = SPx(ptCatre(300, 290)), E = SPx(ptCatre(478, 290)), r = Math.hypot(E[0] - C[0], E[1] - C[1]);
    if (C[1] > V.top - 5 && Math.abs(C[0] - V.x) < r + V.w / 2 + 0.03 * W) res.caixas.push(`VOZ sobre a cabeça de ${_cama.k} no catre (eixo a ${((Math.abs(C[0] - V.x) - r - V.w / 2) / W * 100).toFixed(1)}% do contorno: < 3%)`); }
  // (V5 · pedido: o JUÍZO não é mostrado) de "bomba" até o fim da noite: nenhum outro cartão no quadro (só o menino no catre ou Eli dormindo), a luz NUNCA mais forte que a
  //   de antes (nada de clarão: opacidade ≤ 0,92) e, no "esmaece", a luz só DIMINUI (nunca volta a crescer de um quadro para o outro)
  if (_juizo) { if (vis.length) res.caixas.push(`JUÍZO com gente no quadro (${vis.map(([k]) => k).join(', ')}): nada do anunciado é mostrado`);
    if (_voz && _voz.o > 0.92) res.caixas.push(`CLARÃO no juízo (a luz a ${_voz.o.toFixed(2)} > 0,92)`);
    if (_juizo.esmaece && _t >= _juizo.esmaece[0]) { const o = _voz ? _voz.o : 0, o0 = _a120.vozO[f - 1]; _a120.vozO[f] = o; if (o0 !== undefined && o > o0 + 1e-4) res.caixas.push(`a luz VOLTA a crescer no esmaecer (${o0.toFixed(3)} → ${o.toFixed(3)})`); } }
  // (V6 · regra 63) "LEVANTA"/SE SENTA no catre: o topo da cabeça desenhada sobe ≥ 15% da altura da TELA entre o começo (a) e o fim (b) do movimento
  if (_levantaS && CAMA2D.m.visible) { const fa = Math.round(_levantaS.a * 30), fb = Math.round(_levantaS.b * 30), y = SPx(ptCatre(300, 150))[1];
    if (f === fa) _a120.topo[_cena] = y; if (f === fb && _a120.topo[_cena] !== undefined) { const d = (_a120.topo[_cena] - y) / H; if (d < 0.15) res.caixas.push(`SE SENTA: o topo da cabeça sobe ${(d * 100).toFixed(1)}% < 15% da altura (regra 63)`); } }
  // (V7 · regras 16/24/164) a PORTA: enquanto a folha gira, a mão de quem abre a ≤ 2,5% da largura da ARGOLA e ninguém DENTRO do raio da folha (no setor que ela varre)
  if (_portaE) { if (_portaE.movendo) { const A = SPx(_portaE.mao), B = SPx(_portaE.argola), d = Math.hypot(A[0] - B[0], A[1] - B[1]) / W; if (d > 0.025) res.caixas.push(`PORTA se move com a mão a ${(d * 100).toFixed(1)}% da argola (> 2,5%: regras 16/164)`); }
    for (const [k, c] of vis) { const P = c.m.position, dx = HINGE_E.x - P.x, dz = P.z - HINGE_E.z, r = Math.hypot(dx, dz), b = Math.atan2(dz, dx);
      if (r < PWE + 0.1 && b > -0.05 && b < _portaE.phi + 0.12) res.caixas.push(`${k} DENTRO do raio da folha da porta (r ${r.toFixed(2)} m, ângulo ${b.toFixed(2)}: regra 24)`); } }
  // (V8 · regra 131) "CRESCE": o corte do menino para o jovem a ±0,3 s da palavra (69,40–69,85); o menino e o jovem NUNCA no mesmo quadro
  if (cards.samuel.m.visible && cards.samuelJ.m.visible) res.caixas.push('o MENINO e o JOVEM Samuel no mesmo quadro');
  if (_cresce && !CORTES.some(c => Math.abs(c - _cresce.desde) < 1e-6 && c >= 69.40 - 0.3 && c <= 69.85 + 0.3)) res.caixas.push(`CRESCE: o corte (${_cresce.desde}) longe da palavra (69,40–69,85 ± 0,3: regra 131)`);
  // (V9 · pedido) a VOZ CHAMA: em cada "samuel!" (±1 quadro) a coluna está pousada e à vista (opacidade ≥ 0,5)
  if (_chamadas) for (const c of _chamadas.ts) if (Math.abs(_t - c) < 1 / 60 + 1e-6 && !(V && _voz.kd >= 0.999 && _voz.o >= 0.5)) res.caixas.push(`CHAMADO em ${c.toFixed(2)} sem a luz pousada e à vista`);
  // (D1 · revisão 1, regras 6/52/7) quem está DEITADO/SENTADO no catre é desenho, não cartão: o desenho dele (a cabeça e o tronco) a ≥ 5% da largura de TODAS as bordas
  //   e com o tamanho (o topo da cabeça → o quadril, na tela) ≥ _catreMin da altura (o mínimo do plano: largo 0,12; perto 0,30)
  { const F = catreFig(); if (F) { if (F.borda < 0.05) res.caixas.push(`${F.k} no CATRE a ${(F.borda * 100).toFixed(1)}% da borda (< 5%: regras 6/52)`);
      if (_catreMin && F.tam < _catreMin) res.caixas.push(`${F.k} no CATRE com ${(F.tam * 100).toFixed(1)}% da altura (< ${(_catreMin * 100).toFixed(0)}%: regras 7/64)`);
      if (!_catreMin) res.caixas.push(`plano ${_cena} com o catre à vista e _catreMin = 0 (o tamanho de quem está no catre não é conferido)`); } }
  // (D2 · revisão 1, regra 109) as ARESTAS DESENHADAS da porta (montantes, verga, folha) ATRÁS de uma cabeça: a ≥ 2% da largura do contorno dela (nunca encostam nem cruzam:
  //   viram poste, chapéu ou coroa) — por dentro também (a regra de ARESTA herdada só media as casas de fora, nas quinas declaradas)
  if (Math.abs(cam.position.x - EN) < 12 && Math.abs(cam.position.z) < 8) { const L = arestasPorta();
    for (const [k] of vis) { const E = cabecaTela(k); if (!E || E.q[2] >= 1) continue; const dc = cam.position.distanceTo(cards[k].m.position);
      for (const [nome, A, B] of L) { const g = folgaCab(A, B, E, dc); if (g < 0.02 * W) { res.caixas.push(`ARESTA da porta (${nome}) a ${(g / W * 100).toFixed(1)}% da cabeça de ${k} (< 2%: regra 109)`); break; } } } }
  // (M24 · revisão 2) ABRIR a porta com a mão NA CINTURA: enquanto segura/alcança a argola (pega ≥ 0,5), a mão que puxa não pode ficar na altura do quadril/cintura
  //   (v ≥ 540) DENTRO do contorno do corpo (|u − 300| < 150): lê como "mão na cintura" e a porta parece abrir sozinha (o cotovelo dentro do corpo escapava das regras de braço)
  if (_portaE && _portaE.k && (_portaE.pega || 0) >= 0.5 && cards[_portaE.k].m.visible) { const po = _pose[_portaE.k] || {}, sd = _portaE.lado || 1;
    if (po.arms) { const [u, v] = bracoPos(po.arms, sd).mao; if (v >= 540 && Math.abs(u - 300) < 150) res.caixas.push(`MÃO NA CINTURA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${_portaE.k} que abre a porta em u ${u.toFixed(0)}, v ${v.toFixed(0)} (${Math.abs(u - 300).toFixed(0)} px do meio < 150, junto do corpo na altura da cintura)`); } }
  // (O33 · revisão 2) o OLHAR DESENHADO: quem está em _olharDes.ks tem a PUPILA (medida no canvas) ≥ 5 px do meio do olho PARA O LADO do alvo na tela
  //   (o look/cabeça no _pose não bastam: no 33 da revisão 1 o look 0,35–0,6 não se via)
  if (_olharDes && cards[_olharDes.alvo].m.visible) { const A = cabecaTela(_olharDes.alvo);
    for (const k of _olharDes.ks) { if (!cards[k].m.visible) continue; const E = cabecaTela(k), dx = pupilaDx(k); if (!E || dx === null) continue; const sg = Math.sign(A.px[0] - E.px[0]);
      if (dx * sg < 5) res.caixas.push(`OLHAR DESENHADO: a pupila de ${k} a ${(dx * sg).toFixed(1)} px do meio do olho para o lado de ${_olharDes.alvo} (< 5 px: não lê como olhar para ele)`); } }
  // (C35 · revisão 1, regras 42/50) a LUZ atrás dos ombros (contraluz) medida em PIXEL: ao lado do ombro, fora do contorno, a luminância COM a luz menos a do mesmo ponto SEM
  //   os brilhos (o quadro _semBrilho) ≥ 40 — o melhor dos dois lados
  if (_cl) { const pts = [-1, 1].map(s => SPx(poseCartao(_cl, 300 + s * 250, 470)));
    if (_semBrilho) _a120.cl[f] = pts.map(([x, y]) => ({ x, y, l: lumPx(x, y) }));
    else { const A = _a120.cl[f]; if (A) { const d = Math.max(...pts.map(([x, y], i) => Math.abs(A[i].x - x) < 2 && Math.abs(A[i].y - y) < 2 ? lumPx(x, y) - A[i].l : -999)); if (d < 40) res.caixas.push(`LUZ atrás de ${_cl} com CONTRASTE ${d.toFixed(0)} < 40 ao lado do ombro (regras 42/50)`); } } }
}

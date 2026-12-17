// ═════════ [126] regras próprias desta história (o PEDIDO: público com crianças + regras 13/42/70/109/152), cada uma com um caso NO LIMITE em testeQuebra (partes/testes.sh) ═════════
const _a126 = { luzPix: {} };
// a luminância média 5 × 5 px em volta de (x, y) da tela (px, y de cima), lida no quadro já desenhado (de 120/125)
function lumPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 25; }
// os ADEREÇOS que nunca podem aparecer (o pedido: nada de espada, lança, prato, bandeja, travessa, tigela, cesto, caixa ou vaso na mão de ninguém)
const PROIBIDOS = ['espada', 'lanca', 'escudo', 'tigela', 'bandeja', 'prato', 'travessa', 'cesto', 'caixa', 'vaso', 'bau', 'pao', 'paoMao', 'jarro', 'calice'];
function auditoria126(res, vis) {
  const f = Math.round(_t * 30), vk = vis.map(([k]) => k);
  // (P1 · pedido) NENHUMA ARMA, NENHUM PRATO: nenhum cartão à vista segura espada, lança, prato, travessa, bandeja, tigela, cesto, caixa, vaso, pão, jarro ou cálice
  for (const k of vk) { const p = _props[k] || {}; const o = PROIBIDOS.find(n => p[n] !== undefined && p[n] !== null && p[n] !== false); if (o) res.caixas.push(`ADEREÇO PROIBIDO: ${k} com '${o}' (nada de arma nem prato nesta história)`); }
  // (P1b · pedido, rodada 2) nada de PRATO NO CENÁRIO de 40 s ("pede a cabeça") a 64 s: nenhuma peça da COMIDA da mesa (fruteira, pão, jarro) visível com a caixa
  //   (os 8 cantos) tocando o quadro — o "num prato" não pode encontrar prato nem travessa nem fruta redonda atrás de ninguém
  if (_t >= 40 && _t < 64) for (const m of COMIDA) { if (!visivel(m)) continue; const b = new THREE.Box3().setFromObject(m); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    if (!atras && x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1) { res.caixas.push(`PRATO/TRAVESSA NO CENÁRIO: peça da mesa à vista (x ${x0.toFixed(3)} a ${x1.toFixed(3)}, y ${y0.toFixed(3)} a ${y1.toFixed(3)}) de 40 a 64 s`); break; } }
  // (P2 · pedido) a MORTE é uma ELIPSE TOTAL: do corredor (56,50) em diante João NUNCA aparece (nem vivo, nem o corpo), e ninguém aparece DEITADO
  if (_t >= 56.5 && cards.joao.m.visible) res.caixas.push('ELIPSE quebrada: João à vista depois da ordem ao soldado (56,50)');
  for (const k of vk) if (_pose[k] && (_pose[k].deitado || (_props[k] || {}).deitado)) res.caixas.push(`${k} DEITADO (nada de corpo nesta história)`);
  // (P3 · pedido + regras 70/152) a CORRENTE é discreta: todos os elos ABAIXO da linha dos ombros de João na tela (nunca na altura do pescoço: lê como pelourinho), e,
  //   presa no pulso, a ponta fica a ≤ 2,5% da largura da MÃO direita DESENHADA de João (corrente solta no ar = ERRO)
  if (_corrente && cards.joao.m.visible) { const O = poseCartao('joao', 300, 470), yO = SPx(O)[1];
    const alto = _corrente.els.filter(m => m.visible).map(m => SPx(m.position)).filter(q => q[2] < 1).reduce((a, q) => Math.min(a, q[1]), 1e9);
    if (alto < yO) res.caixas.push(`CORRENTE acima da linha dos ombros de João (${(yO - alto).toFixed(0)} px: regra 152)`);
    if (_corrente.pulso) { const a = SPx(_corrente.B), b = SPx(maoW('joao', 1)), d = Math.hypot(a[0] - b[0], a[1] - b[1]) / W; if (d > 0.025) res.caixas.push(`CORRENTE solta: a argola a ${(d * 100).toFixed(1)}% da mão de João (> 2,5%)`); } }
  // (P4 · pedido) a DANÇA RECATADA: nenhuma mão da jovem acima do ombro (v < 455), a inclinação do corpo ≤ 4°, o rosto sem 'happy'/'ri' e o vestido longo (sem p.bracoNu)
  if (_danca && cards[_danca.k].m.visible) { const po = _pose[_danca.k] || {}, p = _props[_danca.k] || {};
    if (po.arms) for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < 455) { res.caixas.push(`DANÇA: a mão de ${_danca.k} acima do ombro (v ${v.toFixed(0)} < 455)`); break; } }
    if (Math.abs(po.lean || 0) > 4) res.caixas.push(`DANÇA: ${_danca.k} inclinada ${Math.abs(po.lean).toFixed(1)}° (> 4°)`);
    if (['happy', 'ri', 'sopra'].includes(po.e) || p.bracoNu || p.tunica) res.caixas.push(`DANÇA: ${_danca.k} com '${po.e}'${p.bracoNu ? ' e braço nu' : ''} (recatada)`); }
  // (P5 · pedido) HERODIAS FRIA ("seca", o rancor, vira o rosto): nada de sorriso nem de rosto de festa
  if (_fria && cards[_fria.k].m.visible) { const e = (_pose[_fria.k] || {}).e; if (FAMILIA(e) === 'alegre') res.caixas.push(`FRIA: ${_fria.k} sorrindo ('${e}')`);
    else if (FAMILIA(e) === 'triste') res.caixas.push(`FRIA: ${_fria.k} com rosto de VÍTIMA triste ('${e}': testa franzida e boca para baixo; fria é 'calmo')`); }
  //   [rodada 3] e MEDIDO NO DESENHO (não pelo nome): a boca (o traço de tinta na janela da boca do cartão) com os CANTOS mais altos que o MEIO por > 3 unidades
  //   = curva para cima (o sorrisinho do 'calmo' lia como satisfeita com a morte)
  if (_fria && cards[_fria.k].m.visible) { const c = bocaCurva(_fria.k); if (c !== null && c > 3) res.caixas.push(`FRIA: boca de ${_fria.k} CURVA PARA CIMA no desenho (os cantos ${c.toFixed(1)} u acima do meio > 3: sorriso)`); }
  // (P6 · pedido) HERODES PROFUNDAMENTE TRISTE: depois do instante, o rosto da família triste e a cabeça BAIXA (queixo ≥ 0,2)
  if (_triste && _t >= _triste.desde + 0.6 && cards[_triste.k].m.visible) { const po = _pose[_triste.k] || {};
    if (FAMILIA(po.e) !== 'triste') res.caixas.push(`TRISTE: ${_triste.k} sem o rosto triste ('${po.e}')`);
    else if ((po.queixo || 0) < 0.2) res.caixas.push(`TRISTE: ${_triste.k} de cabeça erguida (queixo ${(po.queixo || 0).toFixed(2)} < 0,2)`); }
  // (P7 · pedido, critério RESTAURADO na rodada 2) PROTEGE: de _protege.a a _protege.b (≥ 0,5 s, cobrindo "protege") a mão DIREITA de Herodes faz o "PARE" para o
  //   soldado — a palma VERTICAL (palmas 'd') com o braço estendido (u ≥ 420) — e o soldado PAROU (não anda mais)
  if (_protege) { const po = _pose[_protege.k] || {}, ps = _pose.s1 || {};
    if (_protege.b - _protege.a < 0.5 - 1e-6) res.caixas.push(`PROTEGE: o "pare" de ${_protege.k} dura só ${(_protege.b - _protege.a).toFixed(2)} s (< 0,5 s)`);
    if (_t >= _protege.a && _t <= _protege.b) { const u = po.arms ? bracoPos(po.arms, 1).mao[0] : 0; if (po.palmas !== 'd' && po.palmas !== true) res.caixas.push(`PROTEGE: ${_protege.k} sem a palma vertical do "pare" (palmas ${po.palmas || '—'})`);
      else if (u < 420) res.caixas.push(`PROTEGE: ${_protege.k} sem o braço estendido para o soldado (u ${u.toFixed(0)} < 420)`); }
    if (_t >= _protege.a && (ps.walk !== undefined || ps.anda)) res.caixas.push('PROTEGE: o soldado continua andando para João'); }
  // (P8 · pedido) SEPULTAMENTO: o túmulo FECHADO (a pedra redonda no lugar, ≤ 2 cm) e as flores à vista; nada de corpo nem de maca
  if (_sepulta) { const P = _pedraR.position; if (P.distanceTo(PEDRA_R) > 0.02) res.caixas.push(`TÚMULO ABERTO: a pedra fora do lugar (${(P.distanceTo(PEDRA_R) * 100).toFixed(0)} cm)`);
    if (!visivel(FLORES)) res.caixas.push('TÚMULO sem as flores'); }
  // (P9 · regras 42/87) a LUZ DA JANELA à vista tem CONTRASTE: no meio do retângulo do chão, a luminância COM a luz menos a do MESMO ponto SEM ela (o quadro _semBrilho,
  //   que esconde o retângulo e o feixe) ≥ 40 (luz declarada e invisível = ERRO)
  if (_luzJan) { const q = SPx(_luzJan.P);
    if (q[2] < 1 && q[0] > 10 && q[0] < W - 10 && q[1] > 10 && q[1] < H - 10 && !atrasDeAlguem(q)) {
      if (_semBrilho) _a126.luzPix[f] = { x: q[0], y: q[1], l: lumPx(q[0], q[1]) };
      else { const A = _a126.luzPix[f]; if (A && Math.abs(A.x - q[0]) < 2 && Math.abs(A.y - q[1]) < 2) { const d = lumPx(q[0], q[1]) - A.l; if (d < 40) res.caixas.push(`LUZ DA JANELA com CONTRASTE ${d.toFixed(0)} < 40 no chão (regra 42)`); } } } }
  // (P12 · regras 199/188, rodada 3) MÃO × BARBA medida no DESENHO: a mão ABERTA (palma vertical ou concha) é lida no cartão a partir do punho (os pixels da cor da pele
  //   ligados ao punho: a palma E as pontas dos dedos desenhadas), e a distância na TELA de qualquer pixel dela ao cabelo/barba/véu desenhado, menos o contorno (6 u), ≥ 3% da
  //   largura (a regra herdada usa um círculo de 64·palmasK em volta do punho e não via as pontas dos dedos do 08)
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D || !(D.barba || D.estilo === 'longo' || D.capuz)) continue;
    for (const sd of [-1, 1]) { const ab = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') || po.concha === true || po.concha === (sd < 0 ? 'e' : 'd'); if (!ab) continue;
      const d = maoBarba(k, sd); if (d !== null && d < 0.03) { res.caixas.push(`MÃO/BARBA: a mão ${sd < 0 ? 'esquerda' : 'direita'} DESENHADA de ${k} (pontas dos dedos) a ${(d * 100).toFixed(1)}% do cabelo/barba (< 3%: regra 199)`); break; } } }
  // (P11 · regra 68, rodada 2) CENÁRIO FATIADO nos interiores: grade, janela, coluna ou lamparina (FATIAS) cruzando a borda do quadro (a interna da moldura, quando à vista),
  //   na horizontal ou na vertical — ou inteira dentro ou inteira fora (a herdada só conhece as portas da casa de 115)
  //   [rodada 3] a MESA (modo 'faixa': móvel comprido em primeiro plano) pode atravessar o quadro de lado a lado, ou entrar por uma borda mostrando ≥ 15% da largura
  //   (lê como a mesa), mas NUNCA uma TIRA (< 15%: a faixa escura e a quina branca do 09); a borda de baixo não conta para ela; mesa escondida não conta
  { const e = 1 - 2 * MOLD_IN(); for (const [x, z, w, h, d, y0b, nome, modo] of FATIAS) { let a = 9, b = -9, y0 = 9, y1 = -9, atras = false;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [y0b, h]) { const q = proj(x + sx * w / 2, y, z + sz * d / 2); if (q[2] >= 1) atras = true; a = Math.min(a, q[0]); b = Math.max(b, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      if (atras || b < -e || a > e || y1 < -e || y0 > e) continue;
      if (modo === 'faixa' && nome === 'mesa' && !visivel(MESA_PECAS[1])) continue;
      if (modo === 'faixa') { const esq = a < -e && b > -e, dir = a < e && b > e, den = (Math.min(b, e) - Math.max(a, -e)) / (2 * e);
        if (esq !== dir && den < 0.15) { res.caixas.push(`CENÁRIO FATIADO pela borda: ${nome} entra pela borda ${esq ? 'esquerda' : 'direita'} só ${(den * 100).toFixed(1)}% da largura (< 15%: uma tira; de ${a.toFixed(3)} a ${b.toFixed(3)}, regra 68)`); break; } continue; }
      if ((a < -e && b > -e) || (a < e && b > e) || (y0 < -e && y1 > -e) || (y0 < e && y1 > e)) { res.caixas.push(`CENÁRIO FATIADO pela borda: ${nome} em x ${x.toFixed(2)} (de ${a.toFixed(3)} a ${b.toFixed(3)}, y ${y0.toFixed(3)} a ${y1.toFixed(3)}; borda ±${e.toFixed(3)}, regra 68)`); break; } } }
  // (P10 · regra 109) ARESTA vertical de INTERIOR (porta, cortina, encosto do trono, grade, janela, parede) sobre o topo de uma cabeça: a mesma conta da R1 herdada (que só
  //   olha as casas ao AR LIVRE), aqui para os interiores
  if (!_fora) for (const c6 of ARESTAS_IN) { const [x, z, w, hh, d, y0 = 0] = c6; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const fxv = sx * (cam.position.x - ex) > 0, fzv = sz * (cam.position.z - ez) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, y0, ez), qb = proj(ex, hh, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de interior sobre a cabeça de ${k} (regra 109; x ${(ex - x).toFixed(2)} da peça em ${x.toFixed(1)}, a ${((Math.abs(xe - qf[0]) - r) * 50).toFixed(1)}% do contorno)`); return; } } } }
}
// um ponto da tela (px) coberto por algum cartão à vista (o retângulo do cartão): a luz no chão atrás de alguém não se mede ali
function atrasDeAlguem(q) { for (const c of Object.values(cards)) { if (!c.m.visible) continue; const b = new THREE.Box3().setFromObject(c.m); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const s = SPx(V3(x, y, z)); x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
    if (q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1) return true; } return false; }

// [rodada 3] os pixels do CARTÃO (unidades u, v do desenho) numa janela: rgba de (u, v)
function pxCartao(k, u0, v0, u1, v1) { const c = cards[k], q = c.q, x0 = Math.max(0, Math.floor((u0 + 100) * q)), y0 = Math.max(0, Math.floor(v0 * q)), w = Math.max(1, Math.ceil((u1 - u0) * q)), h = Math.max(1, Math.ceil((v1 - v0) * q)), img = c.g.getImageData(x0, y0, w, h).data;
  return (u, v) => { const px = Math.round((u + 100) * q) - x0, py = Math.round(v * q) - y0; if (px < 0 || py < 0 || px >= w || py >= h) return null; const i = (py * w + px) * 4; return [img[i], img[i + 1], img[i + 2], img[i + 3]]; }; }
const _rgb = h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; };
const _perto = (p, c, tol) => p && p[3] >= 200 && Math.abs(p[0] - c[0]) <= tol && Math.abs(p[1] - c[1]) <= tol && Math.abs(p[2] - c[2]) <= tol;
// a curvatura da BOCA desenhada: (v médio do MEIO) − (v médio dos CANTOS) dos pixels de tinta na janela da boca (300 ± 60, 353 + desl − 25 … + 45); > 0 = cantos mais altos (sorriso)
function bocaCurva(k) { const po = _pose[k] || {}, my = 353 + deslCabeca(po), get = pxCartao(k, 238, my - 27, 362, my + 47), ink = _rgb('#241726'), pts = [];
  for (let v = Math.round(my - 25); v < my + 45; v++) for (let u = 240; u < 360; u++) if (_perto(get(u, v), ink, 8)) pts.push([u, v]);
  if (pts.length < 12) return null; let a = 1e9, b = -1e9; for (const [u] of pts) { a = Math.min(a, u); b = Math.max(b, u); } const L = b - a; if (L < 16) return null;
  const med = f => { const s = pts.filter(f); return s.length ? s.reduce((z, p) => z + p[1], 0) / s.length : null; };
  const ca = med(([u]) => u < a + 0.2 * L || u > b - 0.2 * L), me = med(([u]) => Math.abs(u - (a + b) / 2) < 0.15 * L); return ca === null || me === null ? null : me - ca; }
// a distância (fração da largura da tela) da mão DESENHADA (os pixels de pele ligados ao punho) ao cabelo/barba/véu desenhado, menos o contorno (6 u)
function maoBarba(k, sd) { const po = _pose[k], D = ELENCO[k], [hu, hv] = bracoPos(po.arms, sd).mao, pele = _rgb(D.pele), get = pxCartao(k, hu - 70, hv - 110, hu + 70, hv + 50);
  const seen = new Set(), fila = [], mao = []; for (let du = -6; du <= 6; du += 2) for (let dv = -6; dv <= 6; dv += 2) if (_perto(get(hu + du, hv + dv), pele, 10)) { const key = (hu + du) + ',' + (hv + dv); if (!seen.has(key)) { seen.add(key); fila.push([hu + du, hv + dv]); } }
  while (fila.length) { const [u, v] = fila.pop(); mao.push([u, v]); for (const [du, dv] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) { const U = u + du, V = v + dv, key = U + ',' + V; if (seen.has(key) || Math.abs(U - hu) > 68 || V < hv - 108 || V > hv + 48) continue; seen.add(key); if (_perto(get(U, V), pele, 10)) fila.push([U, V]); } }
  if (mao.length < 20) return null; const cab = pixelsCabelo(k); if (!cab.length) return null;
  const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
  const tela = mao.map(([u, v]) => { const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); return [(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]; });
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of tela) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const lim = 0.06 * W, perto = cab.filter(([x, y]) => x > x0 - lim && x < x1 + lim && y > y0 - lim && y < y1 + lim); if (!perto.length) return 1;
  let dm = 1e18; for (const [x, y] of tela) for (const [X, Y] of perto) { const dd = (x - X) ** 2 + (y - Y) ** 2; if (dd < dm) dm = dd; }
  return (Math.sqrt(dm) - 6 * esc) / W; }

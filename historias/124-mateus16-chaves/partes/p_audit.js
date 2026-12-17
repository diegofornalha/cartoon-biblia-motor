// ═════════ [110] AUDIT de 110/119 (a parte GERAL, que vale para esta história: ajoelhado, mão × cabelo/barba desenhado, mão encostada em outro cartão, margem da borda,
//   Jesus nunca bravo, arco do portão atrás da cabeça). As regras só da cananeia (migalhas, cachorrinho, clamor, silêncio, despacho, fé, cura) saíram junto com a cena.
//   Cada regra com um caso em testeQuebra que PRECISA falhar: lista em historias/124-mateus16-chaves/partes/testes.sh ═════════
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
// [revisão v111] o ponto Pw do vão do portão é VISTO pela câmera? (o primeiro objeto visível no raio, fora os cartões e o céu, é o próprio vão escuro)
const _rcA = new THREE.Raycaster(), _cardSet = new Set();
function arcoVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L + 0.05;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue;
    return !!(m.material && m.material.color && m.material.color.getHex() === 0x4a3020); }
  return false; }
const _migAnt = {}, _ajH = {};   // por QUADRO (round(t·30)): a altura de cada migalha e o aj de quem ajoelha (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1, nunca com o mesmo)
function auditoria110(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106, regras 1/53/57/196 + pedido) AJOELHADA só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro (nada de troca por limiar); antes de _ajoelha.a ela está de pé, depois de _ajoelha.b de joelhos
  if (_ajoelha && cards[_ajoelha.k].m.visible) { const aj = (_pose[_ajoelha.k] || {}).aj || 0, f = Math.round(_t * 30);
    if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${_ajoelha.k} ainda não está de joelhos depois de ${_ajoelha.b}`);
    const P = _ajH[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`AJOELHA de ${_ajoelha.k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
    _ajH[f] = { cena: _cena, aj }; }
  // (V8b · regra 199 · W13p de 103) a MÃO a ≥ 3% da largura do cabelo/barba/véu DESENHADO (os pixels da cor exata da peça, lidos no canvas), em pixels da TELA, para TODOS os cartões
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
      let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
      const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
  // (V9 · de 106, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA a menos de 3% da largura do contorno DESENHADO de outro cartão (alfa do canvas)
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
    const dist = (o, M, x, y, R) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
        cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
      const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
      { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40; }
      for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40, [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
        if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
      return dentro ? -dOut : dIn; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
        const pts = pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]];
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;
          const dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; } } } } }
  // (V10 · de 106, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de LADO, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta (isso é a regra 113)
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;
      if (x0 < 0.05 || x1 > 0.95) res.caixas.push(`${k} a ${(Math.min(x0, 1 - x1) * 100).toFixed(1)}% (${(Math.min(x0, 1 - x1) * W).toFixed(0)} px) da borda ${x0 < 0.05 ? 'esquerda' : 'direita'} (< 5%: nomeado ou do grupo)`); } }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (A1 · revisão v111 · regra 109) o ARCO ESCURO do portão da muralha (o vão de 2,0 × 2,3 m com o semicírculo em cima) nunca atrás da CABEÇA de ninguém:
  //   lê como capuz/cabelo. Amostra o vão em pontos de 10 cm e mede a distância, na tela, até o disco da cabeça desenhada (rosto ↔ topo) + 1% da largura
  //   (só conta o ponto do vão que a câmera VÊ: um raio da câmera até ele não bate antes em parede, casa ou muro — os cartões não contam)
  if (_fora) for (const [gx, gz] of ARCOS_H) { const pts = [];
    for (let x = -1.0; x <= 1.0001; x += 0.1) for (let y = 0.1; y <= 3.3; y += 0.1) { if (y > 2.3 && x * x + (y - 2.3) ** 2 > 1.0) continue; const q = proj(gx + x, y, gz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, V3(gx + x, y, gz - 0.02)]); }
    if (!pts.length) continue;
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] > 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, r = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      let dm = 1e9; for (const [x, y, Pw] of pts) { const d = Math.hypot(x - fx, y - fy); if (d >= dm || d > r + 0.03 * W) continue; if (arcoVisto(Pw)) dm = d; }
      if (dm < r + 0.01 * W) { res.caixas.push(`ARCO escuro do portão atrás da cabeça de ${k} (regra 109: lê como capuz; a ${((dm - r) / W * 100).toFixed(1)}% do contorno)`); break; } } }
}

// ═════════ [124] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e, onde há número, um caso no LIMITE: regra 140) ═════════
const LUZ_CONTRASTE = 40, POCA_MIN = 40;   // a luz do Pai soma ≥ 40 de luminância no pixel (regras 42/50 + lição dos revisores: "luz fraca ou da cor do fundo é reprovada")
const _lumBox = (q, n = 12) => { const gl = R.getContext(), bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
const _dentroQ = q => q && q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
// a luminância que a LUZ DO PAI (a coluna, a poça e o contraluz atrás dos ombros) soma no quadro RENDERIZADO: (1) no HALO ao lado da cabeça (1,5 raio da cabeça desenhada,
//   para o lado de fora), (2) no EIXO acima da cabeça (topo + 0,30 m) e (3) na POÇA, 0,35 m à frente dos pés (fora do cartão). Quadro SEM e COM a luz (regra 188: mede o desenho)
function luzPaiContraste(k) { const T = topoCartao(k), F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
  const P = cards[k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), G = V3(P.x + d.x, 0.05, P.z + d.z);
  const pts = { halo: [qf[0] + 1.5 * r * (TESTE === 'luzHaloDentro' ? 0 : 1), qf[1], qf[2]], eixo: proj(P.x, T.y + 0.30, P.z), poca: proj(G.x, G.y, G.z) };
  const luz = [CIL_H.G, POCA_H, ...POOLS.p.filter(m => m.visible)].filter(m => m.visible), out = {};
  luz.forEach(m => m.visible = false); R.render(scene, cam); const sem = {}; for (const [nm, q] of Object.entries(pts)) sem[nm] = _dentroQ(q) ? _lumBox(q) : null;
  luz.forEach(m => m.visible = true); R.render(scene, cam); for (const [nm, q] of Object.entries(pts)) out[nm] = sem[nm] == null ? null : +(_lumBox(q) - sem[nm]).toFixed(1);
  return out; }
const _giroAnt = {};
const AMEIA_MIN = 0.03, COTOVELO_DENTRO = 20, _cotDentro = {};   // (C1 tolera a PASSAGEM: ≤ 6 quadros seguidos, como a W12 herdada; a pose PARADA em "<" é ERRO)
// o ponto Pw do muro é VISTO pela câmera? nada opaco (fora os cartões e o céu) no raio antes de chegar a ele (o arcoVisto herdado só responde pelo vão escuro do portão)
function muroVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue; return false; } return true; }
function auditoria124(res, vis) {
  const vk = vis.map(([k]) => k);
  // (L1 · regras 42/50/128/188) a LUZ DO PAI sobre Pedro MEDIDA NO PIXEL, depois que ela chega (o ≥ 0,99): halo, eixo e poça somam ≥ 40 de luminância cada um
  if (_luzPai && _luzPai.o >= 0.99 && cards[_luzPai.k].m.visible) { const c = luzPaiContraste(_luzPai.k); res.luzPai = c;
    for (const nm of ['halo', 'eixo', 'poca']) { const v = c[nm]; if (v == null) res.caixas.push(`LUZ DO PAI: o ponto do ${nm} fora do quadro (não se mede)`);
      else if (v < (nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE)) res.caixas.push(`LUZ DO PAI fraca no ${nm}: só +${v.toFixed(1)} de luminância (< ${nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  //   (L2 · regras 13/61/80) a luz do Pai é de UM: a coluna centrada em quem a recebe (o _perdao herdado confere o eixo); ninguém mais no quadro dentro do cone
  if (_luzPai && _luzPai.o > 0.05 && CIL_H.G.visible) for (const k of vk) { if (k === _luzPai.k) continue; const m = cards[k].m, x = proj(m.position.x, 1.0, m.position.z)[0], lx = proj(CIL_H.G.position.x, 1.0, CIL_H.G.position.z)[0];
    const rx = CIL_H.r / cam.position.distanceTo(V3(CIL_H.G.position.x, cam.position.y, CIL_H.G.position.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (Math.abs(x - lx) < rx) res.caixas.push(`LUZ DO PAI também sobre ${k} (regra 80: luz para UM)`); }
  // (K1 · regras 46/60/93/138) a CHAVE à vista sempre tem UM dono que a segura (a pega na mão: A1 herdada) — chave visível sem dono = solta no ar
  if (visivel(CHAVE) && !_chave) res.caixas.push('CHAVE solta no ar (sem mão)');
  if (_chave && visivel(CHAVE) && !(_pose[_chave.dono] || {}).segura) res.caixas.push(`CHAVE na mão de ${_chave.dono} sem a pose de segurar`);
  //   (K2 · regras 46/60) depois da entrega, Pedro à vista = a chave na mão DELE (objeto que some da mão = ERRO)
  if (_t >= T_CHAVE + 0.05 && cards.pedro.m.visible && !(visivel(CHAVE) && _chave && _chave.dono === 'pedro')) res.caixas.push('CHAVE sumiu da mão de Pedro (depois da entrega)');
  //   (K3 · regra 132) a PONTA da chave (e a pega) a ≥ 3% da largura do contorno da cabeça de QUALQUER cartão (a ponta de adereço nunca termina no rosto nem na barba)
  if (visivel(CHAVE) && _chave && _chave.s > 0.3) { const pts = [pontaChave(), CHAVE.localToWorld(V3(0, CHAVE_L * 0.6, 0)), CHAVE.localToWorld(V3(0.065, CHAVE_L - 0.03, 0))].map(P => proj(P.x, P.y, P.z));
    for (const [k] of vis) { const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] >= 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, rr = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      const dm = Math.min(...pts.map(q => Math.hypot((q[0] + 1) / 2 * W - fx, (1 - q[1]) / 2 * H - fy))) - rr;
      if (dm < 0.03 * W) { res.caixas.push(`CHAVE a ${(dm / W * 100).toFixed(1)}% da cabeça de ${k} (< 3%: regra 132)`); break; } } }
  //   (K4 · regra 101/107) a chave de FACE para a câmera (o plano do anel a ≤ 45° da tela), fora do instante do giro
  if (visivel(CHAVE) && !(_giro && _t > _giro.a - 0.02 && _t < _giro.b + 0.02)) { const n = V3(0, 0, 1).applyQuaternion(CHAVE.getWorldQuaternion(new THREE.Quaternion())), c = cam.getWorldDirection(new THREE.Vector3()).negate();
    const ang = Math.acos(clamp(Math.abs(n.dot(c)), 0, 1)) * 180 / Math.PI; if (ang > 45) res.caixas.push(`CHAVE de lado para a câmera (${ang.toFixed(0)}° > 45°: regra 101, vira barra)`); }
  //   (K5 · regras 27/8) na palavra "chaves" (42,46–42,86) e no "ligar" a chave tem ≥ 10% da altura do quadro (o _obj herdado também confere a borda)
  if (visivel(CHAVE) && ((_t >= 42.46 && _t <= 42.86) || (_t >= 44.06 && _t <= 44.37))) { const a = altObj([CHAVE]); if (a < 0.10) res.caixas.push(`CHAVE com ${(a * 100).toFixed(1)}% da altura na palavra (< 10%: regra 27)`); }
  // (G1 · regra 2) o GIRO da chave ("ligar"/"desligar") é ANIMADO: no máximo 0,35 rad por quadro (nada de troca por limiar) e, depois de _giro.b, ela está no estado novo
  //   (o ângulo medido = o da NORMAL da face da chave com a direção da câmera: 0 = a face de frente, π = virada; a inclinação na tela não entra)
  if (_giro && visivel(CHAVE)) { const f = Math.round(_t * 30), n = V3(0, 0, 1).applyQuaternion(CHAVE.getWorldQuaternion(new THREE.Quaternion())), c = cam.getWorldDirection(new THREE.Vector3()).negate(), a = Math.atan2(n.clone().cross(c).length(), n.dot(c));
    const A = _giroAnt[f - 1]; if (A && A.cena === _cena && Math.abs(a - A.a) > 0.35) res.caixas.push(`GIRO da chave SALTA ${(Math.abs(a - A.a)).toFixed(2)} rad num quadro (regra 2)`);
    if (_t > _giro.b + 0.02 && Math.abs(a - (_giro.para > 1 ? Math.PI : 0)) > 0.2) res.caixas.push(`GIRO: a chave não chegou ao estado novo depois de ${_giro.b} (${a.toFixed(2)} rad)`);
    _giroAnt[f] = { cena: _cena, a }; }
  // (P1 · regras 139/174) a PEDRA nunca rente ao topo de uma cabeça: nenhum vértice do contorno do penedo (mais longe que o cartão) a menos de 3% da altura do topo da cabeça,
  //   na faixa da largura da cabeça (o topo do penedo atrás da cabeça lê como chapéu/cabelo)
  if (visivel(PEDRA_G)) { const pos = []; PEDRA_G.updateMatrixWorld(true); PEDRA_G.children.forEach(m => { if (!m.isMesh) return; const g = m.geometry.attributes.position; for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld); const q = proj(v.x, v.y, v.z); if (q[2] < 1) pos.push([q, cam.position.distanceTo(v)]); } });
    for (const [k] of vis) { const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02, dK = cam.position.distanceTo(cards[k].m.position);
      let topo = -9; for (const [q, d] of pos) if (d > dK && Math.abs(q[0] - qf[0]) < r && q[1] > topo) topo = q[1];
      if (topo > -9 && Math.abs(topo - qt[1]) / 2 < 0.03 && topo < qt[1] + 0.06 && topo > qf[1]) { res.caixas.push(`PEDRA rente ao topo da cabeça de ${k} (a ${(Math.abs(topo - qt[1]) / 2 * 100).toFixed(1)}% da altura < 3%: regras 139/174)`); break; } } }
  // (P2 · regras 8/182) em "pedra" (34,55–34,91) o penedo INTEIRO no quadro (a ≥ 5% das bordas) e com ≥ 15% da altura, e o braço de Jesus estendido para ele
  if (_pedraChave && _t >= 34.55 && _t <= 34.91) { const c = caixaTela([PEDRA_M]); if (!c || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9) res.caixas.push('PEDRA cortada pela borda na palavra (regra 182)');
    const a = altObj([PEDRA_M]); if (a < 0.15) res.caixas.push(`PEDRA com ${(a * 100).toFixed(0)}% da altura na palavra (< 15%: regra 8)`);
    const po = _pose.jesus; if (po && po.arms) { const m = bracoPos(po.arms, 1).mao; if (m[0] < 470) res.caixas.push(`PEDRA: a mão de Jesus não aponta para ela (u ${m[0].toFixed(0)} < 470)`); } }
  // (N1 · regra 3) "avisa firme pra ninguém": a PALMA do "não" à frente do peito (palmas) depois de 'desde'; nada de dedo na boca ("psiu" perto da cabeça)
  if (_naoConta && _t >= _naoConta.desde && cards[_naoConta.k].m.visible) { const po = _pose[_naoConta.k] || {}; if (po.palmas !== 'd' && po.palmas !== true && _t < (_naoConta.ate ?? 54.6)) res.caixas.push(`NÃO CONTAR: ${_naoConta.k} sem a palma do "não"`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`NÃO CONTAR: a mão de ${_naoConta.k} perto da cabeça (lê como "psiu"/coceira: regra 3)`); break; } }
  // (S2 · pedido "bem sério") nos planos SÉRIOS de Jesus: nada de sorriso (família alegre) nem de raiva/trama
  if (_serioJ && _t >= _serioJ.a && _t <= _serioJ.b && cards[_serioJ.k].m.visible) { const fm = FAMILIA((_pose[_serioJ.k] || {}).e); if (['alegre', 'raiva', 'trama'].includes(fm)) res.caixas.push(`SÉRIO: ${_serioJ.k} com cara de ${fm} ('${_pose[_serioJ.k].e}')`); }
  // (H1 · pedido "portas do Hades nunca assustadoras") nenhum quadro escuro de medo: nada de choque/medo/pânico em ninguém e o céu nunca escurece (hi ≥ 1,0 em todo plano)
  for (const k of vk) if (['choque', 'falaChoque', 'medo', 'falaMedo', 'panico', 'grita'].includes((_pose[k] || {}).e)) { res.caixas.push(`${k} com cara de MEDO ('${_pose[k].e}'): nada assustador nesta história`); break; }
  // (M1 · revisão v125 5 · regras 139/109) as AMEIAS da muralha nunca rentes ao topo de uma cabeça: a linha de cima do muro (y 4,2) e a das ameias (y 4,75),
  //   na faixa da largura da cabeça, a ≥ 3% da altura do quadro do TOPO da cabeça, acima OU abaixo dele (como a P1 da pedra: a linha que passa rente ao contorno
  //   de cima lê como chapéu/coroa; a que cruza atrás do rosto, bem abaixo do topo, é só o horizonte). Só conta o ponto do muro
  //   que a câmera VÊ (muroVisto: casa, pedra ou árvore na frente esconde)
  { const z = MURO_H[1] + MURO_H[4] / 2 + 0.15,   /* (0,15 m à frente da face: fora do contorno do próprio muro, senão o raio bate nele mesmo) */ x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, linhas = [4.2, 4.75].map(y => { const L = []; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) L.push([q, V3(x, y, z)]); } return L; });
    fora: for (const [k] of vis) { if (!cards[k].m.visible) continue; const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      if (qf[2] >= 1) continue;
      for (const L of linhas) for (const [q, Pw] of L) if (Math.abs(q[0] - qf[0]) < r && q[1] > qf[1] && Math.abs(q[1] - qt[1]) / 2 < AMEIA_MIN && muroVisto(Pw)) {
        res.caixas.push(`AMEIAS do muro rentes ao topo da cabeça de ${k} (a ${((q[1] - qt[1]) / 2 * 100).toFixed(1)}% da altura do topo; precisa ≥ ${AMEIA_MIN * 100}%, acima ou abaixo: regra 139)`); break fora; } } }
  // (C1 · revisão v125 2 · lição "braço em <") COTOVELO PARA DENTRO: no braço que DESCE (a reta ombro→mão mais vertical que horizontal), o cotovelo desenhado,
  //   medido na perpendicular dessa reta, nunca mais de 20 px do lado do CORPO (dobra para dentro com a mão para fora = "<", quebrado); para fora não conta.
  //   O "<" é o braço com os DOIS pedaços descendo (a mão ≥ 40 px abaixo do cotovelo); o antebraço na horizontal (a palma que apresenta, de 119) não é "<"
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue;
    for (const sd of [-1, 1]) { const { sh, cot, mao } = bracoPos(po.arms, sd), Lx = mao[0] - sh[0], Ly = mao[1] - sh[1], Ln = Math.hypot(Lx, Ly); if (Ln < 60 || Math.abs(Ly) < Math.abs(Lx) || mao[1] - cot[1] < 40) continue;   // (só o braço que DESCE nos dois pedaços: com o antebraço na horizontal, a palma que apresenta, o cotovelo junto do corpo é o natural)
      let nx = -Ly / Ln, ny = Lx / Ln; if (nx * -sd < 0) { nx = -nx; ny = -ny; } const dev = (cot[0] - sh[0]) * nx + (cot[1] - sh[1]) * ny;
      const id = k + sd, f = Math.round(_t * 30), A = _cotDentro[id], n = dev > COTOVELO_DENTRO ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0;   /* (o mesmo quadro auditado de novo reaproveita a conta) */ _cotDentro[id] = { cena: _cena, f, n };
      if (n > 6) { res.caixas.push(`COTOVELO PARA DENTRO: braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} em "<" (${dev.toFixed(0)} px > ${COTOVELO_DENTRO}) por ${n} quadros`); break; } } }
}

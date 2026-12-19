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


// ═════════ [129] AUDIT própria: as regras de [124] que valem aqui (L1/L2 luz medida no pixel, P1 pedra, S2 sério, H1 sem medo, M1 ameias, C1 cotovelo), as de [128]
//   (C2, T2, M2) e as novas [129]. Cada regra com um caso em testeQuebra que PRECISA falhar e, onde há número, um caso no LIMITE (regra 140) ═════════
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
const AMEIA_MIN = 0.03, COTOVELO_DENTRO = 20, _cotDentro = {};   // (C1 tolera a PASSAGEM: ≤ 6 quadros seguidos, como a W12 herdada; a pose PARADA em "<" é ERRO)
// o ponto Pw do muro é VISTO pela câmera? nada opaco (fora os cartões e o céu) no raio antes de chegar a ele (o arcoVisto herdado só responde pelo vão escuro do portão)
function muroVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue; return false; } return true; }
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }

const OMBROS_V2 = 530, OMBROS_V1 = 600, COTOVELO_PUXA = 150, COPA_FOLGA = 0.6, C2_QUADROS = 6, _w1h = {}, _w2h = {}, _q1h = {}, _c2m = {};
function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // (de 115/116: a linha interna da moldura MEDIDA no render; conferida de novo aqui: ver relatório)
function auditoria129(res, vis) {
  const vk = vis.map(([k]) => k);
  // (L1 · regras 42/50/128/188) a LUZ DA GLÓRIA DO PAI sobre Jesus (19) MEDIDA NO PIXEL, depois que ela chega (o ≥ 0,99): halo, eixo e poça somam ≥ 40 de luminância cada um
  if (_luzPai && _luzPai.o >= 0.99 && cards[_luzPai.k].m.visible) { const c = luzPaiContraste(_luzPai.k); res.luzPai = c;
    for (const nm of ['halo', 'eixo', 'poca']) { const v = c[nm]; if (v == null) res.caixas.push(`LUZ DO PAI: o ponto do ${nm} fora do quadro (não se mede)`);
      else if (v < (nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE)) res.caixas.push(`LUZ DO PAI fraca no ${nm}: só +${v.toFixed(1)} de luminância (< ${nm === 'poca' ? POCA_MIN : LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  //   (L2 · regras 13/61/80) a luz do Pai é de UM: a coluna centrada em quem a recebe (o _perdao herdado confere o eixo); ninguém mais no quadro dentro do cone
  if (_luzPai && _luzPai.o > 0.05 && CIL_H.G.visible) for (const k of vk) { if (k === _luzPai.k) continue; const m = cards[k].m, x = proj(m.position.x, 1.0, m.position.z)[0], lx = proj(CIL_H.G.position.x, 1.0, CIL_H.G.position.z)[0];
    const rx = CIL_H.r / cam.position.distanceTo(V3(CIL_H.G.position.x, cam.position.y, CIL_H.G.position.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (Math.abs(x - lx) < rx) res.caixas.push(`LUZ DO PAI também sobre ${k} (regra 80: luz para UM)`); }
  // (P1 · regras 139/174) a PEDRA nunca rente ao topo de uma cabeça: nenhum vértice do contorno do penedo (mais longe que o cartão) a menos de 3% da altura do topo da cabeça,
  //   na faixa da largura da cabeça (o topo do penedo atrás da cabeça lê como chapéu/cabelo)
  if (visivel(PEDRA_G)) { const pos = []; PEDRA_G.updateMatrixWorld(true); PEDRA_G.children.forEach(m => { if (!m.isMesh) return; const g = m.geometry.attributes.position; for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld); const q = proj(v.x, v.y, v.z); if (q[2] < 1) pos.push([q, cam.position.distanceTo(v)]); } });
    for (const [k] of vis) { const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02, dK = cam.position.distanceTo(cards[k].m.position);
      let topo = -9; for (const [q, d] of pos) if (d > dK && Math.abs(q[0] - qf[0]) < r && q[1] > topo) topo = q[1];
      if (topo > -9 && Math.abs(topo - qt[1]) / 2 < 0.03 && topo < qt[1] + 0.06 && topo > qf[1]) { res.caixas.push(`PEDRA rente ao topo da cabeça de ${k} (a ${(Math.abs(topo - qt[1]) / 2 * 100).toFixed(1)}% da altura < 3%: regras 139/174)`); break; } } }
  // (N1 · regra 3, de 124 · revisão 2 do v130) o "NÃO" de Pedro (07: "isso não vai acontecer") e o de Jesus (09: "pra trás de mim"): a PALMA de pé à frente do
  //   peito entre 'desde' e 'ate'; nenhuma mão perto da cabeça (v < 455: lê "psiu"/coceira). A palma na barba é a B3 (regra 183) e a mão no quadril a Q (regra 82)
  if (_naoConta && _t >= _naoConta.desde && cards[_naoConta.k].m.visible) { const po = _pose[_naoConta.k] || {};
    if (po.palmas !== 'd' && po.palmas !== true && _t < _naoConta.ate) res.caixas.push(`NÃO: ${_naoConta.k} sem a palma do "não" (regra 3)`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`NÃO: a mão de ${_naoConta.k} perto da cabeça (lê como "psiu"/coceira: regra 3)`); break; } }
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
  // (M2 · de 128 · lição "mão no peito baixa com _maoPeito desligado") NINGUÉM põe a mão no peito nesta história sem a checagem dela ligada: mão na caixa do peito (u 235–365,
  //   v 440–540) sem as mãos postas (ora) e sem _maoPeito daquele personagem = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora || (po.segura && _segura.some(sg => sg.dono === k))) continue;   // [rev 1 v129] o pão SEGURO nas duas mãos à frente do peito não é "mão no peito" (o braço é medido por W12/C1)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540 && !(_maoPeito && _maoPeito.k === k)) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}) sem a checagem _maoPeito ligada`); break; } } }
  // (C2 · de 128, revisão 1 do v129: o braço do pão em "<", regras 4/133/197) o COTOVELO para DENTRO do peito: o cotovelo desenhado ≥ 40 para o meio além da linha do ombro e a mão
  //   ≥ 40 para FORA do cotovelo (o antebraço volta para fora: um "<" sobre o peito) = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }   // a AUDIT pode chamar 2× no mesmo t: repete o veredito
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }   // o PASSAR de um gesto (≤ 0,2 s, como W12) não conta; PARADO em "<" conta
  // (T2 · de 128, revisão 1 do v129, regra 174) COPA de árvore/arbusto ATRÁS de uma cabeça lê cabelo verde ou capuz: nenhuma folhagem (as esferas/cones verdes do CENARIO visível),
  //   projetada na tela, mais LONGE que o cartão e a menos de 0,6 raio do CONTORNO da cabeça desenhada de quem está no quadro
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }

  // ——— [129] as regras novas ———
  // (W1 · lição "câmera que anda mais rápido que quem caminha: parecem andar de COSTAS") quem ANDA (pernas mexendo) se desloca na TELA para o MESMO lado em que se desloca
  //   no mundo (a projeção do passo no eixo da câmera): o x do cartão na tela, entre dois quadros seguidos (1/30 s) do mesmo plano, nunca vai para o lado contrário
  //   (|Δx| > 0,3 px com o sinal trocado = ERRO). Medido no cartão DESENHADO (posição projetada), não na velocidade declarada
  { const fq = Math.round(_t * 30), cur = {}, R0 = camR();
    for (const [k, c] of vis) { const po = _pose[k]; if (!po || !po.anda) continue; const P = c.m.position, q = proj(P.x, 1.0, P.z); cur[k] = { sx: (q[0] + 1) / 2 * W, w: V3(P.x, 0, P.z), R: R0.clone() }; }
    if (Math.abs(_t * 30 - fq) < 0.05) { _w1h[_cena + '|' + fq] = cur; const A = _w1h[_cena + '|' + (fq - 1)];
      if (A) for (const k of Object.keys(cur)) { const a = A[k]; if (!a) continue; const dw = cur[k].w.clone().sub(a.w).dot(R0), ds = cur[k].sx - a.sx;
        if (Math.abs(dw) > 1e-4 && ds * Math.sign(dw) < -0.3) { res.caixas.push(`${k} anda DE COSTAS na tela (no mundo para ${dw < 0 ? 'a esquerda' : 'a direita'}, na tela ${ds.toFixed(1)} px: a câmera vai mais rápido que o passo)`); break; } } } }
  // (W2 · regra 104) a DIREÇÃO de quem anda nos planos do caminho (_anda.dir ≠ 0): todos para o MESMO lado do mundo (x crescente ou decrescente), nunca o contrário
  //   (o histórico é por QUADRO, não "o último visto": a AUDIT pode ser chamada 2× no mesmo t, como na C2)
  if (_anda && _anda.dir) for (const k of _anda.ks) { if (!cards[k].m.visible || !(_pose[k] || {}).anda) continue; const fq = Math.round(_t * 30), x = cards[k].m.position.x, A = _w2h[_cena + k + '|' + (fq - 1)];
    if (A !== undefined && Math.abs(x - A) > 1e-4 && Math.sign(x - A) !== _anda.dir) res.caixas.push(`${k} anda para o lado CONTRÁRIO do caminho (regra 104)`); _w2h[_cena + k + '|' + fq] = x; }
  // (S1 · "e me segue" / "seguir ele") quem SEGUE vai ATRÁS de quem guia: depois de 'desde', na TELA, cada um dos que seguem fica do lado de TRÁS do guia (o lado de onde
  //   vem o caminho: _anda.dir = −1 → à direita dele), e o guia ainda à vista; quem segue e anda, anda para o mesmo lado do guia (W2)
  if (_segue && _t >= _segue.desde) { const g = cards[_segue.lider].m; if (!g.visible) res.caixas.push(`SEGUIR: ${_segue.lider} (quem guia) fora da tela`);
    else { const xg = proj(g.position.x, 1.0, g.position.z)[0], dir = (_anda && _anda.dir) || -1;
      for (const k of _segue.ks) { const c = cards[k].m; if (!c.visible) continue; const x = proj(c.position.x, 1.0, c.position.z)[0]; if ((x - xg) * -dir < 0.04) { res.caixas.push(`SEGUIR: ${k} não está ATRÁS de ${_segue.lider} na tela (vai na frente ou ao lado)`); break; } } } }
  // (D1 · lição "gesto que lê como DAR DE OMBROS": palmas para cima na cintura) as DUAS palmas para cima (concha) com as duas mãos abaixo do peito (v > 530), ou UMA palma
  //   para cima na altura do quadril (v > 600) = ERRO (o "não sei"); a palma da fala fica à altura do peito, para o lado de quem ouve
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; const cs = [-1, 1].filter(sd => po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')).map(sd => bracoPos(po.arms, sd).mao[1]);
    if (cs.length === 2 && cs.every(v => v > OMBROS_V2)) res.caixas.push(`DAR DE OMBROS: ${k} com as DUAS palmas para cima abaixo do peito (v ${cs.map(v => v.toFixed(0)).join('/')} > ${OMBROS_V2}: lê "sei lá")`);
    else if (cs.some(v => v > OMBROS_V1)) res.caixas.push(`DAR DE OMBROS: ${k} com a palma para cima no QUADRIL (v ${Math.max(...cs).toFixed(0)} > ${OMBROS_V1})`); }
  // (T1 · regra 59) a IMAGEM do mercador (o mercador e as moedas) SÓ dentro da MOLDURA dourada; e, com a moldura à vista, ninguém da cena real (Jesus, Pedro, d3, d4) no quadro
  if ((cards.merc.m.visible || MOEDAS3.some(m => m.visible)) && !MOLDURA.visible) res.caixas.push('IMAGEM do mercador fora da MOLDURA dourada (regra 59: lê como fato)');
  if (MOLDURA.visible) for (const k of ['jesus', 'pedro', 'd3', 'd4']) if (cards[k].m.visible) { res.caixas.push(`MOLDURA com ${k} dentro (a imagem e a cena real misturadas)`); break; }
  // (Q1 · regras 43/119/138) as MOEDAS largadas: (a) no quadro da troca, a moeda 3D tem a MESMA largura na tela que a desenhada na palma (48 px do cartão: ± 15%);
  //   (b) depois de largadas, cada moeda só DESCE (nunca para nem sobe no ar: objeto sem apoio) até sair do quadro por baixo ou chegar ao chão; (c) a imagem do
  //   "ganhar o mundo": antes da troca, as moedas na palma (desenhadas) e o rosto SEM alegria (nunca a família alegre)
  if (_moedas && cards[_moedas.k].m.visible) { const k = _moedas.k, po = _pose[k] || {}, fq = Math.round(_t * 30);
    if (_t < _moedas.t0 && !po.moedas) res.caixas.push(`MOEDAS: ${k} sem as moedas na palma antes de largar`);
    if (_t < _moedas.t0 + 0.4 && FAMILIA(po.e) === 'alegre') res.caixas.push(`MOEDAS com ALEGRIA no rosto de ${k} ('${po.e}': o mundo que não traz alegria)`);
    const m0 = MOEDAS3[0]; if (m0.visible && _t - _moedas.t0 < 1 / 30 + 1e-3) { const C = m0.position, R0 = camR(), a = proj(C.x - R0.x * 0.032 * m0.scale.x, C.y, C.z - R0.z * 0.032 * m0.scale.x), b = proj(C.x + R0.x * 0.032 * m0.scale.x, C.y, C.z + R0.z * 0.032 * m0.scale.x);
      const s0 = poseCartao(k, 276, 520), s1 = poseCartao(k, 324, 520), qa = proj(s0.x, s0.y, s0.z), qb = proj(s1.x, s1.y, s1.z), w3 = Math.abs(b[0] - a[0]), wd = Math.abs(qb[0] - qa[0]);
      if (Math.abs(w3 / wd - 1) > 0.15) res.caixas.push(`MOEDA 3D com ${(w3 / wd * 100).toFixed(0)}% da largura da desenhada na troca (regra 43: ± 15%)`); }
    MOEDAS3.forEach((m, i) => { if (!m.visible) return; const A = _q1h[_cena + i + '|' + (fq - 1)]; if (A !== undefined && m.position.y > A - 1e-4 && m.position.y > 0.02) res.caixas.push(`MOEDA ${i} parada ou subindo no ar (sem apoio: regra 138)`); _q1h[_cena + i + '|' + fq] = m.position.y; }); }
  // (B1 · lição "MOLD_IN 0,0445 se houver moldura", regras 6/156) com a MOLDURA à vista, a margem de 5% de quem está no _foco conta da borda INTERNA dela (4,45% da largura,
  //   MEDIDA no render) e não da borda da tela: o contorno desenhado (alfa do canvas) a ≥ MOLD_IN + 5% dos dois lados
  if (MOLDURA.visible) for (const k of _foco) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < MOLD_IN() || y > 1 - MOLD_IN()) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    if (x0 <= x1 && (x0 < MOLD_IN() + 0.05 || x1 > 1 - MOLD_IN() - 0.05)) res.caixas.push(`${k} a ${((Math.min(x0, 1 - x1) - MOLD_IN()) * 100).toFixed(1)}% da borda INTERNA da moldura (< 5%: a moldura come ${(MOLD_IN() * 100).toFixed(2)}%)`); }
  // (R1 · pedido "Pedro recuando, cabeça baixa") o RECUO: depois de _recua.b, quem recua está ≥ 0,5 m mais LONGE de Jesus do que no começo e de cabeça BAIXA (queixo ≥ 0,3)
  if (_recua && _t >= _recua.b && cards[_recua.k].m.visible) { const P = cards[_recua.k].m.position, Jm = cards.jesus.m.position, d = Math.hypot(P.x - Jm.x, P.z - Jm.z) - _recua.d0, po = _pose[_recua.k] || {};   /* [136] a distância do começo vem no próprio _recua (d0): sem as posições de 129 */
    if (d < 0.5) res.caixas.push(`RECUO: ${_recua.k} só ${d.toFixed(2)} m mais longe de Jesus (< 0,5 m)`); if ((po.queixo || 0) < 0.3) res.caixas.push(`RECUO: ${_recua.k} sem baixar a cabeça (queixo ${(po.queixo || 0).toFixed(2)} < 0,3)`); void Jm; }
  // (A1 · pedido "mão no braço ok se não ler como empurrão", regras 154/188/197) a MÃO NO BRAÇO medida no DESENHO: a mão de quem puxa a ≤ 3% da largura do ponto do braço
  //   do outro (o antebraço, logo abaixo do cotovelo desenhado), abaixo do ombro dele (nunca no pescoço nem no rosto) e o cotovelo DOBRADO (≤ 150°: braço esticado lê empurrão)
  if (_maoBraco && cards[_maoBraco.quem].m.visible && cards[_maoBraco.outro].m.visible) { const { quem, sd, outro, P } = _maoBraco, b = bracoPos(_pose[quem].arms, sd), Hm = poseCartao(quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z), o = proj(P.x, P.y, P.z);
    const d = Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; if (d > 0.03) res.caixas.push(`MÃO NO BRAÇO de ${outro} longe do braço (${(d * 100).toFixed(1)}% da largura > 3%)`);
    const [, vv] = noDesenho(outro, Hm); if (vv < 500) res.caixas.push(`MÃO NO BRAÇO alta demais: no ombro/pescoço de ${outro} (v ${vv.toFixed(0)} < 500)`);
    const u1 = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], u2 = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]], ang = Math.acos(clamp((u1[0] * u2[0] + u1[1] * u2[1]) / (Math.hypot(...u1) * Math.hypot(...u2)), -1, 1)) * 180 / Math.PI;
    if (ang > COTOVELO_PUXA) res.caixas.push(`MÃO NO BRAÇO com o braço ESTICADO (cotovelo ${ang.toFixed(0)}° > ${COTOVELO_PUXA}°: lê como empurrão)`); }
}
// ——— [129 revisão 2 · regras 81/188] o OLHO DESENHADO no corte: a FAMÍLIA não basta ('calmo' e 'serenoN' são ambos "neutro", mas um tem a pálpebra caída e a
//   sobrancelha em arco e o outro o olho aberto sem sobrancelha). OLHO_D(e) devolve QUAL desenho de olho+sobrancelha o toon2.js faz (o mesmo despacho de face/face0:
//   as falas viram os olhos delas; o ramo padrão — olho aberto, sem sobrancelha — vale para serenoN/falaN/neutral/talk). Vale para QUEM aparece dos dois lados do
//   corte (não só o _foco). Caso que PRECISA falhar: olhoCorte (Jesus 'calmo' no começo do 09) e olhoSobrancelha ('perplexo': mesmo olho, sobrancelha erguida).
const OLHO_REDIR = { falaSerio: 'serenoN', falaSerenoN: 'serenoN', falaN: 'serenoN', falaAlegre: 'alegre', gritaChoque: 'choque', maravilha: 'surprised', assombro: 'perplexo',
  falaTriste: 'sad', falaFocus: 'focus', falaConfuso: 'confuso', falaAngustia: 'angustia', falaSereno: 'semi', falaCalmo: 'calmo', falaSurpreso: 'surprised', falaFeliz: 'alegre',
  falaMedo: 'medo', falaChoque: 'choque', falaChora: 'chora', falaFirme: 'firme', falaCorajoso: 'corajoso' };
const OLHO_PROPRIO = { sleep: 'fechado', sereno: 'fechado', serenoSorri: 'fechado', boceja: 'fechado', angry: 'raiva', bravo: 'raiva', medo: 'medo', choque: 'medo', surprised: 'espanto', panico: 'panico',
  calmo: 'calmo', sopra: 'calmo', reverente: 1, happy: 1, grita: 1, confuso: 1, ri: 1, tonto: 1, disfarca: 1, semi: 1, angustia: 1, chama: 1, sorrisoFalso: 1, alegre: 1, corajoso: 1,
  firme: 1, chora: 1, ternura: 1, abatido: 1, sad: 1, focus: 1, perplexo: 1, tired: 1 };
function OLHO_D(e) { if (!e) return null; const f = OLHO_REDIR[e] || e, p = OLHO_PROPRIO[f]; return p === 1 ? f : p || 'aberto'; }
function olhoCorte(A, Bs) { const err = [];
  for (const k of Object.keys(A.ks)) { const a = A.ks[k], b = Bs.ks[k]; if (!b || !a.e || !b.e) continue; const oa = OLHO_D(a.e), ob = OLHO_D(b.e);
    if (oa !== ob) err.push(`OLHO DESENHADO de ${k} muda no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': ${oa} → ${ob}; pálpebra/sobrancelha saltam: a troca é DENTRO do plano)`); }
  return err; }

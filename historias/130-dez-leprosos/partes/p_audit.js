// ═════════ [110] AUDIT de 110/119 (a parte GERAL, que vale para esta história: ajoelhado, mão × cabelo/barba desenhado, mão encostada em outro cartão, margem da borda,
//   Jesus nunca bravo, arco do portão atrás da cabeça). As regras só da cananeia (migalhas, cachorrinho, clamor, silêncio, despacho, fé, cura) saíram junto com a cena.
//   Cada regra com um caso em testeQuebra que PRECISA falhar: lista em historias/130-dez-leprosos/partes/testes.sh ═════════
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

// ═════════ [130] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e, onde há número, um caso no LIMITE: regra 140) ═════════
//   Herdadas e trazidas para cá: M1 ameias e C1 cotovelo (de 124), C2 "<", T2 copa, O1 oferta ≠ súplica, K3 borda do objeto, N1 o passo na tela e L1 luz no pixel (de 128).
//   Próprias: D1 a conta dos DEZ, P2 a distância de Jesus, A1 o pano sem flutuar, F1 o figurino só do tempo (e nada de mancha), V2 o levantar, G1 o clamor e o louvor.
const LUZ_CONTRASTE = 40, BORDA_OBJ = 0.05, OFERTA_DIST = 60, C2_QUADROS = 6, COPA_FOLGA = 0.6, AMEIA_MIN = 0.03, COTOVELO_DENTRO = 20, _cotDentro = {}, _c2m = {};
const DEZ_ALT = 0.03, LONGE_MIN = 5.0, LEVANTA_MIN = 0.15, PANO_LONGE = 0.6, PANO_VAO = 0.03;
const GARCOM_ANG = 50, OLHAR_ANG = 50, _garcom = {};   // [revisão v131]
let _olharTela = null;
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// o ponto Pw do muro é VISTO pela câmera? nada opaco (fora os cartões e o céu) no raio antes de chegar a ele (de 124)
function muroVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue; return false; } return true; }
// a cabeça DESENHADA de k na tela (px): o centro do rosto e o raio (rosto → topo)
function cabecaT130(k) { const F = rostoCartao(k), T = topoCartao(k), f = SPx(F), tq = SPx(T); return { x: f[0], y: f[1], z: f[2], r: Math.hypot(f[0] - tq[0], f[1] - tq[1]), topo: tq[1] }; }
function auditoria130(res, vis) {
  const vk = vis.map(([k]) => k);
  // (D1 · pedido "o DEZ tem que ficar claro" + regras 8/35) na palavra "dez" (_conta10) os DEZ à vista: cada um com ≥ 3% da altura do quadro (o cartão inteiro na tela),
  //   e as cabeças SEPARADAS (nenhum disco de cabeça encostando no de outro: dá para contar uma a uma)
  if (_conta10 && _t >= _conta10.a && _t <= _conta10.b) { const ks = _conta10.ks.filter(k => cards[k].m.visible); if (ks.length !== 10) res.caixas.push(`CONTA DOS DEZ: só ${ks.length} à vista em "dez" (precisa os 10)`);
    const cb = {}; for (const k of ks) { const a = SPx(poseCartao(k, 300, 100)), b = SPx(poseCartao(k, 300, 975)), h = Math.abs(b[1] - a[1]) / H; cb[k] = cabecaT130(k);
      if (h < DEZ_ALT) res.caixas.push(`CONTA DOS DEZ: ${k} com ${(h * 100).toFixed(1)}% da altura (< ${DEZ_ALT * 100}%)`);
      if (Math.min(a[0], b[0]) < 0 || Math.max(a[0], b[0]) > W || a[1] < 0 || b[1] > H) res.caixas.push(`CONTA DOS DEZ: ${k} fora do quadro`); }
    fora: for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const A = cb[ks[i]], B = cb[ks[j]], d = Math.hypot(A.x - B.x, A.y - B.y);
      if (d < A.r + B.r) { res.caixas.push(`CONTA DOS DEZ: as cabeças de ${ks[i]} e ${ks[j]} se encostam (${d.toFixed(0)} px < ${(A.r + B.r).toFixed(0)}: não se contam)`); break fora; } } }
  // (P2 · pedido "Jesus não chega perto") Jesus a ≥ 5 m (no mundo) de cada leproso enquanto ele ainda está doente ou indo embora: os nove sempre, o samaritano até a volta
  if (cards.jesus.m.visible) for (const k of LEP) { if (!cards[k].m.visible || (k === 'sam' && _t >= SAM_VOLTA)) continue; const a = cards.jesus.m.position, b = cards[k].m.position, d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d < LONGE_MIN) { res.caixas.push(`JESUS PERTO de ${k}: ${d.toFixed(2)} m (< ${LONGE_MIN} m: ele não se aproxima)`); break; } }
  // (F1 · pedido "lepra só como roupa, sem feridas") o FIGURINO de cada leproso é função SÓ do tempo: com o pano cinza (capuz) antes de tc(k), sem ele depois
  //   (o samaritano ganha o turbante); nunca manchas nem suor no rosto; depois da cura (kCura ≥ 0,99) o rosto é ALEGRE e a cabeça não está baixa
  for (const k of vk) { if (!LEP.includes(k)) continue; const D = ELENCO[k], po = _pose[k] || {}, c = curado(k, _t);
    if (!c && D.capuz !== PANO_COR[k]) res.caixas.push(`FIGURINO: ${k} sem o pano cinza antes da cura (tc ${TC[k].toFixed(2)})`);
    if (c && D.capuz) res.caixas.push(`FIGURINO: ${k} ainda com o pano depois da cura (tc ${TC[k].toFixed(2)})`);
    if (k === 'sam' && c !== !!D.turbante) res.caixas.push(`FIGURINO: o samaritano ${c ? 'sem' : 'com'} o turbante ${c ? 'depois' : 'antes'} da cura`);
    if (po.manchas || (po.suorTesta || 0) > 0) res.caixas.push(`MANCHA/SUOR no rosto de ${k} (a lepra é só roupa)`);
    if (kCura(k, _t) >= 0.99 && FAMILIA(po.e) !== 'alegre' && FAMILIA(po.e) !== 'choque' && !(k === 'sam' && _t >= 26.14)) res.caixas.push(`CURADO sem alegria: ${k} com '${po.e}'`);
    if (kCura(k, _t) >= 0.99 && (po.queixo || 0) > 0.2 && !(k === 'sam' && _t >= 26.14 && _t < 27.14)) res.caixas.push(`CURADO de cabeça baixa: ${k} (queixo ${(po.queixo || 0).toFixed(2)})`); }
  // (A1 · regra 138) o PANO nunca flutua: a BASE dele a mais de 3 cm do chão só enquanto CAI (u < 1, nos PANO_DUR s depois de tc) e, caindo, a ≤ 0,6 m do dono (sai das costas dele);
  //   (K3 · regras 65/156) o pano que CAI, medido no desenho: ou fora do quadro inteiro ou a ≥ 5% de todas as bordas
  for (const P of _panos) { if (!visivel(P.G)) continue; const y0 = new THREE.Box3().setFromObject(P.G).min.y; if (y0 > PANO_VAO && P.u >= 1) res.caixas.push(`PANO de ${P.k} FLUTUANDO (a base a ${(y0 * 100).toFixed(1)} cm do chão depois da queda > ${PANO_VAO * 100} cm: regra 138)`);
    if (P.u < 1 && cards[P.k].m.visible) { const a = cards[P.k].m.position, d = Math.hypot(a.x - P.G.position.x, a.z - P.G.position.z); if (d > PANO_LONGE) res.caixas.push(`PANO de ${P.k} caindo LONGE do dono (${d.toFixed(2)} m > ${PANO_LONGE}: solto no ar)`); }
    { const m = objBorda128(P.G); if (m !== null && m < BORDA_OBJ) res.caixas.push(`PANO de ${P.k} a ${(m * 100).toFixed(1)}% da borda, medido no desenho (< 5%: regras 65/156; [revisão v131] caindo OU no chão: nada fatiado)`); } }
  // (L1 · lição "luz declarada mas invisível", regras 42/91) a LUZ que passa (o feixe + contraluz de cada um), no auge (≥ 0,99), MEDIDA NO PIXEL: ≥ 40 de luminância no halo
  if (_luzCura) { const ks = _luzCura.ks.filter(k => cards[k].m.visible && luzK(k, _t) >= 0.99); if (ks.length) { const c = luzContraste128(ks); res.luzContraste = c;
    for (const k of ks) { const v = c[k]; if (v == null) res.caixas.push(`LUZ em ${k}: o halo fora do quadro ou coberto (não se mede)`);
      else if (v < LUZ_CONTRASTE) res.caixas.push(`LUZ em ${k} fraca: só +${v.toFixed(1)} de luminância no halo (< ${LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } } }
  // (V2 · regra 63) o LEVANTAR (_levantaS): depois de b, o topo da cabeça subiu ≥ 15% da altura do quadro em relação ao quadro de a (mesma câmera do plano)
  if (_levantaS && cards[_levantaS.k].m.visible) { const f = Math.round(_t * 30), y = cabecaT130(_levantaS.k).topo; _lvH[_cena + '|' + f] = y;
    const fa = Math.round(_levantaS.a * 30); if (_t > _levantaS.b + 0.02 && (_cena + '|' + fa) in _lvH) { const d = (_lvH[_cena + '|' + fa] - y) / H; if (d < LEVANTA_MIN) res.caixas.push(`LEVANTAR pequeno: a cabeça de ${_levantaS.k} subiu ${(d * 100).toFixed(1)}% (< ${LEVANTA_MIN * 100}%: regra 63)`); } }
  // (G1 · regra 36) o CLAMOR ("tem compaixão!") é choque/aflição, nunca sorriso; o LOUVOR é alegria (O1 abaixo)
  if (_clamor && _t >= _clamor.desde) for (const k of _clamor.ks) { const e = (_pose[k] || {}).e; if (cards[k].m.visible && FAMILIA(e) === 'alegre') { res.caixas.push(`CLAMOR com sorriso: ${k} ('${e}')`); break; } }
  // (O1 · de 128, revisão 1 do v129) o LOUVOR nunca é o gesto da súplica/dúvida: as mãos desenhadas a ≥ 60 das de cada pose de DUVIDA_POSES, à altura do PEITO (v ≤ 520),
  //   o rosto ERGUIDO (≥ 0,3) e o sorriso (família alegre); só depois que os braços se abriram (desde)
  const maosDe = a => [-1, 1].map(sd => bracoPos({ ...SOLTO_O, ...a }, sd).mao), dist2 = (A, B) => Math.max(...[0, 1].map(i => Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1])));
  if (_louvor && _t >= _louvor.desde && cards[_louvor.k].m.visible) { const po = _pose[_louvor.k]; if (po && po.arms) { const m = maosDe(po.arms);
    for (const D of DUVIDA_POSES) { const d = dist2(m, maosDe(D)); if (d < OFERTA_DIST) res.caixas.push(`LOUVOR = SÚPLICA: as mãos de ${_louvor.k} a ${d.toFixed(0)} (< ${OFERTA_DIST}) do gesto de mãos baixas (lê "sei lá")`); }
    for (const [u, v] of m) if (v > 520) { res.caixas.push(`LOUVOR com a mão de ${_louvor.k} abaixo do peito (v ${v.toFixed(0)} > 520)`); break; }
    if ((po.ergue || 0) < 0.3) res.caixas.push(`LOUVOR sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,3)`);
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`LOUVOR sem o sorriso ('${po.e}')`); } }
  // (N1 · de 128, lição "câmera mais rápida que quem anda" + regra 104) nos planos de caminhada (_anda130), cada um que anda se move, NA TELA (px, medido no cartão desenhado
  //   entre dois quadros seguidos), no sentido do plano (dir +1 → direita, −1 → esquerda)
  if (_anda130) { const xs = {}; for (const k of _anda130.ks) if (cards[k].m.visible) xs[k] = SPx(cards[k].m.position)[0];
    const fq = Math.round(_t * 30); if (Math.abs(_t * 30 - fq) < 0.05) { _n1hist[_cena + '|' + fq] = xs; const P = _n1hist[_cena + '|' + (fq - 1)];
      if (P) for (const k of Object.keys(xs)) if (P[k] !== undefined && (xs[k] - P[k]) * _anda130.dir <= 0) { res.caixas.push(`${k} anda para o lado CONTRÁRIO na tela (Δx ${(xs[k] - P[k]).toFixed(2)} px em 1/30 s; sentido ${_anda130.dir > 0 ? '→' : '←'})`); break; } } }
  // (M1 · lição "mão no peito baixa com _maoPeito desligado") nesta história NINGUÉM põe a mão no peito (u 235–365, v 440–540) fora das mãos postas (ora)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora) continue;
    if (_maoPeito && _maoPeito.k === k) continue;   // (quem tem a checagem da mão no peito ligada é medido por ela: a herdada de 105)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}): sem checagem de mão no peito nesta história`); break; } } }
  // (M1b · de 124, revisão v125 5 · regras 139/109) as AMEIAS da muralha nunca rentes ao topo de uma cabeça (a ≥ 3% da altura, acima ou abaixo; só o ponto que a câmera VÊ)
  if (_fora) { const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, linhas = [4.2, 4.75].map(y => { const L = []; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) L.push([q, V3(x, y, z)]); } return L; });
    fora: for (const [k] of vis) { if (!cards[k].m.visible) continue; const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      if (qf[2] >= 1) continue;
      for (const L of linhas) for (const [q, Pw] of L) if (Math.abs(q[0] - qf[0]) < r && q[1] > qf[1] && Math.abs(q[1] - qt[1]) / 2 < AMEIA_MIN && muroVisto(Pw)) {
        res.caixas.push(`AMEIAS do muro rentes ao topo da cabeça de ${k} (a ${((q[1] - qt[1]) / 2 * 100).toFixed(1)}% da altura do topo; precisa ≥ ${AMEIA_MIN * 100}%, acima ou abaixo: regra 139)`); break fora; } } }
  // (C1 · de 124) COTOVELO PARA DENTRO no braço que desce ("<" de pé): ≤ 6 quadros seguidos (a passagem); parado = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue;
    for (const sd of [-1, 1]) { const { sh, cot, mao } = bracoPos(po.arms, sd), Lx = mao[0] - sh[0], Ly = mao[1] - sh[1], Ln = Math.hypot(Lx, Ly); if (Ln < 60 || Math.abs(Ly) < Math.abs(Lx) || mao[1] - cot[1] < 40) continue;
      let nx = -Ly / Ln, ny = Lx / Ln; if (nx * -sd < 0) { nx = -nx; ny = -ny; } const dev = (cot[0] - sh[0]) * nx + (cot[1] - sh[1]) * ny;
      const id = k + sd, f = Math.round(_t * 30), A = _cotDentro[id], n = dev > COTOVELO_DENTRO ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0; _cotDentro[id] = { cena: _cena, f, n };
      if (n > 6) { res.caixas.push(`COTOVELO PARA DENTRO: braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} em "<" (${dev.toFixed(0)} px > ${COTOVELO_DENTRO}) por ${n} quadros`); break; } } }
  // (C2 · de 128) o cotovelo ≥ 40 para o meio além da linha do ombro e a mão ≥ 40 para FORA do cotovelo (o "<" sobre o peito) por mais de 6 quadros = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }
  // (T2 · de 128, regra 174) nenhuma COPA (esfera/cone verde do CENARIO visível) mais longe que o cartão a menos de 0,6 raio do contorno da cabeça desenhada
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }
  // ═══ [revisão v131] ═══
  // (D2 · revisão v131 r2) o DESENHO de quem está em foco (o turbante incluído) não encosta na borda de cima: ≥ 1% da altura
  for (const k of _foco) { const f = topoDesenho130(k); if (f !== null && f < TOPO_DESENHO) res.caixas.push(`DESENHO de ${k} (turbante/chapéu/cabelo) a ${(f * 100).toFixed(1)}% da borda de cima (< ${TOPO_DESENHO * 100}%: cortado no topo, regras 6/52/188)`); }
  // (S1 · regras 113/26) NINGUÉM SOME PELO MOTOR: quem o plano tirou (visiveisPlano) não pode ter parte do cartão dentro do quadro neste quadro
  //   (ou cabe inteiro e fica, ou está todo fora: esconder quem estaria à vista deixa um "vazio")
  { const vt = _visTira[_cena]; if (vt) { const Rr = camR(); for (const k of vt.ks) { if (cards[k] && cards[k].m.visible) continue; const [x, z] = vt.posFn(k, _t); let den = 0;
      for (const y of [0.1, 0.9, 1.7]) for (const s of [-1, 0, 1]) { const q = proj(x + Rr.x * 0.32 * s, y, z + Rr.z * 0.32 * s); if (q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1) den++; }
      if (den) res.caixas.push(`ESCONDIDO PELO MOTOR: ${k} sai do plano mas teria parte do cartão no quadro (${den}/9 pontos: regras 113/26)`); } } }
  // (G1 · regras 4/132, revisão v131) BRAÇO DE GARÇOM medido no DESENHO projetado: o braço de cima (ombro → cotovelo, na TELA) a ≥ 50° da vertical e o antebraço
  //   caído ou na horizontal (a mão não sobe acima do cotovelo) por mais de 3 quadros = ERRO (a pose declarada não basta: o cartão pode estar inclinado)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), [S, C, M] = [b.sh, b.cot, b.mao].map(([u, v]) => SPx(poseCartao(k, u, v))), ang = Math.atan2(Math.abs(C[0] - S[0]), C[1] - S[1]) * 180 / Math.PI;
      const id = k + sd, f = Math.round(_t * 30), A = _garcom[id], ruim = ang >= GARCOM_ANG && M[1] >= C[1] - 0.15 * Math.hypot(C[0] - S[0], C[1] - S[1]);
      const n = ruim ? (A && A.cena === _cena && A.f === f ? A.n : A && A.cena === _cena && A.f === f - 1 ? A.n + 1 : 1) : 0; _garcom[id] = { cena: _cena, f, n };
      if (n > 3) { res.caixas.push(`BRAÇO DE GARÇOM: ${k} com o braço ${sd < 0 ? 'esquerdo' : 'direito'} de cima a ${ang.toFixed(0)}° da vertical na tela (≥ ${GARCOM_ANG}°) e o antebraço caído (${n} quadros)`); break; } } }
  // (O2 · regra 131, revisão v131) OLHAR MEDIDO NA TELA: depois de _olharTela.b, as PUPILAS desenhadas de k apontam (≤ 50°) para o rosto do alvo NA TELA e a cabeça gira
  //   para o lado dele (cabeça·lado ≥ 3); antes de _olharTela.a ainda não
  if (_olharTela && cards[_olharTela.k].m.visible && cards[_olharTela.alvo].m.visible) { const o = _olharTela, po = _pose[o.k] || {}, A = SPx(rostoCartao(o.k)), B = SPx(rostoCartao(o.alvo));
    const tv = [B[0] - A[0], B[1] - A[1]], pv = po.e === 'ternura' ? [7 * clamp((po.cabeca || 0) / 10, -1, 1), 12] : [8 * (po.look || 0), -14 * (po.cima || 0)];
    const ang = Math.acos(clamp((tv[0] * pv[0] + tv[1] * pv[1]) / (Math.hypot(...tv) * Math.hypot(...pv) + 1e-9), -1, 1)) * 180 / Math.PI, lado = Math.sign(tv[0]);
    if (_t >= o.b && (Math.hypot(...pv) < 4 || ang > OLHAR_ANG || (po.cabeca || 0) * lado < 3)) res.caixas.push(`OLHAR NA TELA: as pupilas de ${o.k} apontam a ${ang.toFixed(0)}° do rosto de ${o.alvo} (> ${OLHAR_ANG}°) ou a cabeça não gira para ele (cabeça ${(po.cabeca || 0).toFixed(1)}; alvo ${tv[1] > 0 ? 'abaixo' : 'acima'} e ${lado > 0 ? 'à direita' : 'à esquerda'})`);
    if (_t < o.a && Math.hypot(...pv) >= 4 && ang < OLHAR_ANG) res.caixas.push(`OLHAR NA TELA: ${o.k} já olha para ${o.alvo} antes do verbo (não há virada no plano)`); }
}
// [revisão v131 r2 · regras 6/52/188] o topo do DESENHO (turbante, chapéu, cabelo, mãos erguidas) na tela: a linha mais alta com tinta no canvas do cartão,
//   projetada; fração da altura a partir da borda de cima (negativa = cortado). topoCartao (v = 150) não vê o turbante, que sobe acima dele
function topoDesenho130(k) { const c = cards[k]; if (!c || !c.m.visible) return null; const q = c.q, W = Math.round(800 * q), Hc = Math.round(1000 * q), img = c.g.getImageData(0, 0, W, Hc).data;
  for (let y = 0; y < Hc; y += 2) { let i0 = -1, i1 = -1; for (let i = 0; i < W; i++) if (img[(y * W + i) * 4 + 3] > 40) { if (i0 < 0) i0 = i; i1 = i; }
    if (i0 < 0) continue; let best = 9; for (let i = i0; i <= i1; i += Math.max(1, Math.floor((i1 - i0) / 8))) { const Pw = doCartao(k, i / q - 100, y / q), r = proj(Pw.x, Pw.y, Pw.z); if (r[2] < 1) best = Math.min(best, (1 - r[1]) / 2); } return best; }
  return null; }
const TOPO_DESENHO = 0.01;
// [de 128] ajudantes de medida (copiados sem mudança)
// a menor distância do objeto DESENHADO às bordas (fração da largura); null = fora do quadro inteiro (ou escondido)
function objBorda128(O) { if (!visivel(O)) return null; const c = cenaTela128([O]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// [de 122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela128(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a luminância que a luz de cada um soma (12×12 px) no halo ao lado da cabeça (o melhor dos dois lados não cobertos por outro cartão): o quadro SEM e COM as luzes de TODOS da lista
function luzContraste128(ks) { const luz = Object.values(POOLS).flat().filter(g => g.visible && ks.some(k => g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), pts = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  const coberto = (q, k) => Object.keys(cards).some(o => { if (o === k || !cards[o].m.visible) return false; const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 960), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
    return q[0] > Math.min(qa[0], qb[0]) && q[0] < Math.max(qa[0], qb[0]) && q[1] > Math.min(qa[1], qb[1]) && q[1] < Math.max(qa[1], qb[1]); });
  for (const k of ks) { if (!cards[k].m.visible) { pts[k] = []; continue; } const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
    const T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);   // + o ponto ACIMA da cabeça (0,6 raio acima do topo): quem está no meio da fileira tem os dois lados cobertos pelos vizinhos
    pts[k] = [...[-1, 1].map(s => [qf[0] + s * 1.5 * r, qf[1], qf[2]]), [qt[0], qt[1] + 0.6 * r * W / H, qt[2]]].filter(q => dentro(q) && !coberto(q, k)); }
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const k of ks) a[k] = pts[k].map(lum);
  luz.forEach(m => m.visible = true); R.render(scene, cam); const out = {}; for (const k of ks) out[k] = pts[k].length ? +Math.max(...pts[k].map((q, i) => lum(q) - a[k][i])).toFixed(1) : null;
  return out; }

// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }

// [revisão v131 · de 129 rev 2 · regras 81/188] o OLHO DESENHADO no corte (a FAMÍLIA não basta: 'calmo' e 'serenoN' são ambos neutros, mas um tem a pálpebra caída e
//   o outro o olho aberto sem sobrancelha). OLHO_D(e) devolve QUAL desenho de olho+sobrancelha o toon2.js faz; vale para QUEM aparece dos dois lados do corte
const OLHO_REDIR = { falaSerio: 'serenoN', falaSerenoN: 'serenoN', falaN: 'serenoN', falaAlegre: 'alegre', gritaChoque: 'choque', maravilha: 'surprised', assombro: 'perplexo',
  falaTriste: 'sad', falaFocus: 'focus', falaConfuso: 'confuso', falaAngustia: 'angustia', falaSereno: 'semi', falaCalmo: 'calmo', falaSurpreso: 'surprised', falaFeliz: 'alegre',
  falaMedo: 'medo', falaChoque: 'choque', falaChora: 'chora', falaFirme: 'firme', falaCorajoso: 'corajoso', falaPerplexo: 'perplexo' };
const OLHO_PROPRIO = { sleep: 'fechado', sereno: 'fechado', serenoSorri: 'fechado', boceja: 'fechado', reverente: 'fechado', angry: 'raiva', bravo: 'raiva', medo: 'medo', choque: 'medo', surprised: 'espanto', panico: 'panico',
  calmo: 'calmo', sopra: 'calmo', happy: 1, grita: 1, confuso: 1, ri: 1, tonto: 1, disfarca: 1, semi: 1, angustia: 1, chama: 1, sorrisoFalso: 1, alegre: 1, corajoso: 1,
  firme: 1, chora: 1, ternura: 1, abatido: 1, sad: 1, focus: 1, perplexo: 1, tired: 1 };
function OLHO_D(e) { if (!e) return null; const f = OLHO_REDIR[e] || e, p = OLHO_PROPRIO[f]; return p === 1 ? f : p || 'aberto'; }
function olhoCorte(A, Bs) { const err = [];
  for (const k of Object.keys(A.ks)) { const a = A.ks[k], b = Bs.ks[k]; if (!b || !a.e || !b.e) continue; const oa = OLHO_D(a.e), ob = OLHO_D(b.e);
    if (oa !== ob) err.push(`OLHO DESENHADO de ${k} muda no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': ${oa} → ${ob}; pálpebra/sobrancelha saltam: a troca é DENTRO do plano)`); }
  return err; }

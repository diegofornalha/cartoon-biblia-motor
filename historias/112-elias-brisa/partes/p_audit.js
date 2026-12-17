// ═════════ [110] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/110-mulher-cananeia/partes/testes.sh) ═════════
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
  // (M2 · pedido + regras 12/107/112) as MIGALHAS caem SÓ DA MESA: cada migalha à vista nasceu na borda do tampo (userData.o na altura da mesa), só DESCE entre dois quadros
  //   seguidos e nunca passa a menos de 6% da largura do rosto de alguém (na tela) nem da boca do cachorrinho enquanto está no ar (nada sai da boca de ninguém)
  for (const m of MIGALHAS) { if (!visivel(m)) continue; const o = m.userData.o, id = MIGALHAS.indexOf(m), A = (_migAnt[Math.round(_t * 30) - 1] || {})[id];
    if (!o || !m.userData.mesa || o.y < MESA_QH - 0.02) { res.caixas.push('MIGALHA que não cai da MESA (nasce em outro lugar: pedido "nenhuma migalha sai da boca")'); break; }
    if (A && m.position.y > A.y + 1e-4) { res.caixas.push(`MIGALHA SOBE (${A.y.toFixed(3)} → ${m.position.y.toFixed(3)}): só cai`); break; }
    const q = proj(m.position.x, m.position.y, m.position.z); let perto = null;
    for (const [k] of vis) { const F = rostoCartao(k), f = proj(F.x, F.y, F.z); if (f[2] < 1 && Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.06) perto = k; }
    if (perto) { res.caixas.push(`MIGALHA no rosto/boca de ${perto} (regras 12/107)`); break; }
    if (_cao && m.position.y > 0.08) { const b = proj(_cao.boca.x, _cao.boca.y, _cao.boca.z); if (Math.hypot(q[0] - b[0], (q[1] - b[1]) * H_W) / 2 < 0.025) { res.caixas.push('MIGALHA no ar junto da boca do CACHORRINHO (lê como cuspir)'); break; } } }
  { const f = Math.round(_t * 30), cur = _migAnt[f] = {}; for (const m of MIGALHAS) if (visivel(m)) cur[MIGALHAS.indexOf(m)] = { y: m.position.y }; }
  // (V10b · de 105, regra 35) as CONTAS da cura nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última
  { const q = _contas.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`CONTAS DA CURA em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (M3 · regra 59 + pedido) a METÁFORA dos cachorrinhos só DENTRO da moldura dourada: cachorrinho ou migalha da mesa à vista sem a MOLDURA = ERRO;
  //   o cachorrinho de PERFIL na palavra (regra 186: a direção do focinho a ≥ 50° da direção da câmera) e INTEIRO (o _obj confere a borda)
  if ((CAO.G.visible || MIGALHAS.some(m => visivel(m) && m.userData.mesa)) && !MOLDURA.visible) res.caixas.push('METÁFORA (cachorrinho/migalhas) fora da MOLDURA dourada (regra 59)');
  if (CAO.G.visible) { const f = V3(1, 0, 0).applyQuaternion(CAO.G.quaternion).setY(0).normalize(), c = cam.position.clone().sub(CAO.G.position).setY(0).normalize(), ang = Math.acos(clamp(Math.abs(f.dot(c)), 0, 1)) * 180 / Math.PI;
    if (ang < 50) res.caixas.push(`CACHORRINHO de frente (${ang.toFixed(0)}° < 50°: regra 186, perde a silhueta)`); }
  // (C1 · regra 36 + pedido) o CLAMOR ("gritando", "tem compaixão"): olhos de choque ou de súplica, NUNCA sorriso; braço erguido acima do ombro = festa
  if (_clamor && _t >= _clamor.desde && cards[_clamor.k].m.visible) { const po = _pose[_clamor.k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`CLAMOR de ${_clamor.k} com SORRISO ('${po.e}': regra 36 lê como festa)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`CLAMOR de ${_clamor.k} com o braço ERGUIDO acima do ombro (regra 36)`); break; } }
  // (S1 · pedido "e ele… nada, silêncio total") no SILÊNCIO Jesus de boca fechada (nada de fala*) e sereno (nunca bravo nem triste)
  if (_silencio && _t >= _silencio.a && _t <= _silencio.b && cards[_silencio.k].m.visible) { const e = (_pose[_silencio.k] || {}).e || '';
    if (/^fala|talk/.test(e) || _falam.includes(_silencio.k)) res.caixas.push(`SILÊNCIO: ${_silencio.k} falando ('${e}')`);
    if (['raiva', 'triste'].includes(FAMILIA(e))) res.caixas.push(`SILÊNCIO: ${_silencio.k} com cara de ${FAMILIA(e)} ('${e}')`); }
  // (D2 · pedido + regras 58/75) "MANDA ELA EMBORA": o discípulo mostra o caminho de trás com a PALMA PARA CIMA (concha); palma vertical lê como "empurra"/"pare"; nada de mão em cima de ninguém
  if (_despacha && _t >= _despacha.desde && _t <= _despacha.ate && cards[_despacha.k].m.visible) { const po = _pose[_despacha.k] || {};
    if (po.palmas) res.caixas.push(`MANDA EMBORA: ${_despacha.k} com a palma VERTICAL (lê como empurrar/pare)`);
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`MANDA EMBORA: ${_despacha.k} sem a palma para cima`); }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (F1 · pedido) "GRANDE É A TUA FÉ": depois de 'desde', Jesus sorri (família alegre) com a palma ESQUERDA para cima, estendida para ela (à esquerda)
  if (_fe && _t >= _fe.desde && cards[_fe.k].m.visible) { const po = _pose[_fe.k] || {};
    if (FAMILIA(po.e) !== 'alegre' && po.e !== 'calmo' && po.e !== 'falaCalmo') res.caixas.push(`FÉ: ${_fe.k} sem sorriso ('${po.e}')`);   // [revisão v111] o sorriso FIRME e humilde (calmo/falaCalmo), nunca a gargalhada aberta
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`FÉ: ${_fe.k} sem a palma para cima para ela`); }
  // (C3 · pedido "luz suave e sorriso") a FILHA curada: depois de _curada.desde o desenho dela no catre SORRI e o brilho ATRÁS do peito existe; antes da cura, nunca sorri
  if (_cama && CAMA2D.m.visible && _cena.startsWith('20')) { const e = _cama.p.e;
    if (_curada && _t >= _curada.desde && FAMILIA(e) !== 'alegre') res.caixas.push(`CURADA: a filha sem sorriso ('${e}')`);
    if (_t < 55.84 && FAMILIA(e) === 'alegre') res.caixas.push('a filha SORRI antes da cura');
    if (_curada && _t >= _curada.desde && !_brilhoCama) res.caixas.push('CURADA: sem o brilho suave atrás do peito'); }
  // (C4 · pedido "sem nada assustador") a filha acamada: nada de olhos em X ('tired'), choque, medo ou choro no catre
  if (_cama && CAMA2D.m.visible && ['tired', 'choque', 'medo', 'panico', 'chora', 'grita', 'falaChoque', 'falaMedo'].includes(_cama.p.e)) res.caixas.push(`FILHA com expressão ASSUSTADORA no catre ('${_cama.p.e}')`);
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
// ═════════ [112] AUDIT própria do HOREB (cada regra com um caso em testeQuebra que PRECISA falhar; lista em historias/112-elias-brisa/partes/testes.sh) ═════════
const _cobH = {}, _pedH = {}, _reacH = {}, _bracoH = {}, _capaH = {}, _bufCeu = new Uint8Array(W * H * 4), _rayA = new THREE.Raycaster(), _lumC = new Map();
// luminância média de um material (a cor × a média da textura, se houver): para o APOIO elevado
const lumMat = m => { const c = m.color || new THREE.Color(1, 1, 1); let r = 1, g = 1, b = 1; const im = m.map && m.map.image;
  if (im && im.getContext) { let a = _lumC.get(im); if (!a) { const d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; a = [0, 0, 0]; let n = 0; for (let i = 0; i < d.length; i += 4 * 7) { a[0] += d[i]; a[1] += d[i + 1]; a[2] += d[i + 2]; n++; } a = a.map(v => v / n / 255); _lumC.set(im, a); } [r, g, b] = a; }
  const s = new THREE.Color(c.r * r, c.g * g, c.b * b).getHexString(), x = parseInt(s, 16); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); }; let _fundoF = -1, _fundoMorto = 0;   // por QUADRO (round(t·30)): o coberto de Elias e a posição das pedras (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1)
function auditoria112(res, vis) {
  const f = Math.round(_t * 30), SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
  const cabeca = k => { const F = rostoCartao(k), T = topoCartao(k), a = SP(F), b = SP(T); return { x: a[0], y: a[1], z: a[2], r: Math.hypot(a[0] - b[0], a[1] - b[1]) }; };
  // (B1 · regra 109 + pedido "cuidado com as quinas da boca da caverna sobre a cabeça") a BORDA DESENHADA da boca da gruta (os dois lados e o ARCO, na face da laje)
  //   a ≥ 2% da largura do disco da cabeça desenhada (rosto ↔ topo) de quem está à vista: a borda atrás da cabeça lê como chapéu/auréola/corte
  if (_fora) for (const [k] of vis) { if (!cards[k].m.visible) continue; const C = cabeca(k); if (C.z >= 1) continue;
    let dm = 1e9; for (const P of BOCA_W) { const s = SP(P); if (s[2] >= 1 || s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H) continue; if (cam.position.distanceTo(P) < cam.position.distanceTo(cards[k].m.position) - 0.3) continue; dm = Math.min(dm, Math.hypot(s[0] - C.x, s[1] - C.y)); }
    if (dm < C.r + 0.02 * W) { res.caixas.push(`BORDA da boca da gruta atrás da cabeça de ${k} (a ${((dm - C.r) / W * 100).toFixed(1)}% do contorno < 2%: regra 109)`); break; } }
  // (P1 · pedido "pedras rolando sem ferir ninguém") cada PEDRA que rola fica a ≥ 4 m de qualquer pessoa (no mundo) e a ≥ 10% da largura do rosto dela na tela;
  //   e a pedra ROLA de verdade: entre dois quadros seguidos do mesmo plano, a pedra que está no meio do caminho anda ≥ 1 cm (parada = ERRO)
  { const cur = _pedH[f] = {}; for (const { m, q, i } of _pedras) { if (!m.visible) continue; cur[i] = { cena: _cena, p: m.position.clone(), q };
      for (const [k] of vis) { const d = Math.hypot(m.position.x - cards[k].m.position.x, m.position.z - cards[k].m.position.z), C = cabeca(k), s = SP(m.position);
        if (d < 4 || (s[2] < 1 && Math.hypot(s[0] - C.x, s[1] - C.y) < C.r + 0.10 * W && d < 8)) { res.caixas.push(`PEDRA perto de ${k} (${d.toFixed(1)} m: o vento nunca joga pedra em ninguém)`); break; } }
      const A = (_pedH[f - 1] || {})[i]; if (A && A.cena === _cena && q > 0.02 && q < 0.9 && A.p.distanceTo(m.position) < 0.01) res.caixas.push(`PEDRA parada no meio da encosta (${_cena}: a pedra rola)`); } }
  // (F1 · pedido "fogo longe de Elias, sem queimar ninguém") cada CHAMA a ≥ 5 m de qualquer pessoa e nunca na coluna da cabeça (na tela, acima dela e a menos de 2 raios)
  if (FOGO_E.visible) for (const c of CHAMAS_E) { const P = c.G.getWorldPosition(V3(0, 0, 0)), s = SP(P.clone().add(V3(0, 0.6, 0)));
    let err = null; for (const [k] of vis) { const d = Math.hypot(P.x - cards[k].m.position.x, P.z - cards[k].m.position.z), C = cabeca(k);
      if (d < 5) err = `FOGO perto de ${k} (${d.toFixed(1)} m < 5 m)`;
      else if (s[2] < 1 && Math.abs(s[0] - C.x) < 2 * C.r && s[1] < C.y && C.y - s[1] < 6 * C.r) err = `CHAMA acima da cabeça de ${k} (na tela: lê como cabeça em chamas)`; if (err) break; }
    if (err) { res.caixas.push(err); break; } }
  // (T1 · pedido "tremor sem flash") o TREMOR da câmera ≤ 6 cm (forte demais lê como pancada; o brilho já é conferido pelo med/BRILHO)
  if (_tremor && _tremor.o > 0.06) res.caixas.push(`TREMOR forte demais (${(_tremor.o * 100).toFixed(0)} cm > 6 cm)`);
  // (C1 · pedido "cobre o rosto com o manto") COBRIR é animado (coberto muda ≤ 0,25 por quadro), começa depois de _cobre.a e o manto já cobre o rosto (≥ 0,95) na palavra "manto"
  if (_cobre && cards[_cobre.k].m.visible) { const c = (_pose[_cobre.k] || {}).coberto || 0, A = _cobH[f - 1];
    if (A && A.cena === _cena && Math.abs(c - A.c) > 0.25) res.caixas.push(`COBRIR o rosto SALTA ${Math.abs(c - A.c).toFixed(2)} num quadro (regra 2: o manto desce animado)`);
    if (_t >= _cobre.palavra && c < 0.95) res.caixas.push(`COBRIR: ${_cobre.k} sem o manto no rosto na palavra "manto" (${c.toFixed(2)})`);
    if (_t < _cobre.a - 0.02 && c > 0.01) res.caixas.push(`COBRIR: o manto antes do "cobre"`);
    _cobH[f] = { cena: _cena, c }; }
  //   (C2 · revisão v113 · 5 · regras 16/116/163) o MANTO seguro nas mãos: (a) cada PEGA do pano a ≤ 2,5% da largura da mão correspondente, na tela (o pano só se move PELA mão);
  //   (b) com o rosto coberto (> 0,9) as duas ORELHAS (u 150/450, v 300) ficam DENTRO do pano; (c) nenhuma peça SOLTA: o pano desenhado é UMA mancha só (componentes do alfa
  //   do canvas) e nada dele passa 25 px acima do topo do cabelo (v 103: o capuz assenta na cabeça, nunca uma aba flutuando = auréola)
  if (_veu && MANTO_E.m.visible && cards[_veu.k].m.visible) { const k = _veu.k, po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
    const vira = ([u, v]) => { const du = u - 300, dv = v + (po.bob || 0) * 1000 - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; };
    const den = (F, u, v) => { let c = false; for (let i = 0, j = F.length - 1; i < F.length; j = i++) { const [xi, yi] = F[i], [xj, yj] = F[j]; if ((yi > v) !== (yj > v) && u < (xj - xi) * (v - yi) / (yj - yi) + xi) c = !c; } return c; };
    if (_veu.pegas) _veu.pegas.forEach((pg, i) => { const A = SP(doCartao(k, pg[0], pg[1])), B = SP(_maos[k][i]); const d = Math.hypot(A[0] - B[0], A[1] - B[1]) / W;
      if (d > 0.025) res.caixas.push(`MANTO: a ponta ${i ? 'direita' : 'esquerda'} a ${(d * 100).toFixed(1)}% da mão de ${k} (regra 16: o pano se move pela mão)`); });
    if (_veu.kS > 0.9 || (po.coberto || 0) > 0.9) for (const ou of [150, 450]) { const [u, v] = vira([ou, 300]); if (!den(_veu.F, u, v)) { res.caixas.push(`COBRIR: a ORELHA ${ou < 300 ? 'esquerda' : 'direita'} de ${k} fora do manto com o rosto coberto`); break; } }
    { const { g, q } = MANTO_E, w = Math.round(800 * q), h = Math.round(1000 * q), st = 3, d = g.getImageData(0, 0, w, h).data, nx = Math.ceil(w / st), ny = Math.ceil(h / st), lab = new Int32Array(nx * ny).fill(-1);
      const op = (i, j) => d[((j * st) * w + i * st) * 4 + 3] > 40; let nc = 0, alto = 1e9; const top = vira([300, 128 - 25])[1];
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (lab[j * nx + i] >= 0 || !op(i, j)) continue; let n = 0; const pilha = [j * nx + i]; lab[j * nx + i] = nc;
        while (pilha.length) { const c = pilha.pop(), ci = c % nx, cj = (c - ci) / nx; n++; alto = Math.min(alto, cj * st / q);
          for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = ci + di, jj = cj + dj; if (ii < 0 || jj < 0 || ii >= nx || jj >= ny || lab[jj * nx + ii] >= 0 || !op(ii, jj)) continue; lab[jj * nx + ii] = nc; pilha.push(jj * nx + ii); } }
        if (n >= 6) nc++; }
      if (nc > 1) res.caixas.push(`MANTO com PEÇA SOLTA (${nc} manchas separadas: a aba flutuando lê como auréola, regra 116)`);
      else if (_veu.modo === 'seg' && alto < top - 2) res.caixas.push(`MANTO acima da cabeça de ${k} (v ${alto.toFixed(0)} < ${top.toFixed(0)}: o capuz assenta no cabelo, regra 116)`); } }
  //   (C3 · r2 · regras 107/116) SACO NA CABEÇA: com o rosto coberto (> 0,9) o pano é mais ESTREITO na cabeça (v 200) que nos ombros (v 470) e as mãos e os ANTEBRAÇOS
  //   ficam à vista (o meio do antebraço fora do pano); antebraço escondido por mais de 6 quadros seguidos (0,2 s) = ERRO
  if (_veu && MANTO_E.m.visible && cards[_veu.k].m.visible && ((_pose[_veu.k] || {}).coberto || 0) > 0.9) { const k = _veu.k, po = _pose[k] || {}, F = _veu.F;
    const larg = v => { const xs = []; for (let i = 0, j = F.length - 1; i < F.length; j = i++) { const [xi, yi] = F[i], [xj, yj] = F[j]; if ((yi > v) !== (yj > v)) xs.push(xi + (v - yi) * (xj - xi) / (yj - yi)); } return xs.length ? Math.max(...xs) - Math.min(...xs) : 0; };
    const w2 = larg(200), w4 = larg(470); if (w2 > w4) res.caixas.push(`SACO NA CABEÇA: o pano de ${k} mais largo na cabeça (${w2.toFixed(0)} px) que nos ombros (${w4.toFixed(0)} px): regras 107/116`);
    const den = (u, v) => { let c = false; for (let i = 0, j = F.length - 1; i < F.length; j = i++) { const [xi, yi] = F[i], [xj, yj] = F[j]; if ((yi > v) !== (yj > v) && u < (xj - xi) * (v - yi) / (yj - yi) + xi) c = !c; } return c; };
    const esc = [-1, 1].some(sd => { const b = bracoPos(po.arms, sd); return den((b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2); }), A = _bracoH[f - 1], n = esc ? (A && A.cena === _cena ? A.n + 1 : 1) : 0;
    _bracoH[f] = { cena: _cena, n }; if (n > 6) res.caixas.push(`SACO NA CABEÇA: os antebraços de ${k} somem sob o pano por ${n} quadros (as mãos seguram as bordas À VISTA)`); }
  //   (C4 · r2 · regras 2/81) a CAPA não salta no corte: a forma do manto de quem aparece nos dois lados do corte (último quadro do plano ↔ primeiro do seguinte) muda ≤ 30 px
  { const cur = _veu && MANTO_E.m.visible ? { cena: _cena, k: _veu.k, F: _veu.F0 } : { cena: _cena }; const A = _capaH[f - 1]; _capaH[f] = cur;
    if (A && A.cena !== cur.cena && A.F && cur.F && A.k === cur.k) { const d = Math.max(...cur.F.map((p, i) => Math.hypot(p[0] - A.F[i][0], p[1] - A.F[i][1])));
      if (d > 30) res.caixas.push(`CAPA SALTA no corte ${A.cena} → ${cur.cena} (${d.toFixed(0)} px: o manto muda de forma no corte, regras 2/81)`); } }
  // (A1 · revisão v113 · 1 · regras 7/64/193 · r2: ampliada) quem está no _foco num plano em que a ALTURA MEDIDA (topo da cabeça ↔ pés, na tela) fica < 25% NÃO reage:
  //   a família da expressão, o lean, o olhar (look), a cabeça (cabeca, nega, ergue), a fala (_falam) e os braços (cada mão a ≤ 20 px do lugar) ficam os do primeiro quadro
  //   do plano (a reação pequena demais não se lê), qualquer que seja o _alt declarado. O andar (passo) não conta
  for (const k of _foco) { const c = cards[k]; if (!c || !c.m.visible) continue; const po = _pose[k] || {}, T = SP(topoCartao(k)), Pe = SP(poseCartao(k, 300, 975)), alt = Math.abs(Pe[1] - T[1]) / H;
    const maos = po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null;
    const cur = { fam: FAMILIA(po.e), lean: po.lean || 0, look: po.look || 0, cabeca: po.cabeca || 0, nega: po.nega || 0, ergue: po.ergue || 0, fala: _falam.includes(k), maos };
    const id = _cena + '|' + k, A = _reacH[id]; if (!A) { _reacH[id] = cur; continue; } if (alt >= 0.25) continue;
    const muda = cur.fam !== A.fam ? 'a expressão' : Math.abs(cur.lean - A.lean) > 0.5 ? 'o lean' : Math.abs(cur.look - A.look) > 0.05 ? 'o olhar' : Math.abs(cur.cabeca - A.cabeca) > 1 || Math.abs(cur.nega - A.nega) > 1 || Math.abs(cur.ergue - A.ergue) > 0.03 ? 'a cabeça'
      : cur.fala !== A.fala ? 'a fala' : (maos && A.maos && !po.anda && maos.some((m, i) => Math.hypot(m[0] - A.maos[i][0], m[1] - A.maos[i][1]) > 20)) ? 'um gesto de braço' : null;
    if (muda) { res.caixas.push(`REAÇÃO de ${k} (${muda}) num plano em que ele mede ${(alt * 100).toFixed(0)}% (< 25%: regras 7/64/193, a reação vai para um plano mais perto)`); break; } }
  // (P2 · revisão v113 · 3 · regra 35) na palavra "pedra" (31,76–32,13) há pedra rolando À VISTA; e ≥ 4 pedras à vista quase em linha reta (desvio < 2% da largura) = LAGARTA
  { const vistas = _pedras.filter(({ m }) => m.visible).map(({ m }) => SP(m.position)).filter(s => s[2] < 1 && s[0] > 0 && s[0] < W && s[1] > 0 && s[1] < H);
    if (_cena.startsWith('13') && _t >= 31.76 && _t <= 32.13 && !vistas.length) res.caixas.push('PEDRA: nenhuma pedra à vista na palavra "pedra" (31,76–32,13)');
    if (vistas.length >= 4) { const o = [...vistas].sort((x, y) => x[0] - y[0]), A = o[0], B = o[o.length - 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
      const dv = Math.max(...o.map(p => Math.abs((B[0] - A[0]) * (A[1] - p[1]) - (A[0] - p[0]) * (B[1] - A[1])) / L)); if (dv < 0.02 * W) res.caixas.push(`PEDRAS em FILA RETA (${o.length} à vista, desvio ${(dv / W * 100).toFixed(1)}% < 2%: lagarta, regra 35)`); } }
  // (G1 · revisão v113 · 4 · regra 28) glow QUENTE ('q') redondo (sy/s < 1,6), com mais de 10% da largura na tela, encostado no CÉU ou no horizonte = um SOL no quadro
  { const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize(), Hz = SP(cam.position.clone().add(fw.multiplyScalar(500))), hy = Hz[2] < 1 ? Hz[1] : -1e9;
    for (const m of POOLS.q) { if (!m.visible || m.material.opacity < 0.02) continue; const r = m.scale.y / m.scale.x; if (r >= 1.6) continue; const C = SP(m.position); if (C[2] >= 1) continue;
      const E = SP(m.position.clone().add(camR().multiplyScalar(m.scale.x / 2))), dw = 2 * Math.hypot(E[0] - C[0], E[1] - C[1]); if (dw < 0.10 * W) continue;
      if (C[1] - dw * r / 2 < hy) { res.caixas.push(`GLOW quente REDONDO de ${(dw / W * 100).toFixed(0)}% da largura no céu/horizonte (lê como SOL: regra 28)`); break; } } }
  // (D1 · revisão v113 · 6 · regra 94 · r2: textura LOCAL) FUNDO/CHÃO MORTO: faixas de 5% da altura, só nas colunas de fora (0–20% e 80–100% da largura), sem o CÉU
  //   (o céu sai de uma 2ª renderização com o céu em magenta). A faixa é morta quando a textura LOCAL (média de |ΔL| entre pixels a 2 px, na horizontal e na vertical)
  //   fica < 0,35 ou max − min < 5: um gradiente suave também é liso. Mortas somando > 35% da altura = ERRO
  if (_fundoF !== f) { _fundoF = f; const gl = R.getContext(), U = skyMat.uniforms, t0 = U.top.value.clone(), h0 = U.hor.value.clone();
    U.top.value.setRGB(1, 0, 1); U.hor.value.setRGB(1, 0, 1); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _bufCeu);
    U.top.value.copy(t0); U.hor.value.copy(h0); R.render(scene, cam); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf);
    const lum = o => 0.299 * _buf[o] + 0.587 * _buf[o + 1] + 0.114 * _buf[o + 2], ceuP = o => _bufCeu[o] > 240 && _bufCeu[o + 1] < 20 && _bufCeu[o + 2] > 240;
    let mortas = 0; const fx = Math.floor(H * 0.05);
    for (let b0 = 0; b0 + fx <= H - 2; b0 += fx) { let mn = 1e9, mx = -1e9, loc = 0, n = 0, tot = 0;
      for (let y = b0; y < Math.min(H - 2, b0 + fx); y += 3) for (let x = 0; x < W - 2; x += 4) { if (x > 0.2 * W && x < 0.8 * W) continue; tot++; const o = (y * W + x) * 4; if (ceuP(o)) continue;
        const L = lum(o); mn = Math.min(mn, L); mx = Math.max(mx, L); loc += Math.abs(L - lum(o + 8)) + Math.abs(L - lum(o + 8 * W)); n++; }
      if (n < 0.3 * tot) continue; if (loc / n < 0.35 || mx - mn < 5) mortas++; }
    _fundoMorto = mortas * 0.05; }
  if (_fundoMorto > 0.35) res.caixas.push(`FUNDO MORTO: ${(_fundoMorto * 100).toFixed(0)}% da altura em faixas sem textura (> 35%: regra 94)`);
  // (E1 · r2 · regras 107/186) APOIO INVISÍVEL: quem está ELEVADO (pés > 20 cm do chão) fica de pé num apoio que se lê — o objeto logo abaixo dos pés (raio para baixo)
  //   com ≥ 15 de luminância de diferença do chão embaixo dele (cor × textura média) e com CONTORNO de tinta — e os PÉS à vista, fora do desenho de quem está na frente
  //   (pés atrás das cabeças da frente = pirâmide humana)
  for (const [k] of vis) { const c = cards[k]; if (!c.m.visible || c.m.position.y < 0.2) continue; const Pw = poseCartao(k, 300, 975), Pe = SP(Pw); if (Pe[2] >= 1) continue;
    const vivo = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; }, cards3 = new Set(Object.values(cards).map(q => q.m));
    _rayA.set(Pw.clone().add(V3(0, 0.15, 0)), V3(0, -1, 0)); const hits = _rayA.intersectObjects(scene.children, true).filter(h => h.object.isMesh && h.object.material !== inkMat && !cards3.has(h.object) && vivo(h.object) && !h.object.material.transparent);
    const S = hits[0] && hits[0].object, G = S && (hits.find(h => h.object !== S && h.object.material !== S.material) || {}).object;
    if (!S || !G) { res.caixas.push(`APOIO INVISÍVEL: ${k} elevado ${c.m.position.y.toFixed(2)} m sem nada embaixo dos pés`); break; }
    const ls = lumMat(S.material), lg = lumMat(G.material), ct = S.children.some(o => o.material === inkMat); (res.apoioMed ||= []).push([k, +ls.toFixed(0), +lg.toFixed(0), ct]);
    if (Math.abs(ls - lg) < 15 || !ct) { res.caixas.push(`APOIO INVISÍVEL: ${k} elevado ${c.m.position.y.toFixed(2)} m num apoio ${!ct ? 'sem contorno' : `da cor do chão (${Math.abs(ls - lg).toFixed(0)} < 15 de luminância)`} (regras 107/186)`); break; }
    const dk = cam.position.distanceTo(c.m.position); let quem = null;   // os pés precisam ficar ACIMA do topo da cabeça (−1% da altura) de quem está na frente e na mesma faixa (u 0–600)
    for (const [o] of vis) { if (o === k || !cards[o].m.visible || cam.position.distanceTo(cards[o].m.position) >= dk - 0.3) continue; const A = SP(poseCartao(o, 0, 150)), B = SP(poseCartao(o, 600, 150));
      if (Pe[0] > Math.min(A[0], B[0]) && Pe[0] < Math.max(A[0], B[0]) && Pe[1] > Math.min(A[1], B[1]) - 0.01 * H) { quem = o; break; } }
    if (quem) { res.caixas.push(`APOIO INVISÍVEL: os pés de ${k} (elevado) escondidos atrás de ${quem} (pirâmide humana: regras 107/186)`); break; } }
  // (S1 · pedido "fica de pé na entrada") depois de _soleira.ate Elias está NA SOLEIRA (fora da face da laje), parado e de pé
  if (_soleira && _t > _soleira.ate && cards[_soleira.k].m.visible) { const m = cards[_soleira.k].m, po = _pose[_soleira.k] || {};
    if (m.position.z < EZ0 + 0.2 || Math.abs(m.position.x - BOCA.x) > 1.0) res.caixas.push(`SOLEIRA: ${_soleira.k} não chegou à entrada da gruta (z ${m.position.z.toFixed(2)})`);
    if (po.anda || (po.aj || 0) > 0.01 || (po.sd || 0) > 0.01) res.caixas.push(`SOLEIRA: ${_soleira.k} não está parado de pé`); }
  // (V1 · regra 59) a VISÃO (o deserto de Damasco, Hazael, Jeú, Eliseu, os sete mil) só DENTRO da moldura dourada; e ninguém de joelhos diante dela (os sete mil "não se dobraram")
  { const noDeserto = vis.some(([k]) => cards[k].m.position.x > DX - 30);
    if ((_visao || noDeserto) && !MOLDURA.visible) res.caixas.push('VISÃO sem a MOLDURA dourada (regra 59: o futuro lê como presente)'); }
  // (L1 · pedido "Deus só como luz suave") a luz da entrada nunca é DISCO: cada peça do pool 'p' à vista é alongada (sy/s ≥ 1,6) ou deitada no chão (sy/s ≤ 0,4)
  for (const m of POOLS.p) if (m.visible && m.material.opacity > 0.02) { const r = m.scale.y / m.scale.x; if (r < 1.6 && r > 0.4) { res.caixas.push(`LUZ da brisa como DISCO (razão ${r.toFixed(2)}: Deus nunca como disco)`); break; } }
}

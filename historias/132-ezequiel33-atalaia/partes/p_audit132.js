// ——— [132] regras próprias desta história (Ezequiel 33,7-9), cada uma com o seu caso NO LIMITE em p_teste132.js (regra 140). As de 127 que valem aqui
//     (B1 mão que salta, B2/B2b braços e punhos em W) vêm iguais; a B3 (mão na boca) saiu com a mão na boca (revisão v133: Q1 no lugar dela); as do fogo, da zombaria, do clamor e da escuta saíram com o assunto delas ———
const _maoTela132 = {}, _wAnt132 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1
let _olharAnt132 = null;                 // o último olhar de Ezequiel no plano dele que vem antes de um plano do ímpio (o olhar casado, E3)
const _rcT = new THREE.Raycaster();
// a fração do TRONCO desenhado (u 214–386, v 455–650) coberta por uma peça da torre (TORRE_M) mais perto da câmera, pelo raio câmera → ponto do cartão
function troncoCoberto(k) { let n = 0, c = 0; for (let v = 460; v <= 650; v += 19) for (let u = 220; u <= 380; u += 20) { const P = poseCartao(k, u, v), o = cam.position, d = P.clone().sub(o), L = d.length(); _rcT.set(o, d.normalize()); _rcT.far = L - 0.02;
    n++; if (_rcT.intersectObjects(TORRE_M, false).length) c++; } return c / n; }
function auditoria132(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127, regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura na TELA
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela132[id + '|' + (f - 1)]; _maoTela132[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127) os DOIS punhos altos no peito, cada um do seu lado, por mais de 3 quadros
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt132[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt132[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (Q1 · revisão v133, pedido "ficar quieto" sem a mão na boca) depois de "quieto", quem se cala: NÃO fala (nem a boca de fala), as mãos SOLTAS (nenhuma mão na
  //   boca e nenhuma acima do peito), e o rosto VIRADO para longe da estrada com a cabeça, o queixo e as pupilas juntos (regra 131): look ≥ 0,3, cabeça ≥ 3, queixo ≥ 0,15
  if (_quieto132 && cards[_quieto132.k].m.visible) { const k = _quieto132.k, po = _pose[k] || {}, L = _quieto132.longe;
    if (_falam.includes(k) || /^fala/.test(po.e || '')) res.caixas.push(`QUIETO: ${k} fala`);
    if (po.maoBoca || (po.arms && [-1, 1].some(sd => bracoPos(po.arms, sd).mao[1] < 560))) res.caixas.push(`QUIETO: ${k} com a mão erguida ou na boca (os braços ficam soltos)`);
    if ((po.look || 0) * L < 0.3) res.caixas.push(`QUIETO: ${k} não desvia o olhar da estrada (look ${(po.look || 0).toFixed(2)})`);
    if ((po.cabeca || 0) * L < 3) res.caixas.push(`QUIETO: a cabeça de ${k} não vira para longe (cabeca ${(po.cabeca || 0).toFixed(1)})`);
    if ((po.queixo || 0) < 0.15) res.caixas.push(`QUIETO: ${k} sem baixar o rosto (queixo ${(po.queixo || 0).toFixed(2)} < 0,15)`); }

  // (T1 · regras 17/167 + pedido "no alto da muralha/torre") quem está NO ALTO DA TORRE (_torre132) pisa no PATAMAR (o pé do cartão a ±1 cm de 6,0 m) e as ameias da
  //   frente nunca cobrem mais de 30% do TRONCO desenhado (bloco em primeiro plano sobre o tronco lê como púlpito/lápide); "dentro da pedra" já é o OBST herdado
  if (_torre132 && cards[_torre132.k || _torre132].m.visible) { const k = _torre132.k || _torre132, y = cards[k].m.position.y;
    if (Math.abs(y - TORRE_Y) > 0.01) res.caixas.push(`TORRE: ${k} fora do patamar (o pé a ${y.toFixed(2)} m; o patamar é ${TORRE_Y} m: regra 17)`);
    const fr = troncoCoberto(k); res.troncoTorre = +fr.toFixed(2); if (fr > 0.30) res.caixas.push(`TORRE: as ameias cobrem ${(fr * 100).toFixed(0)}% do tronco de ${k} (> 30%: regra 167)`); }
  // (A1 · regras 58/75/3 + pedido "fala ao homem com a palma aberta") o AVISO (_aviso132, de 'desde' a 'ate'): a mão do lado sd em CONCHA (palma para cima) desenhada,
  //   na altura do peito à barriga (v 520–640, longe da cabeça: regra 3), apontando na TELA para o lado de quem é avisado (a mão do lado do rosto dele, ≥ 4% da largura
  //   para fora do próprio rosto), e a boca FALANDO; a mão nunca a menos de 8% da largura do contorno da cabeça do avisado (aviso não é ameaça)
  if (_aviso132 && _t >= _aviso132.desde && _t <= _aviso132.ate && cards[_aviso132.k].m.visible) { const { k, sd, alvo } = _aviso132, po = _pose[k] || {}, lado = sd < 0 ? 'e' : 'd';
    if (!(po.concha === true || po.concha === lado)) res.caixas.push(`AVISO: a mão de ${k} sem a palma para cima (regras 58/75)`);
    const b = bracoPos(po.arms, sd); if (b.mao[1] < 520 || b.mao[1] > 640) res.caixas.push(`AVISO: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const M = SPx(poseCartao(k, ...b.mao)), F = SPx(rostoCartao(k)), A = SPx(rostoCartao(alvo)), dir = Math.sign(A[0] - F[0]);
    if ((M[0] - F[0]) * dir < 0.04 * W) res.caixas.push(`AVISO: a mão de ${k} não vai para o lado de ${alvo} (${((M[0] - F[0]) * dir / W * 100).toFixed(1)}% < 4%)`);
    if (!_falam.includes(k)) res.caixas.push(`AVISO: ${k} não fala`);
    if (cards[alvo].m.visible) { const d = foraCabeca(alvo, M[0], M[1]); if (d < 0.08 * W) res.caixas.push(`AVISO: a mão de ${k} a ${(d / W * 100).toFixed(1)}% da cabeça de ${alvo} (< 8%: lê como ameaça)`); } }
  // (V1 · regra 131 + pedido "o homem vira o rosto e segue") quem VIRA O ROSTO (_vira132) olha para o lado OPOSTO ao de quem fala com ele, na tela (look ≥ 0,3 para lá)
  //   e com a cabeça girada para o mesmo lado (≥ 3), sem sorriso nem raiva (desdém e ameaça não)
  if (_vira132 && cards[_vira132.k].m.visible && cards[_vira132.de].m.visible) { const { k, de } = _vira132, po = _pose[k] || {}, lado = -Math.sign(SPx(rostoCartao(de))[0] - SPx(rostoCartao(k))[0]);
    if ((po.look || 0) * lado < 0.3) res.caixas.push(`VIRA O ROSTO: ${k} ainda olha para ${de} (look ${(po.look || 0).toFixed(2)})`);
    if ((po.cabeca || 0) * lado < 3) res.caixas.push(`VIRA O ROSTO: a cabeça de ${k} não gira (cabeca ${(po.cabeca || 0).toFixed(1)})`);
    if (['alegre', 'raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`VIRA O ROSTO: ${k} com cara de ${FAMILIA(po.e)} ('${po.e}')`); }
  // (M1 · pedido "Ezequiel olha as próprias mãos") quem OLHA A MÃO (_olhaMaos132): a mão em concha desenhada, o rosto baixo (queixo ≥ 0,3) e o olhar para o lado dela (≥ 0,3)
  if (_olhaMaos132 && cards[_olhaMaos132.k].m.visible) { const k = _olhaMaos132.k, po = _pose[k] || {}, sd = po.concha === 'e' ? -1 : 1;
    if (!po.concha) res.caixas.push(`OLHA A MÃO: ${k} sem a mão em concha`);
    if ((po.queixo || 0) < 0.3) res.caixas.push(`OLHA A MÃO: ${k} sem baixar o rosto (queixo ${(po.queixo || 0).toFixed(2)} < 0,3)`);
    if (po.concha !== true && (po.look || 0) * sd < 0.3) res.caixas.push(`OLHA A MÃO: ${k} não olha para a mão (look ${(po.look || 0).toFixed(2)})`); }
  // (E3 · de E2 de 127: o contraplano com o olhar casado) no plano de Ezequiel logo ANTES de um plano do ímpio (_contra132), ele olha para o lado de onde o ímpio
  //   VEM na tela no plano seguinte (o ímpio anda para a direita, DIR.impio: vem da ESQUERDA): look ≥ 0,3 para a esquerda; no plano do ímpio confere o último olhar
  if (_contra132 && _pose[_contra132.k] && cards[_contra132.k].m.visible) _olharAnt132 = { look: _pose[_contra132.k].look || 0, cena: _cena };
  else if (_quieto132) _olharAnt132 = null;   // [revisão v133] o 09 NÃO é contraplano: ali ele desvia o rosto da estrada (Q1); o 10 que vem depois não é o que ele vê
  if (_dirKey === 'impio' && _cena !== '16 segue' && _olharAnt132) { const lado = -DIR.impio; if (_olharAnt132.look * lado < 0.3) res.caixas.push(`OLHAR CASADO: Ezequiel no ${_olharAnt132.cena} não olha para o lado de onde o ímpio vem (look ${_olharAnt132.look.toFixed(2)})`); }
  // (C1 · regra 160) o CÉU do mesmo lugar e da mesma hora é o MESMO em todos os planos: (revisão v133: sem a "nuvem"; a regra continua viva)
  { const a = AMB.rua, top = new THREE.Color(a.top), hor = new THREE.Color(a.hor), d = (c1, c2) => Math.max(Math.abs(c1.r - c2.r), Math.abs(c1.g - c2.g), Math.abs(c1.b - c2.b)) * 255;
    const dt = d(skyMat.uniforms.top.value, top), dh = d(skyMat.uniforms.hor.value, hor); if (dt > 2 || dh > 2) res.caixas.push(`CÉU muda de cor no mesmo lugar e hora (Δ ${Math.max(dt, dh).toFixed(0)} > 2: regra 160)`); }
}

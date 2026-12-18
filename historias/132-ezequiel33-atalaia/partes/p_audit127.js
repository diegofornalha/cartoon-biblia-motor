// ——— [127] regras próprias desta história (Jeremias 20,7-9), cada uma com o seu caso NO LIMITE em p_teste127.js (regra 140) ———
// o GANHO de luminância de um pool de luz no quadro já desenhado (o deltaLuz de 122, para qualquer pool): desenha de novo SEM as peças do pool, compara em blocos de
//   24 px e desenha de novo COM elas. Devolve o maior ganho de um bloco (0–255)
function deltaPool(tp) { const vis = POOLS[tp].filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
const _maoTela127 = {};   // por QUADRO (round(t·30)): as mãos na tela (a AUDIT roda o mesmo t mais de uma vez: compara com o quadro f − 1)
let _olhar05 = null; const _wAnt127 = {};   // o último olhar de Jeremias no 05 (o contraplano do 06)
// o ângulo (graus) no cotovelo DESENHADO: 180 = braço reto
const angCotovelo = b => { const a = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], c = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]]; return Math.acos(clamp((a[0] * c[0] + a[1] * c[1]) / (Math.hypot(...a) * Math.hypot(...c) || 1), -1, 1)) * 180 / Math.PI; };
function auditoria127(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (F1 · pedido "brilho quente e macio no peito" · regra 42 + revisores "luz declarada que não se vê") o FOGO no peito (_fogo127) SE VÊ: o quadro é desenhado de novo
  //   sem as peças quentes ('q') e, em blocos de 24 px, o maior ganho de luminância sobre o fundo (a porta escura, a rua) é ≥ 40
  if (_fogo127 && _fogo127.kk > 0.25) { const g = deltaPool('q'); res.fogoDelta = Math.round(g);
    if (g < 40) res.caixas.push(`FOGO NO PEITO que não se vê (ganho máximo ${g.toFixed(1)} de luminância sobre o fundo < 40, regra 42)`); }
  // (F2 · regras 13/116/171 + pedido "nenhuma chama no corpo") o FOGO fica ATRÁS do peito e nunca sobe à cabeça: cada peça dele mais longe da câmera que o cartão
  //   no PEITO (a Q3 de 095 confere contra os pés do cartão) e o topo VISÍVEL (85% do raio do degradê) na tela abaixo do QUEIXO desenhado (v 430 + o queixo baixado) — senão vira auréola/coroa
  if (_fogo127 && cards[_fogo127.k].m.visible) { const k = _fogo127.k, po = _pose[k] || {}, fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    const Q = SPx(poseCartao(k, 300, 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0)));
    for (const m of _fogo127.ms) { if (!m.visible) continue; if (pr(m.position) < pr(poseCartao(k, 300, 560)) + 0.03) { res.caixas.push(`FOGO NA FRENTE do cartão de ${k} (regra 13)`); break; }
      const top = SPx(m.position.clone().addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), 0.5 * m.scale.y * 0.85));
      if (top[1] < Q[1]) { res.caixas.push(`FOGO SOBE À CABEÇA de ${k}: o topo visível ${((Q[1] - top[1]) / H * 100).toFixed(1)}% da altura acima do queixo (regras 13/116)`); break; } } }
  // (Z1 · pedido "zombaria sem agressão") quem ZOMBA (_zomba127): nunca cara de raiva ou desprezo; o dedo que aponta fica à altura do PEITO (a mão em v 480–620) com o
  //   cotovelo abaixo do ombro (v ≥ 470) e aponta PARA o lado de Jeremias (na tela); nenhuma mão desenhada dele a < 8% da largura do contorno da cabeça de Jeremias
  if (_zomba127) for (const k of _zomba127.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue;
    if (['raiva', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`ZOMBARIA AGRESSIVA: ${k} com cara de ${FAMILIA(po.e)} ('${po.e}')`);
    for (const [sd, tem] of [[-1, po.dedoE], [1, po.dedo]]) { if (!tem) continue; const b = bracoPos(po.arms, sd);
      if (b.mao[1] < 480 || b.mao[1] > 620) res.caixas.push(`ZOMBARIA: o dedo de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
      if (b.cot[1] < 470) res.caixas.push(`ZOMBARIA: o cotovelo de ${k} na altura do ombro ou acima (v ${b.cot[1].toFixed(0)} < 470: ameaça)`);
      const a = _zomba127.alvo; if (a && cards[a].m.visible) { const ph = SPx(poseCartao(k, ...b.mao))[0], pf = SPx(rostoCartao(k))[0], pa = SPx(rostoCartao(a))[0]; if (Math.sign(ph - pf) !== Math.sign(pa - pf)) res.caixas.push(`ZOMBARIA: ${k} aponta para o lado oposto de ${a}`); } }
    if (cards.jeremias.m.visible) for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), d = foraCabeca('jeremias', q[0], q[1]); if (d < 0.08 * W) { res.caixas.push(`ZOMBARIA: a mão de ${k} a ${(d / W * 100).toFixed(1)}% da cabeça de Jeremias (< 8%: lê como agressão)`); break; } } }
  // (C1 · regras 36/173 + pedido "o profeta clamando com o braço para a cidade, sem violência") o CLAMOR (_clama127): o braço DESENHADO quase RETO (o ângulo no cotovelo
  //   ≥ 150°: nunca W, L, T ou "<"), a mão à altura do ombro (v 440–500), na tela a direção ombro→mão a ≤ 30° da direção ombro→cidade (regra 173), a mão a ≥ 5% da
  //   largura do contorno da própria cabeça (longe do rosto, regra 183), a boca aberta (fala*) e sem sorriso (a C1 herdada)
  if (_clama127 && cards[_clama127.k].m.visible) { const { k, sd, alvo } = _clama127, po = _pose[k], b = bracoPos(po.arms, sd), ang = angCotovelo(b);
    if (ang < 150) res.caixas.push(`CLAMOR: o braço de ${k} dobrado (${ang.toFixed(0)}° no cotovelo < 150°: lê como W/L/"<")`);
    if (b.mao[1] < 440 || b.mao[1] > 500) res.caixas.push(`CLAMOR: a mão de ${k} fora da altura do ombro (v ${b.mao[1].toFixed(0)})`);
    const S = SPx(poseCartao(k, ...b.sh)), M = SPx(poseCartao(k, ...b.mao)), A = SPx(alvo), a1 = Math.atan2(M[1] - S[1], M[0] - S[0]), a2 = Math.atan2(A[1] - S[1], A[0] - S[0]), dv = Math.abs(((a1 - a2) * 180 / Math.PI + 540) % 360 - 180);
    if (A[2] >= 1 || dv > 30) res.caixas.push(`CLAMOR: ${k} não aponta para a cidade (desvio ${A[2] >= 1 ? '∞' : dv.toFixed(0) + '°'} > 30°, regra 173)`);
    const dh = foraCabeca(k, M[0], M[1]); if (dh < 0.05 * W) res.caixas.push(`CLAMOR: a mão de ${k} a ${(dh / W * 100).toFixed(1)}% da própria cabeça (< 5%)`);
    if (!/^fala/.test(po.e || '') && !['choque'].includes(po.e)) res.caixas.push(`CLAMOR: ${k} sem a cara de alarme ('${po.e}')`); }
  // (B1 · revisão 1 · regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão (o ponto desenhado: bracoPos, com a maoBoca animada) anda
  //   no máximo 5% da largura na TELA (a troca de pose num quadro, como o braço do ik "alinhado" → maoBoca, andava ~190 px)
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela127[id + '|' + (f - 1)]; _maoTela127[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · revisão 1 · regras 2/36) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical (a mão ≥ 40 px acima do cotovelo e o desvio lateral < 0,6 da subida), no desenho
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · revisão 1 · o "W" que o revisor viu: os DOIS punhos altos no peito, cada um do seu lado) as duas mãos acima de v 575, cada antebraço subindo (a mão ≥ 30 px acima
  //   do cotovelo) e as mãos a ≥ 60 px uma da outra, sem a mão na boca (maoBoca < 0,9): por mais de 3 quadros seguidos (0,1 s) = ERRO (a passagem da mão a caminho da boca leva ≤ 3)
  for (const k of vk) { const po = _pose[k], id = k + '|' + f; if (!po || !po.arms) continue; const A = _wAnt127[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), mb = po.arms.mb || (po.maoBoca === true ? 1 : po.maoBoca || 0);
    const w = mb < 0.9 && b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt127[id] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (B3 · pedido "cobre a boca") a mão na boca declarada (_boca127) está DESENHADA
  if (_boca127 && cards[_boca127.k].m.visible && !(_pose[_boca127.k] || {}).maoBoca) res.caixas.push(`MÃO NA BOCA declarada e não desenhada em ${_boca127.k}`);
  // (E2 · revisão 1 · "rindo DELE" no 06, com Jeremias fora do quadro) o CONTRAPLANO com o olhar casado: no plano anterior (05) Jeremias olha para um lado (o último look
  //   dele lá) e, no 06, quem ri olha para o lado OPOSTO na tela (look ≥ 0,3 para lá): a citação "dele" se resolve pelo olhar, não pela presença
  if (_cena.startsWith('05') && _pose.jeremias && cards.jeremias.m.visible) _olhar05 = { look: _pose.jeremias.look || 0 };
  if (_contra127 && _olhar05) { const lado = -Math.sign(_olhar05.look);
    if (Math.abs(_olhar05.look) < 0.3) res.caixas.push(`CONTRAPLANO: Jeremias não olha para o povo no plano anterior (look ${_olhar05.look.toFixed(2)})`);
    for (const k of _contra127.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; if ((po.look || 0) * lado < 0.3) res.caixas.push(`CONTRAPLANO: ${k} não olha para o lado de Jeremias (look ${(po.look || 0).toFixed(2)})`); } }
  // (E1 · pedido "as pessoas param para ouvir") quem ESCUTA (_escuta127, depois de 'desde'): nada de riso, sorriso ou dedo apontado, e o rosto virado para Jeremias
  //   (o olhar ≥ 0,3 para o lado dele, na tela)
  if (_escuta127 && _t >= _escuta127.desde && cards.jeremias.m.visible) for (const k of _escuta127.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue;
    if (FAMILIA(po.e) === 'alegre' || po.e === 'ri') res.caixas.push(`ESCUTA: ${k} ainda ri ('${po.e}')`);
    if (po.dedo || po.dedoE) res.caixas.push(`ESCUTA: ${k} ainda aponta`);
    const lado = Math.sign(SPx(rostoCartao('jeremias'))[0] - SPx(rostoCartao(k))[0]); if ((po.look || 0) * lado < 0.3) res.caixas.push(`ESCUTA: ${k} não olha para Jeremias (look ${(po.look || 0).toFixed(2)})`); }
}

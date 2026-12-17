// ——— [109] o cesto dos cinco pães e dois peixes: os 7 itens presos ao desenho do cesto (cada um é um adereço: a CONTA na tela); hop(tipo, i) = pulinho na palavra do número ———
// [v110 rev · regra 138] os dois pães de TRÁS e os peixes ficam ATRÁS do cesto (a borda cobre a parte de baixo: nada flutua); os três da frente, na frente da borda;
//   sem = o índice do pão que saiu do cesto (Jesus o tem na mão: a conta fecha em 5)
function cestoItens(luzc, hop = () => 0, sem = -1) { const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
  PAES5.forEach((A, i) => { if (i === sem) return; const [px, py] = LUGAR5[i], P = ptAdereco(CESTO5, px, py - hop('p', i)).addScaledVector(f, py < 20 ? -0.006 : 0.012); poeAdereco(A, P, luzc); });
  PEIXES2.forEach((A, i) => { const [px, py] = LUGAR2[i], P = ptAdereco(CESTO5, px, py - hop('f', i)).addScaledVector(f, -0.005); poeAdereco(A, P, luzc); }); }
// o centro do cesto à frente do peito de k, corrigido pela projeção: as pegas caem em v ≈ alvo no DESENHO (a câmera alta empurra o ponto da frente para baixo)
function cestoC(k, v = 552, d = 0.06) { let C = centroCesto(k, v, 0, d); const [, v1] = uvVis(k, C); return centroCesto(k, v - (v1 - v) - 10, 0, d); }
// [109 · regras 16/133] as MÃOS ficam em pontos FIXOS do desenho e o cesto é posto ENTRE elas (as pegas nas mãos)
const MAO_CESTO = [[230, 515], [370, 515]];   // [v110] as mãos na BORDA da frente, no peito (v ≤ 520): os cotovelos ficam ABAIXO do ombro (nada de braço em T)
const MAO_BAIXO = [[228, 688], [372, 688]];   // [v110] o cesto BAIXO, à frente das coxas, os braços quase retos e os cotovelos colados (regra 133)
const mixMC = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
function cestoAt(k, A = CESTO5, pega = CESTO5_PEGA, MC = MAO_CESTO) { const Pa = poseCartao(k, ...MC[0]), Pb = poseCartao(k, ...MC[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  return frente(Pa.clone().lerp(Pb, 0.5), 0.016).addScaledVector(up, (pega[0][1] - A.hpx / 2) * A.pxm); }   // [v110 rev] 3,5 cm à frente do cartão: os itens de TRÁS cabem entre o cartão e o cesto
function cesto5Em(k, C, luzc, hop, MC = MAO_CESTO, sem = -1) { poeAdereco(CESTO5, cestoAt(k, CESTO5, CESTO5_PEGA, MC), luzc, 'c'); cestoItens(luzc, hop, sem); const a = poseCartao(k, ...MC[0]), b = poseCartao(k, ...MC[1]);
  segura('cesto', k, -1, a, '#d8a860'); segura('cesto', k, 1, b, '#d8a860'); return { ...SOLTO_O, ...ikG(-1, ...MC[0]), ...ikG(1, ...MC[1]) }; }
// quando cada um SENTA (ajoelhado sobre os calcanhares: 0,5 s de rampa no plano 14, um depois do outro: regra 2)
const ORD_SENTA = [...FIGS].sort((a, b) => LF[b][1] - LF[a][1]);   // a fileira de TRÁS (perto da câmera do 14, que olha do lago) senta primeiro
// [v110 rev3 · 1] todos COMEÇAM a sentar NA palavra "sentar" (37,92–38,20), em quatro levas de 0,05 s, cada um numa rampa de 0,4 s (regra 2)
const T_SENTA = k => 37.92 + (Math.max(0, ORD_SENTA.indexOf(k)) % 4) * 0.05 + (TESTE === 'verboSemAcao' ? 0.9 : 0);
const sentK = (k, t) => ease(t, T_SENTA(k), T_SENTA(k) + 0.4);
// [v110 rev · regra 50] a CURA sai da mão de Jesus: faíscas suaves e quentes andam da palma dele até o peito do doente (16,85–17,7), postas DEPOIS do P_ (regra 198)
function faiscasCura(t) { if (!cards.jesus.m.visible || !cards.doente.m.visible) return; const A = maoW('jesus', 1), Bp = poseCartao('doente', 300, 560), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 7; i++) { const s = (t - 16.85 - i * 0.09) / 0.55; if (s <= 0 || s >= 1) continue; const P = A.clone().lerp(Bp, sm(s)).addScaledVector(up, 0.07 * Math.sin(Math.PI * s) * (i % 2 ? 1 : -1));
    const m = glowT('q', P.x, P.y, P.z, 0.07, 0.75 * Math.sin(Math.PI * s)); if (m) m.userData.dono = 'jesus'; } }
// ═════════ [v110 rev2 · 1 · regras 127/177] o INSERT 2D DESENHADO de "parte e entrega" (no traço e na paleta dos cartões; nada de zoom do cartão):
//   o peito de Jesus (o manto claro com a barra) e o lago desfocado atrás; as DUAS mãos dele seguram o pão e o PARTEM (as metades giram para fora com o MIOLO para a câmera,
//   sem migalhas); em "entrega" as mãos em concha de ANDRÉ (a manga azul dele) entram pela direita e a mão de Jesus POUSA a metade nelas NA palavra (regras 32/40/47) ———
const INS = (() => { const cv = canvas(1080, 1920), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  m.renderOrder = 999; m.visible = false; scene.add(m); return { m, g, t }; })();
function insertPoe() { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); INS.m.visible = true;
  INS.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); INS.m.quaternion.copy(cam.quaternion); INS.m.scale.set(hh * W / H * 1.01, hh * 1.01, 1); INS.m.updateMatrixWorld(); }
const IP_W = 260, IP_H = 140, T_TOQUE = 43.95;   // (o pão inteiro: 520 × 280 px = 14,6% da altura da tela)
let _ins2d = null, _verboAmb = null;
function insMetade(g, lado, k, cx, cy, rot) {   // uma metade (lado −1 esquerda, +1 direita), girada rot em volta do pé da quebra; k = quanto do MIOLO aparece (0..1)
  g.save(); g.translate(cx, cy); g.rotate(rot);
  const borda = () => { g.beginPath(); if (lado < 0) { g.ellipse(0, 0, IP_W, IP_H, 0, Math.PI / 2, Math.PI * 1.5); } else { g.ellipse(0, 0, IP_W, IP_H, 0, -Math.PI / 2, Math.PI / 2); }
    for (let i = 0; i <= 8; i++) { const y = lado < 0 ? -IP_H + i * IP_H / 4 : IP_H - i * IP_H / 4; g.lineTo((i % 2 ? 14 : -6) * lado * -1, y); } g.closePath(); };
  borda(); g.fillStyle = '#d89a4a'; g.fill(); g.save(); borda(); g.clip();
  g.fillStyle = '#ecb868'; g.beginPath(); g.ellipse(-lado * 120, -70, 150, 52, -0.12 * lado, 0, 7); g.fill();
  g.strokeStyle = '#a86a2a'; g.lineWidth = 10; g.lineCap = 'round'; for (const x of [70, 170]) { g.beginPath(); g.moveTo(-lado * (x - 30), -110); g.quadraticCurveTo(-lado * x, -50, -lado * (x + 20), 20); g.stroke(); }
  if (k > 0.01) { g.beginPath(); g.ellipse(0, 4, 26 + 64 * k, IP_H - 14, 0, 0, 7); g.fillStyle = '#f6e4b4'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#c89050'; g.stroke();   // o MIOLO claro, de frente
    g.fillStyle = '#e2c488'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((rnd(i * 3 + (lado > 0 ? 7 : 0)) - 0.5) * 80 * k, (rnd(i * 5 + 1) - 0.5) * 220, 7, 5, 0, 0, 7); g.fill(); } }
  g.restore(); borda(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore(); }
function insMao(g, x, y, cot, manga, pele, aberta, lado) {   // o antebraço vem do COTOVELO (cot, junto do corpo, embaixo) até o punho; a mão segura a borda de FORA da metade (dedos na frente)
  const w = [x - lado * 64, y + 74];
  if (cot) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 178; g.beginPath(); g.moveTo(...cot); g.lineTo(...w); g.stroke(); g.strokeStyle = manga; g.lineWidth = 158; g.stroke();
  g.lineCap = 'butt'; const a = Math.atan2(w[1] - cot[1], w[0] - cot[0]);   // o punho da manga (a barra larga)
  g.save(); g.translate(...w); g.rotate(a); g.beginPath(); g.roundRect(-46, -92, 54, 184, 18); g.fillStyle = '#d4c6a8'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); }
  if (aberta) {   // [v110 rev4 · regra 159] a mão que SOLTA abre DE LADO (de perfil, dedos juntos e esticados para cima, o polegar à frente): nem punho fechado nem "oi"
    g.save(); g.translate(x, y); g.rotate(lado * 0.35);
    g.beginPath(); g.roundRect(-30, -118, 60, 190, 28); g.fillStyle = pele; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a mão de perfil (a borda)
    g.strokeStyle = 'rgba(120,70,40,.55)'; g.lineWidth = 5; for (const fy of [-70, -40]) { g.beginPath(); g.moveTo(-lado * 20, fy); g.lineTo(lado * 16, fy + 4); g.stroke(); }   // as dobras dos dedos
    _ell(g, -lado * 30, 10, 20, 46, pele, 8, -lado * 0.5);   // o polegar
    g.restore(); return; }
  g.save(); g.translate(x, y); g.rotate(lado * 0.12);
  _ell(g, -lado * 18, 18, 78, 86, pele, 10);   // a palma/dorso
  for (let i = 0; i < 4; i++) { const fy = -50 + i * 36; g.beginPath(); g.roundRect(-lado * 6 - 40, fy, 80, 32, 15); g.fillStyle = pele; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  _ell(g, -lado * 74, -40, 22, 42, pele, 8, lado * 0.5);   // o polegar por cima
  g.restore(); }
function insConcha(g, x, y, manga, pele) {   // as mãos em CONCHA de André, palmas para cima (regra 32: receber), os antebraços (a manga azul) vindo da direita
  g.lineCap = 'round';
  for (const dy of [-10, 70]) { g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(x + 660, y + 260 + dy); g.lineTo(x + 170, y + 40 + dy * 0.4); g.stroke(); g.strokeStyle = manga; g.lineWidth = 132; g.stroke(); }
  g.lineCap = 'butt';
  const conc = () => { g.beginPath(); g.moveTo(x - 230, y - 50); g.bezierCurveTo(x - 230, y + 110, x - 90, y + 150, x + 40, y + 140); g.bezierCurveTo(x + 170, y + 130, x + 230, y + 60, x + 210, y - 50);
    g.bezierCurveTo(x + 80, y - 10, x - 100, y - 10, x - 230, y - 50); g.closePath(); };
  conc(); g.fillStyle = pele; g.fill(); g.save(); conc(); g.clip(); g.fillStyle = '#b8865e'; g.beginPath(); g.ellipse(x - 10, y + 10, 190, 46, 0, 0, 7); g.fill(); g.restore();   // o fundo da concha (a palma na sombra)
  conc(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 4; i++) { const fx = x - 228 + i * 10, fy = y - 40 + i * 30; _ell(g, fx, fy, 26, 17, pele, 7, -0.2); }   // as pontas dos dedos na borda de fora
  _ell(g, x + 196, y - 46, 24, 40, pele, 8, 0.5); _ell(g, x + 150, y - 34, 22, 36, pele, 8, 0.3);   // os polegares
  g.strokeStyle = 'rgba(90,50,30,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 20, y + 30); g.quadraticCurveTo(x, y + 90, x + 30, y + 132); g.stroke(); }   // a linha entre as duas mãos
function insertPao109(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const kl = ease(t, 43.10, 43.24), kb = ease(t, 43.18, 43.44), kA = TESTE === 'entregaSemDestino' ? 0 : ease(t, 43.46, 43.76);
  const tT = TESTE === 'entregaAtrasa' ? 44.4 : T_TOQUE, kg = ease(t, tT - 0.23, tT), kr = ease(t, tT + 0.04, tT + 0.26);
  // o fundo: o lago DESFOCADO (céu da tarde, a outra margem, a água, a areia e o capim)
  g.filter = 'blur(10px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#4570c4'); gr.addColorStop(0.16, '#8fb0e4'); gr.addColorStop(0.19, '#8a9a6e'); gr.addColorStop(0.22, '#4a86d8'); gr.addColorStop(0.4, '#3a72c4');
  gr.addColorStop(0.42, '#d8b880'); gr.addColorStop(0.46, '#8a8c48'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  // o PEITO de Jesus de frente (o manto claro na sombra da tarde, a barra no meio) e a PONTA DA BARBA no alto: lê "o peito dele"; os braços descem pelos lados até os cotovelos
  g.filter = 'blur(2px)';
  g.filter = 'none';
  const tronco = () => { g.beginPath(); g.rect(-20, -20, 1120, 1960); };   // [v110 rev3] o manto ocupa a LARGURA toda (sem as tiras de fundo pontudas dos lados)
  tronco(); const gt = g.createLinearGradient(0, 0, 0, 1920); gt.addColorStop(0, '#c8b089'); gt.addColorStop(1, '#9a8664'); g.fillStyle = gt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // (o manto na luz QUENTE da tarde)
  g.fillStyle = '#a8532f'; g.fillRect(512, -30, 56, 1990);
  g.beginPath(); g.moveTo(330, -30); g.quadraticCurveTo(360, 130, 540, 230); g.quadraticCurveTo(720, 130, 750, -30); g.closePath(); g.fillStyle = '#3a2418'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a ponta da barba
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(540 + s * 420, -30); g.quadraticCurveTo(540 + s * 470, 700, 540 + s * 440, 1500); g.lineWidth = 9; g.strokeStyle = 'rgba(40,30,30,.75)'; g.stroke(); }   // os braços junto do corpo
  g.filter = 'none';
  // as metades: abrem para fora girando no pé da quebra (o miolo aparece); a da DIREITA vai às mãos de André
  // [v110 rev3] o plano COMEÇA com as mãos tirando o pão do CESTO (embaixo, com os outros pães): o pão sobe e o cesto sai por baixo do quadro
  const cby = 1560 + 520 * kl;
  if (cby < 2100) { g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, 7); g.fillStyle = '#5a3818'; g.fill();   // o fundo do cesto (sombra)
    for (const [px, py] of [[360, -20], [700, -30], [520, 30], [240, 40], [840, 30]]) _ell(g, px, cby + py, 120, 64, '#d89a4a', 8);   // os outros pães
    g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, Math.PI); g.lineTo(70, cby + 400); g.lineTo(1010, cby + 400); g.closePath(); g.fillStyle = '#b07a3a'; g.fill();
    g.strokeStyle = '#7a4c1e'; g.lineWidth = 8; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(540, cby + 40 + i * 44, 470, 150, 0, 0.15, Math.PI - 0.15); g.stroke(); }   // o trançado
    g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, 7); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }
  const cy = 980 + 520 * (1 - kl), dx = 120 * kb, rot = 0.3 * kb;
  const L0 = [540 - 6 - dx, cy], R0 = [540 + 6 + dx, cy];
  const aX = 700 + 640 * (1 - kA), aY = 1380 + 120 * (1 - kA);   // as mãos de André (entram por baixo, da direita, até ficarem EMBAIXO da metade)
  const RD = [700, aY - IP_H + 30];   // onde a metade pousa (no fundo da concha)
  const Rp = [lerp(R0[0], RD[0], kg), lerp(R0[1], RD[1], kg)], rR = lerp(rot, 0.08, kg);
  insMetade(g, -1, kb, ...L0, -rot);
  // as mãos de Jesus: cada uma segura a borda de FORA da sua metade; a da direita vai junto até o POUSO; depois abre e volta para junto do corpo
  const pele = '#e2b98f', manga = '#ddd0b4';
  const pega = (C, r, s) => [C[0] + s * (IP_W - 34) * Math.cos(r), C[1] + 16 + s * (IP_W - 34) * Math.sin(r)];
  const hl = pega(L0, -rot, -1), gpR = pega(Rp, rR, 1);
  let hr = gpR.slice(); const solta = kr > 0; if (solta) hr = [lerp(gpR[0], 880, kr), lerp(gpR[1], 1010, kr)];
  if (TESTE === 'insertSolto' && t > 43.3) hr = [hr[0] + 120, hr[1] - 160];
  insMao(g, ...hl, [150, 1620], manga, pele, false, -1); insMao(g, ...hr, [930, 1700], manga, pele, solta, 1);
  if (kA > 0.001) insConcha(g, aX, aY, '#5a6a9a', '#c99a72');   // (André na frente do braço de Jesus)
  insMetade(g, 1, kb, ...Rp, rR); if (!solta) insMao(g, ...hr, null, manga, pele, false, 1);   // a metade POR CIMA da concha; a mão que dá por cima dela até o pouso
  // o registro da AUDIT: quem tem mãos no quadro, a altura do pão em PIXELS do desenho, quando encosta, e a mão de quem dá até o pouso
  const hH = 2 * IP_H * Math.cos(rot) + IP_W * Math.sin(rot);
  _ins2d = { maos: ['jesus', ...(kA > 0.5 && aX < 1080 - 100 ? ['d4'] : [])], objH: TESTE === 'insertPequeno' ? 150 : hH, tToque: tT,
    contato: t < tT ? [['jesus', Math.hypot(hr[0] - gpR[0], hr[1] - gpR[1])]] : [] };
  INS.t.needsUpdate = true; }
// [v110 rev4] o INSERT da passagem para TIAGO (17b): o peito dele de três-quartos, as mãos em concha no PEITO, a mão de Jesus vem de CIMA com a metade
const T_TOQUE2 = 45.38;
let MB_V285 = 551, MB_V320 = 558;   // (as alturas da mão para os casos de fronteira da V8b: medidas com window.__mbV)
function insertTiago(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const tT = T_TOQUE2, kd = ease(t, 45.08, tT), kr = ease(t, tT + 0.06, tT + 0.32), ku = ease(t, tT + 0.2, tT + 0.55), kw = ease(t, 45.75, 46.18);
  g.filter = 'blur(10px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#4570c4'); gr.addColorStop(0.16, '#8fb0e4'); gr.addColorStop(0.19, '#8a9a6e'); gr.addColorStop(0.22, '#4a86d8'); gr.addColorStop(0.4, '#3a72c4');
  gr.addColorStop(0.42, '#d8b880'); gr.addColorStop(0.46, '#8a8c48'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  g.filter = 'none';
  // Tiago de três-quartos: o manto AZUL dele (claro, na luz quente) da esquerda-meio até a borda direita; a ponta da barba curta no alto; o cinto claro embaixo
  const ox = 160 * kw;
  const tronco = () => { g.beginPath(); g.moveTo(250 + ox, -30); g.quadraticCurveTo(170 + ox, 900, 210 + ox, 1960); g.lineTo(1120, 1960); g.lineTo(1120, -30); g.closePath(); };
  tronco(); const gt = g.createLinearGradient(0, 0, 0, 1920); gt.addColorStop(0, '#8aa4cc'); gt.addColorStop(1, '#6c88b4'); g.fillStyle = gt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); tronco(); g.clip(); g.fillStyle = '#e8d8b0'; g.fillRect(0, 1600, 1120, 90); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-10, 1600, 1140, 90); g.restore();   // o cinto
  g.beginPath(); g.moveTo(520 + ox, -30); g.quadraticCurveTo(540 + ox, 90, 660 + ox, 150); g.quadraticCurveTo(790 + ox, 90, 810 + ox, -30); g.closePath(); g.fillStyle = '#4a2c1a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a ponta da barba
  // as mãos em CONCHA de Tiago no PEITO (os antebraços azuis vindo de baixo, dos lados do corpo)
  const cx = 640 + ox + 40 * kw, cy = 1180 + 30 * kw, pele = '#d9a87e';
  g.lineCap = 'round';
  for (const [x0, x1] of [[330 + ox, cx - 150], [1060, cx + 150]]) { g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(x0, 1960); g.lineTo(x1, cy + 90); g.stroke(); g.strokeStyle = '#6a86b6'; g.lineWidth = 132; g.stroke(); }
  g.lineCap = 'butt';
  const conc = () => { g.beginPath(); g.moveTo(cx - 240, cy - 40); g.bezierCurveTo(cx - 230, cy + 120, cx - 90, cy + 160, cx, cy + 160); g.bezierCurveTo(cx + 90, cy + 160, cx + 230, cy + 120, cx + 240, cy - 40);
    g.bezierCurveTo(cx + 100, cy, cx - 100, cy, cx - 240, cy - 40); g.closePath(); };
  conc(); g.fillStyle = pele; g.fill(); g.save(); conc(); g.clip(); g.fillStyle = '#b88a62'; g.beginPath(); g.ellipse(cx, cy + 20, 200, 50, 0, 0, 7); g.fill(); g.restore();
  conc(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(90,50,30,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy + 20); g.lineTo(cx, cy + 156); g.stroke();   // a linha entre as duas mãos
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) _ell(g, cx + sd * (236 - i * 8), cy - 30 + i * 30, 24, 16, pele, 7, sd * 0.2);   // as pontas dos dedos nas bordas
  // a metade: desce de CIMA (na mão esquerda de Jesus) até o fundo da concha; depois fica nas mãos de Tiago (vai junto quando ele se vira)
  const P0 = [470, 300], P1 = [cx, cy - IP_H + 95], Pm = kd < 1 ? [lerp(P0[0], P1[0], kd), lerp(P0[1], P1[1], kd)] : P1, rot = lerp(-0.25, 0.05, kd);
  insMetade(g, -1, 1, Pm[0] + 60, Pm[1], rot);
  // a mão esquerda de JESUS (a manga clara vem de cima, da esquerda): segura a borda de fora da metade até o pouso; depois abre DE LADO e sobe para fora do quadro
  const pega = [Pm[0] + 60 - (IP_W - 34) * Math.cos(rot), Pm[1] + 16 - (IP_W - 34) * Math.sin(rot)];
  let hj = pega.slice(); if (kr > 0) hj = [lerp(pega[0], pega[0] - 120, kr), lerp(pega[1], pega[1] - 80, kr) - 1600 * ku];
  if (TESTE === 'insertSolto2' && t > 45.15 && t < tT) hj = [hj[0] - 140, hj[1] - 160];
  if (hj[1] > -260) { const cot = [hj[0] - 330, hj[1] - 900];
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 178; g.beginPath(); g.moveTo(...cot); g.lineTo(hj[0] - 40, hj[1] - 110); g.stroke(); g.strokeStyle = '#ddd0b4'; g.lineWidth = 158; g.stroke(); g.lineCap = 'butt';
    insMao(g, hj[0], hj[1], null, '#ddd0b4', '#e2b98f', kr > 0, -1); }
  const hH = 2 * IP_H * Math.cos(rot) + IP_W * Math.abs(Math.sin(rot));
  _ins2d = { maos: ['jesus', 'd1'], objH: hH, tToque: tT, contato: t < tT ? [['jesus', Math.hypot(hj[0] - pega[0], hj[1] - pega[1])]] : [] };
  INS.t.needsUpdate = true; }
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); c.m.material.opacity = 1; }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, CESTO5, ...PAES5, ...PEIXES2, PAO_J, ...MEIA_J, ...PEDACOS, PAO_DA, ...CESTOS12]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false); _migReg = [];
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; ALQ.visible = false; CHAMA_L.visible = true; FEIXE_T.visible = false;
  BARCO.visible = false; PRANCHA.visible = false; multidao(false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k]; Object.assign(ESC, ESC0);
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = true; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  _pares = []; _po = []; _estrelas = [];
  _alq = null; _lampa = null; _brilhoPeito = []; _maoPeito = null; _cesto = null; _acende = []; _entra = null; _suor = null;
  _ins2d = null; _verboAmb = null; INS.m.visible = false; _acao = [];
  _sai = null; _luzJ = null; _sentados = []; _comem = []; _cura = null; _contaPal = null; _preocupa = false; _peixes = []; _come = []; _faisca = false;
  aguaEm(t);
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); const A = AMB[a], Bm = b ? AMB[b] : null; aguaMat.color.set(Bm ? mixc(A.agua, Bm.agua, k) : A.agua); aguaMat.emissive.set(Bm ? mixc(A.aguaE, Bm.aguaE, k) : A.aguaE); };
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fQ = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null, manter = false) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn, manter });
  // o CAMPO: todos nos lugares fixos (quem ficaria fatiado sai do plano inteiro: regras 26/105/165); fig(k) = a pose do figurante NESTE instante (em pé / ajoelhando)
  const POS = { jesus: J, ...LD, doente: t >= 37.08 ? DOE_S : DOE, ...LF };
  const fig = (k, extra = {}) => { const s = sentK(k, t), o = { e: 'serenoN', look: 0.45 * LADO(k), cabeca: 4 * LADO(k) }; _acao.push({ k, tipo: 'sentar', desde: T_SENTA(k) }); if (s > 0) { Object.assign(o, senta(k, s)); _sentados.push(k); } return { ...o, ...extra }; };
  const atrasCam = k => { const P = POS[k], fw = cam.getWorldDirection(new THREE.Vector3()); return (P[0] - cam.position.x) * fw.x + (P[1] - cam.position.z) * fw.z < 1.2; };   // atrás da câmera: fora do quadro
  const campo = (p = {}, quem = null, posFn = null, manter = false) => { const LL = {}; for (const k of (quem || Object.keys(POS))) if (!atrasCam(k)) LL[k] = POS[k];
    const pp = {}; for (const k of Object.keys(LL)) pp[k] = (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {}); return grp(LL, pp, {}, posFn, manter); };
  const FIG_DOE = ['doente', ...FIGS];
  // os planos PERTO e de cima: quem entra é escolhido à mão (a escolha automática do campo supõe gente em pé); a AUDIT confere corte e borda de cada um
  const poe = (p, ks, posFn = null) => { for (const k of ks) { const q = posFn ? posFn(k) : POS[k]; P_(k, q[0], q[1], (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {})); } };
  // [v110 rev2] planos ABERTOS da multidão: entra quem cabe INTEIRO (com 6% de folga da borda) na câmera do começo, do meio e do fim do plano (decidido uma vez por plano)
  const inteiros = (ks, posFn) => { const key = _cena + ':int'; if (_visCache[key]) return _visCache[key]; const sp = _camSpec, ok = [];
    for (const k of ks) { const [x, z] = posFn(k), e = ESC[k] || 1, aj = sentK(k, t) > 0.5 && !DISC.includes(k) && k !== 'jesus'; let den = true;
      for (const tt of [sp.a, (sp.a + sp.b) / 2, sp.b - 1e-3]) { sp.f(tt); const Rr = camR();
        for (const y of [0.03, (aj ? 1.5 : 1.95) * e]) for (const sd of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * e * sd, y, z + Rr.z * 0.5 * e * sd); if (!(q[2] < 1 && Math.abs(q[0]) <= 0.88 && Math.abs(q[1]) <= 0.9)) den = false; } }
      if (den) ok.push(k); }
    sp.f(t); _visCache[key] = ok; return ok; };
  const maoC = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikG(sd, u, Math.max(v, 680)); };   // (o cesto baixo: braços quase retos)
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  // quem COME (ajoelhado): a mordida na palavra w (o pão à boca) ou o pão na mão (já mordido depois da primeira)
  // [v110 rev2] nos planos ABERTOS: as fileiras 1, 3 e 5 (2,8 m de fundo entre elas: nenhuma mão de trás chega à cabeça da frente) e o pão no COLO, perto do corpo
  const ABERTO = FIGS.filter(k => [-1.9, 0.9, 3.7].includes(LF[k][1]));
  const POSA = k => FIGS.includes(k) ? [POS[k][0] * 1.1, POS[k][1]] : POS[k];   // (nos planos abertos as colunas 10% mais afastadas: as mãos longe do vizinho)
  const noColo = k => ({ ...senta(k, 1), e: 'alegre', ...SOLTO_O, ...ikRamo(1, 450, 610, -1), paoMao: 'd', paoMordido: true, segura: true });
  const comendo = (k, w, extra = {}) => ({ ...senta(k, 1), e: 'alegre', ...(w !== null && t > w - 0.45 && t < w + 0.75 ? morde(t, w) : comPao(w !== null && t >= w)), ...extra });

  if (t < 4.56) {
    // ——— 01 · "jesus tá tentando ficar na dele depois que fica sabendo da morte do joão batista,": Jesus SOZINHO na beira do lago (o barco amarrado atrás), triste,
    //      a cabeça baixa; nada da morte se mostra (só o luto no rosto) ———
    _cena = '01 luto'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    BARCO.visible = true; BARCO.position.set(XB + 1.3, BARCO_Y, SH - 1.4); BARCO.rotation.set(0, 0, 0);
    const JB = [XB - 0.5, SH + 1.1];
    closeA(JB, 0, 4.56, 14, 10, 3.6, 3.25, 1.3, 34);
    P_('jesus', ...JB, { e: 'sad', look: -0.25, queixo: 0.45 * ease(t, 0.6, 1.3) * (1 - 0.6 * ease(t, 3.7, 4.3)) });
  } else if (t < 9.00) {
    // ——— 02 · "aí ele pega um barco e vai pra um lugar deserto, bem longe de cidade.": câmera FIXA na margem; o barco sai para a DIREITA (≥ 1/3 da largura: regra 38),
    //      Pedro rema; a cidade de muralha fica para trás, à esquerda, do outro lado da água ———
    _cena = '02 barco'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    const bx = XB - 0.9 + 1.55 * clamp((t - 4.56) / 4.44), bz = SH - 4.2;
    BARCO.visible = true; BARCO.position.set(bx, BARCO_Y + 0.02 * Math.sin(t * 2.1), bz); BARCO.rotation.set(0, 0, 0.012 * Math.sin(t * 1.7));
    const al = [XB - 0.1, 1.15, bz]; camAt(pos(al, 0, 11.0, 0.45), al, 34);
    P_('jesus', bx + 0.35, bz + 0.1, { e: 'sad', look: 0.5, cabeca: 4 }, DECK_Y);
    P_('d1', bx - 0.55, bz + 0.05, { e: 'serenoN', look: 0.4, remo: -0.35 + 0.25 * Math.sin(t * 2.6), ...ikBaixo(-1, 234, 684), ...ikBaixo(1, 366, 684) }, DECK_Y);
    const P = cards.jesus.m.position; _partida = { jesus: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 12.20) {
    // ——— 03 · "só que do nada a galera descobre e vai seguindo a pé,": a TRILHA da margem, câmera FIXA e PERTO; três do povo andam para a DIREITA (a mesma direção do barco:
    //      regra 104), de 0,5 m/s, e atravessam mais de 1/3 da largura; nada atrás das cabeças (o barco já foi) ———
    // [v110 rev · 2] os dois da frente ≥ 25% da altura, o terceiro atrás, mais alto na tela
    _cena = '03 a pe'; _foco = ['f1', 'f3']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    // [v110 rev · 2] uma FAMÍLIA de mãos dadas (o menino no meio): os três cabem lado a lado com ≥ 25% da altura e atravessam ≥ 1/3 da largura
    const al = [XT - 0.1, 1.0, -3.3]; camAt(pos(al, 0, 7.9, 1.2), al, 40);
    const AND = { f1: [-0.53, -3.25], fb: [0.0, -3.36], f3: [0.53, -3.25] };
    _grupo = { nome: 'galera', ks: Object.keys(AND), n: 3, cabecas: true };
    const kk = clamp((t - 9.0) / 3.2), xa = -0.6 + 1.2 * kk, za = 0.3 - 1.2 * kk;   // na diagonal: para a direita e para o fundo (0,52 m/s)
    const MAOS = { f1: ikBaixo(1, 425, 690), f3: ikBaixo(-1, 175, 690), fb: { ...ikBaixo(-1, 126, 579), ...ikBaixo(1, 474, 579) } };
    for (const [i, k] of Object.keys(AND).entries()) P_(k, XT + AND[k][0] + xa, AND[k][1] + za, { e: 'alegre', look: 0.5, cabeca: 4, ...passo(t, 6.0, i * 0.4), ...MAOS[k] });
    _toques.push(['f1', 'fb'], ['f3', 'fb']);
    const P = cards.f1.m.position; _partida = { f1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 13.75) {
    // ——— 04a · "e quando ele desembarca e vê": de LADO (a prancha de perfil, a câmera em 3/4 baixo): Jesus desce a prancha do barco até a areia, andando para a DIREITA,
    //      e, ao pisar na areia, VIRA o rosto para a multidão (fora do quadro, à direita: regra 131) ———
    _cena = '04a desembarca'; _foco = ['jesus']; _alt = 0.25;
    amb('lago');
    BARCO.visible = true; BARCO.position.set(J[0] - 0.4, BARCO_Y, SH - 1.15); BARCO.rotation.set(0, 0, 0);
    PRANCHA.visible = true; PRANCHA.position.set(J[0], (DECK_Y + 0.03) / 2, -5.85); PRANCHA.rotation.set(Math.atan2(DECK_Y, 1.3), 0, 0);
    // a prancha vai da borda do barco (z −6,5, na altura do convés) até a areia (z −5,2); Jesus anda em linha reta (≥ 0,5 m/s) e para na areia antes de virar o rosto
    const zj = tt => lerp(-6.4, -4.75, clamp((tt - 12.22) / 1.23)), yj = z => clamp(DECK_Y * (-5.2 - z) / 1.3, 0, DECK_Y) + 0.02;
    const anda = t < 13.45, ko = ease(t, 13.45, 13.65);
    _olhar = { k: 'jesus', a: 13.45, b: 13.66, lado: 1 };
    const al = [J[0], 1.0, -5.5]; camAt(pos(al, -62, 7.0, 1.9), al, 37);   // [v110 rev2 · regra 139] a câmera mais alta: o horizonte bem acima da cabeça
    P_('jesus', J[0], zj(t), { e: 'serenoN', look: 0.25 + 0.45 * ko, cabeca: 6 * ko, ...(anda ? passo(t, 6.0) : {}) }, yj(zj(t)));
  } else if (t < 14.60) {
    // ——— 04b · "aquela multidão,": o que ele vê: a multidão EM PÉ no campo, de cima, do lado do lago (plano de situação: o verbo já passou) ———
    _cena = '04b multidao'; _foco = []; _alt = 0;
    amb('lago');
    const al = [0, 0.4, 0.9]; camAt(pos(al, 180, 8.6, 8.0), al, 50);   // [v110 rev2] bem de cima: as cinco fileiras separadas na tela
    _grupo = { nome: 'multidão', ks: FIGS, n: 10, cabecas: true };   // [v110 rev2 · 4] a multidão de verdade: as cinco fileiras (24 cartões)
    poe({}, inteiros(ABERTO, POSA), POSA);
  } else if (t < 16.00) {
    // ——— 05 · "ele fica com compaixão": Jesus de perto; o rosto passa do sério à TERNURA (a sobrancelha neutra primeiro: regra 72) e a palma se abre para o povo ———
    _cena = '05 compaixao'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    closeA(J, 14.60, 16.0, 10, 7, 3.4, 3.2, 1.3, 34);
    campo({ jesus: { e: t < 15.1 ? 'serenoN' : 'ternura', look: 0.3, cabeca: 3, ...vai(FALA_P, ease(t, 15.2, 15.65) * (1 - ease(t, 15.68, 15.98))) } }, ['jesus']);
  } else if (t < 18.50) {
    // ——— 06 · "e já começa a curar quem tá doente ali.": o DOENTE (curvado, cansado: sem ferida nenhuma) diante de Jesus; em "curar" a palma de Jesus se estende para ele,
    //      FAÍSCAS suaves saem da mão dele até o doente (regra 50) e uma luz SUAVE cresce ATRÁS do doente (nunca no rosto: regras 13/194); ele se ENDIREITA, sorri e abre as mãos ———
    _cena = '06 cura'; _foco = ['jesus', 'doente']; _alt = 0.25;
    amb('lagoC');
    const al = [(J[0] + DOE[0]) / 2 - 0.1, 1.1, (J[1] + DOE[1]) / 2]; camMove(t, 16.0, 18.5, pos(al, -4, 9.2, 0.5), pos(al, -2, 9.0, 0.5), al, al, 38);
    const kt = ease(t, 16.6, 16.95) * (1 - ease(t, 18.0, 18.42)), ke = ease(t, 17.3, 17.8), ka = ease(t, 17.6, 17.95) * (1 - ease(t, 18.0, 18.42));
    campo({ jesus: { e: 'ternura', look: -0.55, cabeca: -5, ...vai(TU_JE, kt) },
      doente: { e: t < 17.55 ? 'tired' : t < 17.85 ? 'serenoN' : 'alegre', look: 0.5, cabeca: 4, lean: 11 * (1 - ke), queixo: 0.3 * (1 - ke), ergue: 0.25 * ke, ...(ka > 0 ? esp(ka) : {}) } }, ['jesus', 'doente'], null, true);
    _cura = { k: 'doente', o: ease(t, 16.95, 17.6) * (1 - 0.5 * ease(t, 18.0, 18.45)) }; _faisca = true;
  } else if (t < 20.45) {
    // ——— 07 · "aí cai a tarde e os discípulos chegam": a luz ESQUENTA em rampa (o mesmo céu azul: regras 15/23); câmera FIXA; os quatro discípulos vêm da praia ANDANDO
    //      para a câmera, a água atrás deles (só eles no quadro: o sujeito do verbo ≥ 25%) ———
    _cena = '07 tarde'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25;
    amb('lago', 'tarde', ease(t, 18.6, 19.9)); if (t > 18.6 && t < 19.9) _verboAmb = 'tarde';   // [v110 rev2] o sujeito de "cai" é a TARDE: a luz muda na palavra
    const CH = { d1: [2.4, -5.2], d2: [3.25, -5.2], d3: [4.1, -5.2] }, dz = tt => -0.95 * (1 - clamp((tt - 18.5) / 1.8));
    const al = [3.25, 0.95, -5.0]; camAt(pos(al, 0, 7.4, 1.3), al, 40);
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };   // (André vem depois, com o cesto)
    ['d1', 'd2', 'd3'].forEach((k, i) => P_(k, CH[k][0], CH[k][1] + dz(t), { e: 'medo', look: k === 'd1' ? 0.3 : -0.3, cabeca: k === 'd1' ? 3 : -3, ...(t < 20.3 ? passo(t, 6.2, i) : {}) }));
  } else if (t < 23.25) {
    // ——— 08 · '"isso aqui é deserto e já tá tarde,': Pedro e Tiago PREOCUPADOS (a boca de medo, nunca sorriso); Pedro fala com a palma para cima, para Jesus ———
    _cena = '08 deserto'; _foco = ['d1']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [(LD.d1[0] + LD.d2[0]) / 2, 1.2, (LD.d1[1] + LD.d2[1]) / 2]; camMove(t, 20.45, 23.25, pos(al, 14, 7.2, 0.15), pos(al, 12, 7.0, 0.15), al, al, 34);
    campo({ d1: { e: fM(21.28, 23.2), look: 0.5, cabeca: 4, ...vai(FALA_P, ease(t, 21.3, 21.75) * (1 - ease(t, 22.82, 23.2))) }, d2: { e: 'medo', look: 0.45, cabeca: 3 } }, ['d1', 'd2']);
    _falam.push('d1');
  } else if (t < 25.40) {
    // ——— 09 · 'manda o povo embora pra comprar comida".': de trás dos discípulos (do lado do lago), Pedro GRANDE na frente estende a palma para o lado de fora;
    //      o POVO em pé lá atrás, no campo ———
    _cena = '09 embora'; _foco = ['d1']; _alt = 0.25; _preocupa = true;
    amb('tarde');
    const al = [-0.9, 1.0, -3.0]; camMove(t, 23.25, 25.4, pos(al, 176, 7.0, 3.8), pos(al, 178, 6.85, 3.75), al, al, 40);
    _grupo = { nome: 'povo', ks: FIGS, n: 3, cabecas: true };
    poe({ d1: { e: fM(23.28, 25.36), look: -0.4, cabeca: -3, ...vai(VAI_D, ease(t, 23.35, 23.8)) }, jesus: { e: 'serenoN', look: 0.4, cabeca: 3 } }, ['d1', 'jesus', 'f1', 'f2', 'f3'], k => k === 'f3' ? [0.3, 0.4] : POS[k]);   // (o terceiro do povo mais atrás, acima de Jesus na tela: ninguém atrás de ninguém)
    _falam.push('d1');
  } else if (t < 28.64) {
    // ——— 10 · 'e jesus, bem calmo: "não precisa ir embora não.': Jesus de perto, SERENO (o rosto acolhedor: o 'calmo' lia como deboche); o 'não' é a palma à frente do peito
    //      (abaixo da barba: regras 3/199), com uma batida em cada "não" ———
    _cena = '10 calmo'; _foco = ['jesus']; _alt = 0.40; _naoOk = t >= 27.0 ? 'jesus' : null;
    amb('tardeC');
    closeA(J, 25.40, 28.64, -8, -5, 3.4, 3.15, 1.3, 34);
    const bat = [27.31, 28.16].reduce((s, a) => s + pulso(t, a, 0.4), 0), kn = ease(t, 27.0, 27.35);
    const nao = reta(SOLTO_O, { ...SOLTO_O, ...ikRamo(1, 395, 578 + 16 * bat, -1) }, kn);
    campo({ jesus: { e: 'serenoN', look: -0.4, cabeca: -3, queixo: 0.1 * bat, ...nao,   // [v110 rev2] "bem calmo": SERENO, a boca fechada (o riso aberto lia como gargalhada)
      ...(kn > 0.55 ? { palmas: 'd', palmasK: sm((kn - 0.55) / 0.45) } : {}) } }, ['jesus']);
    _falam.push('jesus');
  } else if (t < 30.36) {
    // ——— 11 · 'dá vocês mesmos de comer",': Jesus e Pedro; em "vocês" a palma PARA CIMA estendida para ele (regras 58/75); Pedro trava ('choque') ———
    _cena = '11 voces'; _foco = ['jesus', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [(J[0] + LD.d1[0]) / 2, 1.1, (J[1] + LD.d1[1]) / 2]; camMove(t, 28.64, 30.36, pos(al, -25, 8.6, 0.4), pos(al, -23, 8.45, 0.4), al, al, 38);
    campo({ jesus: { e: 'serenoN', look: -0.55,   // [v110 rev2] ainda "bem calmo": o mesmo rosto sereno do 10 (nada de salto de expressão no corte)
      cabeca: -5, ...umBraco(reta(SOLTO_O, TU_JE, ease(t, 28.75, 29.15)), reta(NAO_J2, SOLTO_O, ease(t, 28.7, 29.1)), 1) },   // (a direita sai do "não" do 10 e desce; a esquerda se estende)
      d1: { e: t < 29.45 ? 'serenoN' : 'choque', look: 0.5, cabeca: 4 } }, ['jesus', 'd1']);
    _falam.push('jesus');
  } else if (t < 34.84) {
    // ——— 12 · 'e eles: "pera… só tem cinco pães e dois peixes".': André de perto com o CESTO no peito (as duas mãos nas pegas: regra 133): cinco PÃES e dois PEIXES ASSADOS,
    //      cada um separado; cada pão dá um pulinho em "cinco pães" e cada peixe em "dois peixes" (a conta NA palavra: regras 134/179) ———
    _cena = '12 cinco'; _foco = ['d4']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [LD.d4[0], 1.15, LD.d4[1]]; camMove(t, 30.36, 34.84, pos(al, -6, 3.5, 0.1), pos(al, -4, 3.35, 0.1), al, al, 34);
    const hop = (tp, i) => tp === 'p' ? (LUGAR5[i][1] < 20 ? 0.03 : -0.025) / PXK * pulso(t, 32.5 + i * 0.13, 0.2) : 0.01 / PXK * pulso(t, 33.36 + i * 0.24, 0.22);
    P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true });
    const arms = cesto5Em('d4', cestoC('d4'), L, hop); P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true, ...arms }); cesto5Em('d4', cestoC('d4'), L, hop);
    _cesto = { k: 'd4' }; _falam.push('d4');
    if (t >= 32.5 && t < 34.0) { _conta = [{ nome: 'pães', n: 5, objs: PAES5.map(a => a.m) }, { nome: 'peixes', n: 2, objs: PEIXES2.map(a => a.m) }]; _contaPal = true; }
    _obj = ['cesto com os pães e os peixes', [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]]; _objMin = 0.10;   // [v110 rev2] a medida da base (altObj: NDC / 2)
    _peixes = PEIXES2;
  } else if (t < 37.08) {
    // ——— 13 · 'ele só manda: "traz aqui pra mim",': câmera fixa; em "traz" a palma de Jesus CHAMA para si; André ANDA com o cesto no peito até o lado dele ———
    _cena = '13 traz'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tarde');
    const al = [0.8, 1.0, -4.1]; camAt(pos(al, 4, 8.4, 1.0), al, 38);
    const D0 = LD.d4, kd = clamp((t - 35.9) / 1.05), xd = [lerp(D0[0], D4P[0], kd), lerp(D0[1], D4P[1], kd)];
    const kc = ease(t, 35.85, 36.15) * (1 - ease(t, 36.55, 36.95));
    campo({ jesus: { e: fJ(t, 35.87, 37.04), look: 0.55, cabeca: 4, ...(kc > 0 ? { ...angMix(SOLTO_O, CHAMA_D(t), kc), ...(kc > 0.5 ? { concha: 'd' } : {}) } : {}) } }, ['jesus']);
    const pd = { e: t < 35.6 ? 'confuso' : 'alegre', look: -0.5, cabeca: -4, segura: true, ...(t > 35.9 && t < 36.95 ? passo(t, 6.2) : {}) };
    P_('d4', ...xd, pd); const arms = cesto5Em('d4', cestoC('d4'), L); P_('d4', ...xd, { ...pd, ...arms }); cesto5Em('d4', cestoC('d4'), L);
    _cesto = { k: 'd4' }; _falam.push('jesus');
  } else if (t < 39.00) {
    // ——— 14 · "faz todo mundo sentar na relva,": do lado do lago, ALTA (≥ 35°: regras 1/57): Jesus GRANDE na frente abre os braços BAIXOS, as palmas para baixo, com uma batida
    //      em "sentar", e o povo lá atrás SENTA sobre os calcanhares (cada um em 0,5 s, um depois do outro: regra 2), em três-quartos para ele ———
    _cena = '14 senta'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [0, 0.9, -2.3]; camAt(pos(al, 180, 4.6, 4.2), al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 4, cabecas: true };
    const kb = ease(t, 37.2, 37.6) * (1 - ease(t, 38.45, 38.9)), bat = 18 * pulso(t, 37.92, 0.45);
    const SENT = { ...SOLTO_O, ...ikBaixo(-1, 186, 676 + 0.4 * bat), ...ikBaixo(1, 414, 676 + 0.4 * bat) };   // [v110 rev3] as palmas para baixo, os braços QUASE RETOS (o cotovelo colado: nada de mão no quadril, regra 4)
    poe({ jesus: { e: fJ(t, 37.12, 38.96), look: 0, cabeca: 0, queixo: 0.15 * kb, ...reta(SOLTO_O, SENT, kb) } }, ['jesus', 'f2', 'f7', 'fc', 'f5']);
    _falam.push('jesus');
  } else if (t < 40.78) {
    // ——— 15 · "pega os pães e os peixes,": Jesus e André (câmera alta). André leva o cesto até o MEIO, segurando-o pela pega da direita; a mão direita de Jesus pega a pega
    //      da esquerda (as duas mãos no cesto na troca: regras 16/46/102) e o cesto PASSA para Jesus, BAIXO, os braços quase retos e os cotovelos colados ao corpo (regra 133; sem pedra nenhuma) ———
    _cena = '15 pega'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [J[0] + 0.55, 1.0, J[1]]; camMove(t, 39.0, 40.78, pos(al, 4, 4.7, 3.9), pos(al, 2, 4.6, 3.85), al, al, 40);
    campo({}, ['d1', 'd2', ...FIG_DOE.filter(k => k !== 'f3')]);
    const T0 = 39.5, kM = ease(t, 39.05, 39.45), kJ = ease(t, 39.65, 40.15);
    const pj = { e: 'alegre', look: 0.4, cabeca: 3, segura: true }, pd = { e: 'alegre', look: -0.45, cabeca: -4, segura: t < T0 + 0.15 };
    P_('jesus', ...J, pj); P_('d4', ...D4P, pd);
    const CD = cestoAt('d4', CESTO5, CESTO5_PEGA, MAO_BAIXO), CJ = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO), M = CD.clone().lerp(CJ, 0.6).add(V3(0, 0.05, 0));   // (no meio da troca o cesto sobe um pouco: a pega ao alcance das duas mãos)
    const C = t < 39.5 ? CD.clone().lerp(M, kM) : M.clone().lerp(CJ, kJ);
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    const pe = ptAdereco(CESTO5, ...CESTO5_PEGA[0]), pdir = ptAdereco(CESTO5, ...CESTO5_PEGA[1]);
    const s = kJ, gpJ = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], s), CESTO5_PEGA[0][1]);
    const T_PEGA = 39.1, kr = ease(t, T_PEGA, T_PEGA + 0.35), kl = ease(t, 39.95, 40.3); _acao.push({ k: 'jesus', tipo: 'pegar', desde: T_PEGA });
    const jR = maoC('jesus', 1, gpJ), jL = maoC('jesus', -1, pe);
    let jArms = { ...SOLTO_O, ...(kr < 1 ? angMix(SOLTO_O, { ...SOLTO_O, ...jR }, kr) : jR) };
    if (kl > 0) jArms = umBraco(jArms, angMix(SOLTO_O, { ...SOLTO_O, ...jL }, kl), -1);
    const gpD = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], kM), CESTO5_PEGA[0][1]);
    const dL = maoC('d4', -1, gpD), dR = maoC('d4', 1, pdir), krel = ease(t, 39.05, 39.35), klr = ease(t, T0 + 0.15, T0 + 0.5);
    let dArms = { ...SOLTO_O, ...dL, ...dR };
    if (krel > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dR }, SOLTO_O, krel), 1);
    if (klr > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dL }, SOLTO_O, klr), -1);
    P_('jesus', ...J, { ...pj, ...jArms }); P_('d4', ...D4P, { ...pd, ...dArms });
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    if (kr >= 1) segura('cesto', 'jesus', 1, gpJ, '#d8a860'); if (kl >= 1) segura('cesto', 'jesus', -1, pe, '#d8a860');
    if (klr <= 0) segura('cesto', 'd4', -1, gpD, '#d8a860'); if (krel <= 0) segura('cesto', 'd4', 1, pdir, '#d8a860');
    const dono = t < T0 ? 'd4' : 'jesus';
    _dar = { nome: 'cesto', obj: CESTO5.m, dono, destino: CJ, palavra: 40.15, desde: 39.05 };
    _cesto = null;   // (baixo: a regra do peito não se aplica)
  } else if (t < 43.10) {
    // ——— 16 · "olha pro céu, abençoa,": Jesus de perto, a câmera BAIXA no corredor (a água e o céu atrás dele), o cesto BAIXO nas duas mãos (braços retos, cotovelos colados:
    //      regra 133; sem pedra). Em "olha pro céu" ele ERGUE a CABEÇA (os traços sobem; as pupilas no centro: regra 71); em "abençoa" FECHA os olhos (o rosto
    //      erguido: a oração) com o cesto parado nas mãos, e a LUZ desce de fora do quadro ATRÁS dele, contra a água (Deus só como luz: regras 28/80/103/128); depois ele abre os olhos e baixa a cabeça ———
    _cena = '16 abencoa'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [J[0], 1.0, J[1]]; camMove(t, 40.78, 43.1, pos(al, 0, 4.9, 0.3), pos(al, 0, 4.75, 0.3), al, al, 34);
    const ke = ease(t, 40.82, 41.25) * (1 - ease(t, 42.75, 43.05));
    const MC = MAO_BAIXO;   // (o cesto fica PARADO embaixo: erguê-lo dobrava o cotovelo para fora)
    const pj = { e: t < 40.86 ? 'alegre' : t > 41.84 && t < 42.85 ? 'reverente' : 'serenoN', ergue: ke, queixo: -0.55 * ke, cabeca: -11 * ke, look: -0.5 * ke, segura: true };   // [v110 rev3 · 3] a CABEÇA se inclina para trás e para o lado (o queixo sobe), o rosto em 3/4 para o alto   // (em "abençoa" fecha os olhos, o rosto erguido para o céu: a oração)
    P_('jesus', ...J, pj); const arms = cesto5Em('jesus', null, L, undefined, MC); P_('jesus', ...J, { ...pj, ...arms }); cesto5Em('jesus', null, L, undefined, MC);
    _luzJ = ease(t, 41.85, 42.3) * (1 - ease(t, 42.55, 43.0));
  } else if (t < 44.25) {
    // ——— 17a · "parte e entrega": INSERT 2D DESENHADO (regras 127/177: nada de zoom do cartão). As mãos de Jesus, à frente do peito, PARTEM o pão (o miolo para a câmera,
    //      sem migalhas); em "entrega" as mãos em concha de André entram e a metade POUSA nelas NA palavra (regras 32/40/47) ———
    _cena = '17a parte'; _foco = []; _alt = 0; _insert = true;
    amb('tardeC');
    const al = [J[0], 1.0, J[1]]; camAt(pos(al, 0, 4.8, 0.3), al, 34);
    insertPao109(t); insertPoe();
    _obj = ['o pão partido', () => _ins2d ? _ins2d.objH / 1920 : 0]; _objMin = 0.10;
  } else if (t < 45.08) {
    // ——— 17b · "pros discípulos": [v110 rev4] os três discípulos com Jesus, numa linha; Jesus e André seguram cada um a sua METADE no PEITO (uma mão logo abaixo do queixo,
    //      a ≥ 3% da barba, o cotovelo junto do corpo: regras 4/133/197/199; a outra solta); Tiago e João de mãos vazias; o cesto no CHÃO ———
    _cena = '17b discipulos'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [(J[0] + D4P[0]) / 2, 0.95, J[1]]; camMove(t, 44.25, 45.08, pos(al, -1.5, 8.55, 1.3), pos(al, -1.5, 8.5, 1.3), al, al, 42);
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    const kv = ease(t, 44.88, 45.06);   // (em "irem" os discípulos já se viram para o povo)
    const PEITO_D = { ...BOCA_ESPERA }, PEITO_E = { ...SOLTO_O, ...ikRamo(-1, 300, 520, -1) };   // (a direita / a esquerda no peito)
    const QUAD = { ...SOLTO_O, ...ikBaixo(-1, 196, 648) };   // (só para o ?teste=maoQuadrilObjeto: a metade no QUADRIL com o cotovelo para fora, como na rev3)
    const qd = TESTE === 'maoQuadrilObjeto';
    // [v110 rev5 · regras 107/199] Jesus segura a metade BAIXA, o braço esquerdo reto e relaxado junto do corpo (longe do cabelo/barba compridos; queixo normal)
    const BAIXO_E = { ...SOLTO_O, ...ikBaixo(-1, 226, 690) }, mb = TESTE === 'maoBarbaQueixo';   // (?teste=maoBarbaQueixo: a pose da rev4, a mão no peito com o queixo −0,45)
    // [v110 rev6 · regra 140] a FRONTEIRA da V8b: ?teste=maoBarba285 põe a mão a ~2,85% da barba desenhada (precisa FALHAR) e ?teste=maoBarba320 a ~3,2% (controle: PASSA);
    //   window.__mbV (só depuração) varre a altura da mão
    const mbV = TESTE === 'maoBarba285' ? MB_V285 : TESTE === 'maoBarba320' ? MB_V320 : (typeof window.__mbV === 'number' ? window.__mbV : null);
    poe({ jesus: { e: 'alegre', look: 0.5, cabeca: 4, queixo: mb || mbV !== null ? -0.45 : 0, segura: true, ...(qd ? QUAD : mb ? PEITO_E : mbV !== null ? { ...SOLTO_O, ...ikRamo(-1, 300, mbV, -1) } : BAIXO_E) },

      d1: { e: 'alegre', look: lerp(0.4, -0.5, kv), cabeca: lerp(3, -4, kv) }, d3: { e: 'alegre', look: lerp(-0.3, 0.5, kv), cabeca: lerp(-3, 4, kv) } }, ['jesus', 'd1', 'd3'],
      k => ({ jesus: J, d1: [J[0] - 0.77, J[1] + 0.05], d3: [D4P[0] + 0.78, D4P[1] - 0.05] })[k]);   // (os quatro numa linha: ninguém atrás de ninguém)
    P_('d4', ...D4P, { e: 'alegre', look: lerp(-0.5, 0.55, kv), cabeca: lerp(-4, 4, kv), segura: true, ...PEITO_D });
    const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
    for (const [k, A, px, sd] of [['jesus', MEIA_J[0], 70, -1], ['d4', MEIA_J[1], 242, 1]]) { const P = frente(maoW(k, sd), 0.02);
      ancora(A, px, PAO_C[1], P.clone().addScaledVector(f, 0.05), L); segura('metade', k, sd, P, '#d89a4a'); }
    if (TESTE === 'entregaEscondida') _dar = { nome: 'metade', obj: MEIA_J[0].m, dono: 'jesus', recebe: 'd1', destino: maoW('jesus', -1), palavra: 44.6, desde: 44.3 };   // (a passagem 3D de mão em mão da rev3: a metade pequena entre as mãos)
    ancora(CESTO5, 150, 165, V3(J[0] + 0.32, 0.02, J[1] + 0.3), L, 'c'); cestoItens(L, () => 0, 3);
  } else if (t < 46.20) {
    // ——— 17c · "irem distribuindo.": [v110 rev4 · regras 32/121/127/177] INSERT 2D DESENHADO no peito de TIAGO (d1, de três-quartos, o manto azul dele): as mãos dele em
    //      CONCHA no PEITO; a mão esquerda de Jesus vem de CIMA com a metade (grande, o miolo para a câmera) e a POUSA nelas; a mão de Jesus abre DE LADO e sobe;
    //      depois Tiago se VIRA para ir distribuir (as mãos com o pão saem para a direita). Nada de mãos se encontrando no meio (aperto de mão) ———
    _cena = '17c passa'; _foco = []; _alt = 0; _insert = true;
    amb('tardeC');
    const al = [J[0], 1.0, J[1]]; camAt(pos(al, 0, 4.8, 0.3), al, 34);
    insertTiago(t); insertPoe();
    _obj = ['a metade do pão', () => _ins2d ? _ins2d.objH / 1920 : 0]; _objMin = 0.10;
  } else if (t < 48.52) {
    // ——— 18 · "e o mais doido é que todo mundo come": de cima e de PERTO (≥ 35°), o bloco da direita ajoelhado na relva come: cada um leva o pão à BOCA e ele aparece
    //      MORDIDO (como no 107: sem migalhas); a mulher da frente morde em "come" ———
    _cena = '18 come'; _foco = ['f8']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, 0.9]; camMove(t, 46.2, 48.52, pos(al, 1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 3, cabecas: true };
    const W = { f8: 48.16, f5: 46.75, fa: null };   // (a mulher e o menino da frente, de perto; a mulher de trás mais alta na tela: ninguém cobre ninguém)
    const p = {}; for (const k of Object.keys(W)) p[k] = W[k] === null ? noColo(k) : comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f5: [0.8, 0.9], f8: [1.6, 0.9], fa: [1.13, -0.75] })[k]);   // (a da frente nos lugares do campo; a de trás ENTRE eles)
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f8', palavra: 48.16 }];
  } else if (t < 49.86) {
    // ——— 19 · "e fica satisfeito,": de cima e de perto, a velha e o menino ajoelhados mordem o pão e SORRIEM, satisfeitos ———
    _cena = '19 satisfeito'; _foco = ['fc']; _alt = 0.25;
    amb('tardeC');
    const al = [(LF.fb[0] + LF.fc[0]) / 2, 0.4, LF.fb[1]]; camMove(t, 48.52, 49.86, pos(al, -1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    const W = { fb: 48.99, fc: 49.3 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, ['fb', 'fc'], k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9] })[k]);
    _comem = ['fb', 'fc'].filter(k => cards[k].m.visible); _come = [{ k: 'fb', palavra: 48.99 }];
  } else if (t < 53.28) {
    // ——— 20 · "e ainda juntam doze cestos cheios de sobra.": ao lado do campo, onze cestos CHEIOS (o monte de pedaços por cima da borda) no capim, e Pedro chega com o
    //      DÉCIMO SEGUNDO; em "doze cestos" os doze à vista, separados (regras 134/179); os discípulos de PERTO atrás deles, maravilhados ———
    _cena = '20 doze'; _foco = ['d3', 'd4', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [GX, 0.7, GZ - 0.15]; camMove(t, 49.86, 53.28, pos(al, 2, 4.9, 3.8), pos(al, 0, 4.8, 3.75), al, al, 40);
    const D1 = [GX + 0.75, GZ - 1.6], kd = clamp((t - 49.9) / 0.9), xd = [D1[0], lerp(GZ - 2.4, D1[1], kd)];   // Pedro vem da praia (de trás) com o 12º
    poe({ d3: { e: 'choque', look: 0.3, cabeca: 3 }, d4: { e: 'choque', look: 0.2, cabeca: 2 } }, ['d3', 'd4'], k => ({ d3: [GX - 0.75, GZ - 1.6], d4: [GX, GZ - 1.6] })[k]);
    const pd = { e: 'alegre', look: -0.4, cabeca: -4, segura: true, ...(kd > 0 && kd < 1 ? passo(t, 6.2) : {}) };
    cestosChao(11, L);
    P_('d1', ...xd, pd);
    const P12 = [[62, 92], [238, 92]], M12 = MAO_BAIXO;   // o 12º cesto BAIXO, os braços quase retos
    const C12 = () => { const Pa = poseCartao('d1', ...M12[0]), Pb = poseCartao('d1', ...M12[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion); return frente(Pa.clone().lerp(Pb, 0.5), 0.05).addScaledVector(up, (P12[0][1] - 100) * 0.0016); };
    P_('d1', ...xd, { ...pd, ...SOLTO_O, ...ikG(-1, ...M12[0]), ...ikG(1, ...M12[1]) });
    poeAdereco(CESTOS12[11], C12(), L, 'c'); segura('cesto', 'd1', -1, poseCartao('d1', ...M12[0]), '#d8a860'); segura('cesto', 'd1', 1, poseCartao('d1', ...M12[1]), '#d8a860');
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    if (t >= 50.6 && t < 52.1) { _conta = [{ nome: 'cestos', n: 12, objs: CESTOS12.map(a => a.m) }]; _contaPal = true; }
  } else if (t < 55.65) {
    // ——— 21a · "tipo assim… são uns cinco mil": o plano ABERTO (sem verbo de ação): de cima, do lado de fora, a multidão INTEIRA sentada na relva em grupos, cada um com
    //      o seu pão; Jesus e os discípulos lá no fundo, junto do lago (regras 113/156) ———
    _cena = '21a cinco mil'; _foco = []; _alt = 0;
    amb('tarde');
    const al = [0, 0.3, 0.2]; camMove(t, 53.28, 55.65, pos(al, 0, 10.4, 8.6), pos(al, 0, 10.1, 8.4), al, al, 50);   // [v110 rev3] mais aberta: cabem mais fileiras
    _grupo = { nome: 'homens', ks: HOMENS, n: 4, cabecas: true };
    const p = {}; for (const k of [...FIGS, 'doente']) p[k] = noColo(k);
    poe({ ...p, jesus: { e: 'serenoN' }, d1: { e: 'alegre' }, d2: { e: 'serenoN' }, d4: { e: 'choque' } }, inteiros(['jesus', 'd1', 'd2', 'd4', ...ABERTO, 'g1', 'g2', 'g3', 'g5', 'g6'], POSA), POSA);   // [v110 rev3] QUATRO fileiras (a 4ª entre a 3ª e a 5ª) para "cinco mil"   // (João e o curado ficariam atrás de alguém: entram no 23/24)
    _comem = [...FIGS, 'doente'].filter(k => cards[k].m.visible);
  } else if (t < 56.84) {
    // ——— 21b · "homens comendo,": de cima e de perto, três HOMENS ajoelhados comem (a mordida em "comendo") ———
    _cena = '21b comendo'; _foco = ['f7', 'f9']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, -1.75]; camMove(t, 55.65, 56.84, pos(al, 180, 3.8, 3.6), pos(al, 180, 3.85, 3.65), al, al, 40);
    _grupo = { nome: 'homens', ks: HOMENS, n: 3, cabecas: true };
    const W = { f7: 56.12, f9: 48.99, f6: 48.99 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f7: [0.75, -1.9], f9: [1.65, -1.9], f6: [1.2, -0.3] })[k]);   // (os da frente nos lugares do campo; o velho ENTRE eles, atrás)
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f7', palavra: 56.12 }];
  } else if (t < 58.74) {
    // ——— 22 · "fora mulheres e crianças,": de cima e de perto, as MULHERES e as CRIANÇAS ajoelhadas, cada uma com o pão, sorriem ———
    _cena = '22 mulheres'; _foco = ['fc']; _alt = 0.25;
    amb('tarde');
    const al = [-1.2, 0.4, 0.9]; camMove(t, 56.84, 58.74, pos(al, 10, 3.6, 3.3), pos(al, 10, 3.65, 3.35), al, al, 40);
    _grupo = { nome: 'mulheres e crianças', ks: MULHERES_CRI, n: 3, cabecas: true };
    const W = { fb: null, fc: null, f4: null };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k] ?? 48.99);
    poe(p, Object.keys(W), k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9], f4: [-1.52, -0.4] })[k]);   // (a de trás ENTRE as duas)
    _comem = Object.keys(W).filter(k => cards[k].m.visible);
  } else if (t < 60.84) {
    // ——— 23 · "e fica aquele silêncio interno de": Pedro e João, junto dos cestos, olham as sobras em SILÊNCIO, maravilhados (a boca fechada, sem sorriso aberto) ———
    _cena = '23 silencio'; _foco = ['d1', 'd3']; _alt = 0.25;
    amb('tardeC');
    const al = [GX + 0.1, 0.7, GZ - 0.6]; camMove(t, 58.74, 60.84, pos(al, -8, 6.4, 3.4), pos(al, -6, 6.25, 3.35), al, al, 40);   // [v110 rev2] mais longe e mais alta: a fileira da frente dos cestos inteira
    cestosChao(12, L);
    poe({ d1: { e: 'serenoN', look: -0.3, cabeca: -3, queixo: 0.3 }, d3: { e: 'serenoN', look: 0.3, cabeca: 3, queixo: 0.3 } }, ['d1', 'd3'], k => ({ d1: [GX + 0.65, GZ - 1.55], d3: [GX - 0.5, GZ - 1.7] })[k]);
  } else {
    // ——— 24 · '"como isso acabou de acontecer?".': o plano FINAL com TODOS (regra 156): do lado do lago, de cima, Jesus na frente, sereno; os quatro discípulos ao lado
    //      dele; o DOENTE curado ajoelhado com o pão; o povo sentado com o pão nas fileiras atrás; a câmera se AFASTA devagar ———
    _cena = '24 final'; _foco = ['jesus']; _alt = 0.12;   // (o plano final é ABERTO, com todos: Jesus a ~12% da altura; a frase não tem verbo de ação)
    amb('tarde');
    const al = [0.42, 0.5, -1.8]; camMove(t, 60.84, DUR, pos(al, 180, 9.6, 7.8), pos(al, 180, 9.8, 8.0), al, al, 50);
    _grupo = { nome: 'povo', ks: FIGS, n: 6, cabecas: true };
    const p = {}; for (const k of [...FIGS, 'doente']) p[k] = noColo(k);
    // [v110 rev3 · 2 · regra 156] TODOS os vistos nos closes: as fileiras 1 e 3 nos lugares; os da fileira 2 (f3, f4, fa, f6) sentam na fileira de TRÁS (z 3,7),
    //   nas vagas do meio (a fileira 2 entre a 1 e a 3 encostaria as mãos nas cabeças); sem filtro de quem cabe: a câmera abre até todos caberem
    const FIN = { f3: [-1.8, 3.7], f4: [-2.85, 3.7], fa: [0.75, 3.7], f6: [1.8, 3.7], gc: [2.85, 3.7] }, PF = k => FIN[k] || (FIGS.includes(k) ? [POS[k][0] * 1.2, POS[k][1]] : POS[k]);
    poe(p, [...FIGS.filter(k => [-1.9, 0.9].includes(LF[k][1])), ...Object.keys(FIN)], PF);
    const ZF = -4.4, PD = { jesus: [J[0], ZF], d1: [-0.8, ZF], d4: [0.8, ZF], d3: [1.6, ZF], d2: [2.4, ZF], doente: [-1.7, ZF] };   // (uma linha só, um passo à frente do povo: ninguém atrás de ninguém)   // (uma linha só na frente do povo: ninguém atrás de ninguém)
    poe({ jesus: { e: 'serenoN', look: 0, cabeca: 0 }, d1: { e: 'serenoN', look: 0.3, cabeca: 3 }, d4: { e: 'alegre', look: -0.3, cabeca: -3 }, d2: { e: 'alegre', look: 0.4, cabeca: 3 },
      d3: { e: 'serenoN', look: -0.4, cabeca: -3 }, doente: { ...p.doente, look: -0.55, cabeca: -5 } }, Object.keys(PD), k => PD[k]);
    _comem = [...FIGS, 'doente'].filter(k => cards[k].m.visible);
  }
  if (TESTE) testeQuebra(TESTE, t);
  // [regra 198] todo efeito PRESO a um cartão vem DEPOIS do P_ (com a posição DESTE quadro): a coluna da bênção atrás de Jesus, a luz da cura atrás do doente e as faíscas da mão
  if (_luzJ !== null && _luzJ > 0.001 && cards.jesus.m.visible) colunaJ('jesus', _luzJ);
  if (_cura && _cura.o > 0.001) luzCura(_cura.k, _cura.o);
  if (_faisca) faiscasCura(t);
  if (MOLDURA.visible) moldura(true);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

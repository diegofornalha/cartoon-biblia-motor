// ═════════ [120] LUGARES NOVOS (longe dos herdados: um chão nunca invade o outro) ═════════
// o TEMPLO de Siló por dentro (x = TPX): chão de lajes, paredes de pedra altas com o TETO (nada de céu: regra 89), o VÉU listrado ao fundo, a ARCA sobre o estrado
//   COBERTA pelo pano azul (Nm 4,6: sem querubins à vista, só as varas douradas saindo dos lados), a LÂMPADA de Deus (um candeeiro alto de bronze com UMA chama: nada
//   de chamas em fila, regra 35) e o catre de Samuel diante da arca. O canto de ELI é o QUARTO de 105/110 (x = TX, aprovado: o catre, o tapete, o reboco), à noite.
// a ENTRADA do templo (x = EN): a parede da frente vista de DENTRO, com o vão da porta e a FOLHA que Samuel abre de manhã (a mecânica de 080-reis19: a argola, o arco fora
//   do raio da folha, regras 16/24/164), e o pátio claro lá fora pelo vão (o único céu: regra 89).
const TPX = 2600, EN = TPX + 40;
const ARCA = V3(TPX, 0, -3.1);                 // o centro da arca no chão (sobre o estrado)
const LAMP_D = V3(TPX - 2.9, 0, -2.5);        // o pé do candeeiro (a chama em LAMP_D.y + 1.52)
const CAMA_S = V3(TPX - 1.3, 0, -0.6);        // o catre de Samuel (a borda de baixo do desenho no chão), diante da arca, à direita
const CAMA_E = V3(TX, 0, -0.6);               // o catre de Eli = o do quarto de 105/110 (CAMA_P)
const lajeTx = textura('#9a8a72', g => { g.strokeStyle = 'rgba(60,44,30,.55)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = ((i + (j % 2) * 0.5) * 128) % 512; g.beginPath(); g.moveTo(x, j * 128); g.lineTo(x, j * 128 + 128); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,214,186' : '70,56,40'},${.06 + rnd(i * 3) * .10})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 20, 4 + rnd(i + 1) * 10, 0, 0, 7); g.fill(); } }, 3);
const pedraTxT = textura('#b8a080', g => { g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 4; for (let j = 0; j < 8; j++) { g.beginPath(); g.moveTo(0, j * 64); g.lineTo(512, j * 64); g.stroke();
  for (let i = 0; i < 4; i++) { const x = (i * 128 + (j % 2) * 64) % 512; g.beginPath(); g.moveTo(x, j * 64); g.lineTo(x, j * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,236,210' : '110,84,60'},${.05 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 5) * 512, rnd(i * 11) * 512, 8 + rnd(i) * 24, 5 + rnd(i + 1) * 12, 0, 0, 7); g.fill(); } }, 2);
const ARCA_G = new THREE.Group(), LAMP_G = new THREE.Group(); scene.add(ARCA_G); scene.add(LAMP_G);
{ add(scene, new THREE.Mesh(box(14, 0.06, 14), toon('#ffffff', { map: lajeTx })), TPX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(14, 5.0, 0.3), toon('#ffffff', { map: pedraTxT })), TPX, 2.5, -4.4, 0.04);   // a parede do fundo
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 5.0, 14), toon('#ffffff', { map: pedraTxT })), TPX + s * 5.0, 2.5, 0, 0.04);
  add(scene, new THREE.Mesh(box(14, 0.3, 14), toon('#5a4430')), TPX, 5.1, 0, 0.03);   // o teto
  // o VÉU ao fundo: faixas largas azul, púrpura e carmesim (Ex 26,31), sem desenho nenhum; pregas verticais suaves
  const veu = textura('#3a4a8a', g => { const cs = ['#2a3cb0', '#7a2a66', '#9a3030', '#2a3cb0', '#7a2a66', '#9a3030']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 86, 512, 86); });
    for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(i * 57 + 20, 0, 14, 512); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(i * 57 + 36, 0, 10, 512); } }, 1);
  add(scene, new THREE.Mesh(box(3.6, 3.6, 0.06), toon('#ffffff', { map: veu })), TPX, 1.8, -4.2, 0.02);
  // o ESTRADO de pedra e a ARCA coberta pelo pano AZUL (Nm 4,6); as duas varas douradas saem pelos lados (o resto do ouro fica coberto)
  add(scene, new THREE.Mesh(box(2.2, 0.2, 1.5), toon('#a89478')), ARCA.x, 0.1, ARCA.z, 0.02);
  add(ARCA_G, new THREE.Mesh(box(1.16, 0.6, 0.68), toon('#d8b04a')), ARCA.x, 0.5, ARCA.z, 0.02);   // a caixa (sob o pano)
  const pano = textura('#2f4f9a', g => { g.strokeStyle = 'rgba(10,20,60,.25)'; g.lineWidth = 10; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(40 + i * 72, 0); g.quadraticCurveTo(60 + i * 72, 256, 36 + i * 72, 512); g.stroke(); } }, 1);
  add(ARCA_G, new THREE.Mesh(box(1.34, 0.5, 0.84), toon('#ffffff', { map: pano })), ARCA.x, 0.62, ARCA.z, 0.025);   // o pano azul por cima, caindo pelos lados
  add(ARCA_G, new THREE.Mesh(box(1.38, 0.06, 0.88), toon('#e8c860')), ARCA.x, 0.39, ARCA.z, 0.01);   // a barra (franja dourada) do pano
  for (const dz of [-0.22, 0.22]) { const v = add(ARCA_G, new THREE.Mesh(cil(0.03, 0.03, 2.1, 10), toon('#e0b84a')), ARCA.x, 0.36, ARCA.z + dz, 0.01); v.rotation.z = Math.PI / 2; }
  // a LÂMPADA DE DEUS: o pé largo, a haste de bronze e a taça de óleo com UMA chama (a luz prática QUENTE: regra 87)
  add(LAMP_G, new THREE.Mesh(cil(0.18, 0.24, 0.1, 16), toon('#b8862e')), LAMP_D.x, 0.05, LAMP_D.z, 0.012);
  add(LAMP_G, new THREE.Mesh(cil(0.035, 0.045, 1.3, 12), toon('#c8962e')), LAMP_D.x, 0.75, LAMP_D.z, 0.012);
  add(LAMP_G, new THREE.Mesh(cil(0.17, 0.07, 0.12, 16), toon('#d8a840')), LAMP_D.x, 1.43, LAMP_D.z, 0.012);
  add(LAMP_G, new THREE.Mesh(cil(0.13, 0.13, 0.025, 16), toon('#5a3a1a')), LAMP_D.x, 1.49, LAMP_D.z, 0); }
// a chama da lâmpada (cone laranja que tremula; 'fraca' = quase apagando) e o brilho quente em volta (pool 'q')
const CHAMA_D = add(LAMP_G, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 14), new THREE.MeshBasicMaterial({ color: '#ffb33a', fog: false })), LAMP_D.x, 1.58, LAMP_D.z, 0);
const CHAMA_DI = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 12), new THREE.MeshBasicMaterial({ color: '#fff1b0', fog: false })), LAMP_D.x, 1.55, LAMP_D.z + 0.01, 0);
const LUZ_LAMP = new THREE.PointLight('#ffb060', 0, 9, 1.3); LUZ_LAMP.position.set(LAMP_D.x + 0.2, 1.7, LAMP_D.z + 0.5); scene.add(LUZ_LAMP);
function lampadaDeus(t, k = 1, fraca = 0) { const f = (1 - 0.45 * fraca) * (1 + 0.06 * Math.sin(t * 11) + 0.04 * Math.sin(t * 17.3)), s = Math.max(0.05, k * f);
  CHAMA_D.visible = CHAMA_DI.visible = k > 0.02; CHAMA_D.scale.set(s, s, s); CHAMA_DI.scale.set(s, s, s); CHAMA_D.position.y = 1.5 + 0.08 * s; CHAMA_DI.position.y = 1.5 + 0.045 * s;
  LUZ_LAMP.intensity = 2.2 * k * (1 - 0.35 * fraca);
  if (k > 0.02) { glowT('q', LAMP_D.x, 1.6, LAMP_D.z + 0.02, 0.55 * s, 0.75 * k); glowT('q', LAMP_D.x, 1.55, LAMP_D.z, 1.5 * s, 0.22 * k); } }
// o candeeiro de barro do quarto de Eli (no nicho da parede do fundo, longe das cabeças: regras 13/109)
const NICHO_E = V3(TX - 2.6, 1.55, -2.86);
{ add(scene, new THREE.Mesh(box(0.7, 0.5, 0.12), toon('#c8a478')), NICHO_E.x, NICHO_E.y - 0.18, -2.88, 0.02);
  add(scene, new THREE.Mesh(elipG(0.12, 0.05, 0.07), toon('#b8743a')), NICHO_E.x, NICHO_E.y - 0.02, -2.8, 0.012); }
const CHAMA_E = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false })), NICHO_E.x + 0.1, NICHO_E.y + 0.08, -2.8, 0);
const LUZ_NICHO = new THREE.PointLight('#ffb060', 0, 7, 1.3); LUZ_NICHO.position.set(NICHO_E.x + 0.3, 1.7, -2.3); scene.add(LUZ_NICHO);
function candeeiroEli(t, k = 1) { CHAMA_E.visible = k > 0.02; LUZ_NICHO.intensity = 0;   // [revisão 1] sem a luz pontual: no toon ela pintava um DISCO laranja de borda dura na parede
  if (k > 0.02) { const s = 1 + 0.07 * Math.sin(t * 12);
  glowT('q', NICHO_E.x + 0.1, NICHO_E.y + 0.08, -2.74, 0.4 * s, 0.75 * k); } }   // [revisão 1] sem o halo largo (1,2 m): sem o candeeiro no quadro ele lia como DISCO solto
// ——— a ENTRADA (EN): o chão de lajes do templo, a parede da FRENTE vista de dentro (z = ZE; o lado de dentro é z > ZE), o vão da porta com a FOLHA de tábuas
//     (dobradiça à DIREITA do vão; abre para DENTRO, para o lado da câmera: φ > 0) e, lá fora, o pátio e o céu da manhã ———
const ZE = -2.0, VAO_E = { x: EN - 0.2, w: 1.3, h: 2.3 }, PWE = 1.26, HINGE_E = V3(VAO_E.x + VAO_E.w / 2, 0, ZE + 0.08);
{ add(scene, new THREE.Mesh(box(12, 0.06, 10), toon('#ffffff', { map: lajeTx })), EN, 0, 3.0, 0);
  const L0 = VAO_E.x - VAO_E.w / 2, R0 = VAO_E.x + VAO_E.w / 2;
  add(scene, new THREE.Mesh(box(L0 - (EN - 6), 4.6, 0.3), toon('#ffffff', { map: pedraTxT })), (L0 + EN - 6) / 2, 2.3, ZE - 0.15, 0);   // (sem contorno: as emendas das 3 peças viravam "fios" verticais acima da verga)
  add(scene, new THREE.Mesh(box(EN + 6 - R0, 4.6, 0.3), toon('#ffffff', { map: pedraTxT })), (R0 + EN + 6) / 2, 2.3, ZE - 0.15, 0);   // (sem contorno: as emendas das 3 peças viravam "fios" verticais acima da verga)
  add(scene, new THREE.Mesh(box(VAO_E.w, 4.6 - VAO_E.h, 0.3), toon('#ffffff', { map: pedraTxT })), VAO_E.x, VAO_E.h + (4.6 - VAO_E.h) / 2, ZE - 0.15, 0);   // (sem contorno: as emendas das 3 peças viravam "fios" verticais acima da verga)
  add(scene, new THREE.Mesh(box(VAO_E.w + 0.5, 0.22, 0.4), toon('#7a5434')), VAO_E.x, VAO_E.h + 0.11, ZE + 0.02, 0.02);   // a verga de madeira
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.14, VAO_E.h, 0.36), toon('#7a5434')), VAO_E.x + s * (VAO_E.w / 2 + 0.07), VAO_E.h / 2, ZE + 0.02, 0.02);   // os montantes
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.6, 10), toon('#ffffff', { map: pedraTxT })), EN + s * 6, 2.3, 3.0, 0.04);
  add(scene, new THREE.Mesh(box(12, 0.3, 10), toon('#5a4430')), EN, 4.75, 3.0, 0.03);   // o teto
  // lá fora: o pátio de terra clara, os morros e o céu da manhã (só pelo vão)
  add(scene, new THREE.Mesh(box(40, 0.05, 30), toon('#ffffff', { map: terraTx('#d8bc88', 10) })), EN, 0, ZE - 15.2, 0);
  morros(EN, ZE - 60, 5, 120); }
const ARG_Y = 0.76, ARG_X = 0.07;   // [revisão 2] a altura da argola (no peito do menino com o braço esticado)
const FOLHA_E = new THREE.Group(); scene.add(FOLHA_E); FOLHA_E.position.copy(HINGE_E);
{ const mad = toon('#9a6234'), mad2 = toon('#7a4a24');
  add(FOLHA_E, new THREE.Mesh(box(PWE, VAO_E.h - 0.04, 0.08), mad), -PWE / 2, (VAO_E.h - 0.04) / 2, 0, 0.025);
  for (const x of [-0.95, -0.6, -0.28]) add(FOLHA_E, new THREE.Mesh(box(0.035, VAO_E.h - 0.14, 0.02), mad2), x, VAO_E.h / 2, 0.05, 0);
  for (const y of [0.45, 1.85]) add(FOLHA_E, new THREE.Mesh(box(PWE - 0.08, 0.14, 0.03), mad2), -PWE / 2, y, 0.055, 0.008);
  add(FOLHA_E, new THREE.Mesh(new THREE.CircleGeometry(0.13, 20), toon('#3a2a1a')), -PWE + ARG_X, ARG_Y, 0.07, 0);   // [revisão 2] o espelho escuro atrás da argola (o contraste com a madeira)
  add(FOLHA_E, new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.026, 8, 20), toon('#e8b840')), -PWE + ARG_X, ARG_Y, 0.095, 0); }   // [revisão 2] a ARGOLA GRANDE e DOURADA perto da borda LIVRE (a mecânica de 080: o braço esticado até ela, FORA do contorno do corpo)   // [revisão 1] a ARGOLA no MEIO da folha (o menino fica na frente dela e recua com a folha: a borda livre longe da cabeça dele)
const ARGOLA_E = V3(-PWE + ARG_X, ARG_Y - 0.06, 0.11);
// a folha aberta φ rad (0 = fechada; > 0 = aberta para DENTRO, para o lado da câmera); devolve a argola no mundo
// [120 · regra 68] o batente da entrada e a FOLHA (a caixa dela, conforme abre) entram no CENÁRIO FATIADO da AUDIT (BATENTES): nunca cortados pela borda do quadro
const BAT_E = [VAO_E.x, ZE, VAO_E.w + 0.24, VAO_E.h + 0.14, 0.3], FOLHA_BOX = [HINGE_E.x - PWE / 2, HINGE_E.z, PWE, VAO_E.h, 0.08]; BATENTES.push(BAT_E, FOLHA_BOX);
function poeFolhaE(phi) { FOLHA_E.rotation.set(0, phi, 0); FOLHA_E.updateMatrixWorld(true);
  const ex = HINGE_E.x - PWE * Math.cos(phi), ez = HINGE_E.z + PWE * Math.sin(phi); FOLHA_BOX[0] = (HINGE_E.x + ex) / 2; FOLHA_BOX[1] = (HINGE_E.z + ez) / 2; FOLHA_BOX[2] = Math.abs(ex - HINGE_E.x) + 0.08; FOLHA_BOX[4] = Math.abs(ez - HINGE_E.z) + 0.08;
  return ARGOLA_E.clone().applyMatrix4(FOLHA_E.matrixWorld); }
const polarE = (r, b) => V3(HINGE_E.x - r * Math.cos(b), 0, HINGE_E.z + r * Math.sin(b));   // ponto no chão a r m da dobradiça, no ângulo b (0 = ao longo da parede, para a esquerda)
// a LUZ DA MANHÃ que entra pelo vão aberto: uma faixa clara no chão (cresce com a abertura) — luz prática, QUENTE e larga, no chão (não é a luz de Deus)
const FAIXA_M = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,236,190,.9)'); gr.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 3.2), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.position.set(VAO_E.x, 0.04, ZE + 1.6); m.visible = false; scene.add(m); return m; })();
// ——— a VOZ (Deus só como LUZ, regras 20/28/41/50/87/103): uma COLUNA branco-azulada (o pool 'e', distinta da chama quente da lâmpada: regra 87) que desce de FORA
//     do quadro até um ponto do chão (a mesma forma do feixe de 105/110/108, aprovado: peças ALONGADAS, nunca um disco), com a POÇA fria no chão (regra 103).
//     Primeiro ela pousa sobre a ARCA, longe; em "a voz vem mais perto" ela DESLIZA até o lado do catre. No juízo ela só ESMAECE (nada de clarão nem catástrofe) ———
const mkPocaFria = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(214,232,255,1)'); gr.addColorStop(0.6, 'rgba(200,222,255,.7)'); gr.addColorStop(1, 'rgba(200,222,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.scale.set(1.2, 0.8, 1); m.visible = false; scene.add(m); return m; };
const POCA_V = mkPocaFria();
const VOZ_ALTO = 4.5, VOZ_LARG = 1.1;
let _voz = null;
function vozEm(P, o, kd, larg = VOZ_LARG, yPoca = 0.045) { if (o <= 0.01 || kd <= 0.001) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * VOZ_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('e', Q.x, Q.y, Q.z, 1.05 * larg, 0.34 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('e', M.x, M.y, M.z, 0.5 * larg, 0.36 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  const kp = clamp((kd - 0.75) / 0.25); POCA_V.position.set(P.x, yPoca, P.z); POCA_V.visible = kp * o > 0.01; POCA_V.material.opacity = 0.7 * kp * o;
  _voz = { ms, P: P.clone(), U0, kd, o, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [108] o halo ATRÁS do peito de quem recebe a luz (luzAtras de 108, aprovado na 6ª rodada: copiado sem mudar)
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; }
// [120] estado das regras próprias (zerado a cada quadro no render)
let _semSombra = {}, _vozSt = null, _juizo = null, _portaE = null, _levantaS = null, _chamadas = null, _luzDeus = false, _catreVazio = false, _cresce = null, _cl = null, _catreMin = 0, _olharDes = null;   // [revisão 2] _olharDes: { alvo, ks } — a PUPILA DESENHADA de cada k aponta para o alvo (medida no canvas)
//   // [revisão 1] _cl: quem tem a luz atrás (contraste medido); _catreMin: o tamanho mínimo de quem está no catre

// ═════════ [126] LUGARES NOVOS (longe dos herdados: um chão nunca invade o outro). Todos copiados de cenários JÁ APROVADOS (regra 191), sem mudar o desenho ═════════
//   SALÃO do palácio x = PAL (o salão do trono de 100-ester + a mesa do banquete de 088/100) · CELA x = CEL (a prisão de 084-jose-farao + as correntes de 037)
//   · CORREDOR da prisão x = CRD (as paredes de blocos e a grade de 084) · TÚMULO x = TUM (de 092-rico-lazaro, com as flores do luto de 025-lazaro)
const PAL = 4200, CEL = 4600, CRD = 4700, TUM = 5000;
// as ARESTAS verticais dos INTERIORES (x, z, largura, altura, fundo) — a R1 herdada só confere as casas ao ar livre (_fora): a [126] confere estas DENTRO (regra 109)
const ARESTAS_IN = [];
// [126 · rodada 2 · regra 68] as PEÇAS que não podem ser FATIADAS pela borda do quadro (grade, janela, coluna, lamparina): [x, z, largura, topo, fundo, base, nome] — ou inteiras
//   dentro ou inteiras fora (a AUDIT P11 confere; a CENÁRIO FATIADO herdada só conhece as portas da casa de 115)
const FATIAS = [];
// [126 · rodada 2] a COMIDA da mesa (pães, fruteiras com as frutas, jarros): nada de prato/travessa/fruteira à vista de 40 s a 64 s (o pedido: "num prato"; a AUDIT P1b)
const COMIDA = [];
// [rodada 3] as peças da MESA (tampo, toalha, base): somem nos closes em que só uma tira dela entraria pela borda (09, 19, 25, 27: fora do quadro, regra 68)
const MESA_PECAS = [];
// as COLUNAS do salão entram no CENARIO com o eixo (a AUDIT herdada acusa fuste atrás de uma cabeça: regras 109/120) e são FIXAS (arquitetura: nunca somem do plano)
function colunaPal(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const G = grupoCen('coluna', [[V3(x, 0, z), V3(x, h, z), r * 1.4]]); CENARIO[CENARIO.length - 1].fixo = true; const m = toon(cor);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02); return G; }
// ——— o SALÃO do palácio (de 100-ester: piso de lajes, parede do fundo de pedra clara, cortinas roxas com a barra dourada, o TRONO de ouro no estrado à direita, a GRANDE
//     PORTA à esquerda e as colunas) + a MESA do banquete (de 088/100: toalha com a barra roxa e dourada, pães, frutas, os jarros; a travessa com tampa de 100 NÃO entra:
//     nada de "prato coberto" nesta história) e as lamparinas na parede ———
const TRONO = V3(PAL + 3.5, 0, -2.75), PORTA_S = V3(PAL - 6.0, 0, -4.38);
const MESA_B = { x: PAL - 0.9, z: -2.75, w: 3.0, h: 0.8, d: 0.85 };
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), PAL, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  add(scene, new THREE.Mesh(box(26, 6.2, 0.4), pedra), PAL, 3.1, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), PAL + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), PAL, 6.25, 0, 0.03);   // o teto (nada de céu dentro do salão: regra 89)
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(20,10,50,.28)' : 'rgba(255,255,255,.08)'; g.fillRect(i * 57, 0, 30, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 470, 512, 42); }, 1);
  for (const [x, w] of [[PAL, 23.6]])   // [rodada 2] UMA cortina CONTÍNUA de parede a parede (PAL−11,8 a PAL+11,8): nenhuma quina nem faixa de cortina em quadro algum (regras 68/109)
    { add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 3.4, -4.36, 0.02); ARESTAS_IN.push([x, -4.36, w, 5.6, 0.06]); }
    // [rodada 2] a GRANDE PORTA do salão SAIU (o batente dourado fatiado na borda esquerda dos closes de Herodias: regra 68)
  add(scene, new THREE.Mesh(box(2.6, 0.2, 2.0), toon('#c8a878')), TRONO.x, 0.1, TRONO.z - 0.2, 0.02);
  const ouro = toon('#e0b040');
  add(scene, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), TRONO.x, 0.45, TRONO.z - 0.3, 0.02);
  add(scene, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), TRONO.x, 0.75, TRONO.z - 0.28, 0.012);
  add(scene, new THREE.Mesh(box(1.05, 1.15, 0.14), ouro), TRONO.x, 1.15, TRONO.z - 0.62, 0.02); ARESTAS_IN.push([TRONO.x, TRONO.z - 0.62, 1.05, 1.72, 0.14]);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), TRONO.x + s * 0.52, 0.86, TRONO.z - 0.3, 0.012);
  colunaPal(PAL - 6.4, -3.95); colunaPal(PAL + 9.4, -3.95); for (const x of [PAL - 6.4, PAL + 9.4]) FATIAS.push([x, -3.95, 0.9, 5.6, 0.9, 0, 'coluna']);
  // a MESA do banquete (de 088/100, sem a travessa coberta): os convidados ficam EM PÉ ATRÁS do tampo (regra 9: o tampo entre a câmera e eles)
  const M = MESA_B, mm = toon('#8a5a30'); FATIAS.push([M.x, M.z, M.w + 0.04, M.h, M.d + 0.04, 0, 'mesa', 'faixa']);   // [rodada 3] a MESA também: nunca uma TIRA dela entrando pela borda (o 09)
  MESA_PECAS.push(add(scene, new THREE.Mesh(box(M.w, 0.07, M.d), mm), M.x, M.h - 0.035, M.z, 0.015));
  MESA_PECAS.push(add(scene, new THREE.Mesh(box(M.w + 0.04, 0.52, M.d + 0.04), toon('#ffffff', { map: textura('#f4ecd8', g => { g.fillStyle = '#5a3a8a'; g.fillRect(0, 440, 512, 30); g.fillStyle = '#e8b830'; g.fillRect(0, 474, 512, 12); }, 1) })), M.x, M.h - 0.3, M.z, 0.015));
  MESA_PECAS.push(add(scene, new THREE.Mesh(box(M.w - 0.1, 0.27, M.d - 0.1), toon('#6a4428')), M.x, 0.14, M.z, 0));
  const paoMat = toon('#c8823a'), corte = toon('#f2d898');
  for (let i = 0; i < 4; i++) { const p = add(scene, new THREE.Mesh(elipG(0.14, 0.06, 0.1), paoMat), M.x - 1.15 + i * 0.75, M.h + 0.05, M.z + 0.18, 0.01); COMIDA.push(p);
    for (let c = -1; c <= 1; c++) add(p, new THREE.Mesh(box(0.012, 0.02, 0.12), corte), c * 0.06, 0.055, 0, 0).rotation.y = 0.5; }
  for (let i = 0; i < 3; i++) { const x = M.x - 0.8 + i * 0.9; COMIDA.push(add(scene, new THREE.Mesh(cil(0.18, 0.12, 0.07, 16), toon('#d8a640')), x, M.h + 0.04, M.z - 0.12, 0.012));
    for (let f = 0; f < 5; f++) COMIDA.push(add(scene, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a'][f])), x - 0.08 + (f % 3) * 0.08, M.h + 0.12 + Math.floor(f / 3) * 0.06, M.z - 0.12 + (f % 2) * 0.04, 0.006)); }
  for (const x of [M.x - 1.35, M.x + 1.35]) COMIDA.push(add(scene, new THREE.Mesh(cil(0.08, 0.11, 0.3, 12), toon('#b8743a')), x, M.h + 0.15, M.z - 0.2, 0.012));   // os jarros (ninguém bebe)
  // as lamparinas da parede (de 100: a prateleira e a lamparina com a chama pequena), acesas: a festa
  for (const x of [PAL - 6.0, PAL + 7.0])   // [rodada 2] só as duas das pontas: as do meio (PAL−3 e PAL+1,2) ficavam fatiadas na borda de 6 planos (regra 68)
   { add(scene, new THREE.Mesh(box(0.4, 0.12, 0.25), toon('#a87a4a')), x, 2.63, -4.35, 0.012); add(scene, new THREE.Mesh(elipG(0.1, 0.045, 0.06), toon('#b8743a')), x, 2.75, -4.31, 0.01);
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 10), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), x + 0.07, 2.83, -4.29, 0); FATIAS.push([x, -4.33, 0.4, 2.9, 0.25, 2.57, 'lamparina']); } }
// ——— a CELA (de 084: chão de pedra, paredes de blocos cinza-lilás, a janela alta com grades, o catre de pedra com a esteira, a porta de grades na parede da direita)
//     + a ARGOLA na parede do fundo, de onde sai a corrente (de 037) ———
const blocoCel = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(40,30,50,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,220,240' : '40,30,50'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);   // (o blocoTx de 084, copiado)
const JANELA_C = V3(CEL + 1.3, 3.12, -2.38), ARGOLA_C = V3(CEL + 0.05, 0.95, -2.37);
// a LUZ DA JANELA (prática: o retângulo claro no chão, de 084, e o FEIXE que desce da janela até ele): nunca é luz divina (Deus não aparece nesta história)
const LUZ_CHAO = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.75), new THREE.MeshBasicMaterial({ color: '#fff0c8', transparent: true, opacity: 0.5, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 }));
LUZ_CHAO.rotation.x = -Math.PI / 2; scene.add(LUZ_CHAO); LUZ_CHAO.visible = false;
const feixeCv = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,244,210,0.55)'); gr.addColorStop(1, 'rgba(255,244,210,0.18)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const gx = g.createLinearGradient(0, 0, 64, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.2, 'rgba(0,0,0,0)'); gx.addColorStop(0.8, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 64, 256); return c; })();
const FEIXE_JAN = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
scene.add(FEIXE_JAN); FEIXE_JAN.visible = false;
{ add(scene, new THREE.Mesh(box(12, 0.06, 10), toon('#ffffff', { map: blocoCel('#7a7284', 3) })), CEL, 0, 0, 0);
  add(scene, new THREE.Mesh(box(8, 4.6, 0.4), toon('#ffffff', { map: blocoCel('#8a8496', 2) })), CEL, 2.3, -2.6, 0.04);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.4, 4.6, 6), toon('#ffffff', { map: blocoCel('#847e90', 2) })), CEL + s * 3.6, 2.3, 0.2, 0.04); ARESTAS_IN.push([CEL + s * 3.6, 0.2, 0.4, 4.6, 6]); }
  add(scene, new THREE.Mesh(box(8, 0.3, 6), toon('#5a5262')), CEL, 4.75, 0.2, 0.03);   // o teto (nada de céu dentro da cela: regra 89)
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: '#a8d4f0', fog: false })), JANELA_C.x, JANELA_C.y, JANELA_C.z, 0);
  for (let i = -1; i <= 1; i++) add(scene, new THREE.Mesh(box(0.06, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: INK })), JANELA_C.x + i * 0.25, JANELA_C.y, JANELA_C.z + 0.04, 0);
  ARESTAS_IN.push([JANELA_C.x, JANELA_C.z, 0.9, JANELA_C.y + 0.35, 0.05, JANELA_C.y - 0.35]); FATIAS.push([JANELA_C.x, JANELA_C.z, 0.9, JANELA_C.y + 0.35, 0.05, JANELA_C.y - 0.35, 'janela da cela']);   // (a 6ª: a base da aresta; a janela é alta)
  add(scene, new THREE.Mesh(box(1.7, 0.42, 0.62), toon('#7a6a5a')), CEL - 2.2, 0.21, -1.9, 0.03);   // o catre de pedra (no fundo, à esquerda)
  add(scene, new THREE.Mesh(box(1.5, 0.08, 0.5), toon('#c8b48a')), CEL - 2.2, 0.46, -1.9, 0.02);    // a esteira
  const ferro = toon('#3a3040'); for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.035, 0.035, 2.4, 8), ferro), CEL + 3.38, 1.2, -1.6 + i * 0.28, 0.01); FATIAS.push([CEL + 3.38, -0.9, 0.07, 2.4, 1.5, 0, 'grade da cela']);   // a porta de grades (de lado)
  add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 16), toon('#9aa0aa')), ARGOLA_C.x, ARGOLA_C.y + 0.1, ARGOLA_C.z, 0.008);   // a argola presa na parede (de 037)
  add(scene, new THREE.Mesh(box(0.1, 0.06, 0.06), toon('#6a6470')), ARGOLA_C.x, ARGOLA_C.y + 0.17, ARGOLA_C.z - 0.01, 0.006); }
// a luz da janela no chão da cela (o retângulo e o feixe), com o brilho o (0..1) e o deslocamento k (o tempo passa: a luz anda devagar no chão)
let _luzJan = null;
function luzJanela(o, k = 0) { if (o <= 0.01) return; const Pc = V3(CEL + 0.55 + 0.5 * k, 0.035, -0.95 + 0.15 * k);
  LUZ_CHAO.visible = true; LUZ_CHAO.position.copy(Pc); LUZ_CHAO.material.opacity = 0.5 * o;
  const A = JANELA_C.clone().add(V3(0, -0.1, 0.05)), d = Pc.clone().sub(A), L = d.length();
  FEIXE_JAN.visible = true; FEIXE_JAN.position.copy(A.clone().add(Pc).multiplyScalar(0.5)); FEIXE_JAN.scale.set(0.8, L, 1); FEIXE_JAN.material.opacity = o;
  FEIXE_JAN.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); { const c = cam.position.clone().sub(FEIXE_JAN.position); c.addScaledVector(d, -c.dot(d)); const n = V3(0, 0, 1).applyQuaternion(FEIXE_JAN.quaternion); const a = Math.atan2(n.clone().cross(c).dot(d), n.dot(c)); FEIXE_JAN.rotateY(a); }
  FEIXE_JAN.updateMatrixWorld(true); _luzJan = { o, P: Pc.clone(), A: A.clone() }; }
// ——— as CORRENTES (de 037-prisao-pedro: elos de ferro cinza entre dois pontos, com barriga, que deitam no chão quando frouxos) + a argola do PULSO ———
const ELO_GEO = new THREE.TorusGeometry(0.032, 0.011, 6, 12), eloMat = toon('#9aa0aa');
const ELOS = Array.from({ length: 26 }, () => { const m = add(scene, new THREE.Mesh(ELO_GEO, eloMat), 0, -5, 0, 0.006); m.scale.set(1, 1.5, 1); m.visible = false; return m; });
const ARG_PULSO = add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.018, 8, 16), eloMat), 0, -5, 0, 0.008); ARG_PULSO.visible = false;
const _tg = new THREE.Vector3(), _qc = new THREE.Quaternion(), _qc2 = new THREE.Quaternion();
let _corrente = null;   // AUDIT: { A, B, pulso: k|null, els }
function corrente(A, B, comp = 1.8, pulso = null) { const d = A.distanceTo(B), sag = Math.max(0.05, (comp - d) * 0.55), M = A.clone().lerp(B, 0.5); M.y -= sag; const n = ELOS.length;
  for (let k = 0; k < n; k++) { const s = k / (n - 1), a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
    const P = V3(A.x * a + M.x * b + B.x * c, A.y * a + M.y * b + B.y * c, A.z * a + M.z * b + B.z * c); P.y = Math.max(P.y, 0.04);
    const m = ELOS[k]; m.visible = true; m.position.copy(P);
    _tg.set(2 * (1 - s) * (M.x - A.x) + 2 * s * (B.x - M.x), 2 * (1 - s) * (M.y - A.y) + 2 * s * (B.y - M.y), 2 * (1 - s) * (M.z - A.z) + 2 * s * (B.z - M.z)).normalize();
    _qc.setFromUnitVectors(V3(0, 1, 0), _tg); _qc2.setFromAxisAngle(V3(0, 1, 0), k % 2 ? Math.PI / 2 : 0); m.quaternion.copy(_qc).multiply(_qc2); m.updateMatrixWorld(true); }
  if (pulso) { ARG_PULSO.visible = true; ARG_PULSO.position.copy(B); ARG_PULSO.quaternion.setFromUnitVectors(V3(0, 0, 1), _tg); ARG_PULSO.updateMatrixWorld(true); }
  _corrente = { A: A.clone(), B: B.clone(), pulso, els: ELOS }; }
// ——— o CORREDOR da prisão (x = CRD): o chão e as paredes de blocos da cela, as portas de grades (de 084) na parede do fundo e uma janela alta; longo (as pontas fora de
//     todo quadro: regra 68) ———
{ add(scene, new THREE.Mesh(box(40, 0.06, 10), toon('#ffffff', { map: blocoCel('#7a7284', 8) })), CRD, 0, 0, 0);
  add(scene, new THREE.Mesh(box(40, 4.2, 0.4), toon('#ffffff', { map: blocoCel('#8a8496', 6) })), CRD, 2.1, -1.9, 0.04);
  add(scene, new THREE.Mesh(box(40, 0.3, 6), toon('#5a5262')), CRD, 4.35, 1.0, 0.03);
  const ferro = toon('#3a3040');
  for (const gx of [-7.0, -4.2, 3.0, 7.0])   // (as portas gradeadas FORA dos quadros do 30 e do 34, inteiras: nenhuma fatia na borda, regra 68 · rodada 2)
    { add(scene, new THREE.Mesh(box(1.3, 2.5, 0.05), new THREE.MeshBasicMaterial({ color: '#2a2230' })), CRD + gx, 1.25, -1.68, 0);
    for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(cil(0.03, 0.03, 2.5, 8), ferro), CRD + gx - 0.5 + i * 0.25, 1.25, -1.62, 0.01);
    add(scene, new THREE.Mesh(box(1.4, 0.1, 0.08), ferro), CRD + gx, 2.48, -1.62, 0.01); ARESTAS_IN.push([CRD + gx, -1.68, 1.3, 2.5, 0.05]); FATIAS.push([CRD + gx, -1.65, 1.4, 2.53, 0.1, 0, 'grade do corredor']); }
  for (const gx of [-5.6, -0.45, 5.0]) { FATIAS.push([CRD + gx, -1.66, 0.6, 3.45, 0.05, 3.0, 'janela do corredor']); add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), new THREE.MeshBasicMaterial({ color: '#a8d4f0', fog: false })), CRD + gx, 3.225, -1.68, 0);
    for (let i = -1; i <= 1; i++) add(scene, new THREE.Mesh(box(0.05, 0.45, 0.05), new THREE.MeshBasicMaterial({ color: INK })), CRD + gx + i * 0.17, 3.225, -1.65, 0); } }
// ——— o TÚMULO (de 092: a rocha do morro com a entrada já FECHADA pela pedra redonda, nada de corpo) + as FLORES do luto de 025 no chão diante da pedra ———
const PEDRA_TUMBA = textura('#c4b090', g => { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,228,200' : '110,92,70'},${.18 + rnd(i * 3) * .2})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 14 + rnd(i) * 40, 8 + rnd(i + 1) * 22, rnd(i * 5) * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(90,70,50,.5)'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = rnd(i * 9) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 20, x + 60 + rnd(i) * 40, y + 6); g.stroke(); } }, 1);
const PEDRA_R = V3(TUM + 0.05, 1.05, -3.75);
const FLORES = new THREE.Group(); scene.add(FLORES);
let _pedraR = null;   // a pedra redonda (a AUDIT confere que fica no lugar: o túmulo FECHADO)
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: capim('#9aa85a', 30) })), TUM, 0, -20, 0);
  add(scene, new THREE.Mesh(box(9, 4.2, 4), toon('#ffffff', { map: PEDRA_TUMBA })), TUM, 2.1, -6.0, 0.04);
  const mor = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(4.2, 1), toon('#b8a688')), TUM, 3.2, -8.5, 0.04); mor.scale.set(1.6, 0.9, 1);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), TUM + 0.2, 1.0, -3.97, 0);
  const pedraR = add(scene, new THREE.Mesh(cil(1.05, 1.05, 0.32, 30), toon('#d8d0c0')), PEDRA_R.x, PEDRA_R.y, PEDRA_R.z, 0.05); pedraR.rotation.x = Math.PI / 2; _pedraR = pedraR;
  add(scene, new THREE.Mesh(box(3.2, 0.12, 0.6), toon('#a89470')), TUM + 0.1, 0.06, -3.5, 0.02);   // o sulco da pedra
  morros(TUM, -90, 6, 190); oliveira(TUM - 5.5, -3.5, 1.0); oliveira(TUM + 6.0, -4.2, 1.05); arbusto(TUM - 3.4, -3.2, 1.0); arbusto(TUM + 3.6, -3.0, 0.9);
  // as flores do luto (de 025): hastes verdes e flores brancas, amarelas e rosadas, num ramo deitado diante da pedra (não em fila: regra 35)
  for (let i = 0; i < 9; i++) { const x = TUM - 0.75 + i * 0.17 + (rnd(i * 3) - 0.5) * 0.08, z = -3.05 + (i % 3) * 0.1 + rnd(i * 5) * 0.05, h = 0.22 + 0.12 * rnd(i * 7);
    add(FLORES, new THREE.Mesh(cil(0.012, 0.012, h, 4), toon('#4a7a3a')), x, h / 2, z, 0); add(FLORES, new THREE.Mesh(esfera(0.06, 8, 6), toon(['#f2f0f6', '#e8d040', '#d88aa8'][i % 3])), x, h + 0.03, z, 0.008); } }

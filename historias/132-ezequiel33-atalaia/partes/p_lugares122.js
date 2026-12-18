// ═════════ [122] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) ═════════
// ——— o SALÃO DO PALÁCIO (x = SL = −1400): o salão do trono de 100-ester / 101-reis3-salomao (aprovados), copiado: piso de lajes, parede de pedra clara, cortinas roxas
//     com barra dourada, o TRONO de ouro num estrado, colunas; o teto fechado (nada de céu dentro do salão: regra 89). Mudanças [122]: a GRANDE PORTA ganha as folhas
//     com dobradiça (a de 115 portaBatente, em tamanho de palácio: abre e fecha PELA MÃO, regras 16/24/164), com o pátio claro atrás; a MESA do administrador (onde ficam
//     a chave e, depois, a túnica dobrada); a ESTACA (uma cavilha grossa de madeira, com anel de ferro) cravada no pilar de pedra entre duas cortinas.
const SL = -1400;
function coluna3(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const m = toon(cor), G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02);
  COLUNAS.push({ g: G, A: V3(x, 0, z), B: V3(x, h, z), r: r * 1.4 }); return G; }
const TRONO = V3(SL + 3.5, 0, -2.75);
const TRONO_G = new THREE.Group(); scene.add(TRONO_G); const TRONO_ROT = Math.PI / 4, TRONO_Z = TRONO.z - 0.65;
// as CORTINAS (x do centro, largura): o fundo ESCURO da luz do Senhor (regra 42: a luz creme-ouro sobre o roxo dá ≥ 40 de luminância; sobre a pedra creme sumiria)
const CORT_S = [[SL + 2.475, 15.85], [SL - 8.7, 2.6]];   // [122 · revisão 1] e a cortina à esquerda da porta (o fundo escuro atrás de Eliacim no 12: o brilho casa com o close do 13)   // [122 · revisão 1] sem a placa da estaca no pilar: as cortinas emendam   // [122 · regra 109 no salão] a pedra só aparece atrás da placa da estaca (SL + 5,65 a 6,45)   // [122 · regras 68/109] a cortina do meio vai do batente da porta (SL − 5,45) a SL + 5: nenhuma borda dela atrás das cabeças   // [122 · regra 109] a cortina do meio CONTÍNUA (de SL − 3,4 a SL + 5): nenhuma borda dela atrás das cabeças do salão
const PORTA_X = SL - 6.5, PORTA_Z = -4.38, PORTA_W = 1.3, PORTA_H = 3.1;   // [122 · revisão 1] folhas de 0,65 m: Eliacim, a fechadura e a porta inteira cabem no quadro   // a GRANDE PORTA (duas folhas de 0,85 m) na parede do fundo
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), SL, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  // a parede do fundo em TRÊS peças, com o VÃO da porta (o pátio claro aparece quando ela abre)
  const xa = SL - 13, xb = PORTA_X - PORTA_W / 2, xc = PORTA_X + PORTA_W / 2, xd = SL + 13;
  add(scene, new THREE.Mesh(box(xb - xa, 6.2, 0.4), pedra), (xa + xb) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(xd - xc, 6.2, 0.4), pedra), (xc + xd) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(PORTA_W, 6.2 - PORTA_H, 0.4), pedra), PORTA_X, PORTA_H + (6.2 - PORTA_H) / 2, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), SL + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), SL, 6.25, 0, 0.03);   // o teto
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(20,10,50,.28)' : 'rgba(255,255,255,.08)'; g.fillRect(i * 57, 0, 30, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 470, 512, 42); }, 1);
  for (const [x, w] of CORT_S) add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 3.4, -4.36, 0.02);
  // o ESTRADO e o TRONO de ouro (encosto baixo: nunca vira auréola atrás da cabeça), com a almofada roxa (de 101)
  const ouro = toon('#e0b040');
  // [122 · revisão 2] o trono a TRÊS QUARTOS (o assento virado para a frente e para a direita, para a câmera e a família; o encosto atrás, à esquerda): o grupo no
  //   centro do assento, girado 45°; o ESTRADO baixo é do grupo (gira com ele e entra inteiro no quadro junto com o trono)
  TRONO_G.position.set(TRONO.x, 0, TRONO_Z); TRONO_G.rotation.y = TRONO_ROT; TRONO_G.scale.setScalar(0.9);
  add(TRONO_G, new THREE.Mesh(box(1.2, 0.2, 0.92), toon('#c8a878')), 0, 0.1, -0.02, 0.02);   // o PEDESTAL baixo, só debaixo do trono
  add(TRONO_G, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), 0, 0.45, 0, 0.02);
  add(TRONO_G, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), 0, 0.75, 0.02, 0.012);
  add(TRONO_G, new THREE.Mesh(box(1.05, 1.0, 0.14), ouro), 0, 1.2, -0.32, 0.02);   // o encosto: uma peça só, de 0,2 a 1,7 m (nada de degrau)
  for (const s of [-1, 1]) add(TRONO_G, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), s * 0.52, 0.86, 0, 0.012);
  coluna3(SL - 9.8, -3.95); coluna3(SL + 10.0, -3.95);
  // o PÁTIO além da porta (o dia lá fora: parede ensolarada e o chão claro; só aparece pelo vão)
  add(scene, new THREE.Mesh(box(6, 0.06, 6), toon('#ffffff', { map: pisoTx('#f2e2bc', 'rgba(170,135,90,.30)', 3) })), PORTA_X, 0, -7.9, 0);
  add(scene, new THREE.Mesh(box(6, 6.2, 0.3), toon('#ffffff', { map: blocoTx('#f6e8c4', 2) })), PORTA_X, 3.1, -9.2, 0.03);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X - 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X + 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(6, 0.3, 5), new THREE.MeshBasicMaterial({ color: '#fff4dc' })), PORTA_X, 6.2, -7.0, 0); }
// ——— a GRANDE PORTA: o batente de madeira escura com tachas douradas e as DUAS FOLHAS (de 115 portaBatente: dobradiça no montante; a folha gira PARA FORA, para o
//     pátio — nunca para o lado de quem está no salão, regra 24). PORTA_PIV[0] = a folha da esquerda (dobradiça à esquerda), [1] = a da direita ———
const PORTA_G = new THREE.Group(); scene.add(PORTA_G);
const FECHADURA = V3(PORTA_X - (PORTA_W / 2 + 0.1), 1.02, PORTA_Z + 0.04 + 0.25 + 0.02);   // [122 · revisão 1] a frente da placa da fechadura (mundo)
const PORTA_PIV = [];
{ const mad = toon('#5a3a22'), fol = textura('#6a3e22', g => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(40,20,10,.22)' : 'rgba(255,220,180,.06)'; g.fillRect(i * 86, 0, 80, 512); } g.fillStyle = '#e2b040'; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { g.beginPath(); g.arc(128 + c * 256, 50 + r * 84, 11, 0, 7); g.fill(); } }, 1);
  for (const s of [-1, 1]) add(PORTA_G, new THREE.Mesh(box(0.2, PORTA_H + 0.2, 0.5), mad), PORTA_X + s * (PORTA_W / 2 + 0.1), (PORTA_H + 0.2) / 2, PORTA_Z + 0.04, 0.02);
  add(PORTA_G, new THREE.Mesh(box(PORTA_W + 0.6, 0.24, 0.5), toon('#c89a40')), PORTA_X, PORTA_H + 0.12, PORTA_Z + 0.04, 0.02);
  for (const lado of [-1, 1]) { const piv = new THREE.Group(); PORTA_G.add(piv); piv.position.set(PORTA_X + lado * PORTA_W / 2, 0, PORTA_Z - 0.12);
    const fw = PORTA_W / 2 - 0.02, m = add(piv, new THREE.Mesh(box(fw, PORTA_H - 0.04, 0.08), toon('#ffffff', { map: fol })), -lado * fw / 2, (PORTA_H - 0.04) / 2, 0, 0.015);
    add(piv, new THREE.Mesh(cil(0.035, 0.035, 0.04, 10), toon('#e2b040')), -lado * (fw - 0.12), 0.98, 0.06, 0.008).rotation.x = Math.PI / 2;   // a argola (onde a mão pega)
    piv.userData = { lado, fw }; PORTA_PIV.push(piv); }
  // [122 · revisão 1] a FECHADURA no montante esquerdo (a placa dourada com o buraco escuro): a chave de Eliacim entra nela e a folha da esquerda abre
  add(PORTA_G, new THREE.Mesh(box(0.16, 0.24, 0.03), toon('#e2b040')), FECHADURA.x, FECHADURA.y, FECHADURA.z - 0.012, 0.01);
  add(PORTA_G, new THREE.Mesh(box(0.04, 0.09, 0.02), toon('#2a1a10')), FECHADURA.x, FECHADURA.y - 0.02, FECHADURA.z + 0.006, 0); }
// abre a folha 'lado' (−1 esquerda, 1 direita) em phi radianos (0 = fechada; > 0 = para FORA, para o pátio)
function portaAbre(lado, phi) { const p = PORTA_PIV[lado < 0 ? 0 : 1]; p.rotation.y = -lado * phi; p.updateMatrixWorld(true); return p; }
// a ARGOLA da folha no mundo (onde a mão encosta) e a borda livre (para a AUDIT)
// [122] os BATENTES da porta para a regra 68 (cenário fatiado): [x, z, largura, altura, fundura] — os dois montantes e a verga
const BATENTES122 = [[PORTA_X - (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5], [PORTA_X + (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5], [PORTA_X, PORTA_Z + 0.04, PORTA_W + 0.6, PORTA_H + 0.24, 0.5]];
const argola = lado => { const p = PORTA_PIV[lado < 0 ? 0 : 1]; p.updateMatrixWorld(true); return V3(-lado * (p.userData.fw - 0.12), 0.98, 0.1).applyMatrix4(p.matrixWorld); };
// ——— a MESA do administrador (diante da cortina da esquerda): tampo de madeira com a toalha vinho caída na frente ———
const MESA_S = V3(SL - 2.6, 0, -1.72), MESA_SH = 0.555;   // [122 · revisão 1] a bancada DIANTE de Sobna (ele atrás da ponta esquerda): pousa o manto com as duas mãos à frente do corpo   // [122 · regras 82/197] a BANCADA ALTA do administrador, DIANTE dele: as mãos pousam e pegam à altura do peito (nunca no meio do caminho com o cotovelo para fora)
const MESA_SG = new THREE.Group(); scene.add(MESA_SG);
{ const mad = toon('#7a5434'); add(MESA_SG, new THREE.Mesh(box(1.3, 0.08, 0.7), mad), MESA_S.x, MESA_SH - 0.04, MESA_S.z, 0.02);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MESA_SG, new THREE.Mesh(cil(0.04, 0.04, MESA_SH - 0.08, 8), mad), MESA_S.x + sx * 0.56, (MESA_SH - 0.08) / 2, MESA_S.z + sz * 0.27, 0.015);
  add(MESA_SG, new THREE.Mesh(box(1.34, 0.36, 0.02), toon('#5a4a7a')), MESA_S.x, MESA_SH - 0.2, MESA_S.z + 0.36, 0.012); }   // o pano caído na frente (roxo-escuro: a chave dourada e a túnica vinho se destacam)
// ——— [122 · revisão 1] a ESTACA: uma estaca COMPRIDA de madeira (1,1 m, a ponta afiada embaixo) que entra num BLOCO de pedra (o "lugar firme") debaixo da luz;
//     ESTACA_K = o quanto ela já entrou (0 = 0,44 m a mais para fora, com a ponta 4 cm DENTRO da pedra; 1 = cravada: a cabeça a 0,78 m do chão) ———
const ESTACA_P = V3(SL + 6.75, 0, -3.5), ESTACA_L = 0.9, ESTACA_B = 0.46, ESTACA_FORA = 0.42;
const ESTACA = new THREE.Group(); scene.add(ESTACA); const ESTACA_W = new THREE.Group(); scene.add(ESTACA_W);
{ const mad = toon('#8a5a2c'); add(ESTACA, new THREE.Mesh(cil(0.075, 0.075, ESTACA_L - 0.16, 14), mad), 0, 0.16 + (ESTACA_L - 0.16) / 2, 0, 0.02);
  add(ESTACA, new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 14), mad), 0, 0.08, 0, 0.015).rotation.x = Math.PI;   // a ponta afiada
  add(ESTACA, new THREE.Mesh(cil(0.1, 0.1, 0.06, 14), toon('#6a3e1c')), 0, ESTACA_L - 0.03, 0, 0.015);   // a cabeça batida
  add(ESTACA, new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.045, 14), toon('#6a3e1c')), 0, ESTACA_L + 0.0225, 0, 0.015);   // [122 · revisão 2] a cabeça FECHADA, abaulada (nada de boca de cano)
  add(ESTACA_W, new THREE.Mesh(box(0.7, ESTACA_B, 0.6), toon('#ffffff', { map: blocoTx('#d8c49e', 1) })), ESTACA_P.x, ESTACA_B / 2, ESTACA_P.z, 0.03); }   // o BLOCO de pedra
// a base da estaca: com k = 1 a cabeça fica a ESTACA_B + ESTACA_FORA do chão
// [122 · revisão 2] ESTACA_SOBE = o quanto ela está para fora no começo (k = 0): a ponta já ENTRA 4 cm na pedra (apoiada no buraco, nunca no ar: regra 138)
const ESTACA_SOBE = 0.44;
function estaca(k) { ESTACA.position.set(ESTACA_P.x, ESTACA_B + ESTACA_FORA - ESTACA_L + ESTACA_SOBE * (1 - k), ESTACA_P.z); ESTACA.updateMatrixWorld(true); }
const estacaTopo = () => ESTACA.localToWorld(V3(0, ESTACA_L + 0.045, 0));
estaca(1);
// ——— a CHAVE DA CASA DE DAVI (3D, de formas simples já usadas: o anel é um toro, a haste um cilindro e o palhetão duas lâminas): dourada, 0,52 m, grande como as chaves
//     antigas de palácio. Origem = a PEGA [122: a borda de baixo do ANEL, por onde a mão a segura: o antebraço fica fora da chave, regra 55]; +y = para a ponta do palhetão ———
const CHAVE_L = 0.44;
const CHAVE_G = new THREE.Group(); scene.add(CHAVE_G);
{ const ouro = toon('#e8b43a'), esc = toon('#b07a1e');
  add(CHAVE_G, new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.022, 10, 24), ouro), 0, 0.07, 0, 0.012);   // o ANEL (a mão segura a borda de baixo dele)
  add(CHAVE_G, new THREE.Mesh(cil(0.022, 0.022, CHAVE_L - 0.05, 12), ouro), 0, (CHAVE_L - 0.05) / 2 + 0.15, 0, 0.012);   // a HASTE
  add(CHAVE_G, new THREE.Mesh(cil(0.034, 0.034, 0.04, 12), esc), 0, 0.18, 0, 0.01);   // o colar junto do anel
  add(CHAVE_G, new THREE.Mesh(box(0.11, 0.05, 0.03), ouro), 0.06, CHAVE_L + 0.06, 0, 0.012);   // o PALHETÃO (os dentes, de lado)
  add(CHAVE_G, new THREE.Mesh(box(0.08, 0.04, 0.03), ouro), 0.05, CHAVE_L - 0.02, 0, 0.012); }
CHAVE_G.visible = false;
// põe a chave com a pega em A e a ponta na direção d (mundo); os dentes viram para 'lado' (a câmera vê o perfil da chave: regra 107)
function poeChave(A, d) { CHAVE_G.visible = true; CHAVE_G.position.copy(A); const D = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), D);
  CHAVE_G.quaternion.copy(q); // gira em torno do eixo para os dentes ficarem de lado para a câmera
  const xL = V3(1, 0, 0).applyQuaternion(q), toCam = cam.position.clone().sub(A), alvo = toCam.clone().sub(D.clone().multiplyScalar(toCam.dot(D))).normalize(), dente = alvo.clone().cross(D).normalize();
  const ang = Math.atan2(xL.clone().cross(dente).dot(D), xL.dot(dente)); CHAVE_G.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(D, ang)); CHAVE_G.updateMatrixWorld(true); }
// a chave DEITADA na mesa (a haste ao longo da mesa, os dentes para a direita)
// [122 · revisão 1] a chave EM PÉ no SUPORTE de madeira da bancada, inclinada como fica na mão (a câmera a vê de frente, grande: nada de "caroço" deitado)
const CHAVE_SUP = V3(MESA_S.x - 0.03, MESA_SH + 0.15, MESA_S.z - 0.22), CHAVE_DIR_SUP = V3(0.85, 0.5, 0.17).normalize();   // deitada a 60° no suporte: a ponta abaixo do queixo de quem passa atrás
{ const sup = new THREE.Mesh(box(0.14, 0.15, 0.12), toon('#6a4428')); add(MESA_SG, sup, CHAVE_SUP.x, MESA_SH + 0.075, CHAVE_SUP.z, 0.012); }
const CHAVE_MESA = () => poeChave(CHAVE_SUP, CHAVE_DIR_SUP);   // [122] na ponta da mesa junto do administrador (ao alcance da mão)
// ——— o MANTO DO CARGO (a "túnica e a faixa" de Sobna): o pano de 069-eliseu (aprovado, a solução da regra 163): um pano desenhado num plano que encara a câmera, cuja
//     FORMA (60 pontos) muda entre DOBRADO → ABERTO → VESTIDO (capa curta nos ombros). [122] vinho com a FAIXA dourada larga na borda de baixo e a franja dourada por dentro
//     da borda (a faixa do cargo); quando está na mão, as duas pegas caem exatamente nas mãos (regra 16) ———
function reamostra(pts, N = 60) { const P = [...pts, pts[0]], Lc = [0]; for (let i = 1; i < P.length; i++) Lc.push(Lc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const out = []; for (let j = 0; j < N; j++) { const s = j / N * Lc[Lc.length - 1]; let i = 1; while (Lc[i] < s) i++; const k = (s - Lc[i - 1]) / (Lc[i] - Lc[i - 1] || 1); out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); } return out; }
const cartaoM = uv => uv.map(([u, v]) => [(u - 300) * 0.002, -(v - 440) * 0.002]);
const F_DOBRA = reamostra([[-0.17, 0.07], [0, 0.08], [0.17, 0.07], [0.19, 0], [0.17, -0.07], [0, -0.08], [-0.17, -0.07], [-0.19, 0]]);
const F_ABERTO = reamostra([[-0.36, 0], [0, -0.02], [0.36, 0], [0.38, -0.25], [0.36, -0.55], [0.18, -0.5], [0, -0.57], [-0.18, -0.5], [-0.36, -0.55], [-0.38, -0.25]]);
const F_VESTE = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], [355, 512], [300, 528], [245, 512], [195, 522], [154, 528], [144, 500], [165, 455], [205, 436]]));
const MANTO_PANO = '#8a1e3a', MANTO_FAIXA = '#e8b43a';
const MANTO = (() => { const c = canvas(512, 512), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.name = 'manto'; m.visible = false; scene.add(m); return { m, c, g: c.getContext('2d'), t, forma: null, chave: '' }; })();
function desenhaManto(F) { const ck = F.map(p => p[0].toFixed(3) + ',' + p[1].toFixed(3)).join(';'); if (ck === MANTO.chave) return; MANTO.chave = ck;
  const g = MANTO.g; g.clearRect(0, 0, 512, 512); const X = x => 256 + x * 320, Y = y => 256 - y * 320, ys = F.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); g.clip(); g.fillStyle = MANTO_FAIXA; g.fillRect(0, Y(y0 + 0.30 * (y1 - y0)), 512, Math.max(6, 0.16 * (y1 - y0) * 320));   // a FAIXA dourada larga (o cargo)
  g.lineWidth = 16; g.strokeStyle = MANTO_FAIXA; g.stroke();   // a franja dourada por dentro da borda
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3.1) * 512, y = rnd(i * 5.7) * 512; g.strokeStyle = i % 2 ? '#5a0e22' : '#a83a54'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 6, x + 2, y + 13); g.stroke(); } g.restore();
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  MANTO.t.needsUpdate = true; MANTO.forma = F; }
// põe o manto: âncora A (mundo), forma F, virado como o cartão de referência (ou para a câmera), girado pelo lean
function poeManto(A, F, ref = null, lean = 0) { desenhaManto(F); const m = MANTO.m; m.visible = true; m.position.copy(A);
  const yaw = ref ? cards[ref].m.rotation.y : Math.atan2(cam.position.x - A.x, cam.position.z - A.z); m.rotation.set(0, yaw, -lean * Math.PI / 180); m.updateMatrixWorld(); }
// o manto VESTIDO em k: âncora no ponto (300, 440) do desenho, já com a pose (lean, bob), 3 cm à frente do cartão (de 069)
function mantoVestido(k) { const A = poseCartao(k, 300, 440), f = cam.position.clone().sub(A).setY(0).normalize(); poeManto(A.addScaledVector(f, 0.03), F_VESTE, k, (_pose[k] || {}).lean || 0); _mantoDe = k; }
const I_PEGA = F_ABERTO.reduce((b, p, i) => Math.hypot(p[0] - 0.36, p[1]) < Math.hypot(F_ABERTO[b][0] - 0.36, F_ABERTO[b][1]) ? i : b, 0);
const formaManto = ab => F_DOBRA.map((p, i) => [lerp(p[0], F_ABERTO[i][0], ab), lerp(p[1], F_ABERTO[i][1], ab)]);
// as DUAS pegas do polígono (ponto 0 e ponto I_PEGA) caem exatamente nas duas mãos (mundo); a largura = a distância entre as mãos (de 069 ancoraNaMao)
function ancoraNaMao(Lm, Rm, ab) { const F0 = formaManto(ab), p0 = F0[0], pR = F0[I_PEGA];
  const yaw = Math.atan2(cam.position.x - Lm.x, cam.position.z - Lm.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), hv = Rm.clone().sub(Lm), hx = hv.dot(Rv), hy = hv.y, hl = Math.hypot(hx, hy);
  const px = pR[0] - p0[0], py = pR[1] - p0[1], sx = Math.sqrt(Math.max(hl * hl - py * py, 0.0025)) / Math.max(0.05, px), th = Math.atan2(hy, hx) - Math.atan2(py, px * sx), c = Math.cos(th), sn = Math.sin(th);
  const F = F0.map(([x, y]) => { const X = (x - p0[0]) * sx, Y = y - p0[1]; return [X * c - Y * sn, X * sn + Y * c]; });
  const A = Lm.clone().addScaledVector(V3(Math.sin(yaw), 0, Math.cos(yaw)), 0.06);
  return { A, sx, F }; }
// o manto NA MÃO de k (ab: 0 dobrado → 1 aberto)
function mantoNaMao(k, ab) { const [Lm, Rm] = _maos[k], { A, F } = ancoraNaMao(Lm, Rm, ab); poeManto(A, F, null, 0); _mantoDe = k; _mantoMao = { k, ab }; return A; }
// a TROCA contínua entre o manto vestido em k (kv = 1) e o manto nas mãos de k (kv = 0, aberto): os 60 pontos e a âncora andam juntos (nenhum salto de forma, regra 43)
function mantoVesteMao(k, kv) { const [Lm, Rm] = _maos[k], M = ancoraNaMao(Lm, Rm, 1), Av = poseCartao(k, 300, 440), f = cam.position.clone().sub(Av).setY(0).normalize(); Av.addScaledVector(f, 0.03);
  // a forma vestida no MESMO referencial da âncora das mãos (o plano encara a câmera nos dois casos)
  const yaw = Math.atan2(cam.position.x - M.A.x, cam.position.z - M.A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), d = Av.clone().sub(M.A), dx = d.dot(Rv), dy = d.y;
  const F = M.F.map((p, i) => [lerp(p[0], F_VESTE[i][0] + dx, kv), lerp(p[1], F_VESTE[i][1] + dy, kv)]);
  poeManto(M.A, F, null, 0); _mantoDe = k; _mantoMao = { k, ab: 1, kv }; }
// o manto DOBRADO deitado na mesa (o pano em pé sobre o tampo, visto de frente: uma pilha de pano)
// [122] o manto VOA entre a mão/os ombros e a LUZ (o Senhor tira e o Senhor veste: regra 50, a origem à vista): âncora e forma andam juntas, opacidade o
function mantoVoa(A0, A1, F0, F1, k, o = 1, C = null) { const F = F0.map((p, i) => [lerp(p[0], F1[i][0], k), lerp(p[1], F1[i][1], k)]); const P = C ? A0.clone().multiplyScalar((1 - k) * (1 - k)).addScaledVector(C, 2 * k * (1 - k)).addScaledVector(A1, k * k) : A0.clone().lerp(A1, k); poeManto(P, F, null, 0); MANTO.m.material.opacity = o; _mantoDe = null; _mantoMao = null; }
const MANTO_LUZ = () => V3(LUZ_S.x, 2.35, LUZ_S.z + 0.2);
const MANTO_MESA = () => V3(MESA_S.x - 0.36, MESA_SH + 0.05, MESA_S.z - 0.28);   // [122 · revisão 1] diante do peito de quem está atrás da ponta esquerda da bancada
const F_MESA = F_DOBRA.map(([x, y]) => [x * 1.68, y * 0.6]);   // a pilha deitada: mais larga e mais baixa
function mantoNaMesa() { poeManto(MANTO_MESA(), F_MESA, null, 0); _mantoDe = null; _mantoMesa = true; }
let _mantoDe = null, _mantoMao = null, _mantoMesa = false;
// [122 · regras 109/120] as ARESTAS verticais do salão que podem ficar atrás de uma cabeça: as cortinas, os montantes da porta, o encosto do trono e a placa da estaca
CASAS_A.push(...CORT_S.map(([x, w]) => [x, -4.36, w, 5.6, 0.06]), ...[-1, 1].map(s => [PORTA_X + s * (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5]),
  [TRONO.x - 0.29 * Math.sin(TRONO_ROT), TRONO_Z - 0.29 * Math.cos(TRONO_ROT), 0.76, 1.55, 0.76]);   // [122 · revisão 2] o encosto do trono a 3/4 (a caixa que o contém)

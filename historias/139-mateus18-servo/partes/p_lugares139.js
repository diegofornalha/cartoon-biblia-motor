// ═════════ [139] o SALÃO DO PALÁCIO (de 122-isaias22-chave/partes/p_lugares122.js, APROVADO, copiado sem mudança de desenho; x = SL = −1400, longe de todos os
//   lugares da 104/137: um chão nunca invade o outro) — o salão do trono de 100-ester / 101-reis3-salomao: piso de lajes, parede de pedra clara, cortinas roxas com
//   barra dourada, o TRONO de ouro a três quartos no estrado baixo, as colunas, a GRANDE PORTA com as duas folhas (aqui sempre FECHADAS: nada abre sem mão, regra 16);
//   o teto fechado (nada de céu dentro do salão: regra 89). Saíram (não existem nesta história): a estaca, a chave, o manto do cargo e a bancada baixa de Sobna.
//   [139] a MESA do rei = a ESCRIVANINHA de 108 (a mesma tábua 0,74 × 0,5 m e os quatro pés, 0,92 m: a mão de quem está de pé pousa no ROLO à altura do peito), à direita
//   do rei; o ROLO (PERG de 108, em branco) é posto nela nos planos do palácio ===
const SL = -1400;
const COLUNAS139 = [];
const FAIXAS139 = [];   // [rev] as réguas das faixas da cortina (A13)
function coluna3(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const m = toon(cor), G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02);
  COLUNAS139.push({ g: G, A: V3(x, 0, z), B: V3(x, h, z), r: r * 1.4 }); return G; }
const TRONO = V3(SL + 3.5, 0, -2.75);
const TRONO_G = new THREE.Group(); scene.add(TRONO_G); const TRONO_ROT = Math.PI / 4, TRONO_Z = TRONO.z - 0.65;
const CORT_S = [[SL + 2.475, 15.85], [SL - 8.7, 2.6]];
const PORTA_X = SL - 6.5, PORTA_Z = -4.38, PORTA_W = 1.3, PORTA_H = 3.1;
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), SL, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  const xa = SL - 13, xb = PORTA_X - PORTA_W / 2, xc = PORTA_X + PORTA_W / 2, xd = SL + 13;
  add(scene, new THREE.Mesh(box(xb - xa, 6.2, 0.4), pedra), (xa + xb) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(xd - xc, 6.2, 0.4), pedra), (xc + xd) / 2, 3.1, -4.6, 0.04);
  add(scene, new THREE.Mesh(box(PORTA_W, 6.2 - PORTA_H, 0.4), pedra), PORTA_X, PORTA_H + (6.2 - PORTA_H) / 2, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), SL + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), SL, 6.25, 0, 0.03);   // o teto
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { const x0 = i * 57 - 14, gr = g.createLinearGradient(x0, 0, x0 + 58, 0), c = i % 2 ? '20,10,50,' : '255,255,255,', a = i % 2 ? 0.28 : 0.08; gr.addColorStop(0, `rgba(${c}0)`); gr.addColorStop(0.5, `rgba(${c}${a})`); gr.addColorStop(1, `rgba(${c}0)`); g.fillStyle = gr; g.fillRect(x0, 0, 58, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 0, 512, 42); }, 1);   // [rev] a barra dourada EM CIMA (a sanefa) e o pano até o chão: nenhuma divisa à altura das cabeças
  for (const [x, w] of CORT_S) add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 2.2, -4.36, 0.02);
  // [139 rev · regras 109/139] as FAIXAS da cortina pousavam na coroa (as divisas duras claro/escuro da textura, a cada 0,9 m, pegavam toda cabeça na frente do pano e o
  //   servo que anda no 22 cruzava várias): agora são DOBRAS SUAVES (o mesmo tom, em degradê, sem divisa: nenhuma aresta desenhada). A divisa que SOBRA é a da barra dourada
  //   (a 4,04 m, horizontal: o pano agora vai do chão a 4,4 m): uma régua INVISÍVEL (transparente, sem profundidade) sobre ela, rente à frente do pano, para a A13 medir a distância dela ao contorno da
  //   coroa/cabeça como mede as caixas (FAIXAS139: o caso-limite põe uma régua vertical a 3,9% da coroa)
  { const reg = new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthWrite: false });
    for (const [x, w] of CORT_S) { const m = add(scene, new THREE.Mesh(box(w, 0.004, 0.004), reg), x, 4.4 - 4.4 * 42 / 512, -4.36 + 0.033, 0); m.userData.faixa = true; FAIXAS139.push(m); } }
  const ouro = toon('#e0b040');
  TRONO_G.position.set(TRONO.x, 0, TRONO_Z); TRONO_G.rotation.y = TRONO_ROT; TRONO_G.scale.setScalar(0.9);
  TRONO_G.visible = false;   // [rev · regra 68] o trono só aparecia CORTADO na borda (a quina dele no alto à direita dos planos de cima 09/20): saiu de cena (o rei fica de pé, à mesa)
  add(TRONO_G, new THREE.Mesh(box(1.2, 0.2, 0.92), toon('#c8a878')), 0, 0.1, -0.02, 0.02);
  add(TRONO_G, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), 0, 0.45, 0, 0.02);
  add(TRONO_G, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), 0, 0.75, 0.02, 0.012);
  add(TRONO_G, new THREE.Mesh(box(1.05, 1.0, 0.14), ouro), 0, 1.2, -0.32, 0.02);
  for (const s of [-1, 1]) add(TRONO_G, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), s * 0.52, 0.86, 0, 0.012);
  coluna3(SL - 9.8, -3.95); coluna3(SL + 10.0, -3.95);
  add(scene, new THREE.Mesh(box(6, 0.06, 6), toon('#ffffff', { map: pisoTx('#f2e2bc', 'rgba(170,135,90,.30)', 3) })), PORTA_X, 0, -7.9, 0);
  add(scene, new THREE.Mesh(box(6, 6.2, 0.3), toon('#ffffff', { map: blocoTx('#f6e8c4', 2) })), PORTA_X, 3.1, -9.2, 0.03);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X - 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(0.5, 6.2, 5), new THREE.MeshBasicMaterial({ color: '#f2e2bc' })), PORTA_X + 2.6, 3.1, -7.0, 0);
  add(scene, new THREE.Mesh(box(6, 0.3, 5), new THREE.MeshBasicMaterial({ color: '#fff4dc' })), PORTA_X, 6.2, -7.0, 0); }
// ——— a GRANDE PORTA (de 122): o batente de madeira escura e as DUAS FOLHAS com a argola; FECHADAS nesta história ———
const PORTA_G = new THREE.Group(); scene.add(PORTA_G);
const PORTA_PIV = [];
{ const mad = toon('#5a3a22'), fol = textura('#6a3e22', g => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(40,20,10,.22)' : 'rgba(255,220,180,.06)'; g.fillRect(i * 86, 0, 80, 512); } g.fillStyle = '#e2b040'; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { g.beginPath(); g.arc(128 + c * 256, 50 + r * 84, 11, 0, 7); g.fill(); } }, 1);
  for (const s of [-1, 1]) add(PORTA_G, new THREE.Mesh(box(0.2, PORTA_H + 0.2, 0.5), mad), PORTA_X + s * (PORTA_W / 2 + 0.1), (PORTA_H + 0.2) / 2, PORTA_Z + 0.04, 0.02);
  add(PORTA_G, new THREE.Mesh(box(PORTA_W + 0.6, 0.24, 0.5), toon('#c89a40')), PORTA_X, PORTA_H + 0.12, PORTA_Z + 0.04, 0.02);
  for (const lado of [-1, 1]) { const piv = new THREE.Group(); PORTA_G.add(piv); piv.position.set(PORTA_X + lado * PORTA_W / 2, 0, PORTA_Z - 0.12);
    const fw = PORTA_W / 2 - 0.02; add(piv, new THREE.Mesh(box(fw, PORTA_H - 0.04, 0.08), toon('#ffffff', { map: fol })), -lado * fw / 2, (PORTA_H - 0.04) / 2, 0, 0.015);
    add(piv, new THREE.Mesh(cil(0.035, 0.035, 0.04, 10), toon('#e2b040')), -lado * (fw - 0.12), 0.98, 0.06, 0.008).rotation.x = Math.PI / 2;
    piv.userData = { lado, fw }; PORTA_PIV.push(piv); } }
// ——— [139] a MESA do rei: a escrivaninha de 108 (madeira, 0,74 × 0,5 m, 0,92 m de altura), à DIREITA dele (longe do servo), ao LADO dele (na mesma profundidade: a mão
//   alcança o rolo visto de cima também): nunca entre a câmera e o tronco dele (P2). O rei fica 3,4 m À ESQUERDA do trono: o encosto e o assento nunca atrás da cabeça
//   dele (regra 109) e os planos a dois (servo, rei, mesa) deixam o trono inteiro FORA do quadro; ele só entra inteiro no plano geral 06
const REI = [TRONO.x - 3.4, -1.9];
const MESA_R = V3(REI[0] + 0.66, 0, REI[1] + 0.02), MESA_RH = ESCR_H - 0.12;   // (0,8 m: a mão do rei pousa no rolo com o cotovelo baixo, para fora)
const MESA_RG = new THREE.Group(); scene.add(MESA_RG);
{ const mad = toon('#7a5434'); const tampo = add(MESA_RG, new THREE.Mesh(box(0.74, 0.05, 0.5), mad), MESA_R.x, MESA_RH - 0.025, MESA_R.z, 0.015);
  for (const [dx, dz] of [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]]) add(MESA_RG, new THREE.Mesh(box(0.05, MESA_RH - 0.05, 0.05), mad), MESA_R.x + dx, (MESA_RH - 0.05) / 2, MESA_R.z + dz, 0.01);
  OBST.push({ m: tampo, o: 'mesa do rei' }); }
// o ROLO na mesa do rei (o PERG de 108, girado meia volta: os rolos ao comprido, de trás para a frente — a altura dele na tela não muda quando fecha —; o rolo que ANDA
//   é o do lado do rei, e ele o leva para a direita ao fechar; 1,3 × o de 108: ≥ 10% da altura no plano de cima, regra 27)
const PERG_REI = () => { PERG.visible = true; PERG.rotation.set(0, Math.PI, 0); PERG.scale.setScalar(1.3); PERG.position.set(MESA_R.x + 0.18, MESA_RH + 0.004, MESA_R.z); PERG.updateMatrixWorld(true); };
// [122 · regras 109/120] as ARESTAS verticais do salão que podem ficar atrás de uma cabeça: as cortinas, os montantes da porta, o encosto do trono e as colunas
CASAS_A.push(...CORT_S.map(([x, w]) => [x, -4.36, w, 4.4, 0.06]), ...[-1, 1].map(s => [PORTA_X + s * (PORTA_W / 2 + 0.1), PORTA_Z + 0.04, 0.2, PORTA_H + 0.2, 0.5]),
  [TRONO.x - 0.29 * Math.sin(TRONO_ROT), TRONO_Z - 0.29 * Math.cos(TRONO_ROT), 0.76, 1.55, 0.76], ...COLUNAS139.map(c => [c.A.x, c.A.z, 0.9, 5.6, 0.9]));
// [139 rev · regras 68/179] a ALDEIA ao longe à direita do monte (MX + 34, z −70) saiu: na estrada destes planos ela entrava CORTADA pela borda direita (02/03/05) e as
//   janelas dela ("III ▮▮▮") liam como letras. Só as caixas daquela área (as casas e os tetos); nada mais do monte muda
{ const some = []; scene.traverse(o => { if (!o.isMesh || !o.geometry || o.geometry.type !== 'BoxGeometry' || o.parent !== scene) return; const p = o.position;
    if (p.x > MX + 20 && p.x < MX + 50 && p.z < -60 && p.z > -82 && p.y < 8) some.push(o); });
  for (const o of some) o.visible = false; }

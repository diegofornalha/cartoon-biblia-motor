// ═════════ [108] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) e ADEREÇOS 3D (nenhum recurso novo de desenho de personagem: regra 191) ═════════
const PH = 2000, MW = 1200;
// ——— MONTE (x = 0, de 099): a ESTRADA de terra onde o fiel fica (e anda em "futuro"), a FORTALEZA ao longe ("poderes") e o MURINHO velho de pedra que DESABA no fim ———
estrada(MX - 70, MX + 70, 0.55, 2.4);
cidade(MX - 12, -52, 1.0, 30, true);
const MURINHO = V3(MX + 1.9, 0, -1.6), MURINHO_H = 0.9;
const PEDRAS_M = [];   // as pedras de cima do murinho (caem em "desaba", sem ninguém perto)
{ const m = add(scene, new THREE.Mesh(box(1.6, MURINHO_H, 0.45), toon('#ffffff', { map: blocoTx('#b8a07a', 1) })), MURINHO.x, MURINHO_H / 2, MURINHO.z, 0.03); OBST.push({ m, o: 'murinho' });
  for (let i = 0; i < 4; i++) { const p = add(scene, new THREE.Mesh(box(0.34, 0.26, 0.38), pedraMat[i % 4]), 0, 0, 0, 0.02); p.userData.P0 = V3(MURINHO.x - 0.57 + i * 0.38, MURINHO_H + 0.13, MURINHO.z); p.userData.r0 = (rnd(i * 4.1) - 0.5) * 0.3; PEDRAS_M.push(p); } }
// as pedras no lugar (y0) ou caindo desde t0: cada uma cai com um pequeno atraso, gira e PARA no chão (nada parado no ar: regra 112); para fora (z +) e para a direita
function pedrasMurinho(t, t0 = 1e9) { PEDRAS_M.forEach((p, i) => { const P = p.userData.P0, a = t - t0 - i * 0.11;
  if (a <= 0) { p.position.copy(P); p.rotation.set(0, p.userData.r0, 0); return; }
  const tq = Math.sqrt((P.y - 0.13) / 4.9), k = Math.min(1, a / tq), y = Math.max(0.13, P.y - 4.9 * a * a);
  p.position.set(P.x + 0.35 * k * (i % 2 ? 1 : 0.6), y, P.z + 0.55 * k + 0.1 * i * k); p.rotation.set(1.2 * k * (i % 2 ? 1 : -1), p.userData.r0 + 0.6 * k, 0.9 * k); }); }
// ——— a TEMPESTADE que passa (tribulação): uma nuvem CINZA-AZULADA escura com contorno e a CHUVA em risquinhos embaixo; sempre longe das pessoas (no céu) ———
const TEMP = new THREE.Group(); scene.add(TEMP); TEMP.visible = false;
{ const m1 = toon('#5c6684', { emissive: new THREE.Color('#2a3050'), emissiveIntensity: 0.35, fog: false }), m2 = toon('#4c5474', { emissive: new THREE.Color('#222842'), emissiveIntensity: 0.35, fog: false });
  [[0, 0, 3.2], [-3.4, -0.6, 2.4], [3.5, -0.5, 2.6], [-1.6, 1.4, 2.3], [1.8, 1.3, 2.2], [-5.6, -1.0, 1.6], [5.8, -1.1, 1.7]].forEach(([x, y, r], i) => add(TEMP, new THREE.Mesh(esfera(r, 16, 12), i % 2 ? m1 : m2), x, y, 0, 0.12).scale.set(1.25, 0.7, 0.8)); }
const CHUVA = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(cil(0.045, 0.045, 1.5, 5), new THREE.MeshBasicMaterial({ color: '#a8bce0', fog: false })); TEMP.add(m); m.userData.x0 = (rnd(i * 3.1) - 0.5) * 11; m.userData.ph = rnd(i * 7.7); m.rotation.z = 0.18; return m; });
// a nuvem no ponto P (mundo), escala s, virada para a câmera; a chuva cai em ciclo (função PURA de t)
function tempestade(P, t, s = 1, chuva = 1) { TEMP.visible = true; TEMP.position.copy(P); TEMP.scale.setScalar(s); TEMP.rotation.set(0, yawDe(TEMP), 0);
  CHUVA.forEach(m => { const f = (t * 1.1 + m.userData.ph) % 1; m.visible = chuva > 0.5; m.position.set(m.userData.x0 + 0.27 * f * 3, -1.4 - f * 3.2, 0.4); }); TEMP.updateMatrixWorld(true); }
// ——— a MURALHA (x = 1200: "espada" e "nudez" sem arma nem corpo): a muralha alta com torres e o PORTÃO de madeira FECHADO; terra batida, morros ao fundo ———
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: terraTx('#cfb27e', 14) })), MW, 0, -10, 0);
  cidade(MW, -4.0, 1.3, 46, true); morros(MW, -95, 6, 170);
  const tab = textura('#7a4e2a', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(60,30,12,.25)' : 'rgba(255,220,170,.08)'; g.fillRect(i * 57, 0, 55, 512); g.fillStyle = 'rgba(40,20,8,.6)'; g.fillRect(i * 57 + 53, 0, 4, 512); } }, 1);
  const zP = -4.0 + 0.72 * 1.3 + 0.07, mad = toon('#ffffff', { map: tab });
  add(scene, new THREE.Mesh(box(2.6, 2.99, 0.08), mad), MW, 1.495, zP, 0.02);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.3, 24, 0, Math.PI), mad), MW, 2.99, zP + 0.041, 0);
  const ferro = toon('#3a3434'); for (const y of [0.7, 1.9]) add(scene, new THREE.Mesh(box(2.62, 0.12, 0.1), ferro), MW, y, zP + 0.02, 0.012);
  add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.06, 10), ferro), MW + 0.45, 1.3, zP + 0.07, 0.01).rotation.x = Math.PI / 2; }
const MURALHA_A = [[MW - 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38], [MW + 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38]];   // as TORRES (arestas verticais: regra 109)
// ——— o PENHASCO (x = 2000: "perigo", "altura" e "profundidade"): a parede de ROCHA alta, a BEIRADA estreita onde o fiel fica e o VALE lá embaixo (18 m), com um rio ———
{ const rochaTx = r => textura('#a08668', g => { for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '236,214,180' : '92,70,50'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 30, 4 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(70,50,36,.45)'; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = rnd(i * 9) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 60, y + 40 + rnd(i * 2) * 60); g.stroke(); } }, r);
  const parede = add(scene, new THREE.Mesh(box(18, 30, 2.2), toon('#ffffff', { map: rochaTx(4) })), PH, -3, -1.5, 0.05);
  const beira = add(scene, new THREE.Mesh(box(7, 0.6, 1.7), toon('#ffffff', { map: rochaTx(2) })), PH, -0.3, 0.45, 0.04);
  OBST.push({ m: beira, o: 'beirada' });
  const vale = add(scene, new THREE.Mesh(box(260, 0.1, 260), toon('#ffffff', { map: capim('#6a8a48', 60) })), PH, -18, 40, 0);
  const rio = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 200), toon('#ffffff', { map: textura('#3f86c8', g => { for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(230,245,255,${.2 + rnd(i) * .3})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y); g.stroke(); } }, 20), polygonOffset: true, polygonOffsetFactor: -2 }));
  rio.rotation.x = -Math.PI / 2; rio.rotation.z = 0.35; rio.position.set(PH + 3, -17.93, 30); scene.add(rio);
  for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(esfera(0.9 + rnd(i) * 0.6, 10, 8), toon(['#5f8a3c', '#6a9a46', '#4f7a34'][i % 3])), PH - 14 + rnd(i * 3.3) * 30, -17.2, 10 + rnd(i * 5.1) * 40, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(30, 26, 12), toon('#ffffff', { map: rochaTx(3) })), PH + s * 34, -5, 64, 0.05); }   // as paredes do outro lado do vale (ao fundo)
const BEIRA_Y = 0;
// ——— a TIGELA VAZIA da fome (barro, o fundo escuro e vazio virado para a câmera; nada dentro) ———
const TIG = new THREE.Group(); scene.add(TIG); TIG.visible = false;
{ const perfil = [[0.08, 0], [0.16, 0.014], [0.21, 0.07], [0.225, 0.13], [0.205, 0.13], [0.19, 0.075], [0.15, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
  add(TIG, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#c0743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  const fundo = add(TIG, new THREE.Mesh(new THREE.CircleGeometry(0.18, 28), toon('#6a3a1c')), 0, 0.032, 0, 0); fundo.rotation.x = -Math.PI / 2; }
// a tigela pousada na PALMA (concha) da mão sd de k: o fundo na palma, a boca inclinada para a câmera (o vazio à vista)
function tigelaNaMao(k, sd) { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.1); TIG.visible = true; TIG.position.set(P.x, P.y + 0.02, P.z); TIG.rotation.set(0, yawDe(TIG), 0); TIG.rotateX(0.62); TIG.updateMatrixWorld(true); segura('tigela', k, sd, H, '#c0743a'); return P; }
// ——— a ESCRIVANINHA de Paulo (casa, x = −200), ALTA (0,92 m) e AO LADO dele (nada entre a câmera e o corpo: regra 196 — ele escreve DE PÉ): o PERGAMINHO aberto EM BRANCO
//     (nenhuma letra: regra 20) com os dois rolos, a PENA na mão direita, a LAMPARINA na ponta e o VASINHO com o broto ("nem morte nem vida": a chama se APAGA, a luz
//     CONTINUA e o broto CRESCE) ———
const PQ = [KX + 0.3, 0.6];                       // Paulo, de pé
const ESCR = V3(PQ[0] + 0.66, 0, PQ[1] + 0.27), ESCR_H = 0.92;
const PERG = new THREE.Group(); scene.add(PERG);  // o pergaminho: a folha creme e os dois rolos (o da DIREITA anda para fechar: "fecha a porta")
const PERG_W = 0.26, PERG_D = 0.24;
const FOLHA = new THREE.Mesh(new THREE.PlaneGeometry(1, PERG_D), toon('#f4e8c8', { side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
const ROLO_E = new THREE.Mesh(cil(0.024, 0.024, PERG_D + 0.05, 14), toon('#e8d4a4')), ROLO_D = new THREE.Mesh(cil(0.024, 0.024, PERG_D + 0.05, 14), toon('#e8d4a4'));
const PENA = new THREE.Group(); scene.add(PENA); PENA.visible = false;
const LAMPA2 = new THREE.Group(); scene.add(LAMPA2);
const CHAMA2 = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.07, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
const BROTO2 = new THREE.Group(); scene.add(BROTO2);
{ const mad = toon('#7a5434'); add(scene, new THREE.Mesh(box(0.74, 0.05, 0.5), mad), ESCR.x, ESCR_H - 0.025, ESCR.z, 0.015);
  for (const [dx, dz] of [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]]) add(scene, new THREE.Mesh(box(0.05, ESCR_H - 0.05, 0.05), mad), ESCR.x + dx, (ESCR_H - 0.05) / 2, ESCR.z + dz, 0.01);
  FOLHA.rotation.x = -Math.PI / 2; PERG.add(FOLHA); contorno(FOLHA, 0.004);
  for (const R0 of [ROLO_E, ROLO_D]) { R0.rotation.x = Math.PI / 2; PERG.add(R0); contorno(R0, 0.006); }
  PERG.position.set(ESCR.x - 0.32, ESCR_H + 0.004, ESCR.z + 0.02);
  // a pena: haste fina escura e a pluma clara (comprida, achatada), com contorno
  add(PENA, new THREE.Mesh(cil(0.004, 0.006, 0.2, 6), toon('#4a3020')), 0, 0.1, 0, 0.004);
  add(PENA, new THREE.Mesh(elipG(0.022, 0.09, 0.006, 12, 8), toon('#f2eee6')), 0.008, 0.17, 0, 0.005);
  const barro2 = toon('#b8743a'); add(LAMPA2, new THREE.Mesh(elipG(0.1, 0.04, 0.07), barro2), 0, 0.04, 0, 0.01); add(LAMPA2, new THREE.Mesh(cil(0.025, 0.03, 0.05, 10), barro2), 0.1, 0.06, 0, 0.008);
  CHAMA2.position.set(0.1, 0.12, 0); LAMPA2.add(CHAMA2); LAMPA2.position.set(ESCR.x + 0.2, ESCR_H, ESCR.z - 0.1);
  const vaso = [[0.05, 0], [0.065, 0.01], [0.07, 0.09], [0.075, 0.1], [0.062, 0.1], [0.058, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(vaso, 20), toon('#c8663a', { side: THREE.DoubleSide })), ESCR.x + 0.06, ESCR_H, ESCR.z - 0.16, 0.008);
  add(scene, new THREE.Mesh(cil(0.058, 0.058, 0.01, 18), toon('#5a3a22')), ESCR.x + 0.06, ESCR_H + 0.09, ESCR.z - 0.16, 0);
  BROTO2.position.set(ESCR.x + 0.06, ESCR_H + 0.095, ESCR.z - 0.16);
  add(BROTO2, new THREE.Mesh(cil(0.006, 0.008, 0.1, 6), toon('#6aac3a')), 0, 0.05, 0, 0.004);
  for (const s of [-1, 1]) { const f = add(BROTO2, new THREE.Mesh(elipG(0.035, 0.012, 0.02), toon('#7cc04a')), s * 0.032, 0.1, 0, 0.004); f.rotation.z = s * 0.45; } }
// o pergaminho com a abertura a (1 = aberto, PERG_W entre os rolos; 0.12 = fechado, os rolos encostados); o rolo da direita é o que anda
function pergaminho(a) { const w = PERG_W * clamp(a, 0.13, 1); FOLHA.scale.set(w, 1, 1); FOLHA.position.set(w / 2, 0.002, 0); ROLO_E.position.set(0, 0.024, 0); ROLO_D.position.set(w, 0.024, 0); PERG.updateMatrixWorld(true); }
const roloD = () => ROLO_D.getWorldPosition(V3(0, 0, 0));
const chamaW2 = () => CHAMA2.getWorldPosition(V3(0, 0, 0));

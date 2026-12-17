// ═════════ [108] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) e ADEREÇOS 3D (nenhum recurso novo de desenho de personagem: regra 191) ═════════
const PH = 2000, MW = 1200;
// ——— MONTE (x = 0, de 099): a ESTRADA de terra onde o fiel fica (e anda em "futuro"), a FORTALEZA ao longe ("poderes") e o MURINHO velho de pedra que DESABA no fim ———
estrada(MX - 70, MX + 70, 0.55, 2.4);
cidade(MX - 62, -74, 1.0, 30, true);   // [rev 1] a fortaleza bem à esquerda e longe: nenhuma torre/quina atrás das cabeças na estrada (regra 109)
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
  { const n0 = scene.children.length; cidade(MW, -4.0, 1.3, 46, false);   // [rev 1] sem as casas atrás do muro (nenhuma quina atrás da cabeça em 23)
  scene.children.slice(n0).forEach(m => { if (m.isMesh && m.material.isMeshBasicMaterial && !m.material.map) m.visible = false; }); }   // o vão escuro da cidade fica ATRÁS do portão de madeira: não é desenhado (nem conta como vão)
  morros(MW, -95, 6, 170);
  const tab = textura('#7a4e2a', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(60,30,12,.25)' : 'rgba(255,220,170,.08)'; g.fillRect(i * 57, 0, 55, 512); g.fillStyle = 'rgba(40,20,8,.6)'; g.fillRect(i * 57 + 53, 0, 4, 512); } }, 1);
  const zP = -4.0 + 0.72 * 1.3 + 0.07, mad = toon('#ffffff', { map: tab });
  add(scene, new THREE.Mesh(box(2.6, 2.99, 0.08), mad), MW, 1.495, zP, 0.02);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.3, 24, 0, Math.PI), mad), MW, 2.99, zP + 0.041, 0);
  const ferro = toon('#3a3434'); for (const y of [0.28, 2.66]) add(scene, new THREE.Mesh(box(2.62, 0.12, 0.1), ferro), MW, y, zP + 0.02, 0.012);   // [rev 1] as faixas de ferro na canela e ACIMA da cabeça (nunca cruzando olhos/tronco: regra 70)
  add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.06, 10), ferro), MW - 0.45, 1.3, zP + 0.07, 0.01).rotation.x = Math.PI / 2; }
const MURALHA_A = [[MW - 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38], [MW + 4.2 * 1.3, -4.0 + 0.26, 3.38, 7.8, 3.38]];   // as TORRES (arestas verticais: regra 109)
// ——— o PENHASCO (x = 2000: "perigo", "altura" e "profundidade"): a parede de ROCHA alta, a BEIRADA estreita onde o fiel fica e o VALE lá embaixo (18 m), com um rio ———
{ // [rev 1] ROCHA (não madeira): pedras irregulares com junta escura e um realce claro; nenhum risco comprido vertical
  // [rev 2] a pedra EMENDÁVEL (cada pedra desenhada também deslocada ±512: nenhuma costura no ladrilho) e com UV em METROS por face (uvMundo): pedras do mesmo tamanho em toda face,
  //   nada esticado (lia taco de madeira)
  const rochaTx = () => textura('#b4a080', g => { for (let i = 0; i < 70; i++) { const cx = rnd(i * 7.3) * 512, cy = rnd(i * 13.1) * 512, R = 26 + rnd(i * 3.7) * 34, n = 6 + (i % 3);
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { if (cx + ox < -100 || cx + ox > 612 || cy + oy < -100 || cy + oy > 612) continue;
        g.beginPath(); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + rnd(i + k) * 0.5, rr = R * (0.7 + 0.3 * rnd(i * 5 + k)); const x = cx + ox + Math.cos(a) * rr, y = cy + oy + Math.sin(a) * rr * 0.8; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
        g.fillStyle = ['#cdb898', '#c2ac8c', '#d8c4a4', '#bca688'][i % 4]; g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(58,44,32,.75)'; g.stroke();
        g.beginPath(); g.arc(cx + ox - R * 0.2, cy + oy - R * 0.25, R * 0.45, 3.6, 5.2); g.lineWidth = 4; g.strokeStyle = 'rgba(236,222,196,.45)'; g.stroke(); } } }, 1);
  const uvMundo = (geo, lado) => { const p = geo.parameters, uv = geo.attributes.uv, dims = [[p.depth, p.height], [p.depth, p.height], [p.width, p.depth], [p.width, p.depth], [p.width, p.height], [p.width, p.height]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) { const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / lado, uv.getY(i) * dims[f][1] / lado); } uv.needsUpdate = true; return geo; };
  const pedra = (w, h, d) => uvMundo(box(w, h, d), 2.4);
  // [rev 2] o PENHASCO é o alto de um ROCHEDO: o fiel em cima, na BEIRA (z 1,3), terra batida atrás até o horizonte e a face de pedra caindo 26 m até o vale. Sem parede subindo
  //   atrás dele (lia prateleira de madeira) e sem beirada solta (a linha de trás dela encostava na cabeça)
  const rochedo = add(scene, new THREE.Mesh(pedra(400, 28, 100), toon('#ffffff', { map: rochaTx() })), PH, -14.02, 1.3 - 50, 0.05);   // comprido: as pontas ficam longe de toda vista
  add(scene, new THREE.Mesh(uvMundo(box(400, 0.1, 100), 5.7), toon('#ffffff', { map: terraTx('#b8a46a', 1) })), PH, -0.05, 1.3 - 50 - 0.01, 0);   // [rev 3] UV em metros: grão redondo, sem esticar (não lê palha)
  // [rev 1] o VALE fundo (26 m abaixo): campos em retalhos, um RIO paralelo à parede (atravessa as duas vistas de lado) e muitas árvores pequenas — a escala que lê "profundidade"
  // [rev 3] campos em RETALHOS SUAVES (manchas de borda esfumada, emendáveis ±512): nenhuma linha reta nem divisa dura (regra 107)
  const campos = textura('#7a9a52', g => { for (let i = 0; i < 46; i++) { const cx = rnd(i * 7) * 512, cy = rnd(i * 13) * 512, rx = 40 + rnd(i) * 70, ry = 30 + rnd(i * 3) * 50, c = ['138,170,90', '106,138,68', '160,168,90', '124,156,76', '176,168,104'][i % 5];
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const gr = g.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, 1); g.save(); g.translate(cx + ox, cy + oy); g.scale(rx, ry); g.translate(-(cx + ox), -(cy + oy));
        gr.addColorStop(0, `rgba(${c},.9)`); gr.addColorStop(0.55, `rgba(${c},.6)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.arc(cx + ox, cy + oy, 1, 0, 7); g.fill(); g.restore(); } } }, 10);
  add(scene, new THREE.Mesh(box(300, 0.1, 300), toon('#ffffff', { map: campos })), PH, -26, 60, 0);
  const rio = new THREE.Mesh(new THREE.PlaneGeometry(300, 5.5), toon('#ffffff', { map: textura('#4a96d8', g => { for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(230,245,255,${.25 + rnd(i) * .3})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y); g.stroke(); } }, 20), polygonOffset: true, polygonOffsetFactor: -2 }));
  rio.rotation.x = -Math.PI / 2; rio.position.set(PH, -25.93, 15); scene.add(rio);
  for (let i = 0; i < 70; i++) { const x = PH + (rnd(i * 3.3) - 0.5) * 140, z = 4 + rnd(i * 5.1) * 46; if (Math.abs(z - 15) < 4) continue; add(scene, new THREE.Mesh(esfera(1.2 + rnd(i) * 0.9, 10, 8), toon(['#4f7a34', '#5f8a3c', '#3f6a2c'][i % 3])), x, -25.2, z, 0.05); }
  }   // [rev 2] sem as paredes soltas do outro lado (liam caixas altas atrás da cabeça no 25a)
const BEIRA_Y = 0;
// ——— a TIGELA VAZIA da fome (barro, o fundo escuro e vazio virado para a câmera; nada dentro) ———
const TIG = new THREE.Group(); scene.add(TIG); TIG.visible = false;
{ const perfil = [[0.08, 0], [0.16, 0.014], [0.21, 0.07], [0.225, 0.13], [0.205, 0.13], [0.19, 0.075], [0.15, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
  add(TIG, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#c0743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  // [rev 1] o VAZIO: a boca inteira coberta por um disco de barro CLARO com sombra suave (nada de caldo escuro; nada atrás aparece por dentro da tigela)
  const cv = canvas(256, 256), g = cv.getContext('2d'), gr = g.createRadialGradient(150, 150, 10, 128, 128, 128); gr.addColorStop(0, '#e8b27a'); gr.addColorStop(0.7, '#dca06a'); gr.addColorStop(1, '#b8743e');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill();
  const boca = add(TIG, new THREE.Mesh(new THREE.CircleGeometry(0.205, 32), new THREE.MeshBasicMaterial({ map: tex(cv), fog: false })), 0, 0.118, 0, 0); boca.rotation.x = -Math.PI / 2; TIG.userData.boca = boca; }
// a tigela pousada na PALMA (concha) da mão sd de k: o fundo na palma, a boca inclinada para a câmera (o vazio à vista)
function tigelaNaMao(k, sd) { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.1); TIG.visible = true; TIG.position.set(P.x, P.y + 0.02, P.z); TIG.rotation.set(0, yawDe(TIG), 0); TIG.rotateX(0.62); TIG.updateMatrixWorld(true); segura('tigela', k, sd, H, '#c0743a'); return P; }
// ——— a ESCRIVANINHA de Paulo (casa, x = −200), ALTA (0,92 m) e AO LADO dele (nada entre a câmera e o corpo: regra 196 — ele escreve DE PÉ): o PERGAMINHO aberto EM BRANCO
//     (nenhuma letra: regra 20) com os dois rolos, a PENA na mão direita, a LAMPARINA na ponta e o VASINHO com o broto ("nem morte nem vida": a chama se APAGA, a luz
//     CONTINUA e o broto CRESCE) ———
const PQ = [KX + 0.3, 0.6];                       // Paulo, de pé
const ESCR = V3(PQ[0] + 0.66, 0, PQ[1] + 0.27), ESCR_H = 0.92;
const PERG = new THREE.Group(); scene.add(PERG);  // o pergaminho: a folha creme e os dois rolos (o da DIREITA anda para fechar: "fecha a porta")
const PERG_W = 0.34, PERG_D = 0.34;   // [rev 1] maior (≥ 10% da tela no plano 19) e de lado: os rolos ao comprido (lê pergaminho, não pãozinho)
const FOLHA = new THREE.Mesh(new THREE.PlaneGeometry(1, PERG_D), toon('#f4e8c8', { side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
const ROLO_E = new THREE.Mesh(cil(0.03, 0.03, PERG_D + 0.06, 16), toon('#e8d4a4')), ROLO_D = new THREE.Mesh(cil(0.03, 0.03, PERG_D + 0.06, 16), toon('#e8d4a4'));
const PUXA = [];   // os puxadores escuros nas pontas dos rolos (o desenho clássico do rolo)
const PENA = new THREE.Group(); scene.add(PENA); PENA.visible = false;
const LAMPA2 = new THREE.Group(); scene.add(LAMPA2);
// [rev 1] a CHAMA ondulada (gota com a ponta torta), duas camadas, sempre virada para a câmera
const chamaGeo = (w, h) => { const S = new THREE.Shape(); S.moveTo(0, 0); S.bezierCurveTo(w, 0, w * 1.1, h * 0.45, w * 0.35, h * 0.7); S.bezierCurveTo(w * 0.1, h * 0.82, w * 0.45, h * 0.92, w * 0.12, h);
  S.bezierCurveTo(-w * 0.5, h * 0.8, -w * 1.15, h * 0.45, -w * 0.9, h * 0.18); S.bezierCurveTo(-w * 0.7, 0, -w * 0.3, 0, 0, 0); return new THREE.ShapeGeometry(S, 16); };
const CHAMA2 = new THREE.Group();
{ const fora = new THREE.Mesh(chamaGeo(0.028, 0.085), new THREE.MeshBasicMaterial({ color: '#ff9a2a', fog: false, side: THREE.DoubleSide })), dentro = new THREE.Mesh(chamaGeo(0.014, 0.045), new THREE.MeshBasicMaterial({ color: '#ffe680', fog: false, side: THREE.DoubleSide }));
  const tinta = new THREE.Mesh(chamaGeo(0.034, 0.096), new THREE.MeshBasicMaterial({ color: INK, fog: false, side: THREE.DoubleSide })); tinta.position.set(0, -0.006, -0.002); dentro.position.set(0, 0.004, 0.002);
  CHAMA2.add(tinta); CHAMA2.add(fora); CHAMA2.add(dentro); }
// [rev 1] a LUZ DE DEUS no insert: um RAIO creme-claro que desce de FORA do quadro (de cima) sobre o broto — outra forma (faixa alongada) e outra cor (branco-creme) que a luz da lamparina (laranja, redonda)
const RAIO = (() => { const c = canvas(64, 512), g = c.getContext('2d'); for (let y = 0; y < 512; y++) { const a = 0.85 * Math.min(1, (512 - y) / 120) * Math.min(1, y / 40 + 0.4);
    const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,250,232,0)'); gr.addColorStop(0.5, `rgba(255,250,232,${a})`); gr.addColorStop(1, 'rgba(255,250,232,0)'); g.fillStyle = gr; g.fillRect(0, y, 64, 1); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 1.5), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  m.geometry.translate(0, 0.75, 0); m.visible = false; scene.add(m); return m; })();
function raioSobre(P, o) { RAIO.visible = o > 0.01; if (!RAIO.visible) return; RAIO.position.copy(P); RAIO.quaternion.copy(cam.quaternion); RAIO.rotateZ(0.22); RAIO.material.opacity = o; RAIO.updateMatrixWorld(true); }
const raioTopo = () => RAIO.localToWorld(V3(0, 1.5, 0));
const BROTO2 = new THREE.Group(); scene.add(BROTO2);
const TINT = V3(ESCR.x + 0.0, 0, ESCR.z + 0.19);
{ const mad = toon('#7a5434'); add(scene, new THREE.Mesh(box(0.74, 0.05, 0.5), mad), ESCR.x, ESCR_H - 0.025, ESCR.z, 0.015);
  for (const [dx, dz] of [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]]) add(scene, new THREE.Mesh(box(0.05, ESCR_H - 0.05, 0.05), mad), ESCR.x + dx, (ESCR_H - 0.05) / 2, ESCR.z + dz, 0.01);
  FOLHA.rotation.x = -Math.PI / 2; PERG.add(FOLHA); contorno(FOLHA, 0.004);
  for (const R0 of [ROLO_E, ROLO_D]) { R0.rotation.x = Math.PI / 2; PERG.add(R0); contorno(R0, 0.006); }
  for (const R0 of [ROLO_E, ROLO_D]) for (const s2 of [-1, 1]) { const p2 = new THREE.Mesh(esfera(0.022, 10, 8), toon('#6a4026')); p2.position.set(0, s2 * (PERG_D / 2 + 0.04), 0); R0.add(p2); PUXA.push(p2); }
  PERG.position.set(ESCR.x - 0.12, ESCR_H + 0.004, ESCR.z - 0.2); PERG.rotation.y = -Math.PI / 2;   // abre para +z (para a câmera): o rolo da FRENTE é o que anda
  // a pena: haste fina escura e a pluma clara (comprida, achatada), com contorno
  add(PENA, new THREE.Mesh(cil(0.004, 0.006, 0.2, 6), toon('#4a3020')), 0, 0.1, 0, 0.004);
  add(PENA, new THREE.Mesh(elipG(0.022, 0.09, 0.006, 12, 8), toon('#f2eee6')), 0.008, 0.17, 0, 0.005);
  // [rev 1] a LAMPARINA de barro clássica: corpo redondo baixo com o furo de óleo em cima, o BICO comprido para a direita (a chama sai da ponta) e a alça atrás
  const barro2 = toon('#b8743a'), perfL = [[0, 0], [0.045, 0.004], [0.07, 0.022], [0.066, 0.04], [0.03, 0.052], [0.022, 0.046], [0, 0.046]].map(([x, y]) => new THREE.Vector2(x, y));
  add(LAMPA2, new THREE.Mesh(new THREE.LatheGeometry(perfL, 22), barro2), 0, 0, 0, 0.006);
  add(LAMPA2, new THREE.Mesh(cil(0.012, 0.012, 0.004, 12), toon('#3a2214')), 0, 0.05, 0, 0);
  const bico = add(LAMPA2, new THREE.Mesh(cil(0.016, 0.026, 0.09, 12), barro2), 0.095, 0.03, 0, 0.006); bico.rotation.z = Math.PI / 2;
  add(LAMPA2, new THREE.Mesh(cil(0.017, 0.017, 0.012, 12), toon('#7a4a24')), 0.14, 0.036, 0, 0.004);
  const alca = add(LAMPA2, new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 8, 14, Math.PI), barro2), -0.072, 0.03, 0, 0.004); alca.rotation.z = Math.PI / 2;
  CHAMA2.position.set(0.14, 0.04, 0); LAMPA2.add(CHAMA2); LAMPA2.position.set(ESCR.x + 0.12, ESCR_H, ESCR.z + 0.1);
  const vaso = [[0.05, 0], [0.065, 0.01], [0.07, 0.09], [0.075, 0.1], [0.062, 0.1], [0.058, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(vaso, 20), toon('#c8663a', { side: THREE.DoubleSide })), ESCR.x + 0.27, ESCR_H, ESCR.z - 0.1, 0.008);
  add(scene, new THREE.Mesh(cil(0.058, 0.058, 0.01, 18), toon('#5a3a22')), ESCR.x + 0.27, ESCR_H + 0.09, ESCR.z - 0.1, 0);
  BROTO2.position.set(ESCR.x + 0.27, ESCR_H + 0.095, ESCR.z - 0.1);
  add(scene, new THREE.Mesh(cil(0.03, 0.036, 0.05, 14), toon('#3a2a3a')), TINT.x, ESCR_H + 0.025, TINT.z, 0.005);   // [rev 1] o TINTEIRO (a pena fica em pé nele quando ele não escreve)
  add(BROTO2, new THREE.Mesh(cil(0.006, 0.008, 0.1, 6), toon('#6aac3a')), 0, 0.05, 0, 0.004);
  for (const s of [-1, 1]) { const f = add(BROTO2, new THREE.Mesh(elipG(0.035, 0.012, 0.02), toon('#7cc04a')), s * 0.032, 0.1, 0, 0.004); f.rotation.z = s * 0.45; } }
// o pergaminho com a abertura a (1 = aberto, PERG_W entre os rolos; 0.12 = fechado, os rolos encostados); o rolo da direita é o que anda
function pergaminho(a) { const w = PERG_W * clamp(a, 0.18, 1); FOLHA.scale.set(w, 1, 1); FOLHA.position.set(w / 2, 0.002, 0); ROLO_E.position.set(0, 0.03, 0); ROLO_D.position.set(w, 0.03, 0); PERG.updateMatrixWorld(true); }
const roloD = () => ROLO_D.getWorldPosition(V3(0, 0, 0));
const chamaW2 = () => CHAMA2.getWorldPosition(V3(0, 0, 0));

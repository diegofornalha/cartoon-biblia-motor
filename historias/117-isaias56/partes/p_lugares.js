// ═════════ [110] LUGARES ═════════
// ——— a RUA da região de Tiro e Sidom (x = 1600, a casa de barro de 105 = a CASA DA CANANEIA, a porta em PORTA_C): a muralha ao fundo SEM torres e SEM as casas por cima
//     (só o portão: regras 109/120), palmeiras e oliveiras longe das cabeças. As quinas da casa, os lados da PORTA e os do PORTÃO entram na checagem da aresta (R1) ———
const PORTA_A = [PORTA_C.x, PORTA_C.z, 1.3, 2.3, 0.05];
const GX_H = TORRES_HON ? HX + 4 : HX - 12;   // (o caso arestaTorre põe o portão e as torres de volta onde eram reprovados)
//   // [revisão v111 · regra 109] o PORTÃO da muralha longe da rua (em HX + 4 o arco escuro ficava atrás das cabeças nos planos 04–11)
const PORTAO_H = [GX_H, -29.28, 2.0, 2.1, 0.06];
const ARCOS_H = [[GX_H, -29.24]];   // [revisão v111] o vão escuro do portão (o retângulo + o arco em z −29,24) entra na AUDIT do arco (A1)
const TORRES_H = [-1, 1].map(sg => [GX_H + sg * 4.2, -29.8, 2.6, 6.0, 2.6]);
const MURO_H = [TORRES_HON ? HX + 4 : HX - 12, -30, MURO_L, 4.75, 1.4];   // [revisão v111 3] a MURALHA (com as ameias) entra nas ARESTAS: as pontas não podem cair sobre cabeça nenhuma
CASAS_A.push(CASA_C, PORTA_A, PORTAO_H, MURO_H, ...(TORRES_HON ? TORRES_H : []));
const RX = HX + 8.0, RZ0 = 0.4;   // o trecho da RUA onde Jesus passa e ela se ajoelha (à direita da casa: nenhuma quina atrás das cabeças)
// ——— o QUARTO (x = −900, de 105): a MESA da casa no canto do fundo à direita (tampo de madeira com a toalha clara caída na frente, o PÃO e a tigela em cima)
//     e o CACHORRINHO da casa; as MIGALHAS caem da BORDA DA MESA até o chão (nunca de boca nenhuma: pedido + regras 12/107) ———
const MESA_Q = V3(TX + 2.3, 0, -2.15), MESA_QH = 0.74, MESA_QD = 0.66;   // o centro do tampo (1,2 × 0,66 m); a borda da FRENTE em z = MESA_Q.z + 0,33
const MESA_G = new THREE.Group(); scene.add(MESA_G);
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(200,120,60,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_G, new THREE.Mesh(box(1.2, 0.06, MESA_QD), mad), MESA_Q.x, MESA_QH - 0.03, MESA_Q.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_G, new THREE.Mesh(box(0.07, MESA_QH - 0.06, 0.07), mad), MESA_Q.x + sx * 0.53, (MESA_QH - 0.06) / 2, MESA_Q.z + sz * 0.26, 0.015);
  add(MESA_G, new THREE.Mesh(box(0.9, 0.012, MESA_QD + 0.02), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH + 0.006, MESA_Q.z, 0.008);              // a toalha no tampo
  add(MESA_G, new THREE.Mesh(box(0.9, 0.16, 0.012), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH - 0.07, MESA_Q.z + MESA_QD / 2 + 0.012, 0.008);   // a aba caída na frente
  const pao = new THREE.Group(); MESA_G.add(pao); pao.position.set(MESA_Q.x + 0.12, MESA_QH + 0.05, MESA_Q.z + 0.08); pao.rotation.y = 0.3;   // o PÃO achatado, dourado-castanho, com cortes (regra 137)
  add(pao, new THREE.Mesh(elipG(0.17, 0.06, 0.12, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
  for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.025, 0.012, 0.14), toon('#f0d090')), s * 0.07, 0.055, 0, 0);
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_G, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_Q.x - 0.3, MESA_QH + 0.012, MESA_Q.z - 0.06, 0.01); }
// o CACHORRINHO (fofo: cabeça grande e redonda, focinho claro, olhos com brilho, orelhas caídas, rabinho que abana); ry = 0 olha para +x. come 0..1 = a cabeça desce até o chão
const SOMBRA_C = new THREE.MeshBasicMaterial({ color: '#2a1a10', transparent: true, opacity: 0.25, depthWrite: false });
function mkCachorrinho(cor, claro, escuro) {
  const G = new THREE.Group(); scene.add(G); const c1 = toon(cor), c2 = toon(claro), c3 = toon(escuro), esc = toon('#2a1c18');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.012; sombra.scale.set(1.05, 0.5, 1); G.add(sombra);
  add(G, new THREE.Mesh(esfera(1, 20, 14), c1), -0.02, 0.36, 0, 0.025).scale.set(0.30, 0.19, 0.19);   // o corpo roliço
  add(G, new THREE.Mesh(esfera(1, 16, 10), c2), 0.04, 0.30, 0, 0).scale.set(0.22, 0.12, 0.16);         // a barriga clara
  const pernas = []; for (const [dx, dz] of [[-0.18, 0.1], [-0.18, -0.1], [0.16, 0.1], [0.16, -0.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.26, dz); G.add(p);
    add(p, new THREE.Mesh(cil(0.055, 0.05, 0.24, 10), c1), 0, -0.12, 0, 0.012); add(p, new THREE.Mesh(esfera(0.062, 12, 10), c2), 0.012, -0.235, 0, 0.008).scale.set(1.2, 0.8, 1.1); pernas.push(p); }
  const N = new THREE.Group(); N.position.set(0.20, 0.46, 0); G.add(N);   // o PESCOÇO (pivô da cabeça)
  const Hd = new THREE.Group(); Hd.position.set(0.10, 0.08, 0); N.add(Hd);
  add(Hd, new THREE.Mesh(esfera(0.19, 20, 16), c1), 0, 0, 0, 0.016);
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), c2), 0.15, -0.06, 0, 0.012).scale.set(0.10, 0.075, 0.095);   // o focinho claro
  add(Hd, new THREE.Mesh(esfera(0.034, 10, 8), esc), 0.245, -0.035, 0, 0.006);                                // o nariz
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 12, 10), c3), -0.09, -0.02, s * 0.15, 0.01); o.scale.set(0.06, 0.13, 0.035); o.rotation.x = s * 0.3;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(0.045, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.145, 0.06, s * 0.095, 0.006);   // o olho (branco)
    add(Hd, new THREE.Mesh(esfera(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), 0.17, 0.065, s * 0.1, 0);              // a pupila
    add(Hd, new THREE.Mesh(esfera(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.19, 0.08, s * 0.105, 0); }        // o brilho do olho
  const rabo = new THREE.Group(); rabo.position.set(-0.30, 0.42, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.08, 0.06, 0), V3(-0.12, 0.14, 0), V3(-0.08, 0.2, 0)]), 12, 0.03, 8, false), c1), 0, 0, 0, 0.01);
  G.visible = false; return { G, N, H: Hd, pernas, rabo }; }
const CAO = mkCachorrinho('#c8945a', '#f6e6c8', '#8a5a34');
const CAO_P = V3(MESA_Q.x - 0.24, 0, MESA_Q.z + 0.44), CAO_S = 0.62;   // no chão, junto da borda da mesa (o tampo por cima dele), de PERFIL para a câmera do insert (regra 186)
let _cao = null;   // AUDIT: o cachorrinho neste quadro ({ boca, come })
// come 0..1: a cabeça desce até o chão (comendo); mord = a mordiscada (0..1); olha = a cabeça erguida para a mesa
function cachorrinho(t, ry, come = 0, olha = 0, passo = 0) { const C = CAO; C.G.visible = true; C.G.position.copy(CAO_P); C.G.position.x += 0.16 * Math.cos(ry) * passo; C.G.position.z -= 0.16 * Math.sin(ry) * passo;   // passo 0..1: um passinho de 16 cm até as migalhas
  const trota = passo > 0.01 && passo < 0.99; C.pernas.forEach((p, i) => p.rotation.set(0, 0, trota ? 0.45 * Math.sin(t * 22 + (i === 0 || i === 3 ? 0 : Math.PI)) : 0)); C.G.rotation.set(0, ry, 0); C.G.scale.setScalar(CAO_S);
  const mord = come > 0.95 ? 0.5 + 0.5 * Math.sin(t * 13) : 0;
  C.N.rotation.set(0, 0, -1.05 * come - 0.08 * mord + 0.35 * olha);   // ao comer o pescoço ESTICA para a frente (o focinho chega às migalhas) C.H.rotation.set(0, 0, 0.25 * come);
  C.rabo.rotation.set(0, Math.sin(t * 11) * 0.45, 0); C.G.updateMatrixWorld(true);
  const boca = C.H.localToWorld(V3(0.24, -0.09, 0)); _cao = { boca, come }; return boca; }
// as MIGALHAS da MESA: cada uma escorrega da borda da frente do tampo e CAI até o chão, na frente do focinho; o cachorrinho come as que já estão no chão (somem sob o focinho)
const MIG_DT = [0, 0.07, 0.11, 0.2, 0.24, 0.33, 0.38, 0.46];   // [revisão v111 3 · regra 35] intervalos DESIGUAIS (nada de colar em fila)
const MIG_MESA = Array.from({ length: 8 }, (_, i) => ({ t0: 45.04 + MIG_DT[i], x: MESA_Q.x + [0.17, 0.30, 0.21, 0.27, 0.19, 0.32, 0.24, 0.28][i], vx: [0, 0.03, -0.01, 0.02, 0, 0.02, 0.01, -0.02][i], dz: 0.03 + 0.14 * rnd(i * 5 + 2), come: 46.9 + i * 0.2 }));   // espalhadas em x e em z, cada uma com um desvio de lado na queda   // todas caem ANTES de ele baixar a cabeça (nada cai junto do focinho)
function migalhasMesa(t, boca) { _migReg = []; MIG_MESA.forEach((g, i) => { const m = MIGALHAS[i], a = t - g.t0; if (a < 0 || t >= g.come) return;
  const zb = MESA_Q.z + MESA_QD / 2 + 0.03, y0 = MESA_QH + 0.025, tq = Math.sqrt((y0 - 0.02) / 4.9), k = Math.min(1, a / tq);
  const y = Math.max(0.02, y0 - 4.9 * a * a), x = g.x + g.vx * k, z = zb + g.dz * k;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(i, i * 2, i * 3); m.userData.o = V3(g.x, y0, zb); m.userData.mesa = true; m.updateMatrixWorld(); _migReg.push(m); }); }
// ═════════ [115] LUGARES NOVOS ═════════
// ——— a MESA na rua (x = RX): Jesus COME com os publicanos (de pé, atrás do tampo: ninguém sentado, regra 196): pães achatados com cortes (regra 137), a tigela, uvas e um jarro ———
const MESA_R = V3(RX + 0.35, 0, 0.95), MESA_RH = 0.62;   // [117] a BANCA do sábado é baixa (0,62 m): o vendedor apoia as mãos no tampo com os braços quase retos, cada mão do seu lado (regras 77/188)
const MESA_RG = new THREE.Group(); scene.add(MESA_RG); MESA_RG.visible = false;
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(60,110,170,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_RG, new THREE.Mesh(box(1.9, 0.06, 0.7), mad), MESA_R.x, MESA_RH - 0.03, MESA_R.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_RG, new THREE.Mesh(box(0.07, MESA_RH - 0.06, 0.07), mad), MESA_R.x + sx * 0.86, (MESA_RH - 0.06) / 2, MESA_R.z + sz * 0.28, 0.015);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.012, 0.72), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH + 0.006, MESA_R.z, 0.008);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.2, 0.012), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH - 0.09, MESA_R.z + 0.37, 0.008);
  // [117] a mercadoria toda na metade DIREITA: a esquerda do tampo fica livre para as mãos do vendedor
  for (const [dx, dz, ry] of [[0.08, 0.12, 0.3], [0.32, -0.02, -0.4], [0.62, 0.14, 0.9]]) { const pao = new THREE.Group(); MESA_RG.add(pao); pao.position.set(MESA_R.x + dx, MESA_RH + 0.05, MESA_R.z + dz); pao.rotation.y = ry;
    add(pao, new THREE.Mesh(elipG(0.15, 0.055, 0.11, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
    for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.022, 0.012, 0.12), toon('#f0d090')), s * 0.06, 0.05, 0, 0); }
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_RG, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_R.x + 0.45, MESA_RH + 0.012, MESA_R.z + 0.2, 0.01);
  for (let i = 0; i < 9; i++) add(MESA_RG, new THREE.Mesh(esfera(0.03, 10, 8), toon('#6a3a7a')), MESA_R.x + 0.18 + (i % 3) * 0.05 + (i > 5 ? 0.02 : 0), MESA_RH + 0.04 + Math.floor(i / 3) * 0.035, MESA_R.z + 0.18 - (i % 2) * 0.04, 0.006);
  add(MESA_RG, new THREE.Mesh(cil(0.07, 0.1, 0.26, 12), toon('#c06a3a')), MESA_R.x + 0.8, MESA_RH + 0.13, MESA_R.z - 0.05, 0.012); }
// ——— o PASTO da parábola (x = PX = −40, no capim do monte de 087, longe das oliveiras dele): o REBANHO, o BARRANCO de pedras onde a ovelha se perde (x ≈ PX − 14)
//     e a CASA do pastor com a dos vizinhos (x ≈ PX + 12). Tudo no tom DOURADO da parábola (moldura: regra 59) ———
const PX = -40;
const PEDRAS_C = V3(PX - 14, 0, -0.6);      // onde a ovelha perdida fica (entre as pedras e o arbusto: presa, sem ferimento)
// [115] a casa LARGA: a parede lisa atrás dele e dos vizinhos no 15/16/17; as quinas e a porta ficam fora do quadro (regras 109/181)
const CASA_P = [PX + 17.85, -6.5, 12.5, 2.7, 2.8, '#e6cfa6'], CASA_V = [PX + 17.2, -4.4, 3.6, 3.0, 3.0, '#e2c69a'];
// [revisão 1 · 6] as PORTAS de verdade (a parede lisa lia como muro): o vão escuro, o BATENTE de madeira (dois montantes e a verga, saltados da parede) e a FOLHA de
//   tábuas entreaberta (girada para fora na dobradiça); a do pastor à direita dele (x = CASA_PP + 1,45) e a dos vizinhos mais à esquerda (o 15b)
const PORTA_P = [PX + 17.45, -5.07, 0.95, 1.6, 0.05], PORTA_V = [PX + 12.4, -5.07, 0.95, 1.6, 0.05];   // [revisão 2 · 6] (e a casa 1,5 m mais comprida à direita: a quina longe da cabeça dele no 17) 0,8 m mais à esquerda: no 15b as duas portas ficam inteiras FORA da moldura   // portas BAIXAS (1,6 m) de casa simples
const BATENTES = [];
function portaBatente([x, z, w, h], abre, lado) { const g = new THREE.Group(); scene.add(g); const mad = toon('#7a5434'), fol = toon('#a8743e'), risca = toon('#6a4426');
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(box(0.13, h + 0.12, 0.16), mad), x + s * (w / 2 + 0.065), (h + 0.12) / 2, z + 0.06, 0.02); BATENTES.push([x + s * (w / 2 + 0.065), z + 0.06, 0.13, h + 0.12, 0.16]); }
  add(g, new THREE.Mesh(box(w + 0.42, 0.16, 0.2), mad), x, h + 0.14, z + 0.07, 0.02); BATENTES.push([x, z + 0.07, w + 0.42, h + 0.22, 0.2]);
  const piv = new THREE.Group(); g.add(piv); piv.position.set(x + lado * w / 2, 0, z + 0.04); piv.rotation.y = lado * abre;   // a dobradiça no montante do lado 'lado'
  add(piv, new THREE.Mesh(box(w * 0.92, h - 0.04, 0.05), fol), -lado * w * 0.46, (h - 0.04) / 2, 0.03, 0.015);
  for (const f of [-0.25, 0, 0.25]) add(piv, new THREE.Mesh(box(0.025, h - 0.12, 0.012), risca), -lado * w * 0.46 + f * w * 0.92, (h - 0.04) / 2, 0.06, 0);
  return g; }
{ for (const [x, z, w, h, d, c] of [CASA_P]) { add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: barro })), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.18, d + 0.2), toon('#b8925a')), x, h + 0.09, z, 0.03); }
  for (const [x, z, w, h] of [PORTA_P, PORTA_V]) add(scene, new THREE.Mesh(box(w, h, 0.05), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), x, h / 2, z, 0);   // o vão escuro (a casa por dentro)
  portaBatente(PORTA_P, 1.0, 1); portaBatente(PORTA_V, 0.9, -1);
  CASAS_A.push(CASA_P, PORTA_P, PORTA_V, ...BATENTES);   // [115] só a casa do pastor (a 2ª casa punha quinas atrás das cabeças dos vizinhos: regra 109)
  // o barranco: um morrote de capim atrás das pedras ("montanha"), pedras grandes e arbustos
  const mor = add(scene, new THREE.Mesh(elipG(6.5, 2.6, 4.2, 28, 16), toon('#ffffff', { map: capim('#9aae5a', 4) })), PX - 17.5, -0.4, -6.2, 0);
  rocha(PX - 15.3, -1.5, 0.75, 1, 0.8); rocha(PX - 12.6, -1.9, 0.6, 2, 0.75); rocha(PX - 16.6, -3.4, 0.9, 3, 0.8); rocha(PX - 11.0, -3.8, 0.7, 5, 0.8);
  arbusto(PX - 13.9, -1.75, 1.0); arbusto(PX - 17.8, -2.2, 1.1); arbusto(PX - 10.0, -2.6, 0.9);
  oliveira(PX - 6.5, -9.0, 1.0); oliveira(PX + 6.0, -10.5, 1.1); arbusto(PX + 3.5, -6.5, 1.0); }
// ——— as OVELHAS (de 070, vindas de 043-bom-pastor, aprovadas): lã em nuvem, cara escura, orelhas de lado. [115] carregada = as pernas penduradas para BAIXO (PERNA_C) ———
const PERNA_OV = '#efe4cc', CASCO_OV = '#1e1820';   // [revisão 2 · 1] a perna e o casco da ovelha perdida (no corpo e nas PATAS)
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036', perna = cara) {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara), Cp = perna === cara ? C : toon(perna);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p); p.userData.base = [dx, 0.38, dz];
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), Cp), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo, sombra };
}
// bicho(a, x, z, ry, t, q): q.walk (fase do passo), q.cab (cabeça baixa 0..1: pastando), q.vira, q.s (escala), q.y (altura), q.carrega 0..1 (as pernas penduradas
//   para BAIXO, de perfil: PERNA_C), q.semPernas (as pernas dela somem: nos ombros quem aparece são as PATAS da frente do peito), q.bale 0..1 (a cabeça erguida chamando)
// [revisão 1 · 4] as pernas da ovelha CARREGADA ficam PENDURADAS PARA BAIXO, de perfil (nunca apontadas para a câmera: viravam cilindros pretos de ponta), o par da frente
//   em x +0,30 e o de trás em x −0,55 (fora do contorno do manto, dos dois lados), para as mãos do cartão ficarem desenhadas POR CIMA delas
const PERNA_LEN = 0.37, PERNA_ERGUE = 0.07;   // [r3 · 1] do pivô à sola do casco; quanto o par que avança sobe (local)
const PERNA_C = [0.36, 0.38, 0.05, 0, 0.60, -0.45];   // x da frente, y do pivô, z (o par lado a lado), giro para a frente (0), abertura, x de trás
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1, y = 0, pernas = 0, carrega = 0, bale = 0, semPernas = false } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = y < 0.05;
  // [r3 · 1] o PASSO em PARES DIAGONAIS (0+3 e 1+2): o par de APOIO varre para trás COM o casco no chão (o corpo desce o que o giro sobe: nunca flutua) e o outro par
  //   avança ERGUIDO; em todo quadro ≥ 2 cascos no chão (na troca, os 4). A sombra fica no chão.
  const th = walk === null ? 0 : Math.sin(walk) * 0.5, desce = walk === null ? 0 : PERNA_LEN * (1 - Math.cos(th));
  a.pernas.forEach((p, i) => { const [bx, by, bz] = p.userData.base, fr = i >= 2, par = i === 0 || i === 3 ? 1 : -1; p.visible = !semPernas;
    const ergue = walk === null ? 0 : PERNA_ERGUE * Math.max(0, par * Math.cos(walk));   // avançando (o giro cresce para a frente) = no ar
    p.position.set(lerp(bx, fr ? PERNA_C[0] : PERNA_C[5], carrega), lerp(by, PERNA_C[1], carrega) - desce + ergue, lerp(bz, i % 2 ? -PERNA_C[2] : PERNA_C[2], carrega));
    p.rotation.set(-PERNA_C[3] * carrega, 0, walk === null ? lerp(pernas * Math.sin(t * 9 + i * 1.7) * 0.25, fr ? PERNA_C[4] : -PERNA_C[4], carrega) : par * th); });
  a.corpo.position.y = -desce;
  a.H.position.set(0.36, 0.74 - desce - 0.18 * cab + 0.06 * bale, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + 0.35 * bale + Math.sin(t * 1.3 + x * 3) * 0.05);
  a.rabo.position.y = 0.62 - desce + Math.sin(t * 7 + x) * 0.015;
  a.G.updateMatrixWorld(true);
}
// a OVELHA PERDIDA (a protagonista: branquinha, a cara um pouco mais clara para ler de longe) e o REBANHO ("cem" / "noventa e nove": manchas de cor variadas, em
//   bolo IRREGULAR, nunca em fila: regra 35)
const OVELHA_P = ovelha('#fffcf4', '#7a6266', PERNA_OV);   // [revisão 2 · 1] as pernas CLARAS em TODOS os planos (08, 12, 13–17): as mesmas das PATAS   // [revisão 1 · 4] a cara MAIS CLARA (a escura de longe virava uma bola preta com um ponto branco)
const REB_N = 34, REB_CORES = ['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#d8b888', '#f6f0e2', '#b8885a', '#fffaf2', '#efe6d2'];
const REBANHO = Array.from({ length: REB_N }, (_, i) => ovelha(REB_CORES[i % REB_CORES.length]));
const REB0 = V3(PX - 1.2, 0, -3.8);   // o centro do rebanho
const REB_S = 0.80;   // [revisão 1] o rebanho e a ovelha perdida (OV_S 0,65) menores: a ovelha carregada passa a ≤ 35% da altura do pastor (o PEGAR de 107 com dono); regra 157: 5% de diferença
// [revisão 1 · 12] o REBANHO em BOLO irregular: cada ovelha virada para um lado qualquer (0–360°), e nenhuma trinca A → B → C com passos iguais (± 20%), virando ≤ 35° e
//   viradas para o mesmo lado (± 35°): a "lagarta" (fila reta ou curva) do v116 não pode nascer (a O3 confere na tela)
const REB_SEMENTES = [0, 1013, 2027, 3041, 4057, 5077, 6089, 7103, 8111, 9127];   // [r3 · 3] as sementes tentadas no sorteio do rebanho
const REB_POS = (() => { const out = []; let i = 0; const dA = (a, b) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
  const lagarta = c => { const all = [...out, c]; for (const A of all) for (const B of all) for (const C of all) { if (A === B || B === C || A === C || (A !== c && B !== c && C !== c)) continue;
      const d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]); if (d1 > 1.5 || Math.abs(d2 - d1) > 0.2 * d1) continue;
      if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [revisão 2 · 7] um BOLO cheio no quadro do 07: cada ovelha sorteada num BOLO de borda irregular (sem arco liso) na TELA do 07 (a câmera do meio do plano) e levada ao chão; sem buraco no meio e
  //   nenhuma COLUNA/fila de 4 alinhadas NA TELA (qualquer lado para onde olhem; perto do fundo as filas de profundidade viram colunas): a O3b confere na tela
  const ax = REB0.x + 0.4, az = REB0.z + 0.6, Cy = 0.6 + 3.35, Cz = az + 8.45, fl = Math.hypot(3.35, 8.45), fy = -3.35 / fl, fz = -8.45 / fl, uy = -fz, uz = fy;
  const tela = (x, z) => { const ry = 0.3 - Cy, rz = z - Cz, dp = ry * fy + rz * fz; return [(x - ax) / (dp * 0.2047) * 540, (ry * uy + rz * uz) / (dp * 0.364) * 960]; };
  const fila4 = c => { const all = [...out, c].map(p => tela(p[0], p[1])), ci = all.length - 1;
    for (let a = 0; a < all.length; a++) for (let d = 0; d < all.length; d++) { if (a === d) continue; const A = all[a], D = all[d], L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < 60 || L > 520) continue;
      const ux = (D[0] - A[0]) / L, uy2 = (D[1] - A[1]) / L, em = all.map((B, k) => [k, (B[0] - A[0]) * ux + (B[1] - A[1]) * uy2, Math.abs((B[0] - A[0]) * uy2 - (B[1] - A[1]) * ux)]).filter(([, t, p]) => t >= -1 && t <= L + 1 && p < 0.30 * 95);
      if (em.length >= 4 && em.some(([k]) => k === ci)) return true; } return false; };
  // a LAGARTA da O3 medida na TELA do 07 (a O3 confere na tela; a do chão não basta: a perspectiva encurta as distâncias de profundidade)
  const lagT = c => { const all = [...out, c].map(p => { const s0 = tela(p[0], p[1]), s1 = tela(p[0] + 0.3 * Math.cos(p[2]), p[1] - 0.3 * Math.sin(p[2])); return [s0[0], -s0[1], Math.atan2(-(s1[1] - s0[1]), s1[0] - s0[0])]; }), ci = all.length - 1;
    for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci)) continue; const A = all[a], B = all[b], C = all[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
      if (d1 > 220 || Math.abs(d2 - d1) > 0.2 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [r3 · 3] a LINHA de 3 com as ovelhas viradas para QUALQUER lado (a O3c), medida na TELA de cada câmera onde o rebanho aparece (07 no começo/meio/fim, 08 e 09), com
  //   folga sobre a O3c (passos iguais ± 17%, virando ≤ 33°, passo até 1,65× a típica do plano): o sorteio já rejeita; o bolo fica (passos desiguais e uma curva)
  const camL = (al, d, dy, fov, tip) => { const c = new THREE.PerspectiveCamera(fov, W / H, 0.05, 900); c.position.set(al[0], al[1] + dy, al[2] + d); c.lookAt(al[0], al[1], al[2]); c.updateMatrixWorld(); return { c, tip }; };
  const a07 = [REB0.x + 0.4, 0.6, REB0.z + 0.6], cams3 = [camL(a07, 8.6, 3.4, 40, 110), camL(a07, 8.45, 3.35, 40, 110), camL(a07, 8.3, 3.3, 40, 110),
    camL([REB0.x - 3.85, 0.45, REB0.z + 2.6], 5.4, 0.55, 38, 110), camL([REB0.x + 0.3, 0.95, REB0.z + 3.2], 7.0, 0.6, 40, 60)];
  const linha3 = c => { const all = [...out, c], ci = all.length - 1;
    for (const { c: cm, tip } of cams3) { const S = all.map(p => { const v = V3(p[0], 0, p[1]).project(cm); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }), ok = S.map(q => q[2] < 1 && q[0] > -20 && q[0] < W + 20 && q[1] > -20 && q[1] < H + 20);
      if (!ok[ci]) continue;
      for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci) || !ok[a] || !ok[b] || !ok[d]) continue;
        const A = S[a], B = S[b], C = S[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
        if (d1 > 1.65 * tip || d1 < 0.018 * W || Math.abs(d2 - d1) > 0.17 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.58) continue; return true; } }
    return false; };
  // [r3 · 3] o chão do bolo (nx, ny normalizados → x, z) e o BURACO: o maior vão (px, na tela do 07) entre um ponto do MIOLO do bolo e a ovelha mais perto
  const chao = (nx, ny) => { const dx = nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy; return [ax + tt * dx, Cz + tt * dzz]; };
  const buraco = () => { const S = out.map(p => tela(p[0], p[1])); let m = 0; for (let a = 0; a < 24; a++) for (const r of [0, 0.2, 0.4, 0.6]) { const ang = a / 24 * 2 * Math.PI, g = tela(...chao(0.70 * r * Math.cos(ang), 0.17 + 0.33 * r * Math.sin(ang)));
      m = Math.max(m, Math.min(...S.map(q => Math.hypot(q[0] - g[0], q[1] - g[1])))); } return m; };
  // vários sorteios (a mesma regra, sementes diferentes): fica o mais CHEIO e, entre eles, o de MENOR buraco no miolo (nada de ferradura nem anel)
  const sorteia = off => { out.length = 0; i = 0;
  while (out.length < REB_N && i < 15000) { i++; const j = i * 1.0 + off; const ang = rnd(j * 3.7) * Math.PI * 2, rr = Math.sqrt(rnd(j * 5.3)) * (0.88 + 0.14 * Math.sin(3 * ang + 1.3) + 0.09 * Math.sin(5 * ang + 0.4)), nx = 0.70 * rr * Math.cos(ang), ny = 0.17 + 0.33 * rr * Math.sin(ang);
    const dx = fz * 0 + nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy, x = ax + tt * dx, z = Cz + tt * dzz;
    const c = [x, z, rnd(j * 7.1) * Math.PI * 2, rnd(j * 2.3) > 0.45 ? 1 : 0];
    if (out.every(([x2, z2]) => Math.hypot(x - x2, z - z2) > 0.64) && !lagarta(c) && !lagT(c) && !fila4(c) && !linha3(c)) out.push(c); }
    return { off, n: out.length, b: buraco(), pos: out.map(p => [...p]) }; };
  const tent = REB_SEMENTES.map(sorteia), nMax = Math.max(...tent.map(r => r.n)), best = tent.filter(r => r.n >= nMax - 1).sort((a, b) => a.b - b.b)[0];
  out.length = 0; out.push(...best.pos); out.info = { off: best.off, n: best.n, buraco: best.b, tent: tent.map(r => [r.off, r.n, Math.round(r.b)]) };
  return out; })();
// o rebanho no pasto (chamado DEPOIS da câmera do plano): pastando (cabeça baixa) ou de cabeça erguida; a ovelha que ficaria FATIADA pela borda em algum quadro do plano
//   (3 amostras da câmera, como as nuvens e o cenário: regras 65/68/165) sai do plano inteiro
const _rebCache = {};
// [revisão 1 · 12] a ovelha a menos de 5% da borda (INTERNA da moldura, quando à vista) também sai do plano
const rebPerto = o => { const b = new THREE.Box3().setFromObject(o), m = 1 - 2 * (MOLD_IN() + 0.05); for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && (Math.abs(q[0]) > m || Math.abs(q[1]) > m)) return true; } return false; };
function rebanho(t, cabErg = 0) { REBANHO.forEach((a, i) => { const [x, z, ry, pasta] = REB_POS[i] || [0, -900, 0, 0]; bicho(a, x, z, ry, t, { s: REB_S, cab: pasta ? 1 - cabErg : 0.15 * (1 - cabErg) }); });
  const key = _cena; if (!_rebCache[key] && _camSpec) { const fora = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); REBANHO.forEach((a, i) => { if (cortado(a.G) || rebPerto(a.G)) fora.add(i); }); } _camSpec.f(t); _rebCache[key] = fora; }
  if (TESTE !== 'rebanhoCortado' && _rebCache[key]) _rebCache[key].forEach(i => REBANHO[i].G.visible = false); }
// a LAJE baixa (pedra chata, 0,36 m) onde a ovelha perdida fica, entre a pedra grande e o arbusto: o pastor alcança a ovelha sem se ajoelhar (regras 1/196)
const LAJE = grupoCen('pedra');
{ const g = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(0.42, 0.36, 0.34); const m = add(LAJE, new THREE.Mesh(g, pedraMat[2]), PEDRAS_C.x, 0, PEDRAS_C.z + 0.55, 0.03); }   // meia esfera achatada (nada abaixo do chão)
// [revisão 1 · 10] o CAJADO de verdade (3D) que o pastor LARGA no chão no 12 e que fica lá no 13 (o desenhado no cartão some no mesmo quadro em que este aparece
//   no mesmo lugar). cajado3(A, B): da ponta de baixo A à de cima B (a curva do topo é a mesma bola de 'p.cajado' do toon2)
const CAJADO3 = new THREE.Group(); scene.add(CAJADO3); CAJADO3.visible = false;
const CAJ3_M = add(CAJADO3, new THREE.Mesh(cil(0.016, 0.016, 1, 8), toon('#8a6a44')), 0, 0, 0, 0.012);
function cajado3(A, B) { CAJADO3.visible = true; const d = B.clone().sub(A), L = d.length(); CAJ3_M.scale.set(1, L, 1); CAJ3_M.position.copy(A.clone().add(B).multiplyScalar(0.5));
  CAJ3_M.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); CAJADO3.updateMatrixWorld(true); }
// [revisão 1 · 4] NOS OMBROS as PATAS cruzam na FRENTE DO PEITO, de perfil (o par da frente desce do ombro direito para a esquerda, o de trás do ombro esquerdo para
//   a direita), e as MÃOS são desenhadas POR CIMA delas: um disco da cor da pele do cartão (×luz do quadro) com o mesmo contorno de tinta do toon2 (raio 19 + traço 9),
//   no lugar exato da mão desenhada, logo à frente das patas. As patas nascem ATRÁS do ombro (somem atrás do cartão) e saem por cima dele
const PATAS = new THREE.Group(); scene.add(PATAS); PATAS.visible = false;
const PATA = Array.from({ length: 4 }, () => { const g = new THREE.Group(); PATAS.add(g);
  const c = add(g, new THREE.Mesh(cil(0.045 * 0.85, 0.04 * 0.85, 1, 7), toon(PERNA_OV)), 0, 0.5, 0, 0.012 * 0.85), h = add(g, new THREE.Mesh(cil(0.05 * 0.85, 0.055 * 0.85, 0.06 * 0.85, 8), toon(CASCO_OV)), 0, 1, 0, 0.008 * 0.85); return { g, c, h }; });
//   [revisão 2 · 1] a PATA é a MESMA perna da ovelha perdida (o cilindro da ovelha() na escala OV_S 0,85, a mesma cor clara e o mesmo casco): nenhuma troca de forma ou cor
function pataPoe(P, A, B) { const d = B.clone().sub(A), L = Math.max(d.length() - 0.03 * 0.85, 0.01); P.g.position.copy(A); P.g.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); P.c.scale.set(1, L, 1); P.c.position.y = L / 2; P.h.position.y = L; }   // o casco centrado na ponta da perna e terminando em B (como na ovelha(): perna 0,34, casco ±0,03)
const MAO3 = Array.from({ length: 2 }, () => { const g = new THREE.Group(); scene.add(g); g.visible = false;
  const tinta = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: INK, depthTest: false })), pele = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false }));
  tinta.renderOrder = 20; pele.renderOrder = 21;   // sempre POR CIMA das patas (desenhada sobre elas, como no papel)
  g.add(tinta); g.add(pele); pele.position.z = 0.002; return { g, tinta, pele }; });
// ═════════ [117] LUGARES NOVOS ═════════
// ——— a CASA DE ORAÇÃO no MONTE SANTO (x = OX = 2600), no visual do templo de 085 (aprovado): o PÓDIO largo de pedra clara com a faixa dourada, em cima o SANTUÁRIO com
//     quatro colunas e o TETO DOURADO (o vão escuro entre as colunas, bem acima das cabeças); a PORTA de baixo em arco (1,6 × 2,3 m + o semicírculo: entra na AUDIT do
//     arco A1) à ESQUERDA, com dois degraus (alturas desencontradas: regra 49); o pátio de lajes e o ALTAR de pedras à direita, com a OFERTA de pães achatados com cortes
//     (regra 137), um cesto de frutas e a jarra de azeite (nada de animal, nada de sangue). Ao fundo, só o céu e os morros baixos (estamos no alto) ———
const SANT_H = 3.0, OX = 2600, CASA_O = [OX, -19.0, 18.0, 3.4, 10.0, '#e8d6ae'], PORTA_O = [OX - 6.0, -13.97];   // [rev. 1] a casa 6 m mais ao FUNDO do pátio: o CÉU aparece por cima do telhado nos planos do pátio (a luz do Senhor entra por ele)
const ALTAR = V3(OX + 3.5, 0, -3.0), ALTAR_H = 0.92, ALTAR_W = 1.3, ALTAR_D = 0.8;
const OFERTA = new THREE.Group(); scene.add(OFERTA);
function templo(G, x, y0, z, s = 1, th = 0.04, hs = 4.4) {   // [rev. 1] hs: a altura do santuário (a casa do pátio é mais BAIXA: o céu por cima dela)   // o pódio (x, y0, z = centro), o santuário e o teto dourado, na escala s
  const [, , w, h, d] = CASA_O, ouro = toon('#f2c040', { emissive: new THREE.Color('#a87010'), emissiveIntensity: 0.22 });
  add(G, new THREE.Mesh(box(w * s, h * s, d * s), toon('#ffffff', { map: blocoTx('#e8d6ae', Math.max(1, Math.round(4 * s))) })), x, y0 + h / 2 * s, z, th * s);
  add(G, new THREE.Mesh(box((w + 0.3) * s, 0.32 * s, (d + 0.3) * s), ouro), x, y0 + (h + 0.16) * s, z, 0.03 * s);
  add(G, new THREE.Mesh(box(12.0 * s, hs * s, 5.4 * s), toon('#f0cc80')), x, y0 + (h + 0.32 + hs / 2) * s, z - 0.6 * s, th * s);   // [117] o santuário LARGO: o topo do quadro dos planos do pátio fica todo na parede quente (o céu azul + o bege na mesma faixa davam CINZA: regra 33)
  for (let i = 0; i < 4; i++) add(G, new THREE.Mesh(cil(0.26 * s, 0.26 * s, hs * s, 12), toon('#f4d898')), x + (-3.0 + i * 2.0) * s, y0 + (h + 0.32 + hs / 2) * s, z + 2.55 * s, 0.02 * s);
  add(G, new THREE.Mesh(box(1.5 * s, Math.min(2.6, hs - 0.6) * s, 0.05 * s), new THREE.MeshBasicMaterial({ color: '#4a3020' })), x, y0 + (h + 0.32 + Math.min(2.6, hs - 0.6) / 2) * s, z + 2.13 * s, 0);
  add(G, new THREE.Mesh(box(13.0 * s, 0.62 * s, 6.4 * s), ouro), x, y0 + (h + 0.32 + hs + 0.31) * s, z - 0.6 * s, 0.035 * s); }
{ add(scene, new THREE.Mesh(box(70, 0.06, 70), toon('#ffffff', { map: pisoTx('#dcc9a0', 'rgba(140,110,70,.35)', 14) })), OX, 0, -8, 0);
  const [x, z, w, h, d] = CASA_O; templo(scene, x, 0, z, 1, 0.04, SANT_H);
  const esc = new THREE.MeshBasicMaterial({ color: '#4a3020' });
  add(scene, new THREE.Mesh(box(1.6, 2.3, 0.06), esc), PORTA_O[0], 1.15, PORTA_O[1], 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.8, 24, 0, Math.PI), esc), PORTA_O[0], 2.3, PORTA_O[1] + 0.035, 0);
  // os dois degraus diante da porta (o de cima mais estreito, recuado e com outra altura: nenhuma face no mesmo plano)
  add(scene, new THREE.Mesh(box(4.2, 0.16, 1.3), toon('#ffffff', { map: blocoTx('#ddc79a', 1) })), PORTA_O[0], 0.08, z + d / 2 + 0.65, 0.025);
  add(scene, new THREE.Mesh(box(3.4, 0.31, 0.62), toon('#ffffff', { map: blocoTx('#e4cfa4', 1) })), PORTA_O[0], 0.155, z + d / 2 + 0.31, 0.025);
  morros(OX, -95, 6, 190);
  oliveira(OX - 12.5, -5.5, 1.1); oliveira(OX + 13.5, -6.5, 1.15); arbusto(OX - 9.6, -7.0, 1.0); arbusto(OX + 10.4, -7.2, 1.1);
  // o ALTAR: blocos de pedra e a laje de cima mais clara
  const ped = toon('#ffffff', { map: blocoTx('#c9b088', 1) });
  OBST.push({ m: add(scene, new THREE.Mesh(box(ALTAR_W, ALTAR_H - 0.08, ALTAR_D), ped), ALTAR.x, (ALTAR_H - 0.08) / 2, ALTAR.z, 0.03), o: 'altar' });
  add(scene, new THREE.Mesh(box(ALTAR_W + 0.12, 0.08, ALTAR_D + 0.12), toon('#e6d6b2')), ALTAR.x, ALTAR_H - 0.04, ALTAR.z, 0.025);
  // a OFERTA (compacta, ~0,45 m de altura: o objeto-chave do 16 com ≥ 10% da tela): três pães achatados com cortes no meio, o cesto de frutas à direita e a JARRA de azeite atrás
  for (const [dx, dz, ry, dy] of [[-0.22, 0.12, 0.3, 0], [-0.02, 0.16, -0.4, 0], [-0.13, 0.12, 0.9, 0.1]]) { const pao = new THREE.Group(); OFERTA.add(pao); pao.position.set(ALTAR.x + dx, ALTAR_H + 0.06 + dy, ALTAR.z + dz); pao.rotation.y = ry;
    add(pao, new THREE.Mesh(elipG(0.16, 0.06, 0.115, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
    for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.022, 0.012, 0.12), toon('#f0d090')), s * 0.06, 0.055, 0, 0); }
  const cst = [[0.07, 0], [0.19, 0.03], [0.24, 0.11], [0.23, 0.14], [0.17, 0.06], [0, 0.06]].map(([a, b]) => new THREE.Vector2(a, b));
  add(OFERTA, new THREE.Mesh(new THREE.LatheGeometry(cst, 22), toon('#b8864a', { side: THREE.DoubleSide })), ALTAR.x + 0.22, ALTAR_H, ALTAR.z + 0.02, 0.01);
  for (let i = 0; i < 9; i++) add(OFERTA, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#6a3a7a', '#7a4a8a', '#a8403a', '#6a8a3a'][i % 4])), ALTAR.x + 0.22 + Math.cos(i * 2.4) * 0.11 * (i ? 1 : 0), ALTAR_H + 0.15 + (i % 3) * 0.035 + (i ? 0 : 0.06), ALTAR.z + 0.02 + Math.sin(i * 2.4) * 0.08 * (i ? 1 : 0), 0.006);
  const jar = [[0, 0], [0.08, 0.01], [0.12, 0.1], [0.12, 0.2], [0.07, 0.3], [0.05, 0.36], [0.07, 0.4], [0, 0.4]].map(([a, b]) => new THREE.Vector2(a, b));
  add(OFERTA, new THREE.Mesh(new THREE.LatheGeometry(jar, 18), toon('#c06a3a')), ALTAR.x - 0.02, ALTAR_H, ALTAR.z - 0.2, 0.012);
  const SANT = Object.assign([x, z - 0.6, 12.0, h + 0.32 + SANT_H, 5.4], { y0: h + 0.32 }), TETO = Object.assign([x, z - 0.6, 13.0, h + 0.94 + SANT_H, 6.4], { y0: h + 0.32 + SANT_H });   // o santuário e o teto: as arestas só de onde começam (em cima do pódio)
  CASAS_A.push([x, z, w, h, d], SANT, TETO); ARCOS_H.push(PORTA_O);
  BATENTES.push([PORTA_O[0], PORTA_O[1], 1.6, 3.1, 0.06]); }   // a porta: ou inteira, ou fora do quadro (regra 68)
// ——— a ESTRADA ao pé do MONTE SANTO (x = OX + 120): o capim, a estrada de terra e o MONTE ao fundo com a casa de oração (a mesma, em miniatura) no alto; só no plano 14 ———
const MX2 = OX + 120, MONTE2 = new THREE.Group(); scene.add(MONTE2);
{ add(scene, new THREE.Mesh(box(90, 0.06, 90), toon('#ffffff', { map: capim('#a2b862', 22) })), MX2, 0, -20, 0); estrada(MX2 - 40, MX2 + 40, 0.2, 2.8);
  add(MONTE2, new THREE.Mesh(elipG(24, 10, 12, 40, 20), toon('#ffffff', { map: capim('#94ac58', 6) })), MX2 + 2, -0.6, -34, 0);
  templo(MONTE2, MX2 + 2, 8.3, -31.5, 0.55, 0.06);
  morros(MX2, -110, 6, 220); oliveira(MX2 - 9, -7, 1.1); arbusto(MX2 + 6.5, -3.5, 1.0); arbusto(MX2 - 4.5, -4.2, 0.9); }
const MONTE2_CEN = { g: MONTE2, tipo: 'monte', troncos: [], fixo: false }; CENARIO.push(MONTE2_CEN);

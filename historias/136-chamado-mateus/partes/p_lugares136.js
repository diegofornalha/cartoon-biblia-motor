// ═════════ [136] LUGARES (regra 191: nenhum ambiente novo; só os lugares de base107/129 e peças já aprovadas do motor, montadas com o mesmo código) ═════════
// ——— a COLETORIA na PRAÇA DO MERCADO (x = 800, a praça de 085/099/101/107 com a fonte, as bancas e a muralha ao fundo): a MESINHA BAIXA de madeira do posto de Mateus
//     (o mesmo tampo + pés do MESA_G de 110, mais baixa: quem trabalha nela fica ajoelhado sobre os calcanhares, com as solas à mostra), ao LADO dele (nada entre a
//     câmera e o corpo, como a escrivaninha de 108): as MOEDAS 3D lisas (ouro com contorno, o MOEDAS3 de 107, nenhum desenho nelas) em pilhas e o SACO de pano
//     desenhado (SACO14 de 099/107, já aprovado: k 0,65 com as moedas lisas na boca) ———
const COL = V3(AX - 0.35, 0, -0.55), COL_H = 0.34, COL_W = 0.95, COL_D = 0.55;   // o centro do tampo; o tampo vai de COL.x ± 0,475
const MT0 = [COL.x + 0.70, -0.45];   // MATEUS ajoelhado à DIREITA da mesinha (a mão esquerda, a do lado da mesa, alcança a pilha da ponta e o saco)
const COL_G = new THREE.Group(); scene.add(COL_G);
{ const mad = toon('#8a5a34');
  add(COL_G, new THREE.Mesh(box(COL_W, 0.05, COL_D), mad), COL.x, COL_H - 0.025, COL.z, 0.015);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(COL_G, new THREE.Mesh(box(0.06, COL_H - 0.05, 0.06), mad), COL.x + sx * (COL_W / 2 - 0.06), (COL_H - 0.05) / 2, COL.z + sz * (COL_D / 2 - 0.06), 0.01);
  OBST.push({ m: COL_G.children[0], o: 'mesinha da coletoria' }); }
// as MOEDAS do posto: 3 pilhas desiguais e 3 soltas (o mesmo cilindro/material das MOEDAS3; escala 1,5 como as largadas em 129)
const MOEDA_GEO = cil(0.032, 0.032, 0.008, 18), MOEDA_MAT = toon('#f2c230', { emissive: new THREE.Color('#8a6a10'), emissiveIntensity: 0.2 });
const MOEDAS_POSTO = [];
{ const pilhas = [[0.24, 0.12, 4], [-0.20, 0.02, 4], [-0.05, -0.10, 3], [0.06, 0.10, 5]], soltas = [[-0.30, 0.15], [0.14, -0.04], [-0.12, 0.17]];
  for (const [dx, dz, n] of pilhas) for (let i = 0; i < n; i++) { const m = add(COL_G, new THREE.Mesh(MOEDA_GEO, MOEDA_MAT), COL.x + dx + 0.004 * (i % 2), COL_H + 0.006 + i * 0.0125, COL.z + dz, 0.006); m.scale.setScalar(1.5); MOEDAS_POSTO.push(m); }
  for (const [dx, dz] of soltas) { const m = add(COL_G, new THREE.Mesh(MOEDA_GEO, MOEDA_MAT), COL.x + dx, COL_H + 0.006, COL.z + dz, 0.006); m.scale.setScalar(1.5); m.rotation.y = dx * 9; MOEDAS_POSTO.push(m); } }
const MOEDA_MAO = add(scene, new THREE.Mesh(MOEDA_GEO, MOEDA_MAT), 0, -9, 0, 0.006); MOEDA_MAO.scale.setScalar(1.5);   // a moeda que a mão de Mateus leva da pilha ao saco
const SACO_P = V3(COL.x + 0.28, COL_H, COL.z - 0.17);   // o SACO pousado no canto de TRÁS da ponta direita do tampo (a pilha que ele conta fica na frente dele)
const SACO136 = mkAdereco(300, 270, g => desenhaSaco(g, 150, 22, 1, 0.65, 'apoiado'), 0.00095);   // (o SACO14 de 099/107 com k 0,65: bojudo, as moedas LISAS na boca)
// ——— a CASA DE MATEUS em Cafarnaum: a rua de 105/110/124/129 (x = 1600: a casa grande de barro claro com a porta, a muralha longa ao fundo), à tarde (luz quente).
//     A REFEIÇÃO no pátio da frente: a ESTEIRA listrada (a de 096/121) no chão e, em cima dela, a MESA BAIXA (o tampo de madeira com a TOALHA clara de barras do MESA_G
//     de 110) com PÃES (achatados, dourado-castanhos, com cortes: regra 137, os PAES de 107), a FRUTEIRA (a cesta rasa com frutas de 096/121) e o JARRO de barro FECHADO
//     (a JARRA de 107 sem o disco escuro da boca: nada que leia como vinho). Todos comem AJOELHADOS sobre os calcanhares em volta dela (as solas à mostra,
//     câmera ≥ 35°: regras 1/53/57, o "senta aos pés" aprovado de 096/121); ninguém senta de frente num banco (regra 196) ———
const MR_T = V3(HX + 0.6, 0, 2.2), MR_H = 0.30, MR_W = 0.95, MR_D = 0.44, MR_DZ = 0.38;   // (MR_DZ: a mesa 0,38 m para o lado da rua: a fileira de trás fica a ≥ 0,3 m da borda e a mesa nunca cobre o tronco dela)   // o centro do tampo da mesa baixa (no pátio, 3,7 m à frente da casa: os fariseus ficam de pé atrás da mesa)
const MESA136 = new THREE.Group(); scene.add(MESA136);
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(200,120,60,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  const est = textura('#d8b878', g => { for (let y = 0; y < 512; y += 32) { g.fillStyle = (y / 32) % 2 ? '#c8a060' : '#e2c488'; g.fillRect(0, y, 512, 32); } g.fillStyle = '#a04030'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 490, 512, 22); }, 1);
  const em = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.0), toon('#ffffff', { map: est, polygonOffset: true, polygonOffsetFactor: -3 })); em.rotation.x = -Math.PI / 2; em.position.set(MR_T.x, 0.046, MR_T.z - 1.00); MESA136.add(em);   // a esteira (1 cm acima da estrada: regra 49)
  const tampo = add(MESA136, new THREE.Mesh(box(MR_W, 0.05, MR_D), mad), MR_T.x, MR_H - 0.025, MR_T.z, 0.015);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA136, new THREE.Mesh(box(0.06, MR_H - 0.05, 0.06), mad), MR_T.x + sx * (MR_W / 2 - 0.07), (MR_H - 0.05) / 2, MR_T.z + sz * (MR_D / 2 - 0.07), 0.01);
  add(MESA136, new THREE.Mesh(box(MR_W - 0.3, 0.012, MR_D + 0.02), toon('#ffffff', { map: toalha })), MR_T.x, MR_H + 0.006, MR_T.z, 0.008);                    // a toalha no tampo
  add(MESA136, new THREE.Mesh(box(MR_W - 0.3, 0.12, 0.012), toon('#ffffff', { map: toalha })), MR_T.x, MR_H - 0.05, MR_T.z + MR_D / 2 + 0.012, 0.008);         // a aba caída na frente
  OBST.push({ m: tampo, o: 'mesa da refeição' });
  // os PÃES (os de 107: achatados, com três cortes claros)
  [[-0.34, 0.08, 0.4], [-0.30, -0.12, 1.3], [0.34, 0.08, 2.0], [0.33, -0.11, 0.9]].forEach(([dx, dz, r]) => { const G = new THREE.Group(); MESA136.add(G); G.position.set(MR_T.x + dx, MR_H + 0.055, MR_T.z + dz); G.rotation.y = r;
    add(G, new THREE.Mesh(elipG(0.13, 0.05, 0.095, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
    for (const s of [-1, 0, 1]) add(G, new THREE.Mesh(box(0.022, 0.011, 0.11), toon('#f0d090')), s * 0.05, 0.048, 0, 0); });
  // a FRUTEIRA (a cesta rasa de 096/121) com as frutas
  add(MESA136, new THREE.Mesh(cil(0.15, 0.11, 0.07, 16), toon('#d8a640')), MR_T.x - 0.05, MR_H + 0.047, MR_T.z + 0.05, 0.012);
  for (let f = 0; f < 6; f++) add(MESA136, new THREE.Mesh(esfera(0.045, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a', '#f0902a'][f])), MR_T.x - 0.11 + (f % 3) * 0.06, MR_H + 0.11 + Math.floor(f / 3) * 0.04, MR_T.z + 0.03 + (f % 2) * 0.04, 0.006);
  // o JARRO de barro (o perfil da JARRA de 107, FECHADO no gargalo: sem líquido à vista)
  { const perfil = [[0.0, 0], [0.10, 0.0], [0.13, 0.07], [0.14, 0.16], [0.10, 0.27], [0.07, 0.31], [0.08, 0.34], [0.0, 0.345]].map(([x, y]) => new THREE.Vector2(x, y));
    add(MESA136, new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), toon('#c0703a')), MR_T.x + 0.12, MR_H + 0.012, MR_T.z - 0.10, 0.012); }
  // [136 rev] a mesa ficou mais curta (0,95 m: cabe inteira nos planos de perto de Jesus): sem as tigelas
  MESA136.children.forEach(c => { if (c !== em) c.position.z += MR_DZ; }); }

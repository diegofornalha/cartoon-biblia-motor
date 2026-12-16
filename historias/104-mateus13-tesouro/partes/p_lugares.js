// ═════════ [104] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) e ADEREÇOS 3D (nenhum recurso novo de desenho de personagem: regra 191) ═════════
const MERC = 1000, MAR = 1500, PX = -420;
// ——— o TESOURO (campo, x = 400): o baú de madeira com cintas de ferro, a TAMPA aberta para trás e o OURO por cima (moedas LISAS, sem marca nenhuma, e pedras coloridas) ———
const TS = V3(CX - 0.15, 0, 2.55);   // onde o baú está enterrado (na terra arada da frente, livre de plantas)
const TESOURO = new THREE.Group(); scene.add(TESOURO);
const TAMPA_T = new THREE.Group(), OURO = new THREE.Group(), TAMPA_ABERTA = -0.32;
const bordaTampa = () => TAMPA_T.localToWorld(V3(0, 0.44, 0.0));   // a borda de cima da tampa (onde as mãos empurram)
{ const mad = toon('#7a4622'), ferro = toon('#4a3a30'), ouro = toon('#f2c230', { emissive: new THREE.Color('#b07810'), emissiveIntensity: 0.35 });
  add(TESOURO, new THREE.Mesh(box(0.84, 0.44, 0.5), mad), 0, 0.22, 0, 0.02);
  for (const x of [-0.3, 0.3]) add(TESOURO, new THREE.Mesh(box(0.06, 0.46, 0.52), ferro), x, 0.23, 0, 0.008);
  TESOURO.add(TAMPA_T); TAMPA_T.position.set(0, 0.44, -0.25); TAMPA_T.rotation.x = TAMPA_ABERTA;   // a TAMPA gira na dobradiça de trás (aberta = inclinada para trás)
  add(TAMPA_T, new THREE.Mesh(box(0.84, 0.44, 0.06), mad), 0, 0.22, -0.03, 0.015);
  for (const x of [-0.3, 0.3]) add(TAMPA_T, new THREE.Mesh(box(0.06, 0.46, 0.07), ferro), x, 0.22, -0.025, 0.006);
  TESOURO.add(OURO);
  for (let i = 0; i < 60; i++) { const a = rnd(i * 3 + 1) * 6.28, r = Math.sqrt(rnd(i * 7 + 2)) * 0.34, h = 0.44 + 0.12 * (1 - r / 0.34) + rnd(i + 5) * 0.03;
    const m = add(OURO, new THREE.Mesh(cil(0.04, 0.04, 0.013, 14), ouro), Math.cos(a) * r * 1.05, h, Math.sin(a) * r * 0.55, 0.004); m.rotation.set((rnd(i * 5) - 0.5) * 1.1, 0, (rnd(i * 11) - 0.5) * 1.1); }
  for (const [x, y, z, c] of [[-0.16, 0.6, 0.06, '#d8344a'], [0.12, 0.62, 0.02, '#2a9a5a'], [0.02, 0.6, 0.14, '#3a6ad8'], [0.24, 0.55, 0.1, '#d8344a']]) add(OURO, new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), toon(c)), x, y, z, 0.006); }
TESOURO.visible = false;
// a TERRA revirada em volta do buraco e o MONTE de terra que cresce por cima quando ele esconde o baú de novo
const TERRA_ESC = textura('#6a4a2c', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '160,120,80' : '50,32,18'},${.25 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, 2);
const BURACO = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), toon('#ffffff', { map: TERRA_ESC, polygonOffset: true, polygonOffsetFactor: -3 })); BURACO.rotation.x = -Math.PI / 2; BURACO.scale.set(1.15, 0.85, 1); scene.add(BURACO); BURACO.visible = false;
const ANEL = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.09, 8, 28), toon('#ffffff', { map: TERRA_ESC })); ANEL.rotation.x = -Math.PI / 2; ANEL.scale.set(1.15, 0.85, 0.7); scene.add(ANEL); ANEL.visible = false;
const MONTE_T = new THREE.Mesh(elipG(0.68, 0.34, 0.5, 22, 12), toon('#ffffff', { map: TERRA_ESC })); contornoInfla(MONTE_T, 0.012); scene.add(MONTE_T); MONTE_T.visible = false;
// ——— as COISAS dele (o que ele vende): dois jarros, o banquinho e a esteira enrolada — ficam com o comprador ———
const BENS = new THREE.Group(); scene.add(BENS);
{ const perfil = [[0.0, 0], [0.11, 0.01], [0.15, 0.12], [0.14, 0.26], [0.08, 0.36], [0.07, 0.42], [0.09, 0.44], [0, 0.44]].map(([x, y]) => new THREE.Vector2(x, y));
  add(BENS, new THREE.Mesh(new THREE.LatheGeometry(perfil, 20), toon('#c0703a')), -0.3, 0, 0, 0.012);
  add(BENS, new THREE.Mesh(new THREE.LatheGeometry(perfil, 20), toon('#d8a060')), -0.02, 0, 0.18, 0.012).scale.setScalar(0.8);
  const mad = toon('#8a5a34'); add(BENS, new THREE.Mesh(box(0.42, 0.05, 0.3), mad), 0.38, 0.36, -0.05, 0.012);
  for (const [dx, dz] of [[-0.17, -0.11], [0.17, -0.11], [-0.17, 0.11], [0.17, 0.11]]) add(BENS, new THREE.Mesh(box(0.04, 0.34, 0.04), mad), 0.38 + dx, 0.17, -0.05 + dz, 0.008);
  const est = add(BENS, new THREE.Mesh(cil(0.1, 0.1, 0.62, 14), toon('#d8b878')), 0.16, 0.1, 0.32, 0.012); est.rotation.z = Math.PI / 2; }
BENS.visible = false;
// ——— a BOLSA de moedas (de 088: o saco de pano cru de toon2.desenhaSaco, regras 107/118, com moedas LISAS na boca), presa pelo cordão ———
const BOLSA = mkAdereco(300, 360, (g, e) => desenhaSaco(g, 150, 40, 1, +e.slice(1), e[0] === 'a' ? 'apoiado' : 'pendurado'), 0.0016);
const BOLSA_GRIP = [150, 30], COR_BOLSA = '#e6d2a6';
// ——— MERCADO (x = 1000): chão de terra batida, as casas de barro atrás e as BANCAS (mesas com pano listrado e mercadorias; sem toldo nem poste atrás das cabeças) ———
const MERC_CASAS = [[MERC, -9.8, 26.0, 3.4, 3.0, '#ead8b4']];   // uma FACHADA contínua (sem quinas atrás das cabeças: regra 109)
const BANCAS = [];
{ add(scene, new THREE.Mesh(box(50, 0.06, 50), toon('#ffffff', { map: terraTx('#dcc08c', 10) })), MERC, 0, -8, 0);
  for (const [x, z, w, h, d, c] of MERC_CASAS) casa(x, z, w, h, d, c);
  morros(MERC, -80, 6, 170); oliveira(MERC - 9.5, -6.0, 1.05); oliveira(MERC + 10.5, -6.5, 1.1); }
const panoTx = (a, b) => textura(a, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 64, 0, 64, 512); } for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,235,${.04 + rnd(i * 3) * .05})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 4, 18); } }, 1);
function banca(x, z, cores, itens) { const G = new THREE.Group(); scene.add(G); G.position.set(x, 0, z);
  add(G, new THREE.Mesh(box(1.2, 0.07, 0.72), toon('#9a6a3e')), 0, 0.86, 0, 0.015);
  add(G, new THREE.Mesh(box(1.2, 0.82, 0.68), toon('#ffffff', { map: panoTx(...cores) })), 0, 0.41, 0, 0.02);
  itens(G); BANCAS.push(G); return G; }
const fruta = (G, x, z, cor, n = 5, r = 0.045) => { add(G, new THREE.Mesh(cil(0.14, 0.11, 0.13, 14), toon('#b07838')), x, 0.965, z, 0.01); for (let i = 0; i < n; i++) add(G, new THREE.Mesh(esfera(r, 10, 8), toon(cor)), x + (rnd(i * 3 + x) - 0.5) * 0.13, 1.05 + (i % 2) * 0.035, z + (rnd(i * 5 + z) - 0.5) * 0.09, 0.006); };   // [rev] cestos SEPARADOS (≥ 6 cm): a emenda dos contornos formava um 'A'
banca(MERC - 1.45, -1.9, ['#d8584a', '#f2e0b8'], G => { fruta(G, -0.36, 0.02, '#f0a030'); fruta(G, 0.0, 0.05, '#d84a3a'); fruta(G, 0.36, 0.0, '#7ab04a'); });
banca(MERC, -1.9, ['#3a7ab0', '#e8dcc0'], G => { for (let i = 0; i < 5; i++) { const r = add(G, new THREE.Mesh(cil(0.07, 0.07, 0.62, 12), toon(['#c83a6a', '#f2c230', '#2a9a8a', '#7a4a9a', '#e07a3a'][i])), -0.4 + i * 0.2, 0.97, 0.0, 0.008); r.rotation.x = Math.PI / 2; } });
// a banca das PÉROLAS: pano azul-escuro, conchas abertas e a ALMOFADA (a pérola grande fica fora do grupo: ela anda)
const BANCA_P = banca(MERC + 1.45, -1.9, ['#2a3a6a', '#3a4a7a'], G => { for (const [x, z] of [[-0.42, 0.1], [-0.26, -0.12], [0.42, 0.08]]) { const c = add(G, new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon('#f2dcd0', { side: THREE.DoubleSide })), x, 0.9, z, 0.006); c.scale.set(1, 0.45, 0.8); } });
const ALMOFADA = V3(MERC + 1.45, 0.9, -1.78);   // o centro da almofada, em cima da banca (um pouco para a frente)
const ALMO = new THREE.Group(); scene.add(ALMO); ALMO.position.copy(ALMOFADA);
{ add(ALMO, new THREE.Mesh(box(0.34, 0.07, 0.28), toon('#2a3478')), 0, 0.035, 0, 0.01);
  for (const [x, z] of [[-0.16, -0.13], [0.16, -0.13], [-0.16, 0.13], [0.16, 0.13]]) add(ALMO, new THREE.Mesh(esfera(0.016, 8, 6), toon('#f2c230')), x, 0.07, z, 0.004);
  for (let i = 0; i < 5; i++) add(ALMO, new THREE.Mesh(esfera(0.013, 10, 8), toon('#f4f0ea', { emissive: new THREE.Color('#c8c0d8'), emissiveIntensity: 0.2 })), -0.12 + (i % 3) * 0.03, 0.083, -0.07 + Math.floor(i / 3) * 0.035, 0.003); }
// a PÉROLA grande (14 cm: do tamanho de um punho, branca e nacarada, com o reflexo claro); origem = o centro
const PEROLA = new THREE.Group(); scene.add(PEROLA);
const PEROLA_R = 0.07;
{ add(PEROLA, new THREE.Mesh(esfera(PEROLA_R, 28, 20), toon('#f6f2ee', { emissive: new THREE.Color('#e6dcf0'), emissiveIntensity: 0.28 })), 0, 0, 0, 0.006);
  add(PEROLA, new THREE.Mesh(esfera(PEROLA_R * 0.28, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })), -PEROLA_R * 0.38, PEROLA_R * 0.42, PEROLA_R * 0.72, 0); }
PEROLA.visible = false;
// ——— PRAIA e MAR (x = 1500): a areia (de lado a lado), a faixa molhada, a espuma, o MAR com ondas (a textura anda com o tempo, função pura de t) e o barco ———
const areiaTx = textura('#e8d4a4', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,248,225' : '170,140,90'},${.10 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 5, 1.5 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 1);
const aguaTx = textura('#2f86c4', g => { for (let i = 0; i < 70; i++) { const y = rnd(i * 5) * 512, x = rnd(i * 7) * 512; g.strokeStyle = `rgba(${rnd(i) > .45 ? '200,236,255' : '20,80,140'},${.35 + rnd(i * 3) * .3})`; g.lineWidth = 4 + rnd(i) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y - 10, x + 60 + rnd(i * 9) * 40, y); g.stroke(); } }, 1);
aguaTx.repeat.set(90, 90);
const MAR_M = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), toon('#ffffff', { map: aguaTx })); MAR_M.rotation.x = -Math.PI / 2; MAR_M.position.set(MAR, 0.0, -2 - 350); scene.add(MAR_M);
{ const ar = add(scene, new THREE.Mesh(box(400, 0.06, 26), toon('#ffffff', { map: areiaTx })), MAR, 0, 11, 0); ar.material.map.repeat.set(120, 8);
  const mol = new THREE.Mesh(new THREE.PlaneGeometry(400, 2.4), toon('#c8b080', { polygonOffset: true, polygonOffsetFactor: -2 })); mol.rotation.x = -Math.PI / 2; mol.position.set(MAR, 0.032, -0.8); scene.add(mol);   // a faixa de areia molhada
  morros(MAR - 120, -60, 4, 90); }
const ESPUMA = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.35), new THREE.MeshBasicMaterial({ color: '#f4fbff' })); ESPUMA.rotation.x = -Math.PI / 2; ESPUMA.position.set(MAR, 0.012, -2.05); scene.add(ESPUMA);
// o BARCO de madeira (casco de tábuas, sem vela): quem está dentro fica atrás da borda (as pernas escondidas)
const BARCO = new THREE.Group(); scene.add(BARCO); const BARCO_P = V3(MAR + 0.5, 0, -7.2);
{ const mad = toon('#8a5a30'), mad2 = toon('#a8743e');
  add(BARCO, new THREE.Mesh(box(3.2, 0.12, 1.2), mad), 0, 0.06, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(3.2, 0.5, 0.08), mad2), 0, 0.33, s * 0.6, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(0.08, 0.5, 1.2), mad2), s * 1.6, 0.33, 0, 0.02);
  add(BARCO, new THREE.Mesh(box(3.3, 0.06, 0.12), toon('#6a4022')), 0, 0.6, 0.6, 0.012); }
BARCO.position.copy(BARCO_P);
// a REDE NO MAR: as BOIAS de cortiça (laranja) num anel na água e a malha logo abaixo da superfície
const REDE_C = V3(MAR - 1.0, 0, -5.3), REDE_R = 1.5;
const malhaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.strokeStyle = '#3a2a14'; g.lineWidth = 3; for (let s = -256; s < 512; s += 24) { g.beginPath(); g.moveTo(s, 0); g.lineTo(s + 256, 256); g.stroke(); g.beginPath(); g.moveTo(s, 0); g.lineTo(s - 256, 256); g.stroke(); } const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const REDE_MAR = new THREE.Group(); scene.add(REDE_MAR); REDE_MAR.position.copy(REDE_C);
{ const boia = toon('#e88a2a');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; add(REDE_MAR, new THREE.Mesh(elipG(0.085, 0.06, 0.085, 12, 8), boia), Math.cos(a) * REDE_R, 0.03, Math.sin(a) * REDE_R * 0.8, 0.008); }
  const mt = malhaTx.clone(); mt.needsUpdate = true; mt.repeat.set(6, 6);
  const malha = new THREE.Mesh(new THREE.CircleGeometry(REDE_R, 40), new THREE.MeshBasicMaterial({ map: mt, transparent: true, alphaTest: 0.3, depthWrite: false, side: THREE.DoubleSide })); malha.rotation.x = -Math.PI / 2; malha.scale.set(1, 0.8, 1); malha.position.y = 0.006; REDE_MAR.add(malha); }
REDE_MAR.visible = false;
// ——— os PEIXES (3D, com contorno): os BONS de cores vivas e os RUINS cinza-oliva, compridos e de espinhos no dorso; nada de sangue ———
const COR_BONS = ['#f08a2a', '#2a8ad0', '#f2c230', '#e05a8a', '#4ab04a', '#f06a3a'];
function mkPeixe(cor, ruim = false, s = 1) { const G = new THREE.Group(); scene.add(G);
  const L = ruim ? 0.17 : 0.13, A = ruim ? 0.04 : 0.058;
  add(G, new THREE.Mesh(elipG(L, A, 0.032), toon(cor)), 0, 0, 0, 0.006);
  const cauda = add(G, new THREE.Mesh(new THREE.ConeGeometry(A * 1.1, 0.09, 4), toon(cor)), -L - 0.03, 0, 0, 0.005); cauda.rotation.z = -Math.PI / 2; cauda.scale.z = 0.25;
  if (ruim) for (let i = 0; i < 4; i++) add(G, new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.05, 4), toon('#4a4a3a')), -0.08 + i * 0.05, A + 0.012, 0, 0.003);
  else { const d = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 4), toon(mixc(cor, '#ffffff', 0.3))), 0.0, A + 0.01, 0, 0.004); d.scale.z = 0.25; }
  for (const sz of [-1, 1]) { add(G, new THREE.Mesh(esfera(0.014, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), L * 0.62, A * 0.25, sz * 0.026, 0); add(G, new THREE.Mesh(esfera(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), L * 0.65, A * 0.25, sz * 0.033, 0); }
  G.scale.setScalar(s); G.visible = false; G.userData.ruim = ruim; return G; }
// os que PULAM dentro da rede no mar (4 bons e 2 ruins: "de todo tipo")
const PULO = [0, 1, 2, 3, 4, 5].map(i => mkPeixe(i < 4 ? COR_BONS[i] : '#7a7a62', i >= 4, 1.25));
// o MONTE de peixes dentro da rede (na areia e na pedra): 9 bons + 3 ruins misturados, com a malha por cima e as boias na borda
const REDE_CHEIA = new THREE.Group(); scene.add(REDE_CHEIA);
{ for (let i = 0; i < 12; i++) { const ruim = i % 4 === 3, f = mkPeixe(ruim ? '#7a7a62' : COR_BONS[i % 6], ruim, 1.1); scene.remove(f); REDE_CHEIA.add(f); f.visible = true;
    const a = rnd(i * 3.1) * 6.28, r = Math.sqrt(rnd(i * 5.3)) * 0.42; f.position.set(Math.cos(a) * r * 1.3, 0.06 + 0.12 * (1 - r / 0.42) + (i % 3) * 0.02, Math.sin(a) * r * 0.6); f.rotation.set(rnd(i) * 0.6 - 0.3, rnd(i * 7) * 6.28, rnd(i * 9) * 0.5 - 0.25); }
  const mt = malhaTx.clone(); mt.needsUpdate = true; mt.repeat.set(5, 3);
  const malha = new THREE.Mesh(elipG(0.72, 0.3, 0.42, 24, 12), new THREE.MeshBasicMaterial({ map: mt, transparent: true, alphaTest: 0.3, depthWrite: false, side: THREE.DoubleSide })); malha.position.y = 0.02; REDE_CHEIA.add(malha);
  const boia = toon('#e88a2a'); for (let i = 0; i < 7; i++) { const a = Math.PI * (0.1 + 0.8 * i / 6); add(REDE_CHEIA, new THREE.Mesh(elipG(0.07, 0.05, 0.07, 10, 8), boia), Math.cos(a) * 0.74, 0.05, Math.sin(a) * 0.44, 0.006); } }
REDE_CHEIA.visible = false;
// as CORDAS (do punho de cada pescador até a borda da rede): cilindros finos, sempre retos e tensos
const CORDAS = [0, 1].map(() => { const m = new THREE.Mesh(cil(0.014, 0.014, 1, 6), toon('#f4ecd0')); scene.add(m); m.visible = false; return m; });
function cordaEntre(m, A, Bp) { const d = Bp.clone().sub(A), L = d.length(); m.visible = true; m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.updateMatrixWorld(); }
// a PEDRA CHATA da praia (a "mesa" onde eles separam): topo a 0,72 m
const PEDRA_M = V3(MAR + 0.05, 0, 1.0), PEDRA_H = 0.6;
const PEDRA_G = new THREE.Group(); scene.add(PEDRA_G);
{ const m = add(PEDRA_G, new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, PEDRA_H, 9), pedraMat[1]), 0, PEDRA_H / 2, 0, 0.025); m.scale.set(1.55, 1, 0.7); }
PEDRA_G.position.copy(PEDRA_M); PEDRA_G.visible = false;
// os CESTOS de vime (abertos, com a alça em arco para carregar): o dos BONS (peixes coloridos, de cabeça para cima) e o dos RUINS (cinzentos, à parte)
const vimeTx = textura('#b07838', g => { for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(110,64,26,.55)'; g.fillRect(0, i * 64 + 26, 512, 10); } for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(110,64,26,.35)'; g.fillRect(i * 32, 0, 5, 512); } }, 1);
function mkCesto(cores, ruim) { const G = new THREE.Group(); scene.add(G); const peixes = [];
  add(G, new THREE.Mesh(cil(0.21, 0.16, 0.26, 16), toon('#ffffff', { map: vimeTx })), 0, 0.13, 0, 0.012);
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.018, 6, 20), toon('#8a5228')), 0, 0.26, 0, 0.006).rotation.x = Math.PI / 2;
  const alca = add(G, new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 6, 20, Math.PI), toon('#8a5228')), 0, 0.26, 0, 0.006); alca.scale.set(1, 1.15, 1);
  cores.forEach((c, i) => { const f = mkPeixe(c, ruim, 0.95); scene.remove(f); G.add(f); f.visible = true; const a = i / cores.length * 6.28; f.position.set(Math.cos(a) * 0.08, 0.3, Math.sin(a) * 0.06); f.rotation.set(0, a, Math.PI / 2 - 0.25 + rnd(i) * 0.3); peixes.push(f); });
  G.userData = { peixes, alca: 0.26 + 0.23 }; G.visible = false; return G; }
const CESTO_B = mkCesto(['#f08a2a', '#2a8ad0', '#f2c230', '#e05a8a', '#4ab04a'], false), CESTO_R = mkCesto(['#7a7a62', '#6a6656', '#7a7a62'], true);
// os peixes que passam PELA MÃO na separação: um bom (vai para o cesto) e um ruim (volta para o mar)
const PX_BOM = mkPeixe('#f08a2a', false, 1.15), PX_RUIM = mkPeixe('#7a7a62', true, 1.5);
// os RESPINGOS: anéis brancos que se abrem na água onde um peixe cai (função pura do tempo desde o mergulho)
const RESP = Array.from({ length: 6 }, () => { const G = new THREE.Group(); scene.add(G); for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.12 + i * 0.07, 0.014, 6, 24), new THREE.MeshBasicMaterial({ color: '#f4fbff', transparent: true })); r.rotation.x = -Math.PI / 2; G.add(r); }
  for (let i = 0; i < 5; i++) G.add(new THREE.Mesh(esfera(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4fbff' }))); G.visible = false; return G; });
let _ri = 0;
function respingo(P, a) { if (a < 0 || a > 0.7) return; const G = RESP[_ri++]; if (!G) return; G.visible = true; G.position.set(P.x, 0.02, P.z); const k = a / 0.7;
  G.children.forEach((c, i) => { if (i < 2) { c.scale.setScalar(0.6 + 1.6 * k + i * 0.3); c.material.opacity = 0.9 * (1 - k); } else { const j = i - 2, an = j / 5 * 6.28; c.position.set(Math.cos(an) * 0.12 * (1 + 2 * k), 0.25 * Math.sin(Math.PI * Math.min(1, k * 1.6)), Math.sin(an) * 0.1 * (1 + 2 * k)); c.visible = k < 0.62; } }); }
// ——— CASA DO PAI DE FAMÍLIA (x = −420): piso de madeira, parede de barro, a lamparina no nicho, a prateleira, o BANCO com o BAÚ aberto ———
const LAMP_P = V3(PX - 3.1, 1.62, -2.25);
const BAU_P = V3(PX + 0.12, 0, 0.52);   // [rev] o baú encostado À FRENTE do pai (a parte de trás 5 cm à frente do cartão): as coisas pousam no tampo, junto da mão   // o banco com o baú, À FRENTE do pai (só cobre as pernas: as mãos entram no baú por cima)
const BAU_TOPO = 0.3 + 0.32;   // o banco BAIXO: as mãos pegam no baú com o braço quase reto (nunca mão no quadril com o cotovelo para fora: regras 4/82)
const BAU_G = new THREE.Group(); scene.add(BAU_G);
{ const madeira = textura('#a8784a', g => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 43, 512, 41); } }, 3);
  add(scene, new THREE.Mesh(box(10, 0.06, 22), toon('#ffffff', { map: madeira })), PX, 0, 7.0, 0);
  const reboco = textura('#e8d0a8', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 3.6, 0.3), toon('#ffffff', { map: reboco })), PX, 1.8, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 3.6, 7), toon('#ffffff', { map: reboco })), PX + s * 4.2, 1.8, 0.6, 0.04);
  add(scene, new THREE.Mesh(box(10, 0.3, 9), toon('#6a4a30')), PX, 3.65, 0.5, 0.03);
  add(scene, new THREE.Mesh(box(0.7, 0.5, 0.18), toon('#c8a478')), LAMP_P.x, LAMP_P.y - 0.2, -2.38, 0.02);
  add(scene, new THREE.Mesh(elipG(0.12, 0.05, 0.07), toon('#b8743a')), LAMP_P.x, LAMP_P.y - 0.02, -2.32, 0.012);
  add(scene, new THREE.Mesh(box(2.0, 0.07, 0.32), toon('#7a5434')), PX + 1.9, 2.3, -2.32, 0.02);
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(cil(0.09 + 0.02 * (i % 2), 0.12, 0.32 + 0.06 * (i % 3), 10), toon(['#b8885a', '#c06a3a', '#d0a070', '#a85a30'][i])), PX + 1.2 + i * 0.45, 2.5, -2.3, 0.015);
  add(scene, new THREE.Mesh(box(2.6, 0.03, 1.5), toon('#2f6a8a', { map: textura('#2f6a8a', g => { g.strokeStyle = '#e8c070'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(512, 40 + i * 86); g.stroke(); } }, 1) })), PX - 0.2, 0.04, 0.6, 0);
  const mad = toon('#7a4a28'), mad2 = toon('#8a5228'), ferro = toon('#5a4a3a');
  add(BAU_G, new THREE.Mesh(box(0.86, 0.3, 0.46), mad), 0, 0.15, 0, 0.015);   // o banco
  add(BAU_G, new THREE.Mesh(box(0.7, 0.32, 0.4), mad2), 0, 0.3 + 0.16, 0, 0.015);   // o baú
  for (const x of [-0.24, 0.24]) add(BAU_G, new THREE.Mesh(box(0.045, 0.33, 0.42), ferro), x, 0.3 + 0.165, 0, 0.006);
  const tampa = add(BAU_G, new THREE.Mesh(box(0.7, 0.04, 0.4), mad2), -0.62, 0.02, 0.05, 0.012);   // a tampa TIRADA, no chão ao lado do banco (nada em pé atrás das mãos)
  /* [rev 2] nada DENTRO do baú: só as duas coisas que ele tira, em cima do tampo */ }
BAU_G.position.copy(BAU_P);
// a coisa NOVA: o vasinho de barro novo (laranja vivo e liso) com a terra escura e o BROTO verde, que cresce; origem = o fundo do vaso
const NOVO = new THREE.Group(); scene.add(NOVO);
const BROTO_N = new THREE.Group();
{ const perfil = [[0.0, 0], [0.05, 0.004], [0.065, 0.05], [0.07, 0.1], [0.08, 0.11], [0.072, 0.115], [0, 0.115]].map(([x, y]) => new THREE.Vector2(x, y));
  add(NOVO, new THREE.Mesh(new THREE.LatheGeometry(perfil, 22), toon('#e8743a')), 0, 0, 0, 0.006);
  add(NOVO, new THREE.Mesh(cil(0.064, 0.064, 0.01, 18), toon('#4a3020')), 0, 0.105, 0, 0.003);
  NOVO.add(BROTO_N); BROTO_N.position.set(0, 0.11, 0);
  add(BROTO_N, new THREE.Mesh(cil(0.005, 0.007, 0.09, 6), toon('#5aa83a')), 0, 0.045, 0, 0.003);
  for (const s of [-1, 1]) { const f = add(BROTO_N, new THREE.Mesh(elipG(0.035, 0.012, 0.02), toon('#6ac04a')), s * 0.03, 0.085, 0, 0.003); f.rotation.z = s * 0.45; } }
NOVO.visible = false;
// a coisa VELHA: um PERGAMINHO velho MEIO ABERTO — uma faixa de papel amarelado, de borda irregular e com manchas, entre duas varetas FINAS (sem puxadores), com um pouco
//   de papel enrolado em cada vareta; EM BRANCO (nenhum traço). Fica em pé, virado para a câmera; origem = o centro
const VELHO = new THREE.Group(); scene.add(VELHO);
const VELHO_W = 0.2, VELHO_H = 0.15;
{ const perg = textura('#d8bc84', g => { for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(130,92,40,${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 14 + rnd(i) * 40, 10 + rnd(i + 1) * 26, 0, 0, 7); g.fill(); } }, 1);
  const sh = new THREE.Shape(), N = 10, w = VELHO_W / 2, h = VELHO_H / 2;
  sh.moveTo(-w, -h); for (let i = 1; i <= N; i++) sh.lineTo(-w + 2 * w * i / N, -h + (rnd(i * 3.7) - 0.5) * 0.014);
  sh.lineTo(w, h); for (let i = N - 1; i >= 0; i--) sh.lineTo(-w + 2 * w * i / N, h + (rnd(i * 5.3) - 0.5) * 0.014); sh.closePath();
  const geo = new THREE.ShapeGeometry(sh); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / VELHO_W + 0.5, uv.getY(i) / VELHO_H + 0.5);
  const papel = new THREE.Mesh(geo, toon('#ffffff', { map: perg, side: THREE.DoubleSide })); VELHO.add(papel);
  const fundo = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })); fundo.scale.set(1.06, 1.12, 1); fundo.position.z = -0.003; VELHO.add(fundo);
  for (const s2 of [-1, 1]) { add(VELHO, new THREE.Mesh(cil(0.02, 0.02, VELHO_H + 0.01, 14), toon('#ffffff', { map: perg })), s2 * (w + 0.012), 0, 0, 0.004); add(VELHO, new THREE.Mesh(cil(0.005, 0.005, VELHO_H + 0.06, 8), toon('#6a4422')), s2 * (w + 0.012), 0, 0, 0.003); } }
VELHO.visible = false;
// ═════════ [rev 2 · regras 16/127/177] o INSERT 2D de "esconde de novo": as MÃOS dele (as mangas verde-azuladas descem do alto do quadro) FECHAM a tampa do baú, por inteiro e à
//   vista, e depois PUXAM a terra dos dois lados até cobrir o baú — no traço e na paleta dos cartões (contorno ameixa), preso à câmera, atrás da moldura ═════════
const INS_W = 540, INS_H = 960;
// o estado do insert no instante a (s desde o início do plano): tudo função pura do tempo
function estadoEsconde(a) {
  // [rev 3] as mãos NUNCA saltam: (1) na borda livre da tampa enquanto ela fecha (0,10–0,45 s); (2) em 0,36 s vão do meio da tampa fechada até a borda do buraco,
  //   a ±35% da largura (a ≥ 5% das bordas do quadro); (3) varrem a terra PARA DENTRO enquanto o monte cresce até cobrir o baú
  const kl = ease(a, 0.05, 0.55), ko = clamp((a - 0.56) / 0.3), kt = ease(a, 0.62, 1.16), ks = clamp((a - 0.86) / 0.31), sw = Math.sin((a - 0.86) * 10) * ease(a, 0.86, 0.96) * (1 - ease(a, 1.08, 1.17));   // velocidade CONSTANTE na ida e na varredura (≤ 5% da largura por quadro)
  const borda = [[lerp(168, 140, kl), lerp(320, 560, kl)], [lerp(372, 400, kl), lerp(320, 560, kl)]];   // a borda livre da tampa (aberta em pé atrás → fechada na frente)
  const ry = 205 * kt, yT = 650 - Math.max(64, ry) + 6, XB = 0.35 * INS_W;   // a altura do topo da terra; ±35% da largura a partir do meio
  const maos = [0, 1].map(i => { const sd = i ? 1 : -1, pT = [borda[i][0] - sd * 44, borda[i][1] + 4];   // na tampa
    if (a < 0.56) return pT;
    const pB = [270 + sd * XB, 650 - 64 + 6];   // na borda do buraco
    if (a < 0.86) return [lerp(pT[0], pB[0], ko), lerp(pT[1], pB[1], ko)];
    return [lerp(pB[0], 270 + sd * 95, ks) - sd * 14 * sw, lerp(pB[1], yT, ks)]; });   // puxando a terra para dentro, por cima do monte
  if (TESTE === 'maoSalta' && a > 0.66 && a < 0.7) maos.forEach(m => { m[0] += (m[0] < 270 ? -1 : 1) * 200; });
  if (TESTE === 'maoCortada' && a > 0.9) maos[0][0] = 10;
  return { kl, kt, borda, ry, maos, naTampa: kl > 0.001 && kl < 0.999 };
}
function desenhaEsconde(g, a) { const E = estadoEsconde(a), ink = INK;
  const lin = (pts, cor, w = 6) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); if (cor) { g.fillStyle = cor; g.fill(); } g.lineWidth = w; g.strokeStyle = ink; g.lineJoin = 'round'; g.stroke(); };
  const gr = g.createLinearGradient(0, 0, 0, INS_H); gr.addColorStop(0, '#9a6a3c'); gr.addColorStop(1, '#7a4c28'); g.fillStyle = gr; g.fillRect(0, 0, INS_W, INS_H);
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? 'rgba(60,34,14,.30)' : 'rgba(214,170,116,.22)'; g.beginPath(); g.ellipse(270, i * 75 + 20, 520, 16, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,160,110' : '60,36,16'},${.25 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * INS_W, rnd(i * 13) * INS_H, 3 + rnd(i) * 7, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
  g.beginPath(); g.ellipse(270, 650, 235, 88, 0, 0, 7); g.fillStyle = '#4a2e18'; g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();   // o buraco
  // o baú: o fundo de cima (com o ouro), a frente com as cintas e a tampa
  lin([[140, 560], [400, 560], [372, 500], [168, 500]], '#4a2a14');
  if (E.kl < 0.75) { for (let i = 0; i < 26; i++) { const x = 185 + rnd(i * 3.3) * 170, y = 512 + rnd(i * 5.1) * 38; g.beginPath(); g.ellipse(x, y, 15, 7, 0, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 3; g.strokeStyle = ink; g.stroke(); }
    for (const [x, y, c] of [[220, 520, '#d8344a'], [300, 515, '#2a9a5a'], [340, 528, '#3a6ad8']]) lin([[x, y - 11], [x + 9, y], [x, y + 11], [x - 9, y]], c, 3); }
  lin([[140, 560], [400, 560], [400, 700], [140, 700]], '#7a4622');
  for (const x of [190, 332]) lin([[x, 560], [x + 18, 560], [x + 18, 700], [x, 700]], '#4a3a30', 4);
  const [b0, b1] = E.borda; lin([[168, 500], [372, 500], b1, b0], '#8a5228');   // a tampa (dobradiça atrás; a borda livre desce até cobrir o topo)
  const tl = (u, w) => [lerp(168, b0[0], u) + (lerp(372, b1[0], u) - lerp(168, b0[0], u)) * w, lerp(500, b0[1], u)];
  for (const w of [0.2, 0.8]) { g.beginPath(); g.moveTo(...tl(0, w)); g.lineTo(...tl(1, w)); g.lineWidth = 14; g.strokeStyle = '#4a3a30'; g.stroke(); }
  // a TERRA: um monte que cresce dos dois lados até cobrir o baú
  if (E.ry > 1) { g.save(); const RY = E.ry + 40 * E.kt, contornoT = () => { g.beginPath(); for (let i = 0; i <= 64; i++) { const th = i / 64 * Math.PI * 2, base = Math.sin(th) > 0 ? 1 + 0.06 * Math.sin(th * 9 + 1.3) + 0.04 * Math.sin(th * 23) : 1 + 0.02 * Math.sin(th * 11);   // a BASE irregular (torrões), nunca reta
      const x = 270 + Math.cos(th) * 262 * base, y = 650 + Math.sin(th) * Math.min(RY, 150 + 0.4 * RY) * (Math.sin(th) > 0 ? base : 1) * (Math.sin(th) > 0 ? 1 : RY / Math.min(RY, 150 + 0.4 * RY)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
    contornoT(); g.fillStyle = '#6a4424'; g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.lineJoin = 'round'; g.stroke(); contornoT(); g.clip();
    for (let i = 0; i < 70; i++) { const an = rnd(i * 2.7) * 6.28, r = Math.sqrt(rnd(i * 4.1)); const x = 270 + Math.cos(an) * r * 240, y = 650 + Math.sin(an) * r * (E.ry + 30 * E.kt); if (y > 750) continue; g.beginPath(); g.ellipse(x, y, 5 + rnd(i) * 7, 3 + rnd(i) * 4, 0, 0, 7); g.fillStyle = rnd(i * 9) > .5 ? 'rgba(150,104,60,.8)' : 'rgba(50,30,14,.6)'; g.fill(); } g.restore(); }
  // as MÃOS e as mangas (de cima do quadro), na tampa ou na terra
  for (const [i, [hx, hy]] of E.maos.entries()) { const sx = i ? 420 : 120;
    g.beginPath(); g.moveTo(sx - 34, -20); g.lineTo(sx + 34, -20); g.lineTo(hx + 26, hy - 30); g.lineTo(hx - 26, hy - 30); g.closePath(); g.fillStyle = '#3d8a7a'; g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();
    g.beginPath(); g.ellipse(hx, hy - 6, 30, 26, 0, 0, 7); g.fillStyle = '#d0a07a'; g.fill(); g.lineWidth = 6; g.stroke();
    for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(hx - 20 + f * 13, hy + 18, 7, 13, 0, 0, 7); g.fillStyle = '#d0a07a'; g.fill(); g.lineWidth = 4; g.stroke(); }
    g.beginPath(); g.ellipse(hx + (i ? -30 : 30), hy - 2, 9, 14, i ? 0.6 : -0.6, 0, 7); g.fillStyle = '#d0a07a'; g.fill(); g.lineWidth = 4; g.stroke(); } }
const INSERT_ESC = mkAdereco(INS_W, INS_H, (g, e) => desenhaEsconde(g, +e), 1 / INS_H);
function poeInsert(A, estado) { if (A.key !== estado) { A.g.clearRect(0, 0, A.wpx, A.hpx); A.desenha(A.g, estado); A.t.needsUpdate = true; A.key = estado; }
  const d = 0.65, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); A.m.visible = true; A.m.material.color.set('#ffffff'); A.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); A.m.quaternion.copy(cam.quaternion); A.m.scale.setScalar(hh); A.m.updateMatrixWorld(); }

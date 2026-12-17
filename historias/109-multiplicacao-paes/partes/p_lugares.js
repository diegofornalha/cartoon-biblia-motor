// ═════════ [109] LUGARES: a BEIRA DO LAGO (um mundo só: a praia corre ao longo de x em z = SH; a água para z < SH; a outra margem longe, com a cidade) ═════════
//   x = 0: o CAMPO de capim onde Jesus desembarca e o povo senta · x = −80: o embarque (o barco sai da margem, a cidade fica para trás) · x = −40: a trilha da margem (a galera vai a pé)
const SH = -6;                       // a linha da praia
const XB = -80, XT = -40;            // o barco (02) e a trilha (03)
const repTx = (t, rx, rz) => { t.repeat.set(rx, rz); return t; };
// o capim (z de SH + 1,4 até longe), a faixa de areia molhada e seca (regras 94/160: textura em tudo)
add(scene, new THREE.Mesh(box(700, 0.06, 150), toon('#ffffff', { map: repTx(capim('#a2b862', 1), 140, 30) })), 0, 0, SH + 1.4 + 75, 0);
add(scene, new THREE.Mesh(box(700, 0.06, 2.0), toon('#ffffff', { map: repTx(terraTx('#e2cc98', 1), 140, 1) })), 0, -0.006, SH + 0.45, 0);
// a ÁGUA (texto riscado claro, nunca lisa: regras 94/136/160) e a OUTRA MARGEM (terra, morros verde-oliva, a cidade de muralha longe)
const AGUA_TX = textura('#ffffff', g => { for (let i = 0; i < 300; i++) { const y = rnd(i * 3.1) * 512, x = rnd(i * 7.7) * 512, w = 30 + rnd(i * 1.3) * 120;
  g.fillStyle = i % 4 === 0 ? 'rgba(255,236,200,.45)' : 'rgba(225,240,255,.40)'; g.fillRect(x, y, w, 2 + rnd(i) * 3); } }, 1);
AGUA_TX.repeat.set(70, 40);
const aguaMat = toon('#4f86c4', { emissive: new THREE.Color('#1e4a7c'), emissiveIntensity: 0.35, map: AGUA_TX });
const AGUA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(700, 140), aguaMat), 0, -0.02, SH - 70, 0); AGUA.rotation.x = -Math.PI / 2;
add(scene, new THREE.Mesh(box(700, 0.06, 200), toon('#ffffff', { map: repTx(capim('#98b05a', 1), 100, 30) })), 0, 0, SH - 140 - 100, 0);
morros(-60, -175, 7, 260); morros(160, -180, 6, 240); morros(-260, -180, 5, 200);
cidade(XB - 36, -152, 1.6, 30, true);   // a cidade fica do lado ESQUERDO do embarque, do outro lado da água: o barco anda para a DIREITA, para longe dela
aldeia(XB - 62, -150, 1.4, 6);
// morros atrás do campo (quem olha para +z vê terra, nunca o vazio)
morros(0, 140, 7, 260);
// pedras e arbustos na beira (o "lugar deserto": nenhuma casa por perto)
rocha(-6.2, SH + 2.4, 0.45, 1); rocha(6.8, SH + 2.0, 0.4, 2); arbusto(-7.4, SH + 3.4, 1.1); arbusto(7.6, SH + 3.8, 1.0);
oliveira(-9.5, 4.0, 1.1); oliveira(9.8, 5.0, 1.0); oliveira(-12.0, 9.0, 1.05); oliveira(12.5, 9.5, 1.1);
rocha(XT - 6, SH + 2.6, 0.4, 3); arbusto(XT + 7, SH + 3.2, 1.0); oliveira(XT - 12, 3.0, 1.0); oliveira(XT + 13, 4.0, 1.05);
// ——— o BARCO (o casco da 044/067: tábuas, a faixa azul, o convés, as bordas, o mastro com a vela enrolada) ———
const BARCO = new THREE.Group(); BARCO.scale.setScalar(0.62); scene.add(BARCO);
const DECK = 0.5;
{ const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025);
  add(BARCO, new THREE.Mesh(cil(0.08, 0.11, 4.6, 10), toon('#6a4428')), -2.4, DECK + 2.3, -0.6, 0.025);
  const verga = add(BARCO, new THREE.Mesh(cil(0.06, 0.06, 3.4, 8), toon('#6a4428')), -2.4, DECK + 4.1, -0.5, 0.02); verga.rotation.z = Math.PI / 2;
  add(BARCO, new THREE.Mesh(cil(0.17, 0.17, 3.1, 10), toon('#efe4c8')), -2.4, DECK + 3.9, -0.5, 0.03).rotation.z = Math.PI / 2; }
const BARCO_Y = -0.12, DECK_Y = BARCO_Y + (DECK + 0.03) * 0.62;   // a altura do convés no mundo (onde ficam os pés)
// a PRANCHA de desembarque (da borda do barco até a areia): Jesus desce por ela (regra 17: ninguém dentro do barco; o pé sempre numa superfície)
const PRANCHA = add(scene, new THREE.Mesh(box(0.42, 0.05, 1.9), toon('#9a6a3a')), 0, 0, 0, 0.02); PRANCHA.visible = false;
// as ONDINHAS (a água se mexe em função do tempo: render puro, regra 198)
function aguaEm(t) { AGUA_TX.offset.set((t * 0.012) % 1, (t * 0.02) % 1); }
// ——— a MULTIDÃO LONGE (os "cinco mil"): figurinhas simples (corpo + cabeça, cores das roupas), nos dois lados do campo, ao longo da praia; em pé até o "sentar",
//     depois sentadas em rodas (a altura do corpo desce em rampa, função do tempo). Não são cartões: ficam a ≥ 7 m de quem fala, como cenário ———
const MULT_N = 340, MULT = [];
{ const cores = ['#c86a3a', '#4f78b0', '#e8dcc0', '#7a5a9a', '#5a8a4a', '#d8b04a', '#a04a3a', '#3a6a8a', '#e6d3b0', '#8a5a34'], peles = ['#e2b48c', '#c99a72', '#a8724e', '#d9a87e'];
  const corpoG = new THREE.ConeGeometry(0.3, 1.0, 10); corpoG.translate(0, 0.5, 0);
  const corpo = new THREE.InstancedMesh(corpoG, toon('#ffffff'), MULT_N), cab = new THREE.InstancedMesh(esfera(0.15, 10, 8), toon('#ffffff'), MULT_N);
  const cont = new THREE.InstancedMesh(corpoG, inkMat, MULT_N), contC = new THREE.InstancedMesh(esfera(0.15, 10, 8), inkMat, MULT_N);
  const c = new THREE.Color();
  for (let i = 0; i < MULT_N; i++) { const lado = i % 2 ? 1 : -1, roda = Math.floor(i / 10), j = i % 10, atras = i >= 260, ra = Math.floor((i - 260) / 10);
    const cx = atras ? -4.6 + (ra % 4) * 3.05 + rnd(ra) * 0.5 : lado * (8 + (roda % 6) * 4.2 + rnd(roda) * 1.2), cz = atras ? 5.4 + Math.floor(ra / 4) * 3.0 + rnd(ra * 3) * 0.4 : SH + 2.2 + Math.floor(roda / 6) * 3.4 + rnd(roda * 3) * 0.8;   // (atras: as rodas ATRÁS do povo do campo)
    const a = j / 10 * Math.PI * 2 + rnd(roda * 7), r = 1.0 + rnd(i * 3) * 0.25;   // rodas de ~10 (Mc 6,40: "em grupos")
    MULT.push({ x: cx + Math.cos(a) * r * 1.3, z: cz + Math.sin(a) * r * 0.8, s: 0.8 + rnd(i * 11) * 0.25 });
    corpo.setColorAt(i, c.set(cores[Math.floor(rnd(i * 5) * cores.length)])); cab.setColorAt(i, c.set(peles[Math.floor(rnd(i * 13) * peles.length)])); }
  for (const m of [corpo, cab, cont, contC]) { m.frustumCulled = false; scene.add(m); }
  MULT.corpo = corpo; MULT.cab = cab; MULT.cont = cont; MULT.contC = contC; }
const _mm = new THREE.Matrix4(), _mq = new THREE.Quaternion(), _ms = new THREE.Vector3(), _mp = new THREE.Vector3();
// k = 0 em pé, 1 sentado (rampa); on = visível
function multidao(on, k = 0) { for (const m of [MULT.corpo, MULT.cab, MULT.cont, MULT.contC]) m.visible = on; if (!on) return;
  MULT.forEach((q, i) => { const s = q.s, hc = lerp(1.0, 0.5, k) * s, larg = lerp(1, 1.5, k);
    _mm.compose(_mp.set(q.x, 0, q.z), _mq.identity(), _ms.set(larg * s, hc, larg * s)); MULT.corpo.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, 0, q.z), _mq.identity(), _ms.set(larg * s * 1.08, hc * 1.04, larg * s * 1.08)); MULT.cont.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, hc + 0.13 * s, q.z), _mq.identity(), _ms.set(s, s, s)); MULT.cab.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, hc + 0.13 * s, q.z), _mq.identity(), _ms.set(s * 1.15, s * 1.15, s * 1.15)); MULT.contC.setMatrixAt(i, _mm); });
  for (const m of [MULT.corpo, MULT.cab, MULT.cont, MULT.contC]) m.instanceMatrix.needsUpdate = true; }
const CASAS_A = [];   // (nenhuma casa perto de quem aparece: a cidade fica do outro lado da água)
// ═════════ [109] ADEREÇOS DESENHADOS (no traço e na paleta dos cartões): o CESTO dos cinco pães e dois peixes, os PÃES e os PEIXES soltos (cada um é um adereço: a CONTA
//   na tela, regras 134/179), o pão que Jesus PARTE (as metades com o miolo claro: regra 44), os pedaços que o povo COME e os DOZE CESTOS de sobra ═════════
const PXK = 0.0016;   // o cesto: 300 × 170 px → 0,48 m × 0,27 m  [v110 rev: cabe inteiro no insert das mãos]
function desenhaCesto5(g) {
  const body = () => { g.beginPath(); g.moveTo(14, 40); g.lineTo(286, 40); g.lineTo(250, 160); g.lineTo(50, 160); g.closePath(); };
  body(); g.fillStyle = '#d8a860'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 7; i++) { g.strokeStyle = '#a87438'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 56 + i * 17); g.lineTo(300, 56 + i * 17); g.stroke(); }
  for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(168,116,56,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(24 + i * 23, 40); g.lineTo(54 + i * 17.5, 160); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(6, 30, 288, 22, 10); g.fillStyle = '#e6b870'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const CESTO5_PEGA = [[72, 62], [228, 62]];   // [v110] as mãos na BORDA da frente (0,28 m entre elas = MAO_CESTO): cotovelos abaixo do ombro
const CESTO5 = mkAdereco(300, 170, desenhaCesto5, PXK);
// um PÃO (o mesmo desenho do pão grande, achatado e com os cortes; 0,14 m) e um PEIXE COZIDO (dourado-castanho, as marcas da brasa, o olho fechado: nada vivo, nada cru)
const PXL = 0.00045;   // o pão: 312 × 188 px → 0,14 m × 0,085 m
const mkPao = () => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 0), PXL);
function desenhaPeixe(g) {
  g.beginPath(); g.moveTo(26, 30); g.lineTo(4, 10); g.lineTo(6, 52); g.closePath(); g.fillStyle = '#b06a2e'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();   // a cauda
  const corpo = () => { g.beginPath(); g.ellipse(76, 31, 54, 22, 0, 0, 7); };
  corpo(); const gr = g.createLinearGradient(0, 9, 0, 53); gr.addColorStop(0, '#e2a35a'); gr.addColorStop(1, '#a8642a'); g.fillStyle = gr; g.fill();
  g.save(); corpo(); g.clip(); for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(90,48,18,.75)'; g.lineWidth = 5; g.beginPath(); g.moveTo(44 + i * 20, 14); g.lineTo(32 + i * 20, 48); g.stroke(); } g.restore();
  corpo(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 4; g.beginPath(); g.arc(112, 26, 5, 0.2, Math.PI - 0.2); g.stroke(); }   // o olho FECHADO (um tracinho curvo): peixe assado, não um bicho vivo
const PXF = 0.0015;   // o peixe: 132 × 62 px → 0,20 m × 0,09 m  [v110 rev: cabe atrás da borda do cesto menor]
const mkPeixe = () => mkAdereco(132, 62, desenhaPeixe, PXF);
const PAES5 = Array.from({ length: 5 }, () => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 0), 0.00042)), PEIXES2 = Array.from({ length: 2 }, mkPeixe);
// onde cada um fica no desenho do cesto (px do cesto): dois pães atrás, três na frente, os dois peixes deitados na borda da frente
// [v110 rev · regra 138] nada flutua: os dois de TRÁS ficam ATRÁS do cesto (a borda cobre a parte de baixo), os três da frente apoiados na borda; os peixes atrás, entre eles
const LUGAR5 = [[98, 6], [202, 6], [46, 53], [150, 53], [254, 53]], LUGAR2 = [[66, 24], [234, 24]];
// o pão que Jesus segura e PARTE (o mesmo tamanho dos do cesto: regra 157) e as duas metades
const PAO_J = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, e === 'e'), 0.00042);
const MEIA_J = [mkAdereco(PAO_W, PAO_H, g => cascaPao(g, -1), 0.00042), mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 1), 0.00042)];
// os PEDAÇOS que o povo come (a metade de pão pequena, com o miolo à vista; encolhe a cada mordida) e o pão que o discípulo DÁ
const PEDACOS = Array.from({ length: 8 }, (_, i) => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, i % 2 ? 1 : -1), PXL));
const PAO_DA = mkPao();
// os DOZE CESTOS de sobra: o cesto cheio de pedaços (as metades com o miolo claro por cima da borda)
// [v110 rev] CHEIO: um MONTE de pedaços (o miolo claro para cima) saindo por cima da borda; o desenho tem 30 px a mais em cima para o monte
function desenhaCestoSobra(g) { g.save(); g.translate(0, 30);
  for (const [x, y, r, l] of [[60, 18, -0.25, -1], [112, 8, 0.12, 1], [164, 4, -0.1, -1], [214, 10, 0.2, 1], [252, 22, 0, -1], [88, 26, 0.3, 1], [140, 22, -0.2, 1], [190, 24, 0.1, -1], [236, 28, -0.15, 1]]) {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(0.32, 0.32); g.translate(-PAO_C[0], -PAO_C[1]); cascaPao(g, l); g.restore(); }
  desenhaCesto5(g); g.restore(); }
const CESTOS12 = Array.from({ length: 12 }, () => mkAdereco(300, 200, desenhaCestoSobra, 0.0016));

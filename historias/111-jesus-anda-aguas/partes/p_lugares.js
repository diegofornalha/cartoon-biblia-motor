// ═════════ [111] LUGARES: o LAGO (x = LX, longe de todos os lugares herdados: 0 … 1600 e −900) ═════════
//   a BEIRA de areia (z > SH) ao entardecer · o MONTE (x = XM: um morro de capim com a trilha que sobe) · o MEIO DO LAGO à noite (x = XN, z = ZN), a outra margem longe
const LX = -2400, SH = -4;            // a linha da praia (a água para z < SH)
const XM = LX - 70;                   // o MONTE
const XN = LX + 150, ZN = -60;        // o meio do lago (o barco à noite)
// a ÁGUA (de 093: os traços curvos claros e escuros do mar, nunca lisa: regras 94/136/160), que ANDA com o tempo (aguaEm(t): função pura de t, regra 198)
const LAGO_TX = textura('#ffffff', g => { for (let i = 0; i < 170; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '225,242,255' : '10,40,100'},${.30 + rnd(i * 3) * .30})`; g.lineWidth = 4 + rnd(i * 7) * 5;
  const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 8, x + 44, y); g.stroke(); } }, 1);
LAGO_TX.repeat.set(200, 100);
const LAGO_M = toon('#4a7ec0', { map: LAGO_TX, emissive: new THREE.Color('#10305e'), emissiveIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: 1 });
const LAGO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1000, 500), LAGO_M), LX, 0, SH - 250, 0); LAGO.rotation.x = -Math.PI / 2;
function aguaEm(t, cor) { LAGO_TX.offset.set((t * 0.03) % 1, (t * 0.05) % 1); LAGO_M.color.set(cor); }
// a BEIRA (areia molhada e seca, capim atrás) e a OUTRA MARGEM (terra e morros verde-oliva, longe)
add(scene, new THREE.Mesh(box(420, 0.06, 3.0), toon('#ffffff', { map: (t => { t.repeat.set(140, 1); return t; })(terraTx('#c8b080', 1)) })), LX, 0.0, SH + 1.5, 0);
add(scene, new THREE.Mesh(box(420, 0.06, 12), toon('#ffffff', { map: (t => { t.repeat.set(140, 4); return t; })(terraTx('#e0cc98', 1)) })), LX, 0.01, SH + 9.0, 0);
add(scene, new THREE.Mesh(box(420, 0.06, 120), toon('#ffffff', { map: (t => { t.repeat.set(100, 30); return t; })(capim('#98b05a', 1)) })), LX, 0.0, SH + 75, 0);
add(scene, new THREE.Mesh(box(1000, 0.06, 200), toon('#ffffff', { map: (t => { t.repeat.set(100, 20); return t; })(capim('#8aa452', 1)) })), LX, 0.0, SH - 600, 0);
morros(LX - 100, SH - 470, 7, 420); morros(LX + 200, SH - 480, 7, 420);
morros(LX, SH + 160, 7, 300);   // atrás da beira (quem olha para +z vê terra)
palmeira(LX - 6.5, SH + 7.5, 4.2); palmeira(LX + 7.2, SH + 9.0, 4.6); rocha(LX - 4.8, SH + 3.2, 0.42, 1); rocha(LX + 5.4, SH + 2.6, 0.36, 2); arbusto(LX + 8.5, SH + 5.5, 1.1);
// ——— o MONTE: um morro de capim (meia elipsoide) com a trilha pela crista; o alto plano em XM + 1,6 (onde Jesus ora); pedras e uma oliveira longe da cabeça ———
const MTE = { cx: XM + 2.2, cz: SH + 8, rx: 7.5, ry: 2.4, rz: 5.0 };
const montY = (x, z) => { const q = 1 - ((x - MTE.cx) / MTE.rx) ** 2 - ((z - MTE.cz) / MTE.rz) ** 2; return q > 0 ? MTE.ry * Math.sqrt(q) : 0; };
{ const m = add(scene, new THREE.Mesh(elipG(MTE.rx, MTE.ry, MTE.rz, 40, 20), toon('#ffffff', { map: (t => { t.repeat.set(6, 4); return t; })(capim('#8ea656', 1)) })), MTE.cx, 0, MTE.cz, 0);
  rocha(XM + 5.6, SH + 9.4, 0.5, 3, 0.7, montY(XM + 5.6, SH + 9.4) - 0.2); rocha(XM - 2.6, SH + 9.0, 0.45, 1, 0.7, montY(XM - 2.6, SH + 9.0) - 0.15); }
// ——— o BARCO (o casco aprovado de 044/067/109: tábuas, a faixa azul, o convés e as duas bordas; SEM mastro: nenhuma aresta vertical atrás das cabeças, regra 109) ———
const BOAT_S = 0.7, DECK = 0.5, BARCO_Y = -0.12;
const BARCO = new THREE.Group(); BARCO.scale.setScalar(BOAT_S); scene.add(BARCO); BARCO.visible = false;
{ const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025); }
// ——— as ONDAS: cristas (meias elipsoides azul-escuras com a espuma clara em cima) que nascem, crescem e somem enquanto andam (função de t: regra 198); a altura segue o vento ———
const ONDA_M = toon('#2c5a9a'), ESPUMA_M = toon('#e4f0ff');
const ONDAS = Array.from({ length: 34 }, (_, i) => { const G = new THREE.Group(); scene.add(G); G.visible = false;
  add(G, new THREE.Mesh(elipG(1.0, 1.0, 1.0, 20, 10), ONDA_M), 0, 0, 0, 0.02); add(G, new THREE.Mesh(elipG(0.78, 0.16, 0.42, 16, 6), ESPUMA_M), 0.08, 0.9, 0, 0.012); return G; });
// a ONDA GRANDE da frente (23: "o vento simplesmente para"): a mesma crista, sozinha, que BAIXA na palavra (regra 29: _transf)
const ONDA_F = new THREE.Group(); scene.add(ONDA_F); ONDA_F.visible = false;
const ONDA_FM = new THREE.MeshBasicMaterial({ color: '#28569c' });   // sem a luz do céu por cima (a toon clareava o topo largo: lia como gelo)
// [rev 1 · regra 13] a onda tem FORMA DE CRISTA (perfil com a ponta curvada para a frente) e a ESPUMA em franja recortada na crista (domos lisos liam como pedras/bolhas)
const CRISTA = (() => { const sh = new THREE.Shape(); sh.moveTo(-1, 0); sh.bezierCurveTo(-0.6, 0.05, -0.3, 0.45, 0.05, 0.8); sh.bezierCurveTo(0.3, 1.02, 0.7, 1.0, 0.85, 0.72);
  sh.bezierCurveTo(0.9, 0.6, 0.78, 0.5, 0.68, 0.58); sh.bezierCurveTo(0.6, 0.66, 0.55, 0.6, 0.6, 0.45); sh.bezierCurveTo(0.65, 0.3, 0.8, 0.12, 1, 0); sh.lineTo(-1, 0);   // a ponta ENROLA para a frente (onda quebrando)
  return new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false, curveSegments: 12 }); })();
const FRANJA = (() => { const sh = new THREE.Shape(), up = [[-0.1, 0.7], [0.1, 0.86], [0.3, 0.97], [0.5, 1.0], [0.7, 0.95], [0.85, 0.72], [0.8, 0.6], [0.7, 0.57]], dn = [[0.74, 0.7], [0.66, 0.8], [0.58, 0.74], [0.5, 0.86], [0.4, 0.8], [0.3, 0.88], [0.2, 0.78], [0.1, 0.8], [0.0, 0.7]];
  sh.moveTo(...up[0]); up.slice(1).forEach(p => sh.lineTo(...p)); dn.forEach(p => sh.lineTo(...p)); sh.lineTo(...up[0]); return new THREE.ExtrudeGeometry(sh, { depth: 0.62, bevelEnabled: false }); })();
const ESPUMA_B = new THREE.MeshBasicMaterial({ color: '#d4e4fa' });
const ONDA_1 = new THREE.Group(); scene.add(ONDA_1); ONDA_1.visible = false;   // [rev 1] UMA crista (a que bate no casco no plano 06)
{ const c = add(ONDA_1, new THREE.Mesh(CRISTA, ONDA_FM), 0, 0, -0.3, 0.02); const f = add(ONDA_1, new THREE.Mesh(FRANJA, ESPUMA_B), 0, 0, -0.29, 0); }
for (const [dx, sx, sy] of [[-1.25, 0.8, 0.8], [0.0, 0.9, 1.0], [1.25, 0.8, 0.85]]) { const c = add(ONDA_F, new THREE.Mesh(CRISTA, ONDA_FM), dx, 0, -0.3, 0.02); c.scale.set(sx, sy, 1); const f = add(ONDA_F, new THREE.Mesh(FRANJA, ESPUMA_B), dx, 0, -0.29, 0); f.scale.set(sx, sy, 1); }
// ——— o VENTO: traços brancos finos que passam depressa, rente à água e bem acima das cabeças (nunca na altura dos rostos) ———
const VENTO_M = new THREE.MeshBasicMaterial({ color: '#eef4ff', transparent: true, opacity: 0.55, depthWrite: false, fog: false });
const VENTOS = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(box(1.4, 0.022, 0.022), VENTO_M); m.visible = false; scene.add(m); return m; });
// ——— os RESPINGOS na proa (bolinhas brancas em arco, função de t) e os ANÉIS na água (os passos sobre o mar, o afundar) ———
const RESP_M = new THREE.MeshBasicMaterial({ color: '#dceaff' });   // [rev 1 · regra 13] respingo CLARO e sem luz (cinza com a toon: lia como rebite/olho), em gota alongada
const RESP = Array.from({ length: 18 }, () => add(scene, new THREE.Mesh(esfera(0.03, 8, 6), RESP_M), 0, -9, 0, 0));
const JATO_A = Array.from({ length: 30 }, () => add(scene, new THREE.Mesh(esfera(0.04, 8, 6), RESP_M), 0, -9, 0, 0));   // o ESTOURO da onda no casco (plano 06)
const ANEL_M = () => new THREE.MeshBasicMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
// [rev 1 · regra 13] a ESPUMA na cintura de quem está dentro da água: um anel largo e claro no nível da água; a metade da FRENTE cobre o corte reto do cartão
const ESPUMA_C = new THREE.Mesh(new THREE.RingGeometry(0.5, 1.0, 40), new THREE.MeshBasicMaterial({ color: '#d4e4fa', transparent: true, opacity: 0.9, depthWrite: false })); ESPUMA_C.rotation.x = -Math.PI / 2; ESPUMA_C.renderOrder = 3; ESPUMA_C.visible = false; scene.add(ESPUMA_C);
const ANEIS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 40), ANEL_M()); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 2; scene.add(m); return m; });

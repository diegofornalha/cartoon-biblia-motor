// 081 · Gálatas 5 — "Liberdade e vida no Espírito" (narração 078_galatas-5-liberdade-espirito.mp3, 66,24 s; a última palavra termina em 66,32) — estilo Cartoon 3D.
// Sem texto, letras ou números (o rolo da lei é EM BRANCO). Deus só como LUZ (coluna contínua que desce de fora do quadro até a poça: regras 28/98/103).
// "Cristo libertou": o homem leva uma CANGA de madeira atravessada nos ombros (pinos PARA CIMA, as mãos À FRENTE da viga: regras 62/70); a luz desce atrás dele,
//   ele solta as mãos e a canga escorrega para trás e cai no chão (≥ 15% da altura: regra 29). Nada de corrente, nada preso ao pescoço, nenhuma cara de dor.
// "Impulso egoísta" = um homem abraça um cesto de pães e vira a cara para o pobre que pede (mãos em concha). "Servir um ao outro" = o liberto ENTREGA o cesto dele
//   ao pobre (o cesto viaja de mão em mão e pousa nas mãos em concha: regras 32/46/47/97). "Ama o próximo como a si" = mão no ombro do outro + mão no próprio peito.
// "Se mordendo e se devorando" = dois homens disputam um pão grande, de cara brava (bronca, sem golpe), e o pão RASGA ao meio (miolo claro para a câmera: regra 44),
//   as migalhas caem no chão. No fim eles juntam as duas metades: "escolher amor". "Os dois puxam para lados opostos" = uma BALANÇA inteira (regra 65) com uma
//   pedra escura num prato e uma gota-estrela de luz no outro, balançando. "Andai no Espírito" = caminhada LATERAL, sempre da esquerda para a direita (regras 38/104),
//   com a coluna de luz suave junto dele. "Lei mandando e você obedecendo no medo" = LEMBRANÇA com moldura dourada (regra 59): um escriba aponta, o homem de canga se encolhe.
// Lugares: a praça da Galácia (x = 0; lugares fixos LA), a ponta oeste da praça (caminhada, x ≈ −9 … −6), a balança (x = 8) e o canto da lembrança (x = 13).
// Base: 077-lucas9-confissao (pessoa, ik/ikRamo/gesto/conchaDe, colunas 3D, auditoria completa) + bloco [081] da auditoria (canga, adereço pela mão, pão rasgado,
//   briga sem golpe, balança inteira, escriba só na moldura). Casos que PRECISAM falhar: testeQuebra() (?teste=…).
// [módulo] reescrita sobre a lib/ (exemplo do CONTRATO.md): a biblioteca traz palco, céu, elenco, braços, efeitos, câmera e a auditoria geral;
//   aqui ficam só o cenário, os adereços, o elenco, os planos (tabela planos(), presos ao JSON de tempos) e as regras próprias (extras).
import { S } from './lib/estado.js';
import { THREE, W, H, scene, cam, add, toon, tex, canvas, textura, box, esfera, cil, V3, proj, camR, frente, atras, noRaio, yawDe, caixaTela, altObj, visivel, mixc, INK, hemi, key, skyMat } from './lib/stage.js';
import { clamp, sm, ease, lerp, rnd, pulso, lin } from './lib/math.js';
import { AMB, ambiente } from './lib/sky.js';
import { palmeira, oliveira, fachada, pedraTx, OBST, CENARIO } from './lib/scenery.js';
import { glowT, glowPeito, mkCil, mkPoca, luzSobre, moldura, MOLDURA } from './lib/fx.js';
import { ELENCO, elenco, cards, pessoa, poe, poseCartao, rostoCartao, uvVis, noDesenho, praca, passo, maoNo, maoW, segura } from './lib/cast.js';
import { bracoPos, ikRamo, ikFora, ramoDe, reta, flexiona, conchaDe, gesto, umBraco, ikG, SOLTO_O } from './lib/arms.js';
import { TU_D, APONTA, PEITO_I, PALMAS_C, PALMAS_F, naoDe } from './lib/poses.js';
import { B, troca, fala } from './lib/expr.js';
import { camAt, camMove, pos } from './lib/camera.js';
import { mkAdereco, poeAdereco, ptAdereco, ancora, _ell } from './lib/props.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';

// ═════════ A PRAÇA DA GALÁCIA (x = 0): chão de lajes, FACHADA contínua de casas de barro ao fundo (sem juntas sobre as cabeças: regra 109), palmeiras e oliveiras ═════════
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(120,90,60,.45)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  for (let j = 0; j < 8; j++) { const y = j * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,215' : '130,100,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
{
  add(scene, new THREE.Mesh(box(70, 0.06, 60), toon('#ffffff', { map: lajeTx('#d8c49a', 16) })), 0, 0, -10, 0);
  fachada(-26, 34, -8.2, 3.0, 2.2, '#e4cca2', 23);
  fachada(-26, 34, -13.5, 4.6, 2.5, '#d8c098', 17);
  palmeira(-3.6, -5.6, 5.2); oliveira(6.8, -5.4, 1.0); palmeira(10.5, -6.2, 5.8); oliveira(-12.5, -5.4, 0.95); oliveira(-12.0, -6.4, 0.9); palmeira(16.5, -5.8, 5.4);
}
const BANCO = [4.55, -0.5], BANCO_H = 0.55;   // [v82 rev 2] banco BAIXO e mais largo que alto (0,9 × 0,52 m), à frente dos dois: cobre só as pernas, nunca o tronco
{ const b = add(scene, new THREE.Mesh(box(0.7, BANCO_H, 0.3), toon('#ffffff', { map: pedraTx })), BANCO[0], BANCO_H / 2, BANCO[1], 0.03); OBST.push({ m: b, o: 'banco' }); }

// ═════════ [081] a CANGA (o jugo): viga de madeira escura (1,3 m) com DOIS PARES de pinos PARA CIMA (regra 62: pinos para baixo parecem mesa) ═════════
const CANGA = new THREE.Group(); scene.add(CANGA);
const CANGA_L = 1.15, CANGA_PINOS = [-0.52, -0.37, 0.37, 0.52];   // [081] 1,15 m: as pontas não encostam nos figurantes do fundo
{ const mad = toon('#7a4a24');
  add(CANGA, new THREE.Mesh(box(CANGA_L, 0.1, 0.13), mad), 0, 0, 0, 0.02);
  for (const x of CANGA_PINOS) add(CANGA, new THREE.Mesh(cil(0.022, 0.026, 0.16, 8), mad), x, 0.13, 0, 0.012); }
const CANGA_CEN = { g: CANGA, tipo: 'canga', troncos: [], fixo: false }; CENARIO.push(CANGA_CEN);
const CANGA_CHAO = V3(-0.78, 0.05, 0.62);   // [v82 rev] onde ela fica, deitada no chão AO LADO dele (0,4 m do corpo), um pouco à frente: nunca entre os pés

// ═════════ [081] a BALANÇA (x = 8): poste, travessão que gira em z, dois pratos; no esquerdo a PEDRA escura e bruta (a carne), no direito a GOTA-ESTRELA de luz (o Espírito) ═════════
const BX = 8.0, BZ = -1.0, PIV = 1.38, BRACO = 0.72, PEND = 0.56;
const BAL = { trav: new THREE.Group(), pratos: [new THREE.Group(), new THREE.Group()], fixo: [] };
{ const mad = toon('#8a5a34'), bronze = toon('#c8963a');
  BAL.fixo.push(add(scene, new THREE.Mesh(box(0.7, 0.12, 0.5), toon('#9a8468')), BX, 0.06, BZ, 0.03));
  BAL.fixo.push(add(scene, new THREE.Mesh(cil(0.05, 0.065, PIV, 12), mad), BX, PIV / 2 + 0.1, BZ, 0.025));
  BAL.fixo.push(add(scene, new THREE.Mesh(esfera(0.075, 14, 10), bronze), BX, PIV + 0.1, BZ, 0.02));
  scene.add(BAL.trav); BAL.trav.position.set(BX, PIV, BZ);
  add(BAL.trav, new THREE.Mesh(box(2 * BRACO + 0.08, 0.06, 0.07), mad), 0, 0, 0, 0.022);
  for (const s of [-1, 1]) add(BAL.trav, new THREE.Mesh(esfera(0.04, 10, 8), bronze), s * BRACO, 0, 0, 0.015);
  for (const P of BAL.pratos) { scene.add(P);
    add(P, new THREE.Mesh(cil(0.24, 0.17, 0.06, 24), bronze), 0, -PEND, 0, 0.018);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5, x = Math.cos(a) * 0.2, z = Math.sin(a) * 0.2, L = Math.hypot(x, PEND - 0.03, z);
      const h = new THREE.Mesh(cil(0.007, 0.007, L, 5), toon('#6a5030')); h.position.set(x / 2, -(PEND - 0.03) / 2, z / 2); P.add(h);
      h.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(-x, PEND - 0.03, -z).normalize()); } }
  const pd = add(BAL.pratos[0], new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 0), toon('#4a3a44')), 0, -PEND + 0.13, 0, 0.022); pd.scale.set(1.25, 0.85, 1); pd.rotation.set(0.4, 0.7, 0.2);
}
function balanca(th) { BAL.trav.rotation.z = th; BAL.trav.updateMatrixWorld(true);
  for (const [i, s] of [[0, -1], [1, 1]]) { const P = BAL.pratos[i]; P.position.set(BX + s * BRACO * Math.cos(th), PIV + s * BRACO * Math.sin(th), BZ); P.updateMatrixWorld(true); } }
balanca(0);
const BALANCA_OBJ = () => [...BAL.fixo, BAL.trav, ...BAL.pratos];
// a GOTA-ESTRELA (de 076: gota de luz branco-dourada com raios, SEM contorno escuro — o disco com contorno lia como moeda)
const gotaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 140, 4, 128, 140, 120); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,226,130,.85)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.save(); g.translate(128, 140); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-5, 0); g.lineTo(0, i % 2 ? -78 : -110); g.lineTo(5, 0); g.closePath(); g.fillStyle = 'rgba(255,240,180,.85)'; g.fill(); } g.restore();
  g.beginPath(); g.moveTo(128, 72); g.bezierCurveTo(150, 112, 166, 132, 166, 150); g.arc(128, 150, 38, 0, Math.PI); g.bezierCurveTo(90, 132, 106, 112, 128, 72); g.closePath();
  const g2 = g.createLinearGradient(0, 72, 0, 190); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#ffd24a'); g.fillStyle = g2; g.fill(); g.lineWidth = 5; g.strokeStyle = '#f0a820'; g.stroke(); return tex(c); })();
const ESTRELA = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: gotaTx, transparent: true, depthWrite: false, fog: false })); ESTRELA.renderOrder = 5; scene.add(ESTRELA); ESTRELA.visible = false;

// ═════════ [081] o ROLO DA LEI (do escriba, na lembrança): fechado, com cordão, sem escrita (de 071) ═════════
const ROLO = (() => { const g = new THREE.Group(); scene.add(g);
  const c = add(g, new THREE.Mesh(cil(0.05, 0.05, 0.34, 16), toon('#fff4dc')), 0, 0, 0, 0.014); c.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { const p = add(g, new THREE.Mesh(cil(0.022, 0.022, 0.08, 10), toon('#6a4228')), s * 0.2, 0, 0, 0.01); p.rotation.z = Math.PI / 2;
    add(g, new THREE.Mesh(esfera(0.03, 10, 8), toon('#6a4228')), s * 0.245, 0, 0, 0.01); }
  const f = add(g, new THREE.Mesh(cil(0.054, 0.054, 0.035, 16), toon('#7a2a3a')), 0, 0, 0, 0.008); f.rotation.z = Math.PI / 2; g.visible = false; return g; })();
// o CESTO DE PÃES: 0,40 m × 0,29 m; o corpo trançado em baixo, três pães por cima. Pegas: as laterais do corpo (px 22 e 228, py 150); o fundo em py 172
function desenhaCesto(g) {
  _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');
  for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); }
  const body = () => { g.beginPath(); g.moveTo(14, 84); g.lineTo(236, 84); g.lineTo(206, 172); g.lineTo(44, 172); g.closePath(); };
  body(); g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.strokeStyle = '#7a4a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 100 + i * 18); g.lineTo(250, 100 + i * 18); g.stroke(); }
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(122,74,32,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 84); g.lineTo(48 + i * 19, 172); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 36];
const PXC = 0.0018;   // o cesto: 0,45 m × 0,33 m
const CESTO_E = mkAdereco(250, 182, desenhaCesto, PXC), CESTO_H = mkAdereco(250, 182, desenhaCesto, PXC);
// o PÃO GRANDE (0,50 m × 0,30 m): inteiro, ou as duas METADES com a borda rasgada e o MIOLO claro virados para a câmera (regra 44)
const PAO_W = 312, PAO_H = 188, PAO_C = [156, 96];
function cascaPao(g, lado, emenda = false) {   // lado: 0 inteiro, −1 metade esquerda, +1 metade direita (a borda rasgada em x ≈ 156)
  const cx = PAO_C[0], cy = PAO_C[1], rx = 146, ry = 84, zig = [];
  for (let i = 0; i <= 16; i++) zig.push([cx + 7 * Math.sin(i * 2.3) + 4 * (rnd(i * 5.7) - 0.5), cy - ry + 4 + i * (2 * ry - 8) / 16]);   // borda rasgada IRREGULAR e macia (o zigue-zague regular lia como dentes)
  const forma = () => { g.beginPath(); if (!lado) { g.ellipse(cx, cy, rx, ry, 0, 0, 7); return; }
    const a0 = lado < 0 ? -Math.PI / 2 : Math.PI / 2; g.ellipse(cx, cy, rx, ry, 0, a0, a0 - Math.PI, true);   // o arco de fora (de cima para baixo pelo lado de fora)
    if (lado < 0) for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); else for (const p of zig) g.lineTo(p[0], p[1]); g.closePath(); };
  forma(); const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry); gr.addColorStop(0, '#eab060'); gr.addColorStop(1, '#b8722e'); g.fillStyle = gr; g.fill();
  g.save(); forma(); g.clip();
  for (const [x, y] of [[70, 70], [130, 58], [192, 60], [246, 76]]) { g.strokeStyle = '#f6d898'; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 18, y + 14); g.lineTo(x + 18, y - 10); g.stroke(); }
  if (lado) { g.beginPath(); for (const [i, p] of zig.entries()) i ? g.lineTo(p[0] + lado * 34, p[1]) : g.moveTo(p[0] + lado * 34, p[1]); for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); g.closePath(); g.fillStyle = '#fbeccb'; g.fill();
    for (let i = 0; i < 12; i++) _ell(g, cx + lado * (10 + rnd(i) * 20), cy - 66 + i * 12, 2.5 + rnd(i * 3) * 3.5, 2 + rnd(i * 5) * 2.5, '#e2c48e', 0); }
  g.restore(); forma(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  if (emenda) { g.beginPath(); zig.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke(); } }   // [v82 rev] rejuntado: UMA linha fina de emenda
const PXP = 0.0021;   // o pão: 0,66 m × 0,39 m (≥ 10% da altura no plano da briga)
const PAO = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, e === 'e'), PXP);
const MEIA = [mkAdereco(PAO_W, PAO_H, g => cascaPao(g, -1), PXP), mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 1), PXP)];   // [0] a metade ESQUERDA (fica com quem está à esquerda), [1] a DIREITA
// as MIGALHAS que caem quando o pão rasga: miolo claro, com volume, e ficam no chão (regra 112)
const MIGALHAS = Array.from({ length: 16 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.018 + rnd(i * 7) * 0.012, 0), toon(i % 3 ? '#f4e0b4' : '#e2b46a')), 0, -9, 0, 0.006); m.visible = false; return m; });
let _migReg = [];
// t0 = o instante do rasgo; P0 = o ponto do rasgo (no mundo); chao = altura do chão (ou do banco) onde elas param
function migalhas(t, t0, P0) { _migReg = []; MIGALHAS.forEach((m, i) => { const a = t - t0 - i * 0.012; if (a < 0) return; const dx = (rnd(i) - 0.5) * 0.5, dz = (rnd(i * 3) - 0.5) * 0.25 + 0.12;
  const xf = P0.x + dx, zf = P0.z + dz, chao = Math.abs(xf - BANCO[0]) < 0.34 && Math.abs(zf - BANCO[1]) < 0.14 ? BANCO_H + 0.012 : 0.02;   // param no banco ou no chão
  const y = Math.max(chao, P0.y - 0.02 - 4.9 * a * a); const k = Math.min(1, a / Math.sqrt(Math.max(0.01, (P0.y - chao) / 4.9)));
  m.visible = true; m.position.set(P0.x + dx * k, y, P0.z + dz * k); m.rotation.set(i, i * 2, i * 3); _migReg.push(m); }); }
// ——— personagens: PAULO (o manto vinho de 071/076), o HOMEM liberto (túnica azul-clara: a canga escura e o cesto têm ≥ 40 de luminância de diferença, regra 55),
//     o POBRE (túnica crua clara), o EGOÍSTA (manto roxo-escuro), os dois que BRIGAM pelo pão (azul-escuro e vinho-escuro: o pão dourado se destaca), o ESCRIBA da lembrança
//     (manto escuro com o xale claro) e cinco figurantes da praça ———
const ELENCO_DEF = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  homem: { pele: '#c99a72', manto: '#9cc8e0', barra: '#e6d3b0', faixa: '#3a5a7a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  pobre: { pele: '#b98a62', manto: '#ddd2b4', faixa: '#7a5a3a', cabelo: '#2a1d16', estilo: 'curto' },
  ego: { pele: '#e2b48c', manto: '#5a2a5a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  brigaA: { pele: '#d0a07a', manto: '#34507e', faixa: '#c8a050', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  brigaB: { pele: '#a8724e', manto: '#7e3030', faixa: '#e6d3b0', cabelo: '#1a1210', estilo: 'curto' },
  escriba: { pele: '#d9a87e', manto: '#2e2a40', barra: '#e8e0c8', faixa: '#e8e0c8', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c', capuz: '#e8e0c8' },
  f1: { pele: '#c99a72', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f2: { pele: '#e2b48c', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8883a', cilios: true },
  f3: { pele: '#b98a62', manto: '#c8883a', faixa: '#6a3a22', cabelo: '#1e1612', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  f4: { pele: '#d9a87e', manto: '#6a8a5a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  f5: { pele: '#c99a72', manto: '#8a6a4a', faixa: '#3a2a1a', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4' },
};
const HD = { paulo: 2.4, homem: 2.4, pobre: 2.0, ego: 2.0, brigaA: 2.0, brigaB: 2.0, escriba: 1.8 };
elenco(ELENCO_DEF, HD);
// ═════════ [081] as COLUNAS DE LUZ (largas: mais que os ombros, com a poça à vista — regra 128): a da LIBERTAÇÃO atrás do homem (03) e a que ANDA junto dele (15/18) ═════════
const CIL_H = mkCil(0.8, 9, '#ffd070', '#fff0c8', 0.17, 0.045);   // [v82 rev] mais larga (1,6×) e mais suave (o brilho não salta no corte) CIL_H.G.position.set(0.18, 4.5, -0.1);
const POCA_H = mkPoca(); POCA_H.position.set(0.2, 0.045, 0.33); POCA_H.scale.set(1.15, 0.75, 1); CIL_H.poca = POCA_H;
const CIL_A = mkCil(0.5, 9, '#ffe090', '#fff4d8', 0.24, 0.06);
const POCA_A = mkPoca(); CIL_A.poca = POCA_A;
// quem a frase cita entra no S.foco (regra 52)
const CITA = [
  [1.04, 1.60, ['paulo']],     // "Paulo chega"
  [12.68, 12.96, ['paulo']],   // "ele fala"
  [27.60, 27.92, ['paulo']],   // "ele já corta"
];
// ——— o tempo: o JSON de tempos por palavra da narração (lib/timeline.js) ———
const TL = await tempos('./078_galatas-5-liberdade-espirito_timestamps.json');
// palavras-chave (regras 66/122: ninguém pisca a ±0,3 s delas; inclui as que qualificam a expressão)
TL.chaves([1.36, 1.88, 2.68, 3.12, 3.80, 4.24, 5.68, 6.20, 7.68, 8.36, 8.56, 9.52, 9.84, 10.44, 13.20, 14.27, 14.56, 16.32, 16.64, 17.84, 18.64, 19.56, 19.92, 22.24, 23.04, 24.08,
  24.84, 25.16, 26.64, 28.00, 28.32, 29.88, 30.64, 31.48, 33.00, 34.32, 35.28, 36.36, 38.24, 39.12, 39.68, 41.36, 42.40, 43.28, 44.72, 45.56, 46.80, 48.64, 49.24, 50.92, 52.48,
  53.52, 54.44, 55.12, 55.84, 56.48, 58.24, 59.72, 60.40, 62.20, 62.88, 63.44, 64.99, 65.68]);
S.dir = { anda: 1 };   // [regra 104] quem anda no Espírito vai SEMPRE da esquerda para a direita da tela
let _canga = null, _cangaChave = false, _briga = null, _paoChave = false, _colunaAberta = true;
const SEED = { paulo: 1, homem: 11, pobre: 13, ego: 17, brigaA: 19, brigaB: 23, escriba: 29, f1: 31, f2: 37, f3: 41, f4: 43, f5: 47 };
// ═════════ [081] lugares fixos da praça (regras 26/105/113): todos os da praça ficam nos MESMOS lugares em todo plano dali ═════════
const LA = { paulo: [-2.05, 0.7], homem: [1.0, 0.45], pobre: [1.73, 0.2], ego: [2.95, -0.2], brigaA: [4.2, -0.9], brigaB: [4.9, -0.9],
  f1: [-1.95, -5.0], f2: [2.36, -1.7], f3: [-0.25, -2.4], f4: [7.7, -2.3], f5: [7.3, -3.3] };
// o homem: depois de largar a canga anda de 0,2 para 1,0 (04b); no 07 dá um passo até o pobre e volta
function xHomem(t) { if (t < 9.45) return 0.2; if (t < 10.35) return lerp(0.2, 1.0, (t - 9.45) / 0.9); return 1.0; }
const andaHomem = t => t > 9.45 && t < 10.35;
// os dois que brigam: depois do rasgo cada um se afasta 0,3 m (13); no fim voltam ao meio juntando as metades (23)
const afasta = t => 0.3 * clamp((t - 34.25) / 0.4) - 0.3 * clamp((t - 63.0) / 0.44);   // 1º para o lado (sai de trás do banco), depois para a frente
const zBriga = t => -0.9 + 0.85 * clamp((t - 34.65) / 0.6);   // [v82 rev 2] o passo para a FRENTE: o banco fica atrás do par (fora dos planos 22–24)   // passo de 0,3 m em 0,45 s (0,67 m/s, constante)
const andaBriga = t => (t > 34.25 && t < 35.25) || (t > 63.0 && t < 63.44);
function posLA(k, t) { if (k === 'homem') return [xHomem(t), LA.homem[1]]; if (k === 'brigaA') return [LA.brigaA[0] - afasta(t), zBriga(t)]; if (k === 'brigaB') return [LA.brigaB[0] + afasta(t), zBriga(t)]; return LA[k]; }
const semHomem = (() => { const o = { ...LA }; delete o.homem; return o; })();
const CANGA_T0 = 4.36, CANGA_Y0 = poseY => poseY;   // a canga começa a cair em 4,36 (as mãos se abrem em "libertou", 4,24)
// o CESTO no peito de k (as duas mãos nas laterais): devolve os braços; C = centro do desenho
function cestoNoPeito(k, A, C, luzc) { poeAdereco(A, C, luzc, 'c'); const a = ptAdereco(A, ...CESTO_PEGA[0]), b = ptAdereco(A, ...CESTO_PEGA[1]);
  return { arms: { ...SOLTO_O, ...maoNo(k, -1, a), ...maoNo(k, 1, b) }, pegas: [a, b] }; }
const centroCesto = (k, v = 505, du = 0, d = 0.12) => frente(poseCartao(k, 300 + du, v), d);
// a CANGA nos ombros de k: viga ATRÁS do cartão (0,10 m), na linha dos ombros (v 478, abaixo do queixo: regra 132); as mãos À FRENTE da viga, entre os pinos
function cangaNosOmbros(k) { const C = frente(poseCartao(k, 300, 540), 0.12); CANGA.visible = true; CANGA.position.copy(C); CANGA.rotation.set(0, 0, 0); CANGA.rotation.y = yawDe(CANGA); CANGA.updateMatrixWorld();
  // [v82 rev 2 · regras 62/70/132] a canga CARREGADA de fato À FRENTE do corpo (como o cesto): a viga 0,12 m na frente do cartão, cobrindo o tronco na altura do peito;
  //   as duas mãos POUSADAS em cima da madeira (± 0,125 m), cotovelos baixos; nada nos ombros, nada junto da cabeça
  const Rr = camR(), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); _canga = { dono: k, C: C.clone() };
  return { ...SOLTO_O, ...maoNo(k, -1, C.clone().addScaledVector(Rr, -0.125).addScaledVector(U0, 0.065)), ...maoNo(k, 1, C.clone().addScaledVector(Rr, 0.125).addScaledVector(U0, 0.065)) }; }
function cangaNoChao() { CANGA.visible = true; CANGA.position.copy(CANGA_CHAO); CANGA.rotation.set(0, 0, 0); CANGA.updateMatrixWorld(); }
// a coluna de luz que ANDA junto de quem anda no Espírito (atrás do cartão; off = deslocamento para a frente, no sentido da caminhada)
function colunaJunto(x, z, o, off = 0.1) { CIL_A.G.position.set(x + off, 4.5, z - 0.55); POCA_A.position.set(x + off, 0.045, z - 0.12); POCA_A.scale.set(0.7, 0.55, 1); luzSobre(CIL_A, POCA_A, o); }
// ——— atalhos dos planos ———
// t = o tempo do quadro e L = a cor da luz do ambiente (os atalhos abaixo leem os dois)
let t = 0, L;
const praca0 = () => { L = ambiente(AMB.praca); };
const pracaP = () => { L = ambiente(AMB.pracaP); };
const nublado = k => { L = ambiente(AMB.praca, AMB.nublado, k); };
const fala2 = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');      // Paulo fala (olhos calmos fixos)
const falaA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
const P_ = (k, x, z, p) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L);
// a canga fica no chão (pinos para cima) depois de cair; antes de 4,36 ela está nos ombros do homem
const cangaPosta = () => { if (t > CANGA_T0 + 0.5) cangaNoChao(); };
// o cesto do egoísta (sempre abraçado no peito dele) e o do pobre (depois de receber, em 19,45)
const cestoEgo = (du = 0) => { if (!cards.ego.m.visible) return; const r = cestoNoPeito('ego', CESTO_E, centroCesto('ego', 505, du), L); P_('ego', ...posLA('ego', t), { ...(_poseEgo || {}), ...r.arms, segura: true });
  segura('cesto do egoísta', 'ego', -1, r.pegas[0], '#b07838'); segura('cesto do egoísta', 'ego', 1, r.pegas[1], '#b07838'); };
const cestoPobre = (pp = {}) => { if (!cards.pobre.m.visible || t < 19.45) return; const r = cestoNoPeito('pobre', CESTO_H, centroCesto('pobre'), L); P_('pobre', ...posLA('pobre', t), { e: 'alegre', look: -0.2, ...pp, ...r.arms, segura: true });
  segura('cesto do pobre', 'pobre', -1, r.pegas[0], '#b07838'); segura('cesto do pobre', 'pobre', 1, r.pegas[1], '#b07838'); };
// as metades do pão nas mãos dos dois (depois do rasgo, 33,0): A segura a metade ESQUERDA pela ponta de fora com a mão direita; B a DIREITA com a mão esquerda
const PONTA = [0, 104], PONTA_D = [312, 104];   // [v82 rev] a mão na PONTA, por fora do pão (fica à vista)
const metades = (junta = 0) => { const J = V3((posLA('brigaA', t)[0] + posLA('brigaB', t)[0]) / 2, 0.99, posLA('brigaA', t)[1] + 0.07);
  const sol = {}; for (const [k, sd, i] of [['brigaA', 1, 0], ['brigaB', -1, 1]]) { if (!cards[k].m.visible) continue; const [x, z] = posLA(k, t);
    const Pa = frente(poseCartao(k, 300 + sd * 45, 518), 0.06), Ca = Pa.clone().addScaledVector(camR(), (PAO_C[0] - (sd > 0 ? PONTA[0] : PONTA_D[0])) * PXP);   // centro da metade quando cada um a segura junto de si
    sol[k] = { sd, i, x, z, C: Ca.clone().lerp(J, sm(junta)) }; }
  if (junta >= 1 && sol.brigaA && sol.brigaB) poeAdereco(PAO, J, L, 'e'); else for (const k in sol) poeAdereco(MEIA[sol[k].i], sol[k].C, L, 'm');
  for (const k in sol) { const { sd, i, x, z } = sol[k], A = junta >= 1 ? PAO : MEIA[i], Pm = ptAdereco(A, ...(sd > 0 ? PONTA : PONTA_D));
    P_(k, x, z, { ...(_poseBriga[k] || {}) }); P_(k, x, z, { ...(_poseBriga[k] || {}), ...umBraco(SOLTO_O, maoNo(k, sd, Pm), sd), segura: true }); segura('metade do pão', k, sd, Pm, '#d8984a'); } };
let _poseEgo = null; const _poseBriga = {};
const migalhasNoChao = () => { if (t > 33.0) migalhas(t, 33.0, PAO_RASGO); };
// ═════════ os PLANOS: a tabela (lib/timeline.js) — cada um termina em "ate" (segundos; pode ser a palavra: ate: 'libertou') ═════════
const desenha = TL.planos([
  { ate: 2.55, cena: '01 paulo chega', foco: ['paulo'], alt: 0.25, fn: t => {
    // ——— 01 · "tipo assim: Paulo chega pros gálatas": câmera FIXA; PAULO entra andando da ESQUERDA para a direita com a carta enrolada nas mãos e para no lugar dele ———
    S.dirKey = 'anda';
    praca0();
    camAt([-3.1, 1.45, 9.0], [-3.1, 1.0, 0.7], 40);
    const kw = clamp((t - 0.15) / 2.2), anda = t > 0.15 && t < 2.35, xp = lerp(-4.2, -2.05, kw);
    praca(semHomem, { luz: L, ab: [0, 2.55], base: { e: 'serenoN', look: 0.4 } , posFn: (k, tt) => k === 'paulo' ? [lerp(-4.2, -2.05, clamp((tt - 0.15) / 2.2)), LA.paulo[1]] : posLA(k, tt),
      p: { paulo: { e: 'alegre', blink: B(t, 1), look: 0.4, ...SOLTO_O, ...(anda ? passo(t, 6.5, 0.4) : {}) } } });
    const P = cards.paulo.m.position; S.partida = { paulo: proj(P.x, P.y + 0.9, P.z)[0] };
  } },
  { ate: 3.70, cena: '02 manda na lata', foco: ['paulo'], alt: 0.40, fn: t => {
    // ——— 02 · "e manda na lata": Paulo de perto, em 3/4; ele fala direto (olhos calmos fixos) e estende a mão direita, palma PARA CIMA, para os gálatas (à direita) ———
    pracaP();
    const al = [LA.paulo[0], 1.32, LA.paulo[1]];
    camMove(t, 2.55, 3.70, pos(al, -22, 3.3, 0.06), pos(al, -20, 3.1, 0.05), al, al, 34);
    const kg = ease(t, 2.6, 3.0);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, posFn: posLA, p: { paulo: { e: fala2(2.75, 3.6), blink: B(t, 1), look: 0.45, ...gesto(TU_D, kg) } } });
    if (t > 2.75) S.falam.push('paulo');
  } },
  { ate: 7.04, fn: t => {
    // ——— 03 · "que Cristo libertou geral pra viver livre de verdade": o HOMEM com a CANGA atravessada nos ombros, cansado; em "Cristo" (3,80) a coluna de luz desce ATRÁS dele
    //      (larga, com a poça nos pés: regra 128); em "libertou" (4,24) as mãos se abrem e a canga escorrega para trás e CAI no chão (pinos para cima);
    //      ele se endireita, sorri e abre os braços, palmas para cima, em "livre" (5,68). Atrás, o povo da praça ("geral") ———
    S.cena = '03 libertou'; S.foco = ['homem']; /* ≥ 40% em "libertou" (4,24) e nas mãos soltando; depois a câmera abre para a canga caída */ S.alt = t < 4.38 ? 0.40 : 0.25; _cangaChave = true; CANGA_CEN.fixo = true; S.perdao = { quem: 'homem', C: CIL_H };
    praca0(); luzSobre(CIL_H, POCA_H, 0.85 * ease(t, 3.78, 4.25));
    // a câmera: perto no "libertou" (≥ 40%); depois abre para a esquerda e mostra a canga inteira no chão ao lado dele
    const al = [0.2, 1.0, 0.45], al2 = [-0.3, 0.92, 0.45];
    const cam03 = tt => { const k1 = sm(clamp((tt - 3.7) / 0.6)), k2 = sm(clamp((tt - 4.15) / 0.5)), A = pos(al, 2, lerp(6.0, 5.8, k1), 0.35), Bc = pos(al2, 8, 7.4, 0.45);
      camAt(A.map((v, i) => lerp(v, Bc[i], k2)), al.map((v, i) => lerp(v, al2[i], k2)), 36, false); };
    cam03(t); S.camSpec = { a: 3.70, b: 7.04, f: cam03 };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0 }, posFn: posLA, p: { homem: {} } });
    const lean = 9 * (1 - ease(t, 4.3, 4.85));   // o peso: o corpo inclinado ~9° enquanto carrega; endireita ao soltar
    P_('homem', 0.2, 0.45, { e: 'sad', lean });
    const carga = cangaNosOmbros('homem'), solta = ease(t, 4.22, 4.42), abre = ease(t, 5.3, 5.7), Cw = _canga.C.clone();
    // a canga: em "libertou" as mãos se abrem e ela CAI à frente, a ponta esquerda primeiro, e pousa deitada ao lado dele (pinos para cima)
    const a = t - CANGA_T0;
    if (a > 0) { const tq = Math.sqrt((Cw.y - CANGA_CHAO.y) / 4.9), k = clamp(a / tq), kx = clamp(a / (0.75 * tq)), y = Math.max(CANGA_CHAO.y, Cw.y - 4.9 * a * a);
      const th = 0.35 * Math.sin(Math.PI * Math.min(1, k)); CANGA.position.set(lerp(Cw.x, CANGA_CHAO.x, sm(kx)) - CANGA_L / 2 * (1 - Math.cos(th)), y - CANGA_L / 2 * Math.sin(th), lerp(Cw.z, CANGA_CHAO.z, sm(Math.min(1, k * 1.3)))); CANGA.rotation.set(0, lerp(CANGA.rotation.y, 0, k), th); CANGA.updateMatrixWorld();   // a ponta ESQUERDA desce primeiro; a direita nunca sobe (gira em torno dela): nunca passa pelo rosto
      S.transf = { nome: 'canga', objs: [CANGA], P0: Cw, P: CANGA.position.clone(), naPalavra: false, fim: t > CANGA_T0 + tq + 0.3 }; }
    if (solta > 0) _canga = null;   // as mãos já soltaram a viga
    const kb = solta <= 0 ? carga : reta(carga, PALMAS_C, solta);   // [v82 rev 2] "livre" = palmas para cima à frente do peito (nada de cintura nem de T)
    P_('homem', 0.2, 0.45, { ...troca(t, 4.95, 'sad', 'alegre'), lean, queixo: 0.15 * (1 - ease(t, 4.4, 4.9)), ergue: 0.3 * ease(t, 4.6, 5.1) + 0.1 * pulso(t, 5.68, 0.6), look: 0, ...kb, concha: solta > 0.5 ? true : undefined });
  } },
  { ate: 8.95, cena: '04a nao volta', foco: ['paulo'], alt: 0.40, fn: t => {
    // ——— 04a · "então, pelo amor, não volta": Paulo de perto, do outro lado; em "não" (8,36) a palma DE LADO à frente do peito (regra 3), virada para o homem ———
    S.naoOk = 'paulo';
    pracaP(); cangaPosta();
    const al = [LA.paulo[0], 1.32, LA.paulo[1]];
    camMove(t, 7.04, 8.95, pos(al, 18, 3.3, 0.06), pos(al, 16, 3.05, 0.05), al, al, 34);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, posFn: posLA, p: { paulo: { e: fala2(7.1, 8.9), blink: B(t, 1), look: 0.2, ...naoDe(ease(t, 7.9, 8.3)), nega: 5 * pulso(t, 8.4, 0.7) * Math.sin(t * 12) } } });
    if (t > 7.1) S.falam.push('paulo');
  } },
  { ate: 11.25, cena: '04b jugo no chao', foco: ['homem'], alt: 0.25, fn: t => {
    // ——— 04b · "a se enfiar num jugo de escravidão de novo": o homem olha para a CANGA no chão (inteira no quadro, pinos para cima) e se afasta dela andando
    //      para a direita; em "de novo" (10,44) balança a cabeça: não ———
    _cangaChave = true; CANGA_CEN.fixo = true;
    praca0(); cangaNoChao();
    camMove(t, 8.95, 11.25, [0.04, 1.3, 9.35], [0.06, 1.28, 9.25], [0.04, 0.8, 0.45], [0.06, 0.8, 0.45], 36);
    // [v82 rev · regra 131] ele VIRA a cabeça e as pupilas para a canga (à esquerda, no chão) e depois se afasta para a direita; em "de novo" nega
    const olha = ease(t, 9.0, 9.35) - ease(t, 9.5, 9.8) + ease(t, 10.3, 10.55);
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0 }, posFn: posLA, p: { homem: { e: 'serenoN', blink: B(t, 11), look: -0.85 * olha, cabeca: -8 * olha, queixo: 0.25 * olha,
      nega: 7 * pulso(t, 10.55, 0.7) * Math.sin(t * 13), ...(andaHomem(t) ? passo(t, 6.5, 0.2) : {}) } } });
  } },
  { ate: 13.10, cena: '05 ele fala', foco: ['paulo'], alt: 0.40, fn: t => {
    // ——— 05 · "e o mais doido? ele fala que": Paulo de frente, a palma para cima estendida para a praça ———
    pracaP(); cangaPosta();
    const al = [LA.paulo[0], 1.32, LA.paulo[1]];
    camMove(t, 11.25, 13.10, pos(al, -6, 3.4, 0.06), pos(al, -4, 3.15, 0.05), al, al, 34);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, posFn: posLA, p: { paulo: { e: t < 12.6 ? 'alegre' : fala2(12.68, 13.05), blink: B(t, 1), look: 0.35, ...gesto(TU_D, ease(t, 12.2, 12.65)) } } });
    if (t > 12.68) S.falam.push('paulo');
  } },
  { ate: 17.70, cena: '06 egoista', foco: ['ego', 'pobre'], alt: 0.25, fn: t => {
    // ——— 06 · "liberdade não é passe livre pra fazer qualquer coisa no impulso egoísta,": o EGOÍSTA abraça o cesto de pães; o POBRE, ao lado, pede com as mãos
    //      em concha (15,08); em "impulso egoísta" (16,32) o egoísta vira a cara e puxa o cesto para longe; o pobre baixa as mãos, triste ———
    praca0(); cangaPosta();
    const al = [2.34, 1.1, 0.0];
    camMove(t, 13.10, 17.70, pos(al, -4, 6.7, 0.14), pos(al, -2, 6.4, 0.12), al, al, 36);
    const kc = lin(t, 14.85, 0.5), vira = ease(t, 16.12, 16.42);
    _poseEgo = { ...troca(t, 15.75, 'alegre', 'firme'), look: lerp(-0.35, 0.75, vira), nega: -10 * vira };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.3 }, posFn: posLA, p: { pobre: { e: 'sad', blink: B(t, 13), look: 0.55, ...(kc >= 0 ? conchaDe(SOLTO_O, clamp(kc)) : SOLTO_O) } } });
    cestoEgo(lerp(0, 22, vira));
  } },
  { ate: 20.76, cena: '07 servir', foco: ['homem', 'pobre'], alt: 0.25, fn: t => {
    // ——— 07 · "é liberdade pra servir um ao outro no amor.": o HOMEM, com o cesto dele no peito, dá um passo até o pobre e ENTREGA o cesto: o cesto viaja de mão em
    //      mão e pousa nas mãos em concha do pobre (prontas 0,4 s antes: regra 97) em "outro" (19,56); o pobre sorri; o homem volta para o lugar ———
    praca0(); cangaPosta();
    // câmera: chega perto para a entrega (o cesto ≥ 10% da altura) e abre de novo quando o homem volta para o lugar
    const cam07 = tt => { const k1 = sm(clamp((tt - 17.7) / 0.85)), k2 = sm(clamp((tt - 19.95) / 0.75)), d = lerp(lerp(5.4, 4.95, k1), 5.3, k2), cx = 1.365;
      camAt([cx, 1.3, 0.3 + d], [cx, 0.98, 0.3], 36, false); };
    cam07(t); S.camSpec = { a: 17.70, b: 20.76, f: cam07 };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0 }, posFn: posLA, p: { homem: {}, pobre: {} } });
    const xh = xHomem(t); poe('homem', xh, LA.homem[1]); poe('pobre', ...LA.pobre);
    const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), Rr = camR(), FUNDO = (CESTO_FUNDO[1] - 91) * PXC, ALCA = (91 - CESTO_ALCA[1]) * PXC;
    // o homem leva o cesto pela BORDA esquerda com a mão direita, encostado no lado direito do corpo; de 18,6 a 19,45 estende o braço e o cesto chega à frente do
    //   peito do pobre (só a mão direita, do SEU lado: nenhuma mão cruza o meio, nenhum braço passa na frente do rosto do outro: regras 31/77/85)
    const PEGA_E = V3((CESTO_PEGA[0][0] - 125) * PXC, (91 - CESTO_PEGA[0][1]) * PXC, 0);
    const Cp = centroCesto('pobre', 478), C0 = centroCesto('homem', 505, 180), kv = sm(clamp((t - 18.6) / 0.85)), Cmov = C0.clone().lerp(Cp, kv);
    const pegaDe = C => C.clone().addScaledVector(Rr, PEGA_E.x).addScaledVector(U0, PEGA_E.y), Hw = pegaDe(Cmov), Hp = pegaDe(Cp);
    const kp = clamp((t - 19.6) / 0.45), Cf = Cp.clone().lerp(centroCesto('pobre'), sm(kp));   // depois de receber, o pobre traz o cesto para junto do peito
    // a CONCHA do pobre fica pronta em 19,1 sob o fundo do cesto no destino (o cesto pousa em 19,45: regra 97); cada mão do SEU lado do meio (regra 85)
    const fundoF = Cp.clone().addScaledVector(U0, -FUNDO + 0.08), CON = { ...SOLTO_O, ...maoNo('pobre', -1, fundoF.clone().addScaledVector(Rr, -0.17), 0), ...maoNo('pobre', 1, fundoF.clone().addScaledVector(Rr, 0.17), 0), concha: true };   // [v82 rev] concha no PEITO (v ≈ 505), sob os cantos do cesto
    const anda = andaHomem(t) ? passo(t, 6.5, 0.2) : {};
    const RB = ramoDe({ ...SOLTO_O, ...(([u, v]) => ikFora(1, u, v))(uvVis('homem', Hp)) }, 1), ikB = Wp => { const [u, v] = uvVis('homem', Wp); return ikRamo(1, u, v, RB); };   // o ramo do cotovelo para BAIXO, FIXO no plano
    if (t < 19.45) {
      poeAdereco(CESTO_H, Cmov, L, 'c');
      P_('homem', xh, LA.homem[1], { e: 'alegre', blink: B(t, 11), look: lerp(0.2, 0.55, ease(t, 18.2, 18.5)), ...SOLTO_O, ...ikB(Hw), segura: true, ...anda });   // [v82 rev] o cotovelo PARA BAIXO (o ramo do ikG fazia um Z)
      segura('cesto (borda)', 'homem', 1, Hw, '#b07838');
      P_('pobre', ...LA.pobre, { e: 'sad', blink: B(t, 13), look: -0.5, ...reta(conchaDe(SOLTO_O, 1), CON, ease(t, 18.6, 18.9)) });   // [v82 rev 2] desde o 1º quadro em concha no peito, cada mão do seu lado
      S.dar = { nome: 'cesto', obj: CESTO_H.m, destino: Cp.clone(), palavra: 19.56, desde: 18.6, dono: 'homem', recebe: 'pobre', alt: () => altObj([CESTO_H.m]) };
    } else {
      poeAdereco(CESTO_H, Cf, L, 'c'); const a0 = ptAdereco(CESTO_H, ...CESTO_PEGA[0]), a1 = ptAdereco(CESTO_H, ...CESTO_PEGA[1]), fu = Cf.clone().addScaledVector(U0, -FUNDO + 0.08), q = sm(kp);
      const mE = fu.clone().addScaledVector(Rr, -0.17).lerp(a0, q), mD = fu.clone().addScaledVector(Rr, 0.17).lerp(a1, q);   // as mãos vão do fundo (concha) para as laterais (segurar)
      P_('pobre', ...LA.pobre, { ...troca(t, 19.1, 'sad', 'alegre'), e: 'alegre', look: -0.45, ...SOLTO_O, ...maoNo('pobre', -1, mE), ...maoNo('pobre', 1, mD), concha: kp < 0.5 ? true : undefined, segura: true });
      if (kp > 0.5) { segura('cesto', 'pobre', -1, a0, '#b07838'); segura('cesto', 'pobre', 1, a1, '#b07838'); }
      // o homem solta a alça: a mão volta pelo MESMO caminho do gesto (o cotovelo não vira: regra 48)
      // [v82 rev] o homem solta com o braço BAIXO e volta em RETA até o braço solto (rápido: a faixa do quadril passa em ≤ 1 quadro)
      const rel = clamp((t - 19.5) / 0.3), EST = { ...SOLTO_O, ...ikB(Hp) };
      P_('homem', xh, LA.homem[1], { e: 'alegre', blink: B(t, 11), look: 0.5, ...reta(EST, SOLTO_O, rel * rel * (3 - 2 * rel)), ...anda });   // em RETA até o braço solto, o cotovelo do mesmo lado (regra 48)
      S.dar = { nome: 'cesto', obj: CESTO_H.m, destino: Cp.clone(), palavra: 19.56, desde: 18.6, dono: 'pobre', recebe: 'pobre', alt: () => altObj([CESTO_H.m]) };
    }
    if (t > 18.6 && t < 19.8) { S.obj = ['cesto', [CESTO_H.m]]; S.objMin = 0.10; }
  } },
  { ate: 24.80, cena: '08 resume', foco: ['paulo'], alt: 0.40, fn: t => {
    // ——— 08 · "porque, basicamente, a lei toda se resume numa frase só:": Paulo com a carta ABERTA (em branco) nas duas mãos; em "resume" (23,04) ele a ENROLA
    //      (as mãos se juntam) e em "só" (24,08) ergue um pouco o rolo, com uma luz quente atrás do peito ———
    ESTRELA.scale.setScalar(1);
    pracaP(); cangaPosta();
    const al = [LA.paulo[0], 1.3, LA.paulo[1]];
    camMove(t, 20.76, 24.80, pos(al, 8, 3.4, 0.06), pos(al, 6, 3.1, 0.05), al, al, 34);
    const kA = ease(t, 21.35, 21.7);
    const br = { ...PALMAS_F, ...ikG(-1, 228, 545), ...ikG(1, 372, 545) };   // [v82 rev] o plano já começa com as palmas para cima À FRENTE do peito (sem caminho pelo quadril nem mãos cruzando)
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, posFn: posLA, p: { paulo: { e: t < 21.3 ? 'calmo' : fala2(21.3, 24.7), blink: B(t, 1), look: 0.05, ...br } } });
    const ke = ease(t, 23.75, 24.25);   // em "só" (24,08) a gota-estrela de luz NASCE por escala dentro das mãos em concha (regra 14)
    if (ke > 0.01) { const Pm = frente(poseCartao('paulo', 300, 522), 0.12); ESTRELA.visible = true; ESTRELA.position.copy(Pm); ESTRELA.quaternion.copy(cam.quaternion); ESTRELA.scale.setScalar(0.5 * ke); ESTRELA.updateMatrixWorld(); S.parts.push(['estrela', ESTRELA]); }
    glowPeito('paulo', 0.35 * ke, 1.1, 540);
    if (t > 21.3) S.falam.push('paulo');
  } },
  { ate: 27.40, cena: '09 ama o proximo', foco: ['homem', 'pobre'], alt: 0.25, fn: t => {
    // ——— 09 · "ama o próximo como você se ama.": o homem põe a mão direita no OMBRO do pobre (que segura o cesto e sorri) em "próximo" (25,16)
    //      e a mão esquerda no PRÓPRIO peito em "se ama" (26,64) ———
    S.toques = [['homem', 'pobre']];
    praca0(); cangaPosta();
    camMove(t, 24.80, 27.40, [1.32, 1.35, 5.5], [1.37, 1.32, 5.1], [1.35, 0.98, 0.3], [1.37, 0.98, 0.3], 36);
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0 }, posFn: posLA, p: { homem: {} } });
    { poe('pobre', ...LA.pobre); const Cl = centroCesto('pobre', 505, 124); poeAdereco(CESTO_H, Cl, L, 'c');
      const Pg = ptAdereco(CESTO_H, ...CESTO_PEGA[0]); P_('pobre', ...LA.pobre, { e: 'alegre', look: -0.45, ...SOLTO_O, ...maoNo('pobre', 1, Pg), segura: true }); segura('cesto', 'pobre', 1, Pg, '#b07838'); }
    poe('homem', ...LA.homem);
    const ombro = poseCartao('pobre', 214, 470), [uo, vo] = uvVis('homem', ombro), mo = ikFora(1, uo, vo), km = ease(t, 24.75, 25.15), kp = ease(t, 26.05, 26.45);
    /* [v82 rev] o cotovelo para baixo (ikFora), a mão em reta até o ombro */ const D = reta(SOLTO_O, { ...SOLTO_O, ...mo }, km), E = flexiona(SOLTO_O, PEITO_I, kp);
    P_('homem', ...LA.homem, { e: 'alegre', blink: B(t, 11), look: 0.5, armR: D.armR, bendR: D.bendR, armL: E.armL, bendL: E.bendL });
    if (km >= 1) S.ombro = { quem: 'homem', sd: 1, P: ombro };
  } },
  { ate: 29.05, cena: '10 corta', foco: ['paulo'], alt: 0.40, fn: t => {
    // ——— 10 · "só que ele já corta o clima:": Paulo de perto; o sorriso sai (olhos abertos, sem fechar) e em "corta" (28,00) a palma DE LADO à frente do peito ———
    S.naoOk = 'paulo';
    pracaP(); cangaPosta();
    const al = [LA.paulo[0], 1.32, LA.paulo[1]];
    camMove(t, 27.40, 29.05, pos(al, -16, 3.3, 0.06), pos(al, -14, 3.05, 0.05), al, al, 34);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, posFn: posLA, p: { paulo: { ...troca(t, 27.55, 'alegre', 'serenoN'), look: 0.3, ...naoDe(ease(t, 27.6, 28.0)) } } });
  } },
  { ate: 34.00, cena: '11 briga', foco: ['brigaA', 'brigaB'], alt: 0.25, fn: t => {
    // ——— 11 · "'se vocês ficam se mordendo e se devorando, cuidado pra não acabar se consumindo',": UM plano só (sem jump cut), a câmera chegando devagar.
    //      O pão grande está no BANCO, à vista; em "mordendo" (29,88) os dois o AGARRAM, cada um por uma ponta, e o erguem; em "devorando" (30,64) puxam para lados
    //      opostos (o pão anda ≥ 15% da largura, os corpos inclinados ~9° para fora, cara de bronca, sem golpe); em "consumindo" (33,00) o pão RASGA ao meio
    //      (miolo claro para a câmera) e as migalhas caem no banco e no chão ———
    _briga = ['brigaA', 'brigaB']; _paoChave = t >= 33.0;
    nublado(0.6 * ease(t, 29.0, 33.9)); cangaPosta();
    const al = [4.55, 1.0, -0.9];
    camMove(t, 29.05, 34.00, pos(al, -6, 6.3, 0.25), pos(al, 4, 5.9, 0.14), al, al, 36);
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.3 }, posFn: posLA, p: { brigaA: {}, brigaB: {} } });
    cestoEgo(); cestoPobre();
    tug(t, L);
  } },
  { ate: 37.20, cena: '13 treta', foco: ['brigaA', 'brigaB'], alt: 0.25, fn: t => {
    // ——— 13 · "tipo treta interna que destrói tudo por dentro.": mais aberto: cada um com a sua metade se afasta e vira a cara para o outro; as migalhas no chão;
    //      o egoísta, o pobre e os da praça olham, tristes ———
    _briga = ['brigaA', 'brigaB']; S.serio = true;
    nublado(0.6); cangaPosta();
    camMove(t, 34.00, 37.20, [4.25, 1.75, 8.6], [4.25, 1.7, 8.3], [4.25, 0.95, -0.5], [4.25, 0.95, -0.5], 38);
    _poseBriga.brigaA = { e: 'sad', blink: B(t, 19), look: -0.6, queixo: 0.15, ...(andaBriga(t) ? passo(t, 6.5, 0.1) : {}) };
    _poseBriga.brigaB = { e: 'firme', blink: B(t, 23), look: 0.6, ...(andaBriga(t) ? passo(t, 6.5, 0.7) : {}) };
    praca(LA, { luz: L, base: { e: 'sad', look: 0.4 }, posFn: posLA, p: { brigaA: _poseBriga.brigaA, brigaB: _poseBriga.brigaB, paulo: { e: 'sad', look: 0.5 } } });
    cestoEgo(); cestoPobre({ e: 'sad', look: 0.5 }); metades(0); migalhasNoChao();
  } },
  { ate: 39.10, cena: '14 virada', foco: ['homem'], alt: 0.40, fn: t => {
    // ——— 14 · "aí vem o ponto de virada:": o homem, sozinho na ponta da praça, de perto; uma luz quente acende ATRÁS dos ombros dele (contraluz: regra 128)
    //      e ele ergue o rosto e sorri ———
    praca0();
    const HX = -9.4, HZ = 1.0, al = [HX, 1.34, HZ];
    camMove(t, 37.20, 39.10, pos(al, -10, 3.3, 0.04), pos(al, -8, 3.05, 0.03), al, al, 34);
    P_('homem', HX, HZ, { ...troca(t, 38.65, 'serenoN', 'alegre'), look: 0.3, ergue: 0.25 * ease(t, 37.9, 38.4) });
    glowPeito('homem', 0.55 * ease(t, 37.5, 38.3), 1.45, 470);
  } },
  { ate: 41.30, cena: '15 anda', foco: ['homem'], alt: 0.25, fn: t => {
    // ——— 15 · "anda pelo Espírito,": câmera FIXA; o homem anda da ESQUERDA para a DIREITA (≥ 1/3 da largura, ≥ 25% da altura) com a coluna de luz larga junto dele,
    //      atrás do cartão, da borda de cima até a poça nos pés (regras 38/98/103/104/128) ———
    S.dirKey = 'anda'; S.perdao = { quem: 'homem', C: CIL_A };
    praca0();
    camAt([-8.4, 1.4, 9.0], [-8.4, 0.95, 1.0], 40);
    const kw = clamp((t - 39.2) / 1.85) * (S.teste === 'partidaCurta' ? 0.3 : 1), anda = t > 39.2 && t < 41.05, xh = lerp(-9.45, -7.8, kw);
    P_('homem', xh, 1.0, { e: 'alegre', blink: B(t, 11), look: 0.3, ...(anda ? passo(t, 6.5, 0.2) : {}) });
    colunaJunto(xh, 1.0, 0.75, 0.08);
    const P = cards.homem.m.position; S.partida = { homem: proj(P.x, P.y + 0.9, P.z)[0] };
  } },
  { ate: 44.00, cena: '16 inveja', foco: ['ego', 'pobre'], alt: 0.25, fn: t => {
    // ——— 16 · "e você não fica refém dos desejos bagunçados da carne,": o EGOÍSTA, abraçado ao cesto, vira a cabeça e os olhos para o cesto do POBRE (olhar torto, inveja)
    //      — mostrado rápido; o pobre não percebe ———
    praca0(); cangaPosta();
    const al = [2.34, 1.1, 0.0];
    camMove(t, 41.30, 44.00, pos(al, 12, 6.7, 0.14), pos(al, 10, 6.4, 0.12), al, al, 36);
    const olha = ease(t, 41.7, 42.15);
    _poseEgo = { e: t < 41.75 ? 'serenoN' : 'firme', blink: false, look: lerp(0.2, -0.9, olha), cabeca: -6 * olha };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.2 }, posFn: posLA, p: {} });
    cestoEgo(); cestoPobre({ look: -0.3 });
  } },
  { ate: 47.62, cena: '17 balanca', foco: [], alt: 0, fn: t => {
    // ——— 17 · "porque os dois puxam pra lados opostos e vivem em choque.": a BALANÇA inteira (regra 65): a pedra escura num prato, a gota-estrela de luz no outro;
    //      o travessão desce para um lado em "puxam" (44,72), para o outro em "opostos" (45,56) e oscila mais rápido em "choque" (46,80) ———
    praca0();
    const al = [BX, 1.0, BZ];
    camMove(t, 44.00, 47.62, pos(al, 4, 6.0, 0.45), pos(al, 3, 5.8, 0.42), al, al, 38);
    const amp = 0.33 * ease(t, 44.3, 44.72) * (1 - 0.45 * ease(t, 47.2, 47.6)), fase = 2 * Math.PI * (0.62 * (t - 44.35) + 0.55 * Math.max(0, t - 46.15) ** 2);
    balanca(amp * Math.sin(fase));
    const Pe = BAL.pratos[1].localToWorld(V3(0, -PEND + 0.22, 0)); ESTRELA.visible = true; ESTRELA.position.copy(Pe); ESTRELA.quaternion.copy(cam.quaternion); ESTRELA.updateMatrixWorld();
    glowT('q', Pe.x, Pe.y, Pe.z - 0.05, 0.7, 0.35);
    S.inteiros = [['balança', BALANCA_OBJ()]]; S.obj = ['balança', BALANCA_OBJ()]; S.objMin = 0.15;
  } },
  { ate: 50.90, cena: '18 guiar', foco: ['homem'], alt: 0.25, fn: t => {
    // ——— 18 · "e quando você se deixa guiar pelo Espírito,": câmera FIXA, outro ângulo; a luz agora vai um pouco À FRENTE e o homem a segue, da esquerda para a direita ———
    S.dirKey = 'anda';
    praca0();
    camAt([-5.4, 1.35, 9.4], [-6.75, 0.95, 1.0], 40);
    const kw = clamp((t - 47.75) / 1.95), anda = t > 47.75 && t < 49.7, xh = S.teste === 'dirInvertida' ? lerp(-6.15, -7.8, kw) : lerp(-7.8, -6.15, kw);
    P_('homem', xh, 1.0, { e: 'alegre', blink: B(t, 11), look: 0.45, ergue: 0.15, ...(anda ? passo(t, 6.5, 0.2) : {}) });
    colunaJunto(xh, 1.0, 0.7, 0.5);
    const P = cards.homem.m.position; S.partida = { homem: proj(P.x, P.y + 0.9, P.z)[0] };
  } },
  { ate: 54.70, cena: '19 lei manda', foco: ['escriba', 'homem'], alt: 0.25, fn: t => {
    // ——— 19 · "você não fica mais preso naquela lógica de lei mandando e você só obedecendo no medo": LEMBRANÇA (moldura dourada, tom de lembrança: regra 59):
    //      o ESCRIBA, com o rolo fechado, aponta para o homem em "mandando" (52,48); o homem, de canga nos ombros, com medo, acena que sim em "obedecendo" (53,52) ———
    _cangaChave = true;
    L = ambiente(AMB.lembra); scene.fog.near = 40; scene.fog.far = 160;
    const al = [12.85, 1.0, 0.3]; CANGA_CEN.fixo = true;
    camMove(t, 50.90, 54.70, pos(al, 6, 8.5, 0.3), pos(al, 5, 8.2, 0.28), al, al, 36);
    const ouro = mixc(L, '#f0cf90', 0.4); L = ouro;
    P_('homem', 13.35, 0.3, { e: 'medo', lean: 9 }); const carga = cangaNosOmbros('homem');   // [v82 rev] a mesma pose do 03: canga à frente, mãos no peito, corpo inclinado pelo peso
    P_('homem', 13.35, 0.3, { e: 'medo', lean: 9, blink: B(t, 11), look: -0.5, queixo: 0.1 + 0.2 * ease(t, 54.2, 54.6), aceno: 12 * (pulso(t, 53.5, 0.45) + pulso(t, 53.95, 0.45)), ...carga });
    const kg = ease(t, 52.0, 52.45);
    P_('escriba', 11.95, 0.3, { e: t < 52.1 ? 'firme' : fala(t, 52.15, 54.4, 'falaFirme', 'firme'), blink: B(t, 29), look: 0.5, ...gesto(APONTA, kg) });
    const Hm = maoW('escriba', -1); ROLO.visible = true; ROLO.position.copy(noRaio(Hm, cam.position.distanceTo(Hm) + 0.03)); ROLO.quaternion.copy(cam.quaternion); ROLO.rotateZ(1.35); ROLO.updateMatrixWorld();
    moldura(S.teste !== 'semMoldura');
  } },
  { ate: 57.28, cena: '20 por dentro', foco: ['homem'], alt: 0.40, fn: t => {
    // ——— 20 · "— vira outra vibe por dentro.": de volta (sem moldura), o homem de perto no fim da caminhada; uma luz quente cresce ATRÁS do peito (nunca na frente: regra 13)
    //      e o rosto se abre num sorriso calmo ———
    praca0();
    const HX = -6.15, HZ = 1.0, al = [HX, 1.34, HZ];
    camMove(t, 54.70, 57.28, pos(al, 12, 3.3, 0.04), pos(al, 10, 3.0, 0.03), al, al, 34);
    P_('homem', HX, HZ, { ...troca(t, 55.48, 'serenoN', 'alegre'), look: 0.1, ...flexiona(SOLTO_O, PEITO_I, ease(t, 55.9, 56.3)) });
    glowPeito('homem', 0.6 * ease(t, 55.2, 56.6), 1.3, 520);
  } },
  { ate: 59.65, cena: '21 silencio', foco: [], alt: 0, fn: t => {
    // ——— 21 · "no fim, dá um silêncio real:": a praça aberta, todos quietos nos seus lugares, de rosto sério; a canga no chão, as metades do pão, os cestos ———
    S.serio = true;
    nublado(0.3); cangaPosta();
    camMove(t, 57.28, 59.65, [1.6, 2.5, 24.2], [1.6, 2.45, 23.7], [1.65, 0.85, -0.8], [1.65, 0.85, -0.8], 40);
    _poseBriga.brigaA = { e: 'sad', look: -0.5, queixo: 0.2 }; _poseBriga.brigaB = { e: 'sad', look: 0.5, queixo: 0.2 };
    praca(LA, { luz: L, manter: true, base: { e: 'serenoN', look: 0, queixo: 0.2 }, posFn: posLA, p: { brigaA: _poseBriga.brigaA, brigaB: _poseBriga.brigaB } });
    cestoEgo(); cestoPobre({ e: 'serenoN', queixo: 0.2 }); metades(0); migalhasNoChao();
  } },
  { ate: 62.80, cena: '22 telha', foco: ['brigaA', 'brigaB'], alt: 0.25, fn: t => {
    // ——— 22 · "liberdade de verdade não é fazer o que dá na telha,": os dois de novo, cada um com a sua metade; B, emburrado, ergue o queixo e vira a cara em "telha" (62,20);
    //      A olha para a metade dele ———
    _briga = ['brigaA', 'brigaB'];
    nublado(0.3 - 0.3 * ease(t, 60.5, 62.7)); cangaPosta();
    const al = [4.55, 1.05, -0.05];
    camMove(t, 59.65, 62.80, pos(al, 10, 6.8, 0.2), pos(al, 9, 6.5, 0.18), al, al, 36);
    const vira = ease(t, 62.35, 62.7);   // [v82 rev] os dois se viram um para o outro AINDA neste plano; a expressão muda aqui (olhos abertos, fora de ±0,3 s)
    _poseBriga.brigaA = { ...troca(t, 62.54, 'sad', 'serenoN'), look: lerp(-0.3, 0.6, vira), queixo: 0.25 * (1 - vira), ...(andaBriga(t) ? passo(t, 6.5, 0.1) : {}) };
    _poseBriga.brigaB = { ...troca(t, 62.54, 'firme', 'serenoN'), look: lerp(lerp(0.3, 0.75, ease(t, 61.8, 62.15)), -0.6, vira), ergue: 0.3 * ease(t, 61.85, 62.2) * (1 - vira), nega: 6 * ease(t, 61.85, 62.2) * (1 - vira), ...(andaBriga(t) ? passo(t, 6.5, 0.7) : {}) };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.4 }, posFn: posLA, p: { brigaA: _poseBriga.brigaA, brigaB: _poseBriga.brigaB } });
    cestoEgo(); cestoPobre(); metades(0); migalhasNoChao();
  } },
  { ate: 64.25, cena: '23 junta', foco: ['brigaA', 'brigaB'], alt: 0.25, fn: t => {
    // ——— 23 · "é escolher amor": INSERT das mãos (as pessoas não são citadas pelo nome: regra 76): as duas metades vêm uma ao encontro da outra e se ENCOSTAM
    //      em "amor" (63,44), sem sobrepor, com uma linha fina de emenda; as mãos de cada um à vista nas pontas ———
    _paoChave = true; _briga = ['brigaA', 'brigaB'];   // [v82 rev] ângulo baixo em 3/4 (≈ 40° do 22): não é jump cut
    praca0(); cangaPosta();
    { const al = [4.55, 0.95, -0.05]; camMove(t, 62.80, 64.25, pos(al, 4, 5.8, 2.3), pos(al, 3, 4.4, 1.85), al, al, 38); }   // de CIMA (≈ 23°): ângulo bem diferente do 22 e do 24
    _poseBriga.brigaA = { e: 'serenoN', blink: B(t, 19), look: 0.6 }; _poseBriga.brigaB = { e: 'serenoN', blink: B(t, 23), look: -0.6 };
    for (const k of ['brigaA', 'brigaB']) P_(k, ...posLA(k, t), { ..._poseBriga[k], ...(andaBriga(t) ? passo(t, 6.5, k === 'brigaA' ? 0.1 : 0.7) : {}) });
    metades(ease(t, 63.0, 63.44)); migalhasNoChao();
    if (t > 63.44) { S.obj = ['pão', [MEIA[0].m, MEIA[1].m, PAO.m]]; S.objMin = 0.10; }
  } },
  { cena: '24 escolher', foco: ['brigaA', 'brigaB'], alt: 0.25, fn: t => {
    // ——— 24 · "quando seria tão fácil escolher guerra.": os dois de frente, o pão inteiro de novo entre eles; o sorriso se abre (64,5) e uma luz quente acende atrás ———
    _briga = ['brigaA', 'brigaB'];
    praca0(); cangaPosta();
    const al = [4.55, 1.05, -0.05];
    camMove(t, 64.25, 67.04, pos(al, -8, 5.0, 0.16), pos(al, -6, 4.8, 0.14), al, al, 36);
    _poseBriga.brigaA = { ...troca(t, 64.5, 'serenoN', 'alegre'), look: 0.6 }; _poseBriga.brigaB = { ...troca(t, 64.52, 'serenoN', 'alegre'), look: -0.6 };
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.4 }, posFn: posLA, p: { brigaA: _poseBriga.brigaA, brigaB: _poseBriga.brigaB } });
    cestoEgo(); cestoPobre(); metades(1); migalhasNoChao();
    for (const k of ['brigaA', 'brigaB']) glowPeito(k, 0.4 * ease(t, 64.5, 65.3), 1.0, 540);
  } },
]);
const PAO_RASGO = V3(4.55 + 0.15 * Math.sin(2 * Math.PI * 1.05 * 2.45), 0.975, -0.7);   // = o centro do pão no puxa-puxa em 33,0   // onde o pão rasga (33,0)
// [081] o PÃO entre os dois que brigam (11/12): no banco até "mordendo"; A pega a ponta esquerda (mão direita), B a direita (mão esquerda); sobem juntos até o peito;
//   o puxa-puxa balança de um lado para o outro; em 33,0 o pão RASGA e cada metade vai com a mão do seu dono
const _RB = {};
function tug(t, L) {
  const [xa, za] = posLA('brigaA', t), [xb, zb] = posLA('brigaB', t);
  const noBanco = V3(BANCO[0], BANCO_H + (PAO_H - 8 - PAO_C[1]) * PXP, BANCO[1]), alto = V3((xa + xb) / 2, 0.975, za + 0.2);
  const sobe = sm(clamp((t - 30.0) / 0.4)), tira = ease(t, 30.5, 30.75), ras = t >= 33.0;
  const C = noBanco.clone().lerp(alto, sobe).add(V3(0.19 * tira * Math.sin(2 * Math.PI * 1.05 * (t - 30.55)), 0, 0));   // [v82 rev 2] puxa-puxa ±0,19 m: o pão anda ≥ 15% da largura, fora do banco
  const lean = 9 * tira * (1 - ease(t, 33.05, 33.5));
  const exprA = ras ? (t < 33.7 ? 'choque' : 'sad') : t < 29.8 ? 'firme' : fala(t, 29.85, 32.9, 'falaFirme', 'firme');
  const exprB = ras ? (t < 33.7 ? 'choque' : 'sad') : t < 29.8 ? 'firme' : fala(t, 30.05, 32.9, 'falaFirme', 'firme');
  pessoa('brigaA', xa, za, { e: exprA, look: 0.5, lean: -lean }, L); pessoa('brigaB', xb, zb, { e: exprB, look: -0.5, lean }, L);
  let PA, PB;
  if (!ras) { ancora(PAO, PAO_C[0], PAO_C[1], C, L, 'p'); PA = ptAdereco(PAO, 0, 104); PB = ptAdereco(PAO, 312, 104); S.obj = ['pão', [PAO.m]]; S.objMin = 0.10; }
  else { const sep = 0.13 * sm(clamp((t - 33.0) / 0.25)), Rr = camR();
    ancora(MEIA[0], PAO_C[0], PAO_C[1], C.clone().addScaledVector(Rr, -sep), L, 'm'); ancora(MEIA[1], PAO_C[0], PAO_C[1], C.clone().addScaledVector(Rr, sep), L, 'm');
    PA = ptAdereco(MEIA[0], 0, 104); PB = ptAdereco(MEIA[1], 312, 104); migalhas(t, 33.0, PAO_RASGO); S.obj = ['pão rasgado', [MEIA[0].m, MEIA[1].m]]; S.objMin = 0.10; }
  // [v82 rev 2] o RAMO do cotovelo PARA BAIXO, fixo no plano (o do ikG fazia um Z sobre o pão); a mão vai do braço solto à ponta em reta
  const ramoBx = (k, sd) => _RB[k] ?? (_RB[k] = ramoDe(SOLTO_O, sd));   // o MESMO ramo do braço solto (cotovelo para baixo e para fora): a mão sai do solto sem o cotovelo virar   // um ramo só por pessoa, o do cotovelo para baixo
  const alvo = (k, sd, P) => { const po = S.pose[k] || {}, [u, v] = noDesenho(k, P, 0, po.lean || 0); return { ...SOLTO_O, ...ikRamo(sd, u, v, ramoBx(k, sd)) }; };
  const ka = ease(t, 29.55, 29.88), kb = ease(t, 29.65, 29.98);
  pessoa('brigaA', xa, za, { e: exprA, blink: ras ? false : B(t, 19), look: 0.5, lean: -lean, ...reta(SOLTO_O, alvo('brigaA', 1, PA), ka), segura: ka >= 1 }, L);
  pessoa('brigaB', xb, zb, { e: exprB, blink: ras ? false : B(t, 23), look: -0.5, lean, ...reta(SOLTO_O, alvo('brigaB', -1, PB), kb), segura: kb >= 1 }, L);
  if (ka >= 1) segura(ras ? 'metade do pão' : 'pão', 'brigaA', 1, PA, '#d8984a'); if (kb >= 1) segura(ras ? 'metade do pão' : 'pão', 'brigaB', -1, PB, '#d8984a');
}
// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/081/testes.sh)
function testeQuebra(T, t) {
  const em = n => S.cena.startsWith(n);
  if (T === 'cortado' && em('14')) { cards.homem.m.position.x -= 1.2; cards.homem.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) S.foco = [];
  if (T === 'antebracoX' && em('14') && S.pose.homem) Object.assign(S.pose.homem.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('20') && S.pose.homem) Object.assign(S.pose.homem.arms, ikRamo(1, 420, 640, 1));
  if (T === 'maoBorda' && em('05') && S.pose.paulo) Object.assign(S.pose.paulo.arms, ikRamo(1, 590, 520, 1));
  if (T === 'ombroLonge' && em('09') && S.ombro) S.ombro.P.y += 0.15;
  if (T === 'cotoveloVira' && em('05') && S.pose.paulo && t > 12.7) { const Pp = S.pose.paulo.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('03') && S.pose.homem && Math.abs(t - 4.24) < 0.05) S.pose.homem.blink = true;
  if (T === 'fala' && em('05')) S.falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('17')) { hemi.intensity *= 1 + 4 * ease(t, 45.0, 45.3); key.intensity *= 1 + 4 * ease(t, 45.0, 45.3); }
  if (T === 'brilhoCorte' && em('19')) { skyMat.uniforms.top.value.set('#ffffff'); skyMat.uniforms.hor.value.set('#ffffff'); hemi.intensity *= 3; key.intensity *= 3; }
  if (T === 'cabecaFora' && em('21')) camAt([1.9, 0.75, 3.0], [1.9, 0.55, -1], 40, false);
  if (T === 'balancaCortada' && em('17')) { cam.rotateY(-0.3); cam.updateMatrixWorld(); }
  if (T === 'objPequeno' && em('07') && t > 18.7 && t < 19.7) { CESTO_H.m.scale.setScalar(0.3); CESTO_H.m.updateMatrixWorld(); }
  if (T === 'colunaSolta' && em('15')) CIL_A.G.position.y = 5.6;
  if (T === 'colunaSemPoca' && em('15')) POCA_A.visible = false;
  if (T === 'colunaClose' && em('15')) CIL_A.r = 0.08;
  if (T === 'palmaVertical' && em('05') && S.pose.paulo && S.falam.includes('paulo')) S.pose.paulo.palmas = 'd';
  if (T === 'darSalta' && em('07') && t > 19.0 && t < 19.3 && Math.round(t * 30) % 2) { CESTO_H.m.position.x += 0.3; CESTO_H.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('21')) { const ks = Object.keys(S.maos).filter(k => cards[k].m.visible && !S.segura.some(sg => sg.dono === k) && Math.abs(proj(cards[k].m.position.x, 1, cards[k].m.position.z)[0]) < 0.8); if (ks.length > 1) { S.maos[ks[0]][1] = V3(S.maos[ks[0]][1].x, 1.0, S.maos[ks[0]][1].z); S.maos[ks[1]][0] = S.maos[ks[0]][1].clone().add(V3(0.05, 0, 0)); } }
  if (T === 'figMeio' && em('14') && S.pose.homem) { const m = cards.homem.m; const P = m.position.clone().add(m.position.clone().sub(cam.position).setY(0).normalize()).addScaledVector(camR(), 0.32); pessoa('f1', P.x, P.z, { e: 'serenoN' }, '#ffffff'); }
  if (T === 'troncoCabeca' && em('20') && cards.homem.m.visible) { if (!window._troncoTeste) { window._troncoTeste = { g: new THREE.Group(), tipo: 'tronco de teste', troncos: [[V3(), V3(), 0.2]] }; scene.add(window._troncoTeste.g); CENARIO.push(window._troncoTeste); }
    const F = rostoCartao('homem'), d = F.clone().sub(cam.position).setY(0).normalize().multiplyScalar(6), A = F.clone().add(d); window._troncoTeste.troncos[0][0].set(A.x, 0, A.z); window._troncoTeste.troncos[0][1].set(A.x, 2.6, A.z); }
  // ——— [081] ———
  if (T === 'cangaPinos' && em('04b')) { CANGA.rotation.x = Math.PI; CANGA.updateMatrixWorld(); }
  if (T === 'cangaBorda' && em('04b')) { cam.rotateY(0.22); cam.updateMatrixWorld(); }
  if (T === 'cangaFrente' && em('03') && _canga) { CANGA.position.copy(atras(CANGA.position, 0.35)); CANGA.updateMatrixWorld(); }
  if (T === 'cangaCabeca' && em('03') && _canga) { CANGA.position.y += 0.16; CANGA.updateMatrixWorld(); }
  if (T === 'cangaDor' && em('03') && _canga && S.pose.homem) S.pose.homem.e = 'chora';
  if (T === 'cangaSobre' && em('04b')) { CANGA.position.copy(frente(cards.homem.m.position, 0.3)).addScaledVector(camR(), 0.5); CANGA.position.y = 0.05; CANGA.updateMatrixWorld(); }
  if (T === 'cangaMao' && em('19') && S.pose.homem) Object.assign(S.pose.homem.arms, ikRamo(1, 470, 560, 1));
  if (T === 'cestoLonge' && em('06') && S.segura.length) S.segura[0].P.x += 0.3;
  if (T === 'cestoCor' && em('06')) ELENCO.ego.manto = '#b07838';
  if (T === 'cestoSolto' && em('06')) S.segura = [];
  if (T === 'paoBorda' && em('11') && t > 33.1) { cam.rotateY(0.2); cam.updateMatrixWorld(); }
  if (T === 'golpe' && em('11') && S.pose.brigaA) { const [u, v] = uvVis('brigaA', rostoCartao('brigaB')); Object.assign(S.pose.brigaA.arms, ikRamo(1, u, v, 1)); }
  if (T === 'grita' && em('11') && S.pose.brigaA) S.pose.brigaA.e = 'bravo';
  if (T === 'ombroT' && em('05') && S.pose.paulo) Object.assign(S.pose.paulo.arms, { armR: 1.75, bendR: 2.6 });
  if (T === 'pilar' && em('11')) { const b = OBST.find(o => o.o === 'banco'); b.m.scale.set(0.5, 3, 1); b.m.position.y = 1.0; b.m.updateMatrixWorld(); }
  if (T === 'migalhaAr' && em('13') && _migReg.length) { _migReg[0].position.y += 0.5; }
}

// ═════════ o QUADRO: zera o que é desta história e desenha o plano do tempo t ═════════
function quadro(tt) {
  t = tt;
  CANGA.visible = false; ROLO.visible = false; ESTRELA.visible = false; ESTRELA.scale.setScalar(1); MIGALHAS.forEach(m => m.visible = false);
  _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _poseEgo = null; for (const k in _poseBriga) delete _poseBriga[k];
  desenha(tt);
}
// ═════════ [081] REGRAS PRÓPRIAS desta história (gancho extras da auditoria; cada uma com um caso em testeQuebra que PRECISA falhar) ═════════
function extras(res, { vis, prof }) {
  {
    // K1–K3: a canga
    // (K1 · regra 62) CANGA com os PINOS PARA CIMA (para baixo parece mesa); no plano dela, as duas pontas a ≥ 5% das bordas
    if (visivel(CANGA)) { CANGA.updateMatrixWorld(); const up = V3(0, 1, 0).applyQuaternion(CANGA.getWorldQuaternion(new THREE.Quaternion()));
      if (up.y < 0.7) res.caixas.push(`CANGA com os pinos para baixo (parece mesa: regra 62)`);
      const pts = [-1, 1].map(s2 => V3(s2 * CANGA_L / 2, 0, 0).applyMatrix4(CANGA.matrixWorld));
      if (_cangaChave) for (const P of pts) { const q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) { res.caixas.push(`CANGA: ponta a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); break; } }
      // (K2 · regras 62/70) CARREGADA: a viga fica ATRÁS do cartão (as mãos À FRENTE), abaixo do queixo (nada encosta na cabeça: regra 132), sem cara de dor (nada de tortura)
      if (_canga && cards[_canga.dono].m.visible) { const k = _canga.dono, dK = prof(poseCartao(k, 300, 478)), dC = prof(CANGA.position);
        if (dC > dK - 0.05) res.caixas.push(`CANGA ATRÁS do corpo de ${k} (a viga aparece dos dois lados do pescoço, as mãos soltas): tem de ir À FRENTE do tronco`);
        const [, vTopo] = uvVis(k, CANGA.position.clone().add(V3(0, 0.05, 0))); if (vTopo < 445) res.caixas.push(`CANGA encosta na cabeça de ${k} (topo da viga em v ${vTopo.toFixed(0)} < 445)`);
        const po = S.pose[k] || {}; if (['chora', 'falaChora', 'angustia', 'falaAngustia', 'grita', 'panico', 'angry', 'bravo', 'choque', 'falaChoque'].includes(po.e)) res.caixas.push(`CANGA carregada com cara de DOR ('${po.e}'): nada de tortura`);
        for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), Pv = CANGA.position.clone().addScaledVector(camR(), sd * 0.125).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), 0.065), a = proj(Hm.x, Hm.y, Hm.z), b = proj(Pv.x, Pv.y, Pv.z);
          if (Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 > 0.025) res.caixas.push(`CANGA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} longe da viga`); } }
      // (K3 · regra 62) POUSADA: nenhuma ponta sobre o cartão de alguém (na tela, mais perto da câmera que ele)
      else if (CANGA.position.y < 0.3) for (const [k, c] of vis) for (const P of pts) { const [u, v] = noDesenho(k, P); if (u > 120 && u < 480 && v > 140 && v < 1010 && prof(P) < prof(c.m.position) + 0.05) res.caixas.push(`CANGA: ponta sobre o corpo/os pés de ${k}`); } }   // [v82 rev] inclui os PÉS (entre os pinos = pés presos)
    // A3, P1, G1, E1: adereços, pão rasgado, briga, escriba
    // (A3 · regra 55) adereço desenhado visível sem dono: o cesto/pão parado no ar (só vale fora do banco)
    for (const [nome, A] of [['cesto do egoísta', CESTO_E], ['cesto', CESTO_H], ['pão', PAO], ['metade', MEIA[0]], ['metade', MEIA[1]]]) { if (!A.m.visible) continue;
      const P = A.m.position, noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25;
      if (!noBanco && !S.segura.some(sg => sg.P.distanceTo(P) < 0.4) && !(S.dar && S.dar.obj === A.m)) res.caixas.push(`${nome} solto no ar (sem mão)`); }
    // (P1 · regra 44) PÃO RASGADO: as metades a ≥ 15% das bordas do quadro e acima do tampo do banco (na tela)
    if (_paoChave && MEIA[0].m.visible) { const c = caixaTela([MEIA[0].m, MEIA[1].m]); if (c && (c.x0 < -0.7 || c.x1 > 0.7 || c.y0 < -0.7 || c.y1 > 0.7)) res.caixas.push(`PÃO RASGADO a menos de 15% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`);
    }
    // (G1 · conteúdo) BRIGA SEM GOLPE: a mão de um dos dois nunca chega à cabeça do outro (na tela) nem passa acima da linha dos ombros dele
    if (_briga) { const [a, b] = _briga; for (const [k, o] of [[a, b], [b, a]]) { if (!cards[k].m.visible || !cards[o].m.visible || !S.pose[k]) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(S.pose[k].arms, sd).mao), [u, v] = noDesenho(o, Hm, 0, (S.pose[o] || {}).lean || 0);
        if (u > 120 && u < 480 && v < 440) { res.caixas.push(`GOLPE: a mão de ${k} na cabeça/ombro de ${o} (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); break; } } }
      for (const k of _briga) if (['angry', 'bravo', 'grita'].includes((S.pose[k] || {}).e)) res.caixas.push(`${k} GRITANDO de raiva na briga ('${S.pose[k].e}'): só bronca ('firme')`); }
    // (E1 · regra 59) o ESCRIBA (a lógica da lei mandando) só aparece DENTRO da moldura dourada da lembrança
    if (cards.escriba.m.visible && !MOLDURA.visible) res.caixas.push('LEMBRANÇA (o escriba) sem a moldura dourada');
    // M1: migalhas
    // (M1 · regras 112/119) as MIGALHAS ficam no chão ou no banco (nunca paradas no ar)
    for (const m of _migReg) { if (!m.visible) continue; if (S.t > 33.8 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
  }
}
contrato({ DUR: TL.DUR, render: quadro, teste: testeQuebra, extras, cita: CITA });

// ═════════ [110] posições, poses e efeitos (a rua de Tiro e Sidom em x = 1600 e o quarto em x = −900) ═════════
const CP = [HX + 0.45, -0.9];          // a CANANEIA ao lado da porta de casa (a porta à esquerda dela, nunca atrás da cabeça: regra 109)
const QM = [TX + 1.05, 1.05];                  // a mãe EM PÉ no quarto, ao lado do catre (nunca sentada: regra 196)
const J = [RX + 0.6, 0.05], K = [RX - 0.1, 0.5];   // JESUS parado na rua e a CANANEIA ajoelhada diante dele (à esquerda, um pouco à frente)
const D1 = [RX + 1.55, -0.45], D4 = [RX + 2.45, -0.5];   // os dois DISCÍPULOS atrás de Jesus, à direita
const FIL = [HX + 0.1, -0.75], MAE = [HX + 0.8, -0.85];   // no fim: a FILHA (de pé, curada) e a mãe na porta de casa
const ajo = a => ({ ajoelhado: a, solas: 'e' });   // [110 revisão] os dois pés atrás, à ESQUERDA da tela (ela olha para Jesus, à direita)   // [106 · regras 53/57] ajoelhada sempre com as SOLAS à mostra (o marcador)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// mãos postas BAIXAS (v 540): longe do cabelo comprido e do véu (regra 199 vale para o cabelo desenhado também)
const ORA_B = { ...ikBaixo(-1, 292, 650), ...ikBaixo(1, 308, 650), ora: true };   // [revisão v111 · regra 197] mãos JUNTAS e BAIXAS na frente: os braços descem em V dos ombros (cotovelos junto do corpo, antebraços em diagonal para dentro e para baixo), nunca uma faixa horizontal sobre a barriga (braço cruzado); longe do véu e da cabeça (regra 199) mesmo com a câmera alta
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };
const FALA_JE9 = { ...SOLTO_O, ...ikBaixo(-1, 158, 572), concha: 'e' };   // [revisão v111 2 · C4] no 09 a palma do d1 mais junto do corpo (longe do braço de Jesus, ≥ 8%)
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };   // [revisão v111] a palma DIREITA para cima, para quem está à direita (os discípulos)   // a palma ESQUERDA para cima, perto do corpo, para quem está à esquerda (a cananeia)
const ALCANCA_E = { ...SOLTO_O, ...ikBaixo(1, 470, 548) };   // a mão direita estendida para a frente (vai atrás de Jesus, à direita), o cotovelo baixo
const ROGA_A = { ...ikBaixo(-1, 122, 580), ...ikBaixo(1, 478, 580), concha: true };   // o braço de cima RETO para baixo, o antebraço para fora, palma para cima (súplica)   // (abaixo do PERGUNTA_A: o cabelo comprido e o véu descem até o ombro: regra 199)
const ROGA = k => ({ ...reta(SOLTO_O, ROGA_A, k), ...(k > 0.5 ? { concha: true } : {}) });   // "tem compaixão": as mãos abertas, palmas para cima, à altura do peito (cada uma do seu lado: regra 85)
const SEED110 = { jesus: 1, cana: 23, filha: 29, d1: 13, d4: 19 };
Object.assign(SEED, SEED110);
// estado das regras próprias [110] (zerado a cada quadro no render)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;
// [110 revisão 2] ORA_B ↔ ROGA_A sem cruzar os braços: o reta() reescolhe o ramo do cotovelo (ramoGesto) e, no ORA_B, punha o cotovelo para DENTRO (antebraços em X).
//   Aqui cada mão vai primeiro até o braço ESTICADO para baixo e para fora (onde os dois ramos coincidem) e só então sobe para a súplica, cada ramo o mesmo do ikBaixo.
const _ORG = { [-1]: [[292, 650], [214, 695], [122, 580], -1, 1], [1]: [[308, 650], [386, 695], [478, 580], 1, -1] };   // o ponto do meio: o braço esticado RETO para baixo (o cotovelo nunca sai para fora do ombro: regra 197)
const ORA_ROGA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const [A, M, B, qA, qB] = _ORG[sd], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
    Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), k < 0.5 ? qA : qB)); }
  return { ...o, ...(k < 0.12 ? { ora: true } : {}), ...(k > 0.6 ? { concha: true } : {}) }; };
// [110 revisão 2 · regra 197] JUNTAR as mãos (SOLTO_O → ORA_B) em linha reta, o cotovelo sempre do lado de FORA e abaixo (o mesmo ramo do ORA_B): o flexiona
//   dobrava primeiro só o antebraço e passava por "mãos na barriga com os cotovelos abertos"
const JUNTA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(SOLTO_O), sd).mao, b = sd < 0 ? [292, 650] : [308, 650];
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sd)); }
  return { ...o, ...(k > 0.85 ? { ora: true } : {}) }; };
// ═════════ [112] posições e poses do HOREB (x = 2600) e da VISÃO (o deserto, x = 3000) ═════════
const GR = [BOCA.x + 0.15, EZ0 - 4.6];          // ELIAS dentro da gruta (o fundo escuro atrás, as paredes longe dos lados da cabeça)
const ENTRADA = [BOCA.x + 0.1, EZ0 + 0.45];     // ELIAS de pé na ENTRADA da gruta (a boca em volta, a borda a ≥ 1,6 m da cabeça: regra 109)
const ENTRADA_IN = [BOCA.x + 0.1, EZ0 - 0.3];   // logo dentro da boca (onde ele espera "meio travado")
const VD = [DX - 0.2, 0.4];                     // a VISÃO: o meio da estrada de Damasco
const SEED112 = { elias: 7, eliseu: 11, hazael: 17, jeu: 5, d2: 3, d3: 9, d5: 21, am1: 27, am2: 31 };
Object.assign(SEED, SEED112);
// estado das regras próprias [112] (zerado a cada quadro no render)
let _tremor = null, _cobre = null, _soleira = null, _visao = false, _fogoLonge = null, _chifre = null;
// [revisão v113 · 5 · regras 16/163/191] o MANTO de Elias = a solução aprovada em 069: o pano escuro '#4a2c14' com a franja clara POR DENTRO da borda, os fios do tecido
//   e o contorno de tinta, como a CAPA CURTA vestida nos ombros (069, F_VESTE_CURTO, os mesmos pontos), do primeiro ao último plano. Um plano 4 cm à frente do cartão,
//   desenhado em coordenadas do cartão (a pose — lean, bob — entra nos pontos, como no poseCartao).
// [revisão v113 r2 · 1/2/4/5 · regras 2/16/81/107/116] COBRIR O ROSTO, sem saco nem babador: as duas mãos pegam a BARRA da capa no peito (as pontas da barra vão para as
//   mãos), sobem por FORA do cabelo (cotovelo dobrado, nunca braço em T) e põem o pano por cima da cabeça; o pano ASSENTA na forma da cabeça (estreito em cima, alargando
//   até os ombros) e as mãos DESCEM pela frente, por fora do corpo, até segurar as duas bordas na frente da cintura, com as mãos e os antebraços À VISTA.
//   Descobrir = o mesmo caminho ao contrário, terminando na capa vestida (a mesma do plano seguinte: nada salta no corte).
const MANTO_PANO = '#4a2c14', MANTO_FRANJA = '#e0c890';
const reamostraA = (pts, N) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const out = []; for (let j = 0; j < N; j++) { const d = L[L.length - 1] * j / (N - 1); let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); out.push([lerp(pts[i - 1][0], pts[i][0], clamp(f)), lerp(pts[i - 1][1], pts[i][1], clamp(f))]); } return out; };
const CAPA_069 = [[250, 428], [300, 433], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], [355, 512], [300, 528], [245, 512], [195, 522], [154, 528], [144, 500], [165, 455], [205, 436]];   // 069 F_VESTE_CURTO (em px do cartão)
const BARRA_L = [245, 512], BARRA_R = [355, 512];   // as pegas: os dois pontos da barra da capa onde as mãos pegam
// CAPA(L, R): a capa 069 com os dois pontos da barra em L e R. VEU(L, R): o pano na cabeça (cúpula justa no cabelo, alargando até os ombros) com as bordas da frente
//   descendo até as mãos. Os dois: arco (L → R, 44 pontos) + barra (R → L, 16)
const CAPA_ARCO = (L, R) => [L, [195, 522], [154, 528], [144, 500], [165, 455], [205, 436], [250, 428], [300, 428], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], R];
// [r2 · 4] a barra da frente ARREDONDADA (arco raso), sem bico no meio nem entalhe na gola: o V lia como babador/coração
const CAPA_BARRA = (L, R) => { const m = Math.max(L[1], R[1]); return [R, [lerp(R[0], L[0], 0.25), m + 7], [(L[0] + R[0]) / 2, m + 9], [lerp(R[0], L[0], 0.75), m + 7], L]; };
// [r2 · 1] VEU(L, R): o pano JUSTO na cabeça (cúpula no cabelo, estreita em cima), alargando até os ombros e caindo sobre o braço de cima; a barra
//   passa acima do cotovelo e as bordas da frente descem por DENTRO dos braços até as mãos (juntas na frente do quadril): braço de baixo,
//   antebraço e mão À VISTA. w = o quanto a mão está baixa (0 com a mão no alto: as bordas saem direto da mão para o ombro)
const _baixa = P => clamp((P[1] - 470) / 200);
const VEU_ARCO = (L, R) => { const wl = _baixa(L), wr = _baixa(R);
  return [L, [lerp(L[0], L[0] + 14, wl), lerp(L[1], L[1] - 135, wl)], [lerp(112, 232, wl), lerp(495, 520, wl)], [112, 495], [122, 420], [134, 330], [150, 250], [190, 175], [244, 136], [300, 122], [356, 136], [410, 175], [450, 250], [466, 330], [478, 420], [488, 495],
    [lerp(488, 368, wr), lerp(495, 520, wr)], [lerp(R[0], R[0] - 14, wr), lerp(R[1], R[1] - 135, wr)], R]; };
// [r2 · 5] com as mãos abertas a barra CAI em U no meio (o pano pesa): nunca uma faixa reta de mão a mão (lia como braços em T com uma corda)
const VEU_BARRA = (L, R) => [R, [(L[0] + R[0]) / 2, Math.max(L[1], R[1]) + 16 + 0.35 * Math.max(0, R[0] - L[0] - 100)], L];
const formaPano = (L, R, kS) => { const A = [...reamostraA(CAPA_ARCO(L, R), 44), ...reamostraA(CAPA_BARRA(L, R), 16).slice(1, 15)], B = [...reamostraA(VEU_ARCO(L, R), 44), ...reamostraA(VEU_BARRA(L, R), 16).slice(1, 15)];
  return A.map((p, i) => [lerp(p[0], B[i][0], kS), lerp(p[1], B[i][1], kS)]); };
// o caminho da MÃO esquerda (a direita é o espelho; o mesmo ramo do ORA_B, cotovelo para fora e para baixo): pega a barra (k 0–0,15), sobe por fora do cabelo
//   até o lado da cabeça (0,15–0,55), desce por fora do corpo até a frente da cintura (0,55–1)
// [r2 · 1/5] o 3º número é o RAMO do IK do braço esquerdo no trecho que CHEGA ao ponto (-1 cotovelo para fora/cima, +1 cotovelo para baixo).
//   Os ramos só trocam em ponto de braço ESTICADO (240 px do ombro: [100,665], no meio de um trecho em arco de braço esticado [130,680]–[75,650], para o cotovelo passar pela reta ombro–mão), onde coincidem; subindo pelo lado com o cotovelo
//   ABAIXO da mão (nunca cotovelo alto com o antebraço caído = braço em T).
const _CAM = [[[292, 650], [235, 688]], [[235, 688], [130, 680], [100, 665], [75, 650, 1], [62, 520, 1], [50, 330, 1]], [[50, 330, 1], [62, 500, 1], [75, 650, 1], [100, 665, 1], [130, 680], [180, 692], [250, 690]]], _FASE = [0, 0.15, 0.55, 1];
const _noCaminho = (W, f) => { const L = [0]; for (let i = 1; i < W.length; i++) L.push(L[i - 1] + Math.hypot(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1]));
  const d = clamp(f) * L[L.length - 1]; let i = 1; while (i < W.length - 1 && L[i] < d) i++; const g = clamp((d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1])); return [lerp(W[i - 1][0], W[i][0], g), lerp(W[i - 1][1], W[i][1], g), W[i][2] ?? -1]; };
let _capaK = 0;   // o grau do cobrir do quadro (0 = capa vestida, 1 = coberto com as mãos na cintura), posto pelo cobreK e lido pelo capa()
const maoCobre = k => { k = clamp(k); const j = k < _FASE[1] ? 0 : k < _FASE[2] ? 1 : 2; return _noCaminho(_CAM[j], (k - _FASE[j]) / (_FASE[j + 1] - _FASE[j])); };
function cobreK(k) { k = clamp(k); _capaK = k; if (k <= 0) return { ...ORA_B, coberto: 0 }; const [u, v, r] = maoCobre(k);
  return { ...ikRamo(-1, u, v, r), ...ikRamo(1, 600 - u, v, -r), coberto: ease(k, 0.2, 0.85) }; }
const MANTO_E = (() => { const q = 1.0, c = canvas(800 * q, 1000 * q), t = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);   // [r2 · 6] resolução cheia (1 px do canvas por px do cartão)
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); m.visible = false; m.name = 'mantoE'; scene.add(m); return { m, c, g: c.getContext('2d', { willReadFrequently: true }), t, q }; })();
let _veu = null;   // AUDIT: { k, F (pontos no desenho do cartão, já com a pose), pegas, kS }
function desenhaPano(F) { const { g, q } = MANTO_E; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 800 * q, 1000 * q); g.setTransform(q, 0, 0, q, 100 * q, 0);
  const path = () => { g.beginPath(); F.forEach(([u, v], i) => i ? g.lineTo(u, v) : g.moveTo(u, v)); g.closePath(); };
  path(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); path(); g.clip(); g.lineWidth = 28; g.lineJoin = 'round'; g.strokeStyle = MANTO_FRANJA; g.stroke();   // a franja clara POR DENTRO da borda (069: 18 px num canvas de 512 para 1,6 m = 28 px do cartão)
  for (let i = 0; i < 90; i++) { const x = -40 + rnd(i * 3.1) * 680, y = 100 + rnd(i * 5.7) * 640; g.strokeStyle = i % 2 ? '#2e1a0a' : '#6a4426'; g.lineWidth = 4.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 9, x + 3, y + 20); g.stroke(); } g.restore();
  path(); g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); MANTO_E.t.needsUpdate = true; }
// põe o manto de k: modo 'capa' (069, vestido) ou 'seg' (seguro nas mãos: k = grau do cobrir, 0..1). Chamado DEPOIS do P_ do quadro
function capa(k, modo = 'capa') { const c = cards[k], m = MANTO_E.m; if (!c || !c.m.visible) { m.visible = false; _veu = null; return; } const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const vira = ([u, v]) => { const du = u - 300, dv = v + (po.bob || 0) * 1000 - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; };
  let F0, pegas = null, kS = 0; const K = modo === 'seg' ? _capaK : 0;
  if (K <= 0) F0 = formaPano(BARRA_L, BARRA_R, 0);   // a capa 069 vestida (os mesmos pontos)
  else { const M = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), g = ease(K, 0.09, 0.15);   // as pontas da barra só saem do lugar quando a mão chega nelas
    const L = [lerp(BARRA_L[0], M[0][0], g), lerp(BARRA_L[1], M[0][1], g)], R = [lerp(BARRA_R[0], M[1][0], g), lerp(BARRA_R[1], M[1][1], g)];
    kS = ease(K, 0.15, 0.5); F0 = formaPano(L, R, kS); pegas = g > 0.999 ? M : null; }
  const F = F0.map(vira); desenhaPano(F); m.visible = true; m.position.copy(c.m.position); m.quaternion.copy(c.m.quaternion); m.scale.copy(c.m.scale);
  m.position.add(cam.position.clone().sub(c.m.position).setY(0).normalize().multiplyScalar(0.04 * c.m.scale.x)); m.material.color.copy(c.m.material.color); m.updateMatrixWorld();
  _veu = { k, modo, F, F0, pegas: pegas && pegas.map(vira), kS, K }; }   // F0: a forma no corpo (sem lean/bob) — o C4 compara esta
// o vento, o terremoto e o fogo: a câmera TREME (a, em metros de deslocamento da câmera; nunca um flash: o brilho do quadro não muda)
const tremeCam = (t, a) => { if (a <= 0) return; const o = V3(a * (Math.sin(t * 61) + 0.5 * Math.sin(t * 97 + 1)), a * 0.6 * (Math.sin(t * 73 + 2) + 0.5 * Math.sin(t * 89)), 0);
  cam.position.add(o.applyQuaternion(cam.quaternion)); cam.updateMatrixWorld(); _tremor = { a, o: o.length() }; };
// [revisão v113 · 7 · r2 3 · regras 107/186] os SETE MIL (sete pessoas de pé, firmes: ninguém se dobra) em DUAS fileiras para crescerem no quadro (≥ 25%): 4 na frente
//   (0,77 m entre eles) e 3 atrás, de pé no alto de uma DUNA de tom próprio (mais escura, com contorno: o apoio se lê), 4 m mais para trás, nos vãos; a câmera a 3 m de
//   altura mostra os PÉS de trás inteiros acima das cabeças da frente (nada de pirâmide humana) e os rostos de trás sem tocar ninguém
const DUNA_C = [VD[0], VD[1] - 4.2], DUNA_R = [4.0, 1.6, 1.6], dunaY = x => DUNA_R[1] * Math.sqrt(Math.max(0, 1 - ((x - DUNA_C[0]) / DUNA_R[0]) ** 2));
const SETE = { d2: [VD[0] - 1.17, VD[1] - 0.2], d5: [VD[0] - 0.385, VD[1] - 0.2], d3: [VD[0] + 0.39, VD[1] - 0.2], am2: [VD[0] + 1.165, VD[1] - 0.2],
  am1: [VD[0] - 1.11, DUNA_C[1], dunaY(VD[0] - 1.11)], d1: [VD[0], DUNA_C[1], dunaY(VD[0])], d4: [VD[0] + 1.11, DUNA_C[1], dunaY(VD[0] + 1.11)] };
// [revisão v113 · 8 · r2 7 · regra 73] o CHIFRE DE ÓLEO de ungir: um chifre CURVO grande (≥ 10% da altura do quadro), marfim liso com a ponta escura e a boca
//   arredondada (sem listras: não lê como pergaminho nem vela), seguro pelo meio na mão de Elias; ele o ERGUE para Hazael e Jeú (a boca para cima: nada derrama, longe dos rostos)
const CHIFRE = (() => { const c = canvas(240, 480), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(170, 462); g.bezierCurveTo(206, 330, 196, 170, 70, 56); g.lineTo(150, 22); g.bezierCurveTo(236, 150, 236, 330, 186, 464); g.closePath(); };
  path(); const gr = g.createLinearGradient(60, 0, 230, 0); gr.addColorStop(0, '#f6eed8'); gr.addColorStop(1, '#d8c494'); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.fillStyle = '#7a5a32'; g.fillRect(0, 410, 240, 70); g.restore();   // a ponta escura
  path(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#5a3c1c'; g.beginPath(); g.ellipse(110, 39, 44, 15, -0.4, 0, Math.PI * 2); g.fill(); g.lineWidth = 7; g.stroke();   // a boca do chifre
  const geo = new THREE.PlaneGeometry(0.36, 0.72); geo.translate(0, 0.72 * 0.25, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.visible = false; m.name = 'chifre'; scene.add(m); return m; })();
function chifreNaMao(k, sd) { const po = _pose[k]; if (!po || !cards[k].m.visible) { CHIFRE.visible = false; return; } const [u, v] = bracoPos(po.arms, sd).mao, P = frente(poseCartao(k, u, v - 4), 0.06);
  CHIFRE.position.copy(P); CHIFRE.quaternion.copy(cards[k].m.quaternion); CHIFRE.rotateZ(sd * 0.12); CHIFRE.scale.setScalar(cards[k].m.scale.x); CHIFRE.material.color.copy(cards[k].m.material.color); CHIFRE.visible = true; CHIFRE.updateMatrixWorld(); return P; }

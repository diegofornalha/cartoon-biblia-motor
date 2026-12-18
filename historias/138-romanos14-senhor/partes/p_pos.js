// ═════════ [108] posições, poses e efeitos próprios ═════════
const SEED = { paulo: 1, fiel: 3, vizinha: 5, moco: 7, pobre: 11, povo1: 13, povo2: 17, anjo1: 89, anjo2: 97, sozinho: 19, crianca: 23, jesus: 29 };   // [138] + os novos
const MULT = [];   // (não há multidão nesta história: a regra Z14 herdada fica desligada)
const PARABOLA = [];   // (não há parábola nem moldura nesta história)
const maoEmT = (k, fn, tt, sd = 1) => { const [u, v] = bracoPos(_angPad(fn(tt)), sd).mao; return poseCartao(k, u, v); };
function luaEm(nx, ny) { const d = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); LUA.position.copy(cam.position).addScaledVector(d, 130); LUA.quaternion.copy(cam.quaternion); LUA.visible = true; }
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// a família da expressão no corte (regra 81, de 100/101/104)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste', abatido: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
let _meio = {};
// o brilho ATRÁS do peito (a cor do cartão nunca muda: regra 194; de 099/104)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };
const maoA = (sd, u, v) => ikG(sd, u, v);
const naFrente = (W0, ks) => { const d = Math.min(...ks.map(k => cam.position.distanceTo(cards[k].m.position))) - 0.1; return noRaio(W0, Math.min(d, cam.position.distanceTo(W0))); };
const arco = (A, Bp, u, h) => { const P = A.clone().lerp(Bp, u); P.y += h * Math.sin(Math.PI * u); return P; };
// ——— posições ———
const FE = [MX + 0.0, 0.55];                 // o fiel na ESTRADA (monte)
const FM = [MW, 0.9];                        // diante da MURALHA (portão fechado em z ≈ −3,0)
const FP = [PH + 0.2, 0.62];                 // na BEIRADA do penhasco (a pedra em z −0,4…1,3; ele fica no meio dela)
const RG = { vizinha: [AX - 0.95, 0.5], fiel: [AX, 0.5], moco: [AX + 0.95, 0.5] };   // a galera na rua de Roma (0,95 m entre os cartões: as cabeças com vão)
const PB = [MX + 0.95, 0.55];                // o pobre, ao lado do fiel (fome e nudez no mesmo quadro)
// ——— poses ———
// a MÃO NO PEITO dos de barba (regras 4/183/199): a palma DEITADA no meio do peito, ABAIXO da ponta da barba (≥ 3% longe do contorno: W13), o cotovelo junto do corpo (W12)
const PEITO_F = { ...SOLTO_O, ...ikRamo(-1, 292, 514, -1) };
const peitoF = k => gesto(PEITO_F, k);
// "aperto" (angústia): a mão aperta de leve contra o peito
const peitoAperta = k => ({ ...SOLTO_O, ...ikRamo(-1, 292 + 6 * k, 514 + 4 * k, -1) });
// [rev 1] SEGURA o rolo fechado: a mão direita abaixo do cinto, o cotovelo para DENTRO (nem no meio, nem no quadril: regras 82/197)
const ikDentro = (sd, u, v) => { const r2 = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r2.map(x => sd * (bracoPos({ ...SOLTO_O, ...x }, sd).cot[0] - OMBRO[sd])); return c[0] <= c[1] ? r2[0] : r2[1]; };
const SEGURA_R = { ...SOLTO_O, ...ikDentro(1, 425, 575) };
const SEGURA_B = { ...SOLTO_O, ...ikDentro(1, 420, 650) };   // [rev 1] no close (20): o rolo ao lado do corpo, longe da mão no peito (nada de braços em X)   // [rev 1] a mão com o rolo ACIMA do tampo (o rolo inteiro à vista)
const PEITO_B = { ...SOLTO_O, ...ikRamo(-1, 292, 534, -1) };   // a mesma mão no peito, mais baixa (cabeça baixa ou quadro pequeno: ≥ 3% da barba, regra 199)
// FALA com a palma para cima (close de Paulo)
const FALA_P = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// FRIO (o pobre): as duas mãos juntas na frente do peito, esfregando (mãos postas de propósito: ora), abaixo da barba
const FRIO = t => ({ ...ikRamo(-1, 288, 520 + 5 * Math.sin(t * 14), -1), ...ikRamo(1, 312, 520 - 5 * Math.sin(t * 14), 1), ora: true });
// a câmera pelo ÂNGULO (de 098): alvo al, yaw em graus, distância D (3D) e elevação ang em graus
const cAng = (al, yaw, D, ang) => [al[0] + Math.sin(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180), al[1] + D * Math.sin(ang * Math.PI / 180), al[2] + Math.cos(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180)];
// ——— as LUZES (Deus e Cristo só como luz): sempre ATRÁS do cartão (regra 13), nunca disco (regra 28), nunca tingindo o cartão (regra 194) ———
let _borda5 = [], _coisas = [], _coisaAnt = {};
let _fechaRolo = null, _levantaF = null, _penaAnt = null, _insAnt = {};
let _luzAtras = [], _ondas = [], _luzEmVolta = null, _vela = null, _murinho = null, _chuvaReg = [], _vencedor = null, _tigela = null, _escreve = null;
// o CONTRALUZ (de 098, na cor quente 'p'): duas peças atrás dos OMBROS, o alto abaixo do topo da cabeça — "a luz em volta dele"
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzAtras.push(k); }
// o PULSO REDONDO (de 098, aprovado): cresce de forma concêntrica ATRÁS DO PEITO de 0,6 a 1,2 m e se apaga, em 1,5 s; abaixo do topo da cabeça
function pulsos(k, t, t0s, o = 1) { const P0 = atras(poseCartao(k, 300, 540), 0.45), s = cards[k].m.scale.x;
  for (const t0 of t0s) { const a = t - t0; if (a < 0 || a > 1.5) continue; const f = a / 1.5, sz = (0.6 + 0.6 * Math.sqrt(f)) * s, op = o * Math.min(1, a / 0.15) * (1 - f * f);
    for (let i = 0; i < 2; i++) { const m = glowT('p', P0.x, P0.y, P0.z, sz, 0.8 * op, sz); if (m) { m.userData.ondaDe = k; _ondas.push(m); } } } }
// ——— ambientes (regra 111: o brilho casado nos cortes; céu azul → azul-claro, nunca cinza) ———
Object.assign(AMB, {
  roma: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.35, kc: '#fff0d8', ki: 1.12, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  romaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#e6e6f0', hg: '#5a5658', hi: 1.35, kc: '#e4e8f4', ki: 1.05, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  estrada: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  estradaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#eaeaf2', hg: '#5a6050', hi: 1.4, kc: '#e4e8f4', ki: 1.1, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  tarde: { top: '#346ccc', hor: '#94bce8', hs: '#ffe6c8', hg: '#5a6a44', hi: 1.1, kc: '#ffd6a4', ki: 0.95, luz: '#fff0dc', fog: '#c8dcea', nuv: '#fff2e0' },   // [rev 1] o fim da tarde do plano 18 (o corte para a casa de Paulo não salta > 30 de brilho)
  vale: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#9cc2ea', nuv: '#ffffff' },   // [rev 1] o penhasco: névoa AZUL no vale (perspectiva aérea: lê fundo, não cinza)
  paulo: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.6, kc: '#ffc890', ki: 1.8, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
});
// ═════════ [rev 1] as ASAS de PENA dos anjos (de 092-rico-lazaro ← 089 ← 073; regra 79): só o par de cima, aberto para os lados, atrás do cartão. Filhas do cartão ═════════
const ANJOS = ['anjo1', 'anjo2'];
const asaTx = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const raiz = [24, 120], pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff6e2' : '#fff0d0');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fffaf0');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffcf6'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: asaTx, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
function mkAsa(L) { const geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0); return new THREE.Mesh(geo, asaMat); }
const ASAS = {};
for (const k of ANJOS) { const A = []; for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * 0.14, 1.06, -0.03); pv.scale.x = s; const m = mkAsa(0.65); pv.add(m); cards[k].m.add(pv); A.push({ nome: 'cima', s, pv, m, L: 0.65 }); } ASAS[k] = A; }
function asas(k, t, { aberta = 0.5, fase = 0, vel = 5, amp = 9 } = {}) { const bate = Math.sin(t * vel + fase);
  for (const a of ASAS[k]) { const ang = (lerp(48, 30, aberta) + amp * bate) * Math.PI / 180; a.pv.rotation.z = a.s > 0 ? ang : -ang; } }
function pontasAsas(k) { const out = []; for (const a of ASAS[k]) { a.pv.updateMatrixWorld(true); for (const [x, y] of [[a.L * 0.93, -0.06 * a.L], [a.L * 0.75, 0.04 * a.L], [a.L * 0.5, 0.2 * a.L], [a.L * 0.5, -0.2 * a.L]]) out.push(a.pv.localToWorld(V3(x, y, 0))); } return out; }
// [rev 3] a ponta que desce é CREME somado ao céu (azul-claro), nunca ouro meio-transparente (cinza).
// [rev 3] a borda SOMA luz (emissão e > alfa a): onde o creme cruza o azul do céu a mistura fica CLARA (lum ≥ 230, brilho), nunca neutra-cinza; fora dela, azul-claro.
// [rev 2] a COLUNA de luz como LUZ de verdade: UMA camada só (a de dentro fica escondida: nada de degrau entre camadas), composta POR CIMA do fundo (alfa pré-multiplicado),
//   o miolo DOURADO quase opaco e a borda indo para CREME-CLARO antes de abrir para o céu: o caminho ouro → creme → azul-claro nunca passa por marrom nem cinza (ouro + azul pela metade
//   é cinza; creme + azul é azul-claro, lê brilho). Ela DESCE do alto devagar (uniform desce, ponta macia de 0,6 m) e a poça só pousa DEPOIS (plano 18)
for (const mm of CIL_H.G.children) { const M = mm.material; M.blending = THREE.CustomBlending; M.blendEquation = THREE.AddEquation; M.blendSrc = THREE.OneFactor; M.blendDst = THREE.OneMinusSrcAlphaFactor; M.side = THREE.FrontSide;
  // [rev 4] NÚCLEO ouro opaco (alfa 0,9: o centro creme-ouro `cor`, a orla ouro `corB`) de borda CURTA (4% do raio) + um VÉU de luz fraco (creme × 0,2, somado) fora dele:
  //   o céu só clareia (azul-claro, nunca branco: a borda nunca passa da lum do eixo) e a orla nunca é ouro meio-transparente (cinza). A PONTA que desce é uma OGIVA dourada:
  //   o raio do núcleo encolhe para ZERO ao longo de 2,2 m (ponta fina, sem painel de fundo reto) e o véu some junto; o ouro NÃO fica meio-transparente na ponta (ouro + azul pela metade = cinza)
  M.uniforms.corB = { value: new THREE.Color('#f2c060') }; M.uniforms.desce = { value: -99 };
  M.fragmentShader = `uniform vec3 cor; uniform vec3 corB; uniform float op; uniform float h2; uniform float desce; varying vec3 vN; varying vec3 vV; varying float vY;
    void main(){ float d = abs(dot(normalize(vN), normalize(vV))), s = sqrt(max(0., 1. - d * d));
      float tp = smoothstep(desce, desce + 2.2, vY), pe = smoothstep(-h2, -h2 + 0.4, vY), rr = 0.66 * sqrt(tp);
      float k = clamp(rr / 0.3, 0.05, 1.), m = 1. - smoothstep(rr - 0.03 * k, rr + 0.01 * k, s), a = clamp(op * 0.9 * m * pe, 0., 1.);   // (a borda encolhe junto com o raio: a ponta fina nunca fica meio-transparente)
      vec3 c = mix(pow(cor, vec3(0.4545)), pow(corB, vec3(0.4545)), max(smoothstep(0.2, rr, s), 1. - tp));
      float g = op * 0.2 * (1. - smoothstep(rr, 1., s)) * (1. - m) * tp * pe;
      gl_FragColor = vec4(c * a + vec3(1.0, 0.93, 0.76) * g, a); }`; M.needsUpdate = true; }
const CIL_H_COR = ['#ffd98a', '#ffd98a'];   // [rev 4] o centro creme-ouro (lum 220); a orla ouro fica em corB   // (o shader devolve a cor em sRGB: a uniform é linear)
CIL_H.G.scale.set(0.75, 1, 0.75); CIL_H.r = 0.8 * 0.75; CIL_H.G.children[1].visible = false;   // mais larga que os ombros (regra 128), uma camada só
CIL_H.G.children[0].material.uniforms.cor.value.set(CIL_H_COR[0]); CIL_H.G.children[1].material.uniforms.cor.value.set(CIL_H_COR[1]);

// [rev 6 · regra 190] a LUZ QUE DESCE sobre o fiel = o FEIXE da cura de 105-centuriao / 110-mulher-cananeia (aprovados, luzCura): as MESMAS peças alongadas do pool 'p'
//   (4 de 1,05 × 3,2 a 0,28 e a do meio de 0,5 × 4,4 a 0,3), somadas, ATRÁS do desenho, subindo do peito para fora do quadro. Adaptado SÓ: o ponto (o peito do fiel, de pé)
//   e o tempo — o feixe inteiro DESCE de fora do quadro (dz: 4,5 m → 0), e a ponta que chega é a ponta REDONDA e difusa das próprias peças. A coluna-malha CIL_H não é mais usada.
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 0.72;   // (a largura × 1,5: no plano aberto o feixe fica mais largo que os ombros, regra 128; a força 0,72: o núcleo somado ao céu azul em lum ~225–235, sem estourar)
function feixeDesce(k, o, kd) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * FEIXE_LARG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 };   // a ponta à vista: ~1 m abaixo do centro da peça mais baixa (o alfa do degradê já é ~1/3 ali)
}
// ═════════ [118] posições e ajudantes próprios (só adereços e câmera: nenhum recurso novo de desenho de personagem, regra 191) ═════════
// o POVO de Paulo na ESTRADA (o lugar deles, longe de Roma)
const PV = { povo1: [MX, 0.55], povo2: [MX - 1.7, 0.55] };   // o ancião no lugar do fiel de 108 (FE: o feixe aprovado); ela a 1,7 m à ESQUERDA (no 18 só ele recebe o feixe e ela fica FORA do quadro — regra 80)
// TODO MUNDO junto na rua de Roma (plano 22): o FIEL e o MOÇO (os gentios) com o ANCIÃO do povo NO MEIO, nos lugares aprovados da galera (RG, 0,95 m entre os cartões).
//   [rev] 5 não cabem: em fileira única ficam < 25% no quadro vertical, e com duas fileiras as mãos e as cabeças de trás encostavam nas cabeças da frente em qualquer
//   altura de câmera (MÃO na cabeça / CABEÇAS DESENHADAS sem vão / ARESTA atrás do moço). Três, com o povo no meio dos gentios, é o "todo mundo" que se lê
const G5 = { fiel: RG.vizinha, povo1: RG.fiel, moco: RG.moco };
const MEIO5 = ['fiel', 'povo1', 'moco'];
const TODOS = MEIO5;
// os planos em que o FEIXE que desce (feixeDesce de 108) é a luz de Deus permitida sobre alguém (a exceção da checagem "luz sobre a cabeça" vale SÓ neles)
const FEIXE_CENAS = ['06 '];   // [128] SÓ o plano 06 ("sacrifício vivo"): o feixe sobre o fiel de mãos abertas
// o BROTO do vasinho de Paulo (BROTO2 de 108): k = 0 SECO (castanho, tombado para o lado, menor) → 1 VERDE, em pé e maior ("vida saindo da morte"). Só cor, giro e escala do
//   adereço que já existe; as cores de origem guardadas uma vez (o estado é função de k: regra 198)
BROTO2.children.forEach(m => { m.userData.cor0 = m.material.color.clone(); m.userData.rz0 = m.rotation.z; m.userData.p0 = m.position.clone(); });
const BROTO_SECO = ['#7a5a36', '#8a6a40', '#8a6a40'];
// [rev 1 do revisor] o teste do estranho: seco lia COLHER DE PAU (a oval das folhas de frente na ponta) e o verde inflado (escala 2,3) lia PIRULITO/CACTO. Agora:
//   · o broto fica VIRADO para a câmera do insert (BROTO_RY: o plano das folhas e o tombo da haste de frente para ela, yaw 100° → −80°): o "V" das folhas e a haste torta se leem;
//   · SECO = a haste fina TORTA (0,75 rad) e as duas folhas MURCHAS penduradas para BAIXO dos dois lados da ponta, mais finas (escala y 0,55) — nada de oval cheia na ponta;
//   · VERDE = em pé, as folhas abertas para CIMA em V; a escala só vai de 1,0 a 1,15 (cresce um pouco): o tamanho na tela vem da câmera que se aproxima, não do objeto inflado
const BROTO_RY = (-15 - 180) * Math.PI / 180, BROTO_TORTO = 1.0;   // virado para a câmera do insert (yaw −15°)
function brotoVida(k) { k = clamp(k); BROTO2.children.forEach((m, i) => m.material.color.copy(new THREE.Color(BROTO_SECO[i] || BROTO_SECO[1])).lerp(m.userData.cor0, k));
  const T = BROTO_TORTO * (1 - k);
  BROTO2.children.forEach((m, i) => { if (!i) return; const s = Math.sign(m.userData.rz0), L = 0.035 * 0.85;
    // murcha: a folha PENDE na vertical do MUNDO (abrindo 0,3 rad para fora), presa pela ponta de cima na ponta da haste — o ângulo local desconta o tombo da haste
    const r = Math.atan2(-Math.cos(0.3), s * Math.sin(0.3)) - BROTO_TORTO, P = [L * Math.cos(r), 0.1 + L * Math.sin(r)];
    m.rotation.z = lerp(r + Math.PI * Math.round((m.userData.rz0 - r) / Math.PI), m.userData.rz0, k);   // (o elipsoide é simétrico: gira pelo caminho CURTO até abrir)
    m.position.set(lerp(P[0], m.userData.p0.x, k), lerp(P[1], m.userData.p0.y, k), m.userData.p0.z);
    m.scale.set(lerp(0.85, 1, k), lerp(0.55, 1, k), lerp(0.7, 1, k)); });
  BROTO2.rotation.set(0, BROTO_RY, T); BROTO2.scale.setScalar(lerp(1.0, 1.15, k)); BROTO2.updateMatrixWorld(true); }
// a CONCHA de "receber" (a PERGUNTA de 075, regra 85: cada mão do seu lado, palmas para cima) um pouco mais BAIXA (v 545): ≥ 3% da ponta da barba (W13), como o PEITO_B de 108
const CONCHA_B = { ...ikBaixo(-1, 125, 545), ...ikBaixo(1, 475, 545), concha: true };   // [rev] RECEBER: as palmas ABERTAS para cima dos dois lados (a família de ABRE_S, entrando por angMix como abreS): no meio do peito o cotovelo ficava para fora (regra 197) ou a mão encostava na barba (199)
let _luzTodos = null, _brotoReg = null, _recebe = null, _raioAlvo = null;
const RAIO_PLENO = 0.176;   // a altura (m, do pé do plano do RAIO) onde o degradê dele chega a 50% do máximo: (512 − 452) / 512 × 1,5
// ═════════ [123] constantes próprias ═════════
// o plano 17: a casa ESCURECE (hemi e key × (1 − ESCURO)) antes de o feixe descer: sobre a parede creme-laranja o feixe somava pouco (regra 42: ≥ 40 medido no pixel, B7)
const HALO_EXTRA = 1.0, ESCURO = 0.6, NOITE_C = new THREE.Color('#b0603a'), FEIXE_T0 = 39.6;   // o feixe desce de 39,6 a 40,6 (chega em "glória", 40,65)
// o CÉU DA NOITE das estrelas (azul-escuro → azul, a mesma família: regras 23/33; o chão escuro); o brilho médio do quadro fica a ≤ 30 da casa (regra 15, nos cortes)
Object.assign(AMB, { ceuN: { top: '#4a66c4', hor: '#c8d8f4', hs: '#d8e0f4', hg: '#3a3c50', hi: 1.7, kc: '#c0cce8', ki: 1.2, luz: '#e8ecf8', fog: '#5a6488', nuv: '#8a94c0' } });
// as estrelas do plano 10 (o mesmo céu, já aceso, noutros pontos da tela; espalhadas, sem fileira: regra 35)
const ESTR_NDC2 = [[0.7, 0.84], [-0.6, 0.74], [0.38, 0.5], [-0.78, 0.4], [0.82, 0.18], [-0.15, 0.88], [-0.4, 0.12]];
// o PENHASCO das paisagens (05 e 16): o céu de 'vale' com o horizonte AZUL-claro (o creme-azulado lia cinza no topo do quadro: regras 33/54)
AMB.valeA = { ...AMB.vale, hor: '#b4d0f0', fog: '#a4c6ec' };
// o CONTRALUZ largo dos closes de 104 (contraluz(), aprovado: duas peças alongadas do pool 'p' atrás dos ombros), com as peças MARCADAS como luz de k (luzDe): entram nas
//   checagens da luz atrás do cartão (A2/A18c/W11) e na medida do pixel (B7)
function contraluzDe(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x;
  for (const m of [glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s), glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s)]) if (m) m.userData.luzDe = k; }
const NEVOA = [150, 520];   // [123] a névoa das paisagens abertas (05, 07, 16): começa a 150 m e fecha a 520 m
// a ESTRADA do plano 07 (o céu de 'estrada' com o horizonte AZUL-claro: o creme-azulado #cfe2ec fazia a franja neutra colada ao chão no horizonte)
AMB.estradaA = { ...AMB.estrada, hor: '#b4d0f0', fog: '#b4d0f0' };
// [rev 1] câmeras e a poça do plano 17
const ESCREVE_DY = 1.1;   // o 01: a câmera 1,1 m acima do alvo (era 0,35: o rolo da frente escondia a mão com a pena)
const PROF_C = [[PH - 16, 8, 46], [PH - 13, 4.5, 41], [PH + 2, -22.5, 1.3], [PH + 2, -23.5, 1.3]];   // [rev 2] o 05: a câmera NO AR longe da face (~44 m), um pouco de lado, DESCENDO ao longo dela (y 8 → 4,5): a BORDA no alto (planalto ≤ 20%), a FACE de pedra caindo 26 m no meio, o vale lá embaixo (rio fino, árvores pequenas); ela se aproxima devagar
const COISAS_C = [[PH - 62, 22, 15], [PH - 57, 22, 15], [PH + 40, -16, 22], [PH + 45, -16, 22]];   // [rev 2] o 16: alto, SOBRE o rio (z 15), olhando ao longo dele: o rio sai pela borda de baixo e some na névoa; a parede (z 1,3) fica longe à esquerda
const GLORIA_C = [0.9, 6.3, 0.3, 5.8];   // o 17: alvo y, distância inicial, altura da câmera acima do alvo, distância final
const POCA_Y = 0.07, POCA_F = 1.3;   // a poça acima do tapete (topo 0,055) e 30% mais forte
let _pocaMede = false;
const PALMA_Q = [480, 482];   // [rev 1] a palma da pergunta (09/12): a DIREITA aberta para o lado à altura do PEITO (v < 490: regra 197), acima do tampo da mesa
const COISAS_NEVOA = [110, 195];   // [rev 2] o fim da caixa do chão (x PH+150) fica a ~210 m: some antes; começa a 110 m (a 60 o gramado do meio acinzentava ao lado do rio: franja neutra)
// [rev 2 · regra 68] as árvores do vale que a borda do quadro CORTARIA em algum momento do plano (5 amostras da câmera do plano) ficam escondidas o plano TODO (nada some/aparece no meio)
let _arvV = null;
const arvoresVale = () => _arvV || (_arvV = scene.children.filter(m => m.isMesh && Math.abs(m.position.y + 25.2) < 0.01 && Math.abs(m.position.x - PH) < 80));
function semCortadas(a, b, C, fov) { const cc = new THREE.PerspectiveCamera(fov, W / H, 0.1, 2000), corta = new Set();
  for (let i = 0; i <= 4; i++) { const k = ease(a + (b - a) * i / 4, a, b), P = V3(...C[0]).lerp(V3(...C[1]), k), L = V3(...C[2]).lerp(V3(...C[3]), k);
    cc.position.copy(P); cc.lookAt(L); cc.updateMatrixWorld(true);
    for (const m of arvoresVale()) { if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); const r = m.geometry.boundingSphere.radius * 1.15, q = m.position.clone().project(cc), d = m.position.distanceTo(P);
      if (q.z >= 1) continue; const ry = r / (d * Math.tan(fov * Math.PI / 360)), rx = ry * H / W;
      const dentro = Math.abs(q.x) < 1 + rx && Math.abs(q.y) < 1 + ry, inteira = Math.abs(q.x) < 1 - rx && Math.abs(q.y) < 1 - ry; if (dentro && !inteira) corta.add(m); } }
  for (const m of corta) m.visible = false; }
let _rochV = null;   // [rev 2] o rochedo do penhasco e o chão do planalto (escondidos só no 16)
const rochedoV = () => _rochV || (_rochV = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - PH) < 0.01 && Math.abs(m.position.z - (1.3 - 50)) < 0.05 && (Math.abs(m.position.y + 14.02) < 0.01 || Math.abs(m.position.y + 0.05) < 0.01)));
const ESCREVE_Y = 0.2;   // [rev 2 · regra 149] a mão que escreve um pouco ACIMA da folha (na tela ela fica por cima do rolo da frente; a 0,05 o rolo a escondia)
const POCA_DX = 0.12, POCA_SX = 0.7;   // [rev 2] a poça do 17: 0,12 m para a esquerda e meia-largura 0,53 m (era 0,86: chegava ao pé da escrivaninha, a 0,66 m)
const PROF_FOV = 52;   // [rev 2] o 05 com lente mais fechada: a face domina, menos chão morto embaixo
const COISAS_NEVOA_COR = '#c4d49c';   // [rev 2] a névoa do 16 verde-clara quente (campos ao longe): a azul, misturada ao bege do campo, passava por CINZA ao lado do rio (franja neutra)

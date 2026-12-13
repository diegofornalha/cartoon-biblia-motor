// lib/toon2.js — o desenho dos personagens (cartões 2D). Uma só versão com todas as opções p.* das cópias 078–084:
//   base 081/084 + p.sentadoDesce (080) + rostos gritaChoque/falaSerio/maravilha/assombro (083) + p.faL/p.faR, falaSerenoN, p.tabua/p.tabuaCinto, p.avental, p.veste, p.cajadoTopo (078/079/082), p.maoDeitada (082 revisão).
// 066-corintios11: cópia de 062-joao16/toon2.js (versão de 12/12 02:03) + [066] p.calice/p.caliceK/p.caliceFrente (de 032-ultima-ceia, vinho ESCURO), p.paoK (pão maior),
//   p.bracoFrente 'd'|'e' (o braço e o pão da mão desenhados POR CIMA do rosto: comer, beber), p.bochecha 0..1 (bochechas cheias), p.concha aceita 'e'|'d' (uma mão só), p.paoFrente (o pão por cima da barba), p.paoNaMao (a metade centrada na mão).
// 062-joao16 (refeito): cópia INTEIRA de 064-rute/toon2.js (superconjunto do antigo: 058-visao-jope + falaAlegre/falaD de 060). [062 revisão] + p.concha (mãos em concha, palmas para cima: receber). Novidades herdadas: 'ternura' (olhar para baixo, regra 39), p.cabeca, p.obede (bebê ≤ 0,6 no colo), p.pontaManto, foice/feixe/espigas.
// [064 · Rute] parte do toon2.js de 063-elias-baal + 'ternura', p.cabeca, p.obede (bebê 0,6 no colo), p.foice, p.feixe, p.espigaMao, p.cestaEspigas; [revisão v65] 'ternura' com pupilas para baixo e centradas, p.pontaManto.
// Personagens 2D próprios (cabeça de feijão, membros de palito, contorno ameixa), desenhados em Canvas2D.
// Espaço de desenho 600 x 1000, sola dos pés em y = 975 (mesma convenção do toon.ts da skill cartoon-3d-short).
export const INK = '#241726';
// Sombra de contato pintada no próprio desenho: só fora da cena 3D (cartão final). Na cena, a sombra é projetada de verdade (main.js).
export const SOMBRA = { pintada: true };
const rad = d => d * Math.PI / 180;

function superEll(cx, cy, rx, ry, nTop = 2.0, nBot = 2.4, k = 64) {
  const pts = [];
  for (let i = 0; i < k; i++) {
    const a = i / k * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = s < 0 ? nTop : nBot;
    // queixo um pouco mais estreito
    const taper = s > 0 ? 1 - 0.10 * s * s : 1;
    pts.push([cx + rx * taper * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cy + ry * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]);
  }
  return pts;
}
function path(g, pts) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }
function fillInk(g, pts, fill, w = 12) { path(g, pts); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); } }
function ell(g, cx, cy, rx, ry, fill, w = 12, rot = 0) { g.beginPath(); g.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); } }
function limb(g, pts, color, w) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  g.strokeStyle = INK; g.lineWidth = w + 20; g.stroke();
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  g.strokeStyle = color; g.lineWidth = w; g.stroke();
}
function stroke(g, pts, w, c = INK) { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
function arc(g, cx, cy, rx, ry, a0, a1, w, c = INK) { const p = []; for (let i = 0; i <= 20; i++) { const a = rad(a0 + (a1 - a0) * i / 20); p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } stroke(g, p, w, c); }
function shadeGrad(g, x0, y0, x1, y1, a, b) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, a); gr.addColorStop(0.55, a); gr.addColorStop(1, b); return gr; }
const mix = (a, b, t) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const ch = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, '0'); return `#${ch(16)}${ch(8)}${ch(0)}`; };
const dk = (c, k) => mix(c, '#2a2350', k);

// um braço: ombro → cotovelo → mão; ang = ângulo a partir da vertical para baixo (rad, + = para fora), bend = dobra do cotovelo
function arm(g, sx, sy, side, ang, bend, color, skin, L = 120, fa = 1) {   // [078] fa: o antebraço encurtado (vindo para a frente, em direção a quem vê)
  const a1 = ang * side, ex = sx + Math.sin(a1) * L, ey = sy + Math.cos(a1) * L;
  const a2 = a1 + bend * side, hx = ex + Math.sin(a2) * L * fa, hy = ey + Math.cos(a2) * L * fa;
  limb(g, [[sx, sy], [ex, ey], [hx, hy]], color, 30);
  ell(g, hx, hy, 19, 19, skin, 9);
  return [hx, hy];
}

// [073] + p.ergue 0..1 (olhar para cima erguendo o rosto: os traços sobem na cabeça, pupilas no centro), 'serenoN', 'perplexo', p.semOrelhas
// [073] + falaChoque (olhos de choque fixos, boca falaN: "ai de mim")
// [027] expressões combinadas: olhos e sobrancelhas de uma, boca de fala (sem as sobrancelhas sumirem a cada sílaba)
const FALA = { falaTriste: 'sad', falaFocus: 'focus', falaConfuso: 'confuso', falaAngustia: 'angustia', falaSereno: 'semi',
  falaCalmo: 'calmo', falaSurpreso: 'surprised', falaFeliz: 'alegre',   // [031/034] trazidos da 034-emaus
  falaMedo: 'medo', falaChoque: 'choque', falaSerenoN: 'serenoN', falaChora: 'chora', falaFirme: 'firme', falaCorajoso: 'corajoso' };   // [049] falaCorajoso   // [042] falaFirme   // [035] falaMedo: olhos de medo fixos, só a boca anima (negar com medo); falaChora: olhos fechados de choro fixos   // [033] falaSereno: olhos semiabertos fixos, só a boca anima   // [033] falaAngustia
const FALA_N = new Set(['falaChoque', 'falaFirme', 'falaMedo', 'falaFocus', 'falaTriste', 'falaAngustia', 'falaChora']);
// [052] expressões de olhos abertos que aceitam o "olhar para o alto" forte (cima ≥ 0,9) e o tipo de sobrancelha de cada uma
const OLHO_CIMA = { neutral: 'neutro', focus: 'neutro', surprised: 'neutro', choque: 'neutro', confuso: 'neutro', talk: 'neutro', calmo: 'neutro',
  alegre: 'alegre', corajoso: 'alegre', sad: 'triste', medo: 'triste', angustia: 'triste', firme: 'firme', chama: 'firme' };
// [077 revisão · regra 107] SACO DE PANO cru (fosco, sem brilho de verniz): silhueta torta e caída para um lado, a boca FRANZIDA com cordão e duas orelhas de pano,
//   dobras irregulares na diagonal. k = quão cheio (1 bojudo … 0 pano murcho). modo: 'apoiado' (pousado: a base achata e espalha), 'pendurado' (preso pela boca na mão;
//   vazio = pano chato e mole em dobras largas, a BOCA ABERTA), 'abraco' (contra o peito). (x, y) = o meio da boca (em cima); s = escala. Moedas lisas na boca só com k ≥ 0,5.
export function desenhaSaco(g, x, y, s, k, modo = 'apoiado') {
  k = Math.max(0, Math.min(1, k)); const pend = modo === 'pendurado', apo = modo === 'apoiado', vazio = 1 - k;
  const H = (pend ? 250 + 40 * vazio : apo ? 215 : 210 + 10 * vazio) * s, pano = '#e6d2a6', sombra = '#cdb486';
  const lado = apo ? 1 : pend ? -1 : 1;   // para que lado o pano cai
  const hw = f => { const cheio = f < 0.13 ? 24 : 24 + 96 * Math.pow(Math.sin(Math.PI * Math.min(1, (f - 0.13) / 0.92) * 0.78), 0.9) * (f > 0.9 ? 1 - (f - 0.9) * 2.2 : 1);
    const mole = 22 + 62 * Math.pow(f, 0.8) + 9 * Math.sin(f * 17);   // vazio: abre em leque até a barra
    return (cheio * k + mole * vazio) * s; };
  const desv = f => lado * (14 * k + 22 * vazio) * Math.pow(f, 1.6) * s;   // o corpo cai torto para um lado
  const N = 26, L = [], R = [];
  for (let i = 0; i <= N; i++) { const f = i / N, yy = y + 20 * s + f * (H - 20 * s), w = hw(f) * (apo && f > 0.8 ? 1 + (f - 0.8) * 0.9 : 1), d = desv(f);
    L.push([x + d - w * (lado > 0 ? 0.9 : 1.1), yy]); R.push([x + d + w * (lado > 0 ? 1.1 : 0.9), yy]); }
  // a barra de baixo: achatada se pousado; ondulada (bainha mole) se vazio
  const base = []; for (let i = 1; i < 12; i++) { const a = i / 12, bx = L[N][0] + (R[N][0] - L[N][0]) * a; base.push([bx, y + H + (apo ? 4 * s : (10 * k + 14 * vazio * Math.sin(a * 9.4)) * s * Math.sin(Math.PI * a))]); }
  const contorno = () => { g.beginPath(); g.moveTo(...L[0]); for (const q of L) g.lineTo(...q); for (const q of base) g.lineTo(...q); for (let i = N; i >= 0; i--) g.lineTo(...R[i]); g.closePath(); };
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  contorno(); g.fillStyle = pano; g.fill();
  g.save(); contorno(); g.clip();
  g.beginPath(); g.moveTo(R[0][0] - 6 * s, R[0][1]); for (let i = 0; i <= N; i++) g.lineTo(R[i][0] - (hw(i / N) * 0.38), R[i][1]); for (let i = N; i >= 0; i--) g.lineTo(R[i][0] + 30 * s, R[i][1]); g.closePath(); g.fillStyle = sombra; g.fill();   // um lado na sombra (chapado, sem degradê)
  g.strokeStyle = 'rgba(120,88,40,.75)';
  const dobras = k > 0.5 ? [[0.12, -0.2, 0.55, 0.35], [0.14, 0.25, 0.48, 0.6], [0.3, -0.55, 0.85, -0.15], [0.55, 0.15, 0.9, 0.55], [0.2, 0.05, 0.4, -0.3]]
    : [[0.08, -0.15, 0.95, -0.55], [0.1, 0.1, 0.9, 0.2], [0.12, 0.3, 0.98, 0.75], [0.3, -0.05, 0.75, -0.3], [0.45, 0.4, 0.92, 0.5]];
  for (const [f0, u0, f1, u1] of dobras) { const P = f => { const i = Math.round(f * N), cx = (L[i][0] + R[i][0]) / 2, w = (R[i][0] - L[i][0]) / 2; return [cx, w, L[i][1]]; };
    const [c0, w0, y0] = P(f0), [c1, w1, y1] = P(f1); g.lineWidth = (5 + 3 * vazio) * s; g.beginPath(); g.moveTo(c0 + u0 * w0, y0); g.quadraticCurveTo((c0 + c1) / 2 + (u0 - u1) * 18 * s, (y0 + y1) / 2, c1 + u1 * w1, y1); g.stroke(); }
  g.restore();
  contorno(); g.lineWidth = 8 * s; g.strokeStyle = INK; g.stroke();
  // a boca: franzida e amarrada (cheio) ou ABERTA e caída (vazio); duas orelhas de pano; o cordão com a ponta solta
  const by = y + 20 * s;
  if (k >= 0.35 || !pend) {
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * 8 * s, by); g.quadraticCurveTo(x + sd * 30 * s, y - 14 * s, x + sd * 40 * s, y - 2 * s); g.quadraticCurveTo(x + sd * 26 * s, y + 6 * s, x + sd * 14 * s, by + 4 * s); g.closePath(); g.fillStyle = pano; g.fill(); g.lineWidth = 7 * s; g.strokeStyle = INK; g.stroke(); }
    for (let i = -2; i <= 2; i++) stroke(g, [[x + i * 6 * s, by - 6 * s], [x + i * 5 * s, by + 12 * s]], 3 * s, 'rgba(120,88,40,.8)');   // o pano franzido
    if (k >= 0.5) for (const [dx, dy] of [[-12, -4], [6, -9], [16, -2]]) ell(g, x + dx * s, by - 4 * s + dy * s, 12 * s, 6 * s, '#f2c230', 5 * s);   // moedas lisas na boca
  } else { ell(g, x + 4 * s, by + 4 * s, 26 * s, 9 * s, '#5a3a1c', 6 * s); for (const sd of [-1, 1]) stroke(g, [[x + sd * 24 * s, by + 2 * s], [x + sd * 38 * s, by + 22 * s]], 7 * s); }   // a boca ABERTA e caída
  stroke(g, [[x - 22 * s, by + 10 * s], [x + 22 * s, by + 12 * s]], 9 * s, '#7a5428'); stroke(g, [[x + 20 * s, by + 12 * s], [x + 30 * s, by + 40 * s], [x + 24 * s, by + 58 * s]], 5 * s, '#7a5428');   // o cordão e a ponta solta
  g.restore();
}
export function face(g, cx, cy, e, blink, look = 0, cima = 0) {
  // [083] gritaChoque: clamor desesperado (regra 36): olhos de CHOQUE fixos e boca em "O" grande — nunca sorriso; falaSerio: olhos neutros abertos + boca falaN;
  //   maravilha: "o Senhor é Deus" (espanto alegre SEM festa): olhos de espanto (surprised) e boca aberta em "D" pequena, sem braços para o alto
  if (e === 'gritaChoque') return face0(g, cx, cy, 'choque', blink, look, cima, 'gritaO');
  if (e === 'falaSerio') return face0(g, cx, cy, 'serenoN', blink, look, cima, 'falaN');
  if (e === 'maravilha') return face0(g, cx, cy, 'surprised', blink, look, cima, 'falaD');
  if (e === 'assombro') return face0(g, cx, cy, 'perplexo', blink, look, cima, 'choque');   // [083 rev] assombro reverente: sobrancelhas neutras erguidas, pupilas no centro, boca em "O" (nunca sorriso)
  if (e === 'falaSerenoN') return face0(g, cx, cy, 'serenoN', blink, look, cima, 'falaNeu');   // [078] fala neutra: olhos abertos, boca aberta reta (nem sorriso, nem "o")
  // [035 revisão] fala de medo, foco, tristeza, angústia e choro: boca aberta de cantos para baixo ('falaN'), nunca o 'talk' (lia como sorriso)
  if (e === 'falaAlegre') return face0(g, cx, cy, 'alegre', blink, look, cima, 'falaD');   // [060 revisão → 061, regra 30] fala alegre: olhos do 'alegre' fixos e boca em "D" bem aberta (o 'talk' redondo lia como espanto)
  if (FALA[e]) return face0(g, cx, cy, FALA[e], blink, look, cima, FALA_N.has(e) ? 'falaN' : 'talk');
  return face0(g, cx, cy, e, blink, look, cima);
}
function face0(g, cx, cy, e, blink, look = 0, cima = 0, boca) { // [021] cima = olhos para o alto
  const ex = 40, ey = cy + 10 - cima * 14, lx = look * 8;
  if (cima >= 0.9 && !blink && OLHO_CIMA[e]) { // [052] olhar para o alto que se lê sem som: branco do olho inteiro, pupila colada no alto (o branco aparece EMBAIXO dela), sobrancelhas erguidas
    const sy = cy + 2, up = Math.min(1, (cima - 0.9) / 0.3), tipo = OLHO_CIMA[e];
    for (const s of [-1, 1]) { const x = cx + s * ex;
      ell(g, x, sy, 22, 27, '#ffffff', 6);
      g.save(); g.beginPath(); g.ellipse(x, sy, 19, 24, 0, 0, Math.PI * 2); g.clip();
      ell(g, x + look * 6, sy - 9 - 5 * up, 12, 15, INK, 0);
      if (tipo === 'alegre') ell(g, x + look * 6 + 4, sy - 16 - 5 * up, 4, 4.5, '#ffffff', 0);
      g.restore();
      if (tipo === 'triste') stroke(g, [[x - s * 14, sy - 50], [x + s * 22, sy - 34]], 9);          // pontas de dentro para cima (preocupação)
      else if (tipo === 'firme') stroke(g, [[x - 22, sy - 40], [x + 22, sy - 40]], 9);
      else arc(g, x, sy - 44, 19, 9, 200, 340, 8); }                                          // erguidas (espanto, esperança)
  } else if (blink || e === 'sleep' || e === 'sereno' || e === 'serenoSorri') {   // [032→038] serenoSorri: olhos fechados em paz, sorriso de boca fechada
    arc(g, cx - ex, ey, 18, 10, 20, 160, 9); arc(g, cx + ex, ey, 18, 10, 20, 160, 9);
  } else if (e === 'reverente') { // [050 revisão] carinho reverente: olhos fechados para baixo, sobrancelhas suaves e SIMÉTRICAS (boca fechada e reta, abaixo)
    arc(g, cx - ex, ey + 2, 18, 9, 20, 160, 9); arc(g, cx + ex, ey + 2, 18, 9, 20, 160, 9);
    arc(g, cx - ex, ey - 34, 18, 6, 200, 340, 7); arc(g, cx + ex, ey - 34, 18, 6, 200, 340, 7);
  } else if (e === 'happy') {
    arc(g, cx - ex, ey + 6, 18, 16, 200, 340, 10); arc(g, cx + ex, ey + 6, 18, 16, 200, 340, 10);
  } else if (e === 'angry' || e === 'bravo') { // [026] bravo = olhos de raiva com a boca aberta gritando
    ell(g, cx - ex + lx, ey + 2, 11, 16, INK, 0); ell(g, cx + ex + lx, ey + 2, 11, 16, INK, 0);
    stroke(g, [[cx - ex - 24, ey - 36], [cx - ex + 18, ey - 22]], 11); stroke(g, [[cx + ex - 18, ey - 22], [cx + ex + 24, ey - 36]], 11);
  } else if (e === 'grita') { // olhos apertados (> <)
    stroke(g, [[cx - ex - 18, ey - 14], [cx - ex + 14, ey], [cx - ex - 18, ey + 14]], 9); stroke(g, [[cx + ex + 18, ey - 14], [cx + ex - 14, ey], [cx + ex + 18, ey + 14]], 9);
    stroke(g, [[cx - ex - 22, ey - 34], [cx - ex + 18, ey - 26]], 9); stroke(g, [[cx + ex - 18, ey - 26], [cx + ex + 22, ey - 34]], 9);
  } else if (e === 'boceja') {
    arc(g, cx - ex, ey, 18, 10, 20, 160, 9); arc(g, cx + ex, ey, 18, 10, 20, 160, 9);
  } else if (e === 'confuso') { // uma sobrancelha erguida, a outra reta
    ell(g, cx - ex + lx, ey, 11, 18, INK, 0); ell(g, cx + ex + lx, ey, 13, 20, INK, 0);
    stroke(g, [[cx - ex - 20, ey - 28], [cx - ex + 18, ey - 26]], 8); arc(g, cx + ex, ey - 38, 20, 12, 200, 340, 8);
  } else if (e === 'surprised' || e === 'panico') {
    if (e === 'panico') { ell(g, cx - ex, ey, 24, 28, '#ffffff', 6); ell(g, cx + ex, ey, 24, 28, '#ffffff', 6); }
    ell(g, cx - ex + lx, ey, 15, 23, INK, 0); ell(g, cx + ex + lx, ey, 15, 23, INK, 0);
    arc(g, cx - ex, ey - 40, 18, 8, 200, 340, 7); arc(g, cx + ex, ey - 40, 18, 8, 200, 340, 7);
  } else if (e === 'ri') { // gargalhada: olhos fechados para cima, sobrancelhas altas
    arc(g, cx - ex, ey + 4, 20, 14, 200, 340, 10); arc(g, cx + ex, ey + 4, 20, 14, 200, 340, 10);
    arc(g, cx - ex, ey - 34, 20, 8, 200, 340, 8); arc(g, cx + ex, ey - 34, 20, 8, 200, 340, 8);
  } else if (e === 'tonto') { // olhos em espiral
    for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4.2, r = 3 + i * 0.5; p.push([cx + s * ex + Math.cos(a * s) * r, ey + Math.sin(a * s) * r]); } stroke(g, p, 6); }
  } else if (e === 'disfarca') { // olhando para cima, de lado, como quem não ouviu
    ell(g, cx - ex + 10, ey - 8, 11, 17, INK, 0); ell(g, cx + ex + 10, ey - 8, 11, 17, INK, 0);
    arc(g, cx - ex, ey - 40, 18, 8, 200, 340, 7); arc(g, cx + ex, ey - 40, 18, 8, 200, 340, 7);
  } else if (e === 'semi') { // [033] olhos semiabertos e calmos (pálpebra de cima baixa e reta), para falar em paz sem piscar
    for (const sd of [-1, 1]) { g.save(); g.beginPath(); g.rect(cx + sd * ex - 20, ey - 2, 40, 30); g.clip(); ell(g, cx + sd * ex + lx, ey + 4, 11, 16, INK, 0); g.restore(); stroke(g, [[cx + sd * ex - 18, ey - 2], [cx + sd * ex + 18, ey - 2]], 8); }
  } else if (e === 'angustia') { // [033] angústia: olhos abertos e tristes, sobrancelhas bem levantadas no meio, ruga entre elas
    ell(g, cx - ex + lx, ey + 4, 11, 15, INK, 0); ell(g, cx + ex + lx, ey + 4, 11, 15, INK, 0);
    stroke(g, [[cx - ex - 24, ey - 20], [cx - ex + 14, ey - 40]], 9); stroke(g, [[cx + ex - 14, ey - 40], [cx + ex + 24, ey - 20]], 9);
    stroke(g, [[cx - 6, ey - 44], [cx - 4, ey - 30]], 5); stroke(g, [[cx + 6, ey - 44], [cx + 4, ey - 30]], 5);
  } else if (e === 'medo' || e === 'choque') { // [035] choque = olhos de medo com boca em "O" (espanto que não parece alegria); [022] medo: olhos arregalados com sobrancelhas de preocupação (pontas de dentro para cima)
    ell(g, cx - ex, ey, 22, 26, '#ffffff', 6); ell(g, cx + ex, ey, 22, 26, '#ffffff', 6);
    ell(g, cx - ex + lx, ey + 2, 11, 15, INK, 0); ell(g, cx + ex + lx, ey + 2, 11, 15, INK, 0);
    stroke(g, [[cx - ex - 24, ey - 30], [cx - ex + 16, ey - 44]], 9); stroke(g, [[cx + ex - 16, ey - 44], [cx + ex + 24, ey - 30]], 9);
  } else if (e === 'chama') { // [025] chamando alto, com firmeza: olhos abertos, sobrancelhas retas e baixas
    ell(g, cx - ex + lx, ey + 2, 12, 19, INK, 0); ell(g, cx + ex + lx, ey + 2, 12, 19, INK, 0);
    stroke(g, [[cx - ex - 22, ey - 30], [cx - ex + 18, ey - 26]], 10); stroke(g, [[cx + ex - 18, ey - 26], [cx + ex + 22, ey - 30]], 10);
  } else if (e === 'sorrisoFalso') { // [027] olhos abertos olhando de lado, uma sobrancelha erguida (a do lado do olhar)
    const sx = (look || 1) * 12;
    ell(g, cx - ex + sx, ey + 2, 11, 17, INK, 0); ell(g, cx + ex + sx, ey + 2, 11, 17, INK, 0);
    stroke(g, [[cx - ex - 20, ey - 26], [cx - ex + 18, ey - 26]], 8); arc(g, cx + ex, ey - 38, 20, 12, 200, 340, 8);
  } else if (e === 'calmo' || e === 'sopra') { // [038] sopra = olhos calmos com os lábios em bico (soprar) // [031] sereno de olhos SEMIABERTOS (pálpebra de cima reta cobrindo metade da pupila): nunca parece sono
    for (const s of [-1, 1]) { const x = cx + s * ex + lx * 0.6;
      g.save(); g.beginPath(); g.rect(x - 30, ey - 2, 60, 40); g.clip(); ell(g, x, ey + 2, 12, 17, INK, 0); g.restore();
      arc(g, cx + s * ex, ey + 2, 19, 9, 195, 345, 8); }
    arc(g, cx - ex, ey - 34, 18, 6, 200, 340, 7); arc(g, cx + ex, ey - 34, 18, 6, 200, 340, 7);
  } else if (e === 'alegre') { // [031] alegria de olhos ABERTOS e brilhando (para alegria que fala, sem os olhos fechados do 'happy')
    ell(g, cx - ex + lx, ey, 13, 19, INK, 0); ell(g, cx + ex + lx, ey, 13, 19, INK, 0);
    ell(g, cx - ex + lx + 4, ey - 7, 4.5, 5.5, '#ffffff', 0); ell(g, cx + ex + lx + 4, ey - 7, 4.5, 5.5, '#ffffff', 0);
    arc(g, cx - ex, ey - 38, 19, 9, 200, 340, 8); arc(g, cx + ex, ey - 38, 19, 9, 200, 340, 8);
  } else if (e === 'corajoso') { // [046] coragem: olhos abertos e decididos, sobrancelhas retas um pouco erguidas (sem raiva)
    ell(g, cx - ex + lx, ey + 2, 12, 18, INK, 0); ell(g, cx + ex + lx, ey + 2, 12, 18, INK, 0);
    ell(g, cx - ex + lx + 4, ey - 5, 4, 5, '#ffffff', 0); ell(g, cx + ex + lx + 4, ey - 5, 4, 5, '#ffffff', 0);
    stroke(g, [[cx - ex - 22, ey - 34], [cx - ex + 18, ey - 32]], 9); stroke(g, [[cx + ex - 18, ey - 32], [cx + ex + 22, ey - 34]], 9);
  } else if (e === 'firme') { // [042] firme: olhos de foco e sobrancelhas baixas e retas, um pouco inclinadas para o meio
    ell(g, cx - ex + lx, ey + 4, 11, 17, INK, 0); ell(g, cx + ex + lx, ey + 4, 11, 17, INK, 0);
    stroke(g, [[cx - ex - 22, ey - 30], [cx - ex + 18, ey - 23]], 9); stroke(g, [[cx + ex - 18, ey - 23], [cx + ex + 22, ey - 30]], 9);
  } else if (e === 'chora') { // [035] choro amargo: olhos bem fechados (curva para baixo, apertada), sobrancelhas de dor com as pontas de dentro bem altas, ruga
    arc(g, cx - ex, ey + 2, 19, 9, 15, 165, 10); arc(g, cx + ex, ey + 2, 19, 9, 15, 165, 10);
    stroke(g, [[cx - ex - 24, ey - 18], [cx - ex + 16, ey - 38]], 9); stroke(g, [[cx + ex - 16, ey - 38], [cx + ex + 24, ey - 18]], 9);
    stroke(g, [[cx - 6, ey - 44], [cx - 4, ey - 30]], 5); stroke(g, [[cx + 6, ey - 44], [cx + 4, ey - 30]], 5);
  } else if (e === 'ternura') { // [064 → revisão v65, 3ª] carinho olhando PARA BAIXO (lição 047): olho branco aberto e redondo, pupila colada EMBAIXO e
    // centrada em x (lê como "olhando para o colo", sem pálpebra a meio olho, que lia como malícia); sobrancelhas suaves e SIMÉTRICAS; sorriso fechado
    for (const s of [-1, 1]) { const x = cx + s * ex; ell(g, x, ey + 2, 19, 22, '#ffffff', 6);
      g.save(); g.beginPath(); g.ellipse(x, ey + 2, 16, 19, 0, 0, Math.PI * 2); g.clip(); ell(g, x + look * 7, ey + 14, 11, 12, INK, 0); g.restore(); }
    arc(g, cx - ex, ey - 34, 17, 6, 200, 340, 7); arc(g, cx + ex, ey - 34, 17, 6, 200, 340, 7);
  } else if (e === 'abatido') { // [048→056] cansado e triste: olhos semiabertos (pálpebra reta e baixa) com sobrancelhas de tristeza
    for (const sd of [-1, 1]) { g.save(); g.beginPath(); g.rect(cx + sd * ex - 20, ey - 2, 40, 30); g.clip(); ell(g, cx + sd * ex + lx, ey + 4, 11, 16, INK, 0); g.restore(); stroke(g, [[cx + sd * ex - 18, ey - 2], [cx + sd * ex + 18, ey - 2]], 8); }
    stroke(g, [[cx - ex - 22, ey - 22], [cx - ex + 16, ey - 34]], 9); stroke(g, [[cx + ex - 16, ey - 34], [cx + ex + 22, ey - 22]], 9);
  } else if (e === 'sad') {
    ell(g, cx - ex + lx, ey + 4, 11, 16, INK, 0); ell(g, cx + ex + lx, ey + 4, 11, 16, INK, 0);
    stroke(g, [[cx - ex - 22, ey - 22], [cx - ex + 16, ey - 34]], 9); stroke(g, [[cx + ex - 16, ey - 34], [cx + ex + 22, ey - 22]], 9);
  } else {
    ell(g, cx - ex + lx, ey + (e === 'focus' ? 4 : 0), 11, 18, INK, 0); ell(g, cx + ex + lx, ey + (e === 'focus' ? 4 : 0), 11, 18, INK, 0);
    if (e === 'perplexo') { arc(g, cx - ex, ey - 40, 19, 9, 200, 340, 8); arc(g, cx + ex, ey - 40, 19, 9, 200, 340, 8); }   // [073] sem entender: sobrancelhas neutras ERGUIDAS e simétricas (nada de deboche)
    if (e === 'tired') { // pálpebras pesadas + olheiras
      stroke(g, [[cx - ex - 20, ey - 4], [cx - ex + 20, ey - 1]], 9); stroke(g, [[cx + ex - 20, ey - 1], [cx + ex + 20, ey - 4]], 9);
      arc(g, cx - ex, ey + 22, 14, 6, 20, 160, 5, '#b77f6a'); arc(g, cx + ex, ey + 22, 14, 6, 20, 160, 5, '#b77f6a');
    }
  }
  // nariz
  arc(g, cx + 4, cy + 40, 12, 9, -60, 110, 8);
  const my = cy + 78;
  if (boca) e = boca;
  if (e === 'falaD') { // [060 revisão] boca em "D": borda de cima reta, fundo bem redondo, língua rosada
    g.beginPath(); g.moveTo(cx - 30, my - 8); g.lineTo(cx + 30, my - 8); g.quadraticCurveTo(cx + 32, my + 50, cx, my + 52); g.quadraticCurveTo(cx - 32, my + 50, cx - 30, my - 8); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.save(); g.clip(); ell(g, cx, my + 40, 20, 13, '#e86e78', 0); g.restore(); return; }
  if (e === 'gritaO') { g.beginPath(); g.ellipse(cx, my + 14, 24, 32, 0, 0, Math.PI * 2); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); return; }   // [083, de 063] boca em "O" de grito, alta
  if (e === 'sorrisoFalso') { stroke(g, [[cx - 24, my - 2], [cx + 2, my + 4], [cx + 22, my - 2], [cx + 32, my - 12]], 8); return; } // [027] sorriso torto de boca fechada
  if (e === 'happy') {
    g.beginPath(); g.moveTo(cx - 38, my - 6); g.quadraticCurveTo(cx, my + 50, cx + 38, my - 6); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); ell(g, cx, my + 30, 22, 14, '#e86e78', 0); g.restore();
  } else if (e === 'ri') {
    g.beginPath(); g.moveTo(cx - 48, my - 10); g.quadraticCurveTo(cx, my + 80, cx + 48, my - 10); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); g.fillStyle = '#ffffff'; g.fillRect(cx - 50, my - 12, 100, 14); ell(g, cx, my + 44, 26, 14, '#e86e78', 0); g.restore();
  } else if (e === 'tonto') stroke(g, [[cx - 26, my + 4], [cx - 10, my - 6], [cx + 6, my + 6], [cx + 22, my - 4], [cx + 34, my + 4]], 8);
  else if (e === 'disfarca') ell(g, cx + 30, my + 2, 10, 11, '#5a1e28', 6);
  else if (e === 'grita' || e === 'panico') {
    g.beginPath(); g.ellipse(cx, my + 8, 40, 34, 0, 0, Math.PI * 2); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); ell(g, cx, my + 36, 26, 14, '#e86e78', 0); g.restore();
  } else if (e === 'boceja') {
    g.beginPath(); g.ellipse(cx, my + 6, 22, 30, 0, 0, Math.PI * 2); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  } else if (e === 'confuso') stroke(g, [[cx - 24, my + 2], [cx - 8, my - 6], [cx + 8, my + 4], [cx + 26, my - 6]], 8);
  else if (e === 'angustia') stroke(g, [[cx - 26, my + 12], [cx - 12, my + 2], [cx, my + 8], [cx + 12, my + 2], [cx + 26, my + 12]], 8);   // [033] boca tremida, cantos para baixo
  else if (e === 'medo') { // boca aberta com os cantos para baixo
    g.beginPath(); g.moveTo(cx - 30, my + 26); g.quadraticCurveTo(cx - 26, my - 8, cx, my - 8); g.quadraticCurveTo(cx + 26, my - 8, cx + 30, my + 26); g.quadraticCurveTo(cx, my + 14, cx - 30, my + 26); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  else if (e === 'surprised') ell(g, cx, my + 6, 14, 18, '#5a1e28', 8);
  else if (e === 'choque') ell(g, cx, my + 10, 17, 24, '#5a1e28', 8);   // [035] boca em "O", alta e estreita
  else if (e === 'falaN') { // [035 revisão] boca de fala aberta com os cantos para baixo (só abre e fecha com o fala())
    g.beginPath(); g.moveTo(cx - 24, my + 16); g.quadraticCurveTo(cx, my - 10, cx + 24, my + 16); g.quadraticCurveTo(cx, my + 26, cx - 24, my + 16); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  else if (e === 'alegre') { g.beginPath(); g.moveTo(cx - 34, my - 6); g.quadraticCurveTo(cx, my + 42, cx + 34, my - 6); g.closePath(); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.save(); g.clip(); ell(g, cx, my + 26, 20, 12, '#e86e78', 0); g.restore(); }   // [031]
  else if (e === 'chora') { // [035] boca do choro: aberta, larga e trêmula, com os cantos bem para baixo
    g.beginPath(); g.moveTo(cx - 34, my + 22); g.quadraticCurveTo(cx - 20, my - 6, cx, my - 4); g.quadraticCurveTo(cx + 20, my - 6, cx + 34, my + 22);
    g.quadraticCurveTo(cx + 16, my + 12, cx, my + 16); g.quadraticCurveTo(cx - 16, my + 12, cx - 34, my + 22); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  else if (e === 'chama') { g.beginPath(); g.ellipse(cx, my + 8, 30, 30, 0, 0, Math.PI * 2); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); ell(g, cx, my + 32, 20, 11, '#e86e78', 0); g.restore(); }
  else if (e === 'serenoSorri' || e === 'ternura') arc(g, cx, my - 8, 24, 13, 25, 155, 8);   // [064] ternura: o mesmo sorriso de boca fechada   // [032→038]
  else if (e === 'sopra') { ell(g, cx + 4, my, 13, 11, '#e89a8a', 7); ell(g, cx + 4, my, 5, 4, '#5a1e28', 0); }   // [038] lábios em bico, soprando
  else if (e === 'talk') ell(g, cx, my - 2, 20, 13, '#5a1e28', 8);
  else if (e === 'falaNeu') { g.beginPath(); g.roundRect(cx - 21, my - 9, 42, 15, 7); g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  else if (e === 'sad' || e === 'abatido') arc(g, cx, my + 14, 24, 14, 200, 340, 8);   // [056] abatido (de 048)
  else if (e === 'sleep') ell(g, cx, my + 2, 9, 8, '#5a1e28', 6);
  else if (e === 'bravo') { g.beginPath(); g.moveTo(cx - 34, my + 4); g.quadraticCurveTo(cx, my - 18, cx + 34, my + 4); g.quadraticCurveTo(cx + 30, my + 40, cx, my + 42); g.quadraticCurveTo(cx - 30, my + 40, cx - 34, my + 4); g.closePath();
    g.fillStyle = '#5a1e28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.save(); g.clip(); g.fillStyle = '#ffffff'; g.fillRect(cx - 40, my - 20, 80, 16); g.restore(); }
  else if (e === 'angry') arc(g, cx, my + 16, 26, 16, 200, 340, 9);
  else if (e === 'tired') stroke(g, [[cx - 24, my + 4], [cx - 8, my - 2], [cx + 8, my + 4], [cx + 24, my - 1]], 8);
  else if (e === 'focus') stroke(g, [[cx - 18, my], [cx + 18, my]], 8);
  else if (e === 'reverente') stroke(g, [[cx - 14, my - 4], [cx + 14, my - 4]], 7);
  else if (e === 'serenoN' || e === 'perplexo') stroke(g, [[cx - 16, my - 2], [cx + 16, my - 2]], 7);   // [073] boca fechada e reta (sereno neutro de olhos abertos; perplexo)   // [050 revisão] boca fechada, sem bico, sem sorriso torto
  else if (e === 'firme') stroke(g, [[cx - 22, my + 4], [cx, my], [cx + 22, my + 4]], 8);   // [042]
  else if (e === 'corajoso') arc(g, cx, my - 10, 20, 10, 25, 155, 8);   // [046→049] coragem: sorriso pequeno e firme
  else arc(g, cx, my - 14, 26, 18, 30, 150, 8);
}


// Personagem de túnica (cabeça de feijão, contorno ameixa), no traço do motor cartoon-3d.
// D = { pele, manto, barra, faixa, cabelo, estilo: 'longo'|'curto'|'careca', barba, capuz, forro }
// p = { e, blink, look, armL, armR, bendL, bendR, walk, bob, lean, lanterna, cajado, brilho, jarroAgua, derrama, aguaY, fase, pedraMao, orelha, manchas, bau, bracoNu, aceno }
// D.capa = cor da capa (general)
// [025] e: 'chama'; p.faixas (enrolado em ataduras de linho: túnica, braços e pés), p.faixaSolta [[u,v],[u,v]], p.choro 0..1 + p.choroFase, p.cobertor (cor ou true)
// [016] figura de luz (D.luz ou p.luz): a mesma silhueta do drawRobed, branco-dourado luminoso, contorno dourado claro,
// auréola escura fina (contraste contra o fogo) e halo claro em volta; SEM rosto.
let _luzCv = null, _luzCv2 = null;
function drawLuz(g, p, D) {
  if (!_luzCv) { _luzCv = document.createElement('canvas'); _luzCv.width = 600; _luzCv.height = 1000; }
  const o = _luzCv.getContext('2d', { willReadFrequently: true }); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 600, 1000);
  drawRobed(o, { ...p, luz: false, semRosto: true, semSombra: true, e: 'neutral' }, { pele: '#ffffff', manto: '#ffffff', estilo: 'careca' });
  const im = o.getImageData(0, 0, 600, 1000), d = im.data;
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const L = (d[i] + d[i + 1] + d[i + 2]) / 765, y = (i / 4 / 600) | 0, k = y / 1000;
    if (L < 0.45) { d[i] = 255; d[i + 1] = 196; d[i + 2] = 60; }                       // contorno: dourado claro
    else { d[i] = 255; d[i + 1] = Math.round(252 - 26 * k - (1 - L) * 40); d[i + 2] = Math.round(236 - 90 * k - (1 - L) * 80); } }   // corpo: branco em cima, dourado embaixo
  o.putImageData(im, 0, 0);
  if (p.luzHalo === false || D.luzHalo === false) { // [052] sem halo no cartão (o degradê semitransparente apagava o cartão vizinho, lições 044/046): contorno OPACO dourado-escuro; o brilho fica num glow 3D separado
    if (!_luzCv2) { _luzCv2 = document.createElement('canvas'); _luzCv2.width = 600; _luzCv2.height = 1000; }
    const o2 = _luzCv2.getContext('2d'); o2.globalCompositeOperation = 'source-over'; o2.clearRect(0, 0, 600, 1000); o2.drawImage(_luzCv, 0, 0);
    o2.globalCompositeOperation = 'source-in'; o2.fillStyle = D.luzContorno || '#b8862a'; o2.fillRect(0, 0, 600, 1000); o2.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, 600, 1000);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.drawImage(_luzCv2, Math.cos(a) * 7, Math.sin(a) * 7); }
    g.drawImage(_luzCv, 0, 0); return;
  }
  g.clearRect(0, 0, 600, 1000); g.save();
  g.shadowColor = 'rgba(255,244,200,1)'; g.shadowBlur = 70; g.drawImage(_luzCv, 0, 0); g.drawImage(_luzCv, 0, 0);   // halo claro largo
  g.shadowColor = 'rgba(110,30,10,.75)'; g.shadowBlur = 16; g.drawImage(_luzCv, 0, 0);                          // auréola escura fina
  g.shadowBlur = 0; g.drawImage(_luzCv, 0, 0);
  g.restore();
}
// [019] o bebê enrolado em panos, deitado (cabeça à esquerda); (x, y) = centro da manta. Exportado para a manjedoura.
export function bebe(g, x, y, acordado) {
  ell(g, x + 10, y + 10, 110, 60, '#f2ead8', 10, -0.12);
  stroke(g, [[x - 50, y], [x + 50, y + 50]], 6, '#cfc2a0'); stroke(g, [[x - 10, y - 28], [x + 90, y + 26]], 6, '#cfc2a0');
  const bx = x - 82, by = y - 34;
  ell(g, bx, by, 56, 52, '#e8bd94', 10);
  g.fillStyle = '#5a3a24'; g.beginPath(); g.ellipse(bx - 6, by - 38, 30, 12, -0.3, 0, 7); g.fill();
  if (acordado) { ell(g, bx - 18, by + 2, 6, 9, INK, 0); ell(g, bx + 18, by + 2, 6, 9, INK, 0); arc(g, bx, by + 18, 12, 8, 20, 160, 5); }
  else { arc(g, bx - 18, by + 2, 11, 7, 20, 160, 6); arc(g, bx + 18, by + 2, 11, 7, 20, 160, 6); arc(g, bx, by + 22, 9, 5, 20, 160, 5); }
  g.fillStyle = 'rgba(230,110,120,.5)'; g.beginPath(); g.ellipse(bx - 32, by + 18, 9, 6, 0, 0, 7); g.ellipse(bx + 32, by + 18, 9, 6, 0, 0, 7); g.fill();
}
// [078] geometria da TABUINHA no cartão a partir da palma esquerda (hl): a palma fica sob a borda de baixo, a 50 unidades da borda esquerda
export const TAB_W = 176, TAB_H = 124, TAB_LIN = 3, TAB_MAO = [30, 32], TAB_CINTO = [336, 666];   // TAB_CINTO: o meio da borda DIREITA da tabuinha pendurada na faixa (onde a mão a pega)   // TAB_MAO: a mão que escreve fica 30 à direita e 32 abaixo da ponta do estilete
export function tabuaGeo(hx, hy) { const x0 = hx - 50, y0 = hy - 8 - TAB_H; return { x0, y0, w: TAB_W, h: TAB_H, cx: x0 + TAB_W / 2, cy: y0 + TAB_H / 2, xa: x0 + 36, xb: x0 + TAB_W - 36 }; }
export function tabuaGeoD(hx, hy) { const x0 = hx - (TAB_W - 50), y0 = hy - 8 - TAB_H; return { x0, y0, w: TAB_W, h: TAB_H, cx: x0 + TAB_W / 2, cy: y0 + TAB_H / 2, xa: x0 + 36, xb: x0 + TAB_W - 36 }; }
const onda = (s, r) => 7 * Math.sin(s * 0.21 + r * 1.7) * (0.65 + 0.35 * Math.sin(s * 0.06 + r));
// ponta do estilete para o progresso k (0..1): as 3 linhas onduladas, uma depois da outra
export function tabuaPonta(hx, hy, k) { const G = tabuaGeo(hx, hy), L = G.xb - G.xa, kk = Math.min(0.99999, Math.max(0, k)) * TAB_LIN, r = Math.floor(kk), s2 = (kk - r) * L; return [G.xa + s2, G.y0 + 34 + r * 28 + onda(s2, r)]; }
export function drawRobed(g, p, D) {
  if (D.luz || p.luz) return drawLuz(g, p, D);
  const skin = D.pele, robe = D.manto, hair = D.cabelo || '#3a2a20';
  g.clearRect(0, 0, 600, 1000);
  g.save();
  if (!p.semSombra) { g.fillStyle = 'rgba(30,20,40,.32)'; g.beginPath(); g.ellipse(300, 975, 150, 18, 0, 0, Math.PI * 2); g.fill(); }
  // [017] brilho: raio 380, para o degradê acabar dentro do cartão (antes, a borda do cartão aparecia como um retângulo claro)
  if (p.brilho) { const gr = g.createRadialGradient(300, 520, 60, 300, 520, 380); gr.addColorStop(0, `rgba(255,230,160,${.5 * p.brilho})`); gr.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, 600, 1000); }
  const bob = (p.bob || 0) * 1000, lean = rad(p.lean || 0);
  g.translate(300, 975); g.rotate(lean); g.translate(-300, -975 + bob);
  const w = p.walk || 0, st = Math.sin(w) * 26, sw = Math.sin(w) * 10;
  // p.sentado: canelas e pés no chão, o resto do corpo desce 150 e a túnica termina no colo (joelhos)
  // [019] p.ajoelhado: túnica dobrada no chão (oval), joelhos à frente, corpo 330 mais baixo, túnica curta
  // [017] p.ajoelhado refeito: tronco ereto, corpo só 210 mais baixo (~25%), túnica reta até o chão com base estreita,
  // dois joelhos pequenos marcando a barra, sem pés na frente; atrás da barra aparece a sola de um pé
  // [033] p.chao: sentado no chão de pernas cruzadas (a túnica faz uma roda larga no chão, os dois joelhos dos lados, corpo 330 mais baixo)
  // [036→044] p.ajoelhado aceita 0..1 (descida contínua; pés escondidos sob a barra, joelhos opacos a partir de 0,5)
  // [044] p.sentado aceita 0..1: levantar/sentar contínuo (o corpo desce 150·k, a barra sobe até o colo, as canelas aparecem)
  const aj = p.ajoelhado === true ? 1 : Math.max(0, Math.min(1, +p.ajoelhado || 0));
  const sd = aj > 0 ? 0 : (p.sentado === true ? 1 : Math.max(0, Math.min(1, +p.sentado || 0)));
  const SDV = p.sentadoDesce || 150;   // [080 ← 069 rev] assento baixo: o corpo desce SDV·sd (padrão 150; um toco baixo ≈ 300)
  const AJ = aj > 0, CH = !!p.chao && !AJ, SD = sd > 0 && !CH, RB = AJ ? 940 + (748 - 940) * aj : CH ? 640 : SD ? 940 - (SDV + 90) * sd : 940, RW = AJ ? -6 * aj : CH ? 40 : SD ? 30 * sd : 0;
  if (SD) { const y0 = 946 - (SDV > 200 ? 70 : 116) * Math.min(1, sd * 1.4); limb(g, [[250, y0], [248, 946]], dk(robe, .25), 58); limb(g, [[350, y0], [352, 946]], dk(robe, .25), 58); }
  if (CH) { ell(g, 300, 938, 190, 46, dk(robe, .3), 11); ell(g, 300, 930, 150, 30, dk(robe, .18), 0); }
  else if (aj >= 0.5) { /* [038 revisão] de joelhos: os pés ficam escondidos sob a barra */
    if (p.solas) { // [070 revisão] as SOLAS dos pés aparecem atrás da barra, dos dois lados (de joelhos não lê como "baixinho"): sola clara, calcanhar e dedinhos
      const k = Math.min(1, (aj - 0.5) * 2);
      for (const [x, s] of [[150, -1], [450, 1]]) { g.save(); g.translate(x, 952 - 6 * k); g.rotate(s * 0.35);
        g.beginPath(); g.ellipse(0, 0, 30, 40 * k + 4, 0, 0, 7); g.fillStyle = '#5a3a28'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
        g.beginPath(); g.ellipse(0, 2, 20, 30 * k + 2, 0, 0, 7); g.fillStyle = mix(skin, '#ffe8d0', .35); g.fill();
        for (let i = 0; i < 4; i++) ell(g, -14 + i * 9, -30 * k - 4, 5, 5, mix(skin, '#ffe8d0', .35), 3);
        g.restore(); } } }
  else if (p.pesDescalcos) { // [050] pés descalços (cor de pele, dedinhos), maiores para ler no close; p.pesMolhados 0..1 = brilho de água; p.pesPerfume 0..1 = brilho dourado do perfume
    for (const [x, sdp] of [[255 + st, -1], [345 - st, 1]]) {
      g.beginPath(); g.ellipse(x + sdp * 6, 956, 42, 20, 0, 0, 7); g.fillStyle = skin; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
      for (let k = 0; k < 5; k++) ell(g, x + sdp * 6 + (k - 2) * 14, 966 - Math.abs(k - 2) * 2, 7, 6, skin, 4);   // dedinhos na frente
      if (p.pesMolhados > 0) { g.save(); g.globalAlpha = Math.min(1, p.pesMolhados); g.fillStyle = 'rgba(150,215,250,.55)'; g.beginPath(); g.ellipse(x + sdp * 4, 952, 30, 11, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x - 10, 947, 9, 3.5, -0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 12, 958, 5, 2.5, 0, 0, 7); g.fill(); g.restore(); }
      if (p.pesPerfume > 0) { g.save(); g.globalAlpha = Math.min(1, p.pesPerfume); g.fillStyle = 'rgba(250,200,90,.6)'; g.beginPath(); g.ellipse(x + sdp * 2, 950, 34, 13, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,248,210,.95)'; g.beginPath(); g.ellipse(x + 6, 944, 8, 3.5, 0.2, 0, 7); g.fill(); g.restore(); } } }
  else { const pe = p.faixas ? '#efe8d8' : '#5a3a28'; ell(g, 255 + st, 958, 34, 17, pe, 8); ell(g, 345 - st, 958, 34, 17, pe, 8);
    if (p.faixas) for (const x of [255 + st, 345 - st]) stroke(g, [[x - 8, 944], [x + 4, 972]], 4, '#bdb29a'); }
  if (SD) g.translate(0, SDV * sd);
  if (CH) g.translate(0, 330);
  if (AJ) g.translate(0, 210 * aj);
  if (D.capa) { // capa de general caindo dos ombros, atrás do corpo
    g.beginPath(); g.moveTo(205, 410); g.quadraticCurveTo(300, 392, 395, 410); g.lineTo(488 + sw, RB + 10); g.quadraticCurveTo(300, RB + 40, 112 + sw, RB + 10); g.closePath();
    g.fillStyle = shadeGrad(g, 150, 420, 450, 900, D.capa, dk(D.capa, .4)); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  }
  if (p.bracoTras === 'd') limb(g, [[386, 455], [462, 556], [360, 640]], dk(robe, .25), 30);   // [070 revisão] o braço direito dobrado para TRÁS das costas (a mão some atrás do corpo; o cotovelo aparece)
  // túnica longa
  g.beginPath(); g.moveTo(215, 405); g.quadraticCurveTo(300, 380, 385, 405); g.lineTo(445 + RW + sw, RB); g.quadraticCurveTo(300, RB + 22, 155 - RW + sw, RB); g.closePath();
  g.fillStyle = shadeGrad(g, 200, 420, 420, 900, robe, dk(robe, .35)); g.fill();
  g.save(); g.clip();
  if (D.listras) { // túnica de muitas cores: faixas inclinadas + sombra por cima
    const L = D.listras; for (let i = 0; i < 11; i++) { const y = 400 + i * 52; g.fillStyle = L[i % L.length]; g.beginPath(); g.moveTo(100, y + 16); g.lineTo(500, y - 16); g.lineTo(500, y + 36); g.lineTo(100, y + 68); g.closePath(); g.fill(); }
    g.fillStyle = shadeGrad(g, 200, 420, 420, 900, 'rgba(42,35,80,0)', 'rgba(42,35,80,.35)'); g.fillRect(100, 380, 400, 600);
  }
  if (D.saco) { // [018] roupa de saco: trama cruzada de juta e remendos
    for (let y = 390; y < 990; y += 18) stroke(g, [[100, y], [500, y + 6]], 4, dk(robe, .28));
    for (let x = 110; x < 500; x += 22) stroke(g, [[x, 380], [x - 8, 990]], 3, mix(robe, '#ffffff', .18));
    for (const [x, y] of [[220, 560], [360, 760]]) { g.fillStyle = dk(robe, .15); g.fillRect(x, y, 60, 50); g.lineWidth = 5; g.strokeStyle = dk(robe, .45); g.setLineDash([10, 8]); g.strokeRect(x, y, 60, 50); g.setLineDash([]); }
  }
  if (p.sujo > 0) { // [056] corpo "marcado": manchas cinza-arroxeadas e um remendo na túnica (sem sangue, sem ferida); p.sujo 0..1 = quantas manchas já apareceram (uma a uma, crescendo)
    const M = [[232, 520, 34, 24, 0.3], [372, 612, 30, 22, -0.4], [260, 760, 40, 26, 0.1], [352, 860, 34, 20, 0.5], [318, 470, 22, 16, -0.2], [208, 880, 26, 18, 0.2]];
    M.forEach(([x, y, rx, ry, r], i) => { const k = Math.max(0, Math.min(1, p.sujo * M.length - i)); if (k <= 0) return; g.beginPath(); g.ellipse(x, y, rx * (0.4 + 0.6 * k), ry * (0.4 + 0.6 * k), r, 0, 7); g.fillStyle = `rgba(48,36,44,${0.8 * k})`   /* [075] mais escuras: precisam se ler no manto verde */; g.fill(); });
    // [075 revisão] sem o remendo tracejado (lia como caixa de seleção): só as manchas cheias
  }
  if (D.barra) { g.fillStyle = D.barra; g.fillRect(100, RB - 56, 400, 26); if (!D.faixa) g.fillRect(287, 430, 26, RB - 480); }   // [047] com cinto, sem a listra vertical (listra + cinto formavam uma cruz)
  if (D.pelos) { // roupa de pelos de camelo: tufos mais escuros e mais claros
    for (let i = 0; i < 140; i++) { const x = 150 + ((i * 97) % 300), y = 420 + ((i * 53) % 520); g.strokeStyle = i % 3 ? dk(robe, .3) : mix(robe, '#ffffff', .25); g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 18); g.stroke(); }
  }
  if (Array.isArray(D.faixa)) { D.faixa.forEach((c, i) => { g.fillStyle = c; g.fillRect(150, 606 + i * 44 / D.faixa.length, 300, 44 / D.faixa.length + 1); }); }
  else if (D.faixa) { g.fillStyle = D.faixa; g.fillRect(150, 610, 300, 34); if (D.pelos) { g.fillStyle = '#c9a441'; g.fillRect(284, 606, 32, 42); } }
  if (D.armadura) { // couraça de escamas de bronze no tronco + saiote de tiras
    g.fillStyle = shadeGrad(g, 200, 400, 420, 700, D.armadura, dk(D.armadura, .35)); g.fillRect(100, 380, 400, 330);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) { const x = 150 + c * 32 + (r % 2) * 16, y = 420 + r * 32; arc(g, x, y, 16, 14, 10, 170, 5, dk(D.armadura, .45)); }
    g.fillStyle = dk(D.armadura, .3); g.fillRect(100, 690, 400, 30);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? D.armadura : dk(D.armadura, .15); g.fillRect(150 + i * 34, 720, 30, 120); }
    stroke(g, [[100, 690], [500, 690]], 8); stroke(g, [[100, 720], [500, 720]], 8);
  }
  if (p.faixas) { // [025] enrolado em faixas de linho: listras inclinadas alternadas, com as bordas marcadas
    for (let i = 0; i < 14; i++) { const y = 390 + i * 44, d = i % 2 ? 14 : -14;
      g.fillStyle = i % 2 ? '#f6f1e4' : '#ebe3cf'; g.beginPath(); g.moveTo(100, y + d); g.lineTo(500, y - d); g.lineTo(500, y - d + 44); g.lineTo(100, y + d + 44); g.closePath(); g.fill();
      stroke(g, [[100, y + d], [500, y - d]], 4, '#bdb29a'); }
    g.fillStyle = shadeGrad(g, 200, 420, 420, 900, 'rgba(42,35,80,0)', 'rgba(42,35,80,.22)'); g.fillRect(100, 380, 400, 600);
  }
  g.restore();
  const MOEDA = (p.prata || D.prata) ? '#e4e8f0' : '#f2c230', MOEDA2 = (p.prata || D.prata) ? '#ffffff' : '#ffd23a', MOEDA3 = (p.prata || D.prata) ? '#8a94a8' : '#b8860a'; // [027] moedas de prata
  if (p.bolsaCinto) { // [024] bolsinha de moedas pendurada na faixa da cintura (lado direito do desenho)
    const x = 392, y = 676; stroke(g, [[x - 6, 640], [x, y - 30]], 8);
    ell(g, x, y, 34, 32, '#9a6a3a', 9); stroke(g, [[x - 18, y - 26], [x + 18, y - 26]], 8);
    ell(g, x - 9, y - 36, 10, 6, MOEDA, 5); ell(g, x + 9, y - 38, 10, 6, MOEDA, 5);
  }
  if (D.alforje) { // bolsa de pastor a tiracolo
    stroke(g, [[225, 418], [410, 640]], 30); stroke(g, [[225, 418], [410, 640]], 16, '#8a5a2a');
    g.beginPath(); g.moveTo(360, 630); g.lineTo(470, 630); g.quadraticCurveTo(480, 730, 415, 740); g.quadraticCurveTo(350, 730, 360, 630); g.closePath();
    g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); stroke(g, [[362, 660], [468, 660]], 6);
  }
  g.beginPath(); g.moveTo(215, 405); g.quadraticCurveTo(300, 380, 385, 405); g.lineTo(445 + RW + sw, RB); g.quadraticCurveTo(300, RB + 22, 155 - RW + sw, RB); g.closePath();
  g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  if (p.pontaManto) { // [revisão v65] a ponta do manto puxada por outra mão: uma aba de pano sai da barra (lado esquerdo do desenho) até p.pontaManto = [u, v]
    const [tu, tv] = p.pontaManto, a0 = [160 - RW + sw, RB - 24], a1 = [236, RB + 14];
    g.beginPath(); g.moveTo(a0[0], a0[1]); g.quadraticCurveTo((a0[0] + tu) / 2 - 10, (a0[1] + tv) / 2, tu, tv); g.quadraticCurveTo((a1[0] + tu) / 2, (a1[1] + tv) / 2 + 14, a1[0], a1[1]); g.closePath();
    g.fillStyle = dk(robe, .12); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    if (D.barra) stroke(g, [[(a1[0] + tu) / 2 + 6, (a1[1] + tv) / 2 + 2], [tu + 4, tv - 6]], 10, D.barra);
  }
  if (D.pelos) { // barra em franja
    g.beginPath(); for (let k = 0; k <= 12; k++) { const x = 160 + sw + k * 23.5; g.lineTo(x, 936 + (k % 2) * 26); } g.lineTo(445 + sw, 936); g.closePath();
    g.fillStyle = dk(robe, .2); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  }
  // capuz ou cabelo comprido por trás da cabeça
  if (D.capuz) {
    g.beginPath(); g.moveTo(150, 470); g.quadraticCurveTo(108, 200, 300, 100); g.quadraticCurveTo(492, 200, 450, 470); g.quadraticCurveTo(300, 430, 150, 470); g.closePath();
    g.fillStyle = shadeGrad(g, 160, 120, 440, 460, D.capuz, dk(D.capuz, .35)); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  } else if (D.nemes) { // lenço listrado do faraó, abas até os ombros
    g.save(); g.beginPath(); g.moveTo(168, 210); g.lineTo(128, 520); g.lineTo(472, 520); g.lineTo(432, 210); g.closePath();
    g.fillStyle = D.nemes[0]; g.fill(); g.clip(); g.fillStyle = D.nemes[1]; for (let y = 220; y < 520; y += 44) g.fillRect(100, y, 400, 20); g.restore();
    g.beginPath(); g.moveTo(168, 210); g.lineTo(128, 520); g.lineTo(472, 520); g.lineTo(432, 210); g.closePath(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  } else if (D.estilo === 'longo') {
    if (p.acenoCabelo) g.translate(0, p.acenoCabelo);   // [050 revisão] curvada: o cabelo comprido desce junto com a cabeça (sem a "mancha" de cabelo parada no lugar)
    g.beginPath(); g.moveTo(150, 230); g.quadraticCurveTo(122, 440, 175, 485); g.lineTo(425, 485); g.quadraticCurveTo(478, 440, 450, 230); g.quadraticCurveTo(300, 80, 150, 230); g.closePath();
    g.fillStyle = hair; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    if (p.acenoCabelo) g.translate(0, -p.acenoCabelo);
  }
  if (p.barriga) { // [019] barriga de grávida: a túnica arredonda na frente da cintura
    g.beginPath(); g.ellipse(300, 660, 128, 108, 0, 0, Math.PI * 2); g.fillStyle = shadeGrad(g, 200, 560, 420, 770, mix(robe, '#ffffff', .12), dk(robe, .25)); g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    if (D.faixa && !Array.isArray(D.faixa)) { g.save(); g.beginPath(); g.ellipse(300, 660, 128, 108, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = D.faixa; g.fillRect(150, 556, 300, 30); g.restore(); }
  }
  if (CH) { // [033] os joelhos das pernas cruzadas, dos dois lados da roda da túnica
    for (const x of [232, 368]) { ell(g, x, 600, 74, 44, dk(robe, .12), 11); ell(g, x - 14, 588, 30, 12, mix(robe, '#ffffff', .2), 0); } }
  if (AJ && aj >= 0.5) { // [019] os dois joelhos no chão, na frente da túnica ([038] opacos junto com os pés escondidos)
    for (const x of [240, 360]) { ell(g, x, RB + 12, 62, 30, dk(robe, .18), 10); ell(g, x - 12, RB + 2, 28, 9, mix(robe, '#ffffff', .22), 0); } }
  if (p.obede) { // [064] o bebê (Obede) no colo: manta e cabeça na escala 0,6 (≤ 0,6, lição 040), deitado de lado com a cabeça à esquerda do desenho,
    // desenhado ANTES dos braços: com a pose COLO (armL/R 0.6, bendL/R -1.9) os antebraços passam por cima da manta e as mãos ficam por cima
    const x = 300 + (p.obedeX || 0), y = 548 + (p.obedeY || 0);
    const e = p.obedeEsc ?? 0.6; g.save(); g.translate(x, y); g.scale(e, e); bebe(g, 0, 0, p.bebeAcordado); g.restore();   // p.obedeEsc só para o teste da AUDIT (> 0,6 PRECISA falhar)
  }
  if (p.tabuaCinto) { // [078] a TABUINHA pendurada na faixa (lado esquerdo do desenho), com o mesmo tamanho da tabuinha 3D/da mão (regra 43): borda direita em u = TAB_CX
    const x0 = TAB_CINTO[0] - TAB_W, y0 = TAB_CINTO[1] - TAB_H / 2;
    stroke(g, [[x0 + 40, 618], [x0 + 40, y0 + 6]], 7, '#7a5a3a'); stroke(g, [[x0 + TAB_W - 40, 618], [x0 + TAB_W - 40, y0 + 6]], 7, '#7a5a3a');   // as duas alças presas na faixa
    g.beginPath(); g.roundRect(x0, y0, TAB_W, TAB_H, 10); g.fillStyle = '#9a6030'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.roundRect(x0 + 15, y0 + 15, TAB_W - 30, TAB_H - 30, 5); g.fillStyle = '#3e2a1c'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#24160c'; g.stroke();
    stroke(g, [[x0 + 14, y0 + 4], [x0 + 70, y0 + 4]], 14); stroke(g, [[x0 + 14, y0 + 4], [x0 + 70, y0 + 4]], 7, '#e8d098');
  }
  if (p.avental > 0.02) { // [076] AVENTAL de servo (pano cru amarrado na faixa); p.avental 0..1 = comprimento: ao ser trocado pelo manto ele ENROLA para cima até a faixa (sem fade)
    const k = Math.min(1, p.avental), y0 = 640, y1 = y0 + 210 * k;
    g.beginPath(); g.moveTo(206, y0); g.lineTo(394, y0); g.lineTo(404, y1); g.quadraticCurveTo(300, y1 + 10, 196, y1); g.closePath();
    g.fillStyle = '#e0d2ae'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    if (k > 0.25) { stroke(g, [[226, y0 + 40], [234, y1 - 20]], 4, '#bca878'); stroke(g, [[374, y0 + 40], [366, y1 - 20]], 4, '#bca878'); }   // dobras do pano
    if (k < 0.98) { g.beginPath(); g.ellipse(300, y1, 106, 15, 0, 0, 7); g.fillStyle = '#cdbd92'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }   // o rolo do pano enrolado
    stroke(g, [[156, 626], [444, 626]], 18); stroke(g, [[156, 626], [444, 626]], 9, '#bca878');   // a tira amarrada
  }
  if (p.veste > 0.01) { // [076 revisão] o MANTO DE LUZ: um XALE fino branco-dourado que CAI dos ombros (sem volume, sem gomos): a faixa sobre os ombros e as duas
    //   pontas que descem pela frente, com a borda de baixo em RAIOS irregulares. p.veste 0..1 = quanto já desceu (nasce nos ombros, nunca como anel no pescoço)
    const k = Math.min(1, p.veste), yb = 420 + 200 * k;
    const ponta = s => { const xo = 300 + s * 118, xi = 300 + s * 44, P = [[300 + s * 22, 392], [300 + s * 96, 398], [xo + s * 6, 418]];
      const n = 5, raio = [26, 14, 34, 18, 28]; P.push([xo + s * 2, yb - 10]);
      for (let i = 0; i <= n; i++) { const x = lerp(xo, xi, i / n), y = yb + (i % 2 ? raio[i % 5] * k : 0); P.push([x, y]); }
      P.push([xi, 430]); return P; };
    const lerp = (a, b, q) => a + (b - a) * q;
    const forma = s => { const P = ponta(s); g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
    for (const s of [-1, 1]) { forma(s); const gr = g.createLinearGradient(0, 392, 0, yb + 30); gr.addColorStop(0, '#fffdf2'); gr.addColorStop(0.7, '#fff1c4'); gr.addColorStop(1, '#ffd870'); g.fillStyle = gr; g.fill();
      g.save(); forma(s); g.clip(); for (let i = 0; i < 3; i++) { const x = 300 + s * (62 + i * 20); g.beginPath(); g.moveTo(x, 420); g.lineTo(x + s * 4, yb + 20); g.lineWidth = 3; g.strokeStyle = 'rgba(230,170,50,.55)'; g.stroke(); } g.restore();   // vincos finos (sem volume)
      forma(s); g.lineWidth = 7; g.strokeStyle = '#c8861a'; g.lineJoin = 'round'; g.stroke(); }
    g.beginPath(); g.moveTo(222, 404); g.quadraticCurveTo(300, 384, 378, 404); g.lineTo(372, 416); g.quadraticCurveTo(300, 398, 228, 416); g.closePath(); g.fillStyle = '#fff6d8'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#c8861a'; g.stroke();   // a faixa sobre os ombros (atrás do pescoço)
    if (k > 0.6) for (const [x, y, r] of [[232, 470, 7], [370, 500, 6], [252, 560, 5]]) { const q = r * Math.min(1, (k - 0.6) / 0.3); g.beginPath(); g.moveTo(x, y - q * 1.8); g.lineTo(x + q * 0.45, y - q * 0.45); g.lineTo(x + q * 1.8, y); g.lineTo(x + q * 0.45, y + q * 0.45); g.lineTo(x, y + q * 1.8); g.lineTo(x - q * 0.45, y + q * 0.45); g.lineTo(x - q * 1.8, y); g.lineTo(x - q * 0.45, y - q * 0.45); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); }
  }
  // [077] p.sacoAbraco = k (0..1, quão cheio): saco de pano ABRAÇADO contra o peito, desenhado ANTES dos braços (os braços passam por cima: nunca "mão sem braço").
  //   Cheio: bojudo, com moedas lisas (sem marca) aparecendo na boca amarrada. Vazio (k → 0): murcho, estreito, a boca caída, sem moedas.
  if (p.sacoAbraco !== undefined) desenhaSaco(g, 300, 486, 1.0, p.sacoAbraco, 'abraco');   // [077 revisão] o MESMO pano do saco 3D da metáfora (cheio → murcho, sem moedas abaixo de 0,5)
  // braços (mangas da túnica)
  // p.jarroAgua = inclinação do jarro (0 em pé, ~1.9 derramando para a direita); braços próprios
  const JA = p.jarroAgua !== undefined && p.jarroAgua !== null, JX = 440, JY = 430;
  // [033→041→050] p.maosChao 0..1 (de 041-cornelio): o braço passa aos poucos da pose normal até as palmas no chão; p.maosChaoY = altura das palmas (padrão 772)
  const MCk = p.maosChao === true ? 1 : Math.max(0, Math.min(1, +p.maosChao || 0)), MY = p.maosChaoY ?? 772;
  const bracoMC = (sx, side, a, b, chao) => { const a1 = a * side, e = [sx + Math.sin(a1) * 120, 455 + Math.cos(a1) * 120], a2 = a1 + b * side, h = [e[0] + Math.sin(a2) * 120, e[1] + Math.cos(a2) * 120];
    const L = (P, Q) => [P[0] + (Q[0] - P[0]) * MCk, P[1] + (Q[1] - P[1]) * MCk], E = L(e, chao[0]), Hh = L(h, chao[1]);
    limb(g, [[sx, 455], E, Hh], robe, 30); if (MCk < 0.5) ell(g, Hh[0], Hh[1], 19, 19, skin, 9); return Hh; };
  const MC = MCk > 0, palmaC = (x, y, sd) => { if (MCk < 0.5) return; ell(g, x, y, 48, 19, skin, 8); for (let k = -1; k <= 2; k++) stroke(g, [[x + k * 14 - 6, y - 2], [x + k * 17 - 6, y + 13]], 4, dk(skin, .3)); ell(g, x - sd * 40, y - 8, 12, 9, skin, 6); };
  const hl = MC ? bracoMC(214, -1, p.armL ?? 0.2, p.bendL ?? 0.12, [[176, 610], [182, MY - 16]]) : JA ? (limb(g, [[214, 455], [262, 580], [JX - 30, JY + 70]], robe, 30), [JX - 30, JY + 70])
    : p.cruza ? (limb(g, [[214, 455], [204, 596], [372, 566]], robe, 30), ell(g, 372, 566, 19, 19, skin, 9), [372, 566])   // [038] braços cruzados no peito (teimosia)
    : p.decreto ? (limb(g, [[214, 455], [176, 560], [196, 648]], robe, 30), [196, 648]) : p.semBraco === 'e' ? [214, 455] : p.bracoFrente === 'e' ? (() => { const a1 = -(p.armL ?? 0.2), ex = 214 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 - (p.bendL ?? 0.12); return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; })()   // [066] braço esquerdo depois do rosto
    : arm(g, 214, 455, -1, p.armL ?? 0.2, p.bendL ?? 0.12, robe, skin, 120, p.faL ?? 1);
  if (p.bracoNu && !JA) { // manga/braçadeira puxada: antebraço esquerdo à mostra, com manchas claras (p.bracoNu 0..1 = manchas)
    const a1 = -(p.armL ?? 0.2), ex = 214 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120;
    limb(g, [[ex, ey], hl], skin, 26);
    ell(g, ex, ey, 26, 22, dk(robe, .15), 8);
    const n = 4; g.save(); g.globalAlpha = Math.min(1, p.bracoNu);
    for (let i = 0; i < n; i++) { const k = 0.22 + i * 0.19, x = ex + (hl[0] - ex) * k + (i % 2 ? 5 : -5), y = ey + (hl[1] - ey) * k + (i % 2 ? -3 : 3);
      g.beginPath(); g.ellipse(x, y, 10 - i, 7, 0.4, 0, 7); g.fillStyle = '#f4e4d6'; g.fill(); g.lineWidth = 3; g.strokeStyle = mix(skin, '#8a5a50', .35); g.stroke(); }
    g.restore(); ell(g, hl[0], hl[1], 19, 19, skin, 9);
  }
  let hr;
  if (JA) { limb(g, [[386, 455], [470, 500], [JX + 10, JY - 40]], robe, 30); hr = [JX + 10, JY - 40]; }
  else if (MC) { hr = bracoMC(386, 1, p.armR ?? 0.2, p.bendR ?? 0.12, [[424, 610], [418, MY - 16]]); palmaC(176, MY, -1); palmaC(424, MY, 1); }
  else if (p.maoQueixo) hr = [322, 472]; // [041→050] mão sob o queixo, desenhada depois do rosto   // [058 revisão] mais baixa: abaixo da barba
  else if (p.orelha) { limb(g, [[386, 455], [500, 430], [476, 306]], robe, 30); hr = [476, 306]; }
  else
  if (p.shofar) { limb(g, [[386, 455], [470, 520], [392, 392]], robe, 30); hr = [392, 392]; }
  else if (p.silencio) { limb(g, [[386, 455], [430, 560], [326, 386]], robe, 30); hr = [326, 386]; }
  else if (p.frutaBoca) { limb(g, [[386, 455], [455, 545], [352, 412]], robe, 30); ell(g, 352, 412, 19, 19, skin, 9); hr = [352, 412]; }
  else if (p.cheira) hr = [352, 348]; // [016] desenhado depois do rosto
  else if (p.maoBoca) hr = [326, 380]; // [035] mão sobre a boca, desenhada depois do rosto
  else if (p.cruza) { limb(g, [[386, 455], [398, 596], [226, 574]], robe, 30); ell(g, 226, 574, 19, 19, skin, 9); hr = [226, 574]; }   // [038] o antebraço direito por cima do esquerdo
  else if (p.cochicha) hr = [404, 366]; // [022] mão em concha ao lado da boca (cochicho), desenhada depois do rosto
  else if (p.beber) { limb(g, [[386, 455], [462, 548], [336, 410]], robe, 30); hr = [336, 410]; }
  else if (p.decreto) { // [017] mão direita do rei descendo para selar (p.carimbo 0..1)
    const k = p.carimbo || 0, hx = 400 - 52 * k, hy = 548 + 92 * k;
    limb(g, [[386, 455], [462, 500 + 40 * k], [hx, hy]], robe, 30); hr = [hx, hy]; }
  else if (p.bracoFrente === 'd') { const a1 = p.armR ?? 0.2, ex = 386 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + (p.bendR ?? 0.12); hr = [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; }   // [066] desenhado DEPOIS do rosto (comer, beber)
  else hr = p.semBraco === 'd' ? [386, 455] : arm(g, 386, 455, 1, p.armR ?? 0.2, p.bendR ?? 0.12, robe, skin, 120, p.faR ?? 1);   // [042] p.semBraco 'e'|'d'
  if (p.faixas) { // [025] braços enfaixados: risquinhos de atadura ao longo das mangas
    for (const [sx, side, a, b] of [[214, -1, p.armL ?? 0.2, p.bendL ?? 0.12], [386, 1, p.armR ?? 0.2, p.bendR ?? 0.12]]) {
      const a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side, hx = ex + Math.sin(a2) * 120, hy = ey + Math.cos(a2) * 120;
      for (const [x0, y0, x1, y1] of [[sx, 455, ex, ey], [ex, ey, hx, hy]]) for (let k = 1; k < 4; k++) { const x = x0 + (x1 - x0) * k / 4, y = y0 + (y1 - y0) * k / 4, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L * 15, ny = (x1 - x0) / L * 15;
        stroke(g, [[x - nx, y - ny + 6], [x + nx, y + ny - 6]], 4, '#bdb29a'); }
      ell(g, hx, hy, 19, 19, skin, 9); }
  }
  if (p.faixaSolta) { // [025] ponta de faixa solta: de [u,v] (no corpo) até [u,v] (na mão de quem desenrola), em curva
    const [a, b] = p.faixaSolta, m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 40];
    g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1], b[0], b[1]); g.strokeStyle = INK; g.lineWidth = 34; g.stroke();
    g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1], b[0], b[1]); g.strokeStyle = '#f6f1e4'; g.lineWidth = 22; g.stroke();
  }
  if (p.amarrado) { // [016] cordas em volta do tronco e dos braços (braços junto ao corpo: armL/R ~0.1); p.amarrado 0..1 = opacidade (cordas caindo)
    g.save(); g.globalAlpha = Math.min(1, p.amarrado);
    for (const [y, c] of [[520, 6], [600, -6], [680, 4]]) { const P = [[150, y + c], [300, y + 18], [450, y - c]];
      g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.quadraticCurveTo(P[1][0], P[1][1], P[2][0], P[2][1]); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = '#c8a060'; g.lineWidth = 18; g.stroke();
      for (let k = 0; k < 9; k++) { const x = 170 + k * 33, yy = y + c + (y + 18 - y - c) * Math.sin(Math.PI * (x - 150) / 300) * 1.2 - (x - 150) / 300 * 2 * c; stroke(g, [[x - 6, yy - 6], [x + 6, yy + 6]], 4, '#8a6a3a'); } }
    ell(g, 300, 616, 24, 18, '#c8a060', 8); stroke(g, [[296, 630], [280, 690]], 12); stroke(g, [[296, 630], [280, 690]], 6, '#c8a060');
    g.restore();
  }
  if (p.maosAtadas) { // [035] pulsos amarrados na frente (as duas mãos juntas): p.maosAtadas 0..1 = voltas da corda que já foram dadas (1 a 3), sem fade
    const mx = (hl[0] + hr[0]) / 2, my = (hl[1] + hr[1]) / 2 - 22, n = Math.min(3, Math.ceil(p.maosAtadas * 3 - 1e-6));
    for (let i = 0; i < n; i++) { const y = my - 14 + i * 16; g.beginPath(); g.ellipse(mx, y, 44, 11, 0, 0, Math.PI * 2); g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.lineWidth = 10; g.strokeStyle = '#c8a060'; g.stroke(); }
  }
  if (p.decreto) { // [017] decreto aberto na frente do peito (só traços, sem letras); p.selo = lacre vermelho com a marca do anel
    const x0 = 196, x1 = 424, y0 = 606, y1 = 706;
    g.fillStyle = '#f2e2b8'; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, 6); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (let k = 0; k < 3; k++) stroke(g, [[x0 + 30, y0 + 26 + k * 22], [x0 + 110, y0 + 22 + k * 22], [x1 - 30, y0 + 26 + k * 22]], 5, '#a08a60');
    ell(g, x0, (y0 + y1) / 2, 16, 56, '#e2cc98', 8); ell(g, x1, (y0 + y1) / 2, 16, 56, '#e2cc98', 8);
    if (p.selo) { ell(g, 348, 678, 30, 24, '#c8202a', 7); ell(g, 348, 678, 15, 12, null, 5); }
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
    ell(g, hr[0] - 10, hr[1] + 12, 9, 9, '#f2c230', 5);   // o anel do rei
  }
  if (p.lira) { // [016] lira de madeira na mão esquerda, a direita dedilhando
    const x = hl[0] + 40, y = hl[1] - 120;
    stroke(g, [[x - 60, y - 90], [x - 50, y + 60], [x + 50, y + 60], [x + 60, y - 90]], 30); stroke(g, [[x - 60, y - 90], [x - 50, y + 60], [x + 50, y + 60], [x + 60, y - 90]], 16, '#a8743a');
    stroke(g, [[x - 74, y - 84], [x + 74, y - 84]], 26); stroke(g, [[x - 74, y - 84], [x + 74, y - 84]], 12, '#8a5a2a');
    for (let k = 0; k < 5; k++) stroke(g, [[x - 34 + k * 17, y - 80], [x - 30 + k * 15, y + 54]], 4, '#f2e6c8');
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (D.colar) { // colar largo de ouro
    g.beginPath(); g.moveTo(190, 412); g.quadraticCurveTo(300, 560, 410, 412); g.quadraticCurveTo(300, 440, 190, 412); g.closePath();
    g.fillStyle = D.colar; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.save(); g.clip(); for (const [k, c] of [[0.45, '#3a6ac0'], [0.75, '#c0402a']]) { g.beginPath(); g.moveTo(190, 412); g.quadraticCurveTo(300, 412 + 148 * k, 410, 412); g.lineWidth = 12; g.strokeStyle = c; g.stroke(); } g.restore();
  }
  if (p.bebe) { // bebê enrolado na manta: p.bebe = 'colo' (no colo, braços por baixo: armL/R 0.6, bendL/R -1.9) ou 'maos' (estendido nas duas mãos, para entregar)
    const colo = p.bebe === 'colo', x = colo ? 300 : (hl[0] + hr[0]) / 2 + 10, y = colo ? 600 : (hl[1] + hr[1]) / 2 - 18;
    bebe(g, x, y, p.bebeAcordado);
    if (!colo) { ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9); }
  }
  if (p.espada !== undefined && p.espada !== null) { // espada na mão direita, lâmina para cima; p.espada = inclinação a partir da vertical (+ = para fora)
    const a = p.espada, dx = Math.sin(a), dy = -Math.cos(a), x = hr[0], y = hr[1], nx = -dy, ny = dx;
    const b0 = [x + dx * 40, y + dy * 40], b1 = [x + dx * 235, y + dy * 235], tip = [x + dx * 285, y + dy * 285];
    path(g, [[b0[0] + nx * 20, b0[1] + ny * 20], [b1[0] + nx * 20, b1[1] + ny * 20], tip, [b1[0] - nx * 20, b1[1] - ny * 20], [b0[0] - nx * 20, b0[1] - ny * 20]]);
    g.fillStyle = '#d8dce4'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    stroke(g, [[b0[0] + dx * 10, b0[1] + dy * 10], [b1[0] - dx * 10, b1[1] - dy * 10]], 5, '#a8aeb8');
    stroke(g, [[x + dx * 36 + nx * 52, y + dy * 36 + ny * 52], [x + dx * 36 - nx * 52, y + dy * 36 - ny * 52]], 30); stroke(g, [[x + dx * 36 + nx * 52, y + dy * 36 + ny * 52], [x + dx * 36 - nx * 52, y + dy * 36 - ny * 52]], 16, '#d8a83a');
    stroke(g, [[x - dx * 40, y - dy * 40], [x + dx * 30, y + dy * 30]], 30); stroke(g, [[x - dx * 40, y - dy * 40], [x + dx * 30, y + dy * 30]], 16, '#7a4a2a');
    ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.tunica) { // túnica colorida dobrada segura com as duas mãos (p.tunica = 'rasgada' rasgada e erguida)
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 + (p.tunica === 'rasgada' ? 60 : 20), L = p.tunicaCores || ['#d8323a', '#f2c230', '#3a8ad0', '#5aa040'];
    const w = p.tunica === 'rasgada' ? 120 : 110, hh = p.tunica === 'rasgada' ? 120 : 62;
    g.save(); g.beginPath(); g.moveTo(x - w, y - hh);  g.lineTo(x + w, y - hh);
    if (p.tunica === 'rasgada') { for (let k = 0; k <= 8; k++) g.lineTo(x + w - k * w / 4, y + hh + (k % 2 ? -34 : 6)); } else { g.lineTo(x + w, y + hh); g.lineTo(x - w, y + hh); }
    g.closePath(); g.save(); g.clip(); for (let i = 0; i < 8; i++) { g.fillStyle = L[i % L.length]; g.fillRect(x - w - 10, y - hh + i * (hh * 2 / 5), w * 2 + 20, hh * 2 / 5 + 1); } g.restore();
    g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore();
    if (p.tunica === 'rasgada') { ell(g, x + 40, y - 10, 20, 14, '#5a4a3a', 6); stroke(g, [[x - 70, y - 40], [x - 40, y + 10]], 5); }
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.bolsa) { // bolsinha de moedas na mão direita (p.bolsa = 'e' na esquerda)
    const mao = p.bolsa === 'e' ? hl : hr, x = mao[0], y = mao[1] + 40;
    ell(g, x, y, 36, 34, '#9a6a3a', 9); stroke(g, [[x - 18, y - 30], [x + 18, y - 30]], 9);
    ell(g, x - 10, y - 40, 11, 7, MOEDA, 5); ell(g, x + 9, y - 42, 11, 7, MOEDA, 5);
    ell(g, x, mao[1], 19, 19, skin, 9);
  }
  if (p.alabastro) { // [050] frasco de alabastro (branco-creme com veios suaves, corpo arredondado, gargalo comprido) nas DUAS mãos, na frente do peito
    // p.alabastro = { a: inclinação (rad, + = boca para a esquerda do desenho), aberto: gargalo quebrado, k: fio de perfume 0..1, ate: [u,v] onde o fio cai, fase }
    const A = p.alabastro, a = A.a || 0, cx = (hl[0] + hr[0]) / 2, cy = (hl[1] + hr[1]) / 2 - 30;
    const bx = cx - Math.sin(a) * 0, by = cy, top = [cx - Math.sin(a) * 118, cy - Math.cos(a) * 118];
    if (A.k > 0 && A.ate) { // o fio de perfume: âmbar claro, sai da boca e cai em curva até o ponto (nunca reto como bastão)
      const w = 14 * Math.min(1, A.k), ex = A.ate[0], ey = A.ate[1], mx = (top[0] + ex) / 2 - 18, my = Math.min(top[1], ey) + 30;
      g.lineCap = 'round'; g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(mx, my, ex, ey); g.strokeStyle = INK; g.lineWidth = w + 9; g.stroke();
      g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(mx, my, ex, ey); g.strokeStyle = '#f6cf72'; g.lineWidth = w; g.stroke();
      g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(mx, my, ex, ey); g.strokeStyle = 'rgba(255,250,220,.8)'; g.lineWidth = w * 0.35; g.stroke();
      for (let i = 0; i < 3; i++) { const k = ((A.fase || 0) * 1.6 + i / 3) % 1; ell(g, ex + (i - 1) * 16 * k, ey + 4 + k * 10, 8 * (1 - 0.5 * k), 6 * (1 - 0.5 * k), '#f6cf72', 3); } }
    g.save(); g.translate(bx, by); g.rotate(-a);
    g.beginPath(); g.moveTo(0, -112); g.quadraticCurveTo(-14, -100, -15, -70); g.quadraticCurveTo(-62, -40, -52, 20); g.quadraticCurveTo(-40, 62, 0, 64);
    g.quadraticCurveTo(40, 62, 52, 20); g.quadraticCurveTo(62, -40, 15, -70); g.quadraticCurveTo(14, -100, 0, -112); g.closePath();
    g.fillStyle = shadeGrad(g, -40, -80, 50, 60, '#fbf5e8', '#d8ccb4'); g.fill(); g.save(); g.clip();
    for (const [y0, c] of [[-30, '#e6d6bc'], [6, '#eadcc4'], [36, '#e2d2b6']]) { g.beginPath(); g.moveTo(-60, y0); g.quadraticCurveTo(-10, y0 - 22, 60, y0 + 8); g.lineWidth = 5; g.strokeStyle = c; g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(-26, -14, 8, 22, 0.25, 0, 7); g.fill(); g.restore();
    g.beginPath(); g.moveTo(0, -112); g.quadraticCurveTo(-14, -100, -15, -70); g.quadraticCurveTo(-62, -40, -52, 20); g.quadraticCurveTo(-40, 62, 0, 64);
    g.quadraticCurveTo(40, 62, 52, 20); g.quadraticCurveTo(62, -40, 15, -70); g.quadraticCurveTo(14, -100, 0, -112); g.closePath();   // refaz o caminho antes do contorno (lição 044)
    g.lineWidth = 8; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    if (A.aberto) { g.beginPath(); g.moveTo(-14, -104); g.lineTo(-6, -114); g.lineTo(0, -106); g.lineTo(7, -116); g.lineTo(14, -104); g.closePath(); g.fillStyle = '#c8a24a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
    else { ell(g, 0, -114, 15, 7, '#c89a4a', 6); }   // a tampa (selo) dourada
    stroke(g, [[-16, -70], [16, -70]], 5, '#c8b89a');
    g.restore();
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.mecha && p.mecha.k > 0) { // [050] secar com o cabelo: uma mecha comprida do cabelo sai de trás da cabeça (lado esquerdo do desenho) e desce em curva até p.mecha.ate,
    // segurada pela mão esquerda (o ik da mão esquerda vai a p.mecha.mao); o topo fica escondido sob a cabeça (desenhada depois)
    const M = p.mecha, k = Math.min(1, M.k), hc = hair, s0 = [176, 360], e = [s0[0] + (M.ate[0] - s0[0]) * k, s0[1] + (M.ate[1] - s0[1]) * k], c1 = [Math.min(s0[0], e[0]) - 40, (s0[1] + e[1]) / 2];
    const faixa = (w, cor) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(s0[0], s0[1]); g.quadraticCurveTo(c1[0], c1[1], e[0], e[1]); g.strokeStyle = cor; g.lineWidth = w; g.stroke(); };
    faixa(62, INK); faixa(48, hc);
    for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(s0[0] + d, s0[1]); g.quadraticCurveTo(c1[0] + d, c1[1], e[0] + d * 0.6, e[1]); g.lineWidth = 3; g.strokeStyle = dk(hc, .35); g.stroke(); }
    for (let i = 0; i < 4; i++) { const ang = Math.PI * (0.35 + i * 0.12) + Math.sin((M.fase || 0) * 6 + i) * 0.15; stroke(g, [[e[0], e[1]], [e[0] + Math.cos(ang) * 34, e[1] + Math.sin(ang) * 34]], 14, INK); stroke(g, [[e[0], e[1]], [e[0] + Math.cos(ang) * 32, e[1] + Math.sin(ang) * 32]], 7, hc); }
    if (M.mao) ell(g, M.mao[0], M.mao[1], 20, 20, skin, 9);
  }
  if (p.frasco !== undefined && p.frasco !== null) { // [024] frasquinho de óleo na mão direita; p.frasco = inclinação (rad, + = bico para a esquerda/baixo);
    // p.oleo 0..1 = fio de óleo dourado saindo do bico; p.oleoY = onde as gotas param; p.fase = gotas
    const a = p.frasco, [x, y] = hr, tx = x - Math.sin(a) * 78, ty = y - Math.cos(a) * 78;
    if (p.oleo > 0) {
      const ey = p.oleoY || 900, w = 16 * p.oleo;
      stroke(g, [[tx, ty], [tx - 6, ty + 30], [tx - 8, ey - 20]], w + 10); stroke(g, [[tx, ty], [tx - 6, ty + 30], [tx - 8, ey - 20]], w, '#f2c23a');
      for (let i = 0; i < 4; i++) { const k = ((p.fase || 0) * 2.4 + i / 4) % 1; ell(g, tx - 8 + (i % 2 ? 10 : -10) * k, ey - 20 + k * 20, 9, 7, '#ffd24a', 4); }
    }
    g.save(); g.translate(x, y); g.rotate(-a);
    g.beginPath(); g.ellipse(0, -20, 34, 40, 0, 0, 7); g.fillStyle = '#4a8a7a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#4a8a7a'; g.fillRect(-12, -78, 24, 30); g.lineWidth = 7; g.strokeRect(-12, -78, 24, 30);
    ell(g, 0, -80, 15, 6, '#c8a060', 5);
    g.fillStyle = 'rgba(242,194,58,.85)'; g.beginPath(); g.ellipse(0, -6, 26, 20, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-14, -32, 6, 13, 0.3, 0, 7); g.fill();
    g.restore();
    ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.rolo) { // [024] rolo de atadura branca na mão direita (p.rolo = 'e' na esquerda), com a ponta solta pendendo
    const [x, y] = p.rolo === 'e' ? hl : hr, ax = p.roloAte ? p.roloAte[0] : x - 20, ay = p.roloAte ? p.roloAte[1] : y + 90;
    stroke(g, [[x, y], [(x + ax) / 2 - 10, (y + ay) / 2 + 14], [ax, ay]], 34); stroke(g, [[x, y], [(x + ax) / 2 - 10, (y + ay) / 2 + 14], [ax, ay]], 22, '#fbf8ee');
    ell(g, x, y - 8, 30, 26, '#fbf8ee', 8); ell(g, x, y - 8, 10, 9, '#d8d2c4', 4);
    ell(g, x, y + 16, 17, 15, skin, 8);
  }
  if (p.moedas) { // [024] três moedas de ouro na palma da mão ('d' direita, 'e' esquerda)
    const [x, y] = p.moedas === 'e' ? hl : hr;
    const K = p.moedasK || 1;   // [026] p.moedasK: moedas maiores (close), com brilho, face redonda e marca
    if (K > 1) { const gr = g.createRadialGradient(x, y - 40 * K, 6, x, y - 40 * K, 95 * K); const gc = (p.prata || D.prata) ? '235,242,255' : '255,236,140'; gr.addColorStop(0, `rgba(${gc},.9)`); gr.addColorStop(1, `rgba(${gc},0)`); g.fillStyle = gr; g.fillRect(x - 100 * K, y - 140 * K, 200 * K, 200 * K); }
    if (K > 1) ell(g, x, y, 24, 22, skin, 9);   // a palma por baixo: as moedas ficam apoiadas nela
    for (let i = 0; i < 3; i++) { const cx = x + (i - 1) * 15 * K, cy = y - 44 - (i % 2) * 8 * K;
      if (K > 1) { ell(g, cx, cy, 24 * K, 24 * K, MOEDA2 === '#ffffff' ? '#d8dee8' : MOEDA2, 7); g.save(); ell(g, cx, cy, 15 * K, 15 * K, null, 0); g.lineWidth = 4; g.strokeStyle = MOEDA3; g.stroke(); g.restore(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(cx - 8 * K, cy - 9 * K, 6 * K, 3.5 * K, -0.6, 0, 7); g.fill(); }
      else ell(g, x - 4 + i * 4, y - 26 - i * 11, 24, 9, MOEDA, 6); }
    if (K <= 1) ell(g, x, y, 19, 19, skin, 9);
    else { ell(g, x, y + 4, 40, 20, skin, 9); ell(g, x - 34, y - 8, 12, 18, skin, 7, -0.5); }   // a palma aberta por baixo, com o polegar
  }
  if (p.pano) { // [026] pano de linho branco dobrado, carregado com as duas mãos (sem nada dentro)
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 20;
    g.beginPath(); g.roundRect(x - 120, y - 46, 240, 76, 14); g.fillStyle = '#fbf8ee'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    for (const k of [-14, 10]) stroke(g, [[x - 110, y + k], [x + 110, y + k]], 5, '#d8d0bc');
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.saco) { // saco de grãos nos braços, na frente do corpo
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 + 10;
    g.beginPath(); g.moveTo(x - 80, y - 50); g.quadraticCurveTo(x - 110, y + 110, x, y + 120); g.quadraticCurveTo(x + 110, y + 110, x + 80, y - 50); g.quadraticCurveTo(x, y - 30, x - 80, y - 50); g.closePath();
    g.fillStyle = '#e2c890'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    ell(g, x, y - 52, 58, 16, '#f2c230', 7); stroke(g, [[x - 40, y - 30], [x + 40, y - 30]], 6, '#8a6a3a');
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.rede) { // [054] rede de pesca vazia, pendurada entre as duas mãos (ou só na direita, p.rede = 'd'): saco de malha com bóias de cortiça na borda de cima
    const dois = p.rede !== 'd' && p.rede !== 'e', A = dois ? hl : (p.rede === 'e' ? hl : hr), Bm = dois ? hr : [A[0] + 70, A[1] + 10];
    const fundo = Math.max(A[1], Bm[1]) + (p.redeFundo ?? 230), mx = (A[0] + Bm[0]) / 2, abre = Math.max(60, Math.abs(Bm[0] - A[0]) * 0.55);
    const contornoRede = () => { g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(A[0] - abre * 0.35, fundo - 40, mx - abre * 0.3, fundo); g.quadraticCurveTo(mx, fundo + 26, mx + abre * 0.3, fundo); g.quadraticCurveTo(Bm[0] + abre * 0.35, fundo - 40, Bm[0], Bm[1]); g.quadraticCurveTo(mx, Math.min(A[1], Bm[1]) + 34, A[0], A[1]); g.closePath(); };
    contornoRede(); g.fillStyle = 'rgba(196,168,112,.30)'; g.fill();
    g.save(); contornoRede(); g.clip();   // a malha: losangos finos, dá para ver o vazio através dela
    const x0 = Math.min(A[0], Bm[0]) - abre, x1 = Math.max(A[0], Bm[0]) + abre, y0 = Math.min(A[1], Bm[1]) - 10;
    for (let s = x0 - 300; s < x1 + 300; s += 26) { stroke(g, [[s, y0], [s + 300, y0 + 300]], 4, '#8a6a3a'); stroke(g, [[s, y0], [s - 300, y0 + 300]], 4, '#8a6a3a'); }
    g.restore();
    contornoRede(); g.lineWidth = 8; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();   // [044] refaz o caminho antes do contorno final
    const nb = 4; for (let i = 0; i <= nb; i++) { const u = i / nb, bx = A[0] + (Bm[0] - A[0]) * u, by = A[1] + (Bm[1] - A[1]) * u + Math.sin(u * Math.PI) * 30; ell(g, bx, by, 13, 9, '#e0a040', 5); }
    ell(g, A[0], A[1], 19, 19, skin, 9); if (dois) ell(g, Bm[0], Bm[1], 19, 19, skin, 9);
  }
  if (p.remo !== undefined && p.remo !== null && p.remo !== false) { // [054] remo seguro com as duas mãos: o cabo passa pela mão direita e desce em diagonal (p.remo = ângulo a partir da vertical, + = pá para a direita), a pá larga na ponta de baixo
    const a = +p.remo, dx = Math.sin(a), dy = Math.cos(a), x = hr[0], y = hr[1], L = p.remoL || 560;
    const p0 = [x - dx * 50, y - dy * 50], p1 = [x + dx * L, y + dy * L];
    stroke(g, [p0, p1], 30); stroke(g, [p0, p1], 16, '#a8743e');
    g.save(); g.translate(p1[0], p1[1]); g.rotate(-a); g.beginPath(); g.ellipse(0, 40, 30, 70, 0, 0, Math.PI * 2); g.fillStyle = '#b8844e'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.lanca !== undefined && p.lanca !== null) { // lança na mão direita; p.lanca = inclinação (rad) a partir da vertical, + = ponta para fora
    const a = p.lanca, dx = Math.sin(a), dy = -Math.cos(a), x = hr[0], y = hr[1];
    const p0 = [x - dx * 230, y - dy * 230], p1 = [x + dx * 330, y + dy * 330];
    stroke(g, [p0, p1], 26); stroke(g, [p0, p1], 13, '#8a6a44');
    const nx = -dy, ny = dx, tip = [p1[0] + dx * 80, p1[1] + dy * 80];
    path(g, [tip, [p1[0] + nx * 24, p1[1] + ny * 24], [p1[0] - nx * 24, p1[1] - ny * 24]]); g.fillStyle = '#c9cdd6'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.escudo) { // escudo grande de bronze na mão esquerda
    const x = hl[0] + 20, y = hl[1] - 40;
    g.beginPath(); g.roundRect(x - 120, y - 190, 240, 400, 60); g.fillStyle = shadeGrad(g, x - 120, y - 190, x + 120, y + 210, '#d0a24e', '#8a6428'); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.roundRect(x - 92, y - 162, 184, 344, 44); g.lineWidth = 7; g.strokeStyle = '#7a5420'; g.stroke();
    ell(g, x, y + 10, 40, 40, '#e8c060', 8);
  }
  if (p.cesto) { // cesto de pães e queijo seguro com as duas mãos
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 10;
    ell(g, x - 40, y - 34, 46, 26, '#e8c07a', 8); ell(g, x + 36, y - 38, 44, 24, '#d8a85a', 8);
    if (p.cesto === 'pao') ell(g, x + 2, y - 56, 42, 26, '#e0a858', 8);   // [047] cesta só de pães (sem o queijo)
    else { path(g, [[x - 4, y - 70], [x + 40, y - 20], [x - 30, y - 20]]); g.fillStyle = '#f2d040'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
    g.beginPath(); g.moveTo(x - 110, y - 24); g.lineTo(x + 110, y - 24); g.lineTo(x + 84, y + 70); g.lineTo(x - 84, y + 70); g.closePath();
    g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 4; i++) stroke(g, [[x - 120, y - 6 + i * 22], [x + 120, y - 6 + i * 22]], 5, '#7a4a20'); g.restore();
    g.beginPath(); g.moveTo(x - 110, y - 24); g.lineTo(x + 110, y - 24); g.lineTo(x + 84, y + 70); g.lineTo(x - 84, y + 70); g.closePath();   // [047 revisão] idem
    g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.bau) { // baú pequeno de presentes (ouro aparecendo) seguro com as duas mãos
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 20;
    ell(g, x - 30, y - 52, 26, 16, '#f2c230', 7); ell(g, x + 22, y - 56, 24, 15, '#ffd84a', 7); ell(g, x - 2, y - 66, 18, 12, '#f2c230', 6);
    g.beginPath(); g.roundRect(x - 100, y - 46, 200, 110, 12); g.fillStyle = '#8a5a2a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    for (const u of [-60, 60]) { g.fillStyle = '#d8a83a'; g.fillRect(x + u - 10, y - 46, 20, 110); stroke(g, [[x + u - 10, y - 46], [x + u - 10, y + 64]], 5); stroke(g, [[x + u + 10, y - 46], [x + u + 10, y + 64]], 5); }
    ell(g, x, y + 4, 14, 16, '#d8a83a', 6);
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.pedras !== undefined) { // pedras lisas do riacho nas mãos (p.pedras = quantas)
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 26;
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
    const P = [[-44, 0], [0, 6], [44, 0], [-22, -30], [22, -30]];
    for (let i = 0; i < Math.min(5, p.pedras); i++) { const [u, v] = P[i]; ell(g, x + u, y + v, 25, 19, ['#a8b0b8', '#98a2ac', '#b4b8bc', '#9aa4a8', '#aab2b0'][i], 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x + u - 8, y + v - 7, 8, 4, -0.4, 0, 7); g.fill(); }
  }
  if (JA) { // jarro de barro com água, derramando (p.derrama 0..1 = jato; p.aguaY = onde o jato termina; p.fase = gotas)
    const a = p.jarroAgua, mx = JX + Math.sin(a) * 100, my = JY - Math.cos(a) * 100;
    if (p.derrama > 0) {
      const ey = p.aguaY || 600, ex = mx + 34, w = 30 * p.derrama;
      g.lineCap = 'round'; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + 34, my + 10, ex, ey); g.strokeStyle = INK; g.lineWidth = w + 12; g.stroke();
      g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx + 34, my + 10, ex, ey); g.strokeStyle = '#5ab4f0'; g.lineWidth = w; g.stroke();
      g.beginPath(); g.moveTo(mx + 4, my + 4); g.quadraticCurveTo(mx + 30, my + 14, ex - 4, ey - 10); g.strokeStyle = '#d8f2ff'; g.lineWidth = w * 0.28; g.stroke();
      for (let i = 0; i < 6; i++) { const k = ((p.fase || 0) * 2.2 + i / 6) % 1, sd = i % 2 ? 1 : -1; ell(g, ex + sd * (14 + k * 70), ey - Math.sin(k * Math.PI) * 50, 8, 10, '#7ac8f4', 4); }
    }
    g.save(); g.translate(JX, JY); g.rotate(a);
    g.fillStyle = '#c8683a'; g.beginPath(); g.ellipse(0, 0, 62, 72, 0, 0, 7); g.fill(); g.fillRect(-26, -104, 52, 50);
    g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, 62, 72, 0, 0, 7); g.stroke(); g.strokeRect(-26, -104, 52, 40);
    ell(g, 0, -104, 36, 13, '#8a3a1a', 8); stroke(g, [[-54, -10], [54, -10]], 7, '#8a3a1a');
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-26, -18, 12, 22, 0.3, 0, 7); g.fill();
    g.restore();
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.pedraMao) { // uma pedra grande do altar segura com as duas mãos
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 14;
    g.beginPath(); g.moveTo(x - 78, y + 30); g.lineTo(x - 66, y - 36); g.lineTo(x - 10, y - 50); g.lineTo(x + 60, y - 38); g.lineTo(x + 80, y + 20); g.lineTo(x + 40, y + 48); g.lineTo(x - 40, y + 50); g.closePath();
    g.fillStyle = '#a8a49a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    stroke(g, [[x - 30, y - 10], [x + 6, y + 4]], 5, '#7a766e'); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - 30, y - 26, 16, 7, -0.2, 0, 7); g.fill();
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  const desenhaFunda = () => {
  { // funda (estilingue de corda) na mão direita: 'mao' pendurada, 'gira' girando no alto (p.fundaA = ângulo), 'solta' depois do tiro
    let [x, y] = hr; const cor = '#7a5232';
    let px, py, pedra = p.funda !== 'solta';
    if (p.funda === 'gira') { // braço todo esticado para cima, mão acima da cabeça
      x = 450; y = 80; limb(g, [[386, 455], [490, 300], [x, y]], robe, 30);
      const A = p.fundaA || 0; px = x + Math.cos(A) * 160; py = y - 10 + Math.sin(A) * 40;
      g.globalAlpha = 0.6; for (let k = 1; k <= 5; k++) { const b = A - k * 0.28; arc(g, x, y - 10, 160, 40, (b - 0.28) * 180 / Math.PI, b * 180 / Math.PI, 14 - k * 2, '#ffffff'); } g.globalAlpha = 1;
    } else if (p.funda === 'solta') { px = x + 70; py = y + 130; }
    else { px = x + 8; py = y + 150; }
    stroke(g, [[x, y], [px - 14, py]], 6, cor); stroke(g, [[x, y], [px + 14, py]], 6, cor);
    ell(g, px, py, 28, 16, '#9a6a3a', 6);
    if (pedra) ell(g, px, py - 8, 15, 12, '#a8b0b8', 5);
    ell(g, x, y, 19, 19, skin, 9);
  }
  };
  if (p.funda && p.funda !== 'gira') desenhaFunda();
  if (p.cajado) { const x = hl[0], y0 = p.cajadoTopo ?? hl[1] - 360; stroke(g, [[x - 4, y0], [x + 4, 965]], 28); stroke(g, [[x - 4, y0], [x + 4, 965]], 15, '#8a6a44'); ell(g, x, hl[1], 19, 19, skin, 9); }

  // [064] espiga de trigo: haste fina e a espiga dourada de grãos em escama; (x, y) = onde a mão segura, a = inclinação a partir da vertical (para cima)
  const espiga = (x, y, a, L = 150, cor = '#e8b840') => { const dx = Math.sin(a), dy = -Math.cos(a), tx = x + dx * L, ty = y + dy * L;
    stroke(g, [[x - dx * 20, y - dy * 20], [tx, ty]], 13); stroke(g, [[x - dx * 20, y - dy * 20], [tx, ty]], 6, '#c8a04a');
    for (let k = 0; k < 6; k++) { const ex = tx + dx * (k * 13), ey = ty + dy * (k * 13); for (const sd of [-1, 1]) ell(g, ex - dy * sd * 9, ey + dx * sd * 9, 9, 13, cor, 4, a + sd * 0.5); }
    stroke(g, [[tx + dx * 76, ty + dy * 76], [tx + dx * 110, ty + dy * 112]], 3, '#a8803a'); };
  if (p.foice !== undefined && p.foice !== null) { // [064] foice de ceifeiro na mão direita: cabo de madeira e lâmina em meia-lua (p.foice = inclinação do cabo)
    const a = p.foice, dx = Math.sin(a), dy = -Math.cos(a), x = hr[0], y = hr[1], tx = x + dx * 70, ty = y + dy * 70;
    stroke(g, [[x - dx * 30, y - dy * 30], [tx, ty]], 28); stroke(g, [[x - dx * 30, y - dy * 30], [tx, ty]], 14, '#8a5a30');
    g.save(); g.translate(tx, ty); g.rotate(a); g.beginPath(); g.arc(46, 0, 52, Math.PI, Math.PI * 1.95, false); g.arc(46, 10, 40, Math.PI * 1.9, Math.PI * 1.02, true); g.closePath();
    g.fillStyle = '#d8dce4'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore();
    ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.feixe) { // [064] feixe de trigo: amarrado no meio, preso pela mão ('e' | 'd') ou pelas duas (true), espigas para cima
    const h = p.feixe === 'e' ? hl : p.feixe === 'd' ? hr : [(hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2], x = h[0], y = h[1];
    for (let k = -4; k <= 4; k++) stroke(g, [[x + k * 5, y], [x + k * 9, y + 120]], 12, '#b8903a');
    for (let k = -4; k <= 4; k++) stroke(g, [[x + k * 5, y], [x + k * 9, y + 120]], 5, '#e0b850');
    for (let k = -3; k <= 3; k++) espiga(x + k * 4, y - 10, k * 0.16, 110 - Math.abs(k) * 8);
    stroke(g, [[x - 26, y + 4], [x + 26, y + 4]], 16); stroke(g, [[x - 26, y + 4], [x + 26, y + 4]], 8, '#a8703a');
    if (p.feixe === true) { ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9); } else ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.espigaMao) { const h = p.espigaMao === 'e' ? hl : hr; espiga(h[0], h[1], p.espigaAng ?? (p.espigaMao === 'e' ? -0.35 : 0.35)); ell(g, h[0], h[1], 19, 19, skin, 9); }   // [064] uma espiga na mão
  if (p.cestaEspigas !== undefined && p.cestaEspigas !== null) { // [064] cesto de respiga pendurado no antebraço esquerdo, com p.cestaEspigas espigas (0..7) aparecendo por cima
    const x = hl[0] + 4, y = hl[1] + 58, n = Math.max(0, Math.min(7, Math.round(p.cestaEspigas)));
    for (let i = 0; i < n; i++) espiga(x - 54 + i * 18, y - 4, (i - 3) * 0.13, 70 + (i % 2) * 14);
    g.beginPath(); g.moveTo(x - 96, y - 22); g.lineTo(x + 96, y - 22); g.lineTo(x + 72, y + 62); g.lineTo(x - 72, y + 62); g.closePath();
    g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 4; i++) stroke(g, [[x - 110, y - 6 + i * 20], [x + 110, y - 6 + i * 20]], 5, '#7a4a20'); g.restore();
    g.beginPath(); g.moveTo(x - 96, y - 22); g.lineTo(x + 96, y - 22); g.lineTo(x + 72, y + 62); g.lineTo(x - 72, y + 62); g.closePath();   // refaz o trapézio antes do contorno (lição 044)
    g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x - 80, y - 22); g.quadraticCurveTo(x, y - 120, x + 80, y - 22); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#b07838'; g.stroke();
    ell(g, hl[0], hl[1], 19, 19, skin, 9);
  }
  if (p.vara !== undefined && p.vara !== null) { // vara de malhar trigo na mão direita; p.vara = inclinação a partir da vertical
    const a = p.vara, dx = Math.sin(a), dy = -Math.cos(a), x = hr[0], y = hr[1];
    const p0 = [x - dx * 50, y - dy * 50], p1 = [x + dx * 300, y + dy * 300];
    stroke(g, [p0, p1], 26); stroke(g, [p0, p1], 13, '#a07a4a'); ell(g, x, y, 19, 19, skin, 9);
  }
  const tocha = (x, y, fl = 1) => { // tocha: cabo de madeira e chama, chama acima de (x, y)
    if (fl > 0) { const gr = g.createRadialGradient(x, y - 110, 8, x, y - 110, 120); gr.addColorStop(0, `rgba(255,190,90,${.7 * fl})`); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(x - 130, y - 240, 260, 260); }
    stroke(g, [[x, y + 50], [x, y - 70]], 26); stroke(g, [[x, y + 50], [x, y - 70]], 13, '#7a5232');
    ell(g, x, y - 72, 20, 12, '#5a3a28', 7);
    if (fl > 0) {
      g.beginPath(); g.moveTo(x, y - 170); g.quadraticCurveTo(x + 44, y - 110, x + 22, y - 80); g.quadraticCurveTo(x, y - 66, x - 22, y - 80); g.quadraticCurveTo(x - 44, y - 110, x, y - 170); g.closePath();
      g.fillStyle = '#ff8a2a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.moveTo(x, y - 140); g.quadraticCurveTo(x + 22, y - 100, x + 10, y - 86); g.quadraticCurveTo(x, y - 80, x - 10, y - 86); g.quadraticCurveTo(x - 22, y - 100, x, y - 140); g.closePath(); g.fillStyle = '#ffe070'; g.fill();
    }
  };
  if (p.tochaL) { // tocha na mão esquerda; p.cobre 0..1 = jarro de boca para baixo descendo sobre a chama (escondida); p.cacos 0..1 = jarro quebrando
    const x = hl[0], y = hl[1], quebra = p.cacos !== undefined;
    tocha(x, y, quebra ? Math.min(1, p.cacos * 3) : p.cobre !== undefined && p.cobre > 0.9 ? 0 : 1);
    const jarro = (jy, brilha) => {
      g.fillStyle = '#c8683a'; g.beginPath(); g.ellipse(x, jy, 58, 64, 0, 0, Math.PI * 2); g.fill(); g.fillRect(x - 28, jy + 40, 56, 44);
      g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.ellipse(x, jy, 58, 64, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#c8683a'; g.fillRect(x - 24, jy + 48, 48, 30); stroke(g, [[x - 28, jy + 56], [x - 28, jy + 84]], 9); stroke(g, [[x + 28, jy + 56], [x + 28, jy + 84]], 9);
      stroke(g, [[x - 44, jy - 10], [x + 44, jy - 10]], 7, '#8a3a1a');
      ell(g, x, jy + 86, 34, 10, brilha ? '#ffc860' : '#5a2a1a', 8);
    };
    if (!quebra && p.cobre !== undefined) {
      const jy = y - 128 - (1 - p.cobre) * 190;
      if (p.cobre > 0.9) { const gr = g.createRadialGradient(x, jy + 82, 4, x, jy + 82, 70); gr.addColorStop(0, 'rgba(255,200,110,.85)'); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(x - 80, jy + 10, 160, 150); }
      jarro(jy, p.cobre > 0.9);
    }
    if (quebra && p.cacos < 0.45) { // o jarro racha ao meio e as duas metades se abrem, deixando a luz sair
      const k = p.cacos / 0.45, d = 70 * k, jy = y - 128;
      const gr = g.createRadialGradient(x, jy, 6, x, jy, 90 + 120 * k); gr.addColorStop(0, `rgba(255,230,150,${.9 * Math.min(1, k * 2)})`); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(x - 220, jy - 220, 440, 440);
      g.globalAlpha = 1 - k * k;
      for (const sd of [-1, 1]) { g.save(); g.translate(x + sd * d, jy - 20 * k); g.rotate(sd * 0.7 * k); g.translate(-x, -jy); g.beginPath(); g.rect(sd < 0 ? x - 200 : x, jy - 200, 200, 400); g.clip(); jarro(jy, false); stroke(g, [[x, jy - 64], [x - 10, jy - 30], [x + 8, jy], [x - 6, jy + 40], [x, jy + 84]], 7); g.restore(); }
      g.globalAlpha = 1;
    }
    if (quebra && p.cacos < 1) {
      const k = p.cacos; g.globalAlpha = 1 - k * k;
      for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.5, d = 50 + 220 * k, xx = x + Math.cos(a) * d, yy = y - 128 + Math.sin(a) * d * 0.7 + 300 * k * k;
        g.save(); g.translate(xx, yy); g.rotate(i + k * 6); path(g, [[-24, -16], [22, -20], [6, 20]]); g.fillStyle = '#c8683a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); }
      g.globalAlpha = 1;
    }
    ell(g, x, y, 19, 19, skin, 9);
  }
  if (p.la) { // lã de ovelha segurada com as duas mãos ('seca' branca ou 'molhada' pingando); p.pinga = fase dos pingos
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 + 20, cor = p.la === 'molhada' ? '#aab8cc' : '#fbf8ee';
    if (p.pinga !== undefined) for (let i = 0; i < 5; i++) { const k = (p.pinga + i / 5) % 1, yy = y + 70 + k * (900 - y - 70), xx = x + (i - 2) * 22;
      g.beginPath(); g.moveTo(xx, yy - 18); g.quadraticCurveTo(xx + 11, yy, xx, yy + 8); g.quadraticCurveTo(xx - 11, yy, xx, yy - 18); g.fillStyle = '#6ab8f0'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    const bolas = [[-80, 0], [-40, -30], [0, -38], [40, -30], [80, 0], [60, 40], [20, 56], [-20, 56], [-60, 40], [0, 10]];
    for (const [u, v] of bolas) ell(g, x + u, y + v, 40, 36, cor, 9);
    for (const [u, v] of bolas) ell(g, x + u, y + v, 34, 30, cor, 0);
    if (p.la === 'molhada') for (let i = 0; i < 6; i++) ell(g, x - 60 + i * 24, y - 10 + (i % 2) * 30, 7, 9, '#e8f6ff', 3);
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.tigela !== undefined) { // tigela no chão, na frente dos pés; p.tigela = quanto de água
    const x = 300, y = 900;
    g.beginPath(); g.moveTo(x - 90, y); g.quadraticCurveTo(x - 80, y + 70, x, y + 72); g.quadraticCurveTo(x + 80, y + 70, x + 90, y); g.closePath(); g.fillStyle = '#b8743e'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    ell(g, x, y, 90, 20, '#7a4a2a', 8); if (p.tigela > 0) ell(g, x, y + 2, 80 * Math.sqrt(p.tigela), 15 * Math.sqrt(p.tigela), '#5aa8e8', 0);
  }
  if (p.lanterna !== undefined && p.lanterna !== null) {
    const x = hl[0], y = hl[1] + 72;
    stroke(g, [[x, hl[1]], [x, y - 42]], 6);
    if (p.lanterna > 0) { const gr = g.createRadialGradient(x, y, 10, x, y, 160); gr.addColorStop(0, `rgba(255,200,110,${.75 * p.lanterna})`); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(x - 170, y - 170, 340, 340); }
    g.fillStyle = '#ffd27a'; g.beginPath(); g.roundRect(x - 28, y - 42, 56, 80, 10); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#5a3a28'; g.fillRect(x - 34, y - 50, 68, 12); g.fillRect(x - 34, y + 36, 68, 12);
    ell(g, x, hl[1], 19, 19, skin, 9);
  }
  if (p.pergaminho) { // pergaminho na mão direita (só traços, sem letras)
    const x = hr[0] - 10, y = hr[1] - 70;
    if (p.pergaminho > 1) { const gr = g.createRadialGradient(x, y, 20, x, y, 200); gr.addColorStop(0, `rgba(255,230,150,${.8 * (p.pergaminho - 1)})`); gr.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = gr; g.fillRect(x - 210, y - 210, 420, 420); }
    g.fillStyle = '#f2e2b8'; g.beginPath(); g.roundRect(x - 70, y - 60, 140, 120, 6); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (let k = 0; k < 4; k++) stroke(g, [[x - 50, y - 30 + k * 22], [x - 10, y - 34 + k * 22], [x + 48, y - 30 + k * 22]], 5, '#a08a60');
    ell(g, x - 74, y, 16, 66, '#e2cc98', 8); ell(g, x + 74, y, 16, 66, '#e2cc98', 8);
    if (p.lacre) { ell(g, x, y + 34, 22, 18, '#c8202a', 6); ell(g, x, y + 34, 10, 8, null, 4); }   // [017] lacre vermelho do rei
    ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.fruta && !p.frutaBoca) { // fruto vermelho na mão (direita; p.fruta === 'e' na esquerda; p.frutaBoca = levado à boca); p.mordida = 1 mostra a mordida
    const mao = p.fruta === 'e' ? hl : hr, x = mao[0], y = p.frutaBoca ? 360 : mao[1] - 30;
    ell(g, x, y, 34, 32, '#d8323a', 9);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(x - 12, y - 12, 9, 6, -0.5, 0, 7); g.fill();
    stroke(g, [[x, y - 30], [x + 4, y - 46]], 7); g.fillStyle = '#5a9a3e'; g.beginPath(); g.ellipse(x + 16, y - 44, 14, 7, -0.4, 0, 7); g.fill();
    if (p.mordida) { g.fillStyle = '#f6eee0'; g.beginPath(); g.arc(x + 30, y - 4, 16, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.arc(x + 30, y - 4, 16, 1.9, 4.4); g.stroke(); }
    ell(g, mao[0], mao[1], 19, 19, skin, 9);
  }
  if (p.palitos) { // [018] sorteio: punhado de palitos saindo do punho (direito; p.palitosMao = 'e' no esquerdo); pontas iguais, o tamanho fica escondido
    const [x, y] = p.palitosMao === 'e' ? hl : hr;
    for (let i = 0; i < p.palitos; i++) { const dx = (i - (p.palitos - 1) / 2) * 16; stroke(g, [[x + dx, y + 10], [x + dx * 1.6, y - 120]], 20); stroke(g, [[x + dx, y + 10], [x + dx * 1.6, y - 120]], 10, '#e8c87a'); }
    ell(g, x, y, 24, 22, skin, 9);
  }
  if (p.palito) { // [018] um palito erguido na mão direita (p.palitoMao = 'e' na esquerda): 'longo' ou 'curto' (o curto é bem curto e com a ponta quebrada)
    const [x, y] = p.palitoMao === 'e' ? hl : hr, L = p.palito === 'curto' ? 75 : 230;
    stroke(g, [[x, y + 6], [x, y - L]], 30); stroke(g, [[x, y + 6], [x, y - L]], 17, '#f2d070');
    if (p.palito === 'curto') stroke(g, [[x - 8, y - L - 4], [x + 2, y - L - 14], [x + 9, y - L - 2]], 6);
    ell(g, x, y, 21, 21, skin, 9);
  }
  if (p.balde !== undefined && p.balde !== null && p.balde !== false) { // [022] balde de madeira seguro pela alça com as duas mãos; p.balde = 0 cheio e em pé; até 1 virado para a direita, despejando a água num arco
    const vira = typeof p.balde === 'number' ? p.balde : 0, x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 + 100, r = vira * 1.8;
    g.save(); g.translate(x, y); g.rotate(r);
    stroke(g, [[-60, -40], [0, -100], [60, -40]], 16); stroke(g, [[-60, -40], [0, -100], [60, -40]], 7, '#8a6a44');
    g.beginPath(); g.moveTo(-64, -50); g.lineTo(64, -50); g.lineTo(50, 60); g.lineTo(-50, 60); g.closePath();
    g.fillStyle = '#a8743a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    for (const yy of [-22, 36]) stroke(g, [[-60 + (yy + 50) * 0.12, yy], [60 - (yy + 50) * 0.12, yy]], 9, '#5a5a62');
    stroke(g, [[-20, -44], [-16, 56]], 4, '#7a4a20'); stroke(g, [[22, -44], [18, 56]], 4, '#7a4a20');
    if (vira < 0.3) ell(g, 0, -50, 62, 13, '#5aa8e8', 6);
    g.restore();
    if (vira > 0.3) { // a água sai pela boca do balde, num arco para a direita
      const k = Math.min(1, (vira - 0.3) / 0.45), mx = x + Math.sin(r) * 50, my = y - Math.cos(r) * 50;
      for (let i = 0; i < 9; i++) { const u = i / 8, px = mx + 20 + u * 170 * k, py = my + u * u * 190 * k - Math.sin(u * Math.PI) * 26 * k; ell(g, px, py, 24 - i * 1.4, 17 - i, '#6ab8f0', 5); }
    }
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.caixa) { // [018] caixote de carga de madeira seguro com as duas mãos
    const x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 40;
    g.beginPath(); g.roundRect(x - 95, y - 80, 190, 150, 8); g.fillStyle = '#b07838'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    for (const k of [-40, 10]) stroke(g, [[x - 95, y + k], [x + 95, y + k]], 6, '#7a4a20');
    stroke(g, [[x - 85, y - 70], [x + 85, y + 60]], 8, '#7a4a20');
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.vaso) { // [021] vaso de barro quebrado: uma metade em cada mão, a quebra virada para dentro
    for (const [m, sd] of [[hl, -1], [hr, 1]]) { const x = m[0] - sd * 8, y = m[1] - 46;
      g.beginPath(); g.moveTo(x - sd * 8, y - 64); g.quadraticCurveTo(x + sd * 78, y - 56, x + sd * 70, y + 18); g.quadraticCurveTo(x + sd * 46, y + 66, x - sd * 8, y + 62);
      g.lineTo(x + sd * 10, y + 34); g.lineTo(x - sd * 12, y + 8); g.lineTo(x + sd * 8, y - 22); g.lineTo(x - sd * 10, y - 44); g.closePath();
      g.fillStyle = '#c8683a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
      stroke(g, [[x + sd * 6, y - 30], [x + sd * 62, y - 26]], 6, '#8a3a1a');
      g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(x + sd * 46, y - 6, 8, 18, 0.2 * sd, 0, 7); g.fill();
      ell(g, m[0], m[1], 19, 19, skin, 9); }
  }
  if (p.palmas) { // [038] palmas abertas viradas para quem vê (dedos para cima): true = as duas, 'e' ou 'd'; p.marcas 0..1 = marca pequena e suave no meio da palma (sem sangue, sem ferida aberta)
    const palma = (x, y, sd) => {
      const F = [[-17, -22, -22, -54], [-6, -26, -8, -64], [6, -26, 7, -63], [17, -22, 21, -50]], T = [[-sd * 20, 2], [-sd * 44, -20]];
      for (const [a, b, c, d] of F) stroke(g, [[x + a, y + b], [x + c, y + d]], 25);
      stroke(g, [[x + T[0][0], y + T[0][1]], [x + T[1][0], y + T[1][1]]], 26);
      ell(g, x, y, 31, 33, INK, 0);
      for (const [a, b, c, d] of F) stroke(g, [[x + a, y + b], [x + c, y + d]], 13, skin);
      stroke(g, [[x + T[0][0], y + T[0][1]], [x + T[1][0], y + T[1][1]]], 14, skin);
      ell(g, x, y, 26, 28, skin, 0);
      arc(g, x + sd * 4, y + 6, 16, 12, 200, 300, 3, dk(skin, .22));
      if (p.marcas > 0) { g.save(); g.globalAlpha = Math.min(1, p.marcas);
        ell(g, x, y - 2, 11, 12, mix(skin, '#f6e6dc', .45), 0); ell(g, x, y - 2, 6, 7, mix(skin, '#9a5a56', .45), 0); g.restore(); }
    };
    if (p.palmas === true || p.palmas === 'e') palma(hl[0], hl[1], -1);
    if (p.palmas === true || p.palmas === 'd') palma(hr[0], hr[1], 1);
  }
  if (p.maoDeitada) { // [082 revisão] a mão DEITADA sobre o peito, de dorso para quem vê: os dedos juntos apontam para o meio do peito (nunca a palma de frente, que lê como "oi"/"juro")
    const deitada = (x0, y, sd) => { const d = -sd, x = x0 + d * 12;   // os dedos para DENTRO (para o meio do corpo); [082 revisão 3] a mão um pouco para dentro, longe do cabelo
      g.beginPath(); g.moveTo(x - d * 14, y - 18); g.lineTo(x + d * 30, y - 20); g.quadraticCurveTo(x + d * 50, y - 12, x + d * 48, y + 2); g.quadraticCurveTo(x + d * 46, y + 14, x + d * 28, y + 16); g.lineTo(x - d * 14, y + 18); g.quadraticCurveTo(x - d * 26, y, x - d * 14, y - 18); g.closePath();
      g.fillStyle = skin; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
      for (const k of [-7, 3]) stroke(g, [[x + d * 20, y + k], [x + d * 42, y + k + 1]], 3, dk(skin, .28));   // as juntas dos dedos (dorso)
      ell(g, x - d * 6, y - 22, 9, 7, skin, 5); };                                     // o polegar por cima
    if (p.maoDeitada === 'e') deitada(hl[0], hl[1], -1); if (p.maoDeitada === 'd') deitada(hr[0], hr[1], 1);
  }
  // [081] p.carta portado de 076-galatas3/toon2.js
  if (p.carta === 'rolo') { // [076 revisão 2] a carta ENROLADA, na horizontal, segura pelas duas pontas (oferecida): cilindro claro com as tampas e um cordão
    const y = (hl[1] + hr[1]) / 2 - 8, x0 = hl[0] - 22, x1 = hr[0] + 22;
    g.beginPath(); g.roundRect(x0, y - 20, x1 - x0, 40, 18); const gr = g.createLinearGradient(0, y - 20, 0, y + 20); gr.addColorStop(0, '#fbf0cf'); gr.addColorStop(1, '#e2cc98'); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (const x of [x0, x1]) ell(g, x, y, 10, 20, '#8a5a2a', 6);
    stroke(g, [[(x0 + x1) / 2 - 6, y - 20], [(x0 + x1) / 2 + 6, y + 20]], 7, '#b8402a');   // o cordão
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  } else   if (p.carta) { // [076] a CARTA: rolo EM BRANCO (sem letras nem traços de escrita), um cabo de madeira em cada mão; o pergaminho fica entre as mãos
    //   (fechado = os dois cabos encostados). Os cabos são desenhados NA mão (regra 93: o objeto encosta na mão sempre)
    const yA = hl[1] - 6, yB = hr[1] - 6, top = Math.min(yA, yB) - 48, bot = Math.max(yA, yB) + 48;
    if (hr[0] - hl[0] > 46) { g.beginPath(); g.moveTo(hl[0], yA - 48); g.lineTo(hr[0], yB - 48); g.lineTo(hr[0], yB + 48); g.lineTo(hl[0], yA + 48); g.closePath();
      const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, '#f8ecc8'); gr.addColorStop(1, '#e8d4a0'); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
    for (const [x, y] of [[hl[0], yA], [hr[0], yB]]) { g.beginPath(); g.roundRect(x - 14, y - 58, 28, 116, 12); g.fillStyle = '#e2cc98'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
      for (const s of [-1, 1]) { g.beginPath(); g.roundRect(x - 9, y + s * 66 - 9, 18, 18, 5); g.fillStyle = '#8a5a2a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.tabua) { // [078] a TABUINHA de cera: moldura de madeira, cera escura e RABISCOS ONDULADOS claros (sem letras nem números, regra 20).
    //   T.mao 'd' = apoiada na palma DIREITA (hr) e escrita pela mão ESQUERDA; senão, na palma esquerda e escrita pela direita. T.k 0..1 = quanto já foi escrito;
    //   T.estilete: 'tabua' (preso na moldura) | 'mao' (na mão que escreve); T.escreve: o braço que escreve é desenhado POR CIMA da tabuinha
    const T = p.tabua, dir = T.mao === 'd', P0 = dir ? hr : hl, G = dir ? tabuaGeoD(P0[0], P0[1]) : tabuaGeo(P0[0], P0[1]);
    g.beginPath(); g.roundRect(G.x0, G.y0, G.w, G.h, 10); g.fillStyle = '#9a6030'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.roundRect(G.x0 + 15, G.y0 + 15, G.w - 30, G.h - 30, 5); g.fillStyle = '#3e2a1c'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#24160c'; g.stroke();
    const k = Math.max(0, Math.min(1, T.k || 0));
    for (let r = 0; r < TAB_LIN; r++) { const f = Math.max(0, Math.min(1, k * TAB_LIN - r)); if (f <= 0) break; const pts = [], L = G.xb - G.xa;
      for (let s2 = 0; s2 <= f * L + 0.01; s2 += 3) pts.push([G.xa + s2, G.y0 + 34 + r * 28 + onda(s2, r)]); if (pts.length > 1) stroke(g, pts, 6, '#f2dca8'); }
    if (T.estilete !== 'mao') { const sx0 = dir ? G.x0 + 14 : G.x0 + G.w - 70; stroke(g, [[sx0, G.y0 + 4], [sx0 + 56, G.y0 + 4]], 14); stroke(g, [[sx0, G.y0 + 4], [sx0 + 56, G.y0 + 4]], 7, '#e8d098'); }
    ell(g, P0[0], P0[1], 19, 19, skin, 9);   // a palma sob a borda de baixo (por cima da madeira)
    if (T.escreve || T.estilete === 'mao') { const sd = dir ? -1 : 1, sx = dir ? 214 : 386, a1 = dir ? -(p.armL ?? 0.2) : (p.armR ?? 0.2), a2 = dir ? a1 - (p.bendL ?? 0.12) : a1 + (p.bendR ?? 0.12);
      const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, hx = ex + Math.sin(a2) * 120, hy = ey + Math.cos(a2) * 120;
      if (T.escreve) limb(g, [[sx, 455], [ex, ey], [hx, hy]], robe, 30);
      if (T.estilete === 'mao') { const tx = hx - sd * TAB_MAO[0], ty = hy - TAB_MAO[1]; stroke(g, [[hx + sd * 8, hy + 10], [tx, ty]], 14); stroke(g, [[hx + sd * 8, hy + 10], [tx, ty]], 7, '#e8d098'); }
      ell(g, hx, hy, 19, 19, skin, 9); }
  }
  if (p.palmaLado) { // [077 revisão] "não espalhem": a palma em pé, DE LADO (virada para quem está ao lado), à frente do meio do peito; nunca de frente para a lente (lê "oi")
    const [x, y] = p.palmaLado === 'e' ? hl : hr, sd = p.palmaLado === 'e' ? -1 : 1;
    g.beginPath(); g.moveTo(x - 13, y + 18); g.quadraticCurveTo(x - 16, y - 30, x - 4, y - 46); g.quadraticCurveTo(x + 8, y - 50, x + 12, y - 36); g.quadraticCurveTo(x + 16, y - 6, x + 12, y + 18); g.closePath();
    g.fillStyle = skin; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    stroke(g, [[x - sd * 2, y - 40], [x - sd * 2, y - 8]], 3, dk(skin, .3));                 // a junta dos dedos (a mão vista pela borda)
    ell(g, x - sd * 14, y - 4, 10, 13, skin, 7);                                                 // o polegar, do lado da câmera
  }
  if (p.concha) { // [062 · regra 32] RECEBER: mãos em concha com as palmas PARA CIMA. A mão vista de frente vira uma tigela rasa (fundo redondo para baixo),
    // com a borda de cima clara (a palma aberta) e as pontas dos dedos na borda de fora. Nunca a palma virada para a câmera (que lê como "não").
    const concha = (x, y, sd) => {
      g.beginPath(); g.moveTo(x - 36, y - 10); g.quadraticCurveTo(x, y + 48, x + 36, y - 10); g.closePath();
      g.fillStyle = skin; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
      ell(g, x, y - 10, 34, 10, mix(skin, '#fff4e4', .35), 6);                       // a palma aberta, vista quase de lado
      for (let i = 0; i < 3; i++) ell(g, x + sd * (34 - i * 3), y - 14 + i * 10, 9, 7, skin, 5);   // pontas dos dedos na borda de fora
      ell(g, x - sd * 30, y - 4, 10, 8, skin, 5);                                    // o polegar do lado de dentro
    };
    if (p.concha !== 'd') concha(hl[0], hl[1], -1); if (p.concha !== 'e') concha(hr[0], hr[1], 1);   // [066] 'e' | 'd' = uma mão só
  }
  if (p.lado > 0) { // [038] mostrar o lado: a túnica afastada um pouco do lado direito do desenho, com uma marquinha suave (sem sangue); a mão direita segura a dobra
    const k = Math.min(1, p.lado), x = 352, y = 590;
    g.save(); g.globalAlpha = k;
    g.beginPath(); g.ellipse(x, y, 30, 52, 0.12, 0, 7); g.fillStyle = mix(skin, '#ffffff', .08); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(x + 2, y - 2, 4, 12, 0.2, 0, 7); g.fillStyle = mix(skin, '#9a5a56', .4); g.fill();
    g.beginPath(); g.moveTo(x + 18, y - 54); g.quadraticCurveTo(x + 52, y, x + 22, y + 54); g.quadraticCurveTo(x + 38, y, x + 18, y - 54); g.closePath(); g.fillStyle = dk(robe, .22); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    g.restore();
  }
  if (p.dedoE) { // [050] dedo indicador da mão ESQUERDA, na direção do antebraço (apontar para a esquerda da tela)
    const a2 = -(p.armL ?? 0.2) - (p.bendL ?? 0.12), dx = Math.sin(a2), dy = Math.cos(a2);
    stroke(g, [[hl[0] + dx * 10, hl[1] + dy * 10], [hl[0] + dx * 50, hl[1] + dy * 50]], 24); stroke(g, [[hl[0] + dx * 10, hl[1] + dy * 10], [hl[0] + dx * 50, hl[1] + dy * 50]], 12, skin);
    ell(g, hl[0], hl[1], 19, 19, skin, 9);
  }
  if (p.dedo) { // [038] dedo indicador esticado da mão direita, na direção do antebraço (apontar, tocar)
    const a1 = p.armR ?? 0.2, a2 = a1 + (p.bendR ?? 0.12), dx = Math.sin(a2), dy = Math.cos(a2);
    stroke(g, [[hr[0] + dx * 10, hr[1] + dy * 10], [hr[0] + dx * 50, hr[1] + dy * 50]], 24); stroke(g, [[hr[0] + dx * 10, hr[1] + dy * 10], [hr[0] + dx * 50, hr[1] + dy * 50]], 12, skin);
    ell(g, hr[0], hr[1], 19, 19, skin, 9);
  }
  if (p.maoAlheia && !p.maoAlheia.topo) { // [032→038] a mão de outra pessoa pousada neste corpo (ex.: no ombro, na cabeça), desenhada por cima: { de: [x,y], ate: [x,y], pele, manga }
    const m = p.maoAlheia; limb(g, m.cot ? [m.de, m.cot, m.ate] : [m.de, m.ate], m.manga, 30); ell(g, m.ate[0], m.ate[1], 21, 19, m.pele, 9);   // [047] m.cot = cotovelo (braço dobrado, não régua)
  }
  const desenhaPao = () => { // [066] (p.paoFrente: desenhado DEPOIS do rosto, na frente da barba) · [021] pão redondo: 'inteiro' nas duas mãos, 'metades' (uma em cada mão), 'metade' (direita) ou 'metadeE' (esquerda)
    const K = p.paoK || 1;   // [066] pão maior (objeto-chave ≥ 10% da altura)
    const pao = (x, y, sd) => { g.save(); g.translate(x, y); g.scale(K, K); pao0(0, 0, sd); g.restore(); };
    const pao0 = (x, y, sd) => {
      if (!sd) { ell(g, x, y, 66, 42, '#d89a4a', 9); g.fillStyle = 'rgba(255,240,200,.45)'; g.beginPath(); g.ellipse(x - 18, y - 14, 22, 9, -0.2, 0, 7); g.fill(); return; }   // [027] sem os riscos (pareciam carinhas)
      // [066 revisão] a METADE: a face partida (miolo claro, borda irregular) virada para a câmera, dentro da casca; a mão segura a ponta de FORA
      //   (x, y) = a mão; a metade vai para DENTRO (d = −sd), sem mão entre as duas metades e sem fenda escura no meio
      const d = -sd, c = p.paoNaMao ? x : x + d * 40, cy = y - 28;   // [066 revisão 2] p.paoNaMao: a metade centrada NA mão (passar de mão em mão sem salto)
      ell(g, c, cy, 44, 40, '#c8843a', 9);                                             // a casca (o corte de um pão redondo: quase um círculo)
      g.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, j = 1 + 0.1 * Math.sin(a * 7 + sd) + 0.06 * Math.sin(a * 13);   // o miolo rasgado
        const px = c + Math.cos(a) * 34 * j, py = cy + 2 + Math.sin(a) * 30 * j; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath();
      g.fillStyle = '#f6e2b0'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#d8b070'; g.stroke();
      for (const [dx, dy, r] of [[-14, -8, 5], [8, -14, 4], [16, 8, 5], [-4, 12, 4], [-20, 8, 3], [20, -6, 3]]) ell(g, c + d * dx, cy + dy, r, r * 0.8, '#e4c48a', 0);
    };
    if (p.pao === 'inteiro') pao((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - 24 * K);
    if (p.pao === 'metades' || p.pao === 'metadeE') pao(hl[0], hl[1], -1);   // [066 revisão] a mão na ponta de fora da metade
    if (p.pao === 'metades' || p.pao === 'metade') pao(hr[0], hr[1], 1);
    ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9);
  };
  if (p.pao && !p.paoFrente) desenhaPao();
  const desenhaCalice = () => { // [066 ← 032] cálice dourado com VINHO ESCURO (roxo-ameixa, sem sangue): 'd' (a mão direita segura a haste), 'e' (esquerda) ou 'maos' (as duas mãos dos lados do bojo)
    const maos = p.calice === 'maos', m = p.calice === 'e' ? hl : hr;
    const x = maos ? (hl[0] + hr[0]) / 2 : m[0], y = maos ? (hl[1] + hr[1]) / 2 + 30 : m[1];   // y = onde a mão segura a haste
    const K = p.caliceK || 1;
    g.save(); g.translate(x, y); g.scale(K, K);
    ell(g, 0, 30, 34, 11, '#c8902e', 8);                                   // o pé
    g.fillStyle = '#c8902e'; g.fillRect(-9, -42, 18, 72); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-9, -42, 18, 72);   // a haste
    g.beginPath(); g.moveTo(-50, -104); g.quadraticCurveTo(-52, -34, 0, -34); g.quadraticCurveTo(52, -34, 50, -104); g.closePath();   // o bojo
    g.fillStyle = shadeGrad(g, -50, -104, 50, -34, '#e8b040', '#a8701e'); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    ell(g, 0, -104, 50, 12, '#4a1a3a', 8);                                 // a boca com o vinho escuro
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-28, -74, 6, 16, 0.2, 0, 7); g.fill();
    stroke(g, [[-44, -86], [44, -86]], 5, '#8a5a14');
    g.restore();
    if (maos) { ell(g, hl[0], hl[1], 19, 19, skin, 9); ell(g, hr[0], hr[1], 19, 19, skin, 9); }
    else ell(g, m[0], m[1], 19, 19, skin, 9);
  };
  if (p.calice && !p.caliceFrente) desenhaCalice();
  if (p.cestaE) { // [047] cesta de pães pendurada no antebraço esquerdo (alça por cima da mão); a mão direita fica livre (p.paoMao)
    const x = hl[0] + 4, y = hl[1] + 58, n = p.cestaE === true ? 3 : p.cestaE;
    const paes = [[-44, -30], [8, -36], [50, -26], [-16, -50]].slice(0, Math.max(0, n));
    for (const [dx, dy] of paes) { ell(g, x + dx, y + dy, 38, 25, '#d89a4a', 8); g.fillStyle = 'rgba(255,240,200,.5)'; g.beginPath(); g.ellipse(x + dx - 10, y + dy - 8, 13, 6, -0.2, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(x - 96, y - 22); g.lineTo(x + 96, y - 22); g.lineTo(x + 72, y + 62); g.lineTo(x - 72, y + 62); g.closePath();
    g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 4; i++) stroke(g, [[x - 110, y - 6 + i * 20], [x + 110, y - 6 + i * 20]], 5, '#7a4a20'); g.restore();
    g.beginPath(); g.moveTo(x - 96, y - 22); g.lineTo(x + 96, y - 22); g.lineTo(x + 72, y + 62); g.lineTo(x - 72, y + 62); g.closePath();   // [047 revisão] refaz o trapézio: sem isso o contorno ia na última listra (barra preta solta)
    g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x - 80, y - 22); g.quadraticCurveTo(x, y - 120, x + 80, y - 22); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#b07838'; g.stroke();
    ell(g, hl[0], hl[1], 19, 19, skin, 9);
  }
  if (p.paoMao && p.paoMao !== p.bracoFrente) { // [066] o pão da mão da frente vai depois do rosto · [047] um pão redondo pequeno na mão ('d' ou 'e'), por baixo dos dedos
    const h = p.paoMao === 'e' ? hl : hr; ell(g, h[0], h[1] - 22, 46, 30, '#d89a4a', 8); g.fillStyle = 'rgba(255,240,200,.5)'; g.beginPath(); g.ellipse(h[0] - 12, h[1] - 32, 15, 6, -0.2, 0, 7); g.fill();
    ell(g, h[0], h[1], 19, 19, skin, 9);
  }
  if (p.coroaChao) { // [018] a coroa tirada, no chão ao lado dos pés
    const x = 470, y = sd >= 0.5 ? 780 : 930;
    path(g, [[x - 60, y + 30], [x - 60, y - 30], [x - 32, y - 4], [x - 12, y - 44], [x + 8, y - 6], [x + 30, y - 44], [x + 50, y - 4], [x + 64, y - 30], [x + 64, y + 30]]);
    g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); ell(g, x + 2, y + 12, 10, 9, '#c0402a', 5);
  }
  if (p.travesseiro) { // [022] travesseiro atrás da cabeça, do lado esquerdo do desenho: com o cartão deitado (roll +90°), fica embaixo da cabeça
    g.beginPath(); g.ellipse(96, 280, 62, 168, 0, 0, Math.PI * 2); g.fillStyle = shadeGrad(g, 40, 150, 160, 420, p.travesseiro === true ? '#c8a060' : p.travesseiro, dk(p.travesseiro === true ? '#c8a060' : p.travesseiro, .3)); g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    stroke(g, [[70, 160], [76, 400]], 5, 'rgba(80,50,20,.45)');
  }
  if (p.cobertor) { // [025] lençol macio sobre o corpo deitado (do peito aos pés): segue a forma da túnica, borda ondulada, dobras suaves
    const c = p.cobertor === true ? '#f4ead8' : p.cobertor;
    const lado = (sd, v) => 300 + sd * (128 + (v - 560) / 415 * 34 + Math.sin(v / 34) * 6);   // largura acompanha a túnica, borda ondulada
    g.beginPath(); g.moveTo(lado(-1, 560), 560);
    for (let v = 560; v <= 940; v += 10) g.lineTo(lado(-1, v), v);
    g.quadraticCurveTo(lado(-1, 940) + 4, 992, 300, 990); g.quadraticCurveTo(lado(1, 940) - 4, 992, lado(1, 940), 940);
    for (let v = 940; v >= 560; v -= 10) g.lineTo(lado(1, v), v);
    g.quadraticCurveTo(300, 540, lado(-1, 560), 560); g.closePath();
    g.fillStyle = shadeGrad(g, 160, 560, 440, 990, c, dk(c, .18)); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
    for (const [u0, u1] of [[235, 225], [300, 306], [362, 372]]) { g.beginPath(); g.moveTo(u0, 640); g.quadraticCurveTo((u0 + u1) / 2 + 14, 790, u1, 930); g.lineWidth = 5; g.strokeStyle = dk(c, .28); g.stroke(); }
    // a dobra do lençol no peito, com a borda ondulada
    g.beginPath(); g.moveTo(lado(-1, 560) - 4, 562); g.quadraticCurveTo(300, 534, lado(1, 560) + 4, 562);
    for (let u = lado(1, 560) + 4; u >= lado(-1, 560) - 4; u -= 12) g.lineTo(u, 604 + Math.sin(u / 11) * 5);
    g.closePath(); g.fillStyle = mix(c, '#ffffff', .45); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  }
  // cabeça (p.aceno = desloca a cabeça para baixo, para assentir)
  if (p.aceno) g.translate(0, p.aceno);
  if (p.nega) g.translate(p.nega, 0);   // [019] balançar a cabeça (não)
  if (p.queixo) { const q = Math.min(1, p.queixo); g.translate(0, 58 * q); g.translate(300, 430); g.scale(1, 1 - 0.06 * q); g.translate(-300, -430); }   // [070 revisão] abaixar a cabeça: o queixo desce até o peito
  if (p.cabeca) { g.translate(300, 430); g.rotate(rad(p.cabeca)); g.translate(-300, -430); }   // [064] a cabeça inclina para o objeto do gesto (bebê, rosto com rosto no abraço); pivô no pescoço
  if (p.rostoLuz && p.rostoHalo) { // [047] (halo no cartão só com p.rostoHalo: o degradê semitransparente grava profundidade e apaga o vizinho — use glow() separado) rosto que brilha suave (Estêvão, cheio de graça): halo quente e macio atrás da cabeça; o rosto fica claro por igual (sem véu por cima)
    const k = Math.min(1, p.rostoLuz), gr = g.createRadialGradient(300, 275, 120, 300, 275, 290); gr.addColorStop(0, `rgba(255,226,150,${.75 * k})`); gr.addColorStop(1, 'rgba(255,226,150,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(300, 275, 290, 0, 7); g.fill(); }
  if (!p.semOrelhas) { ell(g, 152, 300, 22, 32, skin, 10); ell(g, 448, 300, 22, 32, skin, 10); }   // [073] p.semOrelhas (serafim de luz)
  const head = superEll(300, 275, 150, 140, 1.85, 2.3);
  const _rl = Math.min(1, p.rostoLuz || 0);
  fillInk(g, head, shadeGrad(g, 220, 180, 420, 400, mix(skin, '#ffe8c0', .25 * _rl), mix(skin, '#c98a7a', .45 * (1 - 0.8 * _rl))), 0);
  g.save(); path(g, head); g.clip();
  if (D.estilo !== 'careca' && !D.capuz && !D.nemes) {
    g.fillStyle = hair; g.beginPath(); g.moveTo(130, 120); g.lineTo(470, 120); g.lineTo(470, 232);
    g.quadraticCurveTo(420, 196, 340, 208); g.quadraticCurveTo(300, 186, 260, 208); g.quadraticCurveTo(180, 196, 130, 232); g.closePath(); g.fill();
  }
  if (D.barba) {
    g.fillStyle = D.barba; g.beginPath(); g.moveTo(150, 290); g.quadraticCurveTo(165, 440, 300, 448); g.quadraticCurveTo(435, 440, 450, 290);
    g.quadraticCurveTo(425, 375, 362, 362); g.quadraticCurveTo(300, 345, 238, 362); g.quadraticCurveTo(175, 375, 150, 290); g.closePath(); g.fill();
  }
  g.restore();
  if (p.rostoChao) { // [036→041→050] curvada com o rosto para baixo: vemos o alto da cabeça (cabelo cobrindo quase tudo), sem rosto
    g.save(); path(g, head); g.clip(); const cc = D.estilo === 'careca' || !D.cabelo ? mix(skin, '#8a5a40', .15) : hair;
    g.fillStyle = cc; g.beginPath(); g.ellipse(300, 200, 190, 175, 0, 0, Math.PI * 2); g.fill();
    stroke(g, [[300, 70], [296, 230]], 5, dk(cc, .25)); g.restore(); }
  fillInk(g, head, null, 12);
  if (D.capuz) { // aba do capuz por cima da testa
    g.beginPath(); g.moveTo(146, 300); g.quadraticCurveTo(150, 112, 300, 104); g.quadraticCurveTo(450, 112, 454, 300);
    g.quadraticCurveTo(440, 150, 300, 148); g.quadraticCurveTo(160, 150, 146, 300); g.closePath();
    g.fillStyle = D.capuz; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  }
  if (D.nemes) {
    g.save(); g.beginPath(); g.moveTo(146, 290); g.quadraticCurveTo(146, 112, 300, 104); g.quadraticCurveTo(454, 112, 454, 290);
    g.quadraticCurveTo(440, 190, 300, 196); g.quadraticCurveTo(160, 190, 146, 290); g.closePath();
    g.fillStyle = D.nemes[0]; g.fill(); g.save(); g.clip(); g.fillStyle = D.nemes[1]; for (let y = 100; y < 300; y += 40) g.fillRect(100, y, 400, 18); g.restore();
    g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.restore();
    ell(g, 300, 150, 16, 26, '#f2c230', 7);
  }
  if (D.rugas && !p.semRosto) { // [044] rugas de velho: três linhas na testa e pés de galinha nos cantos dos olhos
    for (const [y, w] of [[188, 46], [204, 58], [220, 46]]) arc(g, 300, y + 40, w, 14, 205, 335, 4, dk(skin, .3));
    for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) stroke(g, [[300 + sd * 66, 286 + k * 8], [300 + sd * 80, 284 + k * 14]], 3, dk(skin, .3)); }
  if (!p.semRosto && !p.rostoChao) face(g, 300, 275 - 26 * (p.ergue || 0), p.e || 'neutral', p.blink, p.e === 'ternura' ? Math.max(-1, Math.min(1, (p.cabeca || 0) / 10)) : p.look, p.cima || 0);   // [revisão v65] na ternura o olhar acompanha a inclinação da cabeça (para o bebê)
  if (D.cilios && !p.rostoChao && p.e !== 'reverente') { // cílios e bochechas rosadas (mulheres)   [064] na 'ternura' só as bochechas
    if (p.e !== 'ternura') for (const s of [-1, 1]) { stroke(g, [[300 + s * 52, 270], [300 + s * 66, 256]], 6); stroke(g, [[300 + s * 58, 280], [300 + s * 74, 272]], 6); }
    g.fillStyle = 'rgba(230,110,120,.35)'; g.beginPath(); g.ellipse(222, 334, 26, 14, 0, 0, 7); g.ellipse(378, 334, 26, 14, 0, 0, 7); g.fill();
  }
  if (p.bochecha > 0 && !p.semRosto) { // [066] bochechas cheias (come depressa): duas bolinhas de pele nos lados do rosto
    const k = Math.min(1, p.bochecha);
    for (const sd of [-1, 1]) ell(g, 300 + sd * 96, 330, 28 * k + 4, 24 * k + 3, mix(skin, '#f0a0a0', .3), 6);
  }
  for (const sd of ['e', 'd']) if (p.bracoFrente === sd) { // [066] o braço da frente por cima do rosto (levar o pão ou o cálice à boca), com o que a mão segura
    const h = sd === 'e' ? arm(g, 214, 455, -1, p.armL ?? 0.2, p.bendL ?? 0.12, robe, skin) : arm(g, 386, 455, 1, p.armR ?? 0.2, p.bendR ?? 0.12, robe, skin);
    if (p.paoMao === sd) { ell(g, h[0], h[1] - 22, 46, 30, '#d89a4a', 8); g.fillStyle = 'rgba(255,240,200,.5)'; g.beginPath(); g.ellipse(h[0] - 12, h[1] - 32, 15, 6, -0.2, 0, 7); g.fill(); ell(g, h[0], h[1], 19, 19, skin, 9); }
  }
  if (p.calice && p.caliceFrente) desenhaCalice();   // [066] beber: o cálice por cima do rosto
  if (p.pao && p.paoFrente) desenhaPao();   // [066] o pão na frente da barba comprida
  if (D.capacete) { // capacete de bronze arredondado
    g.beginPath(); g.moveTo(140, 236); g.quadraticCurveTo(150, 96, 300, 92); g.quadraticCurveTo(450, 96, 460, 236); g.closePath();
    g.fillStyle = shadeGrad(g, 180, 100, 420, 240, D.capacete, dk(D.capacete, .35)); g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    g.fillStyle = dk(D.capacete, .2); g.beginPath(); g.roundRect(126, 220, 348, 30, 12); g.fill(); g.lineWidth = 9; g.stroke();
    ell(g, 300, 86, 22, 16, D.penacho || '#c0402a', 8);
  }
  if (D.chapeu) { // chapéu alto e pontudo (profetas de Baal), faixa dourada e um disco de sol
    g.beginPath(); g.moveTo(156, 214); g.quadraticCurveTo(230, 120, 300, 6); g.quadraticCurveTo(370, 120, 444, 214); g.quadraticCurveTo(300, 186, 156, 214); g.closePath();
    g.fillStyle = shadeGrad(g, 200, 20, 420, 220, D.chapeu, dk(D.chapeu, .35)); g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(150, 222); g.quadraticCurveTo(300, 180, 450, 222); g.lineTo(446, 190); g.quadraticCurveTo(300, 152, 154, 190); g.closePath(); g.fillStyle = '#e8b030'; g.fill(); g.lineWidth = 8; g.stroke();
    ell(g, 300, 120, 22, 22, '#ffd040', 7);
  }
  if (D.turbante) { // turbante enrolado (midianitas)
    const TA = D.turbanteAlto ? 50 : 0;   // [024] turbante alto (sacerdote): a cúpula sobe mais
    g.beginPath(); g.moveTo(136, 246); g.quadraticCurveTo(130, 70 - TA * 1.2, 300, 64 - TA); g.quadraticCurveTo(470, 70 - TA * 1.2, 464, 246); g.quadraticCurveTo(300, 196, 136, 246); g.closePath();
    g.fillStyle = shadeGrad(g, 180, 80, 420, 240, D.turbante, dk(D.turbante, .35)); g.fill();
    g.save(); g.clip(); for (let i = 0; i < (D.turbanteAlto ? 5 : 4); i++) { const o = D.turbanteAlto ? -40 : 0; g.beginPath(); g.moveTo(120, 150 + o + i * 34); g.quadraticCurveTo(300, 90 + o + i * 40, 480, 120 + o + i * 34); g.lineWidth = 9; g.strokeStyle = D.turbante2 || dk(D.turbante, .25); g.stroke(); } g.restore();
    g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
    if (D.turbanteAlto) ell(g, 300, 150, 34, 26, D.turbante2, 9); else ell(g, 420, 120, 30, 24, D.turbante2 || dk(D.turbante, .2), 9);
  }
  if (p.funda === 'gira') desenhaFunda(); // girando no alto: por cima da cabeça
  if (D.coroa) { // coroa de ouro do rei
    path(g, [[200, 150], [200, 70], [235, 110], [268, 52], [300, 100], [332, 52], [365, 110], [400, 70], [400, 150]]);
    g.fillStyle = shadeGrad(g, 200, 50, 400, 150, D.coroa, dk(D.coroa, .3)); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    ell(g, 300, 128, 14, 12, '#c0402a', 6); ell(g, 240, 132, 10, 9, '#3a6ac0', 5); ell(g, 360, 132, 10, 9, '#3a6ac0', 5);
  }
  if (p.cinzas) { // [018] cinza espalhada no alto da cabeça (arrependimento)
    g.save(); g.globalAlpha = Math.min(1, p.cinzas);
    for (let i = 0; i < 18; i++) { const x = 175 + ((i * 71) % 250), y = 140 + ((i * 37) % 70) - Math.sin((x - 175) / 250 * Math.PI) * 26; g.fillStyle = i % 2 ? '#8a8a90' : '#b4b4b8'; g.beginPath(); g.ellipse(x, y, 22, 12, i * 0.7, 0, 7); g.fill(); }
    g.restore();
  }
  if (p.alga) { // [018] alga verde pendurada na cabeça (saiu do mar)
    const A = [[190, 160, -0.9], [250, 128, -0.6], [360, 124, 0.6], [420, 160, 0.9]];
    for (const [x, y, r] of A) { const ex = x + Math.sin(r) * 105 + Math.sign(r || 1) * 30, ey = y + Math.cos(r) * 95;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40 * Math.sign(r || 1), (y + ey) / 2, ex, ey); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 32; g.stroke(); g.strokeStyle = '#4aa04a'; g.lineWidth = 20; g.stroke(); }
    ell(g, 300, 128, 90, 34, '#3a8a3a', 9);
  }
  if (p.pingos !== undefined) { // [018] pingos de água caindo do corpo (molhado); p.pingos = fase
    for (let i = 0; i < 7; i++) { const k = (p.pingos + i / 7) % 1, x = [170, 430, 210, 390, 250, 350, 300][i], y = [330, 330, 520, 520, 700, 700, 200][i] + k * 160;
      g.globalAlpha = 1 - k; g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 11, y, x, y + 8); g.quadraticCurveTo(x - 11, y, x, y - 18); g.fillStyle = '#7ac8f4'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    g.globalAlpha = 1;
  }
  if (p.estrelas !== undefined) { // estrelinhas girando em volta da cabeça (tontura, sem ferimento)
    for (let i = 0; i < 5; i++) { const a = p.estrelas * Math.PI * 2 + i / 5 * Math.PI * 2, x = 300 + Math.cos(a) * 170, y = 96 + Math.sin(a) * 34, r = 26;
      const pts = []; for (let k = 0; k < 10; k++) { const b = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; pts.push([x + Math.cos(b) * rr, y + Math.sin(b) * rr]); }
      fillInk(g, pts, '#ffd23a', 6); }
  }
  if (p.brilhoPeito) { // [027 via 031] luz quente e suave no peito ("algo acendido dentro"), por cima da túnica e das mãos
    const k = Math.min(1, p.brilhoPeito), gr = g.createRadialGradient(300, 555, 8, 300, 555, 200);
    gr.addColorStop(0, `rgba(255,248,200,${k})`); gr.addColorStop(0.3, `rgba(255,214,120,${.8 * k})`); gr.addColorStop(1, 'rgba(255,190,90,0)');
    g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(100, 355, 400, 400); g.restore(); }   // [049] só por cima do que já está desenhado (sem halo translúcido fora do corpo, que apagaria o cartão vizinho)
  if (p.suorTesta) { // [033] gotas de suor normais na testa (2 a 3 gotinhas azul-claras, sem cor de sangue); p.suorTesta 0..1 = opacidade
    g.save(); g.globalAlpha = Math.min(1, p.suorTesta);
    for (const [x, y, s] of [[232, 196, 1], [366, 190, 0.85], [300, 176, 0.7]]) { g.beginPath(); g.moveTo(x, y - 20 * s); g.quadraticCurveTo(x + 12 * s, y + 2 * s, x, y + 10 * s); g.quadraticCurveTo(x - 12 * s, y + 2 * s, x, y - 20 * s); g.fillStyle = '#bfe6ff'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(x - 3 * s, y - 2 * s, 2.5 * s, 4 * s, 0, 0, 7); g.fill(); }
    g.restore(); }
  if (p.suor) { const x = 446, y = 214; g.beginPath(); g.moveTo(x, y - 26); g.quadraticCurveTo(x + 16, y + 2, x, y + 12); g.quadraticCurveTo(x - 16, y + 2, x, y - 26); g.fillStyle = '#9ad8ff'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
  if (p.beber) { // mão em concha na boca, com água
    limb(g, [[386, 455], [462, 548], [336, 410]], robe, 30);
    ell(g, 330, 404, 34, 22, skin, 9); ell(g, 330, 396, 24, 9, '#6ab8f0', 0);
    for (let i = 0; i < 3; i++) { const yy = 440 + ((p.beber * 3 + i / 3) % 1) * 160; ell(g, 318 + i * 12, yy, 6, 10, '#6ab8f0', 3); }
  }
  if (p.shofar) { // chifre de carneiro na boca, segurado pela mão direita; p.sopra 0..1 = ondas de som
    const P = [[312, 358], [372, 364], [440, 344], [500, 296], [536, 232]];
    for (let i = 0; i < P.length - 1; i++) { const w = 26 + i * 12; stroke(g, [P[i], P[i + 1]], w + 16); }
    for (let i = 0; i < P.length - 1; i++) { const w = 26 + i * 12; stroke(g, [P[i], P[i + 1]], w, i % 2 ? '#e8d4a0' : '#d9c08a'); }
    ell(g, 545, 214, 40, 26, '#5a3a28', 9, -0.9);
    ell(g, 392, 392, 19, 19, skin, 9);
    if (p.sopra > 0) { g.globalAlpha = Math.min(1, p.sopra); for (let k = 0; k < 3; k++) { const r = 60 + k * 34; arc(g, 545, 214, r, r, -150, -10, 9 - k * 2, '#fff2a0'); arc(g, 545, 214, r, r, -150, -10, 3, INK); } g.globalAlpha = 1; }
  }
  if (p.maoQueixo) { // [041→050] pensando/avaliando: a mão direita fechada sob o queixo, por cima do rosto (cotovelo abaixo do ombro)
    limb(g, [[386, 455], [452, 600], [322, 472]], robe, 30); ell(g, 322, 468, 30, 26, skin, 9); stroke(g, [[302, 456], [342, 456]], 4, dk(skin, .25)); }   // [058 revisão] punho abaixo do queixo, fora da barba
  if (p.maoBoca) { // [035 revisão] espanto: a mão direita sobe e cobre a boca (cotovelo abaixo do ombro), por cima do rosto
    limb(g, [[386, 455], [446, 572], [326, 384]], robe, 30); ell(g, 326, 380, 30, 26, skin, 9); stroke(g, [[306, 368], [346, 368]], 4, dk(skin, .25)); }
  if (p.cheira) { // [016] cheira a manga: braço direito dobrado, manga encostada no nariz
    limb(g, [[386, 455], [480, 560], [352, 348]], robe, 30); ell(g, 352, 348, 26, 20, dk(robe, .15), 8);
  }
  if (p.cochicha) { // [022] cochicho: antebraço dobrado e a mão em concha ao lado da boca
    limb(g, [[386, 455], [486, 500], [404, 366]], robe, 30);
    g.beginPath(); g.ellipse(404, 360, 26, 38, -0.25, 0, 7); g.fillStyle = skin; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    arc(g, 392, 360, 10, 22, 100, 260, 5);
  }
  if (p.silencio) { // dedo nos lábios
    g.fillStyle = skin; g.beginPath(); g.roundRect(312, 322, 24, 74, 12); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    ell(g, 326, 396, 19, 19, skin, 9);
  }
  if (p.maosOutro) { // [022] mãos de outra pessoa pousadas sobre esta figura (ex.: alguém de trás sacudindo quem está deitado): [{ de, ate, manga, pele }]
    for (const m of p.maosOutro) { limb(g, [m.de, m.ate], m.manga, 30); ell(g, m.ate[0], m.ate[1], 21, 21, m.pele, 9); }
  }
  if (p.lagrima) { g.globalAlpha = Math.min(1, p.lagrima); for (const x of [252, 348]) { g.beginPath(); g.moveTo(x, 306); g.quadraticCurveTo(x + 16, 336, x, 346); g.quadraticCurveTo(x - 16, 336, x, 306); g.fillStyle = '#7ac8f0'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); } g.globalAlpha = 1; }
  if (p.choro) { // [025] chorando de verdade: um rio de lágrima saindo de cada olho, descendo pela bochecha, e uma gota caindo
    const k = Math.min(1, p.choro); g.save(); g.globalAlpha = Math.min(1, k * 2);
    for (const s of [-1, 1]) { const x = 300 + s * 40, y0 = 300, y1 = y0 + 90 * k;
      g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * 4, y0); g.quadraticCurveTo(x + s * 14, (y0 + y1) / 2, x + s * 8, y1); g.strokeStyle = INK; g.lineWidth = 22; g.stroke();
      g.beginPath(); g.moveTo(x + s * 4, y0); g.quadraticCurveTo(x + s * 14, (y0 + y1) / 2, x + s * 8, y1); g.strokeStyle = '#8fd4f6'; g.lineWidth = 12; g.stroke();
      const dy = y1 + 14 + ((p.choroFase || 0) % 1) * 40 * k; g.globalAlpha = Math.min(1, k * 2) * (1 - ((p.choroFase || 0) % 1) * 0.6);
      g.beginPath(); g.moveTo(x + s * 8, dy - 22); g.quadraticCurveTo(x + s * 8 + 15, dy + 4, x + s * 8, dy + 12); g.quadraticCurveTo(x + s * 8 - 15, dy + 4, x + s * 8, dy - 22); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
      g.globalAlpha = Math.min(1, k * 2); }
    g.restore();
  }
  if (p.maoAlheia && p.maoAlheia.topo) { // [042] a mão alheia pousada NA CABEÇA (impor as mãos): desenhada depois da cabeça, por cima do cabelo
    if (p.maoAlheia.soPalma) { // [047 revisão 2] só a palma (o braço está no cartão de quem impõe, atrás): grande, cor de pele, aberta sobre o alto da cabeça
      const m = p.maoAlheia, k = Math.min(1, m.k ?? 1), mx = m.ate[0], my = m.ate[1] + 8; g.save(); g.translate(mx, my); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
      for (const d of [-26, -9, 9, 26]) ell(g, d, 18, 10, 15, m.pele, 7);
      ell(g, 0, 0, 42, 24, m.pele, 9); g.restore();
    } else {
    const m = p.maoAlheia, mx = m.ate[0], my = m.ate[1] + 4;
    // [047 revisão] o antebraço para antes da mão (a manga não chega à testa); a palma grande, cor de pele, aberta sobre o alto da cabeça, com os dedos
    const pts = m.cot ? [m.de, m.cot] : [m.de], ult = pts[pts.length - 1], dx = mx - ult[0], dy = my - ult[1], dl = Math.hypot(dx, dy) || 1;
    limb(g, [...pts, [mx - dx / dl * 30, my - dy / dl * 30]], m.manga, 30);
    for (const k of [-24, -8, 8, 24]) ell(g, mx + k, my + 16, 9, 14, m.pele, 7);
    ell(g, mx, my, 38, 22, m.pele, 9);
    }
  }
  if (p.jarro) { // jarro de barro equilibrado na cabeça
    ell(g, 300, 72, 62, 52, '#c8683a', 10); g.fillStyle = '#c8683a'; g.fillRect(272, 4, 56, 30); g.lineWidth = 9; g.strokeStyle = INK; g.strokeRect(272, 4, 56, 30);
    stroke(g, [[250, 70], [350, 70]], 7, '#8a3a1a');
  }
  if (p.shofar) { limb(g, [[386, 455], [470, 520], [392, 392]], robe, 30); hr = [392, 392]; }
  else if (p.silencio) { limb(g, [[386, 455], [430, 560], [326, 386]], robe, 30); hr = [326, 386]; }
  else if (p.frutaBoca) { // fruto na boca, por cima do rosto
    const x = 338, y = 372;
    ell(g, x, y, 36, 34, '#d8323a', 9);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(x - 12, y - 12, 9, 6, -0.5, 0, 7); g.fill();
    if (p.mordida) { g.fillStyle = '#f6eee0'; g.beginPath(); g.arc(x - 30, y - 6, 17, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.arc(x - 30, y - 6, 17, -1.2, 1.3); g.stroke(); }
    ell(g, 352, 412, 19, 19, D.pele, 9);
  }
  if (p.orelha) { // mão em concha atrás da orelha ("não estou ouvindo nada")
    limb(g, [[490, 432], [476, 330]], robe, 30);
    g.beginPath(); g.ellipse(474, 300, 30, 40, 0.15, 0, 7); g.fillStyle = skin; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    arc(g, 462, 300, 14, 24, 100, 260, 6);
  }
  if (p.rubor) { g.fillStyle = `rgba(220,60,70,${Math.min(.9, .55 * p.rubor)})`; g.beginPath(); g.ellipse(218, 330, 34, 18, 0, 0, 7); g.ellipse(382, 330, 34, 18, 0, 0, 7); g.fill(); }
  if (D.barba) { g.fillStyle = D.barba; g.beginPath(); g.ellipse(276, 337, 30, 11, 0.2, 0, Math.PI * 2); g.ellipse(324, 337, 30, 11, -0.2, 0, Math.PI * 2); g.fill(); }
  if (p.manchas > 0) { // manchas claras e suaves nas bochechas, na testa e nas mãos (somem quando p.manchas vai a 0)
    g.save(); g.globalAlpha = Math.min(1, p.manchas);
    const mancha = (x, y, rx, ry, r) => { g.beginPath(); g.ellipse(x, y, rx, ry, r, 0, 7); g.fillStyle = '#f4e4d6'; g.fill(); g.lineWidth = 4; g.strokeStyle = mix(skin, '#8a5a50', .35); g.stroke(); };
    mancha(206, 318, 24, 17, 0.3); mancha(232, 352, 12, 9, -0.2); mancha(394, 312, 20, 15, -0.4); mancha(372, 210, 15, 10, 0.2); mancha(186, 262, 10, 13, 0);
    for (const [x, y] of [hl, hr]) { mancha(x - 6, y - 5, 9, 7, 0.4); mancha(x + 8, y + 7, 6, 5, 0); }
    g.restore();
  }
  if (p.machucado > 0) { // [024] machucado leve: hematoma roxo-claro suave na bochecha e um arranhãozinho na testa (sem sangue)
    g.save(); g.globalAlpha = Math.min(1, p.machucado);
    g.fillStyle = 'rgba(150,100,180,.45)'; g.beginPath(); g.ellipse(384, 318, 30, 22, -0.2, 0, 7); g.fill();
    g.fillStyle = 'rgba(150,100,180,.35)'; g.beginPath(); g.ellipse(384, 318, 18, 12, -0.2, 0, 7); g.fill();
    stroke(g, [[214, 214], [236, 224]], 4, '#b8706a'); stroke(g, [[220, 206], [242, 216]], 4, '#b8706a');
    g.restore();
  }
  if (p.curativo > 0) { // [024] atadura branca em volta da testa; p.curativo 0..1 = quanto já foi enrolado (da esquerda para a direita), com nó no fim
    const k = Math.min(1, p.curativo), x0 = 142, x1 = x0 + 316 * k;
    g.save(); path(g, superEll(300, 275, 158, 148, 1.85, 2.3)); g.clip();
    g.beginPath(); g.moveTo(x0, 214); g.quadraticCurveTo(300, 186, x1, 214 - 10 * Math.sin(Math.PI * k)); g.lineTo(x1, 254); g.quadraticCurveTo(300, 228, x0, 254); g.closePath();
    g.fillStyle = '#fbf8ee'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (let i = 1; i < 6; i++) { const xx = x0 + i * 52; if (xx < x1 - 10) stroke(g, [[xx, 204], [xx + 16, 246]], 4, '#d8d2c4'); }
    g.restore();
    if (k >= 1) { ell(g, 458, 236, 18, 14, '#fbf8ee', 6); stroke(g, [[466, 246], [496, 290]], 20); stroke(g, [[466, 246], [496, 290]], 10, '#fbf8ee'); stroke(g, [[460, 248], [478, 300]], 20); stroke(g, [[460, 248], [478, 300]], 10, '#fbf8ee'); }
  }
  if (p.folha) { // folhas grandes seguradas na frente do corpo
    g.save(); g.globalAlpha = Math.min(1, p.folha);
    for (const [x, y, r, rot] of [[250, 640, 120, -0.4], [350, 660, 125, 0.35], [300, 760, 120, 0]]) {
      g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(r * .75, -r * .2, 0, r); g.quadraticCurveTo(-r * .75, -r * .2, 0, -r); g.closePath();
      g.fillStyle = '#4f9a3e'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); stroke(g, [[0, -r * .85], [0, r * .85]], 5, '#2f6a28'); g.restore();
    }
    g.restore();
  }
  if (p.ronco > 0) { // [058] barriga roncando (fome): três risquinhos curvos de cada lado da barriga, que tremem e piscam; nada de texto
    const k = Math.min(1, p.ronco), f = p.roncoFase || 0;
    g.save(); g.globalAlpha = k;
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
      const on = 0.5 + 0.5 * Math.sin(f * 9 - i * 1.4); if (on < 0.25) continue;
      const x = 300 + sd * (150 + i * 30 + 6 * Math.sin(f * 23 + i)), y = 650;
      g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(x - sd * 40, y, 40 + i * 6, -0.55, 0.55); if (sd < 0) { g.beginPath(); g.arc(x + 40, y, 40 + i * 6, Math.PI - 0.55, Math.PI + 0.55); } g.stroke();
    }
    g.restore();
  }
  g.restore();
}

// [035] o galo (desenhado, sem nenhuma letra): espaço 600 x 600, pés em y ≈ 560, virado para a direita.
// canta 0..1 = pescoço esticado, cabeça para cima, bico aberto e olho fechado; fase = leve balanço das penas do rabo
export function drawGalo(g, canta = 0, fase = 0) {
  const c = Math.max(0, Math.min(1, canta));
  // pernas e pés amarelos
  for (const [x0, x1] of [[262, 250], [318, 324]]) { limb(g, [[x0, 430], [x1, 548]], '#e8a020', 12);
    for (const d of [-26, 0, 26]) stroke(g, [[x1, 548], [x1 + d + 10, 562]], 10, '#e8a020'); }
  // rabo: penas compridas e curvas, verde-escuras e azuladas, com contorno
  const sw = Math.sin(fase) * 6;
  for (const [ang, L, cor] of [[-2.25, 210, '#1f4a36'], [-1.95, 250, '#2a6a44'], [-1.65, 230, '#1e3a5a'], [-1.35, 190, '#2a6a44'], [-2.55, 160, '#3a2a40']]) {
    const x0 = 200, y0 = 340, x1 = x0 + Math.cos(ang) * L * 0.55 + sw, y1 = y0 + Math.sin(ang) * L, xm = x0 - 120, ym = y0 + Math.sin(ang) * L * 0.55;
    g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(xm, ym, x1 - 40, y1 + 40); g.strokeStyle = INK; g.lineWidth = 46; g.stroke();
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(xm, ym, x1 - 40, y1 + 40); g.strokeStyle = cor; g.lineWidth = 28; g.stroke(); }
  // corpo
  ell(g, 290, 372, 128, 96, null, 0);
  g.beginPath(); g.ellipse(290, 372, 128, 96, -0.12, 0, Math.PI * 2); g.fillStyle = shadeGrad(g, 220, 290, 360, 470, '#c4522a', '#8a2e1c'); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  // asa com penas
  g.beginPath(); g.ellipse(270, 384, 82, 52, -0.2, 0, Math.PI * 2); g.fillStyle = '#7a2a1a'; g.fill(); g.lineWidth = 9; g.stroke();
  for (let i = 0; i < 4; i++) arc(g, 238 + i * 22, 398 + i * 4, 20, 14, 20, 160, 5, '#4a1a12');
  // pescoço com penas douradas (sobe e estica quando canta) e cabeça
  const hx = 372 + 26 * c, hy = 232 - 70 * c, rot = -0.55 * c;
  g.beginPath(); g.moveTo(320, 330); g.quadraticCurveTo(330 + 10 * c, 260 - 30 * c, hx - 34, hy + 10); g.lineTo(hx + 30, hy + 20); g.quadraticCurveTo(402, 300, 392, 352); g.closePath();
  g.fillStyle = shadeGrad(g, 320, 200, 400, 350, '#f0a030', '#c8701e'); g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 4; i++) stroke(g, [[340 + i * 14, 300 - i * 6], [352 + i * 14, 330 - i * 4]], 5, '#b85a14');
  g.save(); g.translate(hx, hy); g.rotate(rot);
  // crista vermelha (três bolas) e barbela
  for (const [x, y, r] of [[-26, -44, 20], [-2, -54, 24], [24, -46, 20]]) ell(g, x, y, r, r * 1.15, '#e0302a', 9);
  ell(g, 0, 0, 50, 46, '#f0a030', 11);
  // bico: duas metades (abre quando canta)
  const ab = 0.5 * c;
  g.save(); g.rotate(-ab); g.beginPath(); g.moveTo(40, -16); g.lineTo(92, -2); g.lineTo(42, 6); g.closePath(); g.fillStyle = '#f4c430'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
  g.save(); g.rotate(ab); g.beginPath(); g.moveTo(42, 4); g.lineTo(84, 8); g.lineTo(40, 20); g.closePath(); g.fillStyle = '#e8a820'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
  if (c > 0.3) { g.beginPath(); g.moveTo(44, 4); g.lineTo(80, 4 - 22 * c); g.lineTo(80, 4 + 22 * c); g.closePath(); g.fillStyle = '#5a1e28'; g.fill(); }
  g.beginPath(); g.ellipse(30, 40 + 6 * c, 16, 24, 0.2, 0, Math.PI * 2); g.fillStyle = '#e0302a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // olho (fecha cantando)
  if (c > 0.5) arc(g, 12, -8, 12, 7, 200, 340, 7);
  else { ell(g, 12, -8, 13, 13, '#ffffff', 6); ell(g, 16, -8, 6, 7, INK, 0); }
  g.restore();
}

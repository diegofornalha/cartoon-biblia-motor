// ═════════ [138] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   C1 o CÉU do pôr do sol é DOURADO medido no PIXEL (nunca vermelho-escuro, nunca cinza: pedido do roteiro + regras 23/33);
//   S1 o homem SOZINHO lê "à parte" (o vão na tela até a galera é bem maior que o vão dentro dela);
//   E1 a CRIANÇA tem sempre a MESMA escala (0,72: a régua da regra 157);
//   V1 o ANCIÃO do "se morre" está sempre de OLHOS ABERTOS (olho fechado/piscada ao pôr do sol lê "morto": público infantil, nada de morte encenada)
const CEU_LUM_MIN = 110, CEU_GR_MIN = 0.55, CEU_RB_MIN = 25, APARTE_RAZAO = 1.6, CRIANCA_ESC = 0.72, CRIANCA_TOL = 0.005;
let _ceuOuro = false, _aParte = null, _anciao = null;
function auditoria138(res, vis) {
  // (C1) nos planos do fim de tarde dourado (_ceuOuro), a faixa de CIMA do quadro (a 1% e a 4% da altura, 9 pontos em cada) é céu dourado: lum ≥ 110, G ≥ 0,55 R
  //   (vermelho-escuro tem G baixo) e R − B ≥ 25 (cinza tem R ≈ B) — a média de cada linha, medida no quadro como foi desenhado
  if (_ceuOuro && !_semBrilho) { const c = ceu138(); res.ceu138 = c;
    for (const [nome, [r, g, b]] of c) { const l = 0.299 * r + 0.587 * g + 0.114 * b;
      if (l < CEU_LUM_MIN || g < CEU_GR_MIN * r || r - b < CEU_RB_MIN) { res.caixas.push(`CÉU do pôr do sol não é dourado na ${nome}: rgb(${r.toFixed(0)},${g.toFixed(0)},${b.toFixed(0)}) lum ${l.toFixed(0)} (mín. ${CEU_LUM_MIN}; G/R ${(g / r).toFixed(2)} ≥ ${CEU_GR_MIN}; R−B ${(r - b).toFixed(0)} ≥ ${CEU_RB_MIN}): escuro/vermelho/cinza`); break; } } }
  // (S1) "à parte" (02): o vão na TELA entre a cabeça do homem sozinho e a cabeça mais perto da galera ≥ 1,6 × o maior vão entre as cabeças da própria galera
  if (_aParte) { const cx = k => SPx(rostoCartao(k))[0], xs = _aParte.grupo.map(cx).sort((a, b) => a - b), xk = cx(_aParte.k);
    let dentro = 0; for (let i = 1; i < xs.length; i++) dentro = Math.max(dentro, xs[i] - xs[i - 1]); const fora = Math.min(...xs.map(x => Math.abs(x - xk))), raz = fora / dentro; res.aParte = +raz.toFixed(3);
    if (raz < APARTE_RAZAO) res.caixas.push(`SOZINHO não lê à parte: o vão até a galera é ${raz.toFixed(2)}× o vão dentro dela (< ${APARTE_RAZAO})`); }
  // (E1) a criança, quando aparece, tem a escala 0,72 (±0,005): a mesma régua em todo plano
  if (cards.crianca.m.visible) { const s = cards.crianca.m.scale.x; if (Math.abs(s - CRIANCA_ESC) > CRIANCA_TOL) res.caixas.push(`CRIANÇA com escala ${s.toFixed(4)} (≠ ${CRIANCA_ESC} ± ${CRIANCA_TOL}: muda de tamanho entre planos, regra 157)`); }
  // (V1) o ancião nos planos do "se morre / na morte" (_anciao): olhos abertos no DESENHO (nem expressão de olho fechado, nem piscada) em todo quadro
  if (_anciao) for (const k of _anciao) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue;
    if (OLHO_D(po.e) === 'fechado' || po.blink) res.caixas.push(`ANCIÃO ${k} de OLHOS FECHADOS ('${po.e}'${po.blink ? ', piscando' : ''}): ao pôr do sol lê "morto" (nada de morte encenada)`); }
}
// C1: as duas linhas do alto do quadro (1% e 4% da altura), 9 pontos (média 6×6) de 10% a 90% da largura; a média de cada linha
function ceu138() { R.render(scene, cam); const gl = R.getContext(), n = 6, bb = new Uint8Array(4 * n * n), out = [];
  for (const [nome, fy] of [['linha de 1%', 0.01], ['linha de 4%', 0.04]]) { let r = 0, g = 0, b = 0, c = 0;
    for (let i = 1; i <= 9; i++) { gl.readPixels(Math.round(W * i / 10) - n / 2, Math.round(H * (1 - fy)) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); for (let j = 0; j < bb.length; j += 4) { r += bb[j]; g += bb[j + 1]; b += bb[j + 2]; c++; } }
    out.push([nome, [r / c, g / c, b / c]]); }
  return out; }

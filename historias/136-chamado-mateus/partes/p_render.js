  // [136] TODOS os planos põem as pessoas pelo grp com a MESMA linha do tempo (ONDE_COL / ONDE_MESA, p_pos): quem cai MEIO dentro do quadro em alguma amostra sai do
  //   plano inteiro (visiveisPlano). Efeitos presos a cartões (a moeda na mão, a luz) são POSTOS DEPOIS do P_ do quadro (W11 / regra 198)
  // [136] Jesus fala SEMPRE com o rosto sério aprovado (os olhos abertos do serenoN + a boca falaN); os fariseus com a desconfiança (confuso / falaConfuso: uma
  //   sobrancelha erguida, nunca raiva); quem está AJOELHADO (sobre os calcanhares, as solas à mostra) só com a câmera a ≥ 35° (alto: V1)
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fCf = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const KS_COL = { jesus: 0, mateus: 0 }, posCol = (k, tt) => ONDE_COL(k, tt).p;
  // quem está no _foco é POSTO direto (P_: a AUDIT confere que está inteiro, a ≥ 5% da borda); os outros passam pela escolha do plano (grp: quem cairia MEIO dentro
  //   do quadro em alguma amostra sai do plano inteiro)
  const gPor = (KS, posF, props) => { const outros = Object.keys(KS).filter(k => !_foco.includes(k)); grp(Object.fromEntries(outros.map(k => [k, 0])), Object.fromEntries(outros.map(k => [k, props(k)])), {}, posF);
    for (const k of _foco) if (k in KS) { const q = posF(k, t); P_(k, q[0], q[1], props(k)); } };
  const gCol = (p = {}) => gPor(KS_COL, posCol, k => ({ ...andaK(t, FASE136[k] || 0, ONDE_COL(k, t).k), ...(p[k] || {}) }));
  // [136] a refeição SEM Pedro: o discípulo à mesa é MATEUS (o recém-chamado, o dono da casa); com 7 pessoas a mesa não cabe legível no quadro em pé
  const KS_M = { jesus: 0, mateus: 0, c1: 0, m1: 0, c2: 0, fa1: 0, fa2: 0 }, posMesa = (k, tt) => ONDE_MESA(k, tt).p;
  // a cara de cada um na refeição (o padrão; cada plano muda só o que anima nele) e o olhar: para onde JESUS está na tela (quem está à mesa olha para ele)
  const E_M = { jesus: 'serenoN', mateus: 'alegre', pedro: 'serenoN', c1: 'serenoN', m1: 'serenoN', c2: 'serenoN', fa1: t < 25.0 ? 'serenoN' : 'confuso', fa2: t < 25.1 ? 'serenoN' : 'confuso' };
  const xTela = (P) => proj(P[0], 0.9, P[1])[0];
  const olhaK = (k, alvo, g = 1.6) => clamp((xTela(posMesa(alvo, t)) - xTela(posMesa(k, t))) * g, -0.6, 0.6);
  // [136 rev] quem está à mesa (menos Jesus) ajoelha com as mãos caídas na FRENTE do corpo (o braço reto, nunca o "<"): nas fileiras apertadas a mão do lado
  //   encostava na cabeça do vizinho da frente
  const MAOS_COLO = { ...SOLTO_O, ...ikBaixo(-1, 236, 693), ...ikBaixo(1, 364, 693) }, COLO_K = ['c1', 'mateus', 'm1', 'c2'];
  const gMesa = (p = {}) => { gPor(KS_M, posMesa, k => { const aj = ajMesa(k, t);
    return { e: E_M[k], look: k === 'jesus' ? 0 : olhaK(k, 'jesus'), ...(aj > 0 ? { ajoelhado: aj, solas: true } : {}), ...(COLO_K.includes(k) ? arco(SOLTO_O, MAOS_COLO, aj) : {}), ...andaMesa(k, t), ...(p[k] || {}) }; });
    tiraFora(Object.keys(KS_M)); };
  const altoAt = (al, yaw, d, ang, fov = 40) => camAt(alto(al, yaw, d, ang), al, fov, false);
  const altoMove = (a, b, al, yaw0, yaw1, d0, d1, ang, fov = 40) => camMove(t, a, b, alto(al, yaw0, d0, ang), alto(al, yaw1, d1, ang), al, al, fov);
  COL_G.visible = false; MESA136.visible = false;
  // [136] o CONTRALUZ de quem está AJOELHADO (a cabeça 0,42 m mais baixa e a câmera alta, ≥ 35°): as MESMAS duas peças alongadas do pool 'p' do contraluz herdado,
  //   deitadas (alongadas na HORIZONTAL, razão ≥ 1,6: regra 28) e no peito, para o brilho abrir ATRÁS dos ombros e nunca cobrir o topo da cabeça (regra 13)
  // [136 rev · G9] o brilho NUNCA atravessa o chão: a altura da peça é cortada para o canto de baixo ficar ≥ 0,08 m acima do chão (enterrada, o teste de profundidade do chão
  //   cortava a peça numa linha dura horizontal na linha das solas, o quadro todo: a revisão do 19)
  //   (o caso luzBordaLimite deixa a borda de baixo a 0,04 m: logo abaixo do mínimo de 0,05 m da G9, PRECISA acusar)
  const glowAcima = (tp, x, y, z, s, o, sy) => { const up = V3(0, 1, 0).applyQuaternion(cam.quaternion), rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const syM = (y - (TESTE === 'luzBordaLimite' ? 0.04 : 0.08) - Math.abs(rt.y) * s / 2) * 2 / Math.max(0.05, Math.abs(up.y)); if (syM < 0.15) return null; return glowT(tp, x, y, z, s, o, Math.min(sy, syM)); };
  const contraluzAj = (k, o) => { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 700), 0.30), s = cards[k].m.scale.x, gl = TESTE === 'luzBorda' ? glowT : glowAcima;
    const dy = TESTE === 'luzBorda' ? 0 : 0.42;   // (o centro sobe 0,42 m para a peça inteira caber acima do chão; o caso luzBorda volta a peça baixa, enterrada)
    gl('p', P.x, P.y + dy, P.z, 2.6 * s, 0.75 * o, 1.6 * s); gl('p', P.x, P.y + dy - 0.12, P.z, 3.2 * s, 0.40 * o, 1.9 * s); };
  // quem está INTEIRO fora do quadro (os quatro cantos do cartão, ±0,5 m do centro, do chão ao topo, do MESMO lado de fora) não é desenhado: não está na tela
  //   (as regras de luz/cenário medem quem está à vista; quem cai MEIO dentro já saiu do plano inteiro no visiveisPlano)
  const tiraFora = ks => { const Rr = camR(); for (const k of ks) { if (_foco.includes(k) || !cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k);
    const q = [[-1, 0], [1, 0], [-1, T.y], [1, T.y]].map(([sd, y]) => proj(P.x + Rr.x * 0.5 * sd, y, P.z + Rr.z * 0.5 * sd));
    if (q.every(v => v[0] < -1) || q.every(v => v[0] > 1) || q.every(v => v[1] < -1) || q.every(v => v[1] > 1) || q.every(v => v[2] >= 1)) cards[k].m.visible = false; } };
  // a altura do topo para a escolha do plano: na coletoria, Mateus ajoelhado até o levantar; na refeição, o aj de cada um
  _hTopo136 = t < 16.75 ? (k, tt) => k === 'mateus' ? 1.92 - 0.42 * (1 - ease(tt, ...T_LEV)) : 1.92 : (k, tt) => 1.92 - 0.42 * ajMesa(k, tt);
  // a mão de Mateus nas moedas (01–02): a ESQUERDA, no ponto do tampo visto pelo cartão
  const maoMoedas = (aj = 1) => { poe('mateus', ...ONDE_COL('mateus', t).p); const m = maoConta(t); let [u, v] = MAO_REPOUSO;
    if (m.kr > 0) { const [u1, v1] = naMesa('mateus', m.W, aj); u = lerp(u, u1, m.kr); v = lerp(v, v1, m.kr); } const S0 = bracoPos(SOLTO_O, -1).sh, d0 = Math.hypot(u - S0[0], v - S0[1]), d1 = Math.min(239, d0 + (238 - d0) * clamp((d0 - 215) / 10));
    //   (perto do alcance todo, na pilha e no repouso, o braço vai RETO: o cotovelo fica na linha ombro→mão, nunca o "<" de C1/C2; a mão anda no máximo ~20 px a mais)
    u = S0[0] + (u - S0[0]) * d1 / d0; v = S0[1] + (v - S0[1]) * d1 / d0;
    return { pose: { ...SOLTO_O, ...ikBaixo(-1, u, v) }, leva: m.leva && m.kr > 0.99 }; };
  let _moedaMao = false;
  if (t < 3.00) {
    // ——— 01 · "mateus tá ali, sentado na coletoria de impostos, vida seguindo no automático,": o ABERTO que SITUA: a praça, a mesinha baixa do posto com as moedas
    //      e o saco; Mateus ajoelhado ao lado dela, a mão esquerda pousada na pilha, o rosto CANSADO (as pálpebras pesadas: o automático); a câmera chega devagar ———
    _cena = '01 coletoria'; _foco = ['mateus']; _alt = 0.25;
    amb('cafar'); COL_G.visible = true;
    const al = [MT0[0] - 0.22, 0.5, MT0[1] + 0.05]; altoMove(0, 3.00, al, 10, 8, 4.4, 4.15, 38);
    const mm = maoMoedas();
    gCol({ mateus: { e: 'serenoN', look: -0.25, queixo: 0.15, ajoelhado: 1, solas: true, ...mm.pose } });
  } else if (t < 6.40) {
    // ——— 02 · "cobrando, guardando, cuidando das coisas dele.": mais perto: a mão ESQUERDA pega uma moeda da pilha e a leva até a BOCA do saco (duas idas, cada trajeto
    //      em 0,45–0,5 s), o rosto sereno, de olhos abertos, olhando a mão ———
    _cena = '02 conta'; _foco = ['mateus']; _alt = 0.40;
    amb('cafarC'); COL_G.visible = true;
    const al = [MT0[0] - 0.02, 0.62, MT0[1] + 0.05]; altoMove(3.00, 6.40, al, -14, -11, 2.95, 2.8, 37, 38);
    poe('mateus', ...MT0); _pose.mateus = { aj: 1 }; const mm = maoMoedas(); _moedaMao = mm.leva;
    gCol({ mateus: { e: 'serenoN', look: -0.3, queixo: 0.2, ajoelhado: 1, solas: true, ...mm.pose } });
    _conta136 = { k: 'mateus', idas: IDAS };
  } else if (t < 8.75) {
    // ——— 03 · "aí jesus passa, olha direto pra ele": a câmera FIXA e alta; Jesus vem andando pela praça da direita e PARA à direita de Mateus (nunca na frente dele);
    //      em "olha" (7,48) VIRA a cabeça e os olhos para Mateus (regra 131); Mateus, de cabeça baixa nas moedas, ERGUE o rosto para ele em "pra ele" (8,24) ———
    _cena = '03 passa'; _foco = ['jesus', 'mateus']; _alt = 0.25;
    amb('cafar'); COL_G.visible = true;
    const camF = () => altoAt([COL.x + 1.21, 0.72, -0.75], 55, 4.3, 36, 40); camF(); _camSpec = { a: 6.40, b: 8.75, f: camF };
    const mm = maoMoedas();
    const kv = ease(t, 7.42, 7.82), km = ease(t, 8.05, 8.45);
    gCol({ jesus: { e: 'serenoN', look: lerp(0, -0.6, kv), cabeca: -5 * kv, queixo: 0.12 * kv },
      mateus: { e: 'serenoN', look: lerp(-0.3, 0.55, km), queixo: 0.2 * (1 - km), ergue: 0.15 * km, ajoelhado: 1, solas: true, ...mm.pose } });
    _olhar = { k: 'jesus', lado: -1, a: 7.40, b: 7.85 }; _anda = { ks: ['jesus'], dir: 1 };   // (ele vem de JA para JB: x crescente no mundo, o mesmo sentido em que segue no 06–07)
  } else if (t < 10.62) {
    // ——— 04 · "e, do nada, manda: 'segue-me'.": Jesus de perto, SERENO e sério (nunca sorriso de canto); a palma ESQUERDA para cima, estendida para Mateus (à esquerda,
    //      fora do quadro), sobe em 9,50–9,95 e fica; a boca fala o "segue-me" ———
    _cena = '04 segueme'; _foco = ['jesus']; _alt = 0.40;
    amb('cafarC'); COL_G.visible = true;
    closeA(JB, 8.75, 10.62, 42, 39, 3.35, 3.22, 1.3, 34, 0.0);
    const kp = ease(t, 9.50, 9.95);
    gCol({ jesus: { e: fN(9.95, 10.37), look: -0.6, cabeca: -5, queixo: 0.12, ...arco(SOLTO_O, SEGUE_E, kp), concha: kp > 0.85 ? 'e' : null },
      mateus: { e: 'serenoN', look: 0.55, ergue: 0.15, ajoelhado: 1, solas: true, ...maoMoedas().pose } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 8.75, b: 10.62 }; _aponta136 = { k: 'jesus', sd: -1, alvo: () => V3(MT0[0], 0.9, MT0[1]), desde: 9.95 };
  } else if (t < 12.70) {
    // ——— 05 · "e mateus fica tipo: 'pera…'": Mateus de perto (câmera alta: ele está ajoelhado), olhando para Jesus (à direita, em pé: o rosto um pouco erguido);
    //      o rosto PERPLEXO (as sobrancelhas erguidas) chega em 11,0–11,3, antes do "pera" ———
    _cena = '05 pera'; _foco = ['mateus']; _alt = 0.40;
    amb('cafarC'); COL_G.visible = true;
    const al = [MT0[0] + 0.02, 0.85, MT0[1]]; altoMove(10.62, 12.70, al, -18, -15, 2.7, 2.58, 36, 36);
    gCol({ mateus: { e: t < 11.05 ? 'serenoN' : 'perplexo', look: 0.55, ergue: 0.15, ajoelhado: 1, solas: true, ...maoMoedas().pose } });
  } else if (t < 15.55) {
    // ——— 06 · "e simplesmente levanta na hora, larga o posto": os dois; em "levanta" (13,72) Mateus SE LEVANTA (o ajoelhar ao contrário, 0,45 s: a cabeça sobe) e,
    //      em "larga" (14,91), dá dois passos para longe da mesinha (as moedas e o saco FICAM nela); Jesus vira para o caminho (à direita) e começa a andar (15,05) ———
    _cena = '06 levanta'; _foco = ['mateus']; _alt = 0.25;   // (mais perto, só Mateus: o levantar tem de SUBIR ≥ 15% na tela, G1; Jesus volta no 07)
    amb('cafar'); COL_G.visible = true;
    const camF = () => altoAt([COL.x + 0.88, 0.78, -0.33], 38, 2.90, 36, 40); camF(); _camSpec = { a: 12.70, b: 15.55, f: camF };
    const aj = 1 - ease(t, ...T_LEV), kmao = ease(t, 13.25, 13.70), kj = ease(t, 14.55, 14.95);
    const mm = maoMoedas(aj);
    gCol({ jesus: { e: 'serenoN', look: lerp(-0.6, 0.45, kj), cabeca: -5 * (1 - kj) },
      mateus: { e: t < 13.1 ? 'perplexo' : 'serenoN', look: 0.55, ergue: 0.15 * (1 - ease(t, 13.72, 14.17)), ...(aj > 0.001 ? { ajoelhado: aj, solas: true } : {}), ...reta(mm.pose, SOLTO_O, kmao) } });
    _levanta136 = { k: 'mateus', a: T_LEV[0], b: T_LEV[1] }; _larga136 = { k: 'mateus', desde: T_LARGA136[0] };
    _anda = { ks: ['jesus', 'mateus'], dir: 1 };
  } else if (t < 16.75) {
    // ——— 07 · "e vai atrás.": de lado; Jesus anda para a direita e Mateus ATRÁS dele (à esquerda na tela: S1); a câmera acompanha DEVAGAR (mais devagar que eles:
    //      andam para a direita NA TELA, nunca "de costas": W1); a mesinha com as moedas fica para trás, à esquerda ———
    _cena = '07 vai atras'; _foco = ['jesus', 'mateus']; _alt = 0.25;
    amb('cafar'); COL_G.visible = true;
    const camL = tt => { const u = Math.max(0, tt - 15.70), al = [COL.x + 1.62 + 0.5 * (u - 0.2 * (1 - Math.exp(-u / 0.2))), 1.0, -0.55]; camAt(pos(al, 35, 8.2, 0.5), al, 40, false); };   // (8,2 m: mais aberto que o fim do 06, sem jump cut) LINEAR 0,55 m/s depois de uma partida suave (eles: ~1 m/s)
    camL(t); _camSpec = { a: 15.55, b: 16.75, f: camL };
    gCol({ jesus: { e: 'serenoN', look: 0.45 }, mateus: { e: 'serenoN', look: 0.45 } });
    _anda = { ks: ['jesus', 'mateus'], dir: 1 }; _segue = { lider: 'jesus', ks: ['mateus'], desde: 15.75 };
  } else if (t < 19.00) {
    // ——— 08 · "mais tarde, jesus tá à mesa na casa do mateus,": a REFEIÇÃO no pátio da casa (à tarde, luz quente); Jesus ajoelhado logo atrás da mesa baixa, no meio;
    //      Mateus atrás, à direita (alegre: é a casa dele), os convidados ainda não chegaram: só Jesus e Mateus, o tampo inteiro diante deles; a câmera chega devagar ———
    _cena = '08 mesa'; _foco = ['jesus', 'mateus']; _alt = 0.25;   // [136 rev] a base 0,25 (a revisão: os dois pequenos demais)
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x + 0.07, 0.27, MR_T.z - 0.93]; altoMove(16.75, 19.00, al, 0, 0, 4.02, 3.99, 38);
    gMesa({ jesus: { look: 0.3 }, mateus: { look: -0.45, e: t < 17.80 ? 'serenoN' : 'alegre' } });
  } else if (t < 21.45) {
    // ——— 09 · "e começa a encostar um monte de cobrador de impostos": dois deles chegam ANDANDO pela esquerda, um depois do outro (c1 e,
    //      mais ao fundo, c2), e param de pé, cada um perto do seu lugar ———
    _cena = '09 encostam'; _foco = ['c1', 'c2']; _alt = 0.25;
    amb('cafarW'); MESA136.visible = true;
    const camF = () => altoAt([MR_T.x - 1.15, 0.77, MR_T.z - 2.67], 7, 5.00, 40, 40); camF(); _camSpec = { a: 19.00, b: 21.45, f: camF };
    const kj = ease(t, 19.6, 20.0);
    gMesa({ jesus: { look: lerp(0, -0.5, kj) }, c1: { look: 0.3 }, c2: { look: 0.3 } });
    _anda = { ks: ['c1', 'c2'], dir: 1 }; _grupo = { nome: 'um monte de cobrador', ks: ['c1', 'c2'], n: 2 };
  } else if (t < 22.38) {
    // ——— 10 · "e gente malvista": mais um (m1) chega pela direita, ao fundo, e para ao lado dos outros dois: os TRÊS que chegaram juntos no quadro (a revisão) ———
    _cena = '10 malvista'; _foco = ['m1', 'c1', 'c2']; _alt = 0.25;
    amb('cafarW'); MESA136.visible = true;
    const camF = () => altoAt([MR_T.x - 0.47, 0.66, MR_T.z - 3.02], 0, 4.60, 46, 40); camF(); _camSpec = { a: 21.45, b: 22.38, f: camF };
    gMesa({ jesus: { look: -0.3 }, m1: { look: 0.3 } });
    _anda = { ks: ['m1'], dir: -1 };
  } else if (t < 24.42) {
    // ——— 11 · "todo mundo sentando junto pra ouvir.": os três que chegaram AJOELHAM no lugar (0,45 s cada, desencontrados) e, em "ouvir" (23,84), todos olham para Jesus ———
    _cena = '11 sentando'; _foco = ['c1', 'm1', 'c2']; _alt = 0.25;
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x - 0.62, 0.56, MR_T.z - 2.87]; altoMove(22.38, 23.90, al, 0, 0, 4.60, 4.20, 38);
    gMesa({ jesus: { look: -0.3 } });
    _senta136 = Object.entries(SENTA136).map(([k, [a, b]]) => ({ k, a, b })); _grupo = { nome: 'todo mundo', ks: ['c1', 'm1', 'c2'], n: 3 };
  } else if (t < 27.45) {
    // ——— 12 · "os fariseus veem aquilo e vão nos discípulos, cobrando:": os dois fariseus em pé na rua, ao fundo, à direita; em "veem" (25,04) VIRAM o rosto para a mesa
    //      (a desconfiança: uma sobrancelha erguida, nunca raiva); em "vão" (25,70) andam até Mateus (o discípulo à mesa) e, em "cobrando" (26,78), um deles abre a palma para a mesa ———
    _cena = '12 fariseus'; _foco = ['fa1', 'fa2']; _alt = 0.25;   // (Mateus, o discípulo a quem eles vão, inteiro no quadro: fora do foco, ajoelhado fica < 25%)
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x + 2.14, 0.72, MR_T.z - 3.12]; altoMove(24.42, 27.45, al, -2, -2, 4.73, 4.70, 42);
    const kv = ease(t, 24.95, 25.35), kc = ease(t, 26.55, 26.95);
    gMesa({ fa1: { e: t < 25.0 ? 'serenoN' : 'confuso', look: lerp(0.3, -0.5, kv), cabeca: -5 * kv, ...reta(SOLTO_O, COBRA_E, kc), concha: kc > 0.85 ? 'e' : null }, fa2: { e: t < 25.1 ? 'serenoN' : 'confuso', look: lerp(0.3, -0.5, kv) },
      mateus: { look: lerp(-0.3, 0.45, ease(t, 26.4, 26.8)), e: t < 26.45 ? 'alegre' : 'serenoN' } });
    _anda = { ks: ['fa1', 'fa2'], dir: -1 }; _olhar = { k: 'fa1', lado: -1, a: 24.9, b: 25.4 };
    _aponta136 = { k: 'fa1', sd: -1, alvo: () => V3(MR_T.x, MR_H, MR_T.z), desde: 26.95 };
  } else if (t < 30.75) {
    // ——— 13 · "'por que o mestre de vocês come com cobradores e pecadores?'": o fariseu, de pé ao lado de Mateus, fala para os discípulos com a palma aberta para a mesa
    //      (Jesus à frente, à esquerda; a câmera na linha de Jesus e m1); a desconfiança (falaConfuso), nunca aos gritos ———
    _cena = '13 por que'; _foco = ['fa1', 'jesus', 'mateus']; _alt = 0.20;   // (a fala do fariseu: "come" é citado, não feito no plano)
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x + 0.64, 0.37, MR_T.z - 1.18]; altoMove(27.45, 30.75, al, -7.2, -7.2, 4.95, 4.93, 42);   // (a câmera na linha de Jesus e m1: m1 inteiro atrás dele, nunca meio escondido)
    gMesa({ fa1: { e: fCf(27.55, 30.47), look: -0.5, cabeca: -5, ...COBRA_E }, fa2: { look: -0.5 }, jesus: { look: 0.4 } });
    _falam.push('fa1'); _aponta136 = { k: 'fa1', sd: -1, alvo: () => V3(MR_T.x, MR_H, MR_T.z), desde: 27.45 };
  } else if (t < 32.95) {
    // ——— 14 · "jesus escuta e responde na lata:": Jesus, de mais perto; em "escuta" (31,22) VIRA a cabeça e os olhos para os fariseus (à direita: regra 131), sério e sereno ———
    _cena = '14 escuta'; _foco = ['jesus']; _alt = 0.30;
    amb('cafarW'); MESA136.visible = true;
    const al = [LUG.jesus[0], 0.6, LUG.jesus[1]]; altoMove(30.75, 32.95, al, -8, -6, 3.24, 3.22, 42);   // [136 rev 2] mais aberto: o corte 14 → 15 muda ≥ 20% de tamanho
    const ko = ease(t, 31.15, 31.60);
    gMesa({ jesus: { look: lerp(0, 0.55, ko), cabeca: 5 * ko } });
    _olhar = { k: 'jesus', lado: 1, a: 31.10, b: 31.65 }; _serioJ = { k: 'jesus', a: 30.75, b: 32.95 };
  } else if (t < 35.05) {
    // ——— 15 · "'quem tá bem não precisa de médico; quem tá doente precisa.'": Jesus de perto, firme e sereno, olhando os fariseus (à direita); a palma DIREITA para cima,
    //      à altura do peito, para eles; a mesa inteira no quadro ———
    _cena = '15 medico'; _foco = ['jesus']; _alt = 0.35;   // [136 rev] a mesa inteira no quadro (regras 8/68): 0,35
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x - 0.12, 0.39, MR_T.z - 0.11]; altoMove(32.95, 35.05, al, 18, 18, 3.53, 3.52, 36, 36);   // [136 rev] a mesa inteira no quadro (regras 8/68)
    const kp = ease(t, 33.30, 33.70) * (1 - ease(t, 34.55, 34.95));
    gMesa({ jesus: { e: fN(33.08, 36.26), look: 0.55, cabeca: 5, ...arco(SOLTO_O, FALA_JD, kp), concha: kp > 0.85 ? 'd' : null } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 32.95, b: 35.05 };
  } else if (t < 36.80) {
    // ——— 16 · (contraplano) "…quem tá doente precisa.": o fariseu de perto, de pé, olhando para Jesus (à ESQUERDA na tela: o olhar casado com o dele no 15), desconfiado ———
    _cena = '16 contraplano'; _foco = ['fa1']; _alt = 0.40;
    amb('cafarW'); MESA136.visible = true;
    const al = [FAR2.fa1[0], 1.05, FAR2.fa1[1]]; altoMove(35.05, 36.80, al, -22, -20, 2.9, 2.8, 36, 36);
    gMesa({ jesus: { e: fN(33.08, 36.26) }, fa1: { look: -0.5, cabeca: -4 }, fa2: { look: -0.5 } });
    _contra136 = { de: 'jesus', plano: '15', ks: ['fa1', 'fa2'] };
  } else if (t < 38.25) {
    // ——— 17 · "aí ele ainda solta:": [136 rev 2] JESUS (o sujeito do verbo, regras 6/7), sozinho e inteiro, já falando, sério e sereno, olhando os fariseus (à direita);
    //      de mais à esquerda que o 18 (−50° contra −22°) e mais aberto (≥ 15% de tamanho): o corte 17 → 18 não é jump cut; [136 rev 3] ninguém da mesa no quadro
//      (de −50° c1 e Mateus ficam fora: nenhuma "pilha" sobre a cabeça dele, G10) ———
    _cena = '17 solta'; _foco = ['jesus']; _alt = 0.25;
    amb('cafarW'); MESA136.visible = true;
    const al = [LUG.jesus[0], 0.6, LUG.jesus[1]]; altoMove(36.80, 38.25, al, -50, -50, 3.75, 3.70, 42);
    gMesa({ jesus: { e: fN(36.90, 38.15), look: 0.55, cabeca: 4 } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 36.80, b: 38.25 };
    for (const k of ['mateus', 'c1', 'm1', 'c2', 'fa1', 'fa2']) cards[k].m.visible = false;   // [136 rev 3] de −50° todos os outros ficam FORA do quadro o plano inteiro (o cartão de c1 entrava e saía da conta, fora da tela)
  } else if (t < 42.25) {
    // ——— 18 · "'vai aprender o que é: misericórdia eu quero, não sacrifício.'": Jesus de perto (o outro lado), para os fariseus; em "não sacrifício" um balançar curto
    //      de cabeça (sem gesto de mão); a mesa inteira no quadro ———
    _cena = '18 misericordia'; _foco = ['jesus']; _alt = 0.35;   // [136 rev] a mesa inteira no quadro (regras 8/68): 0,35
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x + 0.12, 0.38, MR_T.z - 0.09]; altoMove(38.25, 42.25, al, -22, -22, 3.32, 3.31, 38, 36);   // [136 rev] a mesa inteira no quadro (regras 8/68)
    gMesa({ jesus: { e: fN(38.33, 41.95), look: 0.55, cabeca: 4, nega: 5 * pulso(t, 41.15, 0.6) * Math.sin(t * 12) } });
    _falam.push('jesus'); _serioJ = { k: 'jesus', a: 38.25, b: 42.25 };
  } else if (t < 46.98) {
    // ——— 19 · "'porque eu não vim chamar justos; vim chamar pecadores.' e fica esse clima de virada,": Jesus (meio corpo); em "vim chamar" (44,07) ele VIRA para quem está à
    //      mesa (à esquerda) com a palma esquerda aberta, macia, e, depois de "pecadores", o rosto de TERNURA; a luz suave do Pai chega atrás dele (Deus só como LUZ) e se recolhe antes do corte ———
    _cena = '19 pecadores'; _foco = ['jesus']; _alt = 0.30;
    amb('cafarW'); MESA136.visible = true;
    const al = [LUG.jesus[0], 0.6, LUG.jesus[1]]; altoMove(42.25, 46.98, al, 3, 1, 3.29, 3.25, 42);   // [136 rev 2] mais aberto que o 18: o corte 18 → 19 muda ≥ 20% de tamanho
    const kv = ease(t, 43.75, 44.20);
    const kp = ease(t, 44.05, 44.50) * (1 - ease(t, 45.30, 45.80));   // [136 rev] a palma ESQUERDA, macia, para quem está à mesa em "vim chamar pecadores"
    gMesa({ jesus: { e: t < 45.35 ? fN(42.33, 45.25) : 'ternura', look: lerp(0.5, -0.5, kv), cabeca: lerp(4, -4, kv), ...arco(SOLTO_O, FALA_JE, kp), concha: kp > 0.85 ? 'e' : null } });
    _falam.push('jesus'); _olhar = { k: 'jesus', lado: -1, a: 43.7, b: 44.25 }; _ternura136 = { k: 'jesus', desde: 45.5 };
    _luzPai = { k: 'jesus', o: ease(t, 44.60, 45.60) * (1 - ease(t, 45.85, 46.85)) };
  } else if (t < 49.78) {
    // ——— 20 · "tipo: na mesa onde ninguém queria sentar junto,": m1 e c1, de perto: o rosto se ABRE (um sorriso pequeno) ———
    _cena = '20 ninguem'; _foco = ['m1', 'c1']; _alt = 0.25;
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x - 0.39, 0.65, MR_T.z - 2.74]; altoMove(46.98, 49.78, al, 0, 0, 3.40, 3.37, 40);
    gMesa({ jesus: { e: 'ternura', look: -0.3 }, c1: { e: t < 47.95 ? 'serenoN' : 'alegre' }, m1: { e: t < 48.25 ? 'serenoN' : 'alegre' }, c2: { e: t < 48.5 ? 'serenoN' : 'alegre' } });
  } else if (t < 51.80) {
    // ——— 21 · "é exatamente onde ele escolhe ficar.": o ABERTO quente: Jesus ajoelhado logo atrás do tampo e, em volta e atrás
    //      dele, c1, Mateus e m1 (c2, mais à esquerda, fica fora do quadro; os fariseus já foram embora); a câmera chega devagar ———
    _cena = '21 ficar'; _foco = ['jesus']; _alt = 0.25;   // [136 rev] o verbo ("escolhe ficar") é de Jesus: a base 0,25
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x, 0.082, MR_T.z - 1.541]; altoMove(49.78, DUR, al, 0, 0, 5.07, 4.97, 38, 40);   // (lente aberta e perto: Jesus, o mais perto, maior que os de trás)
    gMesa({ jesus: { e: 'ternura', look: -0.2 }, c1: { e: 'alegre' }, m1: { e: 'alegre' }, c2: { e: 'alegre' } });
    for (const k of ['fa1', 'fa2']) cards[k].m.visible = false;   // [136 rev 2] os fariseus, ao fundo à direita, ficam FORA do quadro do 21 o plano inteiro (o cartão de fa2 entrava e saía da conta, fora da tela, no empurrar da câmera); aparecem no 22
    _grupo = { nome: 'a mesa', ks: ['c1', 'mateus', 'm1'], n: 3 };
  } else {
    // ——— 22 · (depois de "ficar", 51,78: sem fala) [136 rev 2] o PLANO DE CONJUNTO final do lugar (regras 156/113): todos os que estiveram na casa, Jesus e os
    //      quatro à mesa e, ao fundo, de pé, os dois fariseus; nenhum verbo cai aqui (o "ele escolhe ficar" fica no 21), daí a base menor ———
    _cena = '22 todos'; _foco = ['jesus']; _alt = 0.10;   // [136 rev 2] o plano de conjunto SEM FALA (decisão da coordenação; o precedente é o 25 da v131, 0,15): com os sete inteiros Jesus fica em ~11%
    amb('cafarW'); MESA136.visible = true;
    const al = [MR_T.x + 0.484, -0.085, MR_T.z - 2.103]; altoMove(51.80, DUR, al, 0, 0, 6.95, 6.93, 48, 44);   // (os sete inteiros, ≥ 5% das bordas; a câmera alta (48°) tira as mãos de c2 da cabeça de c1)
    gMesa({ jesus: { e: 'ternura', look: -0.2 }, c1: { e: 'alegre' }, m1: { e: 'alegre' }, c2: { e: 'alegre' }, mateus: { e: 'alegre' } });
    _grupo = { nome: 'todos', ks: ['c1', 'mateus', 'm1', 'c2', 'fa1', 'fa2'], n: 6 };
  }
  // a MOEDA que a mão de Mateus leva da pilha à boca do saco: presa à mão DESENHADA deste quadro (frente do cartão)
  if (_moedaMao && cards.mateus.m.visible) { const [hu, hv] = bracoPos(_pose.mateus.arms, -1).mao, P = frente(poseCartao('mateus', hu, hv - 8), 0.04); MOEDA_MAO.visible = true; MOEDA_MAO.position.copy(P); MOEDA_MAO.rotation.set(1.2, 0.3, 0); }
  // o SACO de pano na mesinha da coletoria (o adereço desenhado, de pé no tampo)
  if (COL_G.visible) poeAdereco(SACO136, SACO_P.clone().add(V3(0, 0.128, 0)), L);   // (o centro do desenho: a base dele no tampo)
  // a LUZ DO PAI (coluna larga + poça + contraluz atrás dos ombros), POSTA depois do P_ do quadro (regra 198)
  if (_luzPai && cards[_luzPai.k].m.visible && _luzPai.o > 0.01) { const oL = _luzPai.o * (TESTE === 'luzFraca' ? 0.71 : 1);
    colunaSobre(_luzPai.k, oL); contraluzAj(_luzPai.k, oL);
    // a POÇA: o chão 0,35 m à frente dele fica atrás da borda da mesa baixa; a peça achatada vai no RAIO da câmera até esse ponto, 0,45 m acima do chão (por cima
    //   do tampo, nada a tampa): na tela, a luz cai exatamente ali, na borda da mesa diante dele
    const P = cards[_luzPai.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35), M = V3(P.x + d.x, 0.05, P.z + d.z);
    const Cd = cam.position.clone().sub(M).normalize(), G = M.clone().addScaledVector(Cd, 0.40 / Math.max(0.2, Cd.y));
    glowAcima('p', G.x, G.y, G.z, 1.5, 0.60 * oL, 0.45); }

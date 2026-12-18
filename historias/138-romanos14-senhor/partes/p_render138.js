  // ——— [138] ajudantes do quadro (de 133/128/123, aprovados: nenhum recurso novo de desenho, regra 191) ———
  _contra138 = null; _linha = null; _anda138 = null; _ceuOuro = false; _aParte = null; _anciao = null;
  const semChao = () => { if (!globalThis.GLOW_NO_CHAO) glowSemChao(); };   // (o caso 'glowChao' desliga isto e PRECISA acusar L5)
  const penaMao = kr => { const Hm = maoW('paulo', 1), P = noRaio(Hm, cam.position.distanceTo(Hm) - 0.06); PENA.visible = true; PENA.position.copy(P); PENA.rotation.set(0, lerp(yawDe(PENA), 0, kr), lerp(-0.45, -0.3, kr)); PENA.translateY(-0.06); PENA.updateMatrixWorld(true); segura('pena', 'paulo', 1, Hm, '#f2eee6'); _escreve = true; };
  const TINT_PEGA = V3(TINT.x, ESCR_H + 0.012 + 0.06, TINT.z);
  const fN = (a, b) => fala(t, a, b, 'falaN', 'serenoN');
  const fP = (a, b) => fala(t, a, b, 'falaPerplexo', 'perplexo');
  const alP = [PQ[0] + 0.25, 1.2, PQ[1]];
  const pulsoAc = (tt, ts, a = 5, d = 0.4) => ts.reduce((s, t0) => s + (tt > t0 && tt < t0 + d ? a * Math.sin(Math.PI * (tt - t0) / d) : 0), 0);
  // a MÃO NO OMBRO de 091/088/133 (aprovada): o caminho da mão pelo ALVO (sobe junto do próprio corpo e só depois vai ao ombro desenhado do outro)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const OD = OMBRO_DES[sd > 0 ? 0 : 1], P = poseCartao(outro, OD[0] + sd * 22, OD[1] - 4).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const s0 = bracoPos(SOLTO_O, sd).mao, mid = [300 + sd * 150, 535], k1 = sm(clamp(k / 0.45)), k2 = sm(clamp((k - 0.45) / 0.55));
    const uu = k < 0.45 ? lerp(s0[0], mid[0], k1) : lerp(mid[0], u, k2), vv = k < 0.45 ? lerp(s0[1], mid[1], k1) : lerp(mid[1], v + pat, k2);
    const D = k >= 1 ? alvo : { ...SOLTO_O, ...ikBaixo(sd, uu, vv) }; if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // o olhar do homem sozinho no 11 (para o contraplano do 12: E2 confere com este mesmo valor)
  const lookS = tt => tt < 26.9 ? 0.35 : lerp(0.35, -0.45, ease(tt, 26.9, 27.3));
  // a galera da rua (vizinha, pobre, fiel) parada no lugar
  const galera3 = (p = {}, base = {}) => { for (const k of ['vizinha', 'fiel']) if (!(p[k] && p[k].fora)) P_(k, ...(p[k] && p[k].em || RG3[k]), { e: 'serenoN', ...base, ...(p[k] || {}) }); };
  // a palma do "você/vem" (regra 58): a palma PARA CIMA estendida na direção de quem é chamado, à altura do peito, o cotovelo baixo
  const VEM_D = { ...SOLTO_O, ...ikBaixo(1, 480, 560) };   // (a palma abre só no fim do caminho: concha em kv > 0,9)
  // a abertura das duas mãos de Jesus ("Senhor de todos"): a OFERTA aprovada de 128 (as palmas para cima, à altura do peito, os cotovelos abaixo do ombro)
  const ABRE_J = { ...SOLTO_O, ...ikBaixo(-1, 95, 526), ...ikBaixo(1, 505, 526), concha: true };   // (a OFERTA de 128 sobe as mãos a v 470: acusa PUNHOS ALTOS EM W da 133; aqui as palmas ficam à altura do cotovelo, abertas para fora)

  if (t < 3.95) {
    // ——— 01 · "Paulo tá ali escrevendo pros romanos, com a cabeça bem firme numa coisa:": a casa à noite, do ALTO e pela DIREITA (a escrivaninha ao lado dele), a câmera
    //      chega devagar; PAULO escreve; em "firme" (2,91) a mão PARA sobre a folha e o rosto se ergue para nós, decidido ———
    _cena = '01 escreve'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 0, 3.95, cAng(alP, 12, 5.35, 20), cAng(alP, 9, 5.0, 18), alP, alP, 38);
    const kp = ease(t, 2.85, 3.3);
    const W0 = escrevePose(Math.min(t, 2.85), 6);
    P_('paulo', ...PQ, { e: 'serenoN', look: lerp(0.45, 0, kp), queixo: 0.3 * (1 - kp), ergue: 0.15 * kp, ...W0 });
    penaNaMao();
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 7.45) {
    // ——— 02 · "ninguém tá vivendo isolado, no modo 'só eu e pronto'.": a RUA de Roma; a GALERA conversa em fileira, atrás e à esquerda (os rostos virados um para o
    //      outro); o HOMEM SOZINHO fica à parte, à frente e à direita, o rosto virado para FORA, para longe deles ———
    _cena = '02 sozinho'; _foco = ['vizinha', 'fiel', 'sozinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX + 0.15, 1.0, 0.3];
    camMove(t, 3.95, 7.45, pos(al, -1, 8.4, 0.7), pos(al, 1, 8.25, 0.7), al, al, 40);
    const ac = pulsoAc(t, [5.95]);
    galera3({ vizinha: { look: 0.4, aceno: ac }, fiel: { look: -0.4 } });
    P_('sozinho', ...SOZ, { e: 'serenoN', look: 0.45 });
    _grupo = { nome: 'galera', ks: ['vizinha', 'fiel'], n: 2, cabecas: true }; _aParte = { k: 'sozinho', grupo: ['vizinha', 'fiel'] };
  } else if (t < 8.9) {
    // ——— 03 · "aí ele chega e manda:": Paulo pela ESQUERDA, mais baixo e de perto; a pena já pousada na escrivaninha, o rosto sai da folha e vem para nós em "chega" (7,95) e a palma
    //      ESQUERDA se abre para cima, para quem ouve, em "manda" (8,46) ———
    _cena = '03 manda'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa();
    camMove(t, 7.45, 8.9, pos(alP, -14, 4.3, 0.1), pos(alP, -11, 4.1, 0.1), alP, alP, 40);
    const ku = ease(t, 7.8, 8.25), kp = ease(t, 8.15, 8.6);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.45 * (1 - ku), queixo: 0.3 * (1 - ku), ergue: 0.1 * ku, ...SOLTO_O, armL: vai(FALA_E, kp).armL, bendL: vai(FALA_E, kp).bendL, ...(kp > 0.85 ? { concha: 'e' } : {}) });
    penaPousada();   // [rev 1] a pena POUSADA na escrivaninha e a mão direita solta (o braço reto na altura do ombro, com a pena no ar, saiu)
    _borda5.push(['a pena', [PENA]], ['o pergaminho', [PERG]]);
  } else if (t < 12.25) {
    // ——— 04 · "'ninguém vive só pra si, e ninguém morre só pra si',": a mesma rua, mais perto e por outro ângulo; câmera FIXA; o FIEL sai da galera e VAI até o homem
    //      sozinho (9,25–10,85); em "ninguém morre" (10,9) abre a palma para cima na direção dele ("vem"); o homem vira o rosto para o fiel (11,0–11,4) e sorri em "si" ———
    _cena = '04 vem'; _foco = ['vizinha', 'fiel', 'sozinho']; _alt = 0.25; _fora = true;
    amb('roma');
    const al = [AX + 0.15, 1.0, 0.3];
    camAt(pos(al, 1, 8.25, 0.7), al, 40);   // (a câmera do fim do 02: o 03 de Paulo fica entre os dois)
    const Pf = andaDe(RG3.fiel, FIEL_JUNTO, FIEL_T[0], FIEL_T[1], t), anda = t > FIEL_T[0] && t < FIEL_T[1];
    const kv = ease(t, 10.95, 11.4), kl = ease(t, 11.0, 11.4);
    galera3({ fiel: { fora: true }, vizinha: { look: 0.45, e: t < 11.6 ? 'serenoN' : 'alegre' } });
    P_('fiel', ...Pf, { e: t < 11.5 ? 'serenoN' : 'alegre', look: 0.4, ...(anda ? passo(t, ANDA_F) : {}), ...(t > FIEL_T[1] ? { ...vai(VEM_D, kv), ...(kv > 0.9 ? { concha: 'd' } : {}) } : {}) });
    P_('sozinho', ...SOZ, { e: t < 11.6 ? 'serenoN' : 'alegre', look: lerp(0.45, -0.45, kl), cabeca: -3 * kl });
    if (anda) _anda138 = { ks: ['fiel'], de: RG3.fiel, para: FIEL_JUNTO, t0: FIEL_T[0], t1: FIEL_T[1] };
    _grupo = { nome: 'comunidade', ks: ['vizinha', 'fiel', 'sozinho'], n: 3, cabecas: true };
  } else if (t < 14.45) {
    // ——— 05 · "tipo assim, sem rodeio. e ele:": Paulo de frente, de perto, a pena já no tinteiro; acena FIRME (sem raiva) em "sem rodeio" (13,29) ———
    _cena = '05 rodeio'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a5 = [PQ[0] + 0.28, 1.2, PQ[1]]; camMove(t, 12.25, 14.45, pos(a5, 4, 4.5, 0.0), pos(a5, 2, 4.25, 0.0), a5, a5, 36); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0, ergue: 0.1, aceno: pulsoAc(t, [13.3, 13.62], 6, 0.3) });
  } else if (t < 16.6) {
    // ——— 06 · "'se a gente vive, vive pro Senhor;": a ESTRADA no fim de tarde DOURADO; a CRIANÇA corre até a MÃE (14,75–15,95) e para ao lado dela; a mãe olha para baixo,
    //      para ela, com ternura; as duas sorriem ———
    _cena = '06 vive'; _foco = ['crianca', 'povo2']; _alt = 0.25; _fora = true;
    amb('ouro'); ESC.crianca = 0.72; _ceuOuro = true;
    const al = [(CRI0[0] + MAE[0]) / 2 - 0.05, 0.95, ZE];
    camAt(pos(al, -6, 6.4, 0.9), al, 36);
    const Pc = andaDe(CRI0, CRI, CRI_T[0], CRI_T[1], t), anda = t > CRI_T[0] && t < CRI_T[1], kc = ease(t, 15.8, 16.15);
    P_('crianca', ...Pc, { e: 'alegre', look: 0.3, ergue: 0.25 * kc, ...(anda ? passo(t, ANDA_F * 1.3) : {}) });
    P_('povo2', ...MAE, { e: t < 15.4 ? 'serenoN' : 'ternura', look: -0.4 });
    if (anda) _anda138 = { ks: ['crianca'], de: CRI0, para: CRI, t0: CRI_T[0], t1: CRI_T[1] };
    _grupo = { nome: 'a gente', ks: ['crianca', 'povo2'], n: 2, cabecas: true };
  } else if (t < 18.45) {
    // ——— 07 · "se morre, morre pro Senhor',": mais adiante na mesma estrada, o ANCIÃO de pé, SERENO, olha a luz do fim do dia (o céu dourado), o rosto erguido; o MOÇO
    //      põe a mão no OMBRO dele em "morre" (17,39–17,95). Nada de morte encenada: a velhice serena ———
    _cena = '07 anciao'; _foco = ['povo1', 'moco']; _alt = 0.40; _fora = true;
    amb('ouro'); _ceuOuro = true; _anciao = ['povo1'];
    const al = [(ANC[0] + MOC[0]) / 2, 1.25, ZE];
    camMove(t, 16.6, 18.45, pos(al, 8, 5.2, -0.25), pos(al, 6, 5.0, -0.25), al, al, 36);
    const ko = ease(t, 17.35, 17.95);
    P_('povo1', ...ANC, { e: 'serenoN', look: -0.35, ergue: 0.25, blink: false });
    poe('moco', ...MOC);   // o cartão do moço no lugar ANTES do alvo da mão (regra 198: nada do quadro anterior)
    P_('moco', ...MOC, { e: t < 17.6 ? 'serenoN' : 'alegre', look: -0.6, cabeca: -3, ...maoOmbro('moco', 'povo1', -1, ko, 0, 10) });
    _grupo = { nome: 'o ancião e o moço', ks: ['povo1', 'moco'], n: 2, cabecas: true };
  } else if (t < 20.55) {
    // ——— 08 · "como quem tá colocando tudo na mesma linha.": o plano ABERTO da estrada dourada: a CRIANÇA, a MÃE, o ANCIÃO e o MOÇO na MESMA LINHA da estrada, a câmera
    //      passa devagar ao longo dela ———
    _cena = '08 linha'; _foco = ['crianca', 'povo2', 'povo1', 'moco']; _alt = 0.20; _fora = true;   // [138] 0,20 (só neste plano; nos outros com elenco, 0,25): a CRIANÇA (escala 0,72) na mesma fila dos adultos não passa de ~22%; os adultos ficam ≥ 28%; o plano não tem verbo (é o "como quem" de Paulo)
    amb('ouro'); ESC.crianca = 0.72; _ceuOuro = true; _anciao = ['povo1'];
    const al = [(CRI[0] + MOC[0]) / 2, 0.95, ZE];
    camMove(t, 18.45, 20.55, pos(al, 7, 8.0, -0.2), pos(al, 5, 7.8, -0.2), al, al, 40);
    P_('crianca', ...CRI, { e: 'alegre', look: 0.3, ergue: 0.25 });
    P_('povo2', ...MAE, { e: 'ternura', look: -0.4 });
    P_('povo1', ...ANC, { e: 'serenoN', look: -0.35, ergue: 0.25, blink: false });
    poe('moco', ...MOC);
    P_('moco', ...MOC, { e: 'alegre', look: -0.6, cabeca: -3, ...maoOmbro('moco', 'povo1', -1, 1, 0, 10) });
    _grupo = { nome: 'todos na mesma linha', ks: ['crianca', 'povo2', 'povo1', 'moco'], n: 4, cabecas: true }; _linha = true;
  } else if (t < 22.38) {
    // ——— 09 · "do nada ele crava: 'então,": Paulo do ALTO e pela ESQUERDA; acena firme em "crava" (21,32) e começa a falar em "então" (22,01) ———
    _cena = '09 crava'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    camMove(t, 20.55, 22.38, cAng(alP, -30, 5.3, 19), cAng(alP, -27, 5.0, 18), alP, alP, 38);
    P_('paulo', ...PQ, { e: t < 21.95 ? 'serenoN' : fN(22.01, 22.31), look: 0, ergue: 0.1, aceno: pulsoAc(t, [21.3], 14, 0.45) });
    if (t >= 22.01) _falam.push('paulo');
  } else if (t < 25.3) {
    // ——— 10 · "na vida e na morte, a gente pertence ao Senhor'.": a CRIANÇA, a MÃE e o ANCIÃO lado a lado na estrada dourada (a vida inteira, do pequeno ao velho);
    //      em "pertence ao Senhor" (24,0–24,7) uma LUZ SUAVE cresce ATRÁS de cada um (nunca na frente, nunca disco, nunca tingindo: regras 13/28/194); sorriem ———
    _cena = '10 pertence'; _foco = ['crianca', 'povo2', 'povo1']; _alt = 0.25; _fora = true;
    amb('ouro'); ESC.crianca = 0.72; _anciao = ['povo1'];
    const kl = ease(t, 23.95, 24.75), kd = 0.82 - 0.27 * ease(t, 23.3, 24.75); hemi.intensity *= kd; key.intensity *= kd;   // o fim da tarde escurece um pouco quando a luz chega (a luz soma ≥ 40: L1)
    const al = [(CRI[0] + ANC[0]) / 2 + 0.12, 0.95, ZE];
    camMove(t, 22.38, 25.3, cAng(al, 14, 6.5, 16), cAng(al, 12, 6.38, 16), al, al, 36);
    P_('crianca', ...CRI, { e: 'alegre', look: 0.3, ergue: 0.25 });
    P_('povo2', ...MAE, { e: 'ternura', look: -0.4 });
    P_('povo1', ...ANC, { e: t < 24.5 ? 'serenoN' : 'alegre', look: -0.35, ergue: 0.2, blink: false });   // (V1: o ancião nunca pisca nos planos do "se morre")
    P_('moco', ...MOC_LONGE, { e: 'serenoN', look: -0.4 });
    for (const k of ['crianca', 'povo2', 'povo1']) luzAtras(k, kl); contraluzDe('crianca', kl); contraluzDe('povo1', kl);   // (o contraluz LARGO só nas pontas: o da mãe, no meio, cobria a cabeça da criança; o luzAtras, junto, em todos)
    if (t >= 24.75) _luzMente = { ks: ['crianca', 'povo2', 'povo1'] };
    _grupo = { nome: 'a gente', ks: ['crianca', 'povo2', 'povo1'], n: 3, cabecas: true };
  } else if (t < 28.6) {
    // ——— 11 · "alguém tenta escapar com um 'pera… até na morte?'": a rua; o HOMEM (que estava sozinho) ao lado do fiel, PERPLEXO: em "pera" (26,98) vira o rosto para o
    //      lado (para Paulo, no contraplano do 12), inclina a cabeça e abre a palma ESQUERDA para cima, perguntando ———
    _cena = '11 pera'; _foco = ['sozinho', 'fiel']; _alt = 0.40; _fora = true;
    amb('roma');
    const al = [(FIEL_JUNTO[0] + SOZ[0]) / 2 + 0.03, 1.1, (FIEL_JUNTO[1] + SOZ[1]) / 2];
    camMove(t, 25.3, 28.6, pos(al, 4, 5.4, 0.3), pos(al, 1, 5.15, 0.3), al, al, 36);
    const kp = ease(t, 27.05, 27.5);
    galera3({ fiel: { em: FIEL_JUNTO, look: 0.4 } });
    P_('sozinho', ...SOZ, { e: t < 26.3 ? 'serenoN' : t < 26.98 ? 'perplexo' : fP(26.98, 28.41), look: lookS(t), cabeca: 4 * ease(t, 26.95, 27.35), ...vai(FALA_E, kp), concha: kp > 0.85 ? 'e' : null });
    if (t >= 26.98) _falam.push('sozinho');
    _duvida = { ks: ['sozinho'], desde: 27.0 };
  } else if (t < 33.4) {
    // ——— 12 · "e Paulo fica tipo: 'até, porque é pro Senhor do mesmo jeito'. E ele fecha a conta:": o CONTRAPLANO: Paulo de frente olha para o lado de quem perguntou,
    //      SERENO; a palma ESQUERDA se abre para cima em "até" (30,08) e fica enquanto ele fala; em "fecha" (32,5) a mão direita vai ao rolo e FECHA o pergaminho (o de 123) ———
    _cena = '12 ate'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    { const a12 = [PQ[0] + 0.3, 1.2, PQ[1]]; camMove(t, 28.6, 33.4, pos(a12, 8, 5.2, 0.05), pos(a12, 4, 4.8, 0.05), a12, a12, 36); }
    const kp = ease(t, 29.85, 30.3), kd = ease(t, 31.95, 32.4);
    const ka = ease(t, 32.55, 33.15); pergaminho(1 - 0.82 * ka);
    const Rw = roloD().add(V3(0, 0.05, 0)), ki = ease(t, 32.15, 32.5);
    const NO = { ...SOLTO_O, ...maoNoB('paulo', 1, Rw) }, MID = { ...SOLTO_O, ...ikRamo(1, 450, 600, -1) }, Pd = ki < 0.5 ? reta(SOLTO_O, MID, 2 * ki) : reta(MID, NO, 2 * ki - 1);
    const esq = angMix(vai(FALA_E, kp), SOLTO_O, kd);
    P_('paulo', ...PQ, { e: fN(30.08, 32.08), look: 0.45, ergue: 0.1, ...Pd, armL: esq.armL, bendL: esq.bendL, ...(kp > 0.85 && kd < 0.15 ? { concha: 'e' } : {}) });
    if (t >= 30.08 && t < 32.08) _falam.push('paulo');
    if (t >= 32.5) segura('rolo', 'paulo', 1, maoW('paulo', 1), '#e8d4a4');
    _fechaRolo = { ativo: t >= 32.5, P: Rw };
    _contra133 = { ks: ['paulo'], de: 'sozinho', look: lookS(28.6 - 1 / 30) };
  } else if (t < 36.42) {
    // ——— 13 · "'Cristo morreu e voltou a viver justamente pra ser": o CAMINHO ao amanhecer (o céu azul-escuro clareia para o azul da manhã); JESUS ressuscitado, de pé,
    //      SERENO; em "voltou a viver" (34,3–35,1) a LUZ SUAVE cresce ATRÁS dele (a glória só como luz atrás do cartão: nunca disco, nunca figura). Nenhuma cruz, nenhum túmulo ———
    _cena = '13 cristo'; _foco = ['jesus']; _alt = 0.40; _fora = true;
    amb('noiteM', 'crepus', 0.45 + 0.55 * ease(t, 33.4, 35.6));
    NUVENS.forEach(g => g.visible = false);   // o céu do caminho LIMPO (como em estrelas() da base): a nuvem lilás junto ao halo lia FRANJA NEUTRA no ceu.mjs (35,2–36,4 s)
    closeA(JX, 33.4, 36.42, 6, 2, 4.8, 4.35, 1.3, 34, -0.15);
    const kl = ease(t, 34.3, 35.1);
    P_('jesus', ...JX, { e: 'serenoN', look: 0, ergue: 0.1 * kl });
    luzAtras('jesus', kl); contraluzDe('jesus', kl); semChao();
    if (t >= 35.1) _luzMente = { ks: ['jesus'] };
  } else if (t < 38.4) {
    // ——— 14 · "Senhor dos mortos e dos vivos'.": mais aberto e por outro ângulo; Jesus abre UMA palma para cima (a FALA_E aprovada de Paulo, o cotovelo baixo), em "Senhor"
    //      (36,5–37,0), o rosto erguido e o sorriso (as duas palmas da OFERTA davam W/dar de ombros na auditoria); a luz atrás dele continua ———
    _cena = '14 senhor'; _foco = ['jesus']; _alt = 0.30; _fora = true;
    amb('crepus');
    NUVENS.forEach(g => g.visible = false);   // o mesmo céu limpo do 13 (nenhuma nuvem aparece no corte)
    { const a14 = [JX[0], 1.1, JX[1]]; camMove(t, 36.42, 38.4, pos(a14, 24, 6.6, 0.1), pos(a14, 21, 6.4, 0.1), a14, a14, 36); }
    const ka = ease(t, 36.5, 37.0);
    P_('jesus', ...JX, { e: t < 36.9 ? 'serenoN' : 'alegre', look: 0, ergue: 0.1 + 0.25 * ka, ...vai(FALA_E, ka), concha: ka > 0.85 ? 'e' : null });   // a PALMA aberta para cima (a fala aprovada de Paulo: uma mão, o cotovelo baixo)
    luzAtras('jesus', 1); contraluzDe('jesus', 1); semChao(); _luzMente = { ks: ['jesus'] };
  } else if (t < 41.25) {
    // ——— 15 · "no fim, dá aquele silêncio interno,": Paulo, o rolo fechado na mão, parado; a casa escurece um pouco e uma LUZ SUAVE cresce ATRÁS dele em "silêncio"
    //      (39,9–40,7); o rosto se ergue, sereno ———
    _cena = '15 silencio'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    const kd = ease(t, 38.6, 40.0) * (1 - 0.55 * ease(t, 40.55, 41.25)); hemi.intensity *= 1 - CASA_ESCURO * kd; key.intensity *= 1 - CASA_ESCURO * kd;
    camMove(t, 38.4, 41.25, pos(alP, 12, 6.0, 0.35), pos(alP, 9, 5.5, 0.3), alP, alP, 38);   // [rev 1] yaw 22→19 virou 12→9: a porta escura saiu do quadro (antes ficava fatiada pela borda esquerda)
    const ku = ease(t, 40.1, 40.6), kl = ease(t, 39.85, 40.75);
    P_('paulo', ...PQ, { e: 'serenoN', look: 0.35 * (1 - ku), queixo: 0.25 * (1 - ku), ergue: 0.12 * ku, ...SOLTO_O });
    fechado();
    luzAtras('paulo', kl); contraluzDe('paulo', kl); semChao();
    if (t >= 40.75) _luzMente = { ks: ['paulo'] };
  } else if (t < 44.3) {
    // ——— 16 · "porque não sobra espaço pra fingir que a vida é só individual.": a rua; câmera FIXA; o HOMEM e o FIEL voltam juntos para a GALERA (41,5–43,2) e ele
    //      fica na fileira com eles; todos sorriem, a vizinha acena ———
    _cena = '16 junta'; _foco = ['vizinha', 'fiel', 'sozinho']; _alt = 0.25; _fora = true;
    amb('roma');   // [rev 1] a rua com a MESMA luz do 02/04/11 (a casa do 15 é que devolve a luz antes do corte)
    const al = [AX + 0.12, 1.0, 0.3];
    camAt(pos(al, -6, 8.4, 0.9), al, 40);
    const anda = t > VOLTA_T138[0] && t < VOLTA_T138[1];
    const Pf = andaDe(FIEL_JUNTO, RG3.fiel, VOLTA_T138[0], VOLTA_T138[1], t), Ps = andaDe(SOZ, SOZ_FIM, VOLTA_T138[0], VOLTA_T138[1], t);
    galera3({ fiel: { fora: true }, vizinha: { e: t < 43.0 ? 'serenoN' : 'alegre', look: 0.4, aceno: pulsoAc(t, [43.35]) } });
    P_('fiel', ...Pf, { e: 'alegre', look: -0.3, ...(anda ? passo(t, ANDA_F) : {}) });
    P_('sozinho', ...Ps, { e: 'alegre', look: -0.3, ...(anda ? passo(t, ANDA_F) : {}) });
    if (anda) _anda138 = { ks: ['fiel', 'sozinho'], de: SOZ, para: SOZ_FIM, t0: VOLTA_T138[0], t1: VOLTA_T138[1] };
    _grupo = { nome: 'a galera', ks: ['vizinha', 'fiel', 'sozinho'], n: 3, cabecas: true };
  } else {
    // ——— 17 · (o fim): Paulo de perto, pela esquerda, SERENO, o rolo fechado na mão e a luz suave ATRÁS dele (a mesma do 15) ———
    _cena = '17 sereno'; _foco = ['paulo']; _alt = 0.40; _fora = false;
    casa(); penaPousada();
    hemi.intensity *= 1 - CASA_ESCURO * 0.6; key.intensity *= 1 - CASA_ESCURO * 0.6;   // [rev 1] escurece menos (o corte vindo da rua clara do 16: regra 15)
    { const a17 = [PQ[0] + 0.32, 1.2, PQ[1]]; camMove(t, 44.3, DUR, pos(a17, -8, 5.1, 0.05), pos(a17, -6, 4.95, 0.05), a17, a17, 36); }
    P_('paulo', ...PQ, { e: 'serenoN', look: 0, ergue: 0.12, ...SOLTO_O });
    fechado();
    luzAtras('paulo', 1); contraluzDe('paulo', 1); semChao(); _luzMente = { ks: ['paulo'] };
  }

  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  // [114 · v115] a MESMA cena aprovada no v112 (111-jesus-anda-aguas), REPLANIFICADA pelos tempos e palavras da narração 111_mateus-14-22-33 (63,12 s)
  const AGUA_T = '#5a88c8', AGUA_N = '#4470b8';   // a cor do lago: uma de tarde (01–04b) e uma de noite (05–26): regra 160
  const BX = XN, BZ = ZN;
  // quem está no barco: NO_BARCO (dx, dz) → [x, z, y do convés]; p = poses; ks = quem desenhar
  const tripula = (p, ks = Object.keys(NO_BARCO), auto = true) => { const LL = Object.fromEntries(ks.map(k => [k, noBarco(k)]));
    if (!auto) { for (const k of ks) P_(k, LL[k][0], LL[k][1], { ...(p[k] || {}) }, LL[k][2]); return new Set(ks); }
    return grupo(LL, { luz: L, base: { e: 'serenoN', look: 0 }, p, posFn: (k) => LL[k] }); };
  const tempestade = (t, cx, cz, k, livres = []) => { ondas(t, cx, cz, k, livres); vento(t, cx, cz, k); respingos(t, k); };
  if (t < 2.20) {
    // ——— 01 · "jesus tá vindo de um dia insano": a BEIRA do lago ao entardecer; Jesus na areia, cansado e sereno; atrás, o POVO satisfeito (a mesma multidão de 099/107),
    //      olhando para ele; a1 já segura no peito o CESTO com os pães que SOBRARAM (o 01b é o close dele) ———
    _cena = '01 multidao'; _foco = ['jesus', 'a1', 'velho', 'a2']; _alt = 0.25; _prot = 'jesus';
    amb('tardeL'); aguaEm(t, AGUA_T);
    const al = [LX + 0.2, 1.0, SH + 4.3]; camAt(pos(al, 2, 8.8, 1.2), al, 40);
    P_('jesus', ...JB, { e: 'serenoN', look: 0, queixo: 0.12 });
    grp(POVO, { a1: { e: 'alegre', look: -0.3, ...CESTO_PEITO }, velho: { e: 'alegre', look: -0.4, ...BORDA }, a2: { e: 'alegre', look: -0.45, ...BORDA } });
    _grupo = { nome: 'a multidão', ks: ['a1', 'velho', 'a2'], n: 3 };
  } else if (t < 3.90) {
    // ——— 01b · "depois de multiplicar PÃO,": [v115 rev 1 · regras 8/27/182] o PÃO na tela: close de a1, do povo, com o CESTO das sobras (os pães por cima) no peito, as mãos nas
    //      laterais, cotovelos junto do corpo (regra 133); o cesto inteiro e ≥ 10% da altura na palavra "pão" (3,28); a câmera chega devagar ———
    _cena = '01b pao'; _foco = ['a1']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const A1 = POVO.a1, al = [A1[0], 1.15, A1[1]]; camMove(t, 2.20, 3.90, pos(al, -14, 4.3, 0.1), pos(al, -12, 4.0, 0.1), al, al, 36);
    grp({ a1: A1 }, { a1: { e: 'alegre', look: 0.2, ...CESTO_PEITO } });
    _cestoPao = { k: 'a1', a: 3.28, b: 3.84 };
  } else if (t < 5.32) {
    // ——— 02 · "e agora só quer um canto": o MONTE ao entardecer, câmera FIXA: Jesus SOZINHO sobe a trilha da direita para a esquerda (≥ 1/3 da largura: regras 10/38),
    //      o lago lá embaixo (1,35 m em 1,42 s: ~0,95 m/s, um passo normal) ———
    _cena = '02 sobe'; _foco = ['jesus']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const xm = (XT0 + XT1) / 2, al = [xm, montePe(xm) + 0.95, ZT]; camAt(pos(al, 0, 7.0, 0.25), al, 36);
    const q = clamp((t - 3.90) / 1.42), x = lerp(XT1, XT0, q);
    P_('jesus', x, ZT, { e: 'serenoN', look: -0.35, ...passo(t, 8.0) }, montePe(x));
    _partida = { jesus: proj(x, montePe(x) + 1.0, ZT)[0] };
  } else if (t < 7.40) {
    // ——— 03 · "pra ORAR sozinho no monte, na dele,": Jesus no alto, de perto, sozinho; junta as mãos BAIXAS na palavra "orar" (5,40) (longe da barba: regra 199) e ora de
    //      olhos fechados; no fim as mãos se soltam e descem (no 04 elas estão baixas: regra 81) ———
    _cena = '03 ora'; _foco = ['jesus']; _alt = 0.40; _ora = t > 5.75 && t < 6.95;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const yo = montePe(XO); closeA([XO, ZT], 5.32, 7.40, -8, -5, 3.3, 3.05, yo + 1.25, 34, 0.0);
    const kj = ease(t, 5.36, 5.78) - ease(t, 6.95, 7.33);
    P_('jesus', XO, ZT, { e: t < 5.75 || t > 6.95 ? 'serenoN' : 'reverente', look: 0, queixo: 0.18 * ease(t, 5.5, 5.8), ...oraJ(kj) }, yo);
  } else if (t < 8.48) {
    // ——— 04 · "enquanto MANDA": Jesus na areia, mais perto, ao entardecer; na palavra "manda" (8,16) ESTENDE a mão direita, palma para cima, para a direita (para o barco,
    //      fora do quadro): "vão na frente" (a mão sai PARA FORA antes de subir: nunca passa pelo quadril, regras 4/82/96) ———
    _cena = '04 manda'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const JS = [LX + 0.2, SH + 0.6], al = [JS[0] + 0.2, 1.2, JS[1]]; camAt(pos(al, -18, 4.6, 0.2), al, 38);
    P_('jesus', ...JS, { e: t < 8.0 ? 'serenoN' : fC(8.0, 8.46), look: 0.5, cabeca: 3, ...gestoP(SOLTO_O, VAI_JD, ease(t, 7.8, 8.2)) }); if (t > 8.0) _falam.push('jesus');
  } else if (t < 9.40) {
    // ——— 04b · "os discípulos irem": o BARCO na beira com Pedro, d3 e d4 no convés, olhando para Jesus (à esquerda, fora do quadro); o barco BOIA (água entre a areia e o casco);
    //      em "irem" (9,04) o barco começa a se afastar ———
    _cena = '04b barco'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.25;
    amb('tardeL'); aguaEm(t, AGUA_T);
    const sai = 0.15 * ease(t, 9.0, 9.4), bx = LX + 2.0 + sai, bz = SH - 2.1 - 0.35 * sai; barcoEm(bx, bz, t, 0.15);
    const al = [LX + 2.0, 1.15, SH - 2.1]; camAt(pos(al, -14, 8.0, 1.0), al, 40);
    tripula({ pedro: { e: 'serenoN', look: -0.45, ...BORDA }, d3: { e: 'serenoN', look: -0.5, ...BORDA }, d4: { e: 'serenoN', look: -0.4, ...BORDA } }, undefined, false);
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3 };
  } else if (t < 10.85) {
    // ——— 04c · "de barco na frente.": câmera FIXA e perto, o barco de PERFIL: ele PARTE e atravessa ≥ 1/3 da largura (da esquerda para a direita, o sentido do lago);
    //      Pedro e d3 a bordo com ≥ 25% (d4 fica fora do quadro, à esquerda, como no 06); ainda a luz da tarde, a noite começa a cair ———
    _cena = '04c partem'; _foco = ['pedro', 'd3']; _alt = 0.25;
    const kn0 = 0.15 * ease(t, 9.9, 10.85); amb('tardeL', 'noite', kn0); aguaEm(t, mixc(AGUA_T, AGUA_N, kn0));   /* a noite começa a cair já aqui (≤ 30 de brilho no corte) */
    const S04 = 1.3, sai = 0.15 + S04 * ease(t, 9.42, 10.83), bx = LX + 2.0 + sai, bz = SH - 2.1 - 0.0525; barcoEm(bx, bz, t, 0.15);
    NO_BARCO.d3 = [-0.42, -0.05]; NO_BARCO.pedro = [0.42, 0.05];
    const al = [LX + 2.075 + S04 / 2, 0.85, SH - 2.1]; camAt(pos(al, 196, 7.9, 0.95), al, 40);   // do lado do LAGO: a margem fica ao fundo
    tripula({ pedro: { e: 'serenoN', look: 0.4, ...BORDA }, d3: { e: 'serenoN', look: 0.4, ...BORDA } }, ['pedro', 'd3'], false);
    _partida = { barco: proj(bx, 1.0, bz)[0] }; _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3'], n: 2 };
  } else if (t < 13.45) {
    // ——— 05 · "lá no mar, o barco já tá longe da terra": a NOITE (azul-escuro, nunca cinza); o barco sozinho no meio do lago, a outra margem é só uma linha escura lá longe;
    //      o vento começa (ondas pequenas); plano GERAL de lugar: ninguém reage nem rema ———
    _cena = '05 noite'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.13; scene.fog.near = 40; scene.fog.far = 420;
    const kn = 0.15 + 0.85 * clamp((t - 10.85) / 2.6); amb('tardeL', 'noite', kn); aguaEm(t, mixc(AGUA_T, AGUA_N, kn));   /* a tarde vira NOITE aos poucos (≤ 30 de brilho em 0,5 s) */
    const mar = 0.35 + 0.25 * ease(t, 11.6, 13.45); barcoEm(BX, BZ, t, mar);
    const al = [BX, 1.0, BZ]; camMove(t, 10.85, 13.45, pos(al, 4, 12.6, 1.8), pos(al, 4, 11.6, 1.6), al, al, 40);
    const ep = 'serenoN'; tripula({ pedro: { e: ep, look: -0.3, ...BORDA }, d3: { e: ep, look: -0.5, ...BORDA }, d4: { e: ep, look: 0.3, ...BORDA } }, undefined, false);
    ondas(t, BX, BZ, 0.35 * mar); vento(t, BX, BZ, 0.4 * ease(t, 12.6, 13.45));
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3, geral: 'de longe (o barco sozinho no meio do lago: plano de lugar, sem verbo)' };
  } else if (t < 16.10) {
    // ——— 06 · "e é só onda BATENDO e vento contrário,": a TEMPESTADE (ondas que crescem, o vento em traços, os respingos na proa, o barco balança); o medo chega DENTRO do
    //      plano (regra 81); em "batendo" (14,40) uma CRISTA grande bate no costado e a água estoura em leque, dentro do quadro (regras 8/29/88) ———
    _cena = '06 ondas'; _foco = ['pedro', 'd3']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    barcoEm(BX, BZ, t, 1);
    NO_BARCO.d3 = [-0.38, -0.05]; NO_BARCO.pedro = [0.45, 0.05];
    const al = [BX + 0.55, 1.0, BZ]; camAt(pos(al, -16, 7.4, 1.0), al, 40);
    const em6 = t < 14.0 ? 'serenoN' : 'medo';
    tripula({ pedro: { e: em6, look: 0.2, ...BORDA }, d3: { e: em6, look: -0.3, ...BORDA } }, ['pedro', 'd3'], false);
    tempestade(t, BX, BZ, 1);
    { const kc = ease(t, 13.95, 14.42), kb = ease(t, 14.42, 14.9), xf = BX + 0.8, zf = lerp(BZ + 2.4, BZ + 1.15, kc), hf = 0.12 + 0.62 * kc * (1 - kb);
      if (hf > 0.13) { ONDA_1.visible = true; ONDA_1.position.set(xf, -0.02, zf); ONDA_1.scale.set(0.42, hf * 1.1, 0.4); ONDA_1.updateMatrixWorld(true); if (kc > 0.85 && hf > 0.5) _obj = ['a onda', [ONDA_1]]; }
      estouro(t, xf + 0.18, 0.45, BZ + 0.95, 14.40); }
  } else if (t < 19.06) {
    // ——— 06b · "tipo, NINGUÉM consegue controlar nada.": os três no barco, de frente, agarrados à borda, com medo (nunca sorriso nem braço erguido: regra 36); o barco
    //      joga forte; a câmera chega devagar ———
    _cena = '06b ninguem'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420; _medo = ['pedro', 'd3', 'd4'];
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX, 1.05, BZ]; camMove(t, 16.10, 19.06, pos(al, 2, 8.3, 1.1), pos(al, 0, 7.8, 1.0), al, al, 40);
    tripula({ pedro: { e: 'medo', look: 0.5, cabeca: 3, ...BORDA }, d3: { e: 'medo', look: -0.4, cabeca: -3, ...BORDA }, d4: { e: 'medo', look: 0.3, ...BORDA } }, undefined, false);
    tempestade(t, BX, BZ, 1);
    _grupo = { nome: 'ninguém (os três)', ks: ['pedro', 'd3', 'd4'], n: 3 };
  } else if (t < 20.98) {
    // ——— 06c · "aí por volta de três da manhã,": a PASSAGEM do tempo (regra 131: corta na palavra "aí"): o barco sozinho na tempestade, de longe; plano GERAL de lugar
    //      (ninguém reage, ninguém age: o medo é o mesmo do 06b) ———
    _cena = '06c madrugada'; _foco = ['pedro', 'd3', 'd4']; _alt = 0.13; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX, 1.0, BZ]; camMove(t, 19.06, 20.98, pos(al, -8, 12.8, 2.0), pos(al, -10, 12.0, 1.9), al, al, 40);
    tripula({ pedro: { e: 'medo', look: 0.5, ...BORDA }, d3: { e: 'medo', look: -0.4, ...BORDA }, d4: { e: 'medo', look: 0.3, ...BORDA } }, undefined, false);
    tempestade(t, BX, BZ, 1);
    _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3', 'd4'], n: 3, geral: 'de longe (três da manhã: plano de lugar, sem verbo)' };
  } else if (t < 22.38) {
    // ——— 07 · "do nada, eles VEEM": Pedro e d3 de perto, com medo; antes de "veem" (22,20) VIRAM a cabeça e as pupilas para a direita (para o mar: regra 131) ———
    _cena = '07 veem'; _foco = ['pedro', 'd3']; _alt = 0.35; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    barcoEm(BX, BZ, t, 1);
    const al = [BX + 0.42, 1.45, BZ]; camAt(pos(al, 22, 6.2, 0.05), al, 36);
    const kl = ease(t, 21.6, 22.0);
    tripula({ pedro: { e: 'medo', look: lerp(0.1, 0.7, kl), cabeca: 6 * kl, ...BORDA }, d3: { e: 'medo', look: lerp(-0.2, 0.7, kl), cabeca: 6 * kl, ...BORDA } }, ['pedro', 'd3'], false);
    tempestade(t, BX, BZ, 1);
    _olhar = { k: 'pedro', lado: 1, a: 21.55, b: 22.05 };
  } else if (t < 24.68) {
    // ——— 08 · "jesus vindo ANDANDO em cima da água": câmera FIXA e baixa, rente à água: JESUS ANDA sobre o mar da direita para a esquerda (para o barco), os PÉS na
    //      superfície e um anel na água a cada passo; as ondas longe dos pés ———
    _cena = '08 anda'; _foco = ['jesus']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const zj = BZ + 6.0, xj = tt => BX + 7.45 - 0.62 * (tt - 22.38), x = xj(t);
    const al = [BX + 6.78, 0.95, zj]; camAt(pos(al, 0, 7.0, 0.12), al, 36);
    P_('jesus', x, zj, { e: 'serenoN', look: -0.35, ...passo(t, 5.6) }, 0.01);
    passosNaAgua(t, 5.6, 0, tt => [xj(tt), zj], 22.38, 24.68);
    ondas(t, BX + 6.75, zj, 0.8, [[x, zj, 2.4], [BX + 6.75, zj, 2.6]]); vento(t, BX + 6.75, zj, 0.8);
    _pes = true; _sobreAgua = ['jesus']; _partida = { jesus: proj(x, 1.0, zj)[0] };
  } else if (t < 27.40) {
    // ——— 09 · "e entram em pânico: 'é um fantasma!'": d4 e d3 de perto, olhos de CHOQUE (o fantasma NÃO aparece: só o susto nos rostos); d4 grita "é um fantasma" ———
    _cena = '09 panico'; _foco = ['d4', 'd3']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420; _medo = ['d4', 'd3']; _fantasma = true;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const al = [BX - 0.42, 1.45, BZ]; camAt(pos(al, -26, 6.4, 0.05), al, 36);
    tripula({ d4: { e: fala(t, 26.11, 27.04, 'falaChoque', 'choque'), look: 0.6, cabeca: 4, ...BORDA }, d3: { e: 'choque', look: 0.6, cabeca: 5, ...BORDA } }, ['d4', 'd3'], false);
    tempestade(t, BX, BZ, 1);
    if (t > 26.08) _falam.push('d4');
  } else if (t < 30.02) {
    // ——— 11 · "jesus já CORTA na hora, bem direto:": câmera FIXA: Jesus anda sobre a água para a esquerda, até perto da proa, PARA, e abre a palma esquerda para eles
    //      (a mão sai para FORA antes de subir: nunca o punho no quadril) ———
    _cena = '11 chega'; _foco = ['jesus']; _alt = 0.28; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);   /* [regra 68] o barco (fundo) fora da borda: nada de proa fatiada */
    const zj = BZ + 2.22, xj = tt => BX + 5.8 - 0.62 * clamp(tt - 27.40, 0, 1.75), x = xj(t), anda = t < 29.15;
    const al = [BX + 5.2, 1.0, zj]; camAt(pos(al, 0, 7.4, 0.4), al, 38);
    P_('jesus', x, zj, { e: 'serenoN', look: -0.4, ...(anda ? passo(t, 5.6) : {}), ...gestoP(SOLTO_O, FALA_JE, ease(t, 29.2, 29.62)) }, 0.01);
    passosNaAgua(t, 5.6, 0, tt => [xj(tt), zj], 27.40, 29.15);
    ondas(t, BX, BZ, 1, [[x, zj, 2.2], [BX + 5.1, zj, 2.4]]); vento(t, BX, BZ, 1); respingos(t, 1);
    _pes = true; _sobreAgua = ['jesus'];
  } else if (t < 32.60) {
    // ——— 12 · "'coragem, sou eu, não tenham medo!'": Jesus de perto, sobre a água, CALMO; fala com a palma esquerda para cima, para eles ———
    _cena = '12 coragem'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);
    const J12 = [BX + 4.715, BZ + 2.22]; closeA(J12, 30.02, 32.60, -16, -12, 3.3, 3.1, 1.3, 34, 0.0);
    P_('jesus', ...J12, { e: fC(30.05, 32.40), look: -0.4, ...FALA_JE }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[J12[0], J12[1], 2.6]]); vento(t, BX, BZ, 1);
    _sobreAgua = ['jesus'];
  } else if (t < 37.12) {
    // ——— 14 · "pedro VIRA e MANDA: 'se é tu mesmo, me chama pra eu ir aí andando',": Pedro de perto, aliviado; em "vira" (33,20) a cabeça e as pupilas VIRAM para Jesus
    //      (à direita: regra 131); em "manda" se debruça e fala com a palma direita para cima, para Jesus (a mão sai para fora antes de subir) ———
    _cena = '14 pedro'; _foco = ['pedro']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    const Pp = noBarco('pedro'); closeA([Pp[0] + 0.1, Pp[1]], 32.60, 37.12, 10, 8, 3.7, 3.5, Pp[2] + 1.3, 34, 0.0);
    const kv = ease(t, 33.1, 33.55);
    tripula({ pedro: { e: t < 33.5 ? 'serenoN' : t < 34.4 ? 'alegre' : fA(34.44, 37.04), look: lerp(-0.45, 0.6, kv), cabeca: lerp(-4, 4, kv), lean: 4 * ease(t, 33.8, 34.3), ...gestoP(BORDA, FALA_JD, ease(t, 33.95, 34.4)) } }, ['pedro'], false);
    tempestade(t, BX, BZ, 1); if (t > 34.4) _falam.push('pedro');
    _olhar = { k: 'pedro', lado: 1, a: 33.05, b: 33.6 };
  } else if (t < 38.80) {
    // ——— 15 · "e jesus: 'VEM.'": Jesus de perto (outro ângulo), sobre a água, sorri e CHAMA com a palma para cima balançando para si ———
    _cena = '15 venha'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 1.2, BZ, t, 1);
    const J12 = [BX + 4.715, BZ + 2.22]; closeA(J12, 37.12, 38.80, 14, 12, 3.7, 3.6, 1.3, 34, 0.0);
    const kv = ease(t, 37.65, 38.05);
    P_('jesus', ...J12, { e: t < 37.9 ? 'calmo' : fC(38.08, 38.64), look: -0.45, ...(kv < 1 ? reta(FALA_JE, VEM_J(38.05), kv) : VEM_J(t)) }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[J12[0], J12[1], 2.6]]); vento(t, BX, BZ, 1);
    _sobreAgua = ['jesus'];
  } else if (t < 41.32) {
    // ——— 16 · "pedro SAI do barco, começa a ANDAR,": câmera FIXA; Pedro PASSA por cima da borda na palavra "sai" (39,28) (o pé sempre numa superfície: regra 17), desce
    //      na água e ANDA para a direita, para Jesus (≥ 1/3 da largura: regras 10/38), os pés na superfície e os anéis a cada passo; d3 e d4 olham ———
    _cena = '16 sai'; _foco = ['pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ - 1.6 * ease(t, 39.45, 40.55), t, 0.6);   /* com Pedro fora, o vento EMPURRA o barco para trás (a proa sai de trás da cabeça dele: regra 109) */
    const al = [BX + 1.66, 1.0, BZ + 0.9]; camAt(pos(al, 0, 7.3, -0.5), al, 38);
    const ks = clamp((t - 39.0) / 0.65), x0 = BX + NO_BARCO.pedro[0], zw = BZ + 1.9;
    const xp = tt => tt < 39.65 ? lerp(x0, x0 + 0.3, clamp((tt - 39.0) / 0.65)) : x0 + 0.3 + 0.62 * Math.min(tt - 39.65, 1.8), x = xp(t), anda16 = t > 39.0;
    const z = lerp(BZ + 0.42, zw, ks), y = t < 39.65 ? lerp(deckY(NO_BARCO.pedro[0]), 0.01, ks) + 0.55 * Math.sin(Math.PI * ks) : 0.01;
    P_('pedro', x, z, { e: t < 39.75 ? 'serenoN' : 'alegre', look: 0.6, ...(anda16 ? passo(t, 6.2) : {}), ...(t > 39.0 ? reta(SOLTO_O, EQUILIBRA, ease(t, 39.1, 39.5)) : {}) }, y);
    tripula({ d3: { e: 'choque', look: 0.6, cabeca: 4, ...BORDA }, d4: { e: 'choque', look: 0.6, cabeca: 4, ...BORDA } }, ['d3', 'd4']);
    passosNaAgua(t, 6.2, 0, tt => [xp(tt), zw], 39.65, 41.32); if (t > 39.55) anel(x0 + 0.3, zw, t, 39.6, 0.6, 0.8);
    ondas(t, BX, BZ, 0.8, [[x, zw, 2.4], [BX + 2.6, zw, 2.6]]); vento(t, BX, BZ, 0.8);
    _pes = true; _sobreAgua = t > 39.65 ? ['pedro'] : []; if (t > 39.0 && t <= 39.65) _passa = ['pedro'];
    if (t > 39.7) _partida = { pedro: proj(x, 1.0, zw)[0] };
  } else if (t < 42.86) {
    // ——— 17 · "mas REPARA no vento,": Pedro sobre a água (outro ângulo, mais perto); o vento AUMENTA; em "repara" (41,60) ele VIRA a cabeça para o vento (à esquerda)
    //      e o sorriso vira medo ———
    _cena = '17 repara'; _foco = ['pedro']; _alt = 0.35; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ - 0.8, t, 1);   /* o barco já ficou um pouco para trás: Pedro claramente FORA dele, sobre a água */
    const zw = BZ + 1.9, xp = tt => BX + 2.85 + 0.52 * clamp(tt - 41.32, 0, 1.6), x = xp(t), anda = t < 42.75;
    const al = [BX + 3.32, 1.0, zw]; camAt(pos(al, 24, 6.4, -0.95), al, 36);
    const kl = ease(t, 41.5, 41.95);
    P_('pedro', x, zw, { e: t < 42.1 ? 'alegre' : 'medo', look: lerp(0.5, -0.7, kl), cabeca: -6 * kl, ...EQUILIBRA, ...(anda ? passo(t, 5.4) : {}) }, 0.01);
    passosNaAgua(t, 5.4, 0, tt => [xp(tt), zw], 41.32, 42.75);
    ondas(t, BX, BZ, 1, [[x, zw, 2.0]]); vento(t, x, zw, 1.0);
    _sobreAgua = ['pedro']; _olhar = { k: 'pedro', lado: -1, a: 41.45, b: 42.0 };
  } else if (t < 45.64) {
    // ——— 18 · "o medo PEGA e ele já vai AFUNDANDO:": Pedro TRAVA, com os braços abertos de equilíbrio, e olha de volta para Jesus; em "afundando" (44,56) a água sobe até a
    //      CINTURA (0,7 s animados: regra 2), os olhos sempre fora da água (regra 18); o anel grande em volta ———
    _cena = '18 afunda'; _foco = ['pedro']; _alt = 0.30; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ, t, 1);   /* o barco DERIVA com o vento (18–21): sai de trás das cabeças, regra 109 */
    const PW = [BX + 3.79, BZ + 1.9]; const al = [PW[0], 0.85, PW[1]]; camAt(pos(al, -12, 5.2, 0.25), al, 38);
    const kf = ease(t, 44.45, 45.15), y = 0.01 - 0.61 * kf;
    P_('pedro', ...PW, { e: t < 44.5 ? 'medo' : 'choque', look: lerp(-0.6, 0.3, ease(t, 43.2, 43.6)), cabeca: lerp(-6, 0, ease(t, 43.2, 43.6)), ...EQUILIBRA }, y);
    anel(PW[0], PW[1] + 0.05, t, 44.5, 0.9, 0.85); anel(PW[0], PW[1] + 0.05, t, 44.8, 0.7, 0.7);
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.0]]); vento(t, PW[0], PW[1], 1.0, true); if (kf > 0.25) espuma(PW[0], PW[1], t, 0.34 * Math.min(1, (kf - 0.25) / 0.4));
    _afunda = { k: 'pedro', a: 44.45, b: 45.15, y };
  } else if (t < 47.30) {
    // ——— 19 · "'senhor, SALVA-ME!'": Pedro de perto, com a água na cintura; grita com os olhos de choque e a boca aberta (nunca sorriso: regra 36) e ESTENDE a mão direita
    //      para Jesus (à direita), o cotovelo abaixo do ombro (regra 3); no fim do grito [v115 rev 1] o braço fica ERGUIDO na diagonal para Jesus (ALCANCA_P, cotovelo abaixo do ombro): nunca o T de garçom ———
    _cena = '19 salva'; _foco = ['pedro']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 0.9, BZ, t, 1);
    const PW = [BX + 3.79, BZ + 1.9], y = -0.60;
    closeA([PW[0] + 0.09, PW[1]], 45.64, 47.30, -22, -19, 3.95, 3.75, 0.62, 36, 0.0);
    const ke = ease(t, 45.95, 46.4), kd = ease(t, 46.98, 47.26);   // [v115 rev 1] no fim do grito o braço baixa para o ALCANCA_P (diagonal, cotovelo abaixo do ombro): nunca o T de garçom
    P_('pedro', ...PW, { e: fala(t, 45.68, 47.04, 'falaChoque', 'choque'), look: 0.6, cabeca: 3, ...(kd > 0 ? { ...angMix(ESTENDE, ALCANCA_P, kd) } : reta(EQUILIBRA, ESTENDE, ke)) }, y); _falam.push('pedro');
    anel(PW[0], PW[1] + 0.05, t, 44.8, 0.6, 0.6); anel(PW[0], PW[1] + 0.05, t, 45.7, 0.6, 0.5); anel(PW[0], PW[1] + 0.05, t, 46.6, 0.6, 0.5); espuma(PW[0], PW[1], t);
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.2]]); vento(t, PW[0], PW[1], 1.0, true);
    _afunda = { k: 'pedro', a: 0, b: 0, y };
  } else if (t < 51.10) {
    // ——— 20 · "jesus ESTICA a mão, SEGURA ele e solta:": os dois; Pedro já com o braço ERGUIDO na diagonal para Jesus desde o 1º quadro (ALCANCA_P, cotovelo abaixo do ombro); Jesus (mais perto da câmera)
    //      se inclina e ESTICA a mão (47,96) e FECHA a mão por cima do antebraço de Pedro, no terço perto do COTOVELO, na palavra "segura" (49,04) (nada de mãos dadas: a mão
    //      de Pedro bem abaixo); então PUXA: Pedro SOBE da água (≥ 15% da tela: regra 63); com ele de pé, Jesus ABRE a mão e os braços descem, cada um para o seu lado ———
    _cena = '20 puxa'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 3.5, BZ, t, 1);   /* o barco já derivou para FORA do quadro (nada de proa fatiada na borda: regra 68) */
    const PW = [BX + 3.79, BZ + 1.9], JW = [BX + 4.78, BZ + 2.25];
    const al = [PW[0] + 0.48, 0.8, PW[1] + 0.2], al2 = [PW[0] + 0.58, 0.52, PW[1] + 0.2]; camMove(t, 49.25, 49.95, pos(al, -4, 5.4, 1.1), pos(al2, -4, 5.4, 1.1), al, al2, 38);
    const ka = clamp((t - 47.96) / 1.06);   // ESTICA (na palavra, 47,96 → 49,02): o tempo do caminho da mão (a forma do caminho está no MAO, abaixo)
    const ku = ease(t, 49.25, 49.95), y = -0.42 + 0.43 * ku,   /* [v115 rev 1] -0,48: -0,42: o cotovelo (agora ABAIXO do ombro) ao alcance de Jesus */ kl = ease(t, 50.5, 50.7), kl2 = ease(t, 50.5, 50.9), kj = ease(t, 50.3, 50.5);
    const PB = kl > 0 ? { ...reta(ALCANCA_P, PEND_FIM, kl), armL: angMix(ALCANCA_P, PEND_FIM, kl2).armL, bendL: angMix(ALCANCA_P, PEND_FIM, kl2).bendL } : ALCANCA_P;   // [v115 rev 1] Pedro ALCANÇA Jesus (o braço erguido na diagonal, cotovelo abaixo do ombro) desde o 1º quadro
    PW[0] += 0.11 * ku;   // puxado PARA Jesus enquanto sobe
    P_('pedro', ...PW, { e: t < 50.0 ? 'choque' : 'perplexo', look: 0.6, cabeca: 3, ...PB }, y);
    JW[0] += 0.04 * ku;   // o PASSO para trás
    const lean = -14 * ease(t, 47.96, 48.7) * (1 - ku) + 2 * ku * (1 - kj);
    poe('jesus', JW[0], JW[1], 0.01); _pose.jesus = { lean };
    const b0 = bracoPos(ALCANCA_P, 1), W0 = kl > 0 ? poseCartao('pedro', b0.cot[0] + PEGA_F * (b0.mao[0] - b0.cot[0]), b0.cot[1] + PEGA_F * (b0.mao[1] - b0.cot[1])) : punho('pedro');   // ao soltar, o ponto onde o cotovelo ESTAVA
    const alvo = maoNoMundo('jesus', -1, W0, 1, lean), PEGA = { ...SOLTO_O, ...alvo };
    const [gu, gv] = bracoPos(PEGA, -1).mao, [su, sv] = bracoPos(SOLTO_O, -1).mao, km = kj > 0 ? 1 - kj : ka;   // a mão anda do lado do corpo até a pegada (e volta), sempre no MESMO ramo (regra 48)
    // (ao SOLTAR, a mão desce reta para o lado do corpo) a mão sai JÁ na palavra "estica" (ease-out) e vai até um ponto 70 px PARA FORA do cotovelo de Pedro (do lado de Jesus,
    //   sempre ao alcance: abaixo dele o braço não chega), e só nos últimos 12% entra de lado e fecha no cotovelo: a mão de Pedro (no alto) fica longe (mãos dadas) e o contato dura ≤ 4 quadros
    const eo = x => 1 - (1 - clamp(x)) * (1 - clamp(x)), DV = 70;
    const [mu, mv] = kj > 0 ? [lerp(gu, su, kj), lerp(gv, sv, kj)] : km < 0.88 ? [lerp(su, gu + DV, eo(km / 0.88)), lerp(sv, gv + 12, eo(km / 0.88))] : [lerp(gu + DV, gu, (km - 0.88) / 0.12), lerp(gv + 12, gv, (km - 0.88) / 0.12)];
    const MAO = { ...SOLTO_O, ...ikRamo(-1, mu, mv, 1) };
    P_('jesus', ...JW, { e: 'serenoN', look: -0.55, queixo: 0.15, lean, ...(ka >= 1 && kj <= 0 ? PEGA : MAO) }, 0.01);
    _pegaPunho = { quem: 'jesus', sd: -1, de: 'pedro', a: 47.30, b: 50.75 };
    if (kj < 1) _toques = [['jesus', 'pedro']];   // o toque da pegada (a aproximação e a soltura são auditadas por contorno: PUNHO, ≤ 5 quadros encostados)
    if (ka >= 1 && kj <= 0) _segPunho = { quem: 'jesus', sd: -1, de: 'pedro', W: W0 };
    anel(PW[0], PW[1] + 0.05, t, 46.6, 0.6, 0.6); anel(PW[0], PW[1] + 0.05, t, 47.5, 0.6, 0.5); anel(PW[0], PW[1] + 0.05, t, 48.4, 0.6, 0.5); anel(PW[0], PW[1] + 0.05, t, 49.3, 0.8, 0.7);
    if (y < -0.12) espuma(PW[0], PW[1], t, 0.34 * Math.min(1, -y / 0.3));
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.4], [JW[0], JW[1], 2.0]]); vento(t, PW[0], PW[1], 1.0, true);
    _sobreAgua = ['jesus']; _afunda = { k: 'pedro', a: 0, b: 0, y }; _levanta = { k: 'pedro', a: 49.25, b: 49.95, min: 0.15 };
  } else if (t < 53.62) {
    // ——— 21 · "'pouca fé… por que duvidou?'": os dois em pé sobre a água (outro ângulo, mais longe); Jesus fala CALMO (nunca bravo), mostra a palma esquerda
    //      para cima, para ele; Pedro OUVE (a cabeça inclinada para Jesus) e baixa o rosto ———
    _cena = '21 pouca fe'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX - 3.5, BZ, t, 1);
    const PW = [BX + 3.83, BZ + 1.9], JW = [BX + 4.72, BZ + 2.15];
    const al = [PW[0] + 0.42, 1.0, PW[1] + 0.15]; camMove(t, 51.10, 53.62, pos(al, -22, 8.6, -0.1), pos(al, -24, 8.4, -0.1), al, al, 36);   // [regra 78] MAIS LONGE que o 20
    P_('pedro', ...PW, { e: t < 52.3 ? 'perplexo' : 'sad', look: 0.4, cabeca: 7 * ease(t, 51.2, 51.6), ergue: 0.1, ...EQUILIBRA_B }, 0.01);
    P_('jesus', ...JW, { e: fC(51.24, 53.60), look: -0.55, queixo: 0.15, ...gestoP(SOLTO_O, FALA_JE, ease(t, 51.3, 51.72) - ease(t, 53.12, 53.54)) }, 0.01); _falam.push('jesus');
    ondas(t, BX, BZ, 1, [[PW[0], PW[1], 2.4], [JW[0], JW[1], 2.2]]); vento(t, PW[0], PW[1], 1.0, true);
    _sobreAgua = ['jesus', 'pedro']; _ouve = { ks: ['pedro'], desde: 51.6, alvo: 'jesus' };
  } else if (t < 55.30) {
    // ——— 22 · "eles SOBEM no barco": câmera FIXA; os dois andam para a esquerda e SOBEM no barco por cima da borda (o pé sempre numa superfície); Pedro na palavra (53,96) ———
    _cena = '22 sobem'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 1);
    NO_BARCO.d4 = [-1.6, -0.05]; NO_BARCO.d3 = [-0.8, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 1.95, 1.0, BZ + 0.6], al2 = [BX + 1.3, 1.0, BZ + 0.6]; { const k1 = ease(t, 53.85, 54.85), k2 = ease(t, 54.4, 55.05), A = al.map((v, i) => lerp(v, al2[i], k1)); camAt(pos(A, 4, lerp(7.6, 7.3, k2), lerp(-0.7, 0.6, k2)), A, 38); }   // a câmera acompanha (k1) e só SOBE quando eles já estão no barco (k2)
    const sobe = (k, tA, x0, z0) => { const [dx, dz] = NO_BARCO[k], q = ease(t, tA, tA + 0.9), xw = lerp(x0, BX + dx, q), zw = lerp(z0, BZ + dz, q);
      const yw = q <= 0 ? 0.01 : lerp(0.01, deckY(dx, dz), q) + 0.6 * Math.sin(Math.PI * q); return [xw, zw, yw, q > 0 && q < 1]; };
    const [xp, zp, yp, ap] = sobe('pedro', 53.80, BX + 1.45, BZ + 1.9), [xj, zj, yj, aj] = sobe('jesus', 54.30, BX + 2.15, BZ + 2.22);
    const andaP = !!(t < 53.80), andaJ = !!(t < 54.30 && t > 53.75);
    const pre = (k, x0, z0, tA, x1) => t < tA ? [lerp(x1, x0, clamp((t - (tA - 0.55)) / 0.55)), z0] : null;
    const pP = pre('pedro', BX + 1.45, BZ + 1.9, 53.80, BX + 1.75), pJ = pre('jesus', BX + 2.15, BZ + 2.22, 54.30, BX + 2.5);
    P_('pedro', ...(pP || [xp, zp]), { e: 'sad', look: -0.3, ...(andaP ? passo(t, 5.6) : {}) }, pP ? 0.01 : yp);
    P_('jesus', ...(pJ || [xj, zj]), { e: 'serenoN', look: -0.3, ...(andaJ ? passo(t, 5.6, 1.2) : {}) }, pJ ? 0.01 : yj);
    tripula({ d3: { e: 'perplexo', look: 0.5, ...BORDA }, d4: { e: 'perplexo', look: 0.5, ...BORDA } }, ['d3', 'd4']);
    ondas(t, BX, BZ, 1, [[BX + 2.0, BZ + 2.05, 2.4]]); vento(t, BX, BZ, 1); respingos(t, 1);
    _sobreAgua = [...(pP ? ['pedro'] : []), ...(pJ ? ['jesus'] : [])]; _passa = [...(ap ? ['pedro'] : []), ...(aj ? ['jesus'] : [])];
  } else if (t < 57.25) {
    // ——— 23 · "e o vento simplesmente PARA,": baixo, rente à água: a ONDA grande da frente BAIXA (≥ 15% da altura: regra 29) em "para" (56,48), os traços do vento somem,
    //      o barco para de balançar; Jesus e Pedro no barco ———
    _cena = '23 para'; _foco = ['jesus', 'pedro']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N);
    const kp = ease(t, 55.5, 56.85), mar = 1 - kp; barcoEm(BX, BZ, t, mar);
    NO_BARCO.d4 = [-1.2, -0.05]; NO_BARCO.d3 = [-0.4, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 0.85, 1.1, BZ]; camAt(pos(al, 10, 6.0, 0.2), al, 40);   // [regra 78] mais perto que o fim do 22
    { const kw = 1 - ease(t, 56.2, 57.0), xf = BX + 0.85, zf = BZ + 3.0, hf = 0.05 + 0.72 * kw; ONDA_F.visible = true; ONDA_F.position.set(xf, -0.02, zf); ONDA_F.scale.set(1.0, hf, 0.4); ONDA_F.updateMatrixWorld(true);
      _transf = { nome: 'a onda grande', objs: [ONDA_F], P0: V3(xf, 0.77, zf), P: V3(xf, hf, zf), naPalavra: t < 56.2, fim: t > 57.0 }; }
    tripula({ jesus: { e: 'serenoN', look: -0.2, ...BORDA }, pedro: { e: t < 56.5 ? 'sad' : 'perplexo', look: 0.4, ...BORDA }, d3: { e: 'perplexo', look: 0.5, ...BORDA }, d4: { e: 'perplexo', look: 0.5, ...BORDA } }, ['jesus', 'pedro', 'd3', 'd4']);
    ondas(t, BX, BZ, 1 - kp); vento(t, BX, BZ, 1 - kp); respingos(t, 1 - kp);
    _ventoPara = { kp };
  } else if (t < 58.30) {
    // ——— 24 · "e GERAL ali": o lago CALMO, as estrelas aparecem; os quatro no barco (a palavra de grupo: todos no quadro, regra 113), quietos, espantados ———
    _cena = '24 geral'; _foco = ['jesus', 'pedro', 'd3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.2, -0.05]; NO_BARCO.d3 = [-0.4, 0.02]; NO_BARCO.pedro = [0.4, 0.05]; NO_BARCO.jesus = [1.2, 0.0];
    const al = [BX + 0.0, 1.05, BZ]; camMove(t, 57.25, 58.30, pos(al, -3, 9.0, 2.3), pos(al, -3, 8.85, 2.3), al, al, 38);
    tripula({ jesus: { e: 'serenoN', look: -0.3, ...BORDA }, pedro: { e: 'perplexo', look: 0.5, ...BORDA }, d3: { e: 'perplexo', look: 0.6, ...BORDA }, d4: { e: 'perplexo', look: 0.6, ...BORDA } }, undefined, false);
    estrelasEm(t, 57.4, 0.15, [[-0.72, 0.86], [0.66, 0.8], [-0.4, 0.9], [0.78, 0.62], [0.15, 0.93]], 5);
    _grupo = { nome: 'geral', ks: ['jesus', 'pedro', 'd3', 'd4'], n: 4 };
  } else if (t < 59.22) {
    // ——— 25 · "só consegue reconhecer:": câmera ALTA (≥ 35°) e em 3/4: Pedro e d3 se AJOELHAM (0,45 s animados) no convés, as SOLAS atrás (regras 1/53/57/196),
    //      as mãos se juntam baixas; olham para Jesus (à direita, fora do quadro) ———
    _cena = '25 ajoelham'; _foco = ['pedro', 'd3']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.4, -0.05]; NO_BARCO.d3 = [-0.45, -0.3]; NO_BARCO.pedro = [0.53, 0.36]; NO_BARCO.jesus = [1.6, 0.0];
    const al = [BX + 0.03, 0.6, BZ]; camAt(pos(al, 20, 4.2, 3.1), al, 40);
    const ka = ease(t, 58.42, 58.87), aj = (e, lk) => ({ e, look: lk, ergue: 0.3 * ka, ...ajo(ka, 'e'), ...oraK(ka) });
    tripula({ pedro: aj(t < 58.95 ? 'perplexo' : 'choque', 0.5), d3: aj(t < 58.95 ? 'perplexo' : 'choque', 0.6) }, ['pedro', 'd3'], false);
    _ajoelha = { ks: ['pedro', 'd3'], a: 58.42, b: 58.87 }; _grupo = { nome: 'os discípulos', ks: ['pedro', 'd3'], n: 2 };
  } else if (t < 60.08) {
    // ——— 25b · "reconhecer:" (fim): o outro lado do convés, ainda de cima e em 3/4: d4 também se AJOELHA ao lado de d3 (já de joelhos); os dois olham para Jesus ———
    _cena = '25b ajoelha'; _foco = ['d3', 'd4']; _alt = 0.25; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.38, -0.3]; NO_BARCO.d3 = [-0.45, -0.3]; NO_BARCO.pedro = [0.5, 0.36]; NO_BARCO.jesus = [1.6, 0.0];
    const al = [BX - 0.97, 0.6, BZ - 0.3]; camAt(pos(al, -20, 4.2, 3.1), al, 40);
    const ka = ease(t, 59.32, 59.77);
    tripula({ d3: { e: 'choque', look: 0.6, ergue: 0.3, ...ajo(1, 'e'), ...oraK(1) }, d4: { e: t < 59.85 ? 'perplexo' : 'choque', look: 0.6, ergue: 0.3 * ka, ...ajo(ka, 'e'), ...oraK(ka) } }, ['d3', 'd4'], false);
    _ajoelha = { ks: ['d3', 'd4'], a: 59.32, b: 59.77 }; _grupo = { nome: 'os discípulos', ks: ['d3', 'd4'], n: 2 };
  } else {
    // ——— 26 · "'verdadeiramente tu és o Filho de Deus.'": o momento-TÍTULO inteiro num plano só, de perto (nada de geral): câmera ALTA em 3/4, Jesus em pé (≥ 40% desde
    //      "verdadeiramente"), SERENO e de boca fechada, olha para Pedro, de joelhos a seus pés (solas atrás), que DIZ a frase (a boca de choque: o espanto reverente);
    //      d3 e d4 (de joelhos desde o 25/25b) ficam fora do quadro, à esquerda ———
    _cena = '26 filho'; _foco = ['jesus']; _alt = 0.40; scene.fog.near = 40; scene.fog.far = 420;
    amb('noite'); aguaEm(t, AGUA_N); barcoEm(BX, BZ, t, 0);
    NO_BARCO.d4 = [-1.3, 0.3]; NO_BARCO.d3 = [-0.5, -0.3]; NO_BARCO.pedro = [0.35, 0.3]; NO_BARCO.jesus = [1.2, -0.15];
    const al = [BX + 0.8, 1.0, BZ + 0.05]; camMove(t, 60.08, DUR, pos(al, -20, 3.8, 2.78), pos(al, -20, 3.68, 2.7), al, al, 40);
    const K = { ...ajo(1, 'e'), ...oraK(1) };
    tripula({ jesus: { e: 'serenoN', look: -0.5, queixo: 0.15, ...(t > 63.25 ? { blink: false } : {}) }, pedro: { e: fala(t, 60.12, 63.20, 'falaChoque', 'choque'), look: 0.6, ergue: 0.3, ...K } }, ['jesus', 'pedro'], false);
    if (t > 60.1 && t < 63.2) _falam.push('pedro');
    _ajoelha = { ks: ['pedro'], a: 0, b: 0 };
    estrelasEm(t, 57.4, 0.15, [[-0.72, 0.86], [0.66, 0.8], [-0.4, 0.9], [0.78, 0.62], [0.15, 0.93]], 5);
  }

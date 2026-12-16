  const FALA_L = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };   // a palma para cima para quem está à ESQUERDA na tela (os discípulos)
  const FALA_C = { ...SOLTO_O, ...ikBaixo(1, 440, 548), concha: 'd' };    // falando com o vizinho: a palma para cima, perto do corpo (mãos de vizinhos longe: regra 121)
  const discipulos = (p = {}, base = {}) => { for (const k of ['d3', 'd2', 'd1']) P_(k, ...LD[k], { e: 'serenoN', look: 0.5, ...base, ...(p[k] || {}) }); _grupo = { nome: 'discípulos', ks: ['d1', 'd2', 'd3'], n: 3, cabecas: true }; };
  const tesouroEnterrado = (y = -0.18) => { TESOURO.visible = true; TESOURO.position.set(TS.x, y, TS.z); TESOURO.rotation.set(0, 0.12, 0); TESOURO.updateMatrixWorld(true);
    ANEL.visible = BURACO.visible = true; ANEL.position.set(TS.x, 0.03, TS.z + 0.02); BURACO.position.set(TS.x, 0.034, TS.z + 0.02); };
  const brilhoOuro = (o) => { if (o <= 0.01) return; for (const [dx, dz, s] of [[-0.18, 0.05, 0.32], [0.14, 0.0, 0.28], [0.02, 0.12, 0.24]]) glow(TS.x + dx, TESOURO.position.y + 0.62, TS.z + dz + 0.1, s, 0.75 * o); };
  const campoT = () => campo(0.62, 0, 0.35, [[CX - 7, CX + 7, 0.6]]);

  if (t < 3.34) {
    // ——— 01 · "Jesus tá ali de boa com os discípulos, ensinando,": a CASA; Jesus à direita fala com a palma para cima para os TRÊS discípulos ———
    _cena = '01 casa'; _foco = ['jesus', 'd1', 'd2', 'd3']; _alt = 0.25; _fora = false;
    amb('casaW'); casaLuz();
    const al = [KX - 0.1, 1.0, 0.5];
    camMove(t, 0, 3.34, pos(al, 0, 8.65, 0.85), pos(al, 0, 8.55, 0.85), al, al, 42);
    P_('jesus', ...JI, { e: fC(0.5, 3.2), look: -0.5, cabeca: -3, ...vai(FALA_L, ease(t, 0.6, 1.1)) }); _falam.push('jesus');
    discipulos({}, { e: 'alegre', look: 0.55, cabeca: 3 });
  } else if (t < 6.38) {
    // ——— 02 · "e a galera achando que é só mais uma conversa normal.": os três de perto, à vontade; o do meio comenta com o vizinho, a palma para cima ———
    _cena = '02 galera'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25; _fora = false;
    amb('casaW'); casaLuz();
    const al = [KX - 0.6, 1.15, 0.5];
    camMove(t, 3.34, 6.38, pos(al, 6, 7.3, 0.2), pos(al, 4, 7.1, 0.2), al, al, 38);
    discipulos({ d2: { e: fA(4.3, 5.5), look: 0.45, cabeca: 3, ...vai(FALA_C, ease(t, 4.0, 4.4) * (1 - ease(t, 5.7, 6.2))) }, d1: { e: 'alegre', look: -0.45, cabeca: -3 }, d3: { e: 'alegre', look: 0.4, cabeca: 2 } });
    _falam.push('d2');
  } else if (t < 7.96) {
    // ——— 03 · "do nada ele solta:": Jesus de perto; em "solta" (7,24) a palma sobe ———
    _cena = '03 solta'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 6.38, 7.96, -8, -6, 3.1, 2.95, 1.3);
    P_('jesus', ...JI, { e: fC(7.0, 7.9), look: -0.2, ...vai(FALA_J, ease(t, 6.95, 7.4)) }); _falam.push('jesus');
  } else if (t < 11.30) {
    // ——— 04 · "'o reino dos céus é tipo um tesouro escondido no campo',": [moldura] de pertinho, na terra arada: o BAÚ meio enterrado, a tampa aberta e o OURO; em
    //      "tesouro" (9,44) o ouro brilha; a câmera sobe e recua até mostrar o campo ———
    _cena = '04 tesouro'; _foco = []; _alt = 0; parab();
    amb('campoC'); campoT();
    const al = [TS.x, 0.35, TS.z];
    camMove(t, 7.96, 11.30, pos(al, 8, 3.3, 0.9), pos(al, 4, 3.9, 1.15), al, al, 38);
    tesouroEnterrado();
    brilhoOuro(0.35 + 0.65 * pulso(t, 9.4, 0.9));
    _obj = ['tesouro', [TESOURO]]; _objMin = 0.10; _inteiros = [['tesouro', [TESOURO]]]; _tesouro = true;
  } else if (t < 13.42) {
    // ——— 05 · "e é aquele negócio: o cara acha,": [moldura] câmera FIXA; o LAVRADOR vem andando pelo campo, para, olha para baixo e, em "acha" (13,04), abre os braços,
    //      alegre: o baú com o ouro aos pés dele ———
    _cena = '05 acha'; _foco = ['homem']; _alt = 0.25; parab();
    amb('campoL'); campoT();
    const al = [CX - 0.5, 0.95, 2.3];
    camAt(pos(al, 0, 7.6, 0.45), al, 38);
    tesouroEnterrado();
    const k = clamp((t - 11.45) / 0.8), x = lerp(CX - 1.05, HOMEM_Q[0], k), anda = k > 0 && k < 1, ka = ease(t, 13.0, 13.35);
    P_('homem', x, HOMEM_Q[1], { e: t < 13.04 ? 'serenoN' : 'alegre', look: 0.1, queixo: 0.3 * ease(t, 12.35, 12.75) * (1 - ka), ...abreS(ka), ...(anda ? passo(t, 7) : {}) });
    brilhoOuro(0.35 + 0.65 * pulso(t, 13.0, 0.8));
    _obj = ['tesouro', [TESOURO]]; _objMin = 0.10; _tesouro = true;
  } else if (t < 14.60) {
    // ——— 06 · "esconde de novo,": [moldura] INSERT 2D (regras 127/177): as mãos dele FECHAM a tampa do baú por inteiro (13,47–13,97), vão em 0,3 s até a borda do buraco
    //      (±35% da largura) e PUXAM a terra para dentro até cobrir o baú (14,28–14,59); as mãos ficam na tampa e depois na terra o tempo todo ———
    _cena = '06 esconde'; _foco = []; _alt = 0; parab(); _insert = true;
    amb('campoL'); campoT();
    const al = [CX - 0.5, 0.85, 2.7];
    camAt(pos(al, -14, 5.0, 1.0), al, 38);
    const a = t - 13.42; poeInsert(INSERT_ESC, (Math.round(a * 30) / 30).toFixed(3));
    const aq = Math.round(a * 30) / 30, E = estadoEsconde(aq);
    _maosTampa = { insert: true, E, a: aq };
  } else if (t < 15.82) {
    // ——— 07 · "fica feliz demais": [moldura] ele de perto, ergue o rosto e abre os braços, palmas para cima; o monte de terra atrás ———
    _cena = '07 feliz'; _foco = ['homem']; _alt = 0.40; parab();
    amb('campoL'); campoT();
    closeA(HOMEM_Q, 14.60, 15.82, 10, 8, 3.45, 3.3, 1.3);
    MONTE_T.visible = true; MONTE_T.position.set(TS.x, 0.03, TS.z + 0.05); MONTE_T.scale.set(1.15, 1.9, 1.15);
    P_('homem', ...HOMEM_Q, { e: 'alegre', look: 0.1, ergue: 0.3 * ease(t, 14.7, 15.05), ...abreS(ease(t, 14.75, 15.15) * (1 - ease(t, 15.42, 15.76))) });
  } else if (t < 17.38) {
    // ——— 08 · "e vai lá e vende tudo que tem": [moldura] na praça; as COISAS dele (jarros, banquinho, esteira) no chão; o COMPRADOR entrega a BOLSA de moedas, de mão em
    //      mão, e ela troca de dono em 16,75 ("tudo") ———
    _cena = '08 vende'; _foco = ['homem', 'comprador']; _alt = 0.25; parab();
    amb('campoL');
    const al = [AX + 0.1, 1.0, 0.5];
    camAt(pos(al, 0, 4.9, 0.35), al, 40);
    BENS.visible = true; BENS.position.set(AX + 0.12, 0, 1.2); BENS.rotation.set(0, 0, 0); BENS.scale.setScalar(0.9);
    poe('homem', ...PR.homem); poe('comprador', ...PR.comprador);
    const M = V3(AX + 0.1, 1.0, 0.5), E = entregaBolsa(t, 'comprador', -1, 'homem', 1, M, 16.0, 16.7, L);
    P_('comprador', ...PR.comprador, { e: 'alegre', look: -0.35, cabeca: -3, segura: t < 16.7, ...SOLTO_O, ...E.a });
    P_('homem', ...PR.homem, { e: 'alegre', look: 0.35, cabeca: 3, segura: t >= 16.7, ...SOLTO_O, ...E.b });
    poeBolsa(t, 'comprador', -1, 'homem', 1, M, 16.0, 16.7, L);
  } else if (t < 19.16) {
    // ——— 09 · "só pra comprar o campo.": [moldura] na beira do campo, com o monte de terra atrás; ele entrega a BOLSA ao DONO em "comprar" (18,2), e o dono mostra o
    //      campo com a palma para cima em "campo" (18,5) ———
    _cena = '09 compra'; _foco = ['homem', 'dono']; _alt = 0.25; parab();
    amb('campoL'); campoT();
    const al = [CX + 0.05, 1.0, CQ.homem[1]];
    camAt(pos(al, -15, 6.15, 0.3), al, 40);
    MONTE_T.visible = true; MONTE_T.position.set(TS.x, 0.03, TS.z + 0.02); ANEL.visible = true; ANEL.position.set(TS.x, 0.03, TS.z + 0.02);
    poe('homem', ...CQ.homem); poe('dono', ...CQ.dono);
    const M = V3(CX + 0.05, 1.0, CQ.homem[1]), E = entregaBolsa(t, 'homem', 1, 'dono', -1, M, 17.5, 18.2, L);
    const TU = reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(1, 520, 548), concha: 'd' }, ease(t, 18.3, 18.7));
    P_('homem', ...CQ.homem, { e: 'alegre', look: 0.35, cabeca: 3, segura: t < 18.2, ...SOLTO_O, ...E.a });
    P_('dono', ...CQ.dono, { e: 'alegre', look: -0.35, cabeca: -3, segura: t >= 18.2, ...SOLTO_O, ...E.b, armR: TU.armR, bendR: TU.bendR, ...(t > 18.5 ? { concha: 'd' } : {}) });
    poeBolsa(t, 'homem', 1, 'dono', -1, M, 17.5, 18.2, L);
  } else if (t < 20.34) {
    // ——— 10 · "aí ele emenda:": Jesus de perto, a palma sobe ———
    _cena = '10 emenda'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 19.16, 20.34, 6, 4, 3.05, 2.9, 1.3);
    P_('jesus', ...JI, { e: fC(19.5, 20.3), look: 0.1, ...vai(FALA_J, ease(t, 19.45, 19.9)) }); _falam.push('jesus');
  } else if (t < 23.38) {
    // ——— 11 · "e também é tipo um negociante caçando pérola",": [moldura] o MERCADO, câmera FIXA; o NEGOCIANTE (turbante, manto vinho) atravessa as bancas olhando
    //      para um lado e para o outro, procurando ———
    _cena = '11 negociante'; _foco = ['negociante']; _alt = 0.25; parab();
    amb('mercL');
    const al = [MERC, 1.0, 0.6];
    camAt(pos(al, 0, 8.2, 0.4), al, 40);
    const k = clamp((t - 20.5) / 2.7), x = lerp(MERC - 1.0, MERC + 1.0, k), anda = k > 0 && k < 1, lk = 0.5 * Math.sin((t - 20.5) * 2.3);
    P_('negociante', x, 0.6, { e: 'serenoN', look: lk, cabeca: 4 * lk, ...(anda ? passo(t, 6.4) : {}) });
  } else if (t < 25.64) {
    // ——— 12 · "e quando aparece uma pérola gigantesca de valor,": [moldura] de pertinho, na banca: a PÉROLA grande, branca e nacarada, na almofada azul, ao lado das
    //      pérolas pequenas (a régua); em "pérola" (24,24) ela brilha ———
    _cena = '12 perola'; _foco = []; _alt = 0; parab();
    amb('mercL');
    const al = [ALMOFADA.x + 0.02, ALMOFADA.y + 0.12, ALMOFADA.z];
    camMove(t, 23.38, 25.64, pos(al, 0, 1.0, 0.32), pos(al, 0, 0.85, 0.28), al, al, 34);
    PEROLA.visible = true; PEROLA.position.set(ALMOFADA.x + 0.05, ALMOFADA.y + 0.07 + PEROLA_R, ALMOFADA.z + 0.02); PEROLA.updateMatrixWorld(true);
    const pp = pulso(t, 24.2, 1.0); if (pp > 0.01) glowT('b', PEROLA.position.x, PEROLA.position.y, PEROLA.position.z - 0.06, 0.42, 0.55 * pp);
    _obj = ['pérola', [PEROLA]]; _objMin = 0.10; _inteiros = [['pérola', [PEROLA]]]; _perola = true;
  } else if (t < 26.50) {
    // ——— 13 · (reação) "…de valor,": o negociante de perto, ergue o rosto e abre os braços, maravilhado; fecha antes do corte ———
    _cena = '13 maravilha'; _foco = ['negociante']; _alt = 0.40; parab();
    amb('mercL');
    closeA([MERC + 1.0, 0.6], 25.64, 26.50, -8, -7, 3.45, 3.35, 1.3);
    P_('negociante', MERC + 1.0, 0.6, { e: t < 25.78 ? 'serenoN' : 'alegre', look: lerp(0, 0.35, ease(t, 25.66, 25.8)), cabeca: 4 * ease(t, 25.66, 25.8), ergue: 0.3 * ease(t, 25.78, 26.0), ...abreS(ease(t, 25.72, 26.0) * (1 - ease(t, 26.18, 26.45))) });
  } else if (t < 29.22) {
    // ——— 14 · "o homem vai e faz a mesma loucura santa:": [moldura] diante da banca de tecidos (a mercadoria dele); o COMPRADOR entrega a BOLSA ao negociante em
    //      "loucura" (28,15): ele vende tudo, como o lavrador ———
    _cena = '14 loucura'; _foco = ['negociante', 'comprador']; _alt = 0.25; parab();
    amb('mercL');
    const al = [MERC - 0.12, 1.0, 0.6];
    camAt(pos(al, 0, 4.9, 0.35), al, 40);
    poe('negociante', ...NG.neg); poe('comprador', ...NG.comp);
    const M = V3(MERC - 0.12, 1.0, 0.6), E = entregaBolsa(t, 'comprador', -1, 'negociante', 1, M, 27.45, 28.15, L);
    P_('comprador', ...NG.comp, { e: 'alegre', look: -0.35, cabeca: -3, segura: t < 28.15, ...SOLTO_O, ...E.a });
    P_('negociante', ...NG.neg, { e: 'alegre', look: 0.35, cabeca: 3, segura: t >= 28.15, ...SOLTO_O, ...E.b });
    poeBolsa(t, 'comprador', -1, 'negociante', 1, M, 27.45, 28.15, L);
  } else if (t < 31.06) {
    // ——— 15 · "vende tudo e compra.": [moldura] diante da banca das pérolas; ele dá a BOLSA ao VENDEDOR em "tudo" (29,95) e a PÉROLA vai da palma do vendedor para a
    //      mão em concha dele em "compra" (30,6) ———
    _cena = '15 compra'; _foco = ['negociante', 'vendedor']; _alt = 0.25; parab();
    amb('mercL');
    const al = [MERC + 1.4, 1.0, 0.6];
    camAt(pos(al, 15, 5.8, 0.35), al, 40);
    poe('negociante', ...NP.neg); poe('vendedor', ...NP.vend);
    const M = V3(MERC + 1.4, 1.0, 0.6), E = entregaBolsa(t, 'negociante', 1, 'vendedor', -1, M, 29.3, 29.95, L);
    const RECV = { ...SOLTO_O, ...ikBaixo(1, 440, 548), concha: 'd' }, uA = uvVis('negociante', M), finA = { ...SOLTO_O, ...ikBaixo(1, uA[0], uA[1]) };
    const armN = t < 29.95 ? E.a : angMix(finA, RECV, ease(t, 29.98, 30.25));
    const PV = { ...SOLTO_O, ...maoA(1, 352, 486) };   // o vendedor: a pérola na palma direita, à frente do peito (alta: regra 197)
    P_('negociante', ...NP.neg, { e: 'alegre', look: 0.35, cabeca: 3, segura: t < 29.95, ...SOLTO_O, ...armN, ...(t > 30.1 ? { concha: 'd' } : {}) });
    P_('vendedor', ...NP.vend, { e: 'alegre', look: -0.35, cabeca: -3, segura: t >= 29.95, ...SOLTO_O, armR: PV.armR, bendR: PV.bendR, ...E.b, ...(t < 30.3 ? { concha: E.b.concha ? true : 'd' } : {}) });
    poeBolsa(t, 'negociante', 1, 'vendedor', -1, M, 29.3, 29.95, L, 30.0);
    const A = frente(maoW('vendedor', 1), 0.06).add(V3(0, 0.05, 0)), Bd = frente(maoW('negociante', 1), 0.06).add(V3(0, 0.05, 0)), u = ease(t, 29.99, 30.62);
    PEROLA.visible = true; PEROLA.position.copy(arco(A, Bd, u, 0.12)); PEROLA.scale.setScalar(1); PEROLA.updateMatrixWorld(true);
    glowT('b', PEROLA.position.x, PEROLA.position.y, PEROLA.position.z - 0.08, 0.36, 0.45);
    if (t >= 29.99) _dar = { nome: 'pérola', obj: PEROLA, destino: Bd, palavra: 30.62, desde: 29.99, dono: null, recebe: 'negociante' };
    _perola = true;
  } else if (t < 33.06) {
    // ——— 16 · "só que ele não deixa ficar fofo não:": Jesus de perto, sério (sem raiva), balança a cabeça em "não" (32,44) ———
    _cena = '16 fofo'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 31.06, 33.06, -6, -4, 3.0, 2.85, 1.3);
    P_('jesus', ...JI, { e: fC(31.15, 33.0), look: 0, nega: 7 * Math.sin((t - 32.45) * 9) * pulso(t, 32.45, 0.6) }); _falam.push('jesus');
  } else if (t < 34.30) {
    // ——— 17 · "fala de uma rede no mar": [moldura] o MAR; dois PESCADORES no barco, as BOIAS da rede num anel na água, a corda na mão do da frente ———
    _cena = '17 rede'; _foco = []; _alt = 0; parab();
    amb('marL');
    camAt([MAR - 0.5, 2.6, 5.0], [MAR - 0.5, 0.45, -6.2], 40);
    REDE_MAR.visible = true; BARCO.visible = true;
    P_('p1', BARCO_P.x - 0.55, BARCO_P.z, { e: 'serenoN', look: -0.4, cabeca: -3, ...SOLTO_O, ...ikBaixo(-1, 120, 575) }, 0.12);
    P_('p2', BARCO_P.x + 0.55, BARCO_P.z, { e: 'alegre', look: -0.5, cabeca: -3 }, 0.12);
    const H = maoW('p1', -1), F0 = REDE_C.clone().add(V3(REDE_R, 0.03, 0)); cordaEntre(CORDAS[0], H, F0); segura('corda', 'p1', -1, H, '#c8a870');
    for (let i = 0; i < 4; i++) { const t0 = 33.1 + i * 0.3, a = (rnd(i * 7) - 0.5) * 2, P = REDE_C.clone().add(V3(a * 0.9, 0, (rnd(i * 3) - 0.5) * 1.6)); respingo(P, t - t0); }
  } else if (t < 36.26) {
    // ——— 18 · "pegando peixe de todo tipo,": [moldura] de perto, na rede: PEIXES de todas as cores e formas (os bons coloridos e os ruins cinzentos de espinhos) pulam
    //      dentro do anel de boias ———
    _cena = '18 peixes'; _foco = []; _alt = 0; parab();
    amb('marL');
    camAt([REDE_C.x + 0.2, 0.8, REDE_C.z + 3.7], [REDE_C.x, 0.22, REDE_C.z], 40);
    REDE_MAR.visible = true; BARCO.visible = true;
    PULO.forEach((F, i) => { const t0 = 34.4 + i * 0.27, u = (t - t0) / 0.72, s = rnd(i * 11) > 0.5 ? 1 : -1, S = REDE_C.clone().add(V3((i % 3 - 1) * 0.55 - s * 0.22, 0, (rnd(i * 5) - 0.5) * 0.7)), Eo = S.clone().add(V3(s * 0.45, 0, 0));
      respingo(S, t - t0); respingo(Eo, t - t0 - 0.72);
      if (u <= 0 || u >= 1) return; const P = arco(S, Eo, u, 0.5); F.visible = true; F.position.copy(P);
      const vy = 0.5 * Math.PI * Math.cos(Math.PI * u), ang = clamp(Math.atan2(vy, 0.45), -0.5, 0.5); F.rotation.set(0, s > 0 ? 0 : Math.PI, ang); F.updateMatrixWorld(true); _peixes.push(F); });
    if (PULO.some(F => F.visible)) { _obj = ['peixes', PULO]; _objMin = 0.06; }
  } else if (t < 37.36) {
    // ——— 19 · "puxa pra praia,": [moldura] de lado, câmera FIXA; os dois pescadores puxam as CORDAS e a REDE CHEIA de peixes sai da água para a areia ———
    _cena = '19 puxa'; _foco = ['p1', 'p2']; _alt = 0.25; parab();
    amb('marP');
    // a rede (0,65×) e os dois andam JUNTOS 0,65 m (≥ 15% da largura) com a câmera FIXA; tudo a ≥ 5% das bordas: a câmera é posta pela conta do vão total
    const NZ0 = -2.0, TR = 0.62, NS = 0.55, O1 = 0.95, O2 = 1.75, A0 = NZ0 - 0.72 * NS, B1 = NZ0 + TR + O2 + 0.6, cz = (A0 + B1) / 2, dcam = (B1 - A0) / 0.9 / 2 / (Math.tan(20 * Math.PI / 180) * W / H);
    camAt([MAR + dcam, 1.45, cz], [MAR, 0.85, cz], 40);
    const k = clamp((t - 36.32) / 0.98), Nz = NZ0 + TR * k, anda = k > 0 && k < 1;
    CENARIO.forEach(c => { const b = new THREE.Box3().setFromObject(c.g); if (!b.isEmpty() && b.getCenter(V3(0, 0, 0)).distanceTo(cam.position) > 150) c.g.visible = false; });
    REDE_CHEIA.visible = true; REDE_CHEIA.position.set(MAR, 0.0, Nz); REDE_CHEIA.rotation.set(0, Math.PI / 2, 0); REDE_CHEIA.scale.setScalar(NS); REDE_CHEIA.updateMatrixWorld(true);
    const PUXA = { ...SOLTO_O, ...ikBaixo(1, 505, 575) }, lean = -7 * ease(t, 36.28, 36.45);   // inclinados PARA TRÁS (para longe da rede)
    P_('p1', MAR, Nz + O1, { e: 'serenoN', look: 0.45, cabeca: 3, lean, ...PUXA, ...(anda ? passo(t, 8) : {}) });
    P_('p2', MAR, Nz + O2, { e: 'serenoN', look: 0.45, cabeca: 3, lean, ...SOLTO_O, ...(anda ? passo(t, 8, 1.2) : {}) });
    for (const [i, kk] of ['p1', 'p2'].entries()) { const H = maoW(kk, 1); cordaEntre(CORDAS[i], H, V3(MAR + (i ? 0.12 : -0.12), 0.1, Nz + 0.72 * NS)); segura('corda', kk, 1, H, '#c8a870'); }
    _grupo = { nome: 'pescadores', ks: ['p1', 'p2'], n: 2, cabecas: true };
    _arrasto = { nome: 'rede cheia', pos: tt => V3(MAR, 0.1, NZ0 + TR * clamp((tt - 36.32) / 0.98)), t0: 36.26, t1: 37.34 };
  } else if (t < 39.94) {
    // ——— 20 · "separa os bons e joga fora os ruins,": [moldura] na pedra chata da praia, o monte de peixes da rede; um pescador põe um peixe BOM no cesto em "bons"
    //      (38,08); o outro devolve um peixe RUIM ao mar em "joga fora" (38,55): ele cai na água em "ruins" (39,25), inteiro ———
    _cena = '20 separa'; _foco = ['p1', 'p2']; _alt = 0.25; parab();
    amb('marL');
    const al = [PEDRA_M.x, 0.95, PEDRA_M.z - 0.3];
    camAt(pos(al, 0, 5.2, 1.35), al, 40);
    PEDRA_G.visible = true;
    REDE_CHEIA.visible = true; REDE_CHEIA.position.set(PEDRA_M.x - 0.5, PEDRA_H - 0.02, PEDRA_M.z - 0.02); REDE_CHEIA.scale.setScalar(0.5); REDE_CHEIA.updateMatrixWorld(true);
    CESTO_B.visible = true; CESTO_B.position.set(PEDRA_M.x + 0.0, PEDRA_H, PEDRA_M.z + 0.2); CESTO_B.rotation.set(0, 0, 0); CESTO_B.userData.peixes[4].visible = t >= 38.25; CESTO_B.updateMatrixWorld(true);
    poe('p1', ...PQ.p1); poe('p2', ...PQ.p2);
    const Hp = V3(PEDRA_M.x - 0.42, PEDRA_H + 0.12, PEDRA_M.z - 0.05), Bc = V3(CESTO_B.position.x, PEDRA_H + 0.34, CESTO_B.position.z);
    const [uh, vh] = uvVis('p1', Hp), [ub, vb] = uvVis('p1', Bc);
    const PUXA = { ...SOLTO_O, ...ikBaixo(1, 520, 560) }, PUXA2 = { ...SOLTO_O, ...ikBaixo(1, 470, 600) };
    const via = (sd, pts) => { let o = pts[0][1]; for (let i = 1; i < pts.length; i++) { const [tt, P] = pts[i], [t0, P0] = pts[i - 1]; if (t >= tt) { o = P; continue; } if (t > t0) { const kk = sm((t - t0) / (tt - t0)); o = [lerp(P0[0], P[0], kk), lerp(P0[1], P[1], kk)]; } break; } const sR = ramoDe({ ...SOLTO_O, ...ikBaixo(sd, sd > 0 ? 438 : 162, 470) }, sd); return ikRamo(sd, o[0], o[1], sR); };   // o RAMO do cotovelo FIXO (o de dentro e de baixo, o da mão no peito): nunca troca de lado (regra 48) nem abre para fora (regras 4/82/197)
    const a1 = via(1, [[37.4, [520, 560]], [37.75, [uh, vh]], [37.8, [uh, vh]], [38.05, [ub, vb]], [38.3, [ub, vb]], [38.7, [421, 690]]]);
    P_('p1', ...PQ.p1, { e: t < 38.1 ? 'serenoN' : 'alegre', look: 0.35, cabeca: 3, segura: t >= 37.75 && t < 38.12, ...SOLTO_O, armR: a1.armR, bendR: a1.bendR });
    if (t >= 37.75 && t < 38.12) peixeNaMao(PX_BOM, 'p1', 1, 0);
    else if (t >= 38.12 && t < 38.25) { PX_BOM.visible = true; PX_BOM.position.copy(Bc).add(V3(0, -0.2 * ease(t, 38.12, 38.25), 0.02)); PX_BOM.rotation.set(0, yawDe(PX_BOM), Math.PI / 2 - 0.2); }
    const ERG = { ...SOLTO_O, armR: 0.72, bendR: 0 }, a2 = t < 38.6 ? angMix(SOLTO_O, ERG, ease(t, 38.25, 38.55)) : angMix(ERG, SOLTO_O, ease(t, 38.75, 39.2));   // o braço RETO balança para o lado e solta o peixe (nunca cotovelo para fora)
    P_('p2', ...PQ.p2, { e: 'serenoN', look: 0.4, cabeca: 3, segura: t < 38.6, ...SOLTO_O, armR: a2.armR, bendR: a2.bendR });
    const W0 = V3(PEDRA_M.x + 1.25, 0.0, -2.9);
    if (t < 38.6) peixeNaMao(PX_RUIM, 'p2', 1, -1.2 + 1.2 * ease(t, 38.25, 38.55));
    else { const H0 = frente(poseCartao('p2', ...bracoPos(ERG, 1).mao), 0.07), u = ease(t, 38.6, 39.25); if (u < 1) { const P = arco(H0, W0, u, 0.45); PX_RUIM.visible = true; PX_RUIM.position.copy(P); PX_RUIM.rotation.set(0, yawDe(PX_RUIM), clamp(0.9 * Math.cos(Math.PI * u), -0.5, 0.5)); PX_RUIM.updateMatrixWorld(true); } }
    respingo(W0, t - 39.25);
    _devolve = { F: PX_RUIM, W0, chegou: t >= 39.25 }; _peixes.push(PX_BOM, PX_RUIM);
    _obj = ['peixes', [CESTO_B, REDE_CHEIA]]; _objMin = 0.08;
  } else if (t < 41.96) {
    // ——— 21 · "e ele avisa que no fim vai ser assim,": Jesus de perto, sério, a palma para cima ———
    _cena = '21 avisa'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 39.94, 41.96, 8, 6, 3.0, 2.85, 1.3);
    P_('jesus', ...JI, { e: fC(40.05, 41.9), look: 0.15, ...vai(FALA_J, ease(t, 40.2, 40.65)) }); _falam.push('jesus');
  } else if (t < 44.34) {
    // ——— 22 · "com anjos separando maus e justos,": [moldura] na praia; dois ANJOS de luz (sem rosto, sem orelhas), cada um com um CESTO — o dos peixes bons e o dos ruins —;
    //      em "separando" (42,64) andam para lados opostos ———
    _cena = '22 anjos'; _foco = ['anjo1', 'anjo2']; _alt = 0.25; parab();
    amb('marL');
    const al = [MAR + 0.2, 0.95, 3.0];
    camAt(pos(al, 0, 8.4, 1.8), al, 40);
    const k = clamp((t - 42.6) / 0.8), anda = k > 0 && k < 1;
    const A1 = { ...SOLTO_O, ...ikBaixo(1, 472, 655), semOrelhas: true }, A2 = { ...SOLTO_O, ...ikBaixo(-1, 128, 655), semOrelhas: true };
    P_('anjo1', MAR + 0.2 + 0.42 + 0.45 * k, 3.0, { ...A1, ...(anda ? passo(t, 6.6) : {}) }); P_('anjo2', MAR + 0.2 - 0.42 - 0.45 * k, 3.0, { ...A2, ...(anda ? passo(t, 6.6, 1) : {}) });
    for (const k2 of ['anjo1', 'anjo2']) glowPeito(k2, 0.22, 1.0, 560);
    cestoNaMao(CESTO_B, 'anjo1', 1, 'cesto dos bons'); cestoNaMao(CESTO_R, 'anjo2', -1, 'cesto dos ruins'); CESTO_B.userData.peixes[4].visible = true;
    _grupo = { nome: 'anjos', ks: ['anjo1', 'anjo2'], n: 2, cabecas: true }; _inteiros = [['cesto dos bons', [CESTO_B]], ['cesto dos ruins', [CESTO_R]]]; _cestos = [CESTO_B, CESTO_R]; _borda5 = [['cesto dos bons', [CESTO_B]], ['cesto dos ruins', [CESTO_R]]];
  } else if (t < 46.14) {
    // ——— 23 · "e os maus indo pra fornalha,": [moldura] a praia VAZIA ao entardecer; lá LONGE (45 m), uma fogueira PEQUENA, sem ninguém perto ———
    _cena = '23 fornalha'; _foco = []; _alt = 0; parab(); _fogo = true; _fogoLonge = true;
    amb('marL');   // [rev] a MESMA luz dourada do plano 22 (nada de céu azul de meio-dia); o horizonte perto de 40% do alto
    camMove(t, 44.34, 46.14, [MAR + 1.0, 1.45, 4.6], [MAR + 1.2, 1.43, 4.5], [MAR + 30, 1.45 - 28.6 * Math.tan(0.2 * Math.tan(20 * Math.PI / 180)), 2.2], [MAR + 30, 1.45 - 28.6 * Math.tan(0.2 * Math.tan(20 * Math.PI / 180)), 2.2], 40);
    FOGO.position.set(MAR + 46, 0, 3.0); FOGO.visible = true; CHAMAS.forEach((c, i) => { c.scale.y = 0.85 + 0.2 * Math.sin(t * 9 + i * 2); });
    glow(FOGO.position.x, 0.6, FOGO.position.z - 0.3, 2.4, 0.5);
    for (let i = 0; i < 5; i++) { const a = ((t * 0.35 + i / 5) % 1); fumo(FOGO.position.x + 0.3 * Math.sin(i + t), 1.2 + a * 5, FOGO.position.z - 0.5, 1.2 + a * 2.4, 0.45 * (1 - a), '#c8c0b8'); }
  } else if (t < 48.54) {
    // ——— 24 · "com choro e ranger de dentes.": Jesus de perto, sério e triste, a cabeça um pouco baixa (fora da moldura: ele conta) ———
    _cena = '24 choro'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 46.14, 48.54, -8, -6, 3.0, 2.85, 1.3);
    P_('jesus', ...JI, { e: fala(t, 46.45, 48.5, 'falaTriste', 'sad'), look: 0, queixo: 0.15 * ease(t, 46.3, 46.75) }); _falam.push('jesus');
  } else if (t < 50.92) {
    // ——— 25 · "aí Jesus olha na cara deles e manda:": a casa em 3/4; Jesus VIRA a cabeça e os olhos para os discípulos em "olha" (49,2) ———
    _cena = '25 olha'; _foco = ['jesus', 'd1', 'd2', 'd3']; _alt = 0.25; _fora = false;
    amb('casaW'); casaLuz();
    const al = [KX - 0.1, 1.0, 0.5];
    camAt(pos(al, 10, 9.0, 0.8), al, 40);
    const ko = ease(t, 48.95, 49.35);
    P_('jesus', ...JI, { e: t < 48.8 ? 'sad' : 'serenoN', look: lerp(0, -0.65, ko), cabeca: -4 * ko });
    discipulos({}, { e: 'serenoN', look: 0.55, cabeca: 3 });
  } else if (t < 52.36) {
    // ——— 26 · "'entenderam tudo isso?'": Jesus de perto (pela esquerda), a palma para cima para eles ———
    _cena = '26 entenderam'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 50.92, 52.36, -14, -12, 3.0, 2.9, 1.3);
    P_('jesus', ...JI, { e: fC(51.0, 52.3), look: -0.45, cabeca: -3, ...vai(FALA_L, ease(t, 51.0, 51.45)) }); _falam.push('jesus');
  } else if (t < 53.86) {
    // ——— 27 · "e eles: 'sim'.": os três de perto, sorrindo, ACENAM com a cabeça em "sim" (53,1) ———
    _cena = '27 sim'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25; _fora = false;
    amb('casaW'); casaLuz();
    const al = [KX - 0.6, 1.15, 0.5];
    camMove(t, 52.36, 53.86, pos(al, -6, 7.0, 0.2), pos(al, -5, 6.85, 0.2), al, al, 38);
    const ac = (ph) => 12 * Math.max(0, Math.sin((t - 53.05 - ph) * Math.PI * 2 / 0.4)) * (t > 53.05 + ph && t < 53.85 ? 1 : 0);
    discipulos({ d3: { aceno: ac(0) }, d2: { aceno: ac(0.06) }, d1: { aceno: ac(0.12) } }, { e: fA(53.08, 53.84), look: 0.55, cabeca: 3 });
  } else if (t < 55.00) {
    // ——— 28 · "e ele fecha:": Jesus de perto, a palma sobe ———
    _cena = '28 fecha'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 53.86, 55.00, 6, 5, 2.95, 2.85, 1.3);
    P_('jesus', ...JI, { e: fC(53.95, 54.95), look: 0.05, ...vai(FALA_J, ease(t, 54.0, 54.45)) }); _falam.push('jesus');
  } else if (t < 58.12) {
    // ——— 29 · "'então quem aprende sobre o reino é como pai de família": [moldura] a casa do PAI de família (grisalho) com o FILHO; o BAÚ aberto no banco, à frente dele;
    //      ele mostra o baú com a palma para cima e o filho olha para ele ———
    _cena = '29 pai'; _foco = ['pai', 'filho']; _alt = 0.25; parab(); _fora = false;
    amb('casaP'); glow(LAMP_P.x, LAMP_P.y + 0.05, -2.2, 0.55, 0.85); glow(LAMP_P.x, LAMP_P.y + 0.05, -2.2, 1.4, 0.25);
    const al = [PX - 0.2, 0.95, 0.3];
    camAt(pos(al, 0, 5.3, 1.0), al, 40);
    ESC.filho = 0.72;
    P_('filho', ...FILHO_Q, { e: 'alegre', look: 0.5, cabeca: 3, ergue: 0.2 });
    P_('pai', ...PAI_Q, { e: 'alegre', look: -0.3, cabeca: -2, ...vai(FALA_C, ease(t, 56.3, 56.75) * (1 - ease(t, 57.45, 57.9))) });
    poeCoisa(NOVO, ...N_REPOUSO, 0); poeCoisa(VELHO, ...V_REPOUSO, 0.1);
    _bau = true;
  } else if (t < 64.44) {
    // ——— 30 · "que tira do tesouro coisa nova e coisa velha' tipo juntando o que já tinha com o que tá nascendo agora.": [moldura] de perto; a mão direita tira do baú
    //      o VASINHO NOVO com o broto ("nova", 59,6) e a esquerda o PERGAMINHO VELHO meio aberto, em branco ("velha", 60,5), e os mostra ao lado do corpo com os braços retos; em "juntando" (61,9) ele POUSA os dois juntos, lado a lado, em cima do baú e,
    //      em "nascendo" (63,1), o broto CRESCE ———
    _cena = '30 nova velha'; _foco = ['pai']; _alt = 0.40; parab(); _fora = false;
    amb('casaP'); glow(LAMP_P.x, LAMP_P.y + 0.05, -2.2, 0.55, 0.85); glow(LAMP_P.x, LAMP_P.y + 0.05, -2.2, 1.4, 0.25);
    const al = [PAI_Q[0] + 0.05, 1.02, PAI_Q[1] + 0.2];
    camMove(t, 58.12, 64.44, pos(al, 10, 3.0, 0.75), pos(al, 6, 2.8, 0.7), al, al, 38);
    poe('pai', ...PAI_Q);
    // as MÃOS andam em linha reta entre pontos do cartão (ramo do cotovelo fixo, por dentro); cada coisa SÓ passa para a mão quando a mão chega ao ponto dela no tampo
    //   (o ponto de repouso é o próprio ponto da mão) e, no pouso, fica no tampo exatamente onde a mão a soltou — a mão continua visível sobre o tampo e só depois sai
    const via = (sd, pts) => { let o = pts[0][1]; for (let i = 1; i < pts.length; i++) { const [tt, P] = pts[i], [t0, P0] = pts[i - 1]; if (t >= tt) { o = P; continue; } if (t > t0) { const kk = sm((t - t0) / (tt - t0)); o = [lerp(P0[0], P[0], kk), lerp(P0[1], P[1], kk)]; } break; } const sR = ramoDe({ ...SOLTO_O, ...ikBaixo(sd, sd > 0 ? 438 : 162, 470) }, sd); return ikRamo(sd, o[0], o[1], sR); };
    const aR = via(1, [[58.55, [421, 690]], [58.95, N_REPOUSO], [59.15, N_REPOUSO], [59.75, [490, 671]], [61.3, [490, 671]], [61.85, N_POUSO], [62.3, N_POUSO], [62.7, [421, 690]]]);
    const aL = via(-1, [[59.75, [179, 690]], [60.1, V_REPOUSO], [60.25, V_REPOUSO], [60.85, [110, 671]], [61.3, [110, 671]], [61.85, V_POUSO], [62.3, V_POUSO], [62.7, [179, 690]]]);
    const kb = ease(t, 63.1, 63.7);
    P_('pai', ...PAI_Q, { e: 'alegre', look: t < 62.8 ? 0.1 : 0.05, queixo: 0.18 * ease(t, 62.6, 63.0), segura: t >= 58.95 && t < 61.85, ...SOLTO_O, armR: aR.armR, bendR: aR.bendR, armL: aL.armL, bendL: aL.bendL });
    const naMao = sd => bracoPos(_pose.pai.arms, sd).mao;
    if (t < 58.95) poeCoisa(NOVO, ...N_REPOUSO, 0); else if (t < 61.85) { poeCoisa(NOVO, ...naMao(1), 0); segura('vaso novo', 'pai', 1, maoW('pai', 1), '#e8743a'); } else poeCoisa(NOVO, ...N_POUSO, 0);
    if (t < 60.1) poeCoisa(VELHO, ...V_REPOUSO, 0.1); else if (t < 61.85) { poeCoisa(VELHO, ...naMao(-1), 0.1); segura('pergaminho velho', 'pai', -1, maoW('pai', -1), '#d8bc84'); } else poeCoisa(VELHO, ...V_POUSO, 0.1);
    _coisas = [[NOVO, t < 58.95 ? N_REPOUSO : t < 61.85 ? naMao(1) : N_POUSO, 1], [VELHO, t < 60.1 ? V_REPOUSO : t < 61.85 ? naMao(-1) : V_POUSO, -1]];
    BROTO_N.scale.setScalar(1 + 1.3 * kb);
    _obj = ['coisa nova e coisa velha', [NOVO, VELHO]]; _objMin = 0.08; _bau = true;
    if (t > 63.1) _transf = { nome: 'broto', objs: [NOVO], P0: NOVO.localToWorld(V3(0, 0.2, 0)), P: NOVO.localToWorld(V3(0, 0.2 * (1 + 1.3 * kb), 0)), naPalavra: false, fim: false };
  } else if (t < 68.54) {
    // ——— 31 · "fica aquela sensação de que quando algo é valioso de verdade,": os três discípulos de perto; em "valioso" (66,8) um BRILHO quente cresce ATRÁS de cada um
    //      (a cor deles nunca muda: regra 194) e eles erguem o rosto, sorrindo ———
    _cena = '31 valioso'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25; _fora = false;
    amb('casaW'); casaLuz();
    const al = [KX - 0.6, 1.15, 0.5];
    camMove(t, 64.44, 68.54, pos(al, 3, 7.1, 0.25), pos(al, 1, 6.85, 0.25), al, al, 38);
    const kb = ease(t, 66.6, 67.4);
    discipulos({}, { e: 'alegre', look: 0.1, ergue: 0.3 * kb });
    for (const k of ['d1', 'd2', 'd3']) brilha(k, kb);
  } else {
    // ——— 32 · "muda tudo por dentro e por fora.": Jesus de perto; a mão no peito em "dentro" (69,7) e, em "fora" (70,6), a palma se abre para fora, sorrindo ———
    _cena = '32 dentro fora'; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaC'); casaLuz();
    closeA(JI, 68.54, DUR, 8, 6, 3.0, 2.8, 1.3);
    const kp = ease(t, 69.3, 69.62) * (1 - ease(t, 70.15, 70.5)), kf = ease(t, 70.3, 70.7), Pl = gesto(PEITO_JC, kp), Pr = vai(FALA_J, kf);
    P_('jesus', ...JI, { e: t < 70.45 ? fC(68.6, 70.3) : fA(70.5, 71.2), look: 0.1, armL: Pl.armL, bendL: Pl.bendL, armR: Pr.armR, bendR: Pr.bendR, ...(kf > 0.5 ? { concha: kp > 0.5 && TESTE === 'peitoAntigo' ? true : 'd' } : kp > 0.5 && TESTE === 'peitoAntigo' ? { concha: 'e' } : {}) }); _falam.push('jesus');
  }

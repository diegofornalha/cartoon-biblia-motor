  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  // [112] o HOREB: sem a mesa da metáfora, sem o cachorrinho; as pedras, a poeira, o fogo e a brisa só onde o plano chama
  MESA_G.visible = false; PEDRAS_V.forEach(m => m.visible = false); POEIRA.forEach(m => m.visible = false); _pi = 0; _poeira = []; _pedras = []; FOGO_E.visible = false; _fogoE = null; _brisa = null; brisa(t, 0.12);
  const E_ = (x, z, p, y = 0) => P_('elias', x, z, p, y);
  let _capaModo = 'capa'; _capaK = 0;   // [revisão v113 · 5] o manto de Elias (069): 'capa' vestida nos ombros; 'seg' = seguro nas mãos (fechado na frente → véu por cima da cabeça)
  if (t < 1.62) {
    // ——— 01 · "elias tá no limite,": ELIAS de perto (título), parado no caminho de pedra ao pé do Horeb, cansado e triste; a câmera se aproxima ———
    _cena = '01 limite'; _foco = ['elias']; _alt = 0.40;
    amb('horebC');
    const Q = [EX - 9.0, 3.0];
    closeA(Q, 0, 1.62, -8, -5, 3.6, 3.0, 1.25);
    E_(...Q, { e: 'sad', look: -0.15, cabeca: -3 });
  } else if (t < 3.52) {
    // ——— 02 · "depois de uma viagem puxada,": a câmera FIXA; Elias atravessa da ESQUERDA para a DIREITA (≥ 1/3 da largura: regras 10/38/51), devagar, cansado ———
    _cena = '02 viagem'; _foco = ['elias']; _alt = 0.25; _dirKey = 'vai';
    amb('horeb');
    const al = [EX - 9.0, 1.0, 3.0]; camAt(pos(al, 0, 8.2, 0.4), al, 38);
    const x = lerp(EX - 10.0, EX - 8.75, clamp((t - 1.62) / 1.9));
    E_(x, 3.0, { e: 'sad', look: 0.3, ...passo(t, 5.6), lean: 4 });
    _partida = { elias: proj(x, 1.0, 3.0)[0] };
  } else if (t < 5.33) {
    // ——— 03 · "e chega no horeb, só querendo um canto pra se esconder": [revisão v113 · 2] a MONTANHA inteira ao fundo (o pico e o ombro da laje contra o céu,
    //      a boca da gruta no pé) e Elias PERTO da câmera (≥ 25%), andando para a direita, cansado; no fim ele para e olha para a gruta ———
    _cena = '03 horeb'; _foco = ['elias']; _alt = 0.25; _dirKey = 'vai';
    amb('horeb');
    const al = [EX - 0.5, -0.45, EZ0], C = [EX - 1.5, 2.5, EZ0 + 28]; camAt(C, al, 40);   // a câmera ALTA (2,5 m), olhando um pouco para baixo: a cabeça de Elias fica abaixo da boca da gruta (regra 109)
    const q = clamp((t - 3.52) / 1.0), f = 6.8 / 28, x = lerp(C[0], al[0], f) - 0.5 + 0.55 * q, z = lerp(C[2], al[2], f);
    E_(x, z, { e: 'sad', look: 0.3 + 0.25 * ease(t, 4.7, 5.1), ...(q < 1 ? passo(t, 5.6) : {}) });
  } else if (t < 8.22) {
    // ——— 04 · "numa gruta e passar a noite.": Elias ENTRA na boca da gruta (câmera fixa, de lado: anda para a direita e para dentro) e para lá dentro, na sombra ———
    _cena = '04 entra'; _foco = ['elias']; _alt = 0.25;
    amb('horeb');
    const al = [BOCA.x - 0.2, 1.3, EZ0 - 0.2]; camAt(pos(al, -32, 7.6, 0.35), al, 38);
    const q = clamp((t - 5.33) / 2.3), x = lerp(BOCA.x - 1.9, BOCA.x + 0.1, q), z = lerp(EZ0 + 1.6, EZ0 - 1.4, q);
    E_(x, z, { e: 'sad', look: 0.2, ...(q < 1 ? passo(t, 5.6) : {}) });
  } else if (t < 10.92) {
    // ——— 05 · "aí do nada vem a voz do Senhor na gruta:": DENTRO da gruta (a rocha escura atrás); Elias cansado e, em "voz" (9,36), ERGUE a cabeça, assustado ———
    _cena = '05 voz'; _foco = ['elias']; _alt = 0.40; _fora = false;
    amb('gruta');
    closeA(GR, 8.22, 10.92, 10, 7, 3.4, 3.2, 1.25);
    const kv = ease(t, 9.3, 9.7);
    E_(...GR, { e: t < 9.36 ? 'sad' : t < 10.2 ? 'choque' : 'perplexo', look: 0.2 - 0.5 * kv, cabeca: -3 * (1 - kv), ergue: 0.35 * kv });
  } else if (t < 12.77) {
    // ——— 06 · "'que fazes aqui, elias?',": Elias, do outro lado, ainda olhando para o alto da gruta, perplexo, as mãos soltas ———
    _cena = '06 que fazes'; _foco = ['elias']; _alt = 0.30;  _fora = false;
    amb('gruta');
    const al = [GR[0], 1.05, GR[1]]; camMove(t, 10.92, 12.77, pos(al, -14, 5.0, 0.3), pos(al, -12, 4.85, 0.3), al, al, 38);
    E_(...GR, { e: 'perplexo', look: -0.3, ergue: 0.35 });
  } else if (t < 16.60) {
    // ——— 07 · "e ele já solta: 'eu fui zeloso, mas israel largou a aliança,": Elias FALA, triste; em "zeloso" (14,32) abre as mãos, palmas para cima (o desabafo) ———
    _cena = '07 zeloso'; _foco = ['elias']; _alt = 0.40; _fora = false;
    amb('gruta');
    closeA(GR, 12.77, 16.60, 6, 4, 3.3, 3.15, 1.25);
    const kr = ease(t, 14.2, 14.7);
    E_(...GR, { e: t < 13.3 ? 'perplexo' : fT(14.05, 16.55), look: 0, ergue: 0.35 * (1 - ease(t, 13.0, 13.4)), ...ROGA(kr) });
    _falam.push('elias');
  } else if (t < 19.40) {
    // ——— 08 · "derrubou os altares, mataram os profetas…": Elias continua, as mãos abertas descem devagar e se juntam (sem mostrar nada disso: só o rosto triste) ———
    _cena = '08 altares'; _foco = ['elias']; _alt = 0.30; _fora = false;
    amb('gruta');
    const al = [GR[0], 1.05, GR[1]]; camMove(t, 16.60, 19.40, pos(al, -18, 5.2, 0.3), pos(al, -16, 5.0, 0.3), al, al, 38);
    E_(...GR, { e: fT(16.61, 19.3), look: -0.1, cabeca: -3 * ease(t, 18.4, 18.9), ...ORA_ROGA(1 - ease(t, 18.0, 18.9)) });
    _falam.push('elias');
  } else if (t < 22.36) {
    // ——— 09 · "sobrou só eu, e ainda tão querendo me matar'.": Elias de perto, as mãos postas baixas, a cabeça baixa, triste ———
    _cena = '09 so eu'; _foco = ['elias']; _alt = 0.40; _fora = false;
    amb('gruta');
    closeA(GR, 19.40, 22.36, 12, 9, 3.15, 3.0, 1.25);
    E_(...GR, { e: fT(19.41, 22.3), look: -0.1, cabeca: -3, ...ORA_B });
    _falam.push('elias');
  } else if (t < 23.98) {
    // ——— 10 · "o Senhor vira e manda:": Elias ergue o rosto para o alto da gruta (a voz), surpreso ———
    _cena = '10 manda'; _foco = ['elias']; _alt = 0.30; _fora = false;
    amb('gruta');
    const al = [GR[0], 1.05, GR[1]]; camMove(t, 22.36, 23.98, pos(al, -6, 5.1, 0.3), pos(al, -5, 4.95, 0.3), al, al, 38);
    const ke = ease(t, 22.9, 23.3);
    E_(...GR, { e: t < 23.0 ? 'sad' : 'perplexo', look: -0.3 * ke, cabeca: -3 * (1 - ke), ergue: 0.35 * ke, ...ORA_B });
  } else if (t < 26.92) {
    // ——— 11 · "'sai e fica no monte, porque eu vou passar',": Elias de perto, olhando para a BOCA da gruta (para a câmera, à direita), perplexo ———
    _cena = '11 sai'; _foco = ['elias']; _alt = 0.40; _fora = false;
    amb('gruta');
    closeA(GR, 23.98, 26.92, -10, -8, 3.2, 3.05, 1.25);
    const kl = ease(t, 24.0, 24.5);
    E_(...GR, { e: 'perplexo', look: lerp(-0.3, 0.55, kl), cabeca: 5 * kl, ergue: 0.35 * (1 - kl), ...ORA_B });
    _olhar = { k: 'elias', lado: 1, a: 23.98, b: 24.55 };
  } else if (t < 29.82) {
    // ——— 12 · "e elias vai, meio travado, esperando.": de FORA da gruta, olhando para dentro: Elias vem do escuro até perto da boca, devagar, e PARA, esperando ———
    _cena = '12 travado'; _foco = ['elias']; _alt = 0.25;
    amb('horeb');
    const al = [BOCA.x + 0.1, 1.2, EZ0 - 1.4]; camAt(pos(al, 4, 6.6, 0.3), al, 38);
    const q = clamp((t - 26.95) / 1.85), z = lerp(EZ0 - 3.4, ENTRADA_IN[1], q);
    E_(ENTRADA_IN[0], z, { e: 'perplexo', look: 0, lean: -3 * (1 - q), ...(q < 1 ? passo(t, 4.4) : {}), ...ORA_B });
  } else if (t < 32.16) {
    // ——— 13 · "vem um vento absurdo rasgando pedra,": [revisão v113 · 1/3] INSERT sem ninguém (como o 18): o ombro da laje de lado, o VENTO varre a encosta (a poeira, o mato
    //      deitado) e as PEDRAS se soltam uma a uma, em alturas e distâncias diferentes, e rolam para a DIREITA (uma rola na palavra "pedra"); a reação de Elias fica no 14 ———
    _cena = '13 vento'; _foco = []; _alt = 0; _insert = true;
    amb('horebV');   // o céu do vendaval, um pouco mais escuro (o brilho não salta nos cortes 12 → 13 → 14)
    const al = [EX + 5.0, 2.4, EZ0 + 0.3]; camMove(t, 29.82, 32.16, pos(al, 4, 12.0, 2.2), pos(al, 5, 11.6, 2.2), al, al, 44);
    pedrasRolam(t, 30.2); vento(t, 29.82, ease(t, 29.9, 30.3));
    brisa(t, 0.12 + 0.9 * ease(t, 29.9, 30.3));
  } else if (t < 33.36) {
    // ——— 14 · "depois um terremoto,": Elias na boca, mais perto: a câmera e o chão TREMEM (sem flash, o brilho não muda); ele se encolhe, assustado ———
    _cena = '14 terremoto'; _foco = ['elias']; _alt = 0.25;
    amb('horeb');
    const al = [ENTRADA_IN[0], 1.1, ENTRADA_IN[1]]; camAt(pos(al, 14, 6.4, 0.3), al, 38);
    tremeCam(t, 0.045 * ease(t, 32.2, 32.5) * (1 - 0.6 * ease(t, 33.0, 33.36)));
    E_(...ENTRADA_IN, { e: 'choque', look: 0.4, lean: -3, bob: -0.006 * Math.abs(Math.sin(t * 40)), ...ORA_B });
  } else if (t < 35.20) {
    // ——— 15 · "depois um fogo pesado…": [revisão v113 · 1/4] INSERT sem ninguém: o FOGO pega no mato seco do ombro da laje (as línguas de chama aprovadas em 063, em várias
    //      alturas, sem disco de luz), longe da boca; a pilha inteira dentro do quadro (≥ 5% das bordas) ———
    _cena = '15 fogo'; _foco = []; _alt = 0; _insert = true;
    amb('horeb');
    const al = [EX + 4.4, 3.6, EZ0 + 0.2]; camMove(t, 33.36, 35.20, pos(al, 8, 10.5, 0.2), pos(al, 9, 10.1, 0.2), al, al, 40);
    fogoEncosta(t, ease(t, 33.45, 34.0));
    _fogoLonge = { k: 'elias' };
  } else if (t < 38.46) {
    // ——— 16 · "e nada, tipo, o Senhor não tá em nenhum desses.": Elias de perto, perplexo: balança a cabeça devagar (não) e fica sereno ———
    _cena = '16 nada'; _foco = ['elias']; _alt = 0.40;
    amb('horebC');
    closeA(ENTRADA_IN, 35.20, 38.46, -6, -4, 3.3, 3.15, 1.25, 34, -0.05);
    E_(...ENTRADA_IN, { e: t < 37.6 ? 'perplexo' : 'serenoN', look: 0.2, nega: 10 * Math.sin((t - 35.4) * 7) * pulso(t, 35.4, 1.5), ...ORA_B });
  } else if (t < 41.10) {
    // ——— 17 · "aí passa tudo e chega só um sussurro,": tudo se acalma; o capim da entrada balança DE LEVE e uma LUZ SUAVE desce de fora do quadro até a soleira ———
    _cena = '17 sussurro'; _foco = ['elias']; _alt = 0.25;
    amb('horebB');
    const al = [ENTRADA_IN[0] + 0.6, 1.2, ENTRADA_IN[1] + 0.6]; camMove(t, 38.46, 41.10, pos(al, 16, 7.2, 0.3), pos(al, 14, 7.0, 0.3), al, al, 38);
    brisa(t, 0.12 + 0.18 * ease(t, 39.4, 40.2));
    _luzBrisa = ease(t, 39.5, 40.4); _luzP = V3(ENTRADA_IN[0], 0, ENTRADA_IN[1] - 0.6);
    E_(...ENTRADA_IN, { e: 'serenoN', look: 0.3, ...ORA_B });
  } else if (t < 43.80) {
    // ——— 18 · "uma brisa mansa, quase imperceptível,": INSERT: o capim e a giesta junto da boca, balançando de leve na luz suave (sem ninguém) ———
    _cena = '18 brisa'; _foco = []; _alt = 0; _insert = true;
    amb('horebB');
    const al = [BOCA.x + 3.25, 0.75, EZ0 + 1.45]; camMove(t, 41.10, 43.80, pos(al, -4, 4.7, 0.2), pos(al, -2, 4.5, 0.2), al, al, 40);
    brisa(t, 0.30);
    _luzBrisa = 1; _luzP = V3(BOCA.x + 3.25, 0, EZ0 + 1.0);
    _obj = ['giesta', [GIESTA]]; _objMin = 0.10;
  } else if (t < 45.50) {
    // ——— 19 · "e elias entende na hora,": Elias de perto, na luz suave: o rosto se acalma, reverente ———
    _cena = '19 entende'; _foco = ['elias']; _alt = 0.40;
    amb('horebB');
    closeA(ENTRADA_IN, 43.80, 45.50, 8, 6, 3.3, 3.15, 1.25, 34, -0.05);
    E_(...ENTRADA_IN, { e: t < 44.3 ? 'serenoN' : 'reverente', look: 0.25, ...ORA_B });   // [r2 · 4] a capa vestida (069), as mãos postas e baixas
    _luzBrisa = 1; _ora = true; _luzP = V3(ENTRADA_IN[0], 0, ENTRADA_IN[1] - 0.6);
  } else if (t < 46.84) {
    // ——— 20 · "cobre o rosto com o manto": [revisão v113 r2 · 1/5] de outro lado (yaw −25, mais longe que o 19: sem puxão no corte): as mãos pegam a barra da capa,
    //      sobem por fora do cabelo (cotovelo dobrado), põem o pano na cabeça (justo, alargando até os ombros) e descem segurando as bordas na frente da cintura ———
    _cena = '20 cobre'; _foco = ['elias']; _alt = 0.40;
    amb('horebB');
    closeA(ENTRADA_IN, 45.50, 46.84, -25, -23, 4.6, 4.45, 1.2, 34, -0.05);
    const kc = ease(t, 45.58, 46.40);
    E_(...ENTRADA_IN, { e: 'reverente', look: 0.25, ...cobreK(kc) }); _capaModo = 'seg';
    _luzBrisa = 1; _ora = true; _luzP = V3(ENTRADA_IN[0], 0, ENTRADA_IN[1] - 0.6); _cobre = { k: 'elias', a: 45.58, b: 46.40, palavra: 46.44 };
  } else if (t < 48.70) {
    // ——— 21 · "e fica na entrada da gruta.": de fora (≥ 30%): Elias, coberto pelo manto (as mãos e os antebraços à vista segurando as bordas na frente), SAI até a soleira
    //      da gruta e fica de pé ali, na luz suave ———
    _cena = '21 entrada'; _foco = ['elias']; _alt = 0.30;
    amb('horebB');
    const al = [BOCA.x + 0.1, 1.15, EZ0 - 0.1]; camAt(pos(al, 10, 5.9, 0.15), al, 38);
    const q = clamp((t - 46.84) / 1.0), z = lerp(ENTRADA_IN[1], ENTRADA[1], q);
    E_(ENTRADA[0], z, { e: 'reverente', look: 0, ...cobreK(1), ...(q < 1 ? passo(t, 4.4) : {}) }); _capaModo = 'seg';
    _luzBrisa = 1; _ora = true; _luzP = V3(ENTRADA[0], 0, z - 0.6); _soleira = { k: 'elias', ate: 48.0 };
  } else if (t < 50.33) {
    // ——— 22 · "a voz pergunta de novo:": Elias na entrada, de perto; ao ouvir a voz, tira o manto da cabeça (o caminho do 20 ao contrário) e a capa volta aos ombros ———
    _cena = '22 de novo'; _foco = ['elias']; _alt = 0.40;
    amb('horebB');
    closeA(ENTRADA, 48.70, 50.33, -16, -14, 4.5, 4.35, 1.2, 34, -0.05);
    const kd = ease(t, 49.0, 49.98);
    E_(...ENTRADA, { e: 'reverente', look: 0.1, ...cobreK(1 - kd) }); _capaModo = 'seg';
    _luzBrisa = 1; _ora = true; _luzP = V3(ENTRADA[0], 0, ENTRADA[1] - 0.6);
  } else if (t < 52.26) {
    // ——— 23 · "'que fazes aqui, elias?',": Elias na entrada (o outro lado), sereno, escutando ———
    _cena = '23 que fazes'; _foco = ['elias']; _alt = 0.30;
    amb('horebB');
    const al = [ENTRADA[0], 1.05, ENTRADA[1]]; camMove(t, 50.33, 52.26, pos(al, 12, 5.0, 0.3), pos(al, 10, 4.85, 0.3), al, al, 38);
    E_(...ENTRADA, { e: t < 50.6 ? 'reverente' : 'serenoN', look: 0.2, ...ORA_B });
    _luzBrisa = 1; _ora = t < 50.6; _luzP = V3(ENTRADA[0], 0, ENTRADA[1] - 0.6);
  } else if (t < 53.90) {
    // ——— 24 · "e ele repete o desabafo,": Elias FALA de novo, triste; as mãos abrem, palmas para cima ———
    _cena = '24 desabafo'; _foco = ['elias']; _alt = 0.40;
    amb('horebB');
    closeA(ENTRADA, 52.26, 53.90, -4, -3, 3.25, 3.1, 1.25, 34, -0.05);
    E_(...ENTRADA, { e: t < 52.6 ? 'serenoN' : fT(52.6, 53.86), look: 0.1, ...ORA_ROGA(ease(t, 52.8, 53.3)) });
    _falam.push('elias');
  } else if (t < 56.08) {
    // ——— 25 · "e o Senhor fala o próximo passo:": Elias escuta: as mãos descem, o rosto se acalma ———
    _cena = '25 passo'; _foco = ['elias']; _alt = 0.30;
    amb('horebB');
    const al = [ENTRADA[0], 1.05, ENTRADA[1]]; camMove(t, 53.90, 56.08, pos(al, 16, 5.1, 0.3), pos(al, 14, 4.95, 0.3), al, al, 38);
    E_(...ENTRADA, { e: t < 54.6 ? 'sad' : 'serenoN', look: 0.2, ...reta(ROGA_A, SOLTO_O, ease(t, 54.5, 55.2)), ...(t < 54.85 ? { concha: true } : {}) });
  } else if (t < 57.98) {
    // ——— 26 · "voltar pelo deserto de damasco,": a VISÃO (moldura dourada): Elias atravessa o deserto pela estrada de Damasco, da esquerda para a direita (câmera fixa) ———
    _cena = '26 damasco'; _foco = ['elias']; _alt = 0.25; _dirKey = 'vai';
    amb('lembraH'); MOLDURA.visible = true; _visao = true;
    const al = [VD[0], 1.0, VD[1]]; camAt(pos(al, 0, 8.4, 0.4), al, 38);
    const qv = clamp((t - 56.08) / 1.85), x = lerp(VD[0] - 0.92, VD[0] + 0.45, qv);
    E_(x, VD[1], { e: 'serenoN', look: 0.35, ...(qv < 1 ? passo(t, 5.8) : {}) });
    _partida = { elias: proj(x, 1.0, VD[1])[0] };
  } else if (t < 59.46) {
    // ——— 27 · "ungir hazael, jeú": a VISÃO: HAZAEL (o turbante de Aram) e JEÚ (o manto azul de Israel) à esquerda; ELIAS à direita ERGUE o CHIFRE DE ÓLEO na mão esquerda,
    //      para o lado deles (o óleo de ungir: regra 73, longe dos rostos); cada um ergue o rosto quando é chamado ———
    _cena = '27 hazael jeu'; _foco = ['hazael', 'jeu', 'elias']; _alt = 0.25;
    amb('lembraH'); MOLDURA.visible = true; _visao = true;
    const al = [VD[0] - 0.05, 1.0, VD[1] - 0.2]; camMove(t, 57.98, 59.46, pos(al, -18, 8.2, 0.3), pos(al, -18, 8.0, 0.3), al, al, 38);
    const kh = ease(t, 58.3, 58.7), kj = ease(t, 59.0, 59.4);
    P_('hazael', VD[0] - 0.95, VD[1] - 0.2, { e: 'serenoN', look: 0.3, ergue: 0.25 * kh });
    P_('jeu', VD[0] - 0.12, VD[1] - 0.2, { e: 'serenoN', look: 0.3, ergue: 0.25 * kj });
    const kx = ease(t, 58.22, 58.62) * (1 - ease(t, 59.02, 59.40)), mE = [lerp(150, 70, kx), lerp(640, 460, kx)];   // [r2 · 7] ERGUE o chifre para eles (e baixa antes do corte)
    E_(VD[0] + 0.88, VD[1] - 0.2, { e: 'serenoN', look: -0.4, ...SOLTO_O, ...ikRamo(-1, mE[0], mE[1], ramoDe({ ...SOLTO_O, ...ikBaixo(-1, 150, 640) }, -1)) });
    _grupo = { nome: 'hazael e jeú', ks: ['hazael', 'jeu'], n: 2 }; _chifre = 'elias';
  } else if (t < 61.08) {
    // ——— 28 · "e eliseu no lugar dele,": a VISÃO: Elias e ELISEU, lado a lado; Elias mostra Eliseu com a palma aberta para cima (o sucessor) ———
    _cena = '28 eliseu'; _foco = ['elias', 'eliseu']; _alt = 0.30;
    amb('lembraH'); MOLDURA.visible = true; _visao = true;
    const al = [VD[0], 1.0, VD[1] - 0.2]; camMove(t, 59.46, 61.08, pos(al, 4, 6.3, 0.3), pos(al, 4, 6.1, 0.3), al, al, 38);
    const kp = ease(t, 59.7, 60.1);
    E_(VD[0] - 0.62, VD[1] - 0.2, { e: 'serenoN', look: 0.45, ...reta(SOLTO_O, FALA_JD, kp), ...(kp > 0.5 ? { concha: 'd' } : {}) });
    P_('eliseu', VD[0] + 0.62, VD[1] - 0.2, { e: t < 60.0 ? 'serenoN' : 'reverente', look: -0.45 });
  } else if (t < 64.68) {
    // ——— 29 · "e ainda solta que tem sete mil que não se dobraram a baal.": a VISÃO: os SETE fiéis, DE PÉ e firmes (ninguém se ajoelha), serenos ———
    _cena = '29 sete mil'; _foco = []; _alt = 0.25;
    amb('lembraH'); MOLDURA.visible = true; _visao = true;
    const al = [VD[0] - 0.005, 1.2, VD[1] - 2.0]; camMove(t, 61.08, 64.68, pos(al, 0, 11.15, 1.8), pos(al, 0, 11.05, 1.8), al, al, 38);
    grp(SETE, olhaPara(SETE, VD[0]));
    _grupo = { nome: 'sete mil', ks: Object.keys(SETE), n: 7 };
  } else if (t < 68.86) {
    // ——— 30 · "no fim, ele percebe que o mais forte nem sempre vem no barulho": Elias na entrada da gruta, sereno, o capim balançando de leve, a luz suave ———
    _cena = '30 percebe'; _foco = ['elias']; _alt = 0.30;
    amb('horebB');
    const al = [ENTRADA[0] + 0.5, 1.15, ENTRADA[1]]; camMove(t, 64.68, 68.86, pos(al, 10, 6.0, 0.3), pos(al, 8, 5.6, 0.3), al, al, 38);
    brisa(t, 0.25);
    E_(...ENTRADA, { e: t < 65.4 ? 'serenoN' : 'reverente', look: 0.15, ...ORA_B });
    _luzBrisa = 1; _ora = t > 65.4; _luzP = V3(ENTRADA[0], 0, ENTRADA[1] - 0.6);
  } else {
    // ——— 31 · "às vezes vem no silêncio que atravessa tudo.": [revisão v113 · 1] Elias de pé na entrada (≥ 25%), a boca da gruta atrás, a luz suave e o capim; a câmera se afasta devagar ———
    _cena = '31 silencio'; _foco = ['elias']; _alt = 0.25;
    amb('horebB');
    const al = [ENTRADA[0] + 0.5, 1.45, ENTRADA[1]]; camMove(t, 68.86, DUR, pos(al, -4, 7.4, 0.3), pos(al, -4, 8.1, 0.3), al, al, 38);
    brisa(t, 0.25);
    const pisca = t < 71.4 ? {} : { blink: false };
    E_(...ENTRADA, { e: 'reverente', look: 0, ...ORA_B, ...pisca });
    _luzBrisa = 1; _ora = true; _luzP = V3(ENTRADA[0], 0, ENTRADA[1] - 0.6);
  }
  // [revisão v113 · 5] o MANTO de Elias (069) e o CHIFRE, postos depois do P_ do quadro
  if (cards.elias.m.visible) capa('elias', _capaModo); else { MANTO_E.m.visible = false; _veu = null; }
  if (_chifre && cards[_chifre].m.visible) chifreNaMao(_chifre, -1); else CHIFRE.visible = false;
  // [112 · W11] a luz suave da entrada, POSTA depois do P_ do quadro (regra 198)
  if (_luzBrisa > 0) { const ev = cards.elias.m.visible; luzEntrada(_luzBrisa, ev ? atras(cards.elias.m.position, 0.5).setY(0) : _luzP || SOLEIRA, ev ? 0.3 : 0); }   // atrás de Elias na linha da câmera: as duas faixas ficam dos lados dele
  for (let i = _pi; i < POEIRA.length; i++) POEIRA[i].visible = false;

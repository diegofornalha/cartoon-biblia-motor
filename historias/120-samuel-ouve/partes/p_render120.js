  // ═════════ [120] os PLANOS (tempos CONFERIDOS no áudio: JSON + 2º Whisper + silêncios; ver partes/gerar_keys.py e partes/tempos_120.txt) ═════════
  ESC.samuel = 0.72;   // o menino (cartão de criança, como Isaque em 029 e Samuel em 040)
  CHAMA_D.visible = CHAMA_DI.visible = false; LUZ_LAMP.intensity = 0; CHAMA_E.visible = false; LUZ_NICHO.intensity = 0; FAIXA_M.visible = false; POCA_V.visible = false; poeFolhaE(0);
  _semSombra = {}; _voz = null; _vozSt = null; _juizo = null; _portaE = null; _levantaS = null; _chamadas = null; _luzDeus = false; _catreVazio = false; _cresce = null; _cl = null; _catreMin = 0; _olharDes = null; PHI_M = (TESTE && window.__phi) || 1.2;
  const ambX = (a, b, k) => { amb(a, b, k); _luzAtual = L; };
  const cc = ([p, l, f]) => { const o = TESTE && window.__cc && window.__cc[_cena.slice(0, 2)]; if (o) [p, l, f] = camCatre(o[0] === 'E' ? CAMA_E : CAMA_S, ...o.slice(1)); camAt(p, l, f); };   // (TESTE: a câmera candidata da busca de enquadramento)
  const ccM = (a, b, A, B) => camMove(t, a, b, A[0], B[0], A[1], B[1], A[2], B[2]);
  const catreOn = (inteiro = true, min = inteiro ? 0.15 : 0.30) => { _insert = true; _deitado = true; _fora = false; _inteiros = inteiro ? [['catre', [CAMA2D.m]]] : []; _catreMin = min; };
  const sC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const sT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  if (t < 2.80) {
    // ——— 01 · "samuel tá ali, menino, servindo no templo com eli,": o templo de TARDE; o menino ao lado de Eli, perto da lâmpada; ele olha para Eli e sorri, Eli sorri
    //      de volta; a câmera chega devagar ———
    _cena = '01 templo'; _foco = ['samuel', 'eli']; _alt = 0.25; _fora = false;
    ambX('tardeT');
    const al = [(SA_T[0] + EL_T[0]) / 2, 0.95, (SA_T[1] + EL_T[1]) / 2]; camMove(t, 0, 2.80, pos(al, 6, 5.7, 0.25), pos(al, 4, 5.3, 0.25), al, al, 38);
    P_('samuel', ...SA_T, { e: 'alegre', look: 0.55, cima: 0.0 });
    P_('eli', ...EL_T, { e: 'alegre', look: -0.5, queixo: 0.15 });
  } else if (t < 4.95) {
    // ——— 02 · "e a vibe é que quase não rola palavra de Deus,": a ARCA coberta diante do véu, quieta: nenhuma luz (a palavra rara); a câmera chega devagar ———
    _cena = '02 arca'; _foco = []; _alt = 0; _fora = false;
    ambX('tardeT');
    const al = [ARCA.x, 0.95, ARCA.z]; camMove(t, 2.80, 4.95, pos(al, -32, 7.2, 0.5), pos(al, -30, 7.0, 0.45), al, al, 38);
    _obj = ['arca', [ARCA_G]]; _objMin = 0.10;
  } else if (t < 6.95) {
    // ——— 03 · "sabe, tudo bem raro.": Eli de perto olha para a arca (à esquerda) esperando, e baixa o rosto, sereno e um pouco triste ———
    _cena = '03 raro'; _foco = ['eli']; _alt = 0.40; _prot = 'eli'; _fora = false;
    ambX('tardeT');
    closeA(EL_T, 4.95, 6.95, 12, 9, 3.1, 2.95, 1.3, 34, -0.04);
    const kb = ease(t, 5.9, 6.4);
    P_('eli', ...EL_T, { e: t < 5.75 ? 'serenoN' : 'sad', look: lerp(-0.5, -0.2, kb), cabeca: -4, queixo: 0.3 * kb });
  } else if (t < 9.55) {
    // ——— 04 · "de noite, eli tá deitado e já mal enxerga,": o QUARTO de Eli à noite (o corte NA palavra "noite": regra 131), do alto (regras 1/57/178): Eli deitado no
    //      catre, os olhos semicerrados e perdidos (mal enxerga), o candeeiro no nicho ———
    _cena = '04 eli deitado'; _foco = []; _alt = 0; catreOn(false, 0.30);
    ambX('noite'); candeeiroEli(t);
    ccM(6.95, 9.55, camCatre(CAMA_E, 4, 3.0, 1.9, 40, -0.35, 0.75, 0.1), camCatre(CAMA_E, 2, 2.85, 1.8, 40, -0.35, 0.75, 0.1));
    const kv = ease(t, 8.5, 9.0);
    catreDe('eli', CAMA_E, TH_D, { e: t < 8.7 ? 'sad' : 'semi', look: lerp(0.15, -0.25, kv) });
  } else if (t < 11.65) {
    // ——— 05 · "samuel também deita perto da arca,": o TEMPLO à noite: a arca coberta ao fundo, a lâmpada acesa à esquerda; o menino SENTADO no catre se DEITA em "deita"
    //      (10,45–10,95: regra 2) ———
    _cena = '05 deita'; _foco = []; _alt = 0; catreOn();
    ambX('noite'); lampadaDeus(t);
    ccM(9.55, 11.65, camCatre(CAMA_S, 12, 5.0, 3.0, 46, 0.0, 0.95, 0.3), camCatre(CAMA_S, 10, 4.85, 2.9, 46, 0.0, 0.95, 0.3));
    const kd = ease(t, 10.45, 10.95);
    catreDe('samuel', CAMA_S, lerp(0, TH_D, kd), { e: 'serenoN', look: 0.3 * (1 - kd) });
  } else if (t < 13.25) {
    // ——— 06 · "e antes da lâmpada apagar…": a LÂMPADA de perto (≥ 25% da altura: regra 8), a chama ainda acesa, tremulando mais baixa ———
    _cena = '06 lampada'; _foco = []; _alt = 0; _fora = false;
    ambX('noite'); lampadaDeus(t, 1, ease(t, 12.3, 13.1));
    const al = [LAMP_D.x, 0.85, LAMP_D.z]; camMove(t, 11.65, 13.25, pos(al, 14, 3.6, 0.15), pos(al, 12, 3.4, 0.15), al, al, 36);
    _obj = ['lâmpada', [LAMP_G]]; _objMin = 0.25;
  } else if (t < 15.50) {
    // ——— 07 · "do nada alguém chama: 'samuel!',": o menino dorme no catre; em "chama" (13,98) a COLUNA de luz fria desce de FORA do quadro e pousa sobre a ARCA, ao fundo;
    //      em "samuel!" (14,70) ela pulsa e ele ABRE os olhos (15,0); a luz se recolhe antes do corte (a voz chamou e calou) ———
    _cena = '07 chama'; _foco = []; _alt = 0; catreOn(true, 0.18); _luzDeus = t >= 13.95;
    ambX('noite'); lampadaDeus(t, 1, 0.5);
    cc(camCatre(CAMA_S, -10, 4.8, 2.78, 46, 0.15, 0.95, -0.4));
    catreDe('samuel', CAMA_S, TH_D, { e: t < 15.0 ? 'sleep' : 'surprised', look: t < 15.0 ? 0 : 0.4 });
    const kd = ease(t, 13.95, 14.55), ko = 1 - ease(t, 15.05, 15.45), kp = pulsoV(t, [14.70]);
    vozEm(VOZ_ARCA, ko * (0.75 + 0.25 * kp), kd, VOZ_LARG * (1 + 0.12 * kp), VOZ_ARCA.y);
    _chamadas = { ts: [14.70], desde: 13.98 };
  } else if (t < 17.55) {
    // ——— 08 · "e ele levanta na hora: 'eis-me aqui!',": o catre mais de perto; o menino SE SENTA (15,75–16,20: o topo da cabeça sobe ≥ 15% da tela, regra 63), olha para
    //      a DIREITA (para onde Eli dorme) e diz "eis-me aqui!" (16,84) com a mão deitada no peito (regra 183) ———
    _cena = '08 levanta'; _foco = []; _alt = 0; catreOn(false, 0.20);
    ambX('noiteC'); lampadaDeus(t, 1, 0.5);
    cc(camCatre(CAMA_S, 8, 4.3, 2.3, 40, 0.1, 1.0));
    const ks = ease(t, 15.75, 16.20), kp = ease(t, 16.5, 16.9);
    catreDe('samuel', CAMA_S, lerp(TH_D, 0, ks), { e: t < 16.84 ? 'surprised' : fala(t, 16.84, 17.46, 'falaAlegre', 'alegre'), look: lerp(0.4, 0.6, ks), ...peitoS(kp) });
    _levantaS = { a: 15.70, b: 16.25 };
  } else if (t < 19.25) {
    // ——— 09 · "corre pro eli e eli fica tipo:": o quarto de Eli, câmera FIXA; o menino ENTRA correndo pela ESQUERDA (a direção da ida: regra 104) e para ao lado do catre
    //      (≥ 1/3 da largura: regras 10/38); Eli acorda (abre os olhos, semicerrados) ———
    _cena = '09 corre'; _foco = ['samuel']; _alt = 0.25; catreOn(false, 0.18); _insert = false; _prot = 'eli';
    ambX('noite'); candeeiroEli(t);
    cc(camCatre(CAMA_E, 6, 4.95, 2.97, 40, 0.3, 0.95, 0.9));
    const q = clamp((t - 17.60) / 1.15), x = lerp(TX - 1.9, QS[0], sm(q) * 0.25 + q * 0.75), anda = q > 0 && q < 1;
    catreDe('eli', CAMA_E, TH_D, { e: t < 18.7 ? 'sleep' : 'semi', look: 0.3 });
    P_('samuel', x, QS[1], { e: 'alegre', look: 0.4, ...(anda ? passo(t, 11) : {}) });
    _entra = { ks: ['samuel'], ate: 18.3 }; if (!dentroX('samuel', x, QS[1])) _foco = [];
    _partida = { samuel: proj(x, 1.0, QS[1])[0] }; _dirKey = 'vai';
  } else if (t < 21.35) {
    // ——— 10 · "'não te chamei não, volta deitar'.": Eli se RECOSTA no catre (19,25–19,60) e, com calma, a palma "não" à frente do peito (19,3–20,2: regras 3/199),
    //      depois a palma para cima indica o caminho de volta (para a esquerda); o menino escuta ———
    _cena = '10 nao chamei'; _foco = ['samuel']; _alt = 0.25; catreOn(false, 0.18); _insert = false; _prot = 'eli';
    ambX('noiteC'); candeeiroEli(t);
    cc(camCatre(CAMA_E, 26, 3.6, 2.16, 40, 0.35, 0.95, 1.0));
    const kr = ease(t, 19.25, 19.6), kn = ease(t, 19.3, 19.7) * (1 - ease(t, 20.15, 20.45)), kv = ease(t, 20.3, 20.65);
    catreDe('eli', CAMA_E, lerp(TH_D, TH_R, kr), { e: sC(19.29, 21.27), look: 0.45, ...(kv > 0 ? reta(SOLTO_O, TU_ES, kv) : reta(SOLTO_O, NAO_ELI, kn)) });
    P_('samuel', ...QS, { e: t < 19.8 ? 'alegre' : 'perplexo', look: -0.45, cabeca: -3 });
  } else if (t < 23.40) {
    // ——— 11 · "aí acontece de novo e de novo,": o templo, o menino deitado; em "acontece" (21,62) a coluna desce de novo sobre a arca e chama; ele abre os olhos e SE SENTA
    //      (22,15–22,60); em "de novo" (22,84) a luz pulsa outra vez; recolhe-se antes do corte ———
    _cena = '11 de novo'; _foco = []; _alt = 0; catreOn(); _luzDeus = t >= 21.5;
    ambX('noite'); lampadaDeus(t, 1, 0.6);
    cc(camCatre(CAMA_S, -4, 4.8, 2.78, 46, 0.0, 0.95, -0.4));
    const kd = ease(t, 21.5, 21.95), ko = 1 - ease(t, 23.0, 23.35), kp = pulsoV(t, [22.0, 22.84]), ks = ease(t, 22.15, 22.6);
    catreDe('samuel', CAMA_S, lerp(TH_D, 0, ks), { e: t < 21.95 ? 'sleep' : 'surprised', look: lerp(0, 0.5, ks) });
    vozEm(VOZ_ARCA, ko * (0.75 + 0.25 * kp), kd, VOZ_LARG * (1 + 0.12 * kp), VOZ_ARCA.y);
    _chamadas = { ts: [22.0, 22.84], desde: 21.5 };
  } else if (t < 25.45) {
    // ——— 12 · "samuel indo todo certo pra eli": o quarto de Eli de OUTRO ângulo, câmera FIXA; o menino vem de novo da ESQUERDA, apressado e direitinho, até o catre ———
    _cena = '12 indo'; _foco = ['samuel']; _alt = 0.25; catreOn(false, 0.18); _insert = false; _prot = 'eli';
    ambX('noite'); candeeiroEli(t);
    cc(camCatre(CAMA_E, 1, 4.6, 2.76, 40, 0.2, 0.95, 0.9));
    const q = clamp((t - 23.45) / 1.5), x = lerp(TX - 0.25, QS[0] - 0.25, q), anda = q > 0 && q < 1;
    catreDe('eli', CAMA_E, TH_D, { e: t < 24.9 ? 'sleep' : 'semi', look: 0.3 });
    P_('samuel', x, QS[1], { e: t < 23.9 ? 'surprised' : 'alegre', look: 0.4, ...(anda ? passo(t, 9.5) : {}) });   // (para um pouco antes do lugar de 09/10)
    _partida = { samuel: proj(x, 1.0, QS[1])[0] }; _dirKey = 'vai';
  } else if (t < 29.85) {
    // ——— 13 · "e eli: 'pera, eu não chamei'. até que eli se liga e manda, bem sério:" (13 + 14 da 1ª entrega num plano só: o corte 27,40 era jump cut de Eli): Eli de perto
    //      no catre, RECOSTADO (25,5–25,85) na almofada, sem entender, a palma "não" à frente do peito; ENTENDE em "se liga" (28,1) e SE SENTA (28,5–29,0), sério (nunca bravo) ———
    _cena = '13 pera'; _foco = []; _alt = 0; catreOn(false, 0.30);
    ambX('noiteC'); candeeiroEli(t);
    ccM(25.45, 29.85, camCatre(CAMA_E, -6, 3.6, 1.7, 38, -0.3, 1.05), camCatre(CAMA_E, 0, 3.45, 1.6, 38, -0.15, 1.1));
    const kr = ease(t, 25.5, 25.85), ks = ease(t, 28.5, 29.0), kn = ease(t, 26.4, 26.8) * (1 - ease(t, 27.45, 27.9));
    catreDe('eli', CAMA_E, t < 28.5 ? lerp(TH_D, TH_R, kr) : lerp(TH_R, 0, ks), { e: t < 25.7 ? 'semi' : t < 27.3 ? fala(t, 25.7, 27.3, 'falaConfuso', 'confuso') : t < 27.9 ? 'confuso' : t < 28.9 ? 'surprised' : 'serenoN', look: lerp(0.35, 0.45, ks), ...reta(SOLTO_O, NAO_ELI, kn) });
  } else if (t < 32.45) {
    // ——— 15 · "'vai deitar, e se chamar de novo, fala:": os dois: Eli SENTADO no catre ensina com calma, a palma para cima estendida para o menino (à direita); o menino escuta ———
    _cena = '15 ensina'; _foco = ['samuel']; _alt = 0.25; catreOn(false, 0.18); _insert = false; _prot = 'eli';
    ambX('noiteC'); candeeiroEli(t);
    cc(camCatre(CAMA_E, -6, 4.7, 2.8, 40, 0.65, 0.95, 0.9));
    const kp = ease(t, 30.0, 30.4) * (1 - ease(t, 32.0, 32.4));
    catreDe('eli', CAMA_E, 0, { e: sC(29.97, 32.38), look: 0.5, ...reta(SOLTO_O, TU_DS, kp) });
    P_('samuel', ...QS, { e: 'serenoN', look: -0.45, cabeca: -3, queixo: 0.1 });
  } else if (t < 34.65) {
    // ——— 16 · "'fala, Senhor, teu servo ouve'.": o menino de perto, guardando as palavras: em "servo" (33,67) a mão DEITADA no peito (regra 183) e um aceno pequeno ———
    _cena = '16 servo'; _foco = ['samuel']; _alt = 0.40; _prot = 'samuel'; _fora = false;
    ambX('noiteE2'); candeeiroEli(t);
    closeA(QS, 32.45, 34.65, -14, -11, 2.2, 2.1, 0.95, 34, -0.02);
    const kp = ease(t, 33.25, 33.65);
    P_('samuel', ...QS, { e: 'serenoN', look: -0.4, cabeca: -3, queixo: 0.1 + 0.12 * ease(t, 33.7, 34.1), ...peitoS(kp) });
  } else if (t < 37.60) {
    // ——— 17 · "samuel deita, e a voz vem mais perto, chamando": o templo; o menino se DEITA (34,85–35,35) de olhos abertos; a coluna desce sobre a arca (35,6) e DESLIZA
    //      até o lado do catre (36,1–37,1: "vem mais perto"), do lado da cabeceira, sem passar por cima dele ———
    _cena = '17 mais perto'; _foco = []; _alt = 0; catreOn(true, 0.18); _luzDeus = t >= 35.55;
    ambX('noiteC'); lampadaDeus(t, 1, 0.7);
    cc(camCatre(CAMA_S, 2, 4.5, 2.61, 46, 0.15, 0.95, 0.2));
    const kd = ease(t, 34.85, 35.35), kv = ease(t, 35.55, 36.0), km = ease(t, 36.1, 37.1);
    catreDe('samuel', CAMA_S, lerp(0, TH_D, kd), { e: 'serenoN', look: 0.2 });
    const P = VOZ_ARCA.clone().lerp(VOZ_PERTO, km), ks = Math.sin(Math.PI * km); P.y = km < 0.5 ? VOZ_ARCA.y : VOZ_PERTO.y; vozEm(P, 0.85, kv * (1 - 0.38 * ks), VOZ_LARG, P.y);
    _vozSt = { de: VOZ_ARCA, para: VOZ_PERTO, km };
  } else if (t < 39.95) {
    // ——— 18 · "'samuel! samuel!',": a luz AO LADO do catre pulsa em cada "samuel!" (37,75 e 39,15); em 37,9 ele vira o rosto para ela e SE SENTA (38,2–38,65), maravilhado ———
    _cena = '18 samuel samuel'; _foco = []; _alt = 0; catreOn(false, 0.20); _luzDeus = true;
    ambX('noite'); lampadaDeus(t, 1, 0.7);
    cc(camCatre(CAMA_S, -4, 4.0, 2.3, 44, 0.05, 1.0, 0.0));
    const ks = ease(t, 38.2, 38.65), kp = pulsoV(t, [37.75, 39.15]);
    catreDe('samuel', CAMA_S, lerp(TH_D, 0, ks), { e: t < 37.9 ? 'serenoN' : t < 39.35 ? 'surprised' : 'serenoN', look: 0.55 });
    vozEm(VOZ_PERTO, 0.85 + 0.15 * kp, 1, VOZ_LARG * (1 + 0.1 * kp), VOZ_PERTO.y);
    _chamadas = { ts: [37.75, 39.15], desde: 37.6 }; _levantaS = { a: 38.15, b: 38.7 };
  } else if (t < 42.65) {
    // ——— 19 · MOMENTO-TÍTULO "e ele responde: 'fala, teu servo ouve',": o menino SENTADO no catre, de perto, virado para a luz (à esquerda), responde com calma; em "servo"
    //      (41,78) a mão deitada no peito ———
    _cena = '19 responde'; _foco = []; _alt = 0; catreOn(false); _luzDeus = true;
    ambX('noiteE'); lampadaDeus(t, 1, 0.7);
    cc(camCatre(CAMA_S, -10, 3.6, 1.2, 36, 0.35, 1.15));
    const kp = ease(t, 41.3, 41.7);
    catreDe('samuel', CAMA_S, 0, { e: t < 40.9 || t > 42.56 ? 'serenoN' : fala(t, 40.96, 42.52, 'falaAlegre', 'alegre'), look: 0.55, ...peitoS(kp) });
    vozEm(VOZ_PERTO, 0.9, 1, VOZ_LARG, VOZ_PERTO.y);
  } else if (t < 46.40) {
    // ——— 20 · "e aí vem a bomba: Deus dizendo que vai fazer algo que vai fazer todo mundo": o menino escuta, a luz ao lado; em "bomba" (43,3) os olhos se abrem, depois o
    //      rosto fica SÉRIO (nada assustador: nenhuma imagem do que é anunciado) ———
    _cena = '20 bomba'; _foco = []; _alt = 0; catreOn(false, 0.20); _luzDeus = true;
    ambX('noite'); lampadaDeus(t, 1, 0.75);
    cc(camCatre(CAMA_S, 10, 4.9, 2.4, 42, 0.4, 1.2));
    catreDe('samuel', CAMA_S, 0, { e: t < 43.25 ? 'serenoN' : t < 45.4 ? 'surprised' : 'sad', look: 0.55, ...PEITO_S });
    vozEm(VOZ_PERTO, 0.9, 1, VOZ_LARG, VOZ_PERTO.y);
    _juizo = { desde: 42.8 };
  } else if (t < 48.90) {
    // ——— 21 · "ficar de ouvido tinindo e que vai cumprir tudo": o rosto do menino, sério, olhando para baixo ———
    _cena = '21 serio'; _foco = []; _alt = 0; catreOn(false); _luzDeus = true;
    ambX('noiteC'); lampadaDeus(t, 1, 0.75);
    cc(camCatre(CAMA_S, -14, 3.6, 1.2, 38, 0.35, 1.15));
    const kb = ease(t, 46.6, 47.1);
    catreDe('samuel', CAMA_S, 0, { e: 'sad', look: 0.45 * (1 - kb), queixo: 0.25 * kb, ...reta(PEITO_S, SOLTO_O, ease(t, 47.4, 47.9)) });
    vozEm(VOZ_PERTO, 0.85, 1, VOZ_LARG, VOZ_PERTO.y);
    _juizo = { desde: 42.8 };
  } else if (t < 50.80) {
    // ——— 22 · "contra a casa de eli,": o quarto: Eli DORME no catre, em paz (nada é mostrado do que foi anunciado) ———
    _cena = '22 casa de eli'; _foco = []; _alt = 0; catreOn(true, 0.15);
    ambX('noite'); candeeiroEli(t, 0.85);
    cc(camCatre(CAMA_E, 10, 5.6, 3.7, 46, 0.3, 0.95, 0.7));
    catreDe('eli', CAMA_E, TH_D, { e: 'sleep' });
  } else if (t < 53.30) {
    // ——— 23 · "porque eli sabia do que os filhos faziam e não segurou.": de volta ao menino, sério; a luz ESMAECE devagar (51,3–52,9) até sumir; a lâmpada quase apagada ———
    _cena = '23 esmaece'; _foco = []; _alt = 0; catreOn(); _luzDeus = true;
    ambX('noite'); lampadaDeus(t, 1, 0.85);
    cc(camCatre(CAMA_S, -2, 5.0, 2.9, 46, 0.1, 0.95, 0.2));
    const kf = 1 - ease(t, 51.3, 52.9);
    catreDe('samuel', CAMA_S, 0, { e: 'sad', look: lerp(0.2, 0.5, ease(t, 51.0, 51.6)), queixo: 0.2 });
    vozEm(VOZ_PERTO, 0.85 * kf, 1, VOZ_LARG, VOZ_PERTO.y);
    _juizo = { desde: 42.8, esmaece: [51.3, 52.9] };
  } else if (t < 55.25) {
    // ——— 24 · "de manhã samuel abre as portas": a ENTRADA do templo, de manhã (o corte NA palavra "manhã": regra 131); o menino pega a ARGOLA da folha (53,6–53,95) e a
    //      PUXA para dentro (54,1–55,1), andando num arco FORA do raio da folha (regras 16/24/164; a mecânica de 080); a luz do pátio entra pelo vão ———
    _cena = '24 abre'; _foco = ['samuel']; _alt = 0.25; _fora = false;
    const o24 = (TESTE && window.__cp && window.__cp['24']) || [], kph = ease(t, 54.1, 54.72), phi = (o24[13] ?? 0.8) * kph;
    ambX('noite', 'manha', ease(t, 53.4, 55.25));
    // [revisão 2] a mecânica de 080: ele fica FORA do raio da folha, um pouco ALÉM da borda livre (ângulo φ + δ), e puxa pela argola DOURADA com o braço ESTICADO para o
    //   lado (a mão longe do contorno do corpo, nunca na altura da cintura junto dele); a câmera de 3/4, de lado, vê o braço, a argola e a folha que gira
    const o = (TESTE && window.__cp && window.__cp['24']) || [1.05, 44, 4.4, 0.3, 46, 1.6, 19, 1, 0, 0, 0, 0, 0, 0.8, 0, 0.52], AG = poeFolhaE(phi);
    // a câmera ORBITA junto com a folha (o yaw acompanha φ · o[8]), centrada no meio do arco que ele percorre
    const A0 = polarE(o[5], phi / 2 + PHI_M / 4 + o[6] * Math.PI / 180), al = [A0.x + o[0], 0.85, A0.z]; camAt(pos(al, o[1] + (o[8] ?? 0) * phi * 180 / Math.PI, o[2], o[3]), al, o[4]);
    // o ângulo dele (φ + δ) é ajustado para a argola ficar SEMPRE no mesmo ponto do desenho, longe do corpo (u ≈ o[9]): o braço esticado de lado o tempo todo
    const sai = ease(t, 54.8, 55.2);   // depois de abrir, ele SOLTA a argola e dá um passo para o lado, longe da borda da folha
    let dl = (o[6] - (o[15] ?? 0) * phi * 180 / Math.PI + (o[14] ?? 0) * (1 - ease(t, 53.35, 53.9)) + (o[11] ?? 14) * sai) * Math.PI / 180; const rB = o[5] + (o[10] ?? 0) * kph + (o[12] ?? 0.25) * sai;   // ele se AFASTA da parede enquanto puxa (o[10] m)
    if (o[9]) { P_('samuel', ...[polarE(rB, phi + dl)].map(v => [v.x, v.z])[0], { e: 'sad' }); const m = cards.samuel.m, y0 = m.position.y, uDe = d => { const v = polarE(rB, phi + d); m.position.set(v.x, y0, v.z); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); return noDesenho('samuel', AG); };
      // o alvo em u não passa do ALCANCE do braço (2 × 120 px do ombro, com folga) na altura v em que a argola está
      for (let i = 0; i < 6; i++) { const [u1, v1] = uDe(dl), u2 = uDe(dl + 0.02)[0], uT = Math.min(o[9], OMBRO[1] + Math.sqrt(Math.max(0, 228 * 228 - (v1 - 455) ** 2))); if (Math.abs(u2 - u1) < 1e-3) break; dl = Math.max(-0.4, Math.min(0.9, dl + (uT - u1) * 0.02 / (u2 - u1))); } }
    const Pb = polarE(rB, phi + dl);
    const pega = ease(t, 53.6, 53.95) * (1 - ease(t, 54.74, 54.92)), anda = (t > 54.15 && t < 54.68);
    P_('samuel', Pb.x, Pb.z, { e: 'sad', look: o[7] * 0.45, ...maoArgola('samuel', o[7], AG, pega), ...(anda ? passo(t, 8) : {}) });
    FAIXA_M.visible = phi > 0.05; FAIXA_M.material.opacity = 0.65 * ease(t, 54.1, 55.25);
    _portaE = { phi, movendo: kph > 0 && kph < 1, mao: maoW('samuel', o[7]), argola: AG, k: 'samuel', pega, lado: o[7] };
    _obj = ['porta', [FOLHA_E]]; _objMin = 0.10;
  } else if (t < 56.55) {
    // ——— 25 · "e tá com medo de contar,": o menino de perto junto da porta aberta, preocupado (sobrancelhas de aflição, o olhar para baixo); a luz da manhã atrás ———
    _cena = '25 medo'; _foco = ['samuel']; _alt = 0.40; _prot = 'samuel'; _fora = false;
    ambX('manha', 'noite', 0.25); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    const Q = QM2; closeA(Q, 55.25, 56.55, 30, 28, 2.2, 2.1, 0.95, 34, -0.02);
    P_('samuel', ...Q, { e: 'angustia', look: 0.2, queixo: 0.25 });
  } else if (t < 58.45) {
    // ——— 26 · "só que eli chama: 'samuel!',": Eli vem de dentro (à direita) e CHAMA, com a palma para cima estendida para o menino; o menino VIRA o rosto para ele (regra 131) ———
    _cena = '26 eli chama'; _foco = ['samuel', 'eli']; _alt = 0.25; _fora = false;
    ambX('manha'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    const o = (TESTE && window.__cp && window.__cp['26']) || [-0.1, -8, -7, 6.9, 6.8], Q = QM2, al = [(Q[0] + EL_M[0]) / 2 + o[0], 0.95, (Q[1] + EL_M[1]) / 2]; camMove(t, 56.55, 58.45, pos(al, o[1], o[3], 0.3), pos(al, o[2], o[4], 0.3), al, al, 38);
    const kp = ease(t, 57.2, 57.6), ko = ease(t, 57.65, 58.05);
    P_('eli', ...EL_M, { e: t < 57.41 || t > 58.25 ? 'serenoN' : fala(t, 57.41, 58.25, 'falaCalmo', 'calmo'), look: -0.5, cabeca: -3, ...reta(SOLTO_O, TU_ES, kp) });
    P_('samuel', ...Q, { e: 'angustia', look: lerp(0.2, 0.6, ko), cabeca: 4 * ko, queixo: 0.25 * (1 - ko) });
    _olhar = { k: 'samuel', lado: 1, a: 57.6, b: 58.1 }; _falam.push('eli');
  } else if (t < 61.20) {
    // ——— 27 · "e pressiona: 'não esconde nada do que ele te falou',": mais perto dos dois: Eli pede com calma (nunca bravo), a palma para cima; o menino escuta, o olhar baixo ———
    _cena = '27 nao esconde'; _foco = ['samuel', 'eli']; _alt = 0.25; _fora = false;
    ambX('manha'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    const o = (TESTE && window.__cp && window.__cp['27']) || [0, -10, -9.5, 5.4, 5.35], Q = QM2, al = [(Q[0] + EL_M[0]) / 2 + o[0], 1.0, (Q[1] + EL_M[1]) / 2]; camMove(t, 58.45, 61.20, pos(al, o[1], o[3], 0.3), pos(al, o[2], o[4], 0.3), al, al, 38);
    P_('eli', ...EL_M, { e: sC(58.47, 61.13), look: -0.5, cabeca: -3, ...TU_ES });
    P_('samuel', ...Q, { e: 'angustia', look: 0.6, cabeca: 4, queixo: 0.15 });
    _falam.push('eli');
  } else if (t < 63.65) {
    // ——— 28 · "e samuel solta tudo, sem cortar.": o menino de perto CONTA, triste e sincero; em "solta" (61,84) as mãos se ABREM, palmas para cima (cada uma do seu lado) ———
    _cena = '28 conta'; _foco = ['samuel']; _alt = 0.40; _prot = 'samuel'; _fora = false;
    ambX('manhaC'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    const Q = QM2; closeA(Q, 61.20, 63.65, 36, 33, 2.45, 2.35, 0.95, 34, -0.02);
    const ka = ease(t, 61.45, 61.85);
    P_('samuel', ...Q, { e: sT(61.4, 63.5), look: 0.5, cabeca: 3, ...peitoS(ka) });
    _falam.push('samuel');
  } else if (t < 65.70) {
    // ——— 29 · "eli só respira e aceita:": Eli de perto; fecha os olhos e RESPIRA (os ombros sobem e descem), abre-os e ACEITA com um aceno lento ———
    _cena = '29 aceita'; _foco = ['eli']; _alt = 0.40; _prot = 'eli'; _fora = false;
    ambX('manhaC'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    closeA(EL_M, 63.65, 65.70, -26, -29, 3.1, 2.95, 1.3, 34, -0.04);
    const resp = t > 63.95 && t < 64.75, kq = ease(t, 64.9, 65.3);
    P_('eli', ...EL_M, { e: resp ? 'sereno' : 'serenoN', blink: false, look: -0.35, bob: resp ? 0.012 * Math.sin(Math.PI * (t - 63.95) / 0.8) : 0, queixo: 0.25 * kq });
  } else if (t < 68.25) {
    // ——— 30 · "'ele é o Senhor; faça o que parecer bem',": Eli em paz, a mão DEITADA no peito ABAIXO da barba (regra 199), o rosto erguido de leve ———
    _cena = '30 senhor'; _foco = ['eli']; _alt = 0.30; _prot = 'eli'; _fora = false;
    ambX('manha'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    closeA(EL_M, 65.70, 68.25, -40, -37, 3.6, 3.45, 1.2, 36, -0.04);
    const kp = ease(t, 65.85, 66.25), ku = ease(t, 66.0, 66.5);
    P_('eli', ...EL_M, { e: sC(65.86, 67.95), look: -0.2, ergue: 0.3 * ku, queixo: 0.25 * (1 - ku), ...gesto(PEITO_ELI, kp) });
    _falam.push('eli');
  } else if (t < 69.55) {
    // ——— 31 · "e a partir daí samuel": o menino de perto na luz da manhã, ergue o rosto, em paz ———
    _cena = '31 a partir'; _foco = ['samuel']; _alt = 0.40; _prot = 'samuel'; _fora = false;
    ambX('manhaC'); poeFolhaE(PHI_M); FAIXA_M.visible = true; FAIXA_M.material.opacity = 0.65;
    const Q = QM2; closeA(Q, 68.25, 69.55, 34, 32, 2.1, 2.0, 0.95, 34, -0.02);
    const ku = ease(t, 68.4, 68.9);
    P_('samuel', ...Q, { e: 'alegre', look: 0.1, ergue: 0.35 * ku });
  } else if (t < 72.00) {
    // ——— 32 · "cresce com Deus junto, e ninguém mais ignora:": o corte NA palavra "cresce" (regra 131): o JOVEM Samuel na rua, de dia; em "Deus junto" (70,0) a luz suave
    //      vem de TRÁS dos ombros (Deus só como luz) ———
    _cena = '32 cresce'; _foco = ['samuelJ']; _alt = 0.40; _prot = 'samuelJ'; _luzDeus = true;
    ambX('ruaSC');
    closeA(SJ, 69.55, 72.00, -8, -5, 3.4, 3.2, 1.05, 36, -0.1);
    const ku = ease(t, 69.7, 70.2);
    P_('samuelJ', ...SJ, { e: 'alegre', look: 0.1, ergue: 0.3 * ku });
    { const kc = ease(t, 69.95, 70.8); contraluz('samuelJ', kc * 0.85); if (kc >= 0.999) _cl = 'samuelJ'; }
    _cresce = { desde: 69.55 };
  } else if (t < 75.50) {
    // ——— 33 · "israel inteiro reconhece que ele tá confirmado como profeta.": [revisão 2] o jovem Samuel NA FRENTE e no centro, grande; o POVO em ARCO em volta e atrás
    //      dele (ARCO33), cada um VIRADO para ele: a cabeça inclinada para o lado dele, os olhos 'admira' (branco aberto, a pupila ENCOSTADA no lado dele) e os dois de perto
    //      com a palma para CIMA estendida para ele (o reconhecimento); a câmera BAIXA (sem a faixa de muro no alto nem o chão vazio). Ninguém muda de pose no plano
    //      (pequenos no quadro: regras 7/51/193) ———
    _cena = '33 israel'; _foco = ['samuelJ', 'anc2', 'am1']; _alt = 0.25;
    ambX('ruaS');
    const o = (TESTE && window.__cp && window.__cp['33']) || [1.5, 7.6, 2.2, 40, 0.72, 12, 4.6, 500], al = [SJ[0], o[0], SJ[1] - 0.6];
    camMove(t, 72.00, 75.50, pos(al, 0, o[1], o[2]), pos(al, 0, o[1] + 0.15, o[2]), al, al, o[3]);
    P_('samuelJ', ...SJ, { e: 'alegre', look: 0 });
    const JUNTA = { ...ikRamo(-1, 290, o[8] ?? 560, -1), ...ikRamo(1, 310, o[8] ?? 560, 1), ora: true }, GESTO = { viz3: JUNTA, viz2: JUNTA, anc2: { ...SOLTO_O, ...ikBaixo(1, o[7] ?? 560, 545), concha: 'd' }, am1: { ...SOLTO_O, ...ikBaixo(-1, 600 - (o[7] ?? 560), 545), concha: 'e' } };   // a palma para CIMA estendida para ele (TU_B / TU_EB)
    for (const [k, [th0, R0]] of Object.entries(ARCO33)) { const vz = (k === 'viz3' || k === 'viz2') && o[5] !== undefined, th = vz ? Math.sign(th0) * o[5] : th0, R = vz ? o[6] : R0, [x, z] = arco33(th, R * o[4]), sg = Math.sign(SJ[0] - x) || 1;
      P_(k, x, z, { e: 'admira', look: sg * 1, cabeca: sg * 9, ...(GESTO[k] || {}) }); }
    _olharDes = { alvo: 'samuelJ', ks: Object.keys(ARCO33) };
  } else if (t < 77.90) {
    // ——— 34 · "e o mais marcante é isso:": mais perto do jovem Samuel e de quem o escuta à esquerda ———
    _cena = '34 marcante'; _foco = ['samuelJ', 'anc2']; _alt = 0.25;
    ambX('ruaSC');
    const al = [SJ[0] - 0.62, 1.0, 0.2]; camMove(t, 75.50, 77.90, pos(al, 0, 6.7, 0.35), pos(al, 0, 6.6, 0.35), al, al, 38);
    P_('samuelJ', ...SJ, { e: 'alegre', look: -0.4 });
    // (a câmera fica NO LUGAR da primeira fila do povo: só quem está atrás dela, à vista, é posto)
    P_('anc2', ...A34, { e: 'admira', look: 1, cabeca: 9, ...SOLTO_O, ...ikBaixo(1, 500, 545), concha: 'd' });   // [revisão 2] o MESMO ancião do arco do 33 (regra 113), com o mesmo olhar e a mesma palma para cima estendida para ele (sem salto no corte: regra 81)
  } else {
    // ——— 35 · "uma voz rara volta a falar, e muda tudo por dentro.": o jovem Samuel de perto, a luz suave atrás dos ombros; em "dentro" (80,5) a mão DEITADA no peito ———
    _cena = '35 por dentro'; _foco = ['samuelJ']; _alt = 0.40; _prot = 'samuelJ'; _luzDeus = true;
    ambX('ruaSE');
    closeA(SJ, 77.90, DUR, 6, 3, 3.1, 2.9, 1.05, 36, -0.1);
    const kp = ease(t, 80.1, 80.5);
    P_('samuelJ', ...SJ, { e: 'alegre', look: -0.1, ergue: 0.2, ...peitoS(kp) });
    contraluz('samuelJ', 1.15); _cl = 'samuelJ';
  }

  // [104] os adereços próprios voltam ao estado de base em TODO quadro (render(t) puro no tempo: nada acumulado de quadros anteriores — regra 198)
  for (const O of [TESOURO, BURACO, ANEL, MONTE_T, BENS, PEROLA, REDE_MAR, REDE_CHEIA, PEDRA_G, CESTO_B, CESTO_R, PX_BOM, PX_RUIM, NOVO, VELHO, ...PULO, ...CORDAS, ...RESP]) O.visible = false;
  BOLSA.m.visible = false; INSERT_ESC.m.visible = false; BARCO.visible = false; _ri = 0; BROTO_N.scale.setScalar(1); MONTE_T.scale.set(1, 1, 1); TESOURO.position.set(0, 0, 0); TESOURO.scale.set(1, 1, 1); REDE_CHEIA.scale.setScalar(1); REDE_CHEIA.rotation.set(0, 0, 0);
  FOGO.position.set(CX + 15.5, 0, -46); aguaTx.offset.set(0.004 * t, 0.012 * t); ESPUMA.scale.set(1, 1 + 0.25 * Math.sin(t * 2.2), 1);
  TAMPA_T.rotation.x = TAMPA_ABERTA; OURO.scale.set(1, 1, 1); _maosTampa = null; _arrasto = null; _borda5 = []; _coisas = [];
  _tesouro = null; _perola = null; _peixes = []; _devolve = null; _fogoLonge = false; _bau = null; _cestos = []; _moedas = [];

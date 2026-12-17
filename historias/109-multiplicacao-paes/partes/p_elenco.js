// ——— [109] ELENCO: JESUS (o manto claro de 087/099/106), quatro DISCÍPULOS (as cores de 099/106; descalços: d4 = André, que traz o cesto), o DOENTE que é curado
//     (roupa simples, SEM ferida, sem curativo, sem mancha: só a postura curvada e o rosto cansado) e doze FIGURANTES da multidão (homens, mulheres de manto na cabeça (capuz), duas crianças,
//     dois velhos), com cores distintas entre si e do manto de quem passa o pão (regra 55) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },   // [v110 rev] Tiago: cabelo curto e BARBA (o longo sem barba lia como mulher)
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d4: { pele: '#c99a72', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto' },
  doente: { pele: '#c99a72', manto: '#a89a80', faixa: '#6a5a40', cabelo: '#4a4038', estilo: 'curto', barba: '#5a5048' },
  f1: { pele: '#a8724e', manto: '#c86a3a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  f2: { pele: '#e2b48c', manto: '#7a5a9a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#e8dcc0', cilios: true },
  f3: { pele: '#d9a87e', manto: '#3a6a8a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto' },
  f4: { pele: '#c99a72', manto: '#a04a3a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#5a7a9a', cilios: true },
  f5: { pele: '#e2b48c', manto: '#d8b04a', faixa: '#8a5a34', cabelo: '#4a2c1a', estilo: 'curto' },
  f6: { pele: '#c99a72', manto: '#8a6a4a', faixa: '#e6d3b0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#d8d4cc', rugas: true },
  f7: { pele: '#d9a87e', manto: '#6a8a3a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f8: { pele: '#a8724e', manto: '#c87a9a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'longo', capuz: '#f0e6d0', cilios: true },
  f9: { pele: '#e2b48c', manto: '#9a5a2a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  fa: { pele: '#d9a87e', manto: '#4a8a8a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8b070', cilios: true },
  fb: { pele: '#c99a72', manto: '#2e5e9e', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto' },
  fc: { pele: '#e2b48c', manto: '#6a5a8a', faixa: '#e6d3b0', cabelo: '#e0dcd4', estilo: 'longo', capuz: '#c8c0b0', cilios: true, rugas: true },
  // [v110 rev2 · regras 113/156] mais DOZE figurantes (duas fileiras atrás das três do campo): "aquela multidão" e "cinco mil homens" com gente de verdade (cartões, nada instanciado)
  g1: { pele: '#c99a72', manto: '#8a4a5a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g2: { pele: '#e2b48c', manto: '#4a7a5a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#c8a070', cilios: true },
  g3: { pele: '#d9a87e', manto: '#c8903a', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto' },
  g4: { pele: '#a8724e', manto: '#5a5a8a', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  g5: { pele: '#e2b48c', manto: '#9a6a8a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e0d0b0', cilios: true },
  g6: { pele: '#c99a72', manto: '#6a7a3a', faixa: '#e8d8b0', cabelo: '#d0ccc4', estilo: 'curto', barba: '#d0ccc4', rugas: true },
  g7: { pele: '#d9a87e', manto: '#b04a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g8: { pele: '#a8724e', manto: '#3a7a9a', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'longo', capuz: '#d8c8a0', cilios: true },
  g9: { pele: '#e2b48c', manto: '#a8783a', faixa: '#5a3a20', cabelo: '#3a2418', estilo: 'curto' },
  ga: { pele: '#c99a72', manto: '#7a8aa0', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  gb: { pele: '#d9a87e', manto: '#a85a7a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#7a6a9a', cilios: true },
  gc: { pele: '#e2b48c', manto: '#5a8a6a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
};
const DISC = ['d1', 'd2', 'd3', 'd4'];
const FIGS = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'fa', 'fb', 'fc', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'ga', 'gb', 'gc'];
const HOMENS = ['f1', 'f3', 'f6', 'f7', 'f9', 'g1', 'g4', 'g6', 'g7', 'ga', 'gc', 'doente'];
const MULHERES_CRI = ['f2', 'f4', 'f5', 'f8', 'fa', 'fb', 'fc', 'g2', 'g3', 'g5', 'g8', 'g9', 'gb'];
const HD = { jesus: 2.4, d1: 2.0, d3: 2.0, d4: 2.0, doente: 2.0, f2: 1.6, f5: 1.6, f6: 1.6, fb: 1.6 };

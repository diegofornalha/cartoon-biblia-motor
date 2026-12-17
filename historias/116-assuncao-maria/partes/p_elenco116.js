// ——— [116] ELENCO NOVO: MARIA (o visual de 019: manto azul, véu azul-escuro, cílios), ISABEL (idosa, de 078: manto vinho, véu creme, cabelo grisalho), a MULHER DO SINAL
//     (o rosto e o véu de Maria, o manto DOURADO de sol), o PODEROSO/RICO (manto púrpura com barra dourada e turbante, sem barba: as mãos longe dela), o HUMILDE/FAMINTO (roupa
//     simples e gasta) e ABRAÃO (idoso, barba branca: a regra 199 vale) ———
Object.assign(ELENCO, {
  maria: { pele: '#e2b48c', manto: '#5a86d0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#2f5aa8', cilios: true },
  isabel: { pele: '#d9a87e', manto: '#8a4a6a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#a8a49c', estilo: 'longo', capuz: '#efe4c8', cilios: true, rugas: true },
  mulher: { pele: '#e2b48c', manto: '#f0c24a', barra: '#fff4d0', faixa: '#fff4d0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#2f5aa8', cilios: true },
  rico: { pele: '#e2b48c', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', turbante: '#f2ead8', turbante2: '#7a2f78' },
  pobre: { pele: '#c99a72', manto: '#cfc6b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
  abraao: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
});
Object.assign(HD, { maria: 2.4, isabel: 2.4, mulher: 2.4, rico: 2.0, pobre: 2.0, abraao: 2.0 });

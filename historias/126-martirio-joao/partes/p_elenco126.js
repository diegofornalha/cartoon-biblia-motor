// ——— [126] ELENCO NOVO: JOÃO BATISTA (o visual de 003/078: túnica de pelo de camelo, cinto de couro, cabelo e barba LONGOS: a regra 199 vale para ele),
//     HERODES (o de 037: manto púrpura com barra dourada, capa vermelha e a COROA: o único com coroa, regra 179), HERODIAS (manto azul-petróleo fechado com barra dourada,
//     véu vinho: a rainha sem coroa; sem o colar do toon2, cujas listras liam como cachecol) e a FILHA de Herodias (jovem: vestido LONGO rosado fechado até o pescoço, véu claro; nada sensual).
//     O soldado é o s1 herdado (capacete e penacho, SEM espada nem lança); os discípulos de João são d1 e d3; os convidados far1, far2, merc e anc1 ———
Object.assign(ELENCO, {
  joao: { pele: '#c9946a', manto: '#8a6440', pelos: true, faixa: '#4a2c18', cabelo: '#2a1a10', estilo: 'longo', barba: '#2a1a10' },
  herodes: { pele: '#e2b48c', manto: '#6a2a7a', barra: '#e8c060', faixa: '#e8c060', capa: '#a8202a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#f2c230' },
  herodias: { pele: '#e2b48c', manto: '#2a5a6a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#1e1612', estilo: 'longo', capuz: '#8a1e3a' },   // [rodada 2] SEM os cílios/bochechas rosadas do toon2 (o rubor lia como vítima triste): a rainha fria
  jovem: { pele: '#e8bf96', manto: '#e8a0a8', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'longo', capuz: '#f4ead8', cilios: true },
});
Object.assign(HD, { joao: 2.4, herodes: 2.4, herodias: 2.4, jovem: 2.4, s1: 2.0, d1: 2.0, d3: 2.0 });

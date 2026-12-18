// ——— [120] ELENCO NOVO: SAMUEL menino (túnica de linho clara, o éfode, faixa azul: o visual de 040), o JOVEM SAMUEL (o mesmo traje, cartão adulto: "cresce"), ELI
//     (sacerdote idoso, barba e cabelo brancos, rugas, turbante claro, manto azul com barra dourada: a regra 199 vale para a barba dele) ———
Object.assign(ELENCO, {
  samuel: { pele: '#e8bc92', manto: '#f2e8d2', barra: '#c8a060', faixa: '#4a7ab0', cabelo: '#4a2c1a', estilo: 'curto' },
  samuelJ: { pele: '#e8bc92', manto: '#5e8a7e', barra: '#d8b060', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#5a3a22' },
  eli: { pele: '#e2b48c', manto: '#4a5a9a', barra: '#d8a840', faixa: '#d8a840', cabelo: '#e8e4dc', estilo: 'curto', barba: '#f2f0ea', rugas: true, turbante: '#f4f0e6', turbante2: '#d8a840' },
});
Object.assign(ELENCO.anc2, { manto: '#8a5a3a', faixa: '#e8d8b0' });   // [revisão 2] o ancião do 33/34 de MARROM (o verde era o do jovem Samuel)
Object.assign(HD, { samuel: 2.4, samuelJ: 2.4, eli: 2.4 });

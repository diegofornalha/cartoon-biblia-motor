// [126 · regras 15/90/99/111] TABELA DE LUMINÂNCIA casada desde o início (ajustada no render com med.mjs): a RUA de dia (a 'rua' de 110/115), o SALÃO (o 'salao' de 100,
//   interior claro de pedra), a CELA e o CORREDOR (a 'prisao' de 084, mais alta: a cela não pode cair mais de 30 no corte para o salão) e o TÚMULO ao entardecer (o
//   'tumba' de 092, com o horizonte quente e o topo lilás: regras 23/67)
Object.assign(AMB, {
  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  ruaC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  salao: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.35, kc: '#ffe0b0', ki: 0.88, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },
  salaoC: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 2.2, kc: '#ffe0b0', ki: 1.45, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },
  salaoW: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.15, kc: '#ffe0b0', ki: 0.75, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },
  salaoJ: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.8, kc: '#ffe0b0', ki: 1.18, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },   // (o close da jovem: rosa e branco, claro; a luz mais baixa casa a média com os outros closes)
  salaoH: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 2.7, kc: '#ffe0b0', ki: 1.78, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },   // (o close de Herodias: manto escuro; a luz mais alta)
  corredor: { top: '#2a2a48', hor: '#4a4060', hs: '#e8e0ec', hg: '#4a3e48', hi: 2.85, kc: '#ffe8c8', ki: 2.0, luz: '#f4ece8', fog: '#2a2430', nuv: '#5a5a70' },
  cela: { top: '#2a2a48', hor: '#4a4060', hs: '#e8e0ec', hg: '#4a3e48', hi: 2.35, kc: '#ffe8c8', ki: 1.65, luz: '#f4ece8', fog: '#2a2430', nuv: '#5a5a70' },
  celaC: { top: '#2a2a48', hor: '#4a4060', hs: '#e8e0ec', hg: '#4a3e48', hi: 2.5, kc: '#ffe8c8', ki: 1.75, luz: '#f4ece8', fog: '#2a2430', nuv: '#5a5a70' },
  tumba: { top: '#6a4a8a', hor: '#f0a070', hs: '#ffd8b0', hg: '#5a4a48', hi: 1.3, kc: '#ffd0a0', ki: 1.1, luz: '#f6e6dc', fog: '#a07868', nuv: '#f0a080' },
  tumbaC: { top: '#6a4a8a', hor: '#f0a070', hs: '#ffd8b0', hg: '#5a4a48', hi: 1.55, kc: '#ffd0a0', ki: 1.3, luz: '#f6e6dc', fog: '#a07868', nuv: '#f0a080' },
});

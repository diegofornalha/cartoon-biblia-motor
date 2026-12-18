// [120 · regras 15/89/90/99/111] TABELA DE LUMINÂNCIA casada desde o início: o templo de TARDE (dentro, luz quente e baixa) → a NOITE (dentro: a lâmpada, o reboco
//   escuro, nada de céu) → a MANHÃ (a entrada: o quadro clareia com a folha que abre, a luz do pátio pelo vão) → o DIA lá fora (a rua de 110/115, mais baixa que a de 115
//   para o corte da manhã não saltar > 30). Os valores foram medidos no render (med.mjs) e ajustados plano a plano.
Object.assign(AMB, {
  tardeT: { top: '#1a2050', hor: '#3a4878', hs: '#ffe2bc', hg: '#6a4a3a', hi: 1.9, kc: '#ffc890', ki: 1.25, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a6488' },
  noite: { top: '#1a2050', hor: '#3a4878', hs: '#c8c8e8', hg: '#3a2e3a', hi: 0.95, kc: '#ffc890', ki: 0.45, luz: '#e8e0e8', fog: '#1a1420', nuv: '#5a6488' },
  noiteC: { top: '#1a2050', hor: '#3a4878', hs: '#d0d0ec', hg: '#3a2e3a', hi: 1.05, kc: '#ffc890', ki: 0.5, luz: '#ece6ee', fog: '#1a1420', nuv: '#5a6488' },
  manha: { top: '#4a7ec8', hor: '#cfe0ee', hs: '#fff0dc', hg: '#6a5a48', hi: 1.55, kc: '#ffe4bc', ki: 1.15, luz: '#fff4e6', fog: '#d8d4c8', nuv: '#ffffff' },
  manhaC: { top: '#4a7ec8', hor: '#cfe0ee', hs: '#fff0dc', hg: '#6a5a48', hi: 1.75, kc: '#ffe4bc', ki: 1.3, luz: '#fff4e6', fog: '#d8d4c8', nuv: '#ffffff' },
  ruaS: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.15, kc: '#fff0d4', ki: 0.92, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  noiteE: { top: '#1a2050', hor: '#3a4878', hs: '#c8c8e8', hg: '#3a2e3a', hi: 0.78, kc: '#ffc890', ki: 0.38, luz: '#e8e0e8', fog: '#1a1420', nuv: '#5a6488' },
  noiteE2: { top: '#1a2050', hor: '#3a4878', hs: '#c8c8e8', hg: '#3a2e3a', hi: 0.62, kc: '#ffc890', ki: 0.3, luz: '#e8e0e8', fog: '#1a1420', nuv: '#5a6488' },
  ruaSE: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 0.8, kc: '#fff0d4', ki: 0.66, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  ruaSC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.3, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
});

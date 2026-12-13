// MODELO de cena (ponto de partida; o contrato está em CONTRATO.md e as regras em REGRAS-CURTAS.md).
// Copie esta pasta para cenas/NNN-nome, ponha ao lado o JSON de tempos da narração com o nome tempos.json e troque os planos.
import { S } from './lib/estado.js';
import { THREE, scene, add, toon, box } from './lib/stage.js';
import { ease } from './lib/math.js';
import { AMB, ambiente } from './lib/sky.js';
import { palmeira, oliveira, fachada, lajeTx } from './lib/scenery.js';
import { elenco, praca } from './lib/cast.js';
import { gesto, SOLTO_O } from './lib/arms.js';
import { TU_D } from './lib/poses.js';
import { B, fala } from './lib/expr.js';
import { camAt, camMove, pos } from './lib/camera.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';

const TL = await tempos('./tempos.json');
const P0 = TL.palavras[0], P1 = TL.palavras[Math.min(TL.palavras.length - 1, 8)];
TL.chaves([P1.word]);

// ——— elenco ———
elenco({
  narrador: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  ouvinte: { pele: '#c99a72', manto: '#9cc8e0', faixa: '#3a5a7a', cabelo: '#3a2418', estilo: 'curto' },
}, { narrador: 2.4, ouvinte: 2.0 });

// ——— cenário: a praça (chão de lajes, fachada contínua ao fundo, árvores) ———
add(scene, new THREE.Mesh(box(70, 0.06, 60), toon('#ffffff', { map: lajeTx('#d8c49a', 16) })), 0, 0, -10, 0);
fachada(-26, 34, -8.2, 3.0, 2.2, '#e4cca2', 23);
fachada(-26, 34, -13.5, 4.6, 2.5, '#d8c098', 17);
palmeira(-3.6, -5.6, 5.2); oliveira(6.8, -5.4, 1.0);
const LA = { narrador: [-0.7, 0.5], ouvinte: [0.7, 0.3] };   // lugares fixos (os mesmos em todo plano daqui)

// ——— planos ———
let L;
const desenha = TL.planos([
  { ate: P1.a, cena: '01 praca', foco: ['narrador', 'ouvinte'], alt: 0.25, fn: t => {
    L = ambiente(AMB.praca);
    camAt([0, 1.4, 7.5], [0, 1.0, 0.4], 40);
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0, ...SOLTO_O }, p: { narrador: { e: fala(t, P0.a, P1.a, 'falaCalmo', 'calmo'), blink: B(t, 1), look: 0.4 }, ouvinte: { blink: B(t, 2), look: -0.4 } } });
    if (t > P0.a) S.falam.push('narrador');
  } },
  { cena: '02 narrador', foco: ['narrador'], alt: 0.40, fn: t => {
    L = ambiente(AMB.pracaP);
    const al = [LA.narrador[0], 1.32, LA.narrador[1]];
    camMove(t, P1.a, TL.DUR, pos(al, -18, 3.3, 0.06), pos(al, -16, 3.1, 0.05), al, al, 34);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.3 }, p: { narrador: { e: 'alegre', blink: B(t, 1), look: 0.45, ...gesto(TU_D, ease(t, P1.a + 0.2, P1.a + 0.6)) } } });
  } },
]);

// ——— regras próprias desta história (cada uma com um caso em teste() que PRECISA falhar) ———
function extras(res) {}
function teste(T, t) { if (T === 'citado' && S.cena.startsWith('01')) S.foco = []; }

contrato({ DUR: TL.DUR, render: desenha, extras, teste, cita: [[P0.a, P1.a, ['narrador']]] });

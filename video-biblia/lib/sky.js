// lib/sky.js — o céu (nuvens, lua), os AMBIENTES (presets de luz e céu de todas as histórias) e a regra 68 (nuvem/cenário cortados saem do plano).
import { S, aoReiniciar } from './estado.js';
import { THREE, scene, add, esfera, nuvMat, skyMat, hemi, key, mixc, cortado, ceu, cam } from './stage.js';
import { lerp, rnd } from './math.js';
import { CENARIO } from './scenery.js';
export const NUVENS = [];
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
export const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
export const AMB = {
  sala: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaFria: { top: '#1a2050', hor: '#3a4878', hs: '#c4d0f2', hg: '#3a3a5a', hi: 1.75, kc: '#a8b8f0', ki: 1.0, luz: '#eaeef8', fog: '#2a2a40', nuv: '#5a6488' },
  memoria: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#9a8458', hi: 2.1, kc: '#ffe0a8', ki: 1.8, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  pasto: { top: '#4a8ee0', hor: '#d4ecf8', hs: '#fff6e6', hg: '#8a7a58', hi: 2.1, kc: '#fff0d8', ki: 1.8, luz: '#fff8ee', fog: '#f0e4c8', nuv: '#ffffff' },
  dia: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusculo: { top: '#3a3a80', hor: '#f09050', hs: '#ffc8a0', hg: '#5a4050', hi: 1.6, kc: '#ff9a60', ki: 1.3, luz: '#ffe0d0', fog: '#c08070', nuv: '#f0a080' },
  porDoSol: { top: '#4a3a7a', hor: '#ff9848', hs: '#ffb880', hg: '#5a3a40', hi: 1.5, kc: '#ff8a48', ki: 1.2, luz: '#ffe0d0', fog: '#d08058', nuv: '#ffa070' },
};
// ambiente(a) ou a mistura de a → b (k): céu, luzes, névoa e nuvens. Devolve a cor da luz (o luzc de pessoa()). a.mei = a parada do meio do céu (regra 23)
// aoAmbiente(f): f(luz) roda a cada troca de ambiente (ex.: os figurantes-sprite da 080 tingem os materiais com a luz)
export const LUZ_HOOKS = [], aoAmbiente = f => LUZ_HOOKS.push(f);
export function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor)); skyMat.uniforms.usaMeio.value = (a.mei && !b) ? 1 : 0; if (a.mei) skyMat.uniforms.mei.value.set(a.mei);
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  const L = m(a.luz, b?.luz); for (const f of LUZ_HOOKS) f(L); return L;
}
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#c8c0e8', hg: '#3a2a3a', hi: 1.15, kc: '#ffc890', ki: 0.55, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  memoria2: { top: '#a8804c', hor: '#d8b880', hs: '#e8d0a4', hg: '#706040', hi: 1.45, kc: '#e8c088', ki: 1.1, luz: '#e8d4b4', fog: '#c8a878', nuv: '#ecdcc0' },   // [075 revisão] lembrança mais baixa (brilho sem salto no corte)
  manha: { top: '#3a6cb8', hor: '#b4cce0', hs: '#ece2cc', hg: '#5a5840', hi: 1.45, kc: '#ffe4bc', ki: 1.2, luz: '#ece2d0', fog: '#b8c4b8', nuv: '#e8eae8' },   // [075 revisão] manhã mais baixa
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
Object.assign(AMB, { campo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff2e0', hg: '#7a7450', hi: 1.85, kc: '#fff0d4', ki: 1.55, luz: '#fff6ea', fog: '#d6e0dc', nuv: '#ffffff' },   // [077] a tarde clara da encosta (céu azul → azul-claro: nunca cinza)
  lembra: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.95, kc: '#ffe0a8', ki: 1.55, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },   // [077] a metáfora (tom de lembrança dourada; brilho igual ao da encosta: regra 99)
  gelo: { top: '#2a3474', hor: '#a492c4', hs: '#c8c4e4', hg: '#3a3450', hi: 1.45, kc: '#c0b0e0', ki: 0.95, luz: '#e6e0f0', fog: '#5a5070', nuv: '#8a84a8' } });   // [077] o "gelo": entardecer frio (azul → lilás, nunca cinza)
// ——— [081 · regra 111] TABELA DE LUMINÂNCIA por ambiente (média do quadro, medida com brilho.mjs): praça ~150; nublado (a briga) ≥ 120 sem salto > 30 no corte;
//     lembrança (moldura dourada) ~ a praça (regra 99) ———
Object.assign(AMB, {
  praca: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.62, kc: '#fff0d8', ki: 1.32, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  pracaP: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff8ee', hg: '#8a7a60', hi: 2.25, kc: '#fff4e0', ki: 1.95, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // closes do Paulo (o manto vinho escurece o quadro)
  nublado: { top: '#4a6aa8', hor: '#c4d2e6', hs: '#e6e6f0', hg: '#5a5658', hi: 1.55, kc: '#e4e8f4', ki: 1.2, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
});
// ——— presets das outras histórias (070–084), cada um na versão da história mais nova que o usa; a cena pode sobrescrever com Object.assign(AMB, {…}) ———
Object.assign(AMB, {
  acesa: { top: '#1a2440', hor: '#3a4060', hs: '#ffd8a8', hg: '#6a4a30', hi: 1.9, kc: '#ffd8a8', ki: 0.5, luz: '#fff0dc', fog: '#2a2a3a' },   // de 021-sermao-monte
  alto: { top: '#3a76d0', hor: '#d8ecf8', hs: '#fffaf0', hg: '#8a7a5a', hi: 2.2, kc: '#fff2dc', ki: 1.9, luz: '#fffaf4', fog: '#cfe0ee', nuv: '#ffffff' },   // de 052-ascensao
  alva: { top: '#8a86d8', hor: '#ffd8e6', hs: '#fff0d8', hg: '#8a7058', hi: 2.0, kc: '#ffd8a0', ki: 1.4, luz: '#fff4e6', fog: '#f4d4b0' },   // de 060-proverbios8
  alvorada: { top: '#3a4a90', hor: '#ffb070', hs: '#ffd8b8', hg: '#6a5050', hi: 2.0, kc: '#ffb888', ki: 1.7, luz: '#ffe4d0' },   // de 011-gideao
  amanhecer: { top: '#5a7ac8', hor: '#f8c898', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd4a8', ki: 1.7, luz: '#fff2e6', fog: '#f0c8a0' },   // de 061-romanos5
  ameaca: { top: '#3a3050', hor: '#9a8088', hs: '#d8c8d8', hg: '#5a4a50', hi: 2.0, kc: '#d8c8d8', ki: 1.4, luz: '#e6dce4' },   // de 018-jonas
  anatote: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // de 079-jeremias
  anjo: { top: '#6a86c0', hor: '#fff0d4', hs: '#fff6e0', hg: '#9a8068', hi: 2.3, kc: '#fff4d8', ki: 1.5, luz: '#fffaf2', fog: '#f4e4cc' },   // de 041-cornelio
  anoitecer: { top: '#283a7a', hor: '#e8945a', hs: '#ffd0a8', hg: '#4a3a40', hi: 1.6, kc: '#ffa868', ki: 1.2, luz: '#fff0e0', fog: '#a87060', nuv: '#f0a080' },   // de 076-galatas3
  aurora: { top: '#8fb4e0', mei: '#f6dca0', hor: '#f4c27a', hs: '#fff0d8', hg: '#7a6a50', hi: 2.0, kc: '#ffd8a0', ki: 1.75, luz: '#fff4e4', fog: '#f4d4a8', nuv: '#fff0d8' },   // de 069-eliseu
  azul: { top: '#2a6ad0', hor: '#a8d0f0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#c8dcec', nuv: '#ffffff' },   // de 029-abraao-isaque
  barriga: { top: '#2a1020', hor: '#3a1828', hs: '#ffc8d8', hg: '#4a2030', hi: 1.5, kc: '#ffb8a8', ki: 0.8, luz: '#e4c4d0' },   // de 018-jonas
  breu: { top: '#0c0a10', hor: '#141018', hs: '#8a90b8', hg: '#24202a', hi: 1.35, kc: '#c8a080', ki: 0.5, luz: '#b8b8d0', fog: '#0c0a10' },   // de 053-paulo-silas
  calma: { top: '#0c1638', hor: '#3a4a7e', hs: '#d8d4e8', hg: '#4a4458', hi: 2.3, kc: '#c8d4ff', ki: 1.0, luz: '#f2ece8', fog: '#2a3866' },   // de 023-andando-agua
  calmo: { top: '#4a6a98', hor: '#b8c8d4', sol: 0, hs: '#dce4ee', hg: '#5a6a7a', hi: 2.0, kc: '#e8eef8', ki: 1.5, nv: '#c8ccd4' },   // de 006-noe
  campoTarde: { top: '#4a8ee0', hor: '#c8e4fa', hs: '#ffe2c0', hg: '#6a5444', hi: 1.75, kc: '#ffc080', ki: 1.5, luz: '#fff0dc', fog: '#e8c8a0', nuv: '#ffe8d0' },   // de 082-lucas9-seguir
  casa: { top: '#2a1e18', hor: '#4a3424', hs: '#ffe0b0', hg: '#6a4a30', hi: 2.2, kc: '#ffd8a0', ki: 1.1, luz: '#fff0dc', fog: '#3a2a20' },   // de 053-paulo-silas
  cedo: { top: '#3a86e0', hor: '#d8ecf4', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd8b0', ki: 1.8, luz: '#fff2e6', fog: '#f0d4b0', noite: false },   // de 065-melquisedeque
  ceia: { top: '#3a2a20', hor: '#6a4a30', hs: '#ffe0b0', hg: '#6a4a30', hi: 2.2, kc: '#ffd8a0', ki: 1.1, luz: '#ffe6c0', fog: '#3a2a20', nuv: '#45588c' },   // de 035-pedro-nega
  cela: { top: '#120e14', hor: '#1e1814', hs: '#c8b8d8', hg: '#3a2c24', hi: 1.75, kc: '#ffc890', ki: 0.85, luz: '#e8dcd8', fog: '#140e0c' },   // de 053-paulo-silas
  ceu: { top: '#3f86e6', hor: '#c4e2f8', hs: '#fff6e6', hg: '#a89a70', hi: 1.6, kc: '#fff0d0', ki: 1.4, luz: '#fffaf0', fog: '#ffe8c8', nuv: '#ffffff' },   // de 066-corintios11
  chuva: { top: '#4a5e94', hor: '#a0aed0', hs: '#e0e4f0', hg: '#5a5a66', hi: 1.9, kc: '#d8dcec', ki: 1.1, luz: '#e4e6f0', fog: '#a8b0c8' },   // de 061-romanos5
  cinza: { top: '#5a6078', hor: '#c8b494', sol: 0, hs: '#e8dcc8', hg: '#6a5a4a', hi: 2.1, kc: '#f0dcc0', ki: 1.7, nv: '#9a96a0' },   // de 006-noe
  cova: { top: '#3a2818', hor: '#6a4a30', hs: '#ffe4c0', hg: '#6a4a30', hi: 2.0, kc: '#ffd8a8', ki: 1.6, luz: '#f2dcc0' },   // de 017-cova-leoes
  covaN: { top: '#1a2030', hor: '#2a3040', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#c8d0ff', ki: 1.2, luz: '#c0c4e4' },   // de 017-cova-leoes
  crep: { top: '#2a3a90', hor: '#c87a70', hs: '#d8b8b8', hg: '#5a4a5a', hi: 1.75, kc: '#ffb080', ki: 1.25, luz: '#f0dcd0', fog: '#8a6a88' },   // de 064-rute
  crepusc: { top: '#2a3266', mei: '#a86a8a', hor: '#d88a70', hs: '#f0dcd4', hg: '#504650', hi: 1.95, kc: '#f0b090', ki: 1.3, luz: '#f6e6e0', fog: '#9a6a70', nuv: '#b08890', aguaK: 1.2 },   // de 067-lucas9-paes
  cume: { top: '#221d36', hor: '#6a5a6a', sol: 0, sd: [0, .3, 1], hs: '#f0dcc4', hg: '#4a4048', hi: 1.9, kc: '#ffd8a0', ki: 1.6, luz: '#fff0d8' },   // de 009-mandamentos
  dentro: { top: '#3a82d6', hor: '#bfe2f0', hs: '#fff0dc', hg: '#6a5440', hi: 2.05, kc: '#ffe8c8', ki: 1.5, luz: '#fff4e6', fog: '#5a4a3a', nuv: '#ffffff' },   // de 074-paralitico
  desMeio: { top: '#4a74d8', hor: '#f4ecd0', hs: '#fff0d8', hg: '#907050', hi: 1.45, kc: '#ffe0b0', ki: 1.25, luz: '#fff4e4', fog: '#f0d4b0', nuv: '#ffe8c8' },   // de 078-nascimento-joao
  desTarde: { top: '#6a5ad0', hor: '#f8c080', hs: '#ffe0b8', hg: '#806048', hi: 1.7, kc: '#ffc890', ki: 1.4, luz: '#fff0e0', fog: '#e8b888', nuv: '#ffd8a8' },   // de 078-nascimento-joao
  deserto: { top: '#3a86d8', hor: '#cfe8f2', hs: '#f6ecdc', hg: '#7a6a50', hi: 1.45, kc: '#fff0d8', ki: 1.25, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },   // de 080-reis19
  detalhe: { top: '#2e2444', hor: '#c89058', sol: 0, sd: [0, .3, 1], hs: '#fff0dc', hg: '#6a5448', hi: 2.3, kc: '#ffe0b0', ki: 1.8, luz: '#ffffff' },   // de 009-mandamentos
  dia2: { top: '#5a8ad8', hor: '#e2ecf8', hs: '#fff0e0', hg: '#8a7a58', hi: 2.0, kc: '#ffe8c8', ki: 1.6, luz: '#fff4e8', fog: '#e8e4d8' },   // de 064-rute
  dourado: { top: '#d89a5a', hor: '#f8d8a8', hs: '#fff0d4', hg: '#9a7a58', hi: 2.2, kc: '#ffd8a0', ki: 1.8, luz: '#fff2e0', fog: '#f4d0a0' },   // de 056-romanos8
  egito: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.6, kc: '#fff0d4', ki: 1.4, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },   // de 084-jose-farao
  entardecer: { top: '#5a64b8', hor: '#f6a878', hs: '#ffcfa8', hg: '#6a4a48', hi: 2.1, kc: '#ffa870', ki: 1.8, luz: '#ffdcc4' },   // de 019-nascimento
  escuro: { top: '#3a3a52', hor: '#8a7a80', hs: '#c8c0c8', hg: '#4a4450', hi: 2.0, kc: '#c8c0c8', ki: 1.3, luz: '#e2dce2', fog: '#6a6470' },   // de 022-tempestade
  espirito: { top: '#7a8ad0', hor: '#fff0d0', hs: '#fff6e0', hg: '#9a8068', hi: 2.35, kc: '#fff4d8', ki: 1.7, luz: '#fffaf2', fog: '#f4e4cc', nuv: '#fff8ec' },   // de 047-diaconos
  estabulo: { top: '#0b1236', hor: '#2a3c78', hs: '#ffd8b0', hg: '#4a3428', hi: 1.7, kc: '#ffc890', ki: 0.9, luz: '#ffe4c8' },   // de 019-nascimento
  estrada: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // de 082-lucas9-seguir
  fogo: { top: '#4a68b8', hor: '#ffd0a0', hs: '#ffe6cc', hg: '#8a6048', hi: 2.3, kc: '#ffd0a0', ki: 2.1, luz: '#ffeedd' },   // de 016-fornalha
  fomeV: { top: '#a87038', hor: '#f0c888', hs: '#f2d8b4', hg: '#6a5038', hi: 1.45, kc: '#ffc888', ki: 1.15, luz: '#f8e4cc', fog: '#d8b080', nuv: '#f8dcb8' },   // de 084-jose-farao
  fundo: { top: '#6ad0f0', hor: '#0e3e70', hs: '#b8ecff', hg: '#1a4a7a', hi: 2.1, kc: '#c8f0ff', ki: 1.3, luz: '#d4ecf6' },   // de 018-jonas
  gloria: { top: '#e8c07a', hor: '#f8e4bc', hs: '#fff2d0', hg: '#a8946a', hi: 2.35, kc: '#ffe8b0', ki: 1.8, luz: '#fff6e6', fog: '#fff0d4' },   // de 056-romanos8
  historia: { top: '#f2dcae', hor: '#f6e4c0', hs: '#fff6e4', hg: '#a88a60', hi: 2.4, kc: '#fff0d8', ki: 1.6, luz: '#fffaf2', fog: '#f2dcae', nuv: '#ffffff' },   // de 072-lucas7-pecadora
  horebe: { top: '#3a86d8', hor: '#cfe8f2', hs: '#fff6e8', hg: '#8a7458', hi: 1.9, kc: '#fff0d8', ki: 1.6, luz: '#fff8ee', fog: '#ece0c8', nuv: '#ffffff' },   // de 080-reis19
  lembranca: { top: '#7a70cc', hor: '#fcd08a', hs: '#fff4dc', hg: '#a8886a', hi: 2.3, kc: '#ffe0b0', ki: 1.7, luz: '#ffe6bc', fog: '#c89060', nuv: '#e0a080' },   // de 082-lucas9-seguir
  luar: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 2.0, kc: '#c8d6ff', ki: 1.3, luz: '#e6eaf8', fog: '#1c2a5a', nuv: '#45588c' },   // de 033-getsemani
  luto: { top: '#6a88b8', hor: '#e6dccc', hs: '#f4eee6', hg: '#7a7060', hi: 2.2, kc: '#f4ead8', ki: 1.8, luz: '#fbf4ea', fog: '#e0d8c8' },   // de 025-lazaro
  madru: { top: '#6a7ac0', hor: '#f8c8b0', hs: '#f0e0f0', hg: '#7a6a70', hi: 2.2, kc: '#ffd8c8', ki: 1.9, luz: '#f6e8ec' },   // de 017-cova-leoes
  manhaDentro: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff0dc', hg: '#7a6a58', hi: 2.1, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#e0d0b0', nuv: '#ffffff' },   // de 040-samuel
  mar: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#6a8aa8', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },   // de 018-jonas
  meio: { top: '#3e82d4', hor: '#eef0dc', hs: '#fff8ea', hg: '#7a7a56', hi: 1.95, kc: '#ffeccc', ki: 1.7, luz: '#fff8ec', fog: '#e8e4d0', nuv: '#fff8ec' },   // de 080-reis19
  nascer: { top: '#4a6ab8', hor: '#ffc070', hs: '#ffe8c8', hg: '#8a7058', hi: 2.3, kc: '#ffd0a0', ki: 2.0, luz: '#fff0dc' },   // de 011-gideao
  noite: { top: '#101a40', hor: '#3a4878', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#ffd8a8', ki: 1.3, luz: '#efe6e0', fog: '#2a3460', nuv: '#5a6488' },   // de 066-corintios11
  noiteFechada: { top: '#060a24', hor: '#1a2858', hs: '#6a74a8', hg: '#1a1828', hi: 0.85, kc: '#b8c0f0', ki: 0.4, luz: '#e0dcea', fog: '#141c40', nuv: '#2a3460' },   // de 040-samuel
  noiteLeve: { top: '#1c2a5a', hor: '#56669a', hs: '#c8d0f0', hg: '#3a3650', hi: 1.6, kc: '#ffd8a8', ki: 1.1, luz: '#f2ebe6', fog: '#3a4470', nuv: '#6a7498' },   // de 029-abraao-isaque
  nuvem: { top: '#f4d48c', hor: '#f8e2a8', hs: '#ffeccc', hg: '#a89068', hi: 1.75, kc: '#ffe0a8', ki: 0.95, luz: '#f8ecd8', fog: '#e4c890', nuv: '#f8e2a8' },   // de 036-transfiguracao
  ocaso: { top: '#4a4a8a', hor: '#f0a070', hs: '#f8d8c0', hg: '#6a5050', hi: 1.95, kc: '#ffc8a0', ki: 1.4, luz: '#fbeadc', fog: '#c8987a', nuv: '#f8d0b8' },   // de 042-mago-simao
  ouro: { top: '#6a74d0', hor: '#fff0a8', hs: '#fff0d8', hg: '#6a5a48', hi: 1.8, kc: '#ffe0b0', ki: 1.5, luz: '#fff4e4', fog: '#e8cfa8', nuv: '#fff0d8' },   // de 079-jeremias
  paco: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff2e0', hg: '#6a5040', hi: 1.05, kc: '#ffe8c8', ki: 0.85, luz: '#fff6ea', fog: '#e8d4b0', nuv: '#ffffff' },   // de 084-jose-farao
  patio: { top: '#3a86e0', hor: '#c4e0f8', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // de 078-nascimento-joao
  pesado: { top: '#5a7cb0', hor: '#c8d0dc', hs: '#eef0f4', hg: '#7a7468', hi: 1.9, kc: '#e8ecf4', ki: 1.4, luz: '#f2f2f4', fog: '#c4ccd8', nuv: '#e8eaf0', ag: '#45789e', age: '#163452' },   // de 054-primeiros-discipulos
  poeira: { top: '#7a90b8', hor: '#e8c898', sol: 0, est: 0, sd: [0, .3, 1], hs: '#fff0dc', hg: '#a08460', hi: 2.3, kc: '#ffe8c8', ki: 2.0, luz: '#fff2e2' },   // de 010-jerico
  por: { top: '#6a78c0', hor: '#ffd2a8', hs: '#fbe4d0', hg: '#6a5a50', hi: 1.9, kc: '#ffc090', ki: 1.5, luz: '#fdeee0', fog: '#d89878', nuv: '#f6b8a0' },   // de 068-torre-babel
  praia: { top: '#3f88dc', hor: '#d8eef6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.1, luz: '#fff6ea', fog: '#dfe8ec' },   // de 021-sermao-monte
  presenca: { top: '#4a5aa8', hor: '#ffd090', sol: 0, est: 0, sd: [0, .3, 1], hs: '#fff0d0', hg: '#9a7a58', hi: 2.4, kc: '#ffd8a0', ki: 2.0, luz: '#fff0dc' },   // de 010-jerico
  prisao: { top: '#2a2a48', hor: '#4a4060', hs: '#d8d0e8', hg: '#3a3040', hi: 1.5, kc: '#ffe8c8', ki: 1.1, luz: '#eee8f2', fog: '#2a2430', nuv: '#5a5a70' },   // de 084-jose-farao
  quarto: { top: '#141a40', hor: '#2a3468', hs: '#b8c4f0', hg: '#2a2a48', hi: 2.0, kc: '#c8d0ff', ki: 1.4, luz: '#e4e8f8', fog: '#1a1c30', nuv: '#4a5070' },   // de 084-jose-farao
  quente: { top: '#3c7ed8', hor: '#fbe2b8', hs: '#fff2dc', hg: '#9a8460', hi: 2.35, kc: '#ffe2b4', ki: 2.05, luz: '#fff6e6', fog: '#f2d8b4', nuv: '#fff4e4' },   // de 055-bartimeu
  raio: { top: '#5a6488', hor: '#a8b0c8', hs: '#e0e4ff', hg: '#5a6070', hi: 2.5, kc: '#e8ecff', ki: 1.8, luz: '#eef0fa', fog: '#7a8498' },   // de 022-tempestade
  rio: { top: '#3a86e0', hor: '#d8ecf4', hs: '#fff8ee', hg: '#7a8a70', hi: 2.4, kc: '#fff4e0', ki: 2.2, luz: '#fffaf0' },   // de 015-naama
  salaFrio: { top: '#2a2a5a', hor: '#c87a5a', hs: '#e8d8c8', hg: '#4a3a38', hi: 1.75, kc: '#f0c8a0', ki: 1.1, luz: '#f6ece6', fog: '#2a1e18', nuv: '#ffd8b0' },   // de 050-mulher-unge
  salaLuz: { top: '#f0dcb0', hor: '#f8e8c8', hs: '#fff4dc', hg: '#9a7a50', hi: 2.3, kc: '#ffe4b0', ki: 1.8, luz: '#fff6e4', fog: '#f0d8a8' },   // de 059-matias
  salaMedo: { top: '#101a40', hor: '#3a4878', hs: '#d8c0b0', hg: '#40303a', hi: 1.6, kc: '#e0a080', ki: 0.95, luz: '#ecdcd4', fog: '#2a1e18', nuv: '#5a6488' },   // de 057-joao20
  salaQuieta: { top: '#d8c4a4', hor: '#e2d2b8', hs: '#efe4d6', hg: '#7a6448', hi: 2.0, kc: '#f0dcc4', ki: 1.35, luz: '#f2ebe2', fog: '#d8c4a0' },   // de 059-matias
  salaTriste: { top: '#101a40', hor: '#3a4878', hs: '#e8c8a8', hg: '#4a3430', hi: 1.65, kc: '#f0a878', ki: 1.0, luz: '#f4e2d4', fog: '#2a1e18', nuv: '#5a6488' },   // de 066-corintios11
  salao: { top: '#f2dcae', hor: '#f6e8c8', hs: '#fff4e6', hg: '#8a7458', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff6ea' },   // de 013-salomao
  samaria: { top: '#3f82dc', hor: '#d2e8f6', hs: '#fff2e0', hg: '#7a6a50', hi: 1.8, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#eedcc0', nuv: '#ffffff' },   // de 082-lucas9-seguir
  seca: { top: '#8ab0d8', hor: '#fae0a8', hs: '#fff0d0', hg: '#9a7448', hi: 2.4, kc: '#fff0c8', ki: 2.3, luz: '#fff2dc' },   // de 014-elias
  seco: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0d8', hg: '#7a6040', hi: 1.6, kc: '#ffd8a0', ki: 1.4, luz: '#fff2e2', fog: '#e8d8c0', nuv: '#ffffff' },   // de 084-jose-farao
  sombrio: { top: '#2a2440', hor: '#8a5a5a', hs: '#c8b0b0', hg: '#3a3038', hi: 1.6, kc: '#d89a80', ki: 1.0, luz: '#e8d8d0', fog: '#5a4048', nuv: '#7a6070' },   // de 034-emaus
  sonho: { top: '#6a5ab0', hor: '#e8b4d0', hs: '#f6eaff', hg: '#5a5a7a', hi: 0.95, kc: '#ffe8f4', ki: 0.72, luz: '#f8f0ff', fog: '#d8c0e0', nuv: '#fff0f8' },   // de 084-jose-farao
  tarde2: { top: '#6a5ac8', hor: '#ffc080', hs: '#ffe8cc', hg: '#8a6a50', hi: 2.15, kc: '#ffd098', ki: 1.85, luz: '#ffeedc', fog: '#f4d0a4', noite: false },   // de 065-melquisedeque
  tempest: { top: '#232a38', hor: '#56606e', hs: '#b8c0d0', hg: '#3a4048', hi: 2.2, kc: '#c8d0e0', ki: 1.2, luz: '#d8dce8', fog: '#4a5462' },   // de 022-tempestade
  tempestade: { top: '#3a3a4c', hor: '#6a6670', hs: '#b8b4c0', hg: '#4a4a48', hi: 1.5, kc: '#a8a8b8', ki: 0.7, luz: '#d8d4dc', fog: '#6a6670' },   // de 048-pedras-vivas
  tensa: { top: '#3f6cc4', hor: '#c6dcf0', hs: '#ffe8d0', hg: '#6a5a50', hi: 2.0, kc: '#ffd8a8', ki: 1.65, luz: '#fff0e0', fog: '#dcc0a0', nuv: '#f4dcc4' },   // de 079-jeremias
  tensaEsc: { top: '#34589e', hor: '#b4cce6', hs: '#ffe0c4', hg: '#5a4a46', hi: 2.1, kc: '#ffc898', ki: 1.75, luz: '#fff0e0', fog: '#c8b098', nuv: '#e8d0bc' },   // de 079-jeremias
  tenso: { top: '#5a72a0', hor: '#d8c8b0', hs: '#f0e8e0', hg: '#7a6a58', hi: 2.0, kc: '#f0e0d0', ki: 1.5, luz: '#f8f0ea', fog: '#d8ccbc', nuv: '#e8e4e8' },   // de 047-diaconos
  terraco: { top: '#5a9cea', hor: '#e8f4fa', hs: '#fff8f0', hg: '#b09a78', hi: 3.3, kc: '#fff4e0', ki: 2.7, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // de 076-galatas3
  tochas: { top: '#0b1640', hor: '#323c70', hs: '#bcc4ec', hg: '#3a3244', hi: 2.0, kc: '#dcd4e8', ki: 1.2, luz: '#ece6ea', fog: '#202c58', nuv: '#45588c' },   // de 033-getsemani
  topo: { top: '#2e66c8', hor: '#dcecf8', hs: '#fffaf2', hg: '#8a8070', hi: 2.25, kc: '#fff4e0', ki: 1.9, luz: '#fffaf4', fog: '#dce8f4', nuv: '#ffffff' },   // de 036-transfiguracao
  trevas: { top: '#12121e', hor: '#3a3242', hs: '#b0a8c0', hg: '#3a3038', hi: 1.6, kc: '#c8b8c8', ki: 0.9, luz: '#ddd4dc', fog: '#2a2838', nuv: '#3a3848' },   // de 026-crucificacao
  triste: { top: '#4a6a9a', hor: '#d8c0b0', hs: '#e8e4f0', hg: '#6a6070', hi: 2.0, kc: '#e8dcd8', ki: 1.6, luz: '#f2eef2', fog: '#d8ccc8' },   // de 064-rute
  vazio: { top: '#1a1636', hor: '#352a58', hs: '#ece4ff', hg: '#4a4068', hi: 1.45, kc: '#fff2e0', ki: 1.2, luz: '#ffffff', fog: '#2a2448' },   // de 060-proverbios8
  vento: { top: '#0a1230', hor: '#2c3864', hs: '#c4c8e4', hg: '#3a3a52', hi: 2.1, kc: '#b8c8ff', ki: 0.9, luz: '#e8e4f0', fog: '#1e2850' },   // de 023-andando-agua
  vida: { top: '#4f86d0', hor: '#ffe6bf', sol: 0, est: 0, hs: '#fff4e0', hg: '#9a8a60', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },   // de 004-ezequiel
  vila: { top: '#3a86e0', hor: '#c4e0f8', hs: '#fff4e6', hg: '#7a6a50', hi: 1.75, kc: '#fff0d8', ki: 1.45, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // de 078-nascimento-joao
  visao: { top: '#eebf72', hor: '#fbeccc', hs: '#fff4dc', hg: '#9a8060', hi: 2.1, kc: '#fff0c8', ki: 1.4, luz: '#fff8ee', fog: '#f8ead0' },   // de 058-visao-jope
});
// [regra 68] nuvem cortada na borda: sai do plano INTEIRO (decidido com a câmera do 1º e do último quadro)
export const _nuvCache = {};
// [077 revisão · regra 68] nuvens E cenário (pedras, arbustos, árvores) cortados na borda saem do plano INTEIRO (decidido com a câmera do 1º, do meio e do último quadro)
export function nuvensDoPlano() { if (!S.camSpec || S.teste === 'nuvemCortada') return; const key = S.cena;
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set();
    for (const tt of [S.camSpec.a, (S.camSpec.a + S.camSpec.b) / 2, S.camSpec.b - 1e-3]) { S.camSpec.f(tt);
      NUVENS.forEach((n, i) => { if (cortado(n)) fora.add(i); });
      if (S.teste !== 'cenarioCortado') CENARIO.forEach((c, i) => { if (!c.fixo && cortado(c.g)) cen.add(i); }); }
    S.camSpec.f(S.t); _nuvCache[key] = { fora, cen }; }
  _nuvCache[key].fora.forEach(i => NUVENS[i].visible = false); _nuvCache[key].cen.forEach(i => CENARIO[i].g.visible = false); }
// a cada quadro: nuvens e cenário de volta (nuvensDoPlano tira os cortados), lua apagada, névoa padrão
aoReiniciar(() => { NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); LUA.visible = false; scene.fog.near = 60; scene.fog.far = 260; });
// o céu segue a câmera (chamado no fim do quadro, depois da cena)
export const ceuNaCamera = () => ceu.position.copy(cam.position);

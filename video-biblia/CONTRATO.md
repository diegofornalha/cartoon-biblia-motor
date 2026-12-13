# Contrato da cena bíblica

A cena é um arquivo `cena.js` na pasta da cena. Ao lado dele já estão `index.html` (não mexa), o JSON de tempos da
narração `NNN_slug_timestamps.json` (o tempo de cada palavra; não mexa) e os links `lib/` e `vendor/` (a biblioteca e
o three.js). Você só escreve o `cena.js`. Ele importa a `lib/` e declara quatro coisas: o **elenco**, os **cenários**,
os **planos** e as **regras extras** da história. Tudo o mais (palco, céu, braços, rostos, efeitos, câmera, auditoria)
já está na biblioteca.

```js
import { S } from './lib/estado.js';
import { THREE, scene, add, toon, box, V3, proj, camR, frente } from './lib/stage.js';
import { clamp, sm, ease, lerp, pulso } from './lib/math.js';
import { AMB, ambiente } from './lib/sky.js';
import { palmeira, oliveira, fachada, lajeTx, OBST } from './lib/scenery.js';
import { elenco, cards, pessoa, praca, passo, maoNo, segura } from './lib/cast.js';
import { reta, gesto, conchaDe, flexiona, SOLTO_O } from './lib/arms.js';
import { TU_D, PEITO_I, PALMAS_C } from './lib/poses.js';
import { B, troca, fala } from './lib/expr.js';
import { camAt, camMove, pos } from './lib/camera.js';
import { glowPeito, mkCil, mkPoca, luzSobre, moldura } from './lib/fx.js';
import { tempos } from './lib/timeline.js';
import { contrato } from './lib/audit-page.js';

const TL = await tempos('./078_galatas-5-liberdade-espirito_timestamps.json');   // o tempo vem do JSON, nunca digitado à mão
TL.chaves(['cristo', 'libertou', 'livre', ['amor', 2]]);                        // palavras-chave: ninguém pisca perto delas

// 1. ELENCO: um cartão por personagem (o D do toon2.drawRobed); hd = resolução de quem aparece de perto
elenco({
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  homem: { pele: '#c99a72', manto: '#9cc8e0', faixa: '#3a5a7a', cabelo: '#3a2418', estilo: 'curto' },
}, { paulo: 2.4, homem: 2.4 });

// 2. CENÁRIOS: criados uma vez, no carregamento (pedra, árvore e casa vão em CENARIO; caixas sólidas em OBST)
add(scene, new THREE.Mesh(box(70, 0.06, 60), toon('#ffffff', { map: lajeTx('#d8c49a', 16) })), 0, 0, -10, 0);
fachada(-26, 34, -8.2, 3.0, 2.2, '#e4cca2', 23); palmeira(-3.6, -5.6, 5.2); oliveira(6.8, -5.4, 1.0);
const LA = { paulo: [-2.05, 0.7], homem: [1.0, 0.45] };   // lugares fixos de cada lugar (regras 26/105)

// 3. PLANOS: a tabela. Cada plano termina em `ate` (segundos ou a palavra: o início dela)
let L;   // a cor da luz do ambiente (o luzc de pessoa())
const desenha = TL.planos([
  { ate: 'que', cena: '01 paulo chega', foco: ['paulo'], alt: 0.25, fn: t => {
    L = ambiente(AMB.praca);
    camAt([-3.1, 1.45, 9.0], [-3.1, 1.0, 0.7], 40);
    praca(LA, { luz: L, base: { e: 'serenoN' }, p: { paulo: { e: 'alegre', blink: B(t, 1), ...SOLTO_O } } });
  } },
  { ate: 'libertou', cena: '02 cristo', foco: ['homem'], alt: 0.40, fn: t => { /* … */ } },
  { cena: '24 fim', foco: ['homem'], alt: 0.25, fn: t => { /* o último plano vai até o fim (DUR) */ } },
]);

// 4. REGRAS EXTRAS da história (cada uma com um caso em teste() que PRECISA falhar)
function extras(res, { vis, prof }) {
  if (cards.homem.m.visible && S.pose.homem?.e === 'chora') res.caixas.push('homem chorando na libertação');
}
function teste(T, t) { if (T === 'choro' && S.cena.startsWith('02') && S.pose.homem) S.pose.homem.e = 'chora'; }

contrato({ DUR: TL.DUR, render: desenha, extras, teste, cita: [[1.04, 1.60, ['paulo']]] });
```

## Tempo (`lib/timeline.js`)
- `TL = await tempos('./…_timestamps.json')`. O JSON é `{ title, timestamps: [{ word, start, end }] }`, ao lado do
  áudio. `TL.DUR` = fim da última palavra + 0,8 s (o respiro do `tools/render.sh`).
- `TL.palavra('libertou')` = o início da palavra; `TL.palavra('de', 3)` = o 3º "de"; `TL.fim(…)` = o fim dela.
  Acento, maiúscula e pontuação não contam. Palavra que não está no JSON é erro na hora (com o nome dela).
- `TL.chaves([...])`: as palavras-chave (as que o vídeo mostra e as que qualificam a expressão). Ninguém pisca de
  início − 0,3 s até fim + 0,3 s de cada uma (regras 66/122/172).
- `TL.planos([...])`: `{ ate, cena, foco, alt, fn }` em ordem. A cada quadro, a tabela põe em `S.plano` (`a`, `b`),
  `S.cena`, `S.foco` e `S.alt` e chama `fn(t)`. O `fn` pode mudar `S.*` (ex.: `S.alt = t < 4.38 ? 0.40 : 0.25`).
  Ninguém pisca nos primeiros 0,2 s de um plano.
- Uma ação entra presa à palavra: `ease(t, TL.palavra('libertou') - 0.2, TL.palavra('libertou') + 0.2)`.

## O estado do quadro (`S`, de `lib/estado.js`)
O que era global em cada história (`_cena`, `_foco`, `_alt`…) agora é `S`. A biblioteca zera tudo a cada quadro.
A cena escreve o que a auditoria precisa saber:

| campo | o que diz |
|---|---|
| `S.cena`, `S.foco`, `S.alt` | o nome do plano, quem precisa estar inteiro e visível, a altura mínima deles (0,25 / 0,40) |
| `S.prot`, `S.cima`, `S.ora`, `S.serio` | o protagonista; quem olha para o alto; oração (olhos fechados valem); anúncio sério (ninguém sorri) |
| `S.obj = [nome, objetos]`, `S.objMin` | o objeto-chave do verbo e a altura mínima dele na tela |
| `S.dar = { nome, obj, destino, palavra, desde, dono, recebe }` | algo passado de mão em mão (regra 32) |
| `S.toques`, `S.abraco`, `S.ombro`, `S.segura` (via `segura()`) | contato: quem toca fica à frente; mão a ≤ 2,5% do ponto de pega |
| `S.perdao`, `S.dirKey` + `S.dir`, `S.partida` | coluna de luz sobre quem; direção de tela de quem anda; quem parte (≥ 1/3 da largura) |
| `S.falam`, `S.naoOk`, `S.insert`, `S.fora`, `S.inteiros`, `S.transf`, `S.porta` | quem fala; o "não" permitido; insert de mãos; ao ar livre; objetos inteiros; o que se transforma; porta que abre |

## Elenco (`lib/cast.js`)
- `elenco(def, hd)` cria um cartão por personagem. `def[k]` = `{ pele, manto, barra, faixa, cabelo, estilo: 'curto'|'longo'|'careca', barba, capuz, cilios }`.
- `pessoa(k, x, z, p, luz)` desenha `k` no lugar `(x, z)` com a pose `p` (o `p` do `toon2.js`: `e` expressão,
  `look`, `blink`, `armL/bendL/armR/bendR`, `concha`, `palmas`, `dedo`, `lean`, `queixo`, `ergue`, `nega`, `aceno`,
  `walk/bob` via `passo(t)`, `sentado`, `sentadoDesce`, `ajoelhado`, `carta`, `tabua`, `veste`, `avental`, `cajado`…).
- `praca(LUGARES, { luz, base, p, posFn, ab, manter })`: todo mundo de um lugar nos lugares fixos; quem ficaria
  fatiado na borda ou meio escondido sai do plano INTEIRO (decidido uma vez por plano).
- Braços: interpole o ALVO da mão, nunca os ângulos. `maoNo(k, lado, pontoDoMundo)` põe a mão num ponto;
  `reta(A, B, k)` leva a mão em linha reta; `gesto(POSE, k)` sobe do braço solto pelo caminho de dentro;
  `conchaDe(A, k)` chega às mãos em concha; `flexiona(SOLTO_O, PEITO_I, k)` leva a mão ao peito. As poses prontas
  estão em `lib/poses.js` (`TU_D`, `PEITO_I`, `PALMAS_C`, `NAO_J`, `ORA`, `LIVRE`, `APONTA`…).
- Rosto: `B(t, semente)` pisca; `troca(t, T0, 'sad', 'alegre')` troca a expressão numa piscada;
  `fala(t, a, b, 'falaCalmo', 'calmo')` anima a boca (A e B com os MESMOS olhos: regra 11).

## Cenários, luz e efeitos
- `ambiente(AMB.praca)` ou `ambiente(AMB.praca, AMB.nublado, k)` acende o céu e as luzes e devolve a cor da luz.
  `AMB` tem os presets de todas as histórias; uma história nova pode acrescentar os seus com `Object.assign(AMB, {…})`
  (céu sempre colorido: nunca cinza, regra 23).
- `lib/scenery.js`: `rocha`, `arbusto`, `palmeira`, `oliveira`, `casa`, `fachada`, texturas (`lajeTx`, `chaoTx`,
  `capim`, `barro`, `pedraTx`). Caixa sólida perto de quem anda vai em `OBST` (`{ m, o: 'nome' }`).
- `lib/props.js`: adereço desenhado (`mkAdereco(w, h, desenha, metrosPorPixel)`), posto pela mão com `ancora()` ou
  `poeAdereco()`; `ptAdereco()` dá o ponto de pega no mundo.
- `lib/fx.js`: luz divina só como COLUNA que vem de fora do quadro (`mkCil` + `mkPoca` + `luzSobre`, ou `coluna()`),
  `glowPeito` (luz ATRÁS do peito), `chuvaLuz`, `fio` (contas de luz), `lagrimas`, `fumo`, `moldura(true)` (a
  lembrança com moldura dourada).
- Câmera: `camAt(pos, alvo, fov)` parada; `camMove(t, a, b, p0, p1, l0, l1, fov)` em movimento; `pos(alvo, yaw, d, dy)`.

## A página (`contrato()` de `lib/audit-page.js`)
`contrato({ DUR, render, extras, teste, cita, tampoNaFrente, nuvensDoPlano, medir, comparar })` cria `window.DUR`,
`window.render(t)`, `window.AUDIT(t)`, `window.FAIXAS(t)` e `window.READY`. O `render` da cena só desenha o plano:
o contrato zera o estado antes e, depois, tira nuvens e cenário cortados, vira os cartões para a câmera e renderiza.
- `extras(res, { vis, proj, prof })`: as regras próprias da história; cada erro vai em `res.caixas`.
- `teste(T, t)`: os casos que PRECISAM falhar, abertos com `?teste=T` (`node tools/audit.mjs <cena> --teste T`).
- `cita: [[a, b, ['nome']]]`: quem a frase cita entre `a` e `b` tem de estar em `S.foco` (regra 52).

## Regras
As regras do contrato são as de **`REGRAS-CURTAS.md`**: leia o arquivo inteiro antes de escrever (o Estúdio o
entrega junto com este contrato). Cada linha já reprovou pelo menos um vídeo. Além delas:
- Só o `cena.js` desta pasta. Sem rede (fora o JSON de tempos ao lado), sem `Math.random` (use `rnd(semente)`), sem
  relógio: o mesmo vídeo tem de sair a cada render.
- Sem texto, letras ou números no vídeo. Deus só como luz (coluna que desce de fora do quadro até a poça).
- Toda regra nova da história entra em `extras` com um caso em `teste` que PRECISA falhar.
- `node tools/audit.mjs <cena>` com `TOTAL` zero antes de terminar, e `node tools/med.mjs video.mp4` sem `✗`
  depois do render.

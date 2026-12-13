// tools/audit.mjs — percorre a página quadro a quadro (window.AUDIT) e confere planos e regras. Sai com código 1 se houver erro.
//   node tools/audit.mjs <cena> [passo]                      (o audit.mjs de sempre; passo padrão 1/30 s)
//   node tools/audit.mjs <cena> --teste <nome> [--de a] [--ate b] [--tudo]
//     --teste abre a página com ?teste=<nome> (os casos que PRECISAM falhar); --de/--ate limitam o trecho; --tudo lista todos os erros de cada plano
//   <cena> = a pasta com index.html (ou o nome dela em exemplos/, cenas/ ou historias/). O renderizador vem de LEMO_DIR (padrão: ~/.local/share/meu-bot-video/fontes/lemo-opuscar).
// [068: + partida lateral ≥ 1/3 da largura com câmera fixa (r.partida, r.camKey)] [052: + olhar para cima < 1 (r.cima), rosto clareado > 25% (r.clareia), cabeça < 60% só do protagonista (r.prot), título com deslocamento < 20% (r.titulo), elenco que pula no plano (r.elenco), brilho > 30 em 0,5 s (r.brilho), nomeado translúcido 0,05–0,95 (q.op)] percorre o vídeo e confere planos (≥0,8 s) e as pessoas nomeadas (_foco): inteiras na horizontal, topo da cabeça dentro, sem bloqueio
import path from 'path';
import { lemoDir, pastaDaCena, garanteLinks } from './comum.mjs';
const args = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < args.length; i++) { const a = args[i]; if (a === '--tudo') opt.tudo = true; else if (a.startsWith('--')) opt[a.slice(2)] = args[++i]; else pos.push(a); }
const dir = pastaDaCena(pos[0]), step = +(opt.passo || pos[1] || 1 / 30), TESTE = opt.teste || '', TA = +(opt.de || 0), TB = opt.ate !== undefined ? +opt.ate : Infinity;
garanteLinks(dir);
const { openDemo, closeServer } = await import(path.join(lemoDir(), 'core/render/page.mjs'));
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: TESTE ? 'teste=' + TESTE : '' });
const DUR = await page.evaluate(() => window.DUR);
const frames = [];
for (let t = TA; t < Math.min(DUR, TB); t += step) frames.push(await page.evaluate(t => window.AUDIT(t), t).then(r => ({ t, ...r })));
await browser.close(); closeServer();
// planos
const planos = []; for (const f of frames) { const p = planos[planos.length - 1]; if (!p || p.cena !== f.cena) planos.push({ cena: f.cena, a: f.t, b: f.t, fr: [f] }); else { p.b = f.t; p.fr.push(f); } }
let erros = 0;
for (const p of planos) {
  const dur = p.b - p.a + step;
  const ruins = [];
  for (const f of p.fr) for (const q of f.foco) {
    if (q.invisivel) { ruins.push(`${f.t.toFixed(2)} ${q.k} invisível`); continue; }
    if (q.xmin < -1 || q.xmax > 1) ruins.push(`${f.t.toFixed(2)} ${q.k} cortado x[${q.xmin.toFixed(2)},${q.xmax.toFixed(2)}]`);
    if (q.yTopo > 1) ruins.push(`${f.t.toFixed(2)} ${q.k} cabeça cortada (${q.yTopo.toFixed(2)})`);
    if (q.bloq) ruins.push(`${f.t.toFixed(2)} ${q.k} bloqueado por ${q.bloq}`);
    if (q.yTopo < -0.2 && (f.prot === undefined || f.prot === q.k)) ruins.push(`${f.t.toFixed(2)} ${q.k} cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}%)`);   // [050 revisão] [052] só o protagonista (f.prot), quando a história o informa
    if (q.op !== undefined && q.op > 0.05 && q.op < 0.95) ruins.push(`${f.t.toFixed(2)} ${q.k} translúcido (opacidade ${q.op.toFixed(2)})`);   // [052 rev, lição 033] nomeado nunca fica translúcido
    if (f.clareia && f.clareia[q.k] > 0.25) ruins.push(`${f.t.toFixed(2)} ${q.k} rosto clareado por efeito +${(f.clareia[q.k] * 100).toFixed(0)}%`);   // [045]
  }
  // [052 rev] plano-título: o protagonista se desloca ≥ 20% da altura no quadro (r.titulo); elenco que aparece/some no meio do plano (r.elenco);
  // brilho médio do quadro (r.brilho) variando > 30 em 0,5 s dentro do plano = pisca
  if (p.fr[0].titulo) { const ys = p.fr.map(f => (f.foco.find(q => q.k === f.prot) || {}).yTopo).filter(v => v !== undefined); const d = (Math.max(...ys) - Math.min(...ys)) / 2;
    console.log(`   título: ${p.fr[0].prot} se desloca ${(d * 100).toFixed(0)}% da altura`); if (d < 0.2) ruins.push(`TÍTULO com deslocamento ${(d * 100).toFixed(0)}% < 20% da altura`); }
  for (let i = 1; i < p.fr.length; i++) if (p.fr[i].elenco !== undefined && p.fr[i].elenco !== p.fr[i - 1].elenco) ruins.push(`${p.fr[i].t.toFixed(2)} elenco pulou [${p.fr[i - 1].elenco}] → [${p.fr[i].elenco}]`);
  for (let i = 0; i < p.fr.length; i++) if (p.fr[i].brilho !== undefined) for (let j = i + 1; j < p.fr.length && p.fr[j].t - p.fr[i].t <= 0.5 + 1e-6; j++)
    if (Math.abs(p.fr[j].brilho - p.fr[i].brilho) > 30) { ruins.push(`${p.fr[i].t.toFixed(2)}–${p.fr[j].t.toFixed(2)} brilho ${p.fr[i].brilho.toFixed(0)}→${p.fr[j].brilho.toFixed(0)} (> 30 em 0,5 s)`); break; }
  // [052] olhar para o alto que precisa se ler: cima ≥ 1
  for (const f of p.fr) for (const [k, c] of Object.entries(f.cima || {})) if (c >= 0 && c < 1) ruins.push(`${f.t.toFixed(2)} ${k} olhar para cima fraco (cima ${c.toFixed(2)})`);
  // [053] passo ativo parado: |Δx/Δt| < 0,5 m/s entre quadros seguidos do mesmo plano = ERRO
  for (let i = 1; i < p.fr.length; i++) { const A = p.fr[i - 1], Bf = p.fr[i]; if (!A.passos || !Bf.passos) continue;
    for (const q of Bf.passos) { const o = A.passos.find(r => r.k === q.k); if (!o) continue; const v = Math.hypot(q.x - o.x, q.z - o.z) / step; if (v < 0.5) ruins.push(`${Bf.t.toFixed(2)} ${q.k} passo parado (${v.toFixed(2)} m/s)`); } }
  // [053] cartão dentro da caixa de um objeto = ERRO
  for (const f of p.fr) for (const c of (f.caixas || [])) ruins.push(`${f.t.toFixed(2)} ${c}`);
  // [053 revisão] mãos do gesto escondidas atrás de uma caixa; partícula no rosto de um nomeado = ERRO
  for (const f of p.fr) for (const c of [...(f.ocultas || []), ...(f.particulas || [])]) ruins.push(`${f.t.toFixed(2)} ${c}`);
  // [053] rosto do foco clareando mais de 25% por efeito de luz = ERRO
  for (const f of p.fr) for (const q of f.foco) if (q.clareia > 0.25) ruins.push(`${f.t.toFixed(2)} ${q.k} rosto clareia ${(q.clareia * 100).toFixed(0)}%`);
  for (const f of p.fr) if (f.alt) for (const q of f.foco) if (!q.invisivel && q.alt < f.alt) ruins.push(`${f.t.toFixed(2)} ${q.k} pequeno ${(q.alt * 100).toFixed(0)}% < ${(f.alt * 100).toFixed(0)}%`);
  // [068 · regra 38] PARTIDA (r.partida = {k: x na tela}): quem parte se desloca ≥ 1/3 da largura (0,667 em NDC) dentro do plano, com a câmera FIXA (r.camKey)
  { const ks = new Set(p.fr.flatMap(f => Object.keys(f.partida || {})));
    for (const k of ks) { const xs = p.fr.filter(f => f.partida && k in f.partida).map(f => f.partida[k]), d = Math.abs(xs[xs.length - 1] - xs[0]);
      if (d < 0.667) ruins.push(`PARTIDA de ${k}: ${(d / 2 * 100).toFixed(0)}% da largura (< 33%)`); }
    if (ks.size && new Set(p.fr.map(f => f.camKey)).size > 1) ruins.push('PARTIDA com a câmera andando'); }
  const ini = p.fr[0], fim = p.fr[p.fr.length - 1];
  const fmt = f => f.foco.map(q => q.invisivel ? `${q.k}:inv` : `${q.k}[${q.xmin.toFixed(2)},${q.xmax.toFixed(2)}] alt ${(q.alt * 100).toFixed(0)}%`).join(' ');
  if (dur < 0.8) ruins.push('PLANO CURTO');
  console.log(`${p.cena.padEnd(18)} ${p.a.toFixed(2)}–${(p.b + step).toFixed(2)} (${dur.toFixed(2)} s)${dur < 0.8 ? '  ← PLANO CURTO' : ''}${p.fr[0].alt ? `  [altura mín. ${(p.fr[0].alt * 100).toFixed(0)}%]` : ''}`);
  console.log(`   1º: ${fmt(ini)}`); console.log(`   últ: ${fmt(fim)}`);
  if (ruins.length) { erros += ruins.length; console.log('   ✗ ' + (opt.tudo ? ruins : ruins.slice(0, 6)).join(' | ') + (!opt.tudo && ruins.length > 6 ? ` … (+${ruins.length - 6})` : '')); }
}
// [048] cartão dentro da caixa de um objeto (r.dentro, se a história informar) e passo sem deslocamento (r.andando = {k: x}; |Δx/Δt| < 0,5 m/s = ERRO)
{ const dentro = {}, lento = {};
  for (const f of frames) for (const d of (f.dentro || [])) (dentro[`${f.cena} ${d}`] ||= []).push(f.t);
  for (let i = 1; i < frames.length; i++) { const A = frames[i - 1].andando, B = frames[i].andando; if (!A || !B) continue;
    for (const k of Object.keys(B)) if (k in A && Math.abs(B[k] - A[k]) / step < 0.5 && frames[i].cena === frames[i - 1].cena) (lento[`${frames[i].cena} ${k}`] ||= []).push(frames[i].t); }
  for (const [k, ts] of Object.entries(dentro)) { erros += ts.length; console.log(`✗ DENTRO DE OBJETO: ${k} (${ts.length} quadros, ${ts[0].toFixed(2)}–${ts[ts.length - 1].toFixed(2)})`); }
  for (const [k, ts] of Object.entries(lento)) { erros += ts.length; console.log(`✗ ANDA NO LUGAR (<0,5 m/s): ${k} (${ts.length} quadros, ${ts[0].toFixed(2)}–${ts[ts.length - 1].toFixed(2)})`); }
  if (frames.some(f => f.dentro)) console.log(Object.keys(dentro).length ? '' : 'objetos: nenhum cartão dentro de objeto');
  if (frames.some(f => f.andando)) console.log(Object.keys(lento).length ? '' : 'passos: todos com deslocamento ≥0,5 m/s');
}
// [051 revisão] objeto-chave do momento-título (r.objChave = { nome, alt }, se a história informar): altura na tela < 10% = ERRO
{ const peq = {}; for (const f of frames) if (f.objChave && f.objChave.alt < 0.10) (peq[`${f.cena} ${f.objChave.nome}`] ||= []).push(f.t);
  for (const [k, ts] of Object.entries(peq)) { erros += ts.length; console.log(`✗ OBJETO-CHAVE PEQUENO (<10% da altura): ${k} (${ts.length} quadros, ${ts[0].toFixed(2)}–${ts[ts.length - 1].toFixed(2)})`); }
  if (frames.some(f => f.objChave)) { const m = {}; for (const f of frames) if (f.objChave) { const k = `${f.cena} ${f.objChave.nome}`; m[k] = Math.min(m[k] ?? 9, f.objChave.alt); }
    console.log('objeto-chave (menor altura por plano): ' + Object.entries(m).map(([k, v]) => `${k} ${(v * 100).toFixed(0)}%`).join(' | ')); } }
// olhos fechados contínuos > 2 s fora de oração/sono (por personagem, atravessando cortes)
const corrida = {}; const avisos = [];
for (const f of frames) { const fech = new Set(f.ora ? [] : f.fechados);
  for (const k of Object.keys(corrida)) if (!fech.has(k)) { if (corrida[k].n * step > 2) avisos.push(`${k} de olhos fechados ${corrida[k].a.toFixed(2)}–${f.t.toFixed(2)} (${(corrida[k].n * step).toFixed(1)} s)`); delete corrida[k]; }
  for (const k of fech) corrida[k] = corrida[k] ? { ...corrida[k], n: corrida[k].n + 1 } : { a: f.t, n: 1 }; }
for (const k of Object.keys(corrida)) if (corrida[k].n * step > 2) avisos.push(`${k} de olhos fechados desde ${corrida[k].a.toFixed(2)} até o fim`);
if (avisos.length) { erros += avisos.length; console.log('OLHOS FECHADOS > 2 s: ' + avisos.join(' | ')); } else console.log('olhos fechados: nenhum trecho > 2 s fora de oração');
console.log(erros ? `TOTAL de quadros com problema: ${erros}` : 'OK: nenhum nomeado cortado ou bloqueado; planos conferidos');
process.exitCode = erros ? 1 : 0;

// tools/folha.mjs — folhas de quadros da cena, sem renderizar o vídeo: cada quadro sai de window.render(t) e vai,
// reduzido e com o tempo e o plano escritos embaixo, para uma grade numa imagem JPG.
//   node tools/folha.mjs <cena> --cada 1 --saida folha-1s.jpg          um quadro a cada 1 s (no meio de cada segundo)
//   node tools/folha.mjs <cena> --n 12 --saida teste.jpg               12 quadros espalhados pelo vídeo (a folha de teste)
//   node tools/folha.mjs <cena> --tira 4.2 --fps 15 --q 8 --saida t.jpg  8 quadros seguidos a 15 fps a partir de 4,2 s
//   node tools/folha.mjs <cena> --tempos 1,2.5,7 --saida f.jpg          nesses tempos
//   opções: --largura 180 (cada quadro), --colunas 6, --planos (imprime a lista de planos: início, fim, nome)
import fs from 'fs';
import path from 'path';
import { lemoDir, pastaDaCena, garanteLinks } from './comum.mjs';

const args = process.argv.slice(2), opt = {}, pos = [];
for (let i = 0; i < args.length; i++) { const a = args[i]; if (a === '--planos') opt.planos = true; else if (a.startsWith('--')) opt[a.slice(2)] = args[++i]; else pos.push(a); }
const dir = pastaDaCena(pos[0]);
garanteLinks(dir);
const { openDemo, closeServer } = await import(path.join(lemoDir(), 'core/render/page.mjs'));
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true });
try {
  const DUR = await page.evaluate(() => window.DUR);
  if (opt.planos) {   // a lista de planos (para escolher as tiras): percorre a 10 quadros por segundo
    const ps = [];
    for (let t = 0; t < DUR; t += 0.1) { const c = await page.evaluate(t => { window.render(t); return window._S ? window._S.cena : ''; }, t); const u = ps[ps.length - 1];
      if (!u || u.cena !== c) ps.push({ cena: c, a: +t.toFixed(2), b: +t.toFixed(2) }); else u.b = +t.toFixed(2); }
    console.log(JSON.stringify({ DUR, planos: ps }));
  } else {
    let ts;
    if (opt.tempos) ts = opt.tempos.split(',').map(Number).filter(Number.isFinite);
    else if (opt.tira !== undefined) { const a = +opt.tira, fps = +(opt.fps || 15), q = +(opt.q || 8); ts = Array.from({ length: q }, (_, i) => a + i / fps); }
    else if (opt.n) { const n = +opt.n; ts = Array.from({ length: n }, (_, i) => DUR * (i + 0.5) / n); }
    else { const c = +(opt.cada || 1); ts = []; for (let t = c / 2; t < DUR; t += c) ts.push(t); }
    ts = ts.filter(t => t >= 0 && t < DUR).slice(0, 120);
    if (!ts.length) throw new Error('nenhum tempo dentro do vídeo');
    const larg = +(opt.largura || 180), col = Math.min(+(opt.colunas || 6), ts.length), saida = path.resolve(opt.saida || 'folha.jpg');
    const url = await page.evaluate(async ({ ts, larg, col }) => {
      const gl = document.getElementById('gl'), alt = Math.round(larg * gl.height / gl.width), rot = 26, lin = Math.ceil(ts.length / col);
      const F = document.createElement('canvas'); F.width = col * larg; F.height = lin * (alt + rot); const g = F.getContext('2d');
      g.fillStyle = '#1b1620'; g.fillRect(0, 0, F.width, F.height); g.font = '15px sans-serif'; g.textBaseline = 'middle';
      ts.forEach((t, i) => { window.render(t); const x = (i % col) * larg, y = Math.floor(i / col) * (alt + rot);
        g.drawImage(gl, x, y, larg, alt); g.fillStyle = '#f2e6c8'; g.fillText(`${t.toFixed(2)} s ${(window._S && window._S.cena) || ''}`.slice(0, 30), x + 4, y + alt + rot / 2); });
      return F.toDataURL('image/jpeg', 0.85);
    }, { ts, larg, col });
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    fs.writeFileSync(saida, Buffer.from(url.split(',')[1], 'base64'));
    console.log(`folha: ${saida} (${ts.length} quadros: ${ts.map(t => t.toFixed(2)).join(', ')})`);
  }
} finally { await browser.close(); closeServer(); }

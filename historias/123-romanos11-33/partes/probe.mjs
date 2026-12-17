// node probe.mjs <dir> <teste> <t> <expr opcional>  → imprime campos do AUDIT(t)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]);
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: true, q: 'teste=' + (process.argv[3] || 'nada') });
for (const t of process.argv[4].split(',').map(Number)) { const r = await page.evaluate(t => window.AUDIT(t), t);
  console.log(t, JSON.stringify({ fc: r.feixeContraste, rc: r.raioContraste, cx: (r.caixas || []).slice(0, 3) })); }
await browser.close(); closeServer();

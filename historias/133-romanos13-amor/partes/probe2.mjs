// node probe2.mjs <dir> <teste> <t> <expr>  → render(t) com ?teste= e avalia expr (window.__ev, só no modo teste)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const { browser, page } = await openDemo(path.resolve(process.argv[2]), { w: 1080, h: 1920, warnings: true, q: 'teste=' + process.argv[3] });
for (const t of process.argv[4].split(',').map(Number)) { await page.evaluate(t => window.AUDIT(t), t); console.log(t, await page.evaluate(e => JSON.stringify(window.__ev(e)), process.argv[5])); }
await browser.close(); closeServer();

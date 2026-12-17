// node dbg.mjs <dir> t1,t2 "<expr>"  — avalia a expressão (window._ev) depois de render(t)
import path from 'path';
const L = process.env.HOME + '/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/page.mjs';
const { openDemo, closeServer } = await import(L);
const dir = path.resolve(process.argv[2]); const ts = process.argv[3].split(',').map(Number); const expr = process.argv[4];
const { browser, page } = await openDemo(dir, { w: 1080, h: 1920, warnings: false, q: '' });
for (const t of ts) { const r = await page.evaluate(([t, e]) => { window.render(t); return window._ev(e); }, [t, expr]); console.log(t, JSON.stringify(r)); }
await browser.close(); closeServer();

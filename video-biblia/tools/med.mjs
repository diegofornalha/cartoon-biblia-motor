// tools/med.mjs — mede um MP4 já renderizado: brilho médio por quadro (regra 15: ≤ 215 e variação ≤ 30 em 0,5 s) e CÉU CINZA (regras 23/54),
//   medindo o céu SÓ nos pixels de céu (regra 172: a média da linha inteira mistura céu azul com parede laranja e dá um "cinza" falso).
//   node tools/med.mjs video.mp4 [--em 0.5,3,8]      (--em: imprime a cor do céu por faixa nesses tempos)
// Pixel de céu = alcançado a partir da borda de cima andando só por pixels lisos (vizinho com diferença pequena de cor), sem o traço escuro de tinta.
import { execFileSync } from 'child_process';
import fs from 'fs';
import { pathToFileURL } from 'url';

export const W = 270, H = 480, FPS = 30;   // 1/4 da resolução: o traço de tinta entre o céu e o telhado ainda é uma borda nítida (em 1/10 ele borra e a máscara vaza)
export const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

// máscara do céu de UM quadro (rgb: Uint8Array w·h·3): 1 = céu
export function mascaraCeu(rgb, w = W, h = H, { passo = 8, tinta = 45 } = {}) {
  const m = new Uint8Array(w * h), fila = [];
  const ok = i => lum(rgb[3 * i], rgb[3 * i + 1], rgb[3 * i + 2]) > tinta;
  for (let x = 0; x < w; x++) if (ok(x)) { m[x] = 1; fila.push(x); }
  while (fila.length) {
    const i = fila.pop(), x = i % w, y = (i - x) / w;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      const j = ny * w + nx; if (m[j] || !ok(j)) continue;
      let d = 0; for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(rgb[3 * i + c] - rgb[3 * j + c]));
      if (d <= passo) { m[j] = 1; fila.push(j); }
    }
  }
  return m;
}

// faixas de 5% da altura: cor média SÓ dos pixels de céu (null quando a faixa tem < 10% de céu) e se o céu é cinza (max−min < 25 com lum < 230)
export function faixasCeu(rgb, m, w = W, h = H) {
  const out = [];
  for (let b = 0; b < 20; b++) {
    let r = 0, g = 0, bb = 0, n = 0, tot = 0, cinzas = 0;
    for (let y = Math.floor(b * h / 20); y < Math.floor((b + 1) * h / 20); y++) for (let x = 0; x < w; x++) { tot++; const i = y * w + x; if (!m[i]) continue;
      const R = rgb[3 * i], G = rgb[3 * i + 1], B = rgb[3 * i + 2]; r += R; g += G; bb += B; n++;
      if (Math.max(R, G, B) - Math.min(R, G, B) < 25 && lum(R, G, B) < 230) cinzas++; }
    if (n < 0.1 * tot) { out.push(null); continue; }
    // cinza = a MAIORIA dos pixels de céu é cinza, cada um por si (na borda da máscara, céu azul + telhado marrom dá uma média cinza falsa)
    r /= n; g /= n; bb /= n; const l = lum(r, g, bb), mm = Math.max(r, g, bb) - Math.min(r, g, bb);
    out.push({ faixa: b * 5, rgb: [r, g, bb].map(Math.round), lum: Math.round(l), spread: Math.round(mm), ceu: n / tot, cinzas: cinzas / n, cinza: cinzas / n >= 0.5 });
  }
  return out;
}

// brilho médio de cada quadro e o pior salto numa janela de 0,5 s
export function brilho(rgbs) { return rgbs.map(f => { let s = 0; const n = f.length / 3; for (let i = 0; i < n; i++) s += lum(f[3 * i], f[3 * i + 1], f[3 * i + 2]); return s / n; }); }
export function saltos(L, jan = 15) { const out = []; for (let i = 0; i < L.length; i++) { const s = L.slice(i, i + jan); out.push([Math.max(...s) - Math.min(...s), i / FPS]); } return out.sort((a, b) => b[0] - a[0]); }

function quadros(video) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', video, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e10 });
  const fs = W * H * 3, out = []; for (let o = 0; o + fs <= raw.length; o += fs) out.push(raw.subarray(o, o + fs)); return out;
}

// rodando como programa (também pelo link tools/ da raiz: compara o caminho real)
const principal = (() => { try { return import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href; } catch { return false; } })();
if (principal) {
  const args = process.argv.slice(2), V = args.find(a => !a.startsWith('--')), iEm = args.indexOf('--em');
  if (!V) { console.error('uso: node tools/med.mjs video.mp4 [--em 0.5,3,8]'); process.exit(2); }
  const F = quadros(V), L = brilho(F);
  console.log('quadros', F.length, 'brilho máx', Math.max(...L).toFixed(1), 'em', (L.indexOf(Math.max(...L)) / FPS).toFixed(2), 's');
  console.log('maiores variações em 0,5 s:', saltos(L).slice(0, 10).map(([d, t]) => d.toFixed(1) + '@' + t.toFixed(2)).join(' '));
  for (let s = 0; s < F.length / FPS; s += 2) console.log(String(s).padStart(3), L.slice(s * FPS, (s + 2) * FPS).filter((_, i) => i % 6 === 0).map(v => v.toFixed(0)).join(' '));
  let erros = 0; const cinza = {};
  F.forEach((f, i) => { for (const q of faixasCeu(f, mascaraCeu(f))) if (q && q.cinza) (cinza[q.faixa] ||= []).push(i / FPS); });
  for (const [k, ts] of Object.entries(cinza)) { erros += ts.length; console.log(`✗ céu cinza na faixa ${k}% em ${ts.length} quadros (${ts[0].toFixed(2)} … ${ts[ts.length - 1].toFixed(2)} s)`); }
  const altos = L.filter(v => v > 215).length; if (altos) { erros += altos; console.log(`✗ brilho médio > 215 em ${altos} quadros`); }
  const sal = saltos(L).filter(([d]) => d > 30); if (sal.length) { erros += sal.length; console.log(`✗ brilho varia > 30 em 0,5 s a partir de ${sal.map(([, t]) => t.toFixed(2)).slice(0, 8).join(', ')} s`); }
  if (iEm >= 0) for (const t of args[iEm + 1].split(',').map(Number)) { const f = F[Math.round(t * FPS)]; if (!f) continue;
    console.log(t, faixasCeu(f, mascaraCeu(f)).slice(0, 10).map(q => q ? `${q.rgb.join(',')}(${Math.round(q.ceu * 100)}%)` : '—').join(' | ')); }
  console.log(erros ? `TOTAL: ${erros} problemas` : 'OK: brilho e céu dentro das regras 15/23');
  process.exitCode = erros ? 1 : 0;
}

// lib/math.js — números puros (sem three.js): curvas de tempo, sorteio fixo por semente, piscada e fala.
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ease = (t, a, b) => sm((t - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
export const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
export const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave na palavra (≥0,5 s: nunca pisca)
export const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);
export const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
export const lin = (t, a, d = 0.5) => clamp((t - a) / d);

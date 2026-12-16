(() => { const o = {}; for (const k of ['jesus', 'pedro', 'd3', 'd4']) { const c = cards[k]; if (!c || !c.m.visible) continue; const xs = [], ys = [];
  for (const u of [60, 540]) for (const v of [130, 960]) { const P = poseCartao(k, u, v), q = proj(P.x, P.y, P.z); xs.push(q[0]); ys.push(q[1]); }
  const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = c.m.position, qf = proj(F.x, F.y, F.z);
  o[k] = [Math.min(...xs).toFixed(2), Math.max(...xs).toFixed(2), ((qt[1] - qf[1]) / 2).toFixed(3)]; } return o; })()

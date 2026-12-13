// lib/props.js — adereços desenhados: cartões virados para a câmera, no traço e na paleta dos personagens (contorno ameixa).
import { aoReiniciar } from './estado.js';
import { THREE, scene, cam, tex, canvas, V3, INK } from './stage.js';
// ═════════ [081] ADEREÇOS DESENHADOS: cartões virados para a câmera, no traço e na paleta dos personagens (contorno ameixa) ═════════
export const ADERECOS = [];   // todos os adereços (escondidos no começo de cada quadro)
export const PXM = 0.0016;   // metros por pixel dos adereços
export const _ell = (g, x, y, rx, ry, cor, w = 7, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); } };
export function mkAdereco(wpx, hpx, desenha, pxm = PXM) { const cv = canvas(wpx, hpx), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx * pxm, hpx * pxm), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.visible = false; m.renderOrder = 2; scene.add(m); const A = { m, g, t, key: null, desenha, wpx, hpx, pxm }; ADERECOS.push(A); return A; }
export function poeAdereco(A, P, luzc, estado = '', rot = 0) { if (A.key !== estado) { A.g.clearRect(0, 0, A.wpx, A.hpx); A.desenha(A.g, estado); A.t.needsUpdate = true; A.key = estado; }
  A.m.visible = true; A.m.position.copy(P); A.m.quaternion.copy(cam.quaternion); if (rot) A.m.rotateZ(rot); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); return A; }
// ponto do adereço (em pixels do desenho) no mundo
export const ptAdereco = (A, px, py) => A.m.localToWorld(V3((px - A.wpx / 2) * A.pxm, (A.hpx / 2 - py) * A.pxm, 0));
// [081] coloca o adereço de modo que o pixel (px, py) do desenho caia no ponto Wp do mundo
export function ancora(A, px, py, Wp, luzc, estado = '') { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const C = Wp.clone().addScaledVector(R0, -(px - A.wpx / 2) * A.pxm).addScaledVector(U0, -(A.hpx / 2 - py) * A.pxm); return poeAdereco(A, C, luzc, estado); }
aoReiniciar(() => { for (const A of ADERECOS) A.m.visible = false; });

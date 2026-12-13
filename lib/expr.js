// lib/expr.js — expressões: piscada (fora das palavras-chave e do começo do plano), troca de expressão numa piscada e fala com os mesmos olhos (regra 11).
import { S } from './estado.js';
import { blinkAt } from './math.js';
// [073 · regras 66/122] nunca pisca perto de uma palavra-chave ([início − 0,3 s, fim + 0,3 s], de timeline.chaves) nem nos primeiros 0,2 s de um plano
export const B = (t, s) => blinkAt(t, s) && !pertoChave(t) && !inicioPlano(t);
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
export const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 && !pertoChave(t) && !inicioPlano(t) });   // [077 revisão · ponto 10] a piscada da troca passa pelo mesmo filtro das palavras-chave
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
export const OLHOS_FALA = { falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
export const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) S.falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
export const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
export const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
export const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
export const DOR = ['choque', 'medo', 'angustia', 'chora', 'falaChoque', 'falaMedo', 'falaAngustia', 'falaChora', 'grita', 'sad', 'falaTriste', 'panico'];
export const soluco = (t, a, b, ph = 0) => (t >= a && t < b && Math.sin((t + ph) * 16.3) > -0.2) ? 'falaTriste' : 'sad';
// S.chaves = [[a, b], …]: as janelas das palavras-chave (timeline.js monta a partir do JSON de tempos: início − 0,3 até fim + 0,3)
export const pertoChave = t => S.chaves.some(([a, b]) => t >= a && t <= b);
// os primeiros 0,2 s do plano (S.plano, preenchido por planos() de timeline.js): ninguém pisca logo depois do corte
export const inicioPlano = t => !!S.plano && t >= S.plano.a && t < S.plano.a + 0.2;

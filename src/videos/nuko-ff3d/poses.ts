/** Poses em 3D. Origem no chão, entre os pés; o boneco olha para +z, a mão direita dele fica em -x. Altura total perto de 4,1. */
import type {Acao} from '../nuko-ff/cria';
import type {Acao3} from './contrato';
export type P3 = [number, number, number];
export type Pose3 = {mD: P3; mE: P3; pD: P3; pE: P3; quadril?: P3; /** tronco: frente, vira, lado (rad) */ tronco?: P3; cabeca?: P3; /** gira o corpo inteiro para trás/frente e de lado */ tomba?: P3; /** direção da arma: sobe, vira */ arma?: [number, number]};
const S = Math.sin, C = Math.cos, A = Math.abs;
export const pose3 = (n: Acao | Acao3, t: number, seed = 1): Pose3 => {
  const r = S((t + seed * 13) / 7.5), a = t * 0.62 + seed;
  const base: Pose3 = {mD: [-0.98, 1.16 + r * 0.035, 0.2], mE: [0.98, 1.16 + r * 0.035, 0.2], pD: [-0.36, 0, 0], pE: [0.36, 0, 0.05], quadril: [r * 0.03, r * 0.035, 0], tronco: [0, S((t + seed * 5) / 19) * 0.05, r * 0.024], cabeca: [r * 0.03, S((t + seed * 5) / 23) * 0.08, -r * 0.05]};
  switch (n as string) {
    case 'corre': { const s = S(a), c = C(a); return {mD: [-0.62, 1.6 + 0.24 * A(s), 0.75 * s], mE: [0.62, 1.6 + 0.24 * A(s), -0.75 * s], pD: [-0.22, Math.max(0, c) * 0.55, -0.78 * s], pE: [0.22, Math.max(0, -c) * 0.55, 0.78 * s], quadril: [0, 0.13 * A(c) - 0.08, 0], tronco: [0.24, s * 0.22, 0], cabeca: [-0.12, -s * 0.14, 0]}; }
    case 'anda': { const b = t * 0.3 + seed, s = S(b), c = C(b); return {mD: [-0.74, 1.3, 0.42 * s], mE: [0.74, 1.3, -0.42 * s], pD: [-0.24, Math.max(0, c) * 0.24, -0.46 * s], pE: [0.24, Math.max(0, -c) * 0.24, 0.46 * s], quadril: [s * 0.05, 0.05 * A(c) - 0.03, 0], tronco: [0.04, s * 0.12, -s * 0.05], cabeca: [0, -s * 0.08, s * 0.05]}; }
    case 'mira': return {...base, mD: [-0.32, 1.92 + r * 0.02, 0.72], mE: [0.2, 1.9 + r * 0.02, 1.16], pD: [-0.42, 0, -0.3], pE: [0.34, 0, 0.34], quadril: [0, -0.09 + r * 0.015, 0], tronco: [0.09, -0.24, 0], cabeca: [0.03, 0.2, 0.05], arma: [0, 0]};
    case 'agacha': return {mD: [-0.32, 1.42 + r * 0.02, 0.8], mE: [0.2, 1.4 + r * 0.02, 1.2], pD: [-0.46, 0, -0.5], pE: [0.42, 0, 0.46], quadril: [0, -0.56, -0.05], tronco: [0.2, -0.22, 0], cabeca: [-0.12, 0.2, 0.04], arma: [0, 0]};
    case 'cata': return {mD: [-0.5, 0.14, 0.95], mE: [0.62, 0.2, 0.9], pD: [-0.42, 0, -0.12], pE: [0.42, 0, 0.1], quadril: [0, -0.62, -0.42], tronco: [1.0, 0, 0], cabeca: [-0.86 + r * 0.03, 0, 0]};
    case 'deita': return {mD: [-0.4, 3.0, 0.5], mE: [0.3, 3.2, 0.5], pD: [-0.3, 0, 0], pE: [0.3, 0, 0], tomba: [1.45, 0, 0], cabeca: [-0.8, 0, 0], arma: [0, 0]};
    case 'caido': return {mD: [-1.05, 0.3, 0.2], mE: [0.95, 0.34, 0.35], pD: [-0.5, 0.05, 1.15], pE: [0.52, 0.05, 1.05], quadril: [0, -0.98, -0.1], tronco: [0.28, 0, 0.05], cabeca: [0.3 + r * 0.05, 0, 0.12]};
    case 'morto': return {mD: [-1.2, 2.5, -0.1], mE: [1.15, 2.7, -0.1], pD: [-0.5, 0.1, 0.1], pE: [0.55, 0.05, 0.25], cabeca: [0, 0.35, 0.1], tomba: [-1.5, 0, 0]};
    case 'acena': return {...base, mE: [1.2 + 0.16 * S(t / 2.6), 2.85, 0.45], tronco: [0, 0, -0.07], cabeca: [0, 0, 0.09 + r * 0.03]};
    case 'estende': return {...base, mE: [0.3, 1.95 + r * 0.03, 1.3], tronco: [0.1, -0.2, 0], cabeca: [0, 0.12, 0]};
    case 'aponta': return {...base, mE: [0.75, 2.15 + r * 0.02, 1.25], tronco: [0.05, -0.16, 0]};
    case 'celular': return {...base, mD: [-0.16, 1.72 + r * 0.02, 0.86], mE: [0.2, 1.7 + r * 0.02, 0.84], tronco: [0.05, 0, r * 0.02], cabeca: [0.2, 0, r * 0.03]};
    case 'sacode': { const s = S(t * 1.5); return {...base, mD: [-0.16 + s * 0.2, 1.9 + A(s) * 0.2, 0.9], mE: [0.22 + s * 0.2, 1.88 + A(s) * 0.2, 0.88], quadril: [0, A(s) * 0.05, 0], tronco: [0.06, s * 0.1, 0], cabeca: [0.08, s * 0.1, s * 0.05]}; }
    case 'cabeca': return {...base, mD: [-1.12, 2.82 + r * 0.03, 0.5], mE: [1.12, 2.82 + r * 0.03, 0.5], tronco: [-0.08, S(t / 5) * 0.1, 0], cabeca: [-0.06, S(t / 3) * 0.09, 0]};
    case 'cruza': return {...base, mD: [0.4, 1.76, 0.56], mE: [-0.42, 1.9, 0.72], tronco: [-0.06, 0, 0], cabeca: [-0.06, 0, 0.06]};
    case 'cintura': return {...base, mD: [-0.62, 1.42, 0.22], mE: [0.62, 1.42, 0.22], tronco: [-0.05, 0, 0]};
    case 'tranca': return {...base, mD: [-0.34, 1.5, 0.66], mE: [0.28, 1.62, 0.78], arma: [0.9, 0.4]};
    case 'voo': return {mD: [-1.15, 2.7 + r * 0.1, 0.1], mE: [1.15, 2.7 - r * 0.1, 0.1], pD: [-0.62, 0.1, 0.3], pE: [0.62, 0.2, -0.1], cabeca: [r * 0.05, 0, 0]};
    case 'pula': return {mD: [-0.34, 2.05, 0.75], mE: [0.22, 2.0, 1.15], pD: [-0.36, 0.62, -0.25], pE: [0.34, 0.34, 0.42], tronco: [0.22, -0.2, 0], cabeca: [0, 0.18, 0], arma: [-0.06, 0]};
    case 'festa': { const j = A(S((t + seed * 9) / 5)); return {mD: [-1.2, 2.85 + j * 0.3, 0.4], mE: [1.2, 2.8 + j * 0.3, 0.4], pD: [-0.3, j * 0.3, 0], pE: [0.3, j * 0.3, 0], quadril: [0, j * 0.3, 0], tronco: [-0.06, 0, S((t + seed * 9) / 5) * 0.06], cabeca: [-0.1, 0, r * 0.05]}; }
    case 'senta': return {...base, mD: [-0.5, 1.1, 0.75], mE: [0.5, 1.1, 0.75], pD: [-0.34, 0, 0.95], pE: [0.34, 0, 0.9], quadril: [0, -0.45, 0], tronco: [0.1, 0, 0], arma: [0, 0]};
    case 'segura': return {...base, mD: [-0.34, 1.62 + r * 0.02, 0.8], mE: [0.34, 1.62 + r * 0.02, 0.8], tronco: [-0.03, 0, r * 0.02], arma: [0, 0]};
    case 'come': { const c = Math.max(0, S(t / 7)), k = c * c * (3 - 2 * c); return {...base, mD: [-0.28, 1.5, 0.74], mE: [0.3 - 0.2 * k, 1.75 + 0.62 * k, 0.8 + 0.2 * k], tronco: [0.03, 0, 0], cabeca: [0.05 + 0.06 * k, 0, 0.04 * S(t / 9)], arma: [0, 0]}; }
    case 'varre': { const s = S(t / 6); return {...base, mD: [-0.2 + s * 0.42, 1.55, 0.72], mE: [0.05 + s * 0.3, 2.05, 0.66], tronco: [0.16, s * 0.24, 0], cabeca: [0.05, -s * 0.16, 0], arma: [-0.16, s * 0.5]}; }
    case 'mostra': return {...base, mD: [-0.42, 2.2 + r * 0.03, 1.24], mE: [0.72, 1.4, 0.3], tronco: [0.06, 0.2, 0], cabeca: [0, 0, 0.08], arma: [0, Math.PI]};
    case 'comemora': { const j = A(S((t + seed * 5) / 6)); return {mD: [-0.62, 1.7, 0.6], mE: [1.14, 3.0, 0.5], pD: [-0.3, j * 0.62, -0.12], pE: [0.32, j * 0.5, 0.2], quadril: [0, j * 0.55, 0], tronco: [-0.08, 0.16, 0], cabeca: [-0.16, 0, 0.08]}; }
    case 'dorme': return {mD: [-0.36, 1.5, 0.62], mE: [0.34, 1.6 + r * 0.05, 0.64], pD: [-0.26, 0, 0], pE: [0.26, 0, 0], tomba: [-1.5, 0, 0], cabeca: [0.1, 0, 0.16]};
    case 'liga': return {...base, mD: [-0.95, 2.35 + r * 0.02, 0.42], mE: [0.62 + 0.1 * r, 1.9, 0.8], tronco: [0, 0, 0.04], cabeca: [0, 0, -0.14], arma: [-0.2, 1.3]};
    case 'chora': { const s = S(t * 0.9) * 0.04; return {...base, mD: [-0.4, 2.42 + s, 0.98], mE: [0.4, 2.42 - s, 0.98], quadril: [0, -0.08 + s, 0], tronco: [0.24, 0, 0], cabeca: [0.3 + s, 0, 0]}; }
    case 'ri': { const s = A(S(t * 0.42)); return {...base, mD: [-0.24, 1.5, 0.62], mE: [0.3, 1.45, 0.6], quadril: [0, -0.06 - s * 0.06, -0.08], tronco: [0.1 + s * 0.26, 0, 0], cabeca: [-0.42 + s * 0.2, 0, 0.06]}; }
    case 'assusta': return {mD: [-1.12, 2.35 + 0.05 * S(t * 2.2), 0.5], mE: [1.12, 2.35 - 0.05 * S(t * 2.2), 0.5], pD: [-0.48, 0, -0.3], pE: [0.44, 0, 0.12], quadril: [0, -0.02, -0.16], tronco: [-0.22, 0, 0], cabeca: [-0.06, 0, 0]};
    default: return base;
  }
};
const soma = (ps: (P3 | undefined)[], w: number[], d: P3 = [0, 0, 0]): P3 => [0, 1, 2].map((i) => ps.reduce((m, p, j) => m + (p ?? d)[i] * w[j], 0)) as P3;
/** Passagem com peso: entra na pose nova com um leve passar do ponto e assenta, em vez de deslizar. */
export const pose3Suave = (em: (t: number) => Acao | Acao3, t: number, seed = 1): Pose3 => {
  const n = 9, w = Array.from({length: n}, (_, i) => S(((i + 0.5) / n) * Math.PI) * (i < 5 ? 1 : 0.7)); w[0] += 1.1; w[n - 1] -= 0.35;
  const tot = w.reduce((a, b) => a + b, 0), q = w.map((x) => x / tot), ps = q.map((_, i) => pose3(em(t - i), t, seed));
  const m = (k: 'mD' | 'mE' | 'pD' | 'pE' | 'quadril' | 'tronco' | 'cabeca' | 'tomba') => soma(ps.map((p) => p[k]), q);
  const ar = soma(ps.map((p) => [...(p.arma ?? [0.5, 0.2]), 0] as P3), q);
  const pD = m('pD'), pE = m('pE'); pD[1] = Math.max(0, pD[1]); pE[1] = Math.max(0, pE[1]);
  return {mD: m('mD'), mE: m('mE'), pD, pE, quadril: m('quadril'), tronco: m('tronco'), cabeca: m('cabeca'), tomba: m('tomba'), arma: [ar[0], ar[1]]};
};

/** Personagem de recorte. Proporções medidas no estilo de referência: cabeça = 47% da altura, olhos grandes e juntos, corpo pequeno, membros finos. Elenco e roupas são nossos. */
import React from 'react';
import {Luz} from './mundo';

export const K = '#1d1826';
type Pt = [number, number];
export type Visual = {
  pele: string; cabelo?: string; corte?: 'espeto' | 'moicano' | 'curto' | 'coque' | 'cacho'; olho?: string;
  blusa: string; manga?: string; detalhe?: string; neon?: string; calca: string; faixaCalca?: string; sapato?: string; emblema?: 'raio' | 'nota' | 'caveira' | 'cifrao'; corrente?: boolean;
  chapeu?: 'bone' | 'boina' | 'palha' | 'gorro' | 'coelho' | 'capuz' | 'capacete' | 'dino' | 'bobo' | 'tras' | 'balde' | 'explorador'; corChapeu?: string;
  mascara?: 'dentes' | 'raposa' | 'bandana' | 'ninja' | 'palhaco' | 'sorriso'; corMascara?: string; oculos?: 'redondo' | 'esqui' | 'escuro'; mochila?: string;
  jaqueta?: string; listra?: string; tatuagem?: string; cinto?: string; lenco?: string; barba?: string; luva?: string; calcaF?: string; pe?: 'tenis' | 'chinelo' | 'descalco';
};
export type Pose = {mF: Pt; mT: Pt; pF: Pt; pT: Pt; dy?: number; dx?: number; inc?: number; cab?: number; arma?: number; gira?: number; cy?: number};
export type Rosto = 'normal' | 'feliz' | 'bravo' | 'susto' | 'triste' | 'convencido' | 'fala';
export type Acao = 'parado' | 'corre' | 'mira' | 'acena' | 'agacha' | 'deita' | 'caido' | 'estende' | 'festa' | 'tranca' | 'voo' | 'pula' | 'celular' | 'sacode';

export const pose = (n: Acao, t: number, seed = 1): Pose => {
  const r = Math.sin((t + seed * 13) / 7), a = t * 0.62 + seed;
  const base: Pose = {mF: [62, -112], mT: [-62, -112], pF: [24, 0], pT: [-24, 0], dy: r * 2.5, cab: r * 1.4};
  if (n === 'corre') return {mF: [92, -158], mT: [54, -150], pF: [Math.cos(a) * 58, -Math.max(0, Math.sin(a)) * 42], pT: [-Math.cos(a) * 58, -Math.max(0, -Math.sin(a)) * 42], dy: -Math.abs(Math.sin(a)) * 14 + 4, inc: 13, cab: -6, arma: -4};
  if (n === 'mira') return {...base, mF: [104, -184], mT: [66, -166], pF: [40, 0], pT: [-34, 0], inc: 5, dy: 8 + r * 2, cab: 2, arma: 0};
  if (n === 'agacha') return {mF: [96, -168], mT: [60, -152], pF: [50, 0], pT: [-46, 0], inc: 12, dy: 56, cab: -4, arma: 0};
  if (n === 'deita') return {mF: [96, -196], mT: [60, -176], pF: [16, 14], pT: [-20, 6], gira: 78, cab: -66, arma: -78, cy: -34};
  if (n === 'caido') return {mF: [74, -70], mT: [-72, -40], pF: [64, -4], pT: [-52, 0], dy: 62 + r * 2, inc: 6, cab: 8 + r * 2};
  if (n === 'acena') return {...base, mT: [-70, -136], mF: [116, -262 + Math.sin(t / 3) * 16], cab: 3 + r * 2};
  if (n === 'estende') return {...base, mF: [128, -178 + r * 3], inc: 6};
  if (n === 'celular') return {...base, mF: [44, -128 + r * 2], mT: [-14, -122 + r * 2], cab: 4 + r * 2.4, arma: 0, inc: 2 + r};
  if (n === 'sacode') { const s = Math.sin(t * 1.5); return {...base, mF: [48 + s * 16, -132 - Math.abs(s) * 14], mT: [-10 + s * 16, -126 - Math.abs(s) * 14], cab: s * 5, dy: -Math.abs(s) * 7, arma: s * 13}; }
  if (n === 'tranca') return {...base, mF: [72, -148], mT: [30, -150], arma: -58};
  if (n === 'voo') return {mF: [118, -226 + r * 9], mT: [-118, -226 - r * 9], pF: [66, -6 + r * 6], pT: [-66, -6 - r * 6], cab: r * 3};
  if (n === 'pula') return {mF: [102, -190], mT: [64, -172], pF: [54, -52], pT: [-30, -14], inc: 12, cab: -3, arma: 6};
  if (n === 'festa') {
    const j = Math.abs(Math.sin((t + seed * 9) / 5));
    return {...base, mF: [112, -262 - j * 26], mT: [-112, -258 - j * 26], dy: -j * 26, pF: [24, -j * 26], pT: [-24, -j * 26]};
  }
  return base;
};
const CH = ['dy', 'dx', 'inc', 'cab', 'arma', 'gira', 'cy'] as const, MB = ['mF', 'mT', 'pF', 'pT'] as const;
/** Passagem suave de uma ação para outra: média das poses dos últimos quadros. */
export const poseSuave = (em: (t: number) => Acao, t: number, seed = 1, n = 5): Pose => {
  const ps = Array.from({length: n}, (_, i) => pose(em(t - i), t - i, seed)), s = {} as Pose;
  MB.forEach((k) => { s[k] = [0, 1].map((e) => ps.reduce((m, p) => m + p[k][e], 0) / n) as Pt; });
  CH.forEach((k) => { s[k] = ps.reduce((m, p) => m + (p[k] ?? 0), 0) / n; });
  return s;
};
const junta = (a: Pt, b: Pt, L: number, lado: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), 2 * L - 1) || 1, h = Math.sqrt(L * L - (d * d) / 4);
  return [a[0] + dx / 2 - (dy / d) * h * lado, a[1] + dy / 2 + (dx / d) * h * lado];
};
const Membro: React.FC<{a: Pt; b: Pt; L: number; lado: number; w: number; c: string; faixa?: string}> = ({a, b, L, lado, w, c, faixa}) => {
  const d = `M ${a} L ${junta(a, b, L, lado)} L ${b}`, p = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <><path d={d} {...p} stroke={K} strokeWidth={w + 11} /><path d={d} {...p} stroke={c} strokeWidth={w} />{faixa && <path d={d} {...p} stroke={faixa} strokeWidth={7} />}</>;
};
const o = {stroke: K, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const CAB = 'M -94 -306 C -100 -386 -62 -410 0 -410 C 62 -410 100 -386 94 -306 C 92 -238 62 -208 0 -208 C -62 -208 -92 -238 -94 -306 Z';

/** Arma estilizada de jogo, desenho nosso. */
export type Item = 'ouro' | 'neon' | 'celular';
export const Arma: React.FC<{tipo?: Item; ang?: number}> = ({tipo = 'ouro', ang = 0}) => (
  <g transform={`rotate(${ang})`} {...o} strokeWidth={5}>
    {tipo === 'celular' ? (
      <g transform="translate(-34 4) scale(.86)"><rect x={-34} y={-62} width={68} height={122} rx={13} fill="#2b2f49" /><rect x={-26} y={-54} width={26} height={32} rx={8} fill="#12101c" strokeWidth={4} /><circle cx={-13} cy={-45} r={5} fill="#59d8ff" stroke="none" /><circle cx={-13} cy={-31} r={5} fill="#59d8ff" stroke="none" /><path d="M 22 -46 V 44" stroke="#5b6290" strokeWidth={6} /></g>
    ) : tipo === 'ouro' ? (
      <>
        <path d="M -58 -16 L -22 -20 L -22 6 L -58 12 Z" fill="#c98a12" /><path d="M -26 -26 L 62 -26 L 70 -18 L 70 2 L -26 6 Z" fill="#ffc42e" /><path d="M 70 -18 H 104 V -6 H 70 Z" fill="#8d5f0c" />
        <path d="M -8 4 L 12 4 L 6 34 L -14 34 Z" fill="#8d5f0c" /><path d="M 26 2 L 46 2 L 42 40 L 24 36 Z" fill="#ffc42e" /><path d="M -18 -18 H 56" stroke="#fff3b8" strokeWidth={6} />
      </>
    ) : (
      <>
        <path d="M -66 -8 L -18 -24 L -18 4 L -54 20 Z" fill="#6b4bd8" /><path d="M -22 -28 L 40 -30 L 86 -16 L 132 -14 L 132 -4 L 60 4 L -22 6 Z" fill="#efeaff" />
        <path d="M 40 -30 L 78 -50 L 86 -16 Z M 30 4 L 60 26 L 64 3 Z" fill="#b06bff" /><path d="M -8 4 L 12 4 L 4 32 L -14 32 Z" fill="#3a2f66" /><path d="M -14 -14 H 74" stroke="#c98bff" strokeWidth={7} />
      </>
    )}
  </g>
);

const Cabeca: React.FC<{v: Visual; rosto: Rosto; olha: Pt; f: number; seed: number; id: string}> = ({v, rosto, olha, f, seed, id}) => {
  const lad = 11, capuz = v.chapeu === 'capuz', pisca = (f + seed * 41) % (84 + ((seed * 17) % 40)) < 3, susto = rosto === 'susto';
  const by = -318 - (susto ? 12 : 0), bi = rosto === 'bravo' || rosto === 'convencido' ? 13 : rosto === 'triste' || susto ? -9 : 0;
  const tapaBoca = v.mascara && v.mascara !== 'palhaco';
  const olho = (s: number) => {
    const x = s * 35 + lad, y = -270, ix = x + olha[0] * 9 + 2, iy = y + olha[1] * 9 + 1;
    if (v.mascara === 'raposa') return <path key={s} d={`M ${x - s * 22} ${y + 8} Q ${x} ${y - 16} ${x + s * 26} ${y - 12} Q ${x + 4 * s} ${y + 10} ${x - s * 22} ${y + 8} Z`} fill={K} />;
    return (
      <g key={s}>
        <circle cx={x} cy={y} r={34} fill="#fff" {...o} strokeWidth={5} />
        {pisca ? <circle cx={x} cy={y} r={33} fill={v.pele} {...o} strokeWidth={5} /> : (
          <>
            <circle cx={ix} cy={iy} r={susto ? 13 : 20} fill={v.olho ?? '#46362f'} stroke={K} strokeWidth={5} /><circle cx={ix} cy={iy} r={susto ? 6 : 9} fill={K} /><circle cx={ix + 8} cy={iy - 10} r={6.5} fill="#fff" />
            {(rosto === 'bravo' || rosto === 'convencido') && <path d={`M ${x - 36} ${y - (s > 0 ? 4 : 22)} L ${x + 36} ${y - (s > 0 ? 22 : 4)} L ${x + 34} ${y - 38} L ${x - 34} ${y - 38} Z`} fill={v.pele} />}
          </>
        )}
      </g>
    );
  };
  const boca = () => {
    const m = lad, y = -226, ab = 9 * Math.abs(Math.sin(f * 0.8));
    if (rosto === 'fala') return <path d={`M ${m - 20} ${y - 5} Q ${m} ${y - 9} ${m + 20} ${y - 5} Q ${m + 14} ${y + 8 + ab} ${m} ${y + 8 + ab} Q ${m - 14} ${y + 8 + ab} ${m - 20} ${y - 5} Z`} fill="#8c1f35" {...o} strokeWidth={5} />;
    if (rosto === 'feliz') return <path d={`M ${m - 24} ${y - 7} H ${m + 24} Q ${m + 16} ${y + 15} ${m} ${y + 15} Q ${m - 16} ${y + 15} ${m - 24} ${y - 7} Z`} fill="#fff" {...o} strokeWidth={5} />;
    if (susto) return <ellipse cx={m} cy={y} rx={9} ry={12} fill="#8c1f35" {...o} strokeWidth={5} />;
    return <path d={rosto === 'triste' ? `M ${m - 15} ${y + 5} Q ${m} ${y - 9} ${m + 15} ${y + 5}` : rosto === 'convencido' ? `M ${m - 14} ${y} Q ${m + 6} ${y + 9} ${m + 22} ${y - 8}` : `M ${m - 14} ${y - 1} Q ${m} ${y + (rosto === 'bravo' ? -5 : 7)} ${m + 14} ${y - 1}`} fill="none" {...o} />;
  };
  return (
    <>
      {v.chapeu === 'coelho' && [-1, 1].map((s) => <g key={s} transform={`translate(${s * 44} -422) rotate(${s * 12 + 4 * Math.sin(f / 8 + s)})`}><path d="M -25 16 Q -38 -108 0 -132 Q 38 -108 25 16 Z" fill={v.corChapeu} {...o} /><path d="M -10 0 Q -16 -80 0 -98 Q 16 -80 10 0 Z" fill="#ff9dbd" /></g>)}
      {v.corte === 'coque' && <circle cx={-6} cy={-424} r={38} fill={v.cabelo} {...o} />}
      {!capuz && <><ellipse cx={-90} cy={-268} rx={16} ry={20} fill={v.pele} {...o} /><ellipse cx={91} cy={-268} rx={14} ry={19} fill={v.pele} {...o} /></>}
      <path d={CAB} fill={capuz ? '#12101c' : v.mascara === 'raposa' || v.mascara === 'palhaco' ? '#f7f3ee' : v.pele} {...o} />
      <clipPath id={`c${id}`}><path d={CAB} /></clipPath>
      <path clipPath={`url(#c${id})`} d="M -110 -420 H -56 Q -84 -300 -30 -200 H -110 Z" fill="#000" opacity={0.13} />
      {capuz ? [-1, 1].map((s) => { const x = s * 32 + lad; return <path key={s} transform={v.olho ? `translate(${x} -262) scale(1.45 1.7) translate(${-x} 268)` : undefined} d={pisca ? `M ${x - 14} -268 h 28` : `M ${x - 17} -270 Q ${x} -288 ${x + 17} -270 Q ${x} -254 ${x - 17} -270 Z`} fill={v.olho ?? '#fff'} stroke={v.olho ?? '#fff'} strokeWidth={3} />; }) : <>{olho(-1)}{olho(1)}{!tapaBoca && boca()}</>}
      {v.mascara === 'dentes' && <g clipPath={`url(#c${id})`}><path d="M -110 -238 Q 10 -222 110 -238 V -190 H -110 Z" fill={v.corMascara ?? '#33303f'} {...o} /><path d="M -52 -226 L -38 -208 L -24 -226 L -10 -206 L 4 -226 L 18 -206 L 32 -226 L 46 -208 L 60 -226" fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></g>}
      {(v.mascara === 'ninja' || v.mascara === 'bandana') && <g><path d={v.mascara === 'ninja' ? 'M -93 -244 Q 10 -226 93 -244 Q 78 -208 0 -206 Q -78 -208 -93 -244 Z' : 'M -93 -246 Q 10 -226 93 -246 L 62 -200 L 12 -166 L -50 -200 Z'} fill={v.corMascara ?? '#2b2740'} {...o} />{v.neon && <path d="M -58 -224 Q 8 -212 66 -226" fill="none" stroke={v.neon} strokeWidth={7} strokeLinecap="round" />}</g>}
      {v.mascara === 'raposa' && <g><path d="M -92 -346 L -90 -434 L -36 -400 Z M 92 -346 L 90 -434 L 36 -400 Z" fill="#f7f3ee" {...o} /><path d="M 4 -392 L 18 -330 L -8 -330 Z M -70 -246 l 26 8 M 88 -246 l -24 8" fill="#e0364a" stroke="#e0364a" strokeWidth={7} strokeLinecap="round" /><path d="M 0 -240 L 20 -240 L 10 -228 Z" fill={K} /></g>}
      {v.mascara === 'sorriso' && <g><path d={CAB} fill="#fbfaf6" {...o} />{[-1, 1].map((s) => <path key={s} d={`M ${s * 38 + lad - 26} -262 Q ${s * 38 + lad} -304 ${s * 38 + lad + 26} -262`} fill="none" stroke={K} strokeWidth={13} strokeLinecap="round" />)}<path d="M -50 -244 Q 11 -186 72 -244 Q 11 -218 -50 -244 Z" fill={v.corMascara} {...o} /></g>}
      {v.mascara === 'palhaco' && <circle cx={lad} cy={-244} r={11} fill="#e0364a" {...o} strokeWidth={4} />}
      {!capuz && v.mascara !== 'raposa' && !v.chapeu && [-1, 1].map((s) => <path key={s} d={`M ${s * 14 + lad} ${by + bi * 0.6} L ${s * 60 + lad} ${by - bi * 0.7}`} stroke={K} strokeWidth={12} strokeLinecap="round" />)}
      {v.barba && <path clipPath={`url(#c${id})`} d="M -98 -262 Q -72 -240 -34 -240 Q 11 -252 56 -240 Q 82 -240 98 -262 V -196 H -98 Z" fill={v.barba} {...o} />}{v.barba && <path d="M -6 -224 Q 12 -216 30 -224" fill="none" {...o} />}
      {v.oculos === 'escuro' && <g><path d="M -70 -296 H 90 L 84 -262 Q 74 -244 48 -246 Q 20 -248 12 -274 Q 4 -248 -26 -246 Q -58 -246 -66 -264 Z" fill={v.neon ?? '#d8343f'} {...o} /><path d="M -50 -286 L -26 -286 L -44 -262 Z M 32 -286 L 56 -286 L 38 -262 Z" fill="#fff" opacity={0.65} /><path d="M -70 -290 L -94 -284" {...o} strokeWidth={10} /></g>}
      {v.oculos === 'redondo' && <g fill="none" stroke={v.neon ?? '#fff'} strokeWidth={7}><circle cx={-35 + lad} cy={-270} r={38} /><circle cx={35 + lad} cy={-270} r={38} /></g>}
      {v.oculos === 'esqui' && <g><path d="M -92 -304 Q 8 -324 100 -304 Q 108 -254 62 -246 Q 30 -242 11 -260 Q -10 -242 -42 -246 Q -92 -252 -92 -304 Z" fill="#2c2937" {...o} /><path d="M -76 -298 Q 8 -314 86 -298 Q 90 -262 58 -257 Q 30 -254 11 -274 Q -10 -254 -40 -257 Q -76 -262 -76 -298 Z" fill="#8fd3ea" /><path d="M -58 -292 L -26 -296 L -48 -264 Z M 40 -298 L 58 -298 L 36 -266 Z" fill="#fff" opacity={0.75} /></g>}
      {v.corte === 'espeto' && <path d="M -100 -300 L -128 -322 L -106 -344 L -138 -376 L -96 -386 L -104 -432 L -54 -416 L -34 -466 L 2 -424 L 46 -462 L 58 -414 L 108 -428 L 100 -384 L 138 -372 L 106 -342 L 122 -316 L 98 -298 L 84 -338 L 60 -316 L 42 -346 L 14 -312 L -8 -346 L -36 -314 L -54 -342 L -84 -314 Z" fill={v.cabelo} {...o} />}
      {v.corte === 'espeto' && v.neon && <path d="M -62 -392 l 22 -30 M 28 -400 l 26 -28 M 74 -372 l 26 -20" stroke={v.neon} strokeWidth={11} strokeLinecap="round" />}
      {v.corte === 'moicano' && <><path d="M -96 -316 Q -102 -398 -40 -406 L 44 -406 Q 104 -398 98 -316 Q 80 -366 0 -368 Q -78 -366 -96 -316 Z" fill={K} opacity={0.75} /><path d="M -46 -376 L -70 -446 L -26 -430 L -14 -486 L 22 -440 L 62 -478 L 58 -426 L 98 -428 L 62 -372 Q 10 -394 -46 -376 Z" fill={v.cabelo} {...o} /></>}
      {v.corte === 'cacho' && <g><path d="M -100 -296 Q -112 -340 -92 -352 Q -118 -388 -76 -402 Q -76 -444 -30 -434 Q -6 -470 32 -440 Q 78 -454 84 -410 Q 124 -396 100 -356 Q 116 -326 98 -298 Q 84 -318 78 -340 Q 52 -322 34 -342 Q 10 -318 -12 -342 Q -38 -320 -54 -342 Q -78 -326 -100 -296 Z" fill={v.cabelo} {...o} /><path d="M -58 -396 q 16 -18 32 -2 M 8 -412 q 18 -16 32 2 M 44 -378 q 16 -14 28 2 M -22 -372 q 16 -14 28 2" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.25} /></g>}
      {(v.corte === 'curto' || v.corte === 'coque') && !v.chapeu && <path d="M -99 -300 C -106 -396 -62 -420 0 -420 C 62 -420 106 -396 99 -300 Q 86 -346 30 -352 Q -20 -336 -62 -350 Q -90 -334 -99 -300 Z" fill={v.cabelo} {...o} />}
      {v.chapeu === 'bone' && <g><path d="M -100 -316 Q -106 -424 0 -426 Q 106 -424 100 -316 Q 0 -344 -100 -316 Z" fill={v.corChapeu} {...o} /><path d="M -34 -328 Q 60 -356 146 -316 Q 150 -300 128 -300 Q 50 -324 -34 -312 Z" fill={v.corChapeu} {...o} /><path d="M 20 -400 L 4 -378 H 24 L 8 -356" fill="none" stroke={v.detalhe ?? '#ffc42e'} strokeWidth={8} strokeLinecap="round" /></g>}
      {v.chapeu === 'tras' && <g><path d="M -92 -330 Q -150 -326 -146 -300 Q -120 -288 -88 -304 Z" fill={v.corChapeu} {...o} /><path d="M -98 -310 Q -106 -426 0 -428 Q 106 -426 98 -310 Q 0 -346 -98 -310 Z" fill={v.corChapeu} {...o} /><path d="M 0 -427 Q 12 -380 8 -332" fill="none" stroke={K} strokeWidth={5} opacity={0.5} /><path d="M -92 -322 Q 0 -356 92 -322" fill="none" stroke={v.detalhe ?? '#fff'} strokeWidth={9} /><path d="M 28 -344 Q 52 -372 76 -334" fill={v.pele} {...o} /></g>}
      {v.chapeu === 'balde' && <g><path d="M -78 -336 L -62 -430 Q 0 -444 62 -430 L 78 -336 Z" fill={v.corChapeu} {...o} /><path d="M -84 -346 H 84 L 126 -300 Q 0 -340 -126 -300 Z" fill={v.corChapeu} {...o} /><path d="M -74 -356 Q 0 -366 74 -356" fill="none" stroke={v.detalhe ?? '#fff'} strokeWidth={11} /></g>}
      {v.chapeu === 'explorador' && <g><path d="M -66 -346 Q -74 -440 -24 -440 Q 0 -426 26 -440 Q 74 -440 66 -346 Z" fill={v.corChapeu} {...o} /><path d="M -156 -352 Q -120 -326 0 -338 Q 120 -326 156 -352 Q 130 -306 0 -314 Q -130 -306 -156 -352 Z" fill={v.corChapeu} {...o} /><path d="M -66 -358 Q 0 -344 66 -358" fill="none" stroke="#3a2a22" strokeWidth={15} /></g>}
      {v.chapeu === 'boina' && <path d="M -102 -314 Q -128 -404 0 -420 Q 150 -426 136 -352 Q 124 -318 98 -318 Q 0 -350 -102 -314 Z" fill={v.corChapeu} {...o} />}
      {v.chapeu === 'gorro' && <g><path d="M -98 -324 Q -100 -432 0 -434 Q 100 -432 98 -324 Z" fill={v.corChapeu} {...o} /><rect x={-104} y={-346} width={208} height={34} rx={15} fill={v.detalhe ?? '#fff'} {...o} /></g>}
      {v.chapeu === 'palha' && <g><path d="M -66 -344 Q -62 -436 0 -436 Q 62 -436 66 -344 Z" fill="#f2c55a" {...o} /><path d="M -64 -366 H 64" stroke="#c93b3b" strokeWidth={17} /><ellipse cx={0} cy={-338} rx={154} ry={25} fill="#f2c55a" {...o} /></g>}
      {v.chapeu === 'capacete' && <g><path d="M -108 -296 Q -118 -432 0 -434 Q 118 -432 108 -296 L 82 -304 Q 0 -340 -82 -304 Z" fill={v.corChapeu} {...o} /><path d="M -26 -432 Q -30 -380 -22 -328 L 26 -328 Q 32 -380 26 -432 Z" fill={v.detalhe ?? K} /></g>}
      {v.chapeu === 'dino' && [0, 1, 2].map((i) => <path key={i} d={`M ${-34 + i * 40} -436 L ${-16 + i * 40} -494 L ${8 + i * 38} -434 Z`} fill={v.detalhe} {...o} />)}
      {v.chapeu === 'bobo' && [-1, 1].map((s) => <g key={s}><path d={`M ${s * 20} -430 Q ${s * 90} -520 ${s * 158} -420 Q ${s * 128} -426 ${s * 104} -360 Z`} fill={v.corChapeu} {...o} /><circle cx={s * 158} cy={-410} r={15} fill="#ffc42e" {...o} /></g>)}
      {(capuz || v.chapeu === 'coelho' || v.chapeu === 'dino' || v.chapeu === 'bobo') && <g><path fillRule="evenodd" d="M -120 -228 C -138 -428 -70 -450 0 -450 C 70 -450 138 -428 120 -228 Q 96 -186 0 -184 Q -96 -186 -120 -228 Z M -78 -232 Q 8 -206 92 -232 Q 114 -372 8 -376 Q -98 -372 -78 -232 Z" fill={v.corChapeu} {...o} /><path d="M -100 -270 Q -110 -412 -10 -430" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.28} /></g>}
      {v.chapeu === 'coelho' && <path d="M -62 -418 l 24 22 m 0 -22 l -24 22 M 44 -410 v 1" {...o} strokeWidth={9} />}
    </>
  );
};

export const Cria: React.FC<{v: Visual; p: Pose; face?: 1 | -1; rosto?: Rosto; olha?: Pt; f: number; seed?: number; arma?: Item; id: string; luz?: boolean}> = ({v, p, face = 1, rosto = 'normal', olha = [0, 0], f, seed = 1, arma, id, luz}) => {
  const {dx = 0, dy = 0, inc = 0, cab = 0} = p, q = (x: number, y: number): Pt => [x + dx, y + dy], manga = v.manga ?? v.blusa;
  const mF: Pt = [p.mF[0] + dx, p.mF[1] + dy], mT: Pt = [p.mT[0] + dx, p.mT[1] + dy];
  const L = (k: string, el: React.ReactNode, n = 1) => (luz ? <Luz id={`l${k}${id}`} k={n}>{el}</Luz> : el);
  const mao = (m: Pt) => <circle cx={m[0]} cy={m[1]} r={16} fill={v.luva ?? v.pele} {...o} strokeWidth={5.5} />;
  const forma = 'M -20 -24 Q 8 -36 27 -16 Q 35 -1 24 0 L -20 0 Z', liso = v.pe === 'chinelo' || v.pe === 'descalco';
  const pe = (b: Pt) => <g transform={`translate(${b[0]} ${b[1]})`}><path d={forma} fill={liso ? v.pele : v.sapato ?? '#e9e7ef'} {...o} />{v.pe === 'chinelo' && <><path d="M -24 -1 H 32" stroke={v.sapato ?? '#59d8ff'} strokeWidth={9} strokeLinecap="round" /><path d="M -2 -25 L 17 -7" stroke={v.sapato ?? '#59d8ff'} strokeWidth={6} strokeLinecap="round" /></>}{!liso && <><path d="M -17 -4 H 24" stroke="#fff" strokeWidth={5} opacity={0.75} /><path d="M 2 -25 L 9 -14 M 9 -26 L 16 -15" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} /></>}</g>;
  return (
    <g transform={`scale(${face} 1) translate(0 ${p.cy ?? 0}) rotate(${p.gira ?? 0} 0 -30)`}>
      <g transform={`rotate(${inc} 0 -90)`}>
        <Membro a={q(-38, -198)} b={mT} L={48} lado={p.mT[1] < -205 ? -1 : 1} w={27} c={manga} faixa={v.neon} />{mao(mT)}
        {v.mochila && <rect x={-86 + dx} y={-206 + dy} width={62} height={90} rx={18} fill={v.mochila} {...o} />}
      </g>
      <Membro a={q(-20, -98)} b={[p.pT[0], p.pT[1] - 18]} L={41} lado={-1} w={34} c={v.calca} faixa={v.faixaCalca ?? v.neon} />{pe(p.pT)}
      <Membro a={q(20, -98)} b={[p.pF[0], p.pF[1] - 18]} L={41} lado={-1} w={34} c={v.calcaF ?? v.calca} faixa={v.faixaCalca ?? v.neon} />{pe(p.pF)}
      <g transform={`rotate(${inc} 0 -90)`}>
        <g transform={`translate(${dx} ${dy})`}>
          {L('t', <path d="M -44 -222 Q 0 -232 44 -222 Q 56 -170 52 -92 Q 0 -80 -52 -92 Q -56 -170 -44 -222 Z" fill={v.blusa} {...o} />, 0.6)}
          <path d="M -44 -222 Q -56 -170 -52 -92 Q -34 -88 -24 -87 Q -34 -160 -22 -226 Z" fill="#000" opacity={0.15} />
          <path d="M -48 -104 Q 0 -92 48 -104" fill="none" stroke={v.detalhe ?? '#000'} strokeWidth={8} opacity={v.detalhe ? 1 : 0.25} />
          {v.tatuagem && <path d="M -32 -204 Q -10 -178 -2 -204 M 6 -204 Q 16 -178 40 -204 M -34 -182 L -16 -164 L -34 -150 M 40 -182 L 22 -164 L 40 -150 M 3 -186 V -128 M -12 -146 L 3 -128 L 18 -146" fill="none" stroke={v.tatuagem} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
          {v.jaqueta && <g><path d="M -46 -224 L -12 -226 Q -24 -160 -17 -78 Q -40 -76 -58 -84 Q -60 -170 -46 -224 Z M 46 -224 L 26 -226 Q 36 -160 29 -78 Q 44 -76 58 -84 Q 60 -170 46 -224 Z" fill={v.jaqueta} {...o} /><path d="M -14 -224 L -34 -186 L -20 -166 M 27 -224 L 45 -188 L 34 -168" fill="none" stroke={v.listra ?? '#fff'} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /><path d="M -54 -94 L -20 -88 M 32 -88 L 54 -94" stroke={v.listra ?? '#fff'} strokeWidth={8} /></g>}
          {v.cinto && <g><path d="M -52 -98 Q 0 -84 52 -98" fill="none" stroke={K} strokeWidth={24} /><path d="M -51 -98 Q 0 -84 51 -98" fill="none" stroke={v.cinto} strokeWidth={13} /><rect x={-6} y={-104} width={24} height={22} rx={4} fill="#ffc42e" {...o} strokeWidth={5} /></g>}
          {v.lenco && <path d="M -40 -226 Q 6 -198 48 -226 Q 52 -200 26 -194 L 34 -152 L 12 -160 L 4 -192 Q -34 -196 -40 -226 Z" fill={v.lenco} {...o} />}
          {v.corrente && <path d="M -30 -224 Q 8 -138 46 -224" fill="none" stroke="#ffc42e" strokeWidth={9} strokeDasharray="11 5" />}
          <g transform="translate(9 -150)" fill={v.detalhe ?? '#fff'} stroke={K} strokeWidth={4} strokeLinejoin="round">
            {v.emblema === 'raio' && <path d="M 6 -24 L -16 5 H -3 L -8 24 L 16 -6 H 2 Z" />}
            {v.emblema === 'nota' && <path d="M -14 8 a 9 8 0 1 0 14 6 V -14 L 14 -18 V 2 a 9 8 0 1 0 8 8 V -30 L -8 -24 V 4 Z" />}
            {v.emblema === 'cifrao' && <text textAnchor="middle" y={19} fontFamily="Poppins" fontWeight={800} fontSize={54} strokeWidth={9} paintOrder="stroke">$</text>}
            {v.emblema === 'caveira' && <><path d="M -17 -4 Q -17 -22 0 -22 Q 17 -22 17 -4 L 10 6 V 16 H -10 V 6 Z" /><circle cx={-7} cy={-4} r={4} fill={K} /><circle cx={7} cy={-4} r={4} fill={K} /></>}
          </g>
        </g>
        <g transform={`translate(${dx} ${dy}) rotate(${cab} 0 -212)`}>{luz && <path d="M -47 -214 Q 0 -168 47 -214 Z" fill="#1a0f33" opacity={0.38} />}{L('c', <Cabeca {...{v, rosto, olha, f, seed, id}} />)}</g>
        {arma && <g transform={`translate(${mF[0] + 6} ${mF[1] - 8})`}><Arma tipo={arma} ang={p.arma ?? 0} /></g>}
        <Membro a={q(38, -198)} b={mF} L={48} lado={p.mF[1] < -205 ? 1 : -1} w={27} c={manga} faixa={v.neon} />{mao(mF)}
      </g>
    </g>
  );
};

/** LISO: o que não tem nada raro. PRIME: o que tem tudo. LENDA: o jogador antigo, sem nome. */
export const ELENCO: Record<'liso' | 'prime' | 'lenda', Visual> = {
  liso: {pele: '#c98a5e', cabelo: '#33211a', corte: 'cacho', olho: '#5a3320', blusa: '#f4f1ea', manga: '#d8343f', detalhe: '#d8343f', calca: '#5d6480', emblema: 'raio', mochila: '#8a5a30'},
  prime: {pele: '#f0bd93', cabelo: '#f1f4ff', corte: 'espeto', olho: '#2fa8ff', blusa: '#1a1c2c', detalhe: '#59d8ff', neon: '#59d8ff', calca: '#f9fcff', faixaCalca: '#59d8ff', emblema: 'caveira', mascara: 'ninja', corMascara: '#1a1c2c', sapato: '#e8f8ff', corrente: true},
  lenda: {pele: '#4a4458', blusa: '#262235', calca: '#2b2740', detalhe: '#7fe3ff', chapeu: 'capuz', corChapeu: '#2c2840', sapato: '#dfe6f7', neon: '#4e4870'},
};
export const TURMA: Visual[] = [
  {pele: '#8a5638', blusa: '#1f1d2b', detalhe: '#ffc42e', calca: '#4a4f63', chapeu: 'bone', corChapeu: '#1f1d2b', mascara: 'bandana', corMascara: '#2b2740'},
  {pele: '#ffffff', blusa: '#f3eee6', detalhe: '#e0364a', calca: '#c93b52', mascara: 'raposa'},
  {pele: '#6f8f6a', cabelo: '#f3f3f7', corte: 'espeto', blusa: '#3d4a63', calca: '#2b2f45', mascara: 'dentes', olho: '#d9b23a'},
  {pele: '#f0bd93', blusa: '#f0a83a', calca: '#5b4a86', chapeu: 'palha', mascara: 'dentes', corMascara: '#2b1f1f'},
  {pele: '#f3c6a0', cabelo: '#e9e6f3', corte: 'curto', blusa: '#5a4aa8', detalhe: '#ffffff', calca: '#3b3560', oculos: 'redondo', emblema: 'raio'},
  {pele: '#f3c6a0', blusa: '#f58fb4', calca: '#7d3b6c', chapeu: 'coelho', corChapeu: '#f7a3c4'},
  {pele: '#a9683f', blusa: '#c4383e', calca: '#2c3146', chapeu: 'gorro', corChapeu: '#e0364a'},
  {pele: '#f7f3ee', blusa: '#6a3fc0', calca: '#4a2c8c', mascara: 'palhaco', chapeu: 'capacete', corChapeu: '#6a3fc0'},
  {pele: '#7a4a2f', cabelo: '#ff8a2a', corte: 'moicano', blusa: '#e8e4ee', calca: '#b33a3a', mascara: 'dentes', corMascara: '#e8e4ee'},
  {pele: '#e8b088', cabelo: '#6b3a24', corte: 'coque', blusa: '#3f8f6a', calca: '#2d3550', emblema: 'nota'},
  {pele: '#8a5638', blusa: '#4f7a3e', calca: '#3b3a2c', chapeu: 'boina', corChapeu: '#4f7a3e', oculos: 'esqui'},
  {pele: '#d99a6c', cabelo: '#2a2433', corte: 'espeto', blusa: '#1f8fc4', calca: '#262b45', mascara: 'ninja', corMascara: '#1c2238', neon: '#59d8ff'},
  {pele: '#f0bd93', blusa: '#54b557', detalhe: '#ffd23a', calca: '#54b557', chapeu: 'dino', corChapeu: '#54b557', sapato: '#2f7a3a'},
  {pele: '#fbfaf6', blusa: '#d8343f', detalhe: '#ffc42e', calca: '#1d1b28', chapeu: 'bobo', corChapeu: '#d8343f', mascara: 'sorriso', corMascara: '#d8343f'},
  {pele: '#7a4a2f', blusa: '#ffc42e', manga: '#1d1b28', detalhe: '#1d1b28', calca: '#2f6fd0', chapeu: 'bone', corChapeu: '#d8343f', oculos: 'redondo', corrente: true, emblema: 'cifrao'},
  {pele: '#fbfaf6', blusa: '#2f6fd0', detalhe: '#ffc42e', calca: '#1d1b28', chapeu: 'bobo', corChapeu: '#2f6fd0', mascara: 'sorriso', corMascara: '#2f6fd0'},
];
/** Combinações lembradas pela comunidade, redesenhadas por nós: só paleta e peças comuns, sem estampa, logo ou escudo. Fonte de cada uma em GUIA.md. */
export const SKINS: Record<'black' | 'two9' | 'since' | 'thurzin' | 'nobru' | 'bak' | 'dantes' | 'apelapato', Visual> = {
  black: {pele: '#8fd6f5', olho: '#ff7a2e', blusa: '#4db4e6', manga: '#4db4e6', lenco: '#ff6a2e', calca: '#23202c', calcaF: '#f4f7fb', faixaCalca: '#22c7e8', cinto: '#3a3446', sapato: '#23202c', luva: '#23202c', chapeu: 'coelho', corChapeu: '#1f8fd6'},
  two9: {pele: '#c98a5e', blusa: '#2b2f49', manga: '#d8502f', jaqueta: '#d8502f', listra: '#ffb56b', calca: '#23202c', calcaF: '#f4f7fb', faixaCalca: '#22c7e8', cinto: '#3a3446', sapato: '#2f7df0', luva: '#3a3f5c', chapeu: 'tras', corChapeu: '#3b3f4f', detalhe: '#aab2c8', oculos: 'escuro', neon: '#23202c', mascara: 'bandana', corMascara: '#e9ecf2'},
  since: {pele: '#c98a5e', blusa: '#2a2c36', manga: '#e0a021', detalhe: '#8d93a6', calca: '#1f222b', calcaF: '#f4f7fb', faixaCalca: '#22d3e8', cinto: '#22262f', sapato: '#2f7df0', luva: '#23262f', chapeu: 'tras', corChapeu: '#3552d8', mascara: 'bandana', corMascara: '#2fb7d6'},
  thurzin: {pele: '#e8b088', olho: '#e9a6ff', blusa: '#e8b088', manga: '#e8b088', tatuagem: '#4a3a5c', corrente: true, calca: '#2b2f49', faixaCalca: '#fbfaf6', cinto: '#6b3fa8', cabelo: '#9a45ff', corte: 'espeto', chapeu: 'capuz', corChapeu: '#3b3350', pe: 'chinelo', sapato: '#59d8ff'},
  nobru: {pele: '#d99a6c', blusa: '#d99a6c', manga: '#d99a6c', tatuagem: '#ffc42e', calca: '#6b3fa8', cinto: '#c95fb0', cabelo: '#2f7df0', corte: 'coque', barba: '#fbfaf6', olho: '#2f7df0', pe: 'chinelo', sapato: '#ff5a4f'},
  bak: {pele: '#c98a5e', blusa: '#f4f1ea', manga: '#1f8f86', jaqueta: '#1f8f86', listra: '#ff7a2e', calca: '#c9a26a', cinto: '#6b4630', sapato: '#2f7df0', chapeu: 'balde', corChapeu: '#c2452f', detalhe: '#ffc42e', mascara: 'bandana', corMascara: '#23202c'},
  dantes: {pele: '#c98a5e', blusa: '#1fb4ea', manga: '#1fb4ea', detalhe: '#fbfaf6', calca: '#23202c', faixaCalca: '#fbfaf6', sapato: '#fbfaf6', luva: '#23202c', chapeu: 'tras', corChapeu: '#23304f', mascara: 'ninja', corMascara: '#eef6fb', neon: '#1fb4ea', emblema: 'raio'},
  apelapato: {pele: '#d99a6c', blusa: '#f4f1ea', manga: '#d9702a', jaqueta: '#d9702a', listra: '#6b3a1c', calca: '#b99a68', cinto: '#5a3a24', luva: '#5a3a24', chapeu: 'explorador', corChapeu: '#9a7048', mascara: 'bandana', corMascara: '#23202c', pe: 'descalco'},
};

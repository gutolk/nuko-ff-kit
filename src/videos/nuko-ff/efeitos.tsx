/** Efeitos de luta e placares, no espaço 3D ou na tela. `at` = quadro em que começa. */
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {Adesivo, Pe, Sombra, useCam, usePosto} from './mundo';
import {Item, Acao, Cria, K, Rosto, Visual, pose, poseSuave} from './cria';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const vai = (f: number, a: number, b: number, x: number, y: number, e: (n: number) => number = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], {...cl, easing: e});
const salta = Easing.out(Easing.back(1.8));
export const SOM = {tiro: 'ff-tiro', rajada: 'ff-rajada', doze: 'ff-doze', sniper: 'ff-sniper', capa: 'ff-capa', geloSobe: 'ff-gelo-sobe', geloQuebra: 'ff-gelo-quebra', geloAgacha: 'ff-gelo-agacha', agacha: 'ff-agacha', dano: 'ff-dano', vidaBaixa: 'ff-vida-baixa', cura: 'ff-cura', loot: 'ff-loot', lendario: 'ff-lendario', queda: 'ff-queda', contagem: 'ff-contagem', abate: 'ff-abate', vitoria: 'ff-vitoria'} as const;

/** Barra de vida: pílula preta com 4 gomos. */
const Vida: React.FC<{v: number; y: number}> = ({v, y}) => { const c = v > 50 ? '#49e06a' : v > 25 ? '#ffc42e' : '#ff4040'; return <g transform={`translate(0 ${y})`}><rect x={-92} y={-20} width={184} height={40} rx={10} fill="#0d0c14" />{[0, 1, 2, 3].map((i) => { const k = Math.max(0, Math.min(1, v / 25 - i)); return <g key={i}><rect x={-82 + i * 42} y={-10} width={38} height={20} rx={3} fill="#3a3846" /><rect x={-82 + i * 42} y={-10} width={38 * k} height={20} rx={3} fill={c} /></g>; })}</g>; };

/** Personagem completo na cena: recorte com borda, sombra no chão, rastro de movimento e barra de vida. */
export const Ator: React.FC<{id: string; v: Visual; x: number; z?: number; y?: number; s?: number; face?: 1 | -1; faceEm?: (f: number) => 1 | -1; acao: Acao | ((f: number) => Acao); amassa?: number; tomba?: number; tranco?: number; rosto?: Rosto; olha?: [number, number]; seed?: number; arma?: Item; vida?: number; vel?: number; brilho?: string; filtro?: string; semSombra?: boolean}> = ({id, v, x, z = 0, y = 0, s = 1, face = 1, faceEm, acao: ac, amassa = 0, tomba = 0, tranco = 0, rosto, olha, seed = 1, arma, vida, vel = 0, brilho, filtro, semSombra}) => {
  const posto = usePosto(), f = useCurrentFrame(), acao = typeof ac === 'function' ? ac(f) : ac, md = faceEm ? [0, 1, 2, 3, 4].reduce((m, i) => m + faceEm(f - i), 0) / 5 : face, lado = (md < 0 ? -1 : 1) as 1 | -1;
  const am = amassa + 0.012 * Math.sin(f / 7 + seed * 2), larg = Math.max(0.16, Math.abs(md));
  const c = (k: string, df = 0, luz = false) => {
    const q = typeof ac === 'function' ? poseSuave(ac, f - df, seed) : pose(ac, f - df, seed);
    const p = tranco ? {...q, mF: [q.mF[0] - 24 * tranco, q.mF[1] - 16 * tranco] as [number, number], mT: [q.mT[0] - 18 * tranco, q.mT[1] - 8 * tranco] as [number, number], arma: (q.arma ?? 0) - 24 * tranco, inc: (q.inc ?? 0) - 9 * tranco, cab: (q.cab ?? 0) - 7 * tranco} : q;
    return <g transform={`rotate(${tomba} 0 -130) scale(${larg * (1 + am)} ${1 - am})`}><Cria id={`${id}${k}`} v={v} p={p} f={f} face={lado} rosto={rosto} olha={olha} seed={seed} arma={arma} luz={luz} /></g>;
  };
  const alto = acao === 'agacha' || acao === 'caido' ? -430 : acao === 'deita' ? -230 : -510;
  return (
    <>
      {!semSombra && <div style={{...posto(`translate3d(${x}px,-3px,${z + 6}px) rotateX(90deg) scale(${s * Math.max(0.5, 1 + y / 500)})`, x, z, 1), left: -80, top: -34, width: 160, height: 68, borderRadius: '50%', background: 'radial-gradient(rgba(16,14,34,.62),transparent 70%)'}} />}
      {!semSombra && <Sombra x={x} z={z + 4} s={s} pula={-y}>{c('s')}</Sombra>}
      {Math.abs(vel) > 6 && [3, 2, 1].map((i) => <Pe key={i} x={x - vel * i * 0.75} z={z - i} y={y} s={s} filtro={`blur(${3 + i * 3}px) opacity(${0.42 - i * 0.09})`}>{c(`r${i}`, i)}</Pe>)}
      <Pe x={x} z={z} y={y} s={s} filtro={filtro}><Adesivo id={`a${id}`} brilho={brilho} cor={brilho ?? '#fff'} r={brilho ? 9 : 5}>{c('', 0, true)}</Adesivo>{vida !== undefined && <Vida v={vida} y={alto} />}</Pe>
    </>
  );
};

/** Parede de gelo em 3D: placa grossa com emblema na frente e lateral de gelo. Fica de frente para o eixo x. */
export const Gelo: React.FC<{x: number; z?: number; at: number; quebra?: number; golpes?: number[]; giro?: number; skin?: 'gelo' | 'rubro'}> = ({x, z = 0, at, quebra = 1e9, golpes = [], giro = 0, skin = 'gelo'}) => {
  const posto = usePosto(), f = useCurrentFrame(), H = 350, W = 300, E = 96; if (f < at) return null;
  if (f >= quebra) return <Cacos x={x} z={z} at={quebra} rubro={skin === 'rubro'} />;
  const k = vai(f, at, at + 5, 0.05, 1, salta), u = golpes.filter((g) => f >= g).pop() ?? -99, tr = f - u < 6 ? Math.sin(f * 3) * 9 : 0, n = golpes.filter((g) => f >= g).length;
  const gr = (giro * Math.PI) / 180, base = `translate3d(${x + tr}px,0,${z}px) rotateY(${giro}deg) scale3d(1,${k},1)`, em = (tf: string, dx: number, dz: number) => posto(`${base} ${tf}`, x + dx * Math.cos(gr) + dz * Math.sin(gr), z - dx * Math.sin(gr) + dz * Math.cos(gr));
  const face = (key: string, w: number, tf: string, dx: number, dz: number, el: React.ReactNode) => <div key={key} style={{...em(tf, dx, dz), left: -w / 2, top: -H, width: w, height: H, transformOrigin: `${w / 2}px ${H}px`}}><svg width={w} height={H} viewBox={`${-w / 2} ${-H} ${w} ${H}`} style={{overflow: 'visible'}}>{el}</svg></div>;
  const bl = (w: number) => [0, 1, 2, 3].map((i) => { const h = H / 4, y = -i * h, j = [6, -5, 8, -3][i], m = [-4, 7, -6, 5][i]; return <g key={i}><path d={`M ${-w / 2 + j} ${y} L ${-w / 2 - 6 + m} ${y - h * 0.55} L ${-w / 2 + j + 5} ${y - h - 3} L ${-w * 0.1} ${y - h - (i === 3 ? 24 : 7)} L ${w / 2 + m} ${y - h - 2} L ${w / 2 + 7 - j} ${y - h * 0.42} L ${w / 2 + m} ${y} Z`} fill={(skin === 'rubro' ? ['#a8182c', '#c9243a', '#b01c30', '#e2475a'] : ['#8fdcf7', '#a9e6fa', '#97e0f8', '#c4f0fd'])[i]} /><path d={`M ${-w * 0.3} ${y - 16} L ${-w * 0.22} ${y - h * 0.8}`} stroke={skin === 'rubro' ? '#ff8f9b' : '#f4fdff'} strokeWidth={13} strokeLinecap="round" /><path d={`M ${w * 0.26} ${y - 20} L ${w * 0.2} ${y - h * 0.5}`} stroke={skin === 'rubro' ? '#6d0c1c' : '#4fb4df'} strokeWidth={9} strokeLinecap="round" /></g>; });
  const lat = (w: number) => <g stroke={K} strokeWidth={7} strokeLinejoin="round">{bl(w)}</g>;
  const placa = <g stroke={K} strokeWidth={8} strokeLinejoin="round"><path d={`M ${-W / 2 - 4} 0 L ${-W / 2 - 14} -84 L ${-W / 2 + 6} -150 L ${-W / 2 - 10} -236 L ${-W / 2 + 4} ${-H + 22} L -104 ${-H - 14} L -62 ${-H + 6} L -10 ${-H - 26} L 44 ${-H + 2} L 96 ${-H - 18} L ${W / 2 - 2} ${-H + 26} L ${W / 2 + 12} -220 L ${W / 2 - 6} -142 L ${W / 2 + 14} -70 L ${W / 2 + 4} 0 Z`} fill={skin === 'rubro' ? '#d42b42' : '#dff7ff'} /><path d="M -140 -90 L -118 -120 M 138 -200 L 116 -176 M -100 -352 L -84 -330 M 92 -348 L 74 -326" stroke="#8fdcf7" strokeWidth={9} strokeLinecap="round" /><path d={`M ${-W / 2 + 26} -20 V ${-H + 58} L ${-W / 2 + 60} ${-H + 34} H ${W / 2 - 60} L ${W / 2 - 26} ${-H + 58} V -20 Z`} fill={skin === 'rubro' ? '#8c1226' : '#1b1e2e'} /><path d={`M 0 ${-H + 74} L 74 ${-H + 126} L 46 ${-H + 236} L 0 ${-H + 276} L -46 ${-H + 236} L -74 ${-H + 126} Z`} fill={skin === 'rubro' ? '#e8b23a' : '#ff8a1e'} /><path d={`M 16 ${-H + 112} L -34 ${-H + 184} H -4 L -16 ${-H + 242} L 36 ${-H + 160} H 6 Z`} fill="#fff" strokeWidth={5} /></g>;
  const racha = n > 0 && <path d="M -90 -250 L -30 -210 L -52 -150 L 24 -120 L 6 -60 M -30 -210 L 50 -236 M 24 -120 L 96 -140" fill="none" stroke="#fff" strokeWidth={5 + n * 3} strokeLinejoin="round" />;
  return (
    <>
      <div style={{...posto(`translate3d(${x + 60}px,-3px,${z + 50}px) rotateX(90deg)`, x, z, 1), left: -220, top: -150, width: 440, height: 300, borderRadius: '50%', background: 'radial-gradient(rgba(20,24,50,.5),transparent 68%)'}} />
        {face('e', W, `translate3d(${-E / 2}px,0,0) rotateY(-90deg)`, -E / 2, 0, <>{placa}{racha}</>)}{face('d', W, `translate3d(${E / 2}px,0,0) rotateY(90deg)`, E / 2, 0, <>{placa}{racha}</>)}
        {face('t', E, `translate3d(0,0,${-W / 2}px)`, 0, -W / 2, lat(E))}{face('f', E, `translate3d(0,0,${W / 2}px)`, 0, W / 2, <>{lat(E)}{n > 0 && <path d="M -30 -260 L 14 -200 L -16 -140 L 26 -80" fill="none" stroke="#fff" strokeWidth={8} />}</>)}
        <div style={{...em(`translate3d(${-E / 2}px,${-H + 8}px,${-W / 2}px) rotateX(90deg)`, 0, 0), left: 0, top: 0, width: E, height: W, background: skin === 'rubro' ? '#e2475a' : '#e9fbff', transformOrigin: '0 0'}} />
      <Pe x={x} z={z + W / 2 + 14} h={90} w={420}><path d="M -150 10 Q -160 -34 -104 -30 Q -84 -62 -40 -40 Q 0 -66 38 -38 Q 84 -60 102 -28 Q 158 -30 148 10 Z" fill={skin === 'rubro' ? '#ecd08a' : '#fff'} stroke={skin === 'rubro' ? '#a07f38' : '#9fc9dc'} strokeWidth={5} />{f - at < 20 && Array.from({length: 12}, (_, i) => <circle key={i} cx={(i - 5.5) * 34 * (1 + (f - at) * 0.03)} cy={-30 - (i % 4) * 62 - (f - at) * 5} r={34 + (i % 3) * 14 + (f - at)} fill="#f3fcff" opacity={Math.max(0, 0.7 - (f - at) * 0.036)} />)}</Pe>
    </>
  );
};
const Cacos: React.FC<{x: number; z: number; at: number; rubro?: boolean}> = ({x, z, at, rubro}) => {
  const f = useCurrentFrame(), t = f - at; if (t > 34) return null; const R = (k: string) => random(`${at}${k}`);
  return (
    <Pe x={x} z={z + 60} w={1200} h={700}>
      {t < 5 && <circle cy={-190} r={90 + t * 60} fill="#fff" opacity={0.75 - t * 0.15} />}
      {Array.from({length: 64}, (_, i) => { const a = R(`a${i}`) * 6.283, v = 8 + R(`v${i}`) * 26, w = 20 + R(`w${i}`) * 46, q = 1 - Math.exp(-t / 7), px = (R(`x${i}`) - 0.5) * 210 + Math.cos(a) * v * q * 8.5, py = Math.min(20 - R(`c${i}`) * 34, -R(`y${i}`) * 330 + Math.sin(a) * v * 0.6 * t - 9 * t + 1.25 * t * t), solo = py > -20;
        return <path key={i} d={`M ${-w / 2} ${-w * 0.42} L ${w * 0.4} ${-w / 2} L ${w / 2} ${w * 0.36} L ${-w * 0.3} ${w / 2} Z`} transform={`translate(${px} ${py}) rotate(${i * 40 + (solo ? 0 : t * (i % 2 ? 15 : -13))})`} fill={(rubro ? ['#ff8f9b', '#d42b42', '#a8182c', '#e8b23a'] : ['#f4fdff', '#c8effb', '#8fdcf7', '#1b1e2e'])[i % 9 === 4 ? 3 : i % 3]} stroke={K} strokeWidth={5} strokeLinejoin="round" opacity={vai(t, 26, 34, 1, 0)} />; })}
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={(i - 4) * 46 * (1 + t * 0.05)} cy={-20 - (i % 3) * 34 - t * 3} r={Math.max(0, 48 - t * 1.7)} fill="#fff" opacity={Math.max(0, 0.65 - t * 0.03)} />)}
    </Pe>
  );
};

/** Disparo no plano da luta: clarão de fogo na boca, risco de luz e impacto. */
export const Tiro: React.FC<{de: [number, number]; ate: [number, number]; at: number; cor?: string; z?: number}> = ({de, ate, at, cor = '#ffe14a', z = 30}) => {
  const f = useCurrentFrame(), t = f - at; if (t < 0 || t > 12) return null;
  const P = (k: number) => [de[0] + (ate[0] - de[0]) * k, de[1] + (ate[1] - de[1]) * k], a = P(Math.max(0, Math.min(1, t / 3 - 0.5))), b = P(Math.min(1, (t + 1) / 3)), dir = Math.sign(ate[0] - de[0]);
  const est = (r: number, g: number) => Array.from({length: 18}, (_, i) => { const q = (i / 18) * 6.283 + g, m = i % 2 ? r * 0.42 : r * (0.8 + random(`e${i}${at}`) * 0.45); return `${Math.cos(q) * m},${Math.sin(q) * m}`; }).join(' ');
  return (
    <Pe x={0} z={z} encara={false} w={200} h={200}>
      {t < 4 && <g transform={`translate(${de[0] + dir * 26} ${de[1]}) scale(${1.15 - t * 0.2})`}><polygon points={est(104, t)} fill="#ff5a1e" /><polygon points={est(76, t + 0.3)} fill="#ffb52e" /><circle r={30} fill="#fffbe0" /></g>}
      {t < 5 && <g strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${cor})`}}><path d={`M ${a} L ${b}`} stroke={cor} strokeWidth={20} opacity={0.7} /><path d={`M ${a} L ${b}`} stroke="#fff" strokeWidth={9} /></g>}
      {t < 11 && [0, 1, 2].map((i) => <circle key={i} cx={de[0] + dir * (20 + i * 26 + t * 5)} cy={de[1] - i * 8 - t * 4} r={16 + t * 3} fill="#fff" opacity={Math.max(0, 0.42 - t * 0.04)} />)}
      {t >= 2 && t < 9 && <g transform={`translate(${ate})`}><polygon points={est(30 + (t - 2) * 17, 1)} fill={cor} opacity={1 - (t - 2) / 7} /><circle r={Math.max(0, 28 - t * 3)} fill="#fff" /></g>}
    </Pe>
  );
};
/** Poeira de arrancada no chão. */
export const Poeira: React.FC<{x: number; z?: number; at: number; dir?: number}> = ({x, z = 0, at, dir = -1}) => { const f = useCurrentFrame(), t = f - at; if (t < 0 || t > 18) return null; return <Pe x={x} z={z + 20} w={500} h={200}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={dir * (i * 26 + t * (3 + i * 1.6))} cy={-12 - i % 2 * 20 - t * 1.6} r={(26 - i * 2) * (1 + t * 0.03)} fill="#fff4dd" opacity={Math.max(0, 0.75 - t * 0.043)} />)}</Pe>; };
/** Folhas e papéis voando na frente da câmera. */
export const Vento: React.FC<{n?: number}> = ({n = 12}) => { const f = useCurrentFrame(); return <AbsoluteFill><svg width={1080} height={1920}>{Array.from({length: n}, (_, i) => { const v = 9 + random(`vv${i}`) * 13, x = ((random(`vx${i}`) * 1500 + f * v) % 1500) - 200, y = ((random(`vy${i}`) * 1700 + f * v * 0.32) % 1700) + 60, s = 0.6 + random(`vs${i}`) * 1.5; return <g key={i} transform={`translate(${x} ${y}) rotate(${f * (5 + i % 4 * 3) + i * 50}) scale(${s} ${s * Math.cos(f / 6 + i)})`} opacity={0.95}>{i % 3 ? <><path d="M -34 0 Q 0 -24 34 0 Q 0 24 -34 0 Z" fill={i % 2 ? '#6e8f34' : '#c98a2a'} stroke={K} strokeWidth={4} /><path d="M -34 0 H 34" stroke={K} strokeWidth={3} /></> : <><rect x={-28} y={-36} width={56} height={72} fill="#fffdf2" stroke={K} strokeWidth={4} /><path d="M -16 -20 H 16 M -16 -4 H 16 M -16 12 H 6" stroke="#8d8798" strokeWidth={4} /></>}</g>; })}</svg></AbsoluteFill>; };

/** Balão de fala do estilo: branco, traço grosso, texto preto pesado. Coordenadas de tela. */
export const Balao: React.FC<{x: number; y: number; at: number; ate: number; texto: string; lado?: 1 | -1}> = ({x, y, at, ate, texto, lado = 1}) => { const f = useCurrentFrame(); if (f < at || f > ate) return null; const w = Math.max(190, texto.length * 50 + 70), k = vai(f, at, at + 6, 0, 1, salta) * vai(f, ate - 3, ate, 1, 0); return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(${x} ${y + Math.sin(f / 7) * 4}) scale(${k})`}><path d={`M ${-w / 2 + 40} -170 H ${w / 2 - 40} Q ${w / 2} -170 ${w / 2} -130 V -72 Q ${w / 2} -32 ${w / 2 - 40} -32 H ${lado * -10 + 26} L ${lado * -34} 14 L ${lado * -10 - 26} -32 H ${-w / 2 + 40} Q ${-w / 2} -32 ${-w / 2} -72 V -130 Q ${-w / 2} -170 ${-w / 2 + 40} -170 Z`} fill="#fff" stroke={K} strokeWidth={13} strokeLinejoin="round" /><text y={-72} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={84} fill={K}>{texto}</text></g></svg>; };
/** Emblema de abate no alto: "CAPA!" com mira e contador. */
export const Emblema: React.FC<{at: number; dur?: number; texto: string; sub?: string}> = ({at, dur = 34, texto, sub}) => { const f = useCurrentFrame(), t = f - at; if (t < 0 || t > dur) return null; return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(540 330) scale(${0.86 * vai(f, at, at + 6, 2.3, 1, Easing.out(Easing.cubic)) * vai(f, at + dur - 5, at + dur, 1, 0.6)}) rotate(${Math.sin(t / 2) * Math.max(0, 5 - t / 3)})`} opacity={vai(f, at + dur - 5, at + dur, 1, 0)} stroke={K} strokeWidth={10} strokeLinejoin="round"><path d="M 0 -170 L 60 -96 L 236 -128 L 172 -36 L 250 54 L 92 44 L 0 150 L -92 44 L -250 54 L -172 -36 L -236 -128 L -60 -96 Z" fill="#d92b2b" /><path d="M 0 -122 L 78 -62 L 60 40 L 0 98 L -60 40 L -78 -62 Z" fill="#ff8a1e" /><circle cy={-22} r={46} fill="#fff" /><circle cy={-22} r={17} fill="#d92b2b" /><path d="M 0 -84 V -52 M 0 40 V 8 M -62 -22 H -30 M 62 -22 H 30" stroke="#fff" strokeWidth={13} strokeLinecap="round" /><text y={176} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={124} fill="#ffe14a" strokeWidth={26} paintOrder="stroke">{texto}</text>{sub && <text y={262} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={58} fill="#fff" strokeWidth={18} paintOrder="stroke">{sub}</text>}</g></svg>; };
/** Faixa de nome do lutador + tarja preta de cinema. */
export const FaixaNome: React.FC<{at: number; nome: string; cor: [string, string]; fundo?: string; borda: string}> = ({at, nome, cor, fundo = '#232a16', borda}) => { const f = useCurrentFrame(), k = vai(f, at, at + 7, 1, 0, Easing.out(Easing.cubic)); return <svg width={1080} height={1920} style={{position: 'absolute'}}><defs><linearGradient id={`g${nome.replace(/\W/g, '')}`} x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stopColor={cor[0]} /><stop offset=".95" stopColor={cor[1]} /></linearGradient></defs><g transform={`translate(${-1300 * k} 0) rotate(-5 540 420)`}><rect x={-100} y={300} width={1300} height={230} fill={fundo} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-120 + i * 160 + (f * 3) % 160} 300 h 40 l -70 230 h -40 Z`} fill="#fff" opacity={0.05} />)}<rect x={-100} y={296} width={1300} height={11} fill={borda} /><rect x={-100} y={524} width={1300} height={11} fill={borda} /><text x={540} y={486} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontStyle="italic" fontSize={Math.min(196, 1200 / nome.length)} letterSpacing={2} fill={`url(#g${nome.replace(/\W/g, '')})`}>{nome}</text></g></svg>; };
export const Tarja: React.FC<{k?: number}> = ({k = 1}) => <>{[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, height: 150 * k + (i ? 90 * k : 0), [i ? 'bottom' : 'top']: 0, background: '#05050b'}} />)}</>;
/** Legenda do estilo: caixa alta, branca, palavra-chave amarela, contorno preto, em y≈1555. */
/** Título de capa: 2 ou 3 linhas no alto desde o quadro 0. Cada linha: [texto, cor]. A linha mais curta sai maior sozinha. */
export const Titulo: React.FC<{ate: number; linhas: [string, string?][]}> = ({ate, linhas}) => {
  const f = useCurrentFrame(); if (f > ate) return null; const sai = vai(f, ate - 5, ate, 1, 0), bat = 1 + 0.08 * Math.exp(-f / 4); let y = 190;
  return <svg width={1080} height={1920} style={{position: 'absolute', opacity: sai}}><g transform={`translate(540 0) scale(${bat})`} textAnchor="middle" fontFamily="Poppins" fontWeight={800} strokeLinejoin="round">{linhas.map(([s, c = '#fff'], i) => { const t = Math.min(178, 1500 / s.length); y += t * 0.98; return <g key={i} transform={`translate(0 ${y}) rotate(-2)`} fontSize={t} letterSpacing={-2}><text y={9} fill="none" stroke="#0c1024" strokeWidth={46}>{s}</text><text fill="none" stroke="#fff" strokeWidth={c === '#fff' ? 0 : 8}>{s}</text><text fill="none" stroke={K} strokeWidth={26}>{s}</text><text fill={c}>{s}</text></g>; })}</g></svg>;
};
/** A internet caiu: imagem parada, ping vermelho e a roda girando. O som continua, e é essa a piada. */
export const Trava: React.FC<{at: number; ate: number}> = ({at, ate}) => {
  const f = useCurrentFrame(); if (f < at || f >= ate) return null; const ms = Math.min(999, 180 + Math.floor((f - at) / 3) * 210);
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><rect width={1080} height={1920} fill="#0c1024" opacity={0.3} /><g transform="translate(540 300)">{Array.from({length: 10}, (_, i) => <rect key={i} x={-13} y={-116} width={26} height={62} rx={13} fill="#fff" stroke={K} strokeWidth={7} opacity={0.25 + 0.75 * (((i - Math.floor(f / 2)) % 10 + 10) % 10) / 9} transform={`rotate(${i * 36})`} />)}</g><g transform={`translate(${540 + (f % 4 < 2 ? 4 : -4)} 520)`} fontFamily="Poppins" fontWeight={800} textAnchor="middle"><rect x={-190} y={-66} width={380} height={112} rx={24} fill="#e0243a" stroke={K} strokeWidth={11} /><text y={20} fontSize={76} fill="#fff">{ms} ms</text></g></svg>;
};
export const Legenda: React.FC<{itens: [number, number, string][]; y?: (f: number) => number}> = ({itens, y}) => { const f = useCurrentFrame(), i = itens.find(([a, b]) => f >= a && f < b); if (!i) return null; const k = vai(f, i[0], i[0] + 4, 0.8, 1, salta); return <div style={{position: 'absolute', left: 40, right: 40, top: y ? y(f) : 1512, textAlign: 'center', transform: `scale(${k})`, fontFamily: 'Poppins', fontWeight: 800, fontSize: 66, lineHeight: 1.15, letterSpacing: -1, color: '#fff', WebkitTextStroke: `16px ${K}`, paintOrder: 'stroke fill', textTransform: 'uppercase'}}>{i[2].split(/(\*[^*]+\*)/).map((p, j) => p.startsWith('*') ? <span key={j} style={{color: '#ffdb3b'}}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>)}</div>; };
export const Clarao: React.FC<{at: number; dur?: number; cor?: string}> = ({at, dur = 6, cor = '#fff'}) => { const f = useCurrentFrame(); return f < at || f > at + dur ? null : <AbsoluteFill style={{background: cor, opacity: 0.62 * (1 - (f - at) / dur)}} />; };
/** Caveira com mira: selo de capa com contador (1/4, 2/4...). Desenho nosso. */
export const Abate: React.FC<{at: number; dur?: number; conta?: string}> = ({at, dur = 30, conta}) => {
  const f = useCurrentFrame(), t = f - at; if (t < 0 || t > dur) return null;
  const arma = <><path d="M -190 86 L 120 -118 L 142 -92 L -160 122 Z" fill="#3a3346" /><path d="M -190 86 L -232 98 L -206 150 L -150 112 Z" fill="#241f2e" /><path d="M -60 14 L -34 60 L -8 44 L -26 -8 Z" fill="#241f2e" /></>;
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(540 350) scale(${vai(f, at, at + 5, 2.6, 1, Easing.out(Easing.cubic)) * vai(f, at + dur - 5, at + dur, 1, 0.7)}) rotate(${Math.sin(t * 1.4) * Math.max(0, 7 - t)})`} opacity={vai(f, at + dur - 5, at + dur, 1, 0)} stroke={K} strokeWidth={11} strokeLinejoin="round">
    {arma}<g transform="scale(-1 1)">{arma}</g>
    <path d="M -108 -40 Q -112 -160 0 -164 Q 112 -160 108 -40 Q 106 4 70 18 L 62 66 H -62 L -70 18 Q -106 4 -108 -40 Z" fill="#e8322d" /><path d="M 6 -164 Q 112 -158 108 -40 Q 106 4 70 18 L 62 66 H 22 L 34 8 L 2 -30 L 26 -86 Z" fill="#fff8ec" />
    <path d="M -80 -54 Q -52 -88 -16 -50 Q -38 -14 -74 -26 Z" fill={K} /><path d="M 82 -54 Q 54 -88 26 -50 Q 44 -14 76 -26 Z" fill="#e8322d" /><path d="M -34 34 V 62 M 0 30 V 62 M 34 34 V 62" /><path d="M 0 -18 L 13 10 H -13 Z" fill={K} strokeWidth={4} />
    {conta && <text y={206} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontStyle="italic" fontSize={132} fill="#ffcf3a" strokeWidth={26} paintOrder="stroke">{conta}</text>}
  </g></svg>;
};
/** Número de dano que salta do alvo, no espaço 3D. */
export const Dano: React.FC<{x: number; z?: number; at: number; n: number; y?: number}> = ({x, z = 0, at, n, y = -430}) => { const f = useCurrentFrame(), t = f - at; if (t < 0 || t > 24) return null; return <Pe x={x + 60} z={z + 80} w={500} h={760}><g transform={`translate(${t * 2.4} ${y - 90 * (1 - Math.exp(-t / 5))}) scale(${vai(f, at, at + 5, 1.9, 1)})`} opacity={vai(t, 17, 24, 1, 0)}><text textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontStyle="italic" fontSize={104} fill="#ff3b30" stroke="#fff" strokeWidth={15} paintOrder="stroke" strokeLinejoin="round">{n}</text></g></Pe>; };
/** Riscos de velocidade e tarja para a câmera lenta. */
export const Riscos: React.FC<{k: number}> = ({k}) => { const f = useCurrentFrame(); return <svg width={1080} height={1920} style={{position: 'absolute', opacity: k}}>{Array.from({length: 46}, (_, i) => { const a = (i / 46) * 6.283 + random(`ra${i}${Math.floor(f / 2)}`) * 0.1, r = 640 + random(`rr${i}${Math.floor(f / 2)}`) * 330, c = Math.cos(a), s = Math.sin(a) * 1.5; return <path key={i} d={`M ${540 + c * r} ${900 + s * r} L ${540 + c * 1700 - s * 9} ${900 + s * 1700 + c * 9} L ${540 + c * 1700 + s * 9} ${900 + s * 1700 - c * 9} Z`} fill="#fff" opacity={0.75} />; })}</svg>; };
/** Caixa que fica no lugar de quem caiu. */
export const Caixa: React.FC<{x: number; z?: number; at: number}> = ({x, z = 0, at}) => { const f = useCurrentFrame(); if (f < at) return null; return <Pe x={x} z={z} s={vai(f, at, at + 7, 0.1, 1, salta)} w={300} h={900}><path d="M -26 -60 L -60 -760 H 60 L 26 -60 Z" fill="#59ff9c" opacity={0.2 + 0.08 * Math.sin(f / 4)} /><g stroke={K} strokeWidth={7} strokeLinejoin="round"><path d="M -76 0 V -70 L 0 -92 L 76 -70 V 0 Z" fill="#4d8f5a" /><path d="M -76 -70 L 0 -92 L 76 -70 L 0 -50 Z" fill="#7cc98a" /><path d="M -76 -40 H 76" /><rect x={-17} y={-54} width={34} height={30} rx={5} fill="#ffc42e" /></g></Pe>; };
/** Cápsulas que saltam da arma. */
export const Cascas: React.FC<{x: number; y?: number; at: number; dir?: number}> = ({x, y = -200, at, dir = -1}) => { const f = useCurrentFrame(), t = f - at; if (t < 0 || t > 20) return null; return <Pe x={x} z={90} w={500} h={760}>{[0, 1, 2].map((i) => <rect key={i} x={-5} y={-12} width={10} height={24} rx={3} fill="#ffc42e" stroke={K} strokeWidth={4} transform={`translate(${dir * t * (4 + i * 3)} ${Math.min(-6, y - t * (13 + i * 3) + t * t * 1.15)}) rotate(${t * (30 + i * 12)})`} />)}</Pe>; };
export {useCam};

/** Entrada na partida: avião, porta, mapa visto de cima, queda e paraquedas. Desenhos nossos; nomes de lugar só como texto. */
import React from 'react';
import {AbsoluteFill, random, staticFile, useCurrentFrame} from 'remotion';
import {Adesivo, Mundo, Pe, usePosto} from './mundo';
import {Cria, K, TURMA, Visual, pose} from './cria';
import {Ator, vai} from './efeitos';

const o = {stroke: K, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const FUM = ['#ff5a4f', '#ffd23a', '#59d8ff', '#ff8ad0', '#7dff9b', '#b98bff', '#ffa23a'];

const PisoAviao: React.FC = () => <div style={{...usePosto()('translate3d(-550px,0,-1700px) rotateX(90deg)', 0, 0, 0), left: 0, top: 0, width: 1100, height: 2700, transformOrigin: '0 0', background: 'repeating-linear-gradient(0deg,rgba(0,0,0,.34) 0 8px,transparent 8px 190px),repeating-linear-gradient(45deg,#4a5062 0 16px,#434858 16px 32px)'}}>{[190, 880].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 0, width: 26, height: 2700, background: '#ffc42e'}} />)}</div>;
/** Cabine: `at` = começo; `abre` = quadro em que a luz fica verde e a porta desce. */
export const Aviao: React.FC<{v: Visual; at: number; abre: number; fim: number}> = ({v, at, abre, fim}) => {
  const f = useCurrentFrame(), k = vai(f, abre, abre + 16, 0, 1), verde = f >= abre, luz = verde ? '#3dff86' : '#ff4030', pisca = verde ? 1 : 0.62 + 0.38 * Math.abs(Math.sin(f / 5));
  const anda = vai(f, abre + 12, fim, 0, 1, (n) => n * n);
  return (
    <AbsoluteFill>
      <Mundo cam={{x: Math.sin(f / 9) * 6, y: -330, z: vai(f, at, fim, 240, -560), d: 1150, sobe: 5, gira: vai(f, at, fim, -5, 3)}} treme={verde ? 5 : 2.5}>
        <PisoAviao />
        <Pe x={0} z={-1700} y={k * 700} encara={false} w={1300} h={900}><path d="M -460 0 V -520 Q -440 -800 0 -810 Q 440 -800 460 -520 V 0 Z" fill="#5b6276" {...o} />{[-300, -100, 100, 300].map((x) => <path key={x} d={`M ${x} 0 V -780`} {...o} opacity={0.5} />)}<path d="M -460 -40 H 460" stroke="#ffc42e" strokeWidth={34} strokeDasharray="60 40" /></Pe>
        {Array.from({length: 10}, (_, i) => { const z = -1660 + i * 230; return <Pe key={i} x={0} z={z} encara={false} w={2600} h={1500}><path fillRule="evenodd" d="M -1600 200 V -1500 H 1600 V 200 Z M -520 200 V -520 Q -500 -850 0 -862 Q 500 -850 520 -520 V 200 Z" fill={i % 2 ? '#30364a' : '#3a4157'} stroke={K} strokeWidth={9} /><path d="M -486 60 V -520 Q -466 -816 0 -828 Q 466 -816 486 -520 V 60" fill="none" stroke="#6d768f" strokeWidth={16} /><g opacity={pisca}><path d={`M -430 -640 L -560 -40 H -250 Z M 430 -640 L 560 -40 H 250 Z`} fill={luz} opacity={0.11} /><rect x={-462} y={-672} width={64} height={30} rx={8} fill={luz} {...o} strokeWidth={5} /><rect x={398} y={-672} width={64} height={30} rx={8} fill={luz} {...o} strokeWidth={5} /></g></Pe>; })}
        {TURMA.slice(0, 12).map((t, i) => { const l = i % 2 ? 1 : -1, z = -1420 + Math.floor(i / 2) * 270; return <Ator key={i} id={`av${i}`} v={t} x={l * 345} z={z} s={0.98} face={-l as 1 | -1} acao={verde ? 'festa' : 'parado'} rosto={verde ? 'feliz' : 'normal'} seed={i + 2} semSombra filtro={verde ? 'brightness(.95)' : 'brightness(.62) sepia(.35) hue-rotate(-25deg) saturate(1.5)'} />; })}
        <Ator id="avn" v={v} x={0} z={-760 - anda * 820} y={-Math.max(0, anda - 0.8) * 500} s={1.06} acao={anda > 0 && anda < 0.85 ? 'corre' : anda >= 0.85 ? 'voo' : 'parado'} rosto={verde ? 'bravo' : 'susto'} filtro={verde ? undefined : 'brightness(.72) sepia(.3) hue-rotate(-25deg) saturate(1.4)'} />
      </Mundo>
      <AbsoluteFill style={{background: `radial-gradient(900px 700px at 50% 38%, ${luz}, transparent 72%)`, opacity: 0.24 * pisca * (1 - k * 0.5), mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: '#fff', opacity: vai(f, fim - 9, fim, 0, 1)}} />
    </AbsoluteFill>
  );
};

const Fumaca: React.FC<{x: number; y: number; c: string; i: number; h?: number}> = ({x, y, c, i, h = 900}) => { const f = useCurrentFrame(), p = Array.from({length: 11}, (_, k) => [x + Math.sin(k * 0.8 + f / 9 + i * 2) * (5 + k * 5), y - (k * h) / 10]), d = `M ${p.map((q) => q.join(' ')).join(' L ')}`; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={34} opacity={0.4} /><path d={d} stroke={c} strokeWidth={15} opacity={0.95} /><path d={d} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>; };
/** Paraquedas em gomos. `k` = quanto abriu (0 a 1). */
export const Paraquedas: React.FC<{c: string; k?: number; s?: number}> = ({c, k = 1, s = 1}) => <g transform={`scale(${s * (0.25 + 0.75 * k)} ${s * (0.4 + 0.6 * k)})`} {...o}><path d="M -176 -330 L 0 0 L 176 -330 M -88 -304 L 0 0 L 88 -304" fill="none" strokeWidth={5} /><path d="M -190 -330 Q -186 -520 0 -528 Q 186 -520 190 -330 Q 142 -362 95 -326 Q 48 -358 0 -322 Q -48 -358 -95 -326 Q -142 -362 -190 -330 Z" fill="#fff" /><path d="M -95 -326 Q -112 -470 0 -528 Q -190 -520 -190 -330 Q -142 -362 -95 -326 Z M 0 -322 Q 48 -358 95 -326 Q 112 -470 0 -528 Z" fill={c} /><path d="M -150 -400 Q -128 -476 -70 -500" fill="none" stroke="#fff" strokeWidth={12} opacity={0.7} /></g>;
const AviaoIcone: React.FC<{c: string}> = ({c}) => <path d="M 0 -80 Q 15 -62 14 -22 L 84 26 V 46 L 14 24 L 10 58 L 32 78 V 90 L 0 80 L -32 90 V 78 L -10 58 L -14 24 L -84 46 V 26 L -14 -22 Q -15 -62 0 -80 Z" fill={c} {...o} strokeWidth={7} />;

/** Ilha vista de cima, com nomes, rota do avião e a turma caindo. */
export const Mapa: React.FC<{v: Visual; at: number; dur: number; destino: string; lugares: [string, number, number][]}> = ({v, at, dur, destino, lugares}) => {
  const f = useCurrentFrame(), t = f - at, z = vai(f, at, at + dur, 1, 1.5, (n) => n * n), alvo = lugares.find((l) => l[0] === destino) ?? lugares[0], R = (k: string) => random(k);
  const ilha = 'M 130 330 Q 260 190 470 230 Q 640 130 830 260 Q 1010 330 960 560 Q 1050 760 950 960 Q 1010 1210 860 1370 Q 700 1540 520 1450 Q 300 1530 190 1350 Q 40 1190 110 960 Q 20 720 100 560 Q 60 420 130 330 Z';
  return (
    <AbsoluteFill style={{background: '#1a6fb0', overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible', transformOrigin: `${alvo[1]}px ${alvo[2]}px`, transform: `scale(${z}) rotate(${vai(f, at, at + dur, -5, 3)}deg)`}}>
        <defs><pattern id="mg" width={420} height={420} patternUnits="userSpaceOnUse"><image href={staticFile('nuko-ff/grama.jpg')} width={420} height={420} /></pattern><clipPath id="mi"><path d={ilha} /></clipPath></defs>
        <path d={ilha} fill="none" stroke="#5fc3ea" strokeWidth={86} strokeLinejoin="round" opacity={0.55} /><path d={ilha} fill="none" stroke="#f3dda0" strokeWidth={34} strokeLinejoin="round" /><path d={ilha} fill="url(#mg)" />
        <g clipPath="url(#mi)"><path d="M 560 160 Q 470 500 610 760 Q 720 980 540 1220 Q 480 1380 520 1520" fill="none" stroke="#2f8fc9" strokeWidth={42} />
          <path d="M 80 640 Q 380 560 560 700 T 1010 700 M 300 200 Q 330 700 250 1040 T 420 1500 M 880 280 Q 760 700 830 1000 T 720 1500" fill="none" stroke="#6b6f7c" strokeWidth={17} /><path d="M 80 640 Q 380 560 560 700 T 1010 700" fill="none" stroke="#f4e6a8" strokeWidth={3} strokeDasharray="16 14" />
          {Array.from({length: 150}, (_, i) => <circle key={i} cx={R(`tx${i}`) * 1000 + 40} cy={R(`ty${i}`) * 1300 + 220} r={10 + R(`tr${i}`) * 13} fill={i % 3 ? '#2f7a34' : '#24642c'} stroke="#1c4a22" strokeWidth={3} />)}
          {lugares.map(([n, x, y], j) => Array.from({length: 7}, (_, i) => <g key={n + i} transform={`translate(${x + (R(`${j}hx${i}`) - 0.5) * 150} ${y + 34 + R(`${j}hy${i}`) * 90})`}><rect x={-20} y={-14} width={40} height={28} fill={['#d9603c', '#e8e2d2', '#8b93a8'][i % 3]} stroke={K} strokeWidth={4} /><path d="M -20 0 H 20" stroke={K} strokeWidth={2.5} opacity={0.6} /></g>))}
        </g>
        <path d="M 180 1700 L 900 60" stroke="#ffd23a" strokeWidth={9} strokeDasharray="34 24" /><g transform={`translate(${vai(f, at, at + dur, 330, 640)} ${vai(f, at, at + dur, 1358, 652)}) rotate(23.7) scale(1.05)`}><AviaoIcone c="#ffd23a" /></g>
        {lugares.map(([n, x, y], i) => { const q = vai(f, at + i * 2, at + i * 2 + 7, 0, 1), sel = n === destino; return <g key={n} transform={`translate(${x} ${y}) scale(${q * (sel ? 1.18 + 0.05 * Math.sin(f / 3) : 1) / Math.sqrt(z)})`}><path d="M 0 0 V 34" stroke="#fff" strokeWidth={6} /><circle cy={38} r={10} fill={sel ? '#ffd23a' : '#fff'} stroke={K} strokeWidth={5} /><text textAnchor="middle" y={-12} fontFamily="Poppins" fontWeight={800} fontSize={44} fill={sel ? '#ffd23a' : '#fff'} stroke={K} strokeWidth={13} paintOrder="stroke" strokeLinejoin="round">{n}</text></g>; })}
      </svg>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {[[150, 420, 0], [920, 520, 2], [250, 1180, 4], [900, 1240, 1], [760, 300, 5]].map(([x, y, c], i) => <g key={i} transform={`translate(${x + (x - 540) * t * 0.004} ${y + t * 1.6 + Math.sin(f / 8 + i) * 8})`}><Fumaca x={0} y={-170} c={FUM[c]} i={i} /><Paraquedas c={FUM[c]} s={0.42} /><g transform="scale(.24) translate(0 180)"><Cria id={`mp${i}`} v={TURMA[(i * 3 + 2) % TURMA.length]} p={pose('voo', f, i)} f={f} seed={i} /></g></g>)}
        <Fumaca x={540} y={930} c="#ff3f36" i={9} h={1300} /><g transform={`translate(540 ${1180 + Math.sin(f / 5) * 10}) rotate(${Math.sin(f / 7) * 5}) scale(${vai(f, at, at + dur, 0.95, 0.72)})`}><Adesivo id="mpn"><Cria id="mpn" v={v} p={pose('voo', f)} f={f} rosto="feliz" /></Adesivo></g>
        {[0, 1, 2, 3, 4].map((i) => { const y = ((i * 470 + t * 34) % 2500) - 300; return <path key={i} d="M -230 0 Q -250 -62 -168 -62 Q -150 -128 -72 -112 Q -20 -186 70 -132 Q 142 -150 158 -78 Q 240 -76 230 0 Z" fill="#fff" opacity={0.72} transform={`translate(${i % 2 ? 1010 : 60} ${2000 - y}) scale(${1.1 + (i % 3) * 0.3})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
/** Queda de frente; em `abre` o paraquedas estoura e puxa o personagem para cima. */
export const Queda: React.FC<{v: Visual; at: number; abre: number; fim: number}> = ({v, at, abre, fim}) => {
  const f = useCurrentFrame(), t = f - at, a = f - abre, k = vai(f, abre, abre + 7, 0, 1), puxa = a > 0 ? -150 * Math.exp(-a / 9) * Math.sin(a / 4) - 70 * k : 0, vel = a > 0 ? 9 : 44;
  const cargo = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`} {...o} strokeWidth={9}><path d="M -330 -8 H 330 L 300 22 H -300 Z" fill="#74804f" /><ellipse rx={62} ry={72} fill="#8a965f" /><path d="M 0 -60 V -160" strokeWidth={26} /><path d="M -110 -160 H 110 L 96 -138 H -96 Z" fill="#74804f" />{[-210, -120, 120, 210].map((e) => <g key={e}><circle cx={e} cy={20} r={25} fill="#5f6a40" /><path d={`M ${e - 48 * Math.cos(f * 1.7)} ${20 - 48 * Math.sin(f * 1.7)} L ${e + 48 * Math.cos(f * 1.7)} ${20 + 48 * Math.sin(f * 1.7)}`} strokeWidth={7} /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0f5fbe,#2f93e2 45%,#9ed8f6 82%,#e8f7fd)', overflow: 'hidden'}}>
      <svg width={1080} height={1920}>
        <g transform={`translate(0 ${-t * 3})`}>{cargo(800, 420, 0.72)}{cargo(210, 300, 0.42)}{cargo(520, 200, 0.3)}</g>
        {Array.from({length: 9}, (_, i) => { const s = 0.7 + (i % 4) * 0.42, y = 2250 - ((i * 390 + t * vel * s * 0.55 + (a > 0 ? 35 * (abre - at) * s * 0.3 : 0)) % 2700); return <path key={i} d="M -230 0 Q -250 -62 -168 -62 Q -150 -128 -72 -112 Q -20 -186 70 -132 Q 142 -150 158 -78 Q 240 -76 230 0 Z" fill="#fff" opacity={0.92} transform={`translate(${(i * 397) % 1150} ${y}) scale(${s})`} />; })}
        {[[170, 640, 0], [900, 760, 2], [250, 1330, 3], [880, 1380, 4]].map(([x, y, c], i) => <g key={i} transform={`translate(${x + Math.sin(f / 13 + i) * 18} ${y - t * 2})`}><Fumaca x={0} y={-220} c={FUM[c]} i={i} /><Paraquedas c={FUM[c + 1]} s={0.6} k={vai(f, at + i * 6, at + i * 6 + 8, 0, 1)} /><g transform="scale(.4) translate(0 200)"><Cria id={`qd${i}`} v={TURMA[(i * 4 + 1) % TURMA.length]} p={pose('voo', f, i)} f={f} seed={i} rosto="feliz" /></g></g>)}
        {a < 0 && Array.from({length: 26}, (_, i) => { const y = 2100 - ((i * 211 + t * 95) % 2400); return <path key={i} d={`M ${(i * 149) % 1080} ${y} v ${170 + (i % 4) * 50}`} stroke="#fff" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" opacity={0.5} />; })}
        <g transform={`translate(540 ${1270 + puxa + Math.sin(f / 6) * 8}) rotate(${Math.sin(f / 8) * (a > 0 ? 7 : 3)})`}><g transform="translate(0 -250)">{a >= 0 && <Paraquedas c="#ff3f36" k={k} s={1.55} />}</g><Fumaca x={0} y={-330} c="#ff3f36" i={3} h={a > 0 ? 0.1 : 1200} /><g transform="scale(1.3)"><Adesivo id="qn"><Cria id="qn" v={v} p={pose('voo', f * (a > 0 ? 1 : 2.4))} f={f} rosto={a > 0 ? 'convencido' : 'fala'} /></Adesivo></g></g>
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(900px 640px at 24% 22%,rgba(255,248,214,.5),transparent 70%)', mixBlendMode: 'screen'}} /><AbsoluteFill style={{background: '#fff', opacity: vai(f, fim - 6, fim, 0, 0.9)}} />
    </AbsoluteFill>
  );
};

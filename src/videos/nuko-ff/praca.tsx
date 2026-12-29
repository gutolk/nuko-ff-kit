/** Cenários em 3D de recorte: praça com torre, arquibancada e rua; e campo com pinheiros. Desenhos nossos. */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Adesivo, Chao, Clima, Pe} from './mundo';
import {Cria, K, TURMA, pose} from './cria';

const o = {stroke: K, strokeWidth: 6, strokeLinejoin: 'round' as const};
const TOM: Record<Clima, string> = {dia: 'none', tarde: 'saturate(1.05) brightness(.86) sepia(.28)', chuva: 'saturate(.18) brightness(.42)'};

const Torre: React.FC = () => (
  <g {...o}>
    <rect x={-95} y={-980} width={190} height={980} fill="#a5714c" />
    {Array.from({length: 46}, (_, i) => <path key={i} d={`M ${-88 + ((i * 47) % 140)} ${-20 - i * 20} h ${22 + (i % 3) * 9}`} stroke="#7d5236" strokeWidth={5} />)}
    <rect x={-108} y={-430} width={216} height={28} fill="#c89468" /><rect x={-108} y={-720} width={216} height={28} fill="#c89468" />
    <rect x={-24} y={-350} width={48} height={96} rx={22} fill="#4d3528" /><rect x={-24} y={-600} width={48} height={96} rx={22} fill="#4d3528" />
    <circle cy={-810} r={66} fill="#fff8e6" /><path d="M 0 -810 V -856 M 0 -810 L 32 -790" strokeWidth={9} strokeLinecap="round" />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -58 V -48" transform={`translate(0 -810) rotate(${i * 30})`} />)}
    <rect x={-116} y={-996} width={232} height={32} fill="#c89468" /><rect x={-78} y={-1080} width={156} height={88} fill="#8d5d3d" /><path d="M -40 -996 V -1050 Q -20 -1072 0 -1050 V -996 Z M 6 -996 V -1050 Q 24 -1072 42 -1050 V -996 Z" fill="#3b2a22" />
    <path d="M -104 -1078 L 0 -1300 L 104 -1078 Z" fill="#4b5068" /><path d="M 0 -1300 V -1360" strokeWidth={8} />
  </g>
);
const Casa: React.FC<{w: number; h: number; parede: string; teto: string}> = ({w, h, parede, teto}) => (
  <g {...o}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={parede} /><path d={`M ${-w / 2 - 36} ${-h} L ${-w / 2 + 40} ${-h - 190} H ${w / 2 - 40} L ${w / 2 + 36} ${-h} Z`} fill={teto} />
    {[0.36, 0.7].map((k) => <path key={k} d={`M ${-w / 2 + 6} ${-h - 190 * k} H ${w / 2 - 6}`} stroke="#000" strokeWidth={4} opacity={0.16} />)}
    {[-0.3, 0, 0.3].map((k) => <g key={k}><rect x={k * w - 34} y={-h + 50} width={68} height={84} fill="#bfe6f5" /><path d={`M ${k * w} ${-h + 50} v 84 M ${k * w - 34} ${-h + 92} h 68`} strokeWidth={5} /></g>)}
  </g>
);
const Arvore: React.FC<{c: string; c2: string}> = ({c, c2}) => <g {...o}><path d="M -16 0 L -11 -210 H 11 L 16 0 Z" fill="#7a5238" /><path d="M -128 -230 Q -166 -330 -78 -356 Q -62 -452 32 -432 Q 128 -430 122 -334 Q 182 -250 92 -206 Q 0 -160 -90 -196 Q -122 -204 -128 -230 Z" fill={c} /><path d="M -70 -300 Q -40 -380 30 -376 Q 84 -360 72 -304 Q 0 -340 -70 -300 Z" fill={c2} stroke="none" /></g>;
const Pinheiro: React.FC = () => <g {...o}><rect x={-14} y={-70} width={28} height={70} fill="#6b4630" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-124 + i * 24} ${-54 - i * 96} L 0 ${-250 - i * 96} L ${124 - i * 24} ${-54 - i * 96} L ${60 - i * 10} ${-74 - i * 96} L 0 ${-52 - i * 96} L ${-60 + i * 10} ${-74 - i * 96} Z`} fill={['#23583f', '#2a6a4a', '#317a54', '#3a8a5e'][i]} />)}</g>;
const Placa: React.FC<{t: string; w: number}> = ({t, w}) => <g><path d={`M ${-w / 2 + 50} 0 V -260 M ${w / 2 - 50} 0 V -260`} stroke={K} strokeWidth={20} /><rect x={-w / 2} y={-400} width={w} height={160} rx={8} fill="#1d1b28" stroke="#ffc42e" strokeWidth={9} /><text y={-288} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={92} fill="#fff" letterSpacing={-1}>{t}</text></g>;

/** Fileira de plateia num recorte só. `mov` = 'festa' pula, 'parado' respira. */
export const Fila: React.FC<{x?: number; z: number; y?: number; n: number; passo?: number; s?: number; ini?: number; mov?: 'festa' | 'parado'; filtro?: string; id: string; escuro?: number; pula?: number[]}> = ({x = 0, z, y = 0, n, passo = 190, s = 0.62, ini = 0, mov = 'parado', filtro, id, escuro = 0.82, pula = []}) => {
  // a torcida se mexe de 3 em 3 quadros: ao fundo não se nota, e o navegador não redesenha tudo a cada quadro
  const f = Math.floor(useCurrentFrame() / 3) * 3, w = n * passo * s + 300;
  const gente = React.useMemo(() => (
      <Adesivo id={`fila${id}`} r={2.4}>
        {Array.from({length: n}, (_, i) => { if (pula.includes(i)) return null; const k = (i * 5 + ini) % TURMA.length, festa = mov === 'festa' && (i * 3 + ini) % 4 !== 1;
          return <g key={i} transform={`translate(${(i - (n - 1) / 2) * passo * s} ${(i % 2) * -8}) scale(${s})`}><Cria id={`${id}${i}`} v={TURMA[k]} p={pose(festa ? 'festa' : 'parado', f, i + ini)} f={f} seed={i + ini + 1} face={(i + ini) % 2 ? 1 : -1} rosto={festa ? 'feliz' : 'normal'} /></g>; })}
      </Adesivo>
  ), [f, n, passo, s, ini, mov, id, pula.join()]);
  return <Pe x={x} z={z} y={y} w={w} h={500} encara={false} filtro={`brightness(${escuro}) saturate(.82) ${filtro && filtro !== 'none' ? filtro : ''}`}>{gente}</Pe>;
};
const Muro: React.FC<{x: number; z: number; w: number; h: number; y?: number; gy?: number; c?: string; filtro?: string}> = ({x, z, w, h, y = 0, gy = 0, c = '#b3a08c', filtro}) => (
  <Pe x={x} z={z} y={y} w={w} h={h} encara={false} gy={gy} filtro={filtro}><rect x={-w / 2} y={-h} width={w} height={h} fill={c} {...o} /><rect x={-w / 2} y={-h} width={w} height={26} fill="#d8c8b2" {...o} />{Array.from({length: Math.floor(w / 260)}, (_, i) => <path key={i} d={`M ${-w / 2 + 130 + i * 260} ${-h + 28} V 0`} stroke="#7f6f60" strokeWidth={5} />)}</Pe>
);

export const Praca: React.FC<{clima?: Clima; festa?: boolean; plateia?: boolean; placa?: string}> = ({clima = 'dia', festa = false, plateia = true, placa = 'CLOCK TOWER'}) => {
  const t = TOM[clima], ft = t === 'none' ? undefined : t, m = festa ? 'festa' : 'parado';
  return (
    <>
      <Pe x={0} z={-2600} w={12000} h={330} encara={false} filtro={ft}><rect x={-6000} y={-330} width={12000} height={430} fill="#2c86c9" /><path d="M -6000 -330 H 6000" stroke="#8fd3f5" strokeWidth={14} /></Pe>
      <Chao tex="grama" z0={-2600} z1={-640} filtro={ft} />
      <Chao tex="laje" z0={-700} z1={430} filtro={ft} />
      <Chao tex="laje" z0={430} z1={470} y={-6} filtro={`brightness(1.18) ${ft ?? ''}`} />
      <Chao tex="asfalto" z0={470} z1={1050} filtro={ft}><div style={{position: 'absolute', left: 0, right: 0, top: 270, height: 26, background: 'repeating-linear-gradient(90deg,#ffd23a 0 210px,transparent 210px 420px)'}} /></Chao>
      <Chao tex="laje" z0={1050} z1={1500} filtro={ft} />
      <Pe x={-1000} z={-1250} y={-190} s={1.35} w={900} h={700} filtro={ft}><Casa w={760} h={330} parede="#efe3cf" teto="#4b5068" /></Pe>
      <Pe x={900} z={-1300} y={-190} s={1.35} w={900} h={700} filtro={ft}><Casa w={680} h={270} parede="#f7ecd8" teto="#ef7a33" /></Pe>
      <Pe x={240} z={-1500} y={-230} s={1.35} w={900} h={700} filtro={ft}><Casa w={720} h={300} parede="#cfe0c8" teto="#c9553c" /></Pe>
      <Pe x={-270} z={-1120} y={-60} s={1.08} w={360} h={1400} filtro={ft}><Torre /></Pe>
      {[[-760, '#4f9a45', '#6fb95a'], [330, '#4f9a45', '#6fb95a'], [760, '#e58a35', '#f5ab55'], [1500, '#4f9a45', '#6fb95a'], [-1700, '#e58a35', '#f5ab55']].map(([x, a, b], i) => <Pe key={i} x={x as number} z={-980} y={-150} w={420} h={520} s={1.25} filtro={ft}><Arvore c={a as string} c2={b as string} /></Pe>)}
      {[0, 1, 2].map((i) => <React.Fragment key={i}><Muro x={0} z={-420 - (2 - i) * -0 - i * 130} w={2700} h={120 + i * 105} filtro={`brightness(${1 - i * 0.07}) ${ft ?? ''}`} />
        {plateia && <Fila id={`p${i}`} z={-480 - i * 130} y={-60 - i * 105} n={19} ini={i * 4 + 1} mov={m} filtro={ft} escuro={0.72 - i * 0.04} />}</React.Fragment>)}
      <Muro x={-1350} z={-120} w={620} h={150} gy={90} filtro={ft} /><Muro x={1350} z={-120} w={620} h={150} gy={90} filtro={ft} />
      <Pe x={-640} z={-860} y={-330} w={1000} h={460} filtro={ft}><Placa t={placa} w={790} /></Pe>
    </>
  );
};
export const Campo: React.FC<{clima?: Clima; festa?: boolean; painel?: [string, string]}> = ({clima = 'dia', festa, painel}) => {
  const t = TOM[clima], ft = t === 'none' ? undefined : t, f = useCurrentFrame();
  return (
    <>
      <Chao tex="grama" z0={-2400} z1={1300} x0={-3000} x1={3000} filtro={ft} />
      {[-1500, -1130, -760, -420, 420, 800, 1180, 1560].map((x, i) => <Pe key={x} x={x} z={-1050 - (i % 3) * 170} w={320} h={640} s={1.5 + (i % 3) * 0.2} filtro={ft}><Pinheiro /></Pe>)}
      <Pe x={980} z={-820} w={1000} h={600} filtro={ft}><Casa w={820} h={230} parede="#9b6b43" teto="#d9b26a" /></Pe><Pe x={-1000} z={-820} w={1000} h={600} filtro={ft}><Casa w={820} h={230} parede="#9b6b43" teto="#d9b26a" /></Pe>
      {painel && <Pe x={-30} z={-560} w={1000} h={1300} filtro={ft}><path d="M 0 0 V -640" stroke={K} strokeWidth={46} /><path d="M 0 0 V -640" stroke="#6e7488" strokeWidth={32} /><defs><linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1fb6e8" /><stop offset=".45" stopColor="#8c5bf0" /><stop offset="1" stopColor="#ff4fa3" /></linearGradient></defs><rect x={-390} y={-1080} width={780} height={450} rx={16} fill="url(#pn)" stroke="#22273f" strokeWidth={24} />
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M ${-370 + i * 44} -642 v ${-50 - (i * 37) % 34 - 12 * Math.abs(Math.sin(f / 6 + i))} a 20 20 0 0 1 40 0 V -642 Z`} fill="#2a1744" />)}
        <g fontFamily="Poppins" fontWeight={800} textAnchor="middle" stroke="#22273f" strokeWidth={18} paintOrder="stroke" strokeLinejoin="round"><text y={-960} fontSize={76} fill="#d9f6ff">{painel[0]}</text><text y={-840} fontSize={126} fill="#ffe14a">{painel[1]}</text></g></Pe>}
      <Fila id="c1" z={-470} n={17} ini={2} passo={205} s={0.8} mov={festa ? 'festa' : 'parado'} filtro={ft} escuro={0.76} /><Fila id="c0" z={-330} n={13} ini={7} passo={250} s={0.82} mov={festa ? 'festa' : 'parado'} filtro={ft} escuro={0.86} pula={[6]} />
      <Fila id="c2" z={-600} y={-90} n={19} ini={5} passo={190} s={0.8} mov={festa ? 'festa' : 'parado'} filtro={ft} escuro={0.66} />
    </>
  );
};

const Conteiner: React.FC<{c: string; c2: string; n?: number}> = ({c, c2, n = 1}) => <g {...o}>{Array.from({length: n}, (_, j) => <g key={j} transform={`translate(${j % 2 ? 26 : 0} ${-j * 214})`}><rect x={-300} y={-210} width={600} height={210} fill={j % 2 ? c2 : c} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M ${-270 + i * 39} -194 V -16`} stroke={K} strokeWidth={5} opacity={0.32} />)}<path d="M -290 -198 H 290" stroke="#fff" strokeWidth={8} opacity={0.35} /></g>)}</g>;
/** Fábrica com a galera no telhado, contêineres e pátio. */
export const Fabrica: React.FC<{clima?: Clima; festa?: boolean}> = ({clima = 'dia', festa}) => {
  const t = TOM[clima], ft = t === 'none' ? undefined : t, m = festa ? 'festa' : 'parado';
  return (
    <>
      <Chao tex="grama" z0={-2400} z1={-420} x0={-3000} x1={3000} filtro={ft} /><Chao tex="laje" z0={-420} z1={330} x0={-3000} x1={3000} filtro={`brightness(.94) saturate(.7) ${ft ?? ''}`} /><Chao tex="grama" z0={330} z1={1500} x0={-3000} x1={3000} filtro={ft} />
      {[-1900, -1500, 1450, 1850, 2250].map((x, i) => <Pe key={x} x={x} z={-1500 - (i % 2) * 200} w={320} h={640} s={2} filtro={ft}><Pinheiro /></Pe>)}
      <Pe x={0} z={-1250} w={2600} h={1500} encara={false} filtro={ft}><g {...o}><rect x={620} y={-1240} width={130} height={700} fill="#a5543c" /><path d="M 620 -1120 H 750 M 620 -960 H 750" stroke="#f1e6d6" strokeWidth={34} /></g></Pe>
      <Pe x={0} z={-900} w={2600} h={900} encara={false} filtro={ft}><g {...o}><rect x={-1080} y={-560} width={2160} height={560} fill="#b9684a" />{Array.from({length: 90}, (_, i) => <path key={i} d={`M ${-1050 + ((i * 173) % 2070)} ${-40 - ((i * 61) % 490)} h ${34 + (i % 3) * 14}`} stroke="#8d4a33" strokeWidth={6} />)}<rect x={-1110} y={-604} width={2220} height={56} fill="#6f7689" /><path d="M -1110 -560 H 1110" stroke="#ffc42e" strokeWidth={15} strokeDasharray="60 44" />
        {[-760, 760].map((x) => <g key={x}><rect x={x - 190} y={-380} width={380} height={380} fill="#8b93a8" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${x - 190} ${-60 - i * 58} h 380`} strokeWidth={5} opacity={0.5} />)}</g>)}
        {[-420, -210, 210, 420].map((x) => <g key={x}><rect x={x - 70} y={-420} width={140} height={150} fill="#bfe6f5" /><path d={`M ${x} -420 V -270 M ${x - 70} -345 H ${x + 70}`} strokeWidth={6} /></g>)}<rect x={-120} y={-230} width={240} height={230} fill="#4b5068" /><path d="M 0 -230 V 0" /></g></Pe>
      <Fila id="tb" z={-990} y={-590} n={19} ini={5} passo={128} s={0.78} mov={m} filtro={ft} escuro={0.74} /><Fila id="ta" z={-910} y={-590} n={16} ini={0} passo={142} s={0.8} mov={m} filtro={ft} escuro={0.88} />
      <Pe x={0} z={-850} w={1000} h={900} filtro={ft}><g transform="translate(0 -190)"><Placa t="FACTORY" w={620} /></g></Pe>
      <Pe x={-960} z={-560} w={700} h={700} gy={16} encara={false} filtro={ft}><Conteiner c="#2f6fd0" c2="#c9553c" n={2} /></Pe><Pe x={1010} z={-600} w={700} h={700} gy={-14} encara={false} filtro={ft}><Conteiner c="#c9553c" c2="#2f9a6a" n={2} /></Pe><Pe x={420} z={-560} w={700} h={300} encara={false} filtro={ft}><g transform="scale(.8)"><Conteiner c="#2f9a6a" c2="#2f9a6a" /></g></Pe>
    </>
  );
};

/** Morro de capim seco com pedras azuladas, palmeiras e pinheiros: o cenário dos X1 antigos. */
const Palmeira: React.FC = () => <g {...o}><path d="M -13 0 Q 12 -190 -4 -400 L 18 -400 Q 36 -190 17 0 Z" fill="#a37a4c" />{[-150, -118, -62, -30, 8, 40].map((a, i) => <path key={a} d="M 0 0 Q 90 -62 190 22 Q 92 -8 0 16 Z" fill={i % 2 ? '#3f8a3c' : '#56a548'} transform={`translate(6 -400) rotate(${a})`} />)}</g>;
const Pedra: React.FC = () => <g {...o}><path d="M -190 0 L -150 -150 L -60 -232 L 40 -190 L 120 -214 L 190 -80 L 200 0 Z" fill="#7f8db8" /><path d="M -60 -232 L -20 -120 L 40 -190 M -20 -120 L -50 0 M 120 -214 L 100 -90 L 190 -80" fill="none" strokeWidth={6} opacity={0.6} /><path d="M -132 -140 L -66 -206" stroke="#c9d3f0" strokeWidth={13} /></g>;
const SECO = 'sepia(.55) saturate(1.7) hue-rotate(-14deg) brightness(1.28)';
export const Morro: React.FC = () => (
  <>
    <Chao tex="grama" z0={-2600} z1={1500} x0={-3200} x1={3200} filtro={SECO} />
    <Pe x={-300} z={-2300} w={4200} h={1100} encara={false}><path d="M -2600 60 Q -1700 -760 -900 -470 Q -200 -930 500 -520 Q 1300 -820 2600 60 Z" fill="#8fb4d6" /></Pe>
    <Pe x={100} z={-1500} w={4000} h={900} encara={false}><path d="M -2200 80 Q -1300 -520 -400 -250 Q 500 -640 1300 -210 Q 1800 -330 2300 80 Z" fill="#c9a653" {...o} /><path d="M -1300 -190 q 60 -40 120 0 M -200 -250 q 60 -40 120 0 M 500 -300 q 60 -40 120 0 M 1000 -170 q 60 -40 120 0" fill="none" stroke="#a07f38" strokeWidth={12} strokeLinecap="round" /></Pe>
    {[[-1500, -1250, 1.5], [-820, -1050, 1.2], [1250, -1150, 1.5], [1700, -900, 1.3]].map(([x, z, s], i) => <Pe key={i} x={x} z={z} s={s} w={500} h={640}><Palmeira /></Pe>)}
    {[[-1150, -900, 1.4], [820, -1000, 1.6], [240, -1300, 1.3]].map(([x, z, s], i) => <Pe key={`p${i}`} x={x} z={z} s={s} w={320} h={640}><Pinheiro /></Pe>)}
    <Pe x={330} z={-1080} w={800} h={600}><g transform="scale(.86)"><Casa w={560} h={210} parede="#b9743f" teto="#d9532f" /><rect x={-42} y={-128} width={84} height={128} fill="#6b4024" {...o} /></g></Pe>
    {[[-620, -620, 1], [760, -560, 1.25]].map(([x, z, s], i) => <Pe key={`q${i}`} x={x} z={z} s={s} w={500} h={300}><Pedra /></Pe>)}
    {Array.from({length: 46}, (_, i) => { const x = ((i * 733) % 3000) - 1500, z = ((i * 419) % 1700) - 1100; return Math.abs(x) < 520 && Math.abs(z) < 130 ? null : <Pe key={`c${i}`} x={x} z={z} w={120} h={90} s={0.8 + (i % 4) * 0.2}><path d="M -34 0 Q -30 -40 -46 -56 Q -14 -40 -10 -8 Q -6 -56 6 -76 Q 10 -40 12 -8 Q 22 -40 44 -50 Q 30 -26 32 0 Z" fill={i % 2 ? '#b8933f' : '#d4b257'} stroke="#7d6226" strokeWidth={4} /></Pe>; })}
  </>
);
/** Quarto do jogador, à noite: é de onde ele assiste. Para closes, com a câmera a 560-760 de distância. */
export const Quarto: React.FC = () => {
  const f = useCurrentFrame(), pisca = 0.75 + 0.25 * Math.sin(f / 9);
  return (
    <>
      <Chao tex="laje" z0={-900} z1={1200}><div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg,#7a4a2c 0 150px,#5e3720 150px 158px,#85532f 158px 308px,#5e3720 308px 316px)'}} /><div style={{position: 'absolute', left: 2100, top: 560, width: 1000, height: 760, borderRadius: '50%', background: '#2fb7d6', border: '34px solid #8fe6f5'}} /></Chao>
      <Pe x={0} z={-520} w={3600} h={1700} encara={false}><defs><linearGradient id="qp" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#4a2f86" /><stop offset=".5" stopColor="#5f3fa6" /><stop offset="1" stopColor="#2f5fa8" /></linearGradient></defs>
        <rect x={-1800} y={-1700} width={3600} height={1700} fill="url(#qp)" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-1700 + i * 200} -1700 V 0`} stroke="#fff" strokeWidth={5} opacity={0.05} />)}
        <path d="M -1800 -905 H 1800" stroke="#7fe3ff" strokeWidth={34} opacity={0.22 * pisca} /><path d="M -1800 -905 H 1800" stroke="#c9f6ff" strokeWidth={11} opacity={pisca} />
        <g {...o}><rect x={210} y={-800} width={330} height={360} rx={10} fill="#efe3cf" /><rect x={234} y={-776} width={282} height={312} fill="#141b46" /><circle cx={440} cy={-690} r={42} fill="#fff3c4" stroke="none" />{[[280, -730], [330, -640], [480, -560], [290, -540]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" stroke="none" />)}<path d="M 375 -776 V -464 M 234 -620 H 516" strokeWidth={10} /></g>
        <g {...o}><rect x={-590} y={-820} width={270} height={360} fill="#ffc42e" /><rect x={-570} y={-800} width={230} height={320} fill="#1d1b28" /><path d="M -440 -760 L -510 -630 H -462 L -486 -520 L -392 -668 H -444 L -416 -760 Z" fill="#ffc42e" /></g>
        <g {...o}><rect x={-720} y={-190} width={1440} height={190} rx={20} fill="#8a5636" /><rect x={-690} y={-290} width={1380} height={130} rx={44} fill="#d8343f" /><rect x={-660} y={-370} width={360} height={150} rx={54} fill="#fbfaf6" /></g></Pe>
    </>
  );
};

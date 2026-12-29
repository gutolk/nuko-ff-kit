/**
 * MUNDO 3D DE RECORTES: personagens e prédios são desenhos 2D em pé dentro de um espaço 3D de verdade, com câmera que gira.
 * Feito em CSS 3D, então renderiza no GitHub sem placa de vídeo. 1 unidade = 1 px; personagem tem ~420 de altura.
 * x para a direita, y NEGATIVO para cima, z para a câmera. Chão em y=0.
 * NADA de preserve-3d: sem placa de vídeo o Chrome joga fora o pedaço de um recorte que cruza outro. Cada recorte leva a câmera
 * no próprio transform (`usePosto`) e a ordem é por z do mundo: chão, sombras, depois os recortes do fundo para a frente.
 */
import React, {CSSProperties, createContext, useContext} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';

export const P = 1500;
export type Cam = {x?: number; y?: number; z?: number; d?: number; sobe?: number; gira?: number; rola?: number};
export type Clima = 'dia' | 'tarde' | 'chuva';
const Ctx = createContext({gira: 0, cam: ''});
export const useCam = () => useContext(Ctx);
/** Põe um elemento no mundo. O ponto de origem dele (left/top + transformOrigin) tem que cair em (0,0). `camada`: 0 chão, 1 sombra no chão, 2 em pé. */
export const usePosto = () => {
  const {gira, cam} = useContext(Ctx), s = Math.sin((gira * Math.PI) / 180);
  return (tf: string, x: number, z: number, camada: 0 | 1 | 2 = 2): CSSProperties => ({position: 'absolute', transform: `${cam} ${tf}`, zIndex: camada === 0 ? 0 : camada === 1 ? 1 : 100000 + Math.round(z * 10 - x * s * 0.2)});
};
const CEU: Record<Clima, string> = {
  dia: 'linear-gradient(#1467c4 0%,#3f9fe6 26%,#a5d9f5 52%,#e9f6fb 62%)',
  tarde: 'linear-gradient(#6a3f86 0%,#c9608a 24%,#f58f62 44%,#ffd48a 60%)',
  chuva: 'linear-gradient(#1c1e2b 0%,#3a3d4f 40%,#5b5e70 62%)',
};
const Nuvem: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 Q -250 -62 -168 -62 Q -150 -128 -72 -112 Q -20 -186 70 -132 Q 142 -150 158 -78 Q 240 -76 230 0 Z" fill={c} />
    <path d="M -230 0 Q -238 -30 -200 -34 Q -60 -10 60 -40 Q 170 -22 230 0 Z" fill="#7fa9cc" opacity={0.28} />
  </g>
);

/** Tudo que está dentro fica no espaço 3D. */
export const Mundo: React.FC<{cam: Cam; clima?: Clima; treme?: number; children: React.ReactNode}> = ({cam, clima = 'dia', treme = 0, children}) => {
  const f = useCurrentFrame();
  const {x = 0, y = -190, z = 0, d = 1500, sobe = 10, gira = 0, rola = 0} = cam;
  const tx = Math.sin(f * 2.3) * treme, ty = Math.cos(f * 2.9) * treme;
  const nc = clima === 'dia' ? '#fff' : clima === 'tarde' ? '#f6a9a0' : '#4c4f62';
  const horiz = 960 - Math.tan((sobe * Math.PI) / 180) * P;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#334'}}>
      <div style={{position: 'absolute', left: -400, right: -400, top: horiz - 1300, height: 2100, background: CEU[clima]}} />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible', transform: `translateX(${gira * 13 - 60}px)`}}>
        {[[-420, 0.26, 1], [120, 0.5, 1.25], [640, 0.3, 0.8], [1010, 0.58, 1.4], [1500, 0.4, 1]].map(([a, b, s], i) => <Nuvem key={i} x={a + f * 0.35} y={horiz * b + 20} s={s} c={nc} />)}
        {clima === 'tarde' && <circle cx={620} cy={horiz - 190} r={95} fill="#fff1c4" style={{filter: 'drop-shadow(0 0 70px #ffd98a)'}} />}
      </svg>
      <div style={{position: 'absolute', left: 540, top: 960, width: 0, height: 0, perspective: P, perspectiveOrigin: '0 0', isolation: 'isolate'}}>
        <Ctx.Provider value={{gira, cam: `translate(${tx}px,${ty}px) rotateZ(${rola}deg) translateZ(${P - d}px) rotateX(${-sobe}deg) rotateY(${gira}deg) translate3d(${-x}px,${-y}px,${-z}px)`}}>{children}</Ctx.Provider>
      </div>
      {clima === 'chuva' && <Chuva />}
      <Pelicula clima={clima} />
    </AbsoluteFill>
  );
};
const Chuva: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 70}, (_, i) => { const x = (i * 167) % 1130, y = ((i * 311 + f * (62 + (i % 5) * 9)) % 2200) - 200; return <path key={i} d={`M ${x} ${y} l -14 ${90 + (i % 4) * 26}`} stroke="#dfe8ff" strokeWidth={i % 3 ? 3 : 5} strokeLinecap="round" opacity={0.55} />; })}
    </svg>
  );
};
/** Luz de filme: vazamento de luz no alto e canto escuro. */
const Pelicula: React.FC<{clima: Clima}> = ({clima}) => {
  const f = useCurrentFrame();
  return (
    <>
      {clima !== 'chuva' && <AbsoluteFill style={{background: `radial-gradient(900px 620px at ${22 + 6 * Math.sin(f / 40)}% 30%, ${clima === 'dia' ? 'rgba(255,248,214,.42)' : 'rgba(255,190,130,.5)'}, transparent 70%)`, mixBlendMode: 'screen'}} />}
      <AbsoluteFill style={{background: `radial-gradient(1000px 1420px at 50% 47%, transparent 52%, ${clima === 'chuva' ? 'rgba(6,6,22,.8)' : clima === 'tarde' ? 'rgba(52,12,56,.62)' : 'rgba(10,22,58,.5)'} 118%)`}} />
    </>
  );
};

/** Chão: textura deitada. z0 = fundo, z1 = frente. */
export const Chao: React.FC<{tex: 'laje' | 'asfalto' | 'grama'; z0: number; z1: number; x0?: number; x1?: number; y?: number; filtro?: string; children?: React.ReactNode}> = ({tex, z0, z1, x0 = -2600, x1 = 2600, y = 0, filtro, children}) => (
  <div style={{...usePosto()(`translate3d(${x0}px,${y}px,${z0}px) rotateX(90deg)`, 0, 0, 0), left: 0, top: 0, width: x1 - x0, height: z1 - z0, transformOrigin: '0 0', backgroundImage: `url(${staticFile(`nuko-ff/${tex}.jpg`)})`, backgroundSize: '1200px 1200px', filter: filtro}}>{children}</div>
);
/** Desenho em pé, ancorado no chão em (x,z). `encara` gira para a câmera. Conteúdo em SVG com (0,0) no pé. */
export const Pe: React.FC<{x: number; z: number; y?: number; s?: number; encara?: boolean; filtro?: string; w?: number; h?: number; gy?: number; children: React.ReactNode}> = ({x, z, y = 0, s = 1, encara = true, filtro, w = 700, h = 760, gy = 0, children}) => {
  const {gira} = useCam(), posto = usePosto();
  return (
    <div style={{...posto(`translate3d(${x}px,${y}px,${z}px) rotateY(${(encara ? -gira : 0) + gy}deg) scale(${s})`, x, z), left: -w / 2, top: -h, width: w, height: h + 90, transformOrigin: `${w / 2}px ${h}px`}}>
      {/* o recorte termina no chão: o que passa de y=0 ficaria enterrado */}
      <svg width={w} height={h + 90} viewBox={`${-w / 2} ${-h} ${w} ${h + 90}`} style={{overflow: 'visible', filter: filtro, clipPath: `inset(-3000px -3000px ${90 + y / s}px -3000px)`}}>{children}</svg>
    </div>
  );
};
/** Sombra projetada do próprio desenho, deitada no chão na direção da câmera. */
export const Sombra: React.FC<{x: number; z: number; s?: number; k?: number; pula?: number; children: React.ReactNode}> = ({x, z, s = 1, k = 0.42, pula = 0, children}) => (
  <div style={{...usePosto()(`translate3d(${x + pula * 0.5}px,-2px,${z + pula * 0.4}px) rotateX(-90deg) skewX(-34deg) scale(${s},${s * 0.62})`, x, z, 1), left: -350, top: -760, width: 700, height: 850, transformOrigin: '350px 760px'}}>
    <svg width={700} height={850} viewBox="-350 -760 700 850" style={{overflow: 'visible', filter: 'brightness(0) blur(7px)', opacity: k}}>{children}</svg>
  </div>
);
/** Relevo tirado do próprio desenho: o traço escuro é o vale e cada cor é um morro, então cada peça ganha luz em cima à esquerda, sombra embaixo e brilho. */
const Volume: React.FC = () => (
  <>
    <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 3 3 0 -1.25" result="m" />
    <feGaussianBlur in="m" stdDeviation="10" result="alt" />
    <feDiffuseLighting in="alt" surfaceScale="17" diffuseConstant="1.28" lightingColor="#fff6e8" result="luz"><feDistantLight azimuth="238" elevation="52" /></feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="luz" mode="multiply" result="so" />
    <feGaussianBlur in="m" stdDeviation="5" result="alt2" />
    <feSpecularLighting in="alt2" surfaceScale="9" specularConstant="0.5" specularExponent="24" lightingColor="#ffffff" result="esp"><feDistantLight azimuth="238" elevation="46" /></feSpecularLighting>
    <feComposite in="so" in2="esp" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0" result="som" />
    <feComposite in="som" in2="SourceAlpha" operator="in" result="vol" />
  </>
);
/** Contorno branco de adesivo. Envolva o personagem. `brilho` = halo de neon. `volume` = luz e sombra em cada peça (cabelo, roupa, chapéu), como boneco de verdade. */
export const Adesivo: React.FC<{id: string; r?: number; cor?: string; brilho?: string; volume?: boolean; children: React.ReactNode}> = ({id, r = 6, cor = '#fff', brilho, volume, children}) => (
  <g>
    <defs>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters={volume ? 'sRGB' : undefined}>
        {volume && <Volume />}
        <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="a" />
        <feGaussianBlur in="a" stdDeviation="1.1" result="a1" />
        <feComponentTransfer in="a1" result="a2"><feFuncA type="linear" slope="4" intercept="-1.4" /></feComponentTransfer>
        <feFlood floodColor={cor} />
        <feComposite in2="a2" operator="in" result="b" />
        {brilho && <feGaussianBlur in="a" stdDeviation="16" result="g" />}
        {brilho && <feFlood floodColor={brilho} />}
        {brilho && <feComposite in2="g" operator="in" result="h" />}
        <feMerge>
          {brilho && <feMergeNode in="h" />}
          {brilho && <feMergeNode in="h" />}
          <feMergeNode in="b" />
          <feMergeNode in={volume ? 'vol' : 'SourceGraphic'} />
        </feMerge>
      </filter>
    </defs>
    <g filter={`url(#${id})`}>{children}</g>
  </g>
);
